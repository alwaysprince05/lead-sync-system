#!/bin/bash

echo "Installing Backend Dependencies..."
cd backend && npm install
cd ..

echo "Installing Frontend Dependencies..."
cd frontend && npm install

echo "Building Frontend..."
npm run build
cd ..

echo "Starting Backend Server..."
cd backend && npm start
