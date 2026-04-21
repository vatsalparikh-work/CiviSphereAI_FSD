@echo off
echo =========================================
echo Starting FSD Project (Backend and Frontend)
echo =========================================

echo Starting Backend Server in a new window...
start "Backend Server" cmd /c "cd server && npm run dev"

echo Starting Frontend Server in a new window...
start "Frontend Server" cmd /c "cd client && npm run dev"

echo Waiting for servers to initialize...
ping 127.0.0.1 -n 6 > nul

echo Opening Live View in default browser...
start http://localhost:5173

echo Done! The servers are running in separate windows.
