#!/bin/bash

echo "🚀 Starting Real-time Translator App..."
echo ""

# Start backend server
echo "📡 Starting backend server on port 5000..."
cd /project/workspace
node backend/server.js &
BACKEND_PID=$!

# Wait for backend to start
sleep 2

# Check if backend is running
if kill -0 $BACKEND_PID 2>/dev/null; then
    echo "✅ Backend server started successfully (PID: $BACKEND_PID)"
else
    echo "❌ Failed to start backend server"
    exit 1
fi

echo ""
echo "🌐 Starting frontend on port 3000..."
cd /project/workspace/frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Application started!"
echo ""
echo "📝 Access the app at: http://localhost:3000"
echo "📝 Backend API at: http://localhost:5000/api/health"
echo ""
echo "To stop the servers:"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to view logs..."

# Keep script running
wait
