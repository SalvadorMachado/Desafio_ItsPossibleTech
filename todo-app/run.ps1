[CmdletBinding()]
param(
    [switch]$SkipInstall,
    [switch]$BackendOnly,
    [switch]$FrontendOnly,
    [switch]$Force
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# Evita texto "mojibake" (acentos estranhos) no terminal
$utf8 = [System.Text.UTF8Encoding]::new()
[Console]::OutputEncoding = $utf8
[Console]::InputEncoding = $utf8
$OutputEncoding = $utf8

function Write-Step([string]$Message) {
    Write-Host "==> $Message" -ForegroundColor Cyan
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $root 'backend'
$frontendDir = Join-Path $root 'frontend'

if (-not (Test-Path $backendDir)) { throw "Pasta backend não encontrada: $backendDir" }
if (-not (Test-Path $frontendDir)) { throw "Pasta frontend não encontrada: $frontendDir" }

Write-Step "A verificar Node.js e npm"
$null = & node --version
$null = & npm --version

if (-not $SkipInstall) {
    Write-Step "A instalar dependências do backend"
    & npm install --prefix $backendDir

    Write-Step "A instalar dependências do frontend"
    & npm install --prefix $frontendDir
}

# MongoDB check (best-effort)
$envFile = Join-Path $backendDir '.env'
$mongoUri = $null
if (Test-Path $envFile) {
    $envContent = Get-Content $envFile -Raw
    $m = [regex]::Match($envContent, '(?m)^\s*MONGODB_URI\s*=\s*(.+?)\s*$')
    if ($m.Success) { $mongoUri = $m.Groups[1].Value.Trim() }
}

$needsLocalMongo = $false
if ($mongoUri) {
    if ($mongoUri -match 'mongodb://(localhost|127\.0\.0\.1)') { $needsLocalMongo = $true }
}

if ($needsLocalMongo) {
    $mongod = Get-Command mongod -ErrorAction SilentlyContinue

    # Alguns installs colocam MongoDB a correr como serviço mesmo que o PATH ainda não esteja atualizado.
    $mongoService = Get-Service -Name 'MongoDB','MongoDBServer' -ErrorAction SilentlyContinue | Select-Object -First 1

    if (-not $mongod -and -not $mongoService) {
        Write-Host "" 
        Write-Host "MongoDB local não parece instalado (comando 'mongod' não encontrado)." -ForegroundColor Yellow
        Write-Host "O backend está configurado para: $mongoUri" -ForegroundColor Yellow
        Write-Host "" 
        Write-Host "Opções:" -ForegroundColor Yellow
        Write-Host "  1) Instalar MongoDB Community e iniciar o serviço" -ForegroundColor Yellow
        Write-Host "  2) Usar MongoDB Atlas e atualizar MONGODB_URI em backend/.env" -ForegroundColor Yellow
        Write-Host "" 
        if (-not $Force) {
            throw "Não é possível iniciar o backend sem MongoDB. Recorra às opções acima ou execute com -Force para tentar mesmo assim."
        }
    }
}

Write-Step "A iniciar a aplicação"

if ($BackendOnly -and $FrontendOnly) {
    throw "Escolhe apenas um: -BackendOnly ou -FrontendOnly"
}

if ($BackendOnly) {
    & npm --prefix $backendDir run dev
    exit $LASTEXITCODE
}

if ($FrontendOnly) {
    & npm --prefix $frontendDir run dev
    exit $LASTEXITCODE
}

# Run both concurrently (Windows-friendly): open two PowerShell windows
Write-Step "A abrir dois processos (backend e frontend)"

$backendCmd = "Set-Location -LiteralPath '$backendDir'; npm run dev"
$frontendCmd = "Set-Location -LiteralPath '$frontendDir'; npm run dev"

$backendProc = Start-Process -FilePath "powershell" -ArgumentList @(
    "-NoExit",
    "-ExecutionPolicy", "Bypass",
    "-Command", $backendCmd
) -PassThru

$frontendProc = Start-Process -FilePath "powershell" -ArgumentList @(
    "-NoExit",
    "-ExecutionPolicy", "Bypass",
    "-Command", $frontendCmd
) -PassThru

Write-Host "" 
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Green
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "" 

# Mantém o script vivo enquanto os processos estiverem abertos
Wait-Process -Id @($backendProc.Id, $frontendProc.Id)
