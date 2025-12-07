# Linux Server Restart - Recovery Guide

## After Linux Server Restart Checklist

When your RHEL9 server  restarts, follow this guide to bring Rahul's SysAdmin AI back online.

---

## Quick Recovery (TL;DR)

```bash
# SSH into server
ssh user@mcp-box

# Navigate to MCP client directory
cd /mcp-gemini-client

# Activate virtual environment
source venv_client/bin/activate

# Start web application
nohup python web_app.py > /tmp/web_app.log 2>&1 &

# Verify running
ps aux | grep web_app.py

# Access web interface
# Open browser: http://<IP of your node>:5000
```

---

## Detailed Recovery Steps

### Step 1: Verify Server is Up

```bash
# From your Windows machine
ping mcp-box

# Should show replies
# If no reply, check network/VM status
```

### Step 2: SSH into Server

```bash
ssh user@mcp-box

# If connection refused, check:
# 1. SSH service status
sudo systemctl status sshd

# 2. Start SSH if needed
sudo systemctl start sshd
```

### Step 3: Check System Status

```bash
# Check system uptime
uptime

# Check disk space
df -h

# Check memory
free -h

# Check system load
top -n 1 | head -15
```

### Step 4: Verify Node.js (for MCP Server)

```bash
# Check Node.js installation
/opt/nodejs/bin/node --version
# Should output: v18.x.x or v16.x.x

# If Node.js not found, check installation path
which node
ls -la /opt/nodejs/bin/node

# Test MCP server can start
cd /home/mcpuser/mcp-server
/opt/nodejs/bin/node build/index.js
# Press Ctrl+C after seeing MCP protocol output
```

### Step 5: Verify Python Environment

```bash
# Check Python installation
python3.11 --version
# Should output: Python 3.11.x

# Navigate to client directory
cd /home/mcpuser/mcp-gemini-client

# Check virtual environment exists
ls -la venv_client/
# Should see bin/, lib/, etc.

# Activate virtual environment
source venv_client/bin/activate

# Verify prompt changes to: (venv_client) [mcpuser@hostname]$

# Check Python packages
pip list | grep -E "flask|mcp|google"
# Should show: flask, flask-socketio, mcp, google-generativeai
```

### Step 6: Verify Configuration Files

```bash
cd /home/mcpuser/mcp-gemini-client

# Check .env file exists
ls -la .env
# Should show: -rw------- (600 permissions)

# Verify .env contents (DO NOT print API key)
cat .env | grep -v API_KEY
# Should show:
# GEMINI_MODEL=gemini-2.5-flash
# MCP_NODE_PATH=/opt/nodejs/bin/node
# MCP_SERVER_PATH=/home/mcpuser/mcp-server/build/index.js

# Check API key is set (without revealing it)
grep -q "GEMINI_API_KEY=AIza" .env && echo "API key found" || echo "API key MISSING!"
```

### Step 7: Check Firewall

```bash
# Check firewall status
sudo firewall-cmd --state
# Should output: running

# Check port 5000 is open
sudo firewall-cmd --list-ports | grep 5000
# Should show: 5000/tcp

# If port missing, add it
sudo firewall-cmd --permanent --add-port=5000/tcp
sudo firewall-cmd --reload
```

### Step 8: Check for Existing Processes

```bash
# Check if web app already running
ps aux | grep web_app.py

# Check if Node.js MCP server running
ps aux | grep "node.*index.js"

# Check port 5000 usage
netstat -tulpn | grep 5000
# or
ss -tulpn | grep 5000

# If processes exist but not responding, kill them
pkill -f web_app.py
pkill -f "node.*index.js"
```

### Step 9: Start Web Application

```bash
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate

# Clear old logs (optional)
> /tmp/web_app.log

# Start in background
nohup python web_app.py > /tmp/web_app.log 2>&1 &

# Note the process ID
echo $!

# Wait 2-3 seconds for startup
sleep 3

# Verify process is running
ps aux | grep web_app.py | grep -v grep

# Check logs for errors
tail -20 /tmp/web_app.log

# Should see:
# "WARNING: This is a development server..."
# "Running on http://0.0.0.0:5000"
```

### Step 10: Verify Web Server is Listening

```bash
# Check port 5000 is listening
netstat -tulpn | grep 5000
# Should show: tcp 0.0.0.0:5000 ... LISTEN

# Or use ss command
ss -tulpn | grep 5000

# Test local connection
curl -I http://localhost:5000
# Should return: HTTP/1.1 200 OK

# Test from server's IP
curl -I http://mcp-box:5000
# Should return: HTTP/1.1 200 OK
```

### Step 11: Access Web Interface

**From your Windows machine:**

1. Open browser (Chrome, Firefox, Edge)
2. Navigate to: `http://<IP of MCP-server>:5000`
3. Page should load with "🤖 Rahul's SysAdmin AI" title
4. Click "Connect to MCP Server" button
5. Wait for status: "🟢 Connected"
6. Test with a message: "Check system memory"

### Step 12: Monitor for Issues

```bash
# Watch logs in real-time
tail -f /tmp/web_app.log

# In another terminal, monitor resource usage
watch -n 2 'ps aux | grep -E "python|node" | grep -v grep'

# Monitor network connections
watch -n 5 'ss -tupn | grep 5000'
```

---

## Common Issues After Restart

### Issue 1: "Connection Refused" in Browser

**Check:**
```bash
# Is web app running?
ps aux | grep web_app.py

# Is port listening?
netstat -tulpn | grep 5000

# Is firewall blocking?
sudo firewall-cmd --list-ports | grep 5000
```

**Fix:**
```bash
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate
nohup python web_app.py > /tmp/web_app.log 2>&1 &
```

### Issue 2: "MCP Server Connection Failed"

**Check:**
```bash
# Test MCP server manually
cd /home/mcpuser/mcp-server
/opt/nodejs/bin/node build/index.js
# Press Ctrl+C to exit

# Check .env paths
cat /home/mcpuser/mcp-gemini-client/.env | grep MCP_
```

**Fix:**
```bash
# Verify paths exist
ls -la /opt/nodejs/bin/node
ls -la /home/mcpuser/mcp-server/build/index.js

# Update .env if paths wrong
nano /home/mcpuser/mcp-gemini-client/.env
```

### Issue 3: "Module Not Found" Errors

**Check:**
```bash
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate
pip list | grep -E "flask|mcp|google"
```

**Fix:**
```bash
pip install -r requirements-web.txt
```

### Issue 4: ".env File Not Found"

**Check:**
```bash
ls -la /home/mcpuser/mcp-gemini-client/.env
```

**Fix:**
```bash
cd /home/mcpuser/mcp-gemini-client
cat > .env << 'EOF'
GEMINI_API_KEY=your_actual_api_key_here
GEMINI_MODEL=gemini-2.5-flash
MCP_NODE_PATH=/opt/nodejs/bin/node
MCP_SERVER_PATH=/home/mcpuser/mcp-server/build/index.js
EOF
chmod 600 .env
```

### Issue 5: High CPU/Memory Usage

**Check:**
```bash
top -o %CPU
# Press 'q' to quit

free -h
```

**Fix:**
```bash
# Restart web app
pkill -f web_app.py
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate
nohup python web_app.py > /tmp/web_app.log 2>&1 &
```

---

## Auto-Start on Boot (Optional)

To automatically start the web app when server boots:

### Create Systemd Service

```bash
sudo nano /etc/systemd/system/rahul-sysadmin-ai.service
```

**Paste this configuration:**

```ini
[Unit]
Description=Rahul's SysAdmin AI - Web Interface
After=network.target

[Service]
Type=simple
User=mcpuser
Group=mcpuser
WorkingDirectory=/home/mcpuser/mcp-gemini-client
Environment="PATH=/home/mcpuser/mcp-gemini-client/venv_client/bin:/usr/local/bin:/usr/bin:/bin"
ExecStart=/home/mcpuser/mcp-gemini-client/venv_client/bin/python web_app.py
Restart=always
RestartSec=10
StandardOutput=append:/var/log/rahul-sysadmin-ai.log
StandardError=append:/var/log/rahul-sysadmin-ai.log

# Resource limits
MemoryLimit=1G
CPUQuota=50%

[Install]
WantedBy=multi-user.target
```

**Enable and test:**

```bash
# Reload systemd
sudo systemctl daemon-reload

# Enable auto-start on boot
sudo systemctl enable rahul-sysadmin-ai

# Start service now
sudo systemctl start rahul-sysadmin-ai

# Check status
sudo systemctl status rahul-sysadmin-ai

# View logs
sudo journalctl -u rahul-sysadmin-ai -f
```

**After Server Restart (with systemd):**

```bash
# Service should auto-start, just check status
sudo systemctl status rahul-sysadmin-ai

# If not running, start it
sudo systemctl start rahul-sysadmin-ai

# View logs
sudo journalctl -u rahul-sysadmin-ai -n 50
```

---

## Complete Health Check Script

Save this as `/home/mcpuser/check-ai-health.sh`:

```bash
#!/bin/bash
echo "==================================="
echo "Rahul's SysAdmin AI - Health Check"
echo "==================================="
echo ""

echo "1. System Status:"
uptime
echo ""

echo "2. Node.js:"
/opt/nodejs/bin/node --version 2>/dev/null && echo "✓ Node.js OK" || echo "✗ Node.js NOT FOUND"
echo ""

echo "3. Python:"
python3.11 --version 2>/dev/null && echo "✓ Python OK" || echo "✗ Python NOT FOUND"
echo ""

echo "4. MCP Server:"
ls /home/mcpuser/mcp-server/build/index.js >/dev/null 2>&1 && echo "✓ MCP Server file exists" || echo "✗ MCP Server NOT FOUND"
echo ""

echo "5. Configuration:"
[ -f /home/mcpuser/mcp-gemini-client/.env ] && echo "✓ .env file exists" || echo "✗ .env MISSING"
echo ""

echo "6. Virtual Environment:"
[ -d /home/mcpuser/mcp-gemini-client/venv_client ] && echo "✓ venv exists" || echo "✗ venv MISSING"
echo ""

echo "7. Web App Process:"
pgrep -f web_app.py >/dev/null && echo "✓ Web app running (PID: $(pgrep -f web_app.py))" || echo "✗ Web app NOT RUNNING"
echo ""

echo "8. Port 5000:"
ss -tulpn | grep :5000 >/dev/null && echo "✓ Port 5000 listening" || echo "✗ Port 5000 NOT LISTENING"
echo ""

echo "9. Firewall:"
sudo firewall-cmd --list-ports | grep 5000 >/dev/null 2>&1 && echo "✓ Port 5000 open in firewall" || echo "✗ Port 5000 NOT in firewall"
echo ""

echo "10. Web Service Test:"
curl -s -o /dev/null -w "%{http_code}" http://localhost:5000 | grep 200 >/dev/null && echo "✓ Web service responding" || echo "✗ Web service NOT responding"
echo ""

echo "==================================="
echo "Health Check Complete"
echo "==================================="
```

**Make executable and run:**

```bash
chmod +x /home/mcpuser/check-ai-health.sh
/home/mcpuser/check-ai-health.sh
```

---

## Quick Recovery Commands Summary

```bash
# Full recovery in one go:
ssh mcpuser@mcp-box << 'ENDSSH'
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate
pkill -f web_app.py
nohup python web_app.py > /tmp/web_app.log 2>&1 &
sleep 3
ps aux | grep web_app.py | grep -v grep
tail -10 /tmp/web_app.log
ENDSSH

# Then test in browser:
# http://IP od mcp-server:5000
```

---

## Contact & Support

**Created by**: Rahul Vishwakarma  
**Documentation**: See README.md files in project directories  
**Logs Location**: `/tmp/web_app.log`

**Key Directories**:
- MCP Server: `/home/mcpuser/mcp-server/`
- MCP Client: `/home/mcpuser/mcp-gemini-client/`
- Logs: `/tmp/web_app.log` or `/var/log/rahul-sysadmin-ai.log` (if using systemd)

---

**Last Updated**: December 6, 2024  
**Author**: Rahul Vishwakarma
