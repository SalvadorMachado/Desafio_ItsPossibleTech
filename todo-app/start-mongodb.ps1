[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$utf8 = [System.Text.UTF8Encoding]::new()
[Console]::OutputEncoding = $utf8
[Console]::InputEncoding = $utf8
$OutputEncoding = $utf8

$service = Get-Service -Name 'MongoDB','MongoDBServer' -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $service) {
    Write-Host "Serviço MongoDB não encontrado." -ForegroundColor Yellow
    Write-Host "Instala o MongoDB Community Server marcando a opção 'Install MongoDB as a Service'." -ForegroundColor Yellow
    exit 1
}

if ($service.Status -ne 'Running') {
    Write-Host "A iniciar serviço $($service.Name)..." -ForegroundColor Cyan
    Start-Service -Name $service.Name
}

$service = Get-Service -Name $service.Name
Write-Host "Serviço: $($service.Name) | Estado: $($service.Status)" -ForegroundColor Green

$portCheck = Test-NetConnection -ComputerName 'localhost' -Port 27017 -WarningAction SilentlyContinue
if (-not $portCheck.TcpTestSucceeded) {
    Write-Host "Aviso: Porta 27017 não respondeu ainda. Aguarda 2-3s e tenta novamente." -ForegroundColor Yellow
    exit 2
}

Write-Host "MongoDB a responder em localhost:27017" -ForegroundColor Green
