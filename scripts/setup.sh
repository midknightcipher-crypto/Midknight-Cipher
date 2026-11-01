#!/bin/bash

# Midknight Cipher Setup Script

echo "Setting up Midknight Cipher development environment..."

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "Please edit .env with your configuration before running the application."
else
    echo ".env file already exists."
fi

# Setup backend
echo "Setting up backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt
pip install -r requirements-dev.txt

# Run initial migration
echo "Running initial database migration..."
alembic upgrade head

cd ..

# Setup frontend
echo "Setting up frontend..."
cd frontend

# Install dependencies
echo "Installing Node dependencies..."
npm install

cd ..

echo "Setup complete!"
echo ""
echo "To start the development environment:"
echo "  With Docker: docker compose up --build"
echo "  Without Docker:"
echo "    Backend: cd backend && source venv/bin/activate && uvicorn app.main:app --reload"
echo "    Frontend: cd frontend && npm run dev"
