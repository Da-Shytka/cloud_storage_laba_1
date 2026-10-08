$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot

Push-Location -LiteralPath $projectRoot

try {
    docker compose -f docker-compose.yaml down

    if ($LASTEXITCODE -ne 0) {
        throw "Docker Compose shutdown failed."
    }
}
finally {
    Pop-Location
}