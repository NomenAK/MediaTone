#!/bin/bash

# Exit immediately if a command exits with a non-zero status.
set -e

# --- Frontend Setup ---
echo ">>> Installing frontend dependencies in /app..."
npm install

# --- Backend Setup ---
echo ">>> Navigating to backend directory..."
cd backend

echo ">>> Installing backend dependencies in /app/backend..."
npm install

echo ">>> Adding local node binaries to PATH..."
export PATH=/app/backend/node_modules/.bin:$PATH

echo ">>> Building Strapi admin panel..."
strapi build

echo ">>> Environment setup complete! The Strapi backend is built and ready to be started."
