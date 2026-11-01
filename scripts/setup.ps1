# Midknight Cipher Setup Script for Windows

Write-Host "Setting up Midknight Cipher development environment..." -ForegroundColor Green

# Create .env file if it doesn't exist
if (-not (Test-Path .env)) {
    Write-Host "Creating .env file from .env.example..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "Please edit .env with your configuration before running the application." -ForegroundColor Yellow
} else {
    Write-Host ".env file already exists." -ForegroundColor Green
}

# Setup backend
Write-Host "Setting up backend..." -ForegroundColor Green
Set-Location backend

# Create virtual environment if it doesn't exist
if (-not (Test-Path venv)) {
    Write-Host "Creating Python virtual environment..." -ForegroundColor Yellow
    python -m venv venv
}

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1

# Install dependencies
Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt
pip install -r requirements-dev.txt

# Run initial migration
Write-Host "Running initial database migration..." -ForegroundColor Yellow
alembic upgrade head

Set-Location ..

# Setup frontend
Write-Host "Setting up frontend..." -ForegroundColor Green
Set-Location frontend

# Install dependencies
Write-Host "Installing Node dependencies..." -ForegroundColor Yellow
npm install

Set-Location ..

Write-Host "Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the development environment:" -ForegroundColor Cyan
Write-Host "  With Docker: docker compose up --build" -ForegroundColor White
Write-Host "  Without Docker:" -ForegroundColor White
Write-Host "    Backend: cd backend; .\venv\Scripts\Activate.ps1; uvicorn app.main:app --reload" -ForegroundColor White
Write-Host "    Frontend: cd frontend; npm run dev" -ForegroundColor White
