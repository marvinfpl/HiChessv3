#!/bin/bash

# HiChess Server Manager
# Usage: ./manage-server.sh [start|stop|restart|status]

COMMAND="${1:-status}"

case "$COMMAND" in
  start)
    echo "🚀 Starting HiChess Express Server..."
    cd "$(dirname "$0")"
    node server.js
    ;;
  stop)
    echo "🛑 Stopping HiChess Express Server..."
    pkill node
    sleep 1
    if pgrep -f "node server.js" > /dev/null; then
      echo "❌ Server still running, forcing kill..."
      pkill -9 node
    else
      echo "✅ Server stopped"
    fi
    ;;
  restart)
    echo "🔄 Restarting HiChess Express Server..."
    pkill node
    sleep 1
    cd "$(dirname "$0")"
    node server.js
    ;;
  status)
    echo "🎮 HiChess Express Server Status"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    if pgrep -f "node server.js" > /dev/null; then
      echo "✅ Server is RUNNING"
      ps aux | grep "node server.js" | grep -v grep
      echo ""
      echo "📍 URL: http://localhost:3000"
    else
      echo "❌ Server is STOPPED"
      echo ""
      echo "To start the server, run:"
      echo "  npm start"
      echo "  or"
      echo "  ./start.sh"
    fi
    ;;
  *)
    echo "Usage: $0 {start|stop|restart|status}"
    exit 1
    ;;
esac
