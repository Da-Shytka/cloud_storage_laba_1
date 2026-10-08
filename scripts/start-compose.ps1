$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot

Push-Location -LiteralPath $projectRoot

try {
    docker compose -f docker-compose.yaml up -d --build

    if ($LASTEXITCODE -ne 0) {
        throw "Docker Compose startup failed."
    }
}
finally {
    Pop-Location
}