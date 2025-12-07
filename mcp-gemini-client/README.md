# Rahul's SysAdmin AI

An AI-powered system administrator that combines Google's Gemini AI with the Model Context Protocol (MCP) to create a conversational interface for remote Linux system administration. Available as both a web interface and command-line client.

## Project Structure

```
mcp-gemini-client/
├── client.py              # Core MCP client with Gemini AI
├── web_app.py            # Flask web application with SocketIO
├── templates/
│   └── index.html        # Modern dark-themed web UI
├── requirements-web.txt  # Python dependencies
├── deploy.sh            # Linux deployment script
├── list_models.py       # Gemini model listing utility
└── README.md           # This file
```

## Overview

Rahul's SysAdmin AI connects Google's Gemini 2.5 Flash model with your MCP server, enabling natural language system administration. Instead of remembering complex commands, simply tell the AI what you want to do. Choose between a modern web interface or powerful CLI client.

### Architecture

```
┌──────────────────┐      ┌──────────────┐      ┌─────────────────┐
│   Web Browser    │      │  Flask App   │      │  MCP Client     │
│  (User/Rahul)    │◄────►│  (SocketIO)  │◄────►│  (Gemini AI)    │
└──────────────────┘      └──────────────┘      └─────────────────┘
                                                         │
                                                         ▼
                                                  ┌──────────────┐
                                                  │  MCP Server  │
                                                  │  (Node.js)   │
                                                  └──────────────┘
                                                         │
                                                         ▼
                                                  ┌─────────────────┐
                                                  │  RHEL9 System   │
                                                  │  (Remote)       │
                                                  └─────────────────┘
                          ┌─────────────────┐
                          │  Gemini API     │
                          │  (Google)       │
                          └─────────────────┘
```

**How it works:**
1. **Web Interface**: Chat with AI through browser at http://192.168.242.135:5000
2. **WebSocket Communication**: Real-time bidirectional messaging via SocketIO
3. **Fresh MCP Client Per Request**: Each message creates isolated Gemini AI client
4. **Tool Selection**: Gemini decides which system operations to perform
5. **MCP Server Execution**: Commands executed on remote RHEL9 system via Node.js server
6. **Result Synthesis**: AI converts technical output into natural language
7. **Response Display**: Formatted results shown in web UI with syntax highlighting

**Key Design Decision:**
Each chat request creates a fresh `MCPGeminiClient` instance with isolated event loop to prevent async deadlocks. This ensures reliable tool calling at the cost of slightly slower response times (~2-3s overhead).

## Features

### 🌐 Web Interface
- **Modern Dark-Themed UI**: Professional dark design with purple gradient header
- **Real-Time Chat**: WebSocket-powered instant messaging via SocketIO
- **Quick Actions**: 6 pre-configured system tasks (System Info, Disk Usage, Memory, Services, Users, Top Processes)
- **Connection Controls**: Header-based connect/disconnect with live status indicator
- **Help & Resources Modal**: Comprehensive support information and feature list
- **Conversation History**: Per-session chat memory with context
- **Syntax Highlighting**: Color-coded messages (User: Blue, AI: Green, System: Orange, Error: Red)
- **Typing Indicators**: Visual feedback during AI processing
- **Browser-Based**: No installation needed, access from any device on network

### 💻 CLI Interface
- **Command-Line Power**: Full-featured terminal client (`client.py`)
- **Verbose Output**: Detailed tool calling information for debugging
- **Scriptable**: Can be integrated into automation workflows
- **Direct Access**: Works independently without web server

### 🤖 AI Capabilities
- **Natural Language Interface**: "Check disk usage" instead of `df -h`
- **100+ System Operations**: User management, services, networking, security, Docker, databases
- **Multi-Step Operations**: AI autonomously chains multiple actions to complete complex tasks
- **Conversational Memory**: Maintains context across multiple messages
- **Function Calling**: Native Gemini 2.5 Flash tool integration
- **Error Recovery**: Intelligent retry and fallback strategies

## Prerequisites

### Software Requirements

- **Python**: 3.11 or higher (tested with 3.11.9)
- **Node.js**: 16+ (on remote RHEL9 server running MCP server)
- **MCP Server**: RHEL9 remote management server must be running
- **Gemini API Key**: From Google AI Studio (free tier available)
- **Browser**: Modern browser (Chrome, Firefox, Edge) for web interface

### System Requirements

**For Web Server:**
- A running RHEL9 Box
- 512MB RAM minimum (1GB recommended)
- Port 5000 available (or configure custom port)
- Network connectivity to MCP server
- Firewall configured to allow port 5000

**For CLI Client:**
- Terminal emulator
- Python environment

### Python Dependencies

**Core Dependencies:**
```
mcp>=1.0.0                    # Model Context Protocol SDK
google-generativeai>=0.8.5   # Google Gemini AI SDK
python-dotenv>=1.0.0         # Environment variable management
```

**Web Interface Dependencies:**
```
flask>=3.0.0                 # Web framework
flask-socketio>=5.3.0        # WebSocket support for real-time chat
python-socketio>=5.11.0      # SocketIO client library
```

**Note**: No GUI dependencies required. This project uses only:
- ✅ Web Interface (browser-based, Flask + SocketIO)
- ✅ CLI Client (terminal-based)


All dependencies automatically installed via `requirements-web.txt`.

## Installation

### Option 1: Web Interface (Recommended)

#### 1. Clone or Download
```bash
cd /home/mcpuser  # Or your preferred directory
# Files should be in mcp-gemini-client/
```

#### 2. Create Virtual Environment
```bash
cd mcp-gemini-client
python3.11 -m venv venv_client
source venv_client/bin/activate
```

#### 3. Install Dependencies
```bash
# Install all web interface dependencies
pip install -r requirements-web.txt

# This installs: Flask, SocketIO, MCP SDK, Gemini SDK, python-dotenv
```

#### 4. Configure Environment
Create `.env` file in project directory:

```env
# Required: Your Gemini API key
GEMINI_API_KEY=your_actual_api_key_here

# Required: Gemini model (use 2.5 Flash for best results)
GEMINI_MODEL=gemini-2.5-flash

# Required: Path to Node.js executable on your system
MCP_NODE_PATH=/opt/nodejs/bin/node

# Required: Path to compiled MCP server
MCP_SERVER_PATH=/home/mcpuser/mcp-server/build/index.js
```

**Get a Gemini API Key:**
1. Visit https://makersuite.google.com/app/apikey (or https://aistudio.google.com/)
2. Sign in with Google account
3. Click "Get API Key" or "Create API Key"
4. Copy and paste into `.env` file

#### 5. Configure Firewall (RHEL9)
```bash
# Allow port 5000 for web interface
sudo firewall-cmd --permanent --add-port=5000/tcp
sudo firewall-cmd --reload

# Verify firewall rule
sudo firewall-cmd --list-ports
```

#### 6. Start Web Server
```bash
# Activate virtual environment
source venv_client/bin/activate

# Start Flask app (production mode)
python web_app.py

# Or run in background
nohup python web_app.py > /tmp/web_app.log 2>&1 &

# Check if running
ps aux | grep web_app.py
```

#### 7. Access Web Interface
Open browser and navigate to:
```
http://192.168.242.135:5000
# Replace with your server IP
```

### Option 2: CLI Client Only

#### 1-4. Same as Web Interface

#### 5. Run CLI Client
```bash
source venv_client/bin/activate
python client.py
```

## Quick Start

### Using Web Interface

1. **Open Browser**: Navigate to `http://your-server-ip:5000`
2. **Connect to MCP**: Click "Connect to MCP Server" button
3. **Wait for Connection**: Status should show "🟢 Connected"
4. **Start Chatting**:
   ```
   - Type: "Check system memory"
   - Or click Quick Action: "Memory Status"
   ```
5. **View Results**: AI responds with formatted information

### Using CLI Client

```bash
python client.py
```

```
================================================================
Rahul's SysAdmin AI - AI-Powered System Administrator
Type 'quit' to exit
================================================================

📡 Connecting to MCP server...
✓ Connected! Found 1 tools:
  - remote_management: Comprehensive remote management tool

You: Check the system memory usage
```

## Configuration

### Environment Variables

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | `AIza...` | ✅ Yes |
| `GEMINI_MODEL` | Gemini model to use | `gemini-2.5-flash` | ✅ Yes |
| `MCP_NODE_PATH` | Path to Node.js binary | `/opt/nodejs/bin/node` | ✅ Yes |
| `MCP_SERVER_PATH` | Path to MCP server JS file | `/home/mcpuser/mcp-server/build/index.js` | ✅ Yes |

**Model Recommendations:**
- **Best**: `gemini-2.5-flash` - Latest, fastest, most reliable
- **Alternative**: `gemini-2.0-flash-exp` - Experimental features
- **Avoid**: `gemini-1.5-pro` - Doesn't support function calling well

### Web Server Configuration

**Port Configuration:**
By default, Flask runs on port 5000. To change:

```python
# In web_app.py, modify the last line:
socketio.run(app, host='0.0.0.0', port=5000)  # Change 5000 to desired port
```

**IMPORTANT**: After changing port, update firewall rules:
```bash
sudo firewall-cmd --permanent --add-port=YOUR_PORT/tcp
sudo firewall-cmd --reload
```

**Logging Configuration:**
Web app logs to `/tmp/web_app.log` by default. To change:

```python
# In web_app.py:
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/your/custom/path.log'),  # Change path
        logging.StreamHandler()
    ]
)
```

### Remote Server Configuration

Ensure your MCP server is properly configured and accessible:

```bash
# Test MCP server directly
/opt/nodejs/bin/node /home/mcpuser/mcp-server/build/index.js

# Should output MCP protocol messages
# Press Ctrl+C to exit

# Verify SSH access (if managing remote server)
ssh mcpuser@192.168.242.135
```

### Quick Action Customization

To customize the 6 quick action buttons in web interface:

**Edit `templates/index.html`**, find the quick actions section:

```html
<button class="quick-action-btn" onclick="sendQuickAction('Check system information')">
    <i class="fas fa-info-circle"></i> System Info
</button>
```

Change the text in `sendQuickAction('...')` to your desired prompt.

**⚠️ IMPORTANT**: After editing `index.html`, you **MUST** restart the web server:
```bash
# Find and kill the process
pkill -f web_app.py

# Restart
python web_app.py
# Or: nohup python web_app.py > /tmp/web_app.log 2>&1 &
```

**Also clear browser cache** to see changes:
- Chrome/Edge: Ctrl+Shift+R or Ctrl+F5
- Firefox: Ctrl+Shift+R
- Or open incognito/private window

## Usage

### Web Interface

#### Starting the Server

```bash
# Navigate to project directory
cd /home/mcpuser/mcp-gemini-client

# Activate virtual environment
source venv_client/bin/activate

# Start web server (foreground)
python web_app.py

# Or start in background with logging
nohup python web_app.py > /tmp/web_app.log 2>&1 &

# Check if running
ps aux | grep web_app.py
netstat -tulpn | grep 5000
```

#### Stopping the Server

```bash
# Find process ID
ps aux | grep web_app.py

# Kill process
kill <PID>

# Or kill by name
pkill -f web_app.py

# Verify stopped
ps aux | grep web_app.py
```

#### Restarting the Server

**When to restart:**
- After editing `index.html` template
- After changing `.env` configuration
- After updating `web_app.py` code
- After Python package updates

```bash
# One-liner restart
pkill -f web_app.py && python web_app.py

# Background restart with logging
pkill -f web_app.py && nohup python web_app.py > /tmp/web_app.log 2>&1 &
```

#### Using the Web Interface

1. **Open Browser**: `http://192.168.242.135:5000`

2. **Connect to MCP Server**:
   - Click "Connect to MCP Server" button in sidebar
   - Wait for status to show "🟢 Connected"
   - Connection indicator turns green

3. **Chat with AI**:
   ```
   Type in message box: "What's the system uptime?"
   Press Enter or click Send
   ```

4. **Use Quick Actions**:
   - Click any of the 6 pre-configured buttons:
     * System Info
     * Disk Usage
     * Memory Status
     * List Services
     * List Users
     * Top Processes

5. **View Conversation History**:
   - All messages appear in chat area
   - Color coded: User (blue), AI (green), System (orange), Error (red)
   - Scrolls automatically to latest message

6. **Disconnect**:
   - Click "Disconnect from MCP" when done
   - Status shows "🔴 Disconnected"

#### Example Web Conversations

**System Health Check:**
```
You: Check system health
AI: ✓ CPU Usage: 12%
    ✓ Memory: 45% used (3.4GB / 7.6GB)
    ✓ Disk: 72% used (100GB / 140GB)
    ✓ Load Average: 0.45, 0.52, 0.48
    System is healthy!
```

**Service Management:**
```
You: Is httpd running?
AI: Yes, httpd (Apache HTTP Server) is active and running.
    Started: 2 days ago
    Status: active (running)
    PID: 1234

You: Restart it
AI: ✓ httpd service restarted successfully
    New PID: 5678
```

### CLI Client

**System Monitoring:**
```
You: What's the CPU usage?
Assistant: CPU usage is at 15% with load averages of 0.52, 0.48, 0.44...

You: Show me the top 5 processes by memory
Assistant: Here are the top 5 processes by memory usage:
1. java - 1.2GB
2. docker - 850MB
...
```

**User Management:**
```
You: Create a new user called 'devuser' and add them to the docker group
Assistant: ✓ Created user 'devuser' with home directory /home/devuser
✓ Added devuser to docker group successfully
```

**Service Control:**
```
You: Is nginx running?
Assistant: Yes, nginx is active and running since 2 days ago.

You: Restart it
Assistant: ✓ Nginx service restarted successfully
```

**Multi-Step Operations:**
```
You: Check disk usage, and if it's over 80%, list the largest directories
Assistant: Disk usage is at 85% (120GB used of 140GB).
Here are the largest directories:
1. /var/log - 45GB
2. /home/user/backups - 32GB
3. /tmp - 8GB
```

## Available Actions

The agent has access to 100+ system administration actions organized into categories:

### System Operations
- `execute` - Run arbitrary commands
- `test_connection` - Test connectivity
- `system_info`, `cpu_info`, `memory_info`, `disk_info`
- `system_monitor`, `system_health`

### File Management
- `create_file`, `read_file`, `write_file`, `delete_file`
- `upload_file`, `download_file`
- `search_files`, `change_permissions`, `change_owner`
- `compress_file`, `extract_archive`

### User & Group Management
- `create_user`, `delete_user`, `modify_user`
- `list_users`, `change_password`
- `create_group`, `add_to_group`, `remove_from_group`

### Package Management
- `install_package`, `remove_package`, `update_package`
- `search_package`, `list_packages`

### Service Control
- `start_service`, `stop_service`, `restart_service`
- `enable_service`, `disable_service`, `service_status`

### Network Operations
- `open_port`, `close_port`, `list_open_ports`
- `firewall_status`, `add_firewall_rule`
- `ping_test`, `traceroute`, `dns_lookup`

### Process Management
- `list_processes`, `kill_process`, `process_info`
- `top_cpu_processes`, `top_memory_processes`

### Security & Audit
- `failed_logins`, `sudo_logs`
- `selinux_status`, `set_selinux`
- `audit_permissions`

### Docker/Containers
- `docker_ps`, `docker_start`, `docker_stop`
- `docker_logs`, `docker_exec`, `docker_images`

### Databases
- `mysql_query`, `postgres_query`, `redis_cli`, `mongodb_query`
- `backup_mysql`, `backup_postgres`

### Backup & Recovery
- `backup_directory`, `backup_database`, `restore_backup`

And many more! See the MCP server documentation for complete list.

## Project Structure

```
mcp-gemini-client/
├── web_app.py              # Flask web server with SocketIO (MAIN WEB INTERFACE)
├── client.py               # CLI client with MCP integration (MAIN CLI)
├── templates/
│   └── index.html          # Web UI (dark theme, purple/blue gradient)
├── requirements-web.txt    # Web interface dependencies
├── requirements.txt        # CLI client dependencies
├── .env                    # Configuration (API keys, paths) - CREATE THIS
├── .env.example            # Template for .env file
├── README.md               # This file
├── list_models.py          # List available Gemini models
├── deploy.sh               # Linux deployment script
└── venv_client/            # Python virtual environment (created during install)
```

## Code Architecture

### `web_app.py` - Web Server (190+ lines)

**Purpose**: Flask web application with WebSocket support for real-time AI chat.

**Key Components**:

1. **Global Variables**
   ```python
   mcp_client = None           # Not used (creates fresh per request)
   chat_histories = {}         # Per-session conversation history
   mcp_connected = False       # Connection status flag
   ```

2. **Routes**
   - `GET /` - Serves `index.html` template
   
3. **WebSocket Events**
   - `connect` - Client connects
   - `connect_mcp` - Establish MCP server connection
   - `send_message` - User sends chat message
   - `quick_action` - User clicks quick action button
   - `disconnect_mcp` - Close MCP connection

4. **Core Function: `chat_with_fresh_client()`**
   ```python
   async def chat_with_fresh_client():
       """
       Creates NEW MCPGeminiClient for each request.
       Why? Prevents event loop conflicts from async reuse.
       Trade-off: 2-3s overhead vs 100% reliability.
       """
       temp_client = MCPGeminiClient()
       await temp_client.connect_to_server()
       result = await temp_client.chat(message, history)
       await temp_client.close()
       return result
   ```

5. **Background Threading**
   - Each WebSocket request runs in separate thread
   - Isolated `asyncio` event loop per thread
   - 90-second timeout per request

6. **Logging**
   - Level: INFO (change to DEBUG for verbose)
   - Output: `/tmp/web_app.log` + console
   - Includes: Requests, tool calls, errors

**Configuration**:
```python
# Port and host
socketio.run(app, host='0.0.0.0', port=5000)

# Timeout
timeout=90.0  # seconds

# Logging
logging.basicConfig(level=logging.INFO)
```

### `client.py` - CLI Client (208 lines)

**Purpose**: Command-line MCP client with Gemini AI integration.

**Main Class: `MCPGeminiClient`**

**Methods**:

1. **`__init__()`**
   - Loads environment variables from `.env`
   - Configures Gemini API
   - Sets model name (default: `gemini-2.5-flash`)

2. **`connect_to_server()`**
   - Creates stdio transport to MCP server
   - Starts Node.js process with MCP server
   - Initializes MCP session
   - Lists available tools

3. **`convert_mcp_tools_to_gemini(tools)`**
   - Transforms MCP tool schemas to Gemini function declarations
   - Removes unsupported JSON schema fields
   - Returns format compatible with Gemini API

4. **`call_tool(tool_name, arguments)`**
   - Calls MCP server tool via protocol
   - Passes arguments as JSON
   - Returns tool execution result

5. **`chat(user_message, chat_history=[])`**
   - Main conversation loop
   - Sends message to Gemini with tool declarations
   - Handles function calling (up to 5 iterations)
   - Synthesizes multi-step results
   - Returns final AI response

6. **`close()`**
   - Cleans up MCP session
   - Closes stdio transport

**Helper Functions**:

- **`clean_schema_for_gemini(schema)`**
  - Recursively removes unsupported JSON schema fields
  - Fields removed: `anyOf`, `allOf`, `$ref`, `additionalProperties`
  - Ensures Gemini compatibility

**Usage**:
```python
client = MCPGeminiClient()
await client.connect_to_server()
response = await client.chat("Check memory usage")
print(response)
await client.close()
```

### `templates/index.html` - Web UI (16KB)

**Purpose**: Dark-themed web interface for AI chat.

**Design**:
- **Layout**: Two-panel (300px sidebar + main chat area)
- **Color Scheme**: 
  - Background: Purple/blue gradient
  - Panels: Dark (#1e1e1e)
  - Text: White (#e0e0e0)
  - Accents: Purple (#9333ea), Blue (#3b82f6)
- **Fonts**: System fonts with fallbacks

**Components**:

1. **Sidebar (300px left)**
   - Title: "🤖 Rahul's SysAdmin AI"
   - Connection controls (Connect/Disconnect buttons)
   - Status indicator (🟢 Connected / 🔴 Disconnected)
   - 6 Quick Action buttons:
     * System Info
     * Disk Usage
     * Memory Status
     * List Services
     * List Users
     * Top Processes

2. **Chat Area (main)**
   - Message list (scrollable)
   - Message input box
   - Send button
   - Typing indicator

3. **Message Types**
   - User: Blue background, right-aligned
   - Assistant: Green background, left-aligned
   - System: Orange background, centered
   - Error: Red background, centered

**JavaScript Features**:
- Socket.IO client integration
- Auto-scroll to latest message
- Enter key to send
- Typing indicator animation
- Connection status management

**Customization**:
```html
<!-- Change title -->
<h1>🤖 Your Name Here</h1>

<!-- Change quick action -->
<button onclick="sendQuickAction('Your prompt here')">
    <i class="fas fa-icon"></i> Button Label
</button>

<!-- Change colors -->
<style>
    :root {
        --primary-color: #9333ea;  /* Purple */
        --secondary-color: #3b82f6;  /* Blue */
    }
</style>
```

### Other Files

**`requirements-web.txt`**:
```
flask>=3.0.0
flask-socketio>=5.3.0
python-socketio>=5.11.0
mcp
google-generativeai
python-dotenv
```

**`requirements.txt`** (CLI only):
```
mcp
google-generativeai
python-dotenv
```

**`.env.example`**:
```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-2.5-flash
MCP_NODE_PATH=/path/to/node
MCP_SERVER_PATH=/path/to/mcp-server/build/index.js
```

## Troubleshooting

### Web Interface Issues

#### 1. **Web Page Won't Load / Connection Refused**

**Symptoms**: Browser shows "Connection refused" or "Can't reach this page"

**Solutions**:
```bash
# Check if web server is running
ps aux | grep web_app.py

# If not running, start it
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate
python web_app.py

# Check if port 5000 is open
netstat -tulpn | grep 5000
# Should show: tcp 0.0.0.0:5000 LISTEN

# Check firewall
sudo firewall-cmd --list-ports
# Should include: 5000/tcp

# If not, add firewall rule
sudo firewall-cmd --permanent --add-port=5000/tcp
sudo firewall-cmd --reload
```

#### 2. **Changes to index.html Not Showing**

**Symptoms**: Edited `templates/index.html` but changes don't appear in browser

**Solutions**:
```bash
# STEP 1: Restart web server (REQUIRED)
pkill -f web_app.py
python web_app.py
# Or: nohup python web_app.py > /tmp/web_app.log 2>&1 &

# STEP 2: Clear browser cache
# Chrome/Edge: Ctrl+Shift+R or Ctrl+F5
# Firefox: Ctrl+Shift+R
# Safari: Cmd+Shift+R

# STEP 3: Or use incognito/private browsing mode

# STEP 4: Verify file was actually saved
cat templates/index.html | grep "your-change"
```

**Why Restart is Required:**
Flask caches templates in production mode. Restarting flushes the cache. In development mode (`debug=True`), Flask auto-reloads, but this is disabled in production for performance.

#### 3. **"Connect to MCP Server" Button Does Nothing**

**Symptoms**: Click button, nothing happens or shows error

**Check Browser Console**:
```
F12 → Console tab
Look for errors in red
```

**Common Issues**:

A. **SocketIO Connection Failed**
```bash
# Check web server logs
tail -f /tmp/web_app.log

# Look for:
# "ERROR" or "Exception" messages
```

B. **MCP Server Not Running**
```bash
# Test MCP server manually
/opt/nodejs/bin/node /home/mcpuser/mcp-server/build/index.js
# Should output MCP protocol JSON

# If error, check Node.js installation
/opt/nodejs/bin/node --version
# Should show v16+ or v18+
```

C. **Wrong Paths in .env**
```bash
# Verify .env file exists
cat /home/mcpuser/mcp-gemini-client/.env

# Check each path:
ls -la /opt/nodejs/bin/node
ls -la /home/mcpuser/mcp-server/build/index.js

# Test paths directly
/opt/nodejs/bin/node /home/mcpuser/mcp-server/build/index.js
```

#### 4. **AI Responses Are Very Slow (> 60 seconds)**

**Symptoms**: Message sent, typing indicator shows, but takes forever

**Reasons**:
- Fresh MCP client created per request (2-3s overhead)
- Gemini API processing time (varies)
- Complex multi-step operations
- Network latency

**Check Logs**:
```bash
# Monitor logs in real-time
tail -f /tmp/web_app.log

# Look for:
# "Creating fresh MCP client..."
# "Tool called: remote_management"
# "Chat completed"

# Check for errors:
grep ERROR /tmp/web_app.log
```

**Timeout Settings**:
Current timeout is 90 seconds. To adjust:

```python
# In web_app.py, find:
@socketio.on('send_message')
def handle_send_message(data):
    # Change timeout value (in seconds)
    result = await asyncio.wait_for(
        chat_with_fresh_client(),
        timeout=120.0  # Change from 90 to 120
    )
```

**⚠️ Remember**: Restart server after changes!

#### 5. **"Gemini API Quota Exceeded" Error**

**Symptoms**: Error message mentions quota, rate limit, or 429 error

**Solutions**:

A. **Check API Quota**:
```
Visit: https://aistudio.google.com/app/apikey
Check: Quota usage dashboard
```

B. **Wait for Quota Reset**:
- Free tier: 60 requests per minute
- Resets every minute

C. **Switch Models**:
```env
# In .env, try different model
GEMINI_MODEL=gemini-2.5-flash  # Usually more stable
# or
GEMINI_MODEL=gemini-1.5-flash
```

D. **Upgrade API Tier** (if needed):
Visit: https://ai.google.dev/pricing

#### 6. **Chat History Lost After Refresh**

**Expected Behavior**: Chat history is stored per browser session only.

**Reason**: History stored in JavaScript variable, not persisted to disk.

**Workaround**: Keep browser tab open for continuous session.

**To Add Persistence** (requires code changes):
- Store history in browser localStorage
- Or implement server-side session storage

### CLI Client Issues

#### 7. **`GEMINI_API_KEY not found` Error**

**Solution**:
```bash
# Check .env file exists
ls -la /home/mcpuser/mcp-gemini-client/.env

# If missing, create it
cat > .env << 'EOF'
GEMINI_API_KEY=your_actual_key_here
GEMINI_MODEL=gemini-2.5-flash
MCP_NODE_PATH=/opt/nodejs/bin/node
MCP_SERVER_PATH=/home/mcpuser/mcp-server/build/index.js
EOF

# Verify contents (should NOT show actual key in logs)
cat .env
```

#### 8. **`Connection refused to MCP server` Error**

**Solutions**:
```bash
# A. Verify MCP server path
ls -la /home/mcpuser/mcp-server/build/index.js

# B. Test MCP server manually
/opt/nodejs/bin/node /home/mcpuser/mcp-server/build/index.js

# C. Check Node.js path
which node
/opt/nodejs/bin/node --version

# D. Update .env with correct paths
nano .env  # or vim .env
```

#### 9. **`ModuleNotFoundError: No module named 'mcp'`**

**Symptoms**: Python import error when running client

**Solution**:
```bash
# Ensure virtual environment is activated
source venv_client/bin/activate

# Check if prompt shows (venv_client)
# Should see: (venv_client) [mcpuser@hostname]$

# Reinstall dependencies
pip install -r requirements-web.txt

# Verify installation
pip list | grep mcp
pip list | grep google-generativeai

# If still fails, recreate venv
deactivate
rm -rf venv_client
python3.11 -m venv venv_client
source venv_client/bin/activate
pip install -r requirements-web.txt
```

### General Issues

#### 10. **"Permission Denied" Errors**

**Symptoms**: Can't read/write files, execute commands

**Solutions**:
```bash
# Check file permissions
ls -la /home/mcpuser/mcp-gemini-client/

# Fix permissions if needed
chmod +x web_app.py client.py
chmod 644 .env
chmod 644 templates/index.html

# Check directory ownership
sudo chown -R mcpuser:mcpuser /home/mcpuser/mcp-gemini-client/
```

#### 11. **Python Version Mismatch**

**Symptoms**: "Python 3.11 required" or syntax errors

**Solution**:
```bash
# Check Python version
python3 --version
python3.11 --version

# If 3.11 not available, install it
sudo dnf install python3.11

# Recreate venv with correct Python
python3.11 -m venv venv_client
source venv_client/bin/activate
pip install -r requirements-web.txt
```

#### 12. **Network/Firewall Issues**

**Symptoms**: Can't access web interface from other machines

**Solutions**:
```bash
# Check firewall status
sudo firewall-cmd --state

# List all ports
sudo firewall-cmd --list-all

# Add port if missing
sudo firewall-cmd --permanent --add-port=5000/tcp
sudo firewall-cmd --reload

# Test from another machine
curl http://192.168.242.135:5000
# Should return HTML

# Check if service is listening on all interfaces
netstat -tulpn | grep 5000
# Should show: 0.0.0.0:5000 (not 127.0.0.1:5000)
```

#### 13. **MCP Server Crashes or Hangs**

**Symptoms**: Web interface connects but tool calls fail

**Check MCP Server Logs**:
```bash
# Run MCP server manually to see errors
cd /home/mcpuser/mcp-server
/opt/nodejs/bin/node build/index.js

# Check for:
# - Syntax errors in index.js
# - Missing dependencies
# - SSH connection failures

# If SSH issues (for remote management):
ssh-keygen -t rsa  # Generate keys if needed
ssh-copy-id remoteuser@remotehost
ssh remoteuser@remotehost  # Test connection
```

#### 14. **High Memory Usage**

**Symptoms**: Server becomes slow, runs out of memory

**Check Usage**:
```bash
# Monitor memory
free -h
top -o %MEM

# Find memory-heavy processes
ps aux --sort=-%mem | head -10

# Check web app memory usage
ps aux | grep web_app.py
```

**Solutions**:
```bash
# Restart web server to free memory
pkill -f web_app.py
python web_app.py

# Limit Python memory (add to systemd service if using)
ulimit -v 1048576  # 1GB limit

# Consider adding swap if needed
sudo dd if=/dev/zero of=/swapfile bs=1M count=2048
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

### Debug Mode

#### Enable Verbose Logging

**For Web App**:
```python
# In web_app.py, change:
logging.basicConfig(level=logging.DEBUG)  # Was INFO

# Shows:
# - All HTTP requests
# - WebSocket messages
# - MCP communication
# - Tool calls with full data
```

**For CLI Client**:
```python
# Add at top of client.py:
import logging
logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

#### Testing Components Individually

```bash
# Test Gemini API
python -c "
import google.generativeai as genai
genai.configure(api_key='YOUR_KEY')
model = genai.GenerativeModel('gemini-2.5-flash')
response = model.generate_content('Hello')
print(response.text)
"

# Test MCP server
/opt/nodejs/bin/node /home/mcpuser/mcp-server/build/index.js

# Test network connectivity
ping 192.168.242.135
telnet 192.168.242.135 5000

# Test WebSocket
# Use browser extension: "Simple WebSocket Client"
# Connect to: ws://192.168.242.135:5000/socket.io/?transport=websocket
```

### Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| `Address already in use` | Port 5000 already taken | Kill existing process: `pkill -f web_app.py` |
| `Template not found: index.html` | Wrong working directory | `cd /home/mcpuser/mcp-gemini-client` |
| `GEMINI_API_KEY not found` | Missing .env file | Create `.env` with API key |
| `Connection refused` | MCP server not running | Start MCP server |
| `spawn sh ENOENT` | Shell not found | Check `MCP_NODE_PATH` in `.env` |
| `429 Quota exceeded` | Too many API calls | Wait 60 seconds or upgrade |
| `asyncio event loop error` | Client reuse issue | Fixed in current version (fresh client per request) |
| `Timeout after 90 seconds` | Slow API/network | Increase timeout in `web_app.py` |

### Getting Help

1. **Check Logs First**:
   ```bash
   tail -100 /tmp/web_app.log
   ```

2. **Browser Console** (F12 → Console) for frontend errors

3. **Test Individual Components** using commands above

4. **Verify Configuration**:
   ```bash
   cat .env  # Check paths and API key (be careful not to expose)
   ps aux | grep web_app.py  # Check if running
   netstat -tulpn | grep 5000  # Check if listening
   ```

5. **Restart Everything**:
   ```bash
   # Nuclear option - restart all components
   pkill -f web_app.py
   pkill -f node
   cd /home/mcpuser/mcp-gemini-client
   source venv_client/bin/activate
   python web_app.py
   ```

## Deployment to Production

### Production Deployment Checklist

**Before Deployment**:
- [ ] Obtain Gemini API key
- [ ] Verify Python 3.11+ installed on server
- [ ] Verify Node.js 16+ installed on server
- [ ] MCP server compiled and tested
- [ ] Firewall rules configured
- [ ] SSH access configured

**Deployment Steps**:

1. **Create Project Directory**:
   ```bash
   sudo mkdir -p /home/mcpuser/mcp-gemini-client
   sudo chown mcpuser:mcpuser /home/mcpuser/mcp-gemini-client
   cd /home/mcpuser/mcp-gemini-client
   ```

2. **Upload Files**:
   ```bash
   # From local machine (Windows PowerShell):
   scp -r * mcpuser@192.168.242.135:/home/mcpuser/mcp-gemini-client/
   
   # Verify files transferred
   ssh mcpuser@192.168.242.135 "ls -la /home/mcpuser/mcp-gemini-client/"
   ```

3. **Create Virtual Environment**:
   ```bash
   ssh mcpuser@192.168.242.135
   cd /home/mcpuser/mcp-gemini-client
   python3.11 -m venv venv_client
   source venv_client/bin/activate
   ```

4. **Install Dependencies**:
   ```bash
   pip install --upgrade pip
   pip install -r requirements-web.txt
   ```

5. **Configure Environment**:
   ```bash
   cat > .env << 'EOF'
   GEMINI_API_KEY=your_actual_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   MCP_NODE_PATH=/opt/nodejs/bin/node
   MCP_SERVER_PATH=/home/mcpuser/mcp-server/build/index.js
   EOF
   
   chmod 600 .env  # Secure the file
   ```

6. **Configure Firewall**:
   ```bash
   sudo firewall-cmd --permanent --add-port=5000/tcp
   sudo firewall-cmd --reload
   sudo firewall-cmd --list-ports  # Verify
   ```

7. **Test Web Server**:
   ```bash
   # Start in foreground for testing
   python web_app.py
   
   # In another terminal or from local machine:
   curl http://192.168.242.135:5000
   # Should return HTML
   ```

8. **Run in Background**:
   ```bash
   # Stop foreground process (Ctrl+C)
   
   # Start in background
   nohup python web_app.py > /tmp/web_app.log 2>&1 &
   
   # Verify running
   ps aux | grep web_app.py
   netstat -tulpn | grep 5000
   ```

9. **Access Web Interface**:
   - Open browser: `http://192.168.242.135:5000`
   - Click "Connect to MCP Server"
   - Test with "Check system memory"

### Production with Systemd Service

For production environments, use systemd to manage the web app:

**Create Service File**:
```bash
sudo nano /etc/systemd/system/rahul-sysadmin-ai.service
```

**Service Configuration**:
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

**Enable and Start Service**:
```bash
# Reload systemd
sudo systemctl daemon-reload

# Enable service to start at boot
sudo systemctl enable rahul-sysadmin-ai

# Start service
sudo systemctl start rahul-sysadmin-ai

# Check status
sudo systemctl status rahul-sysadmin-ai

# View logs
sudo journalctl -u rahul-sysadmin-ai -f

# Restart service (after updates)
sudo systemctl restart rahul-sysadmin-ai
```

**When to Restart Service**:
```bash
# After editing templates/index.html
sudo systemctl restart rahul-sysadmin-ai

# After editing web_app.py
sudo systemctl restart rahul-sysadmin-ai

# After editing .env
sudo systemctl restart rahul-sysadmin-ai

# After updating Python packages
sudo systemctl restart rahul-sysadmin-ai

# After MCP server updates (to reload tools)
sudo systemctl restart rahul-sysadmin-ai
```

### Maintenance Procedures

#### Regular Updates

**Update MCP Server**:
```bash
# 1. Edit src/index.ts with changes
cd /home/mcpuser/mcp-server
nano src/index.ts

# 2. Rebuild
npm run build

# 3. Restart web client (to reload tools)
cd /home/mcpuser/mcp-gemini-client
pkill -f web_app.py
python web_app.py &
# Or: sudo systemctl restart rahul-sysadmin-ai
```

**Update Web Interface**:
```bash
# 1. Edit templates/index.html
cd /home/mcpuser/mcp-gemini-client
nano templates/index.html

# 2. Restart web server (REQUIRED)
pkill -f web_app.py
python web_app.py &
# Or: sudo systemctl restart rahul-sysadmin-ai

# 3. Clear browser cache
# Chrome/Edge: Ctrl+Shift+R
# Or use incognito mode
```

**Update Python Dependencies**:
```bash
cd /home/mcpuser/mcp-gemini-client
source venv_client/bin/activate

# Update single package
pip install --upgrade google-generativeai

# Update all packages
pip install --upgrade -r requirements-web.txt

# Restart web server
pkill -f web_app.py
python web_app.py &
```

#### Monitoring

**Check Service Status**:
```bash
# Web app status
ps aux | grep web_app.py
netstat -tulpn | grep 5000

# Or with systemd
sudo systemctl status rahul-sysadmin-ai

# View logs
tail -f /tmp/web_app.log
# Or: sudo journalctl -u rahul-sysadmin-ai -f
```

**Monitor Resource Usage**:
```bash
# Memory and CPU
top -p $(pgrep -f web_app.py)

# Detailed stats
ps aux | grep web_app.py

# Network connections
ss -tupn | grep 5000
```

#### Backup

**Backup Configuration**:
```bash
# Create backup directory
mkdir -p ~/backups/mcp-gemini-client

# Backup important files
cd /home/mcpuser/mcp-gemini-client
cp .env ~/backups/mcp-gemini-client/.env.backup
cp templates/index.html ~/backups/mcp-gemini-client/index.html.backup
cp web_app.py ~/backups/mcp-gemini-client/web_app.py.backup

# Create timestamped backup
tar czf ~/backups/mcp-gemini-client-$(date +%Y%m%d-%H%M%S).tar.gz \
  .env templates/index.html web_app.py client.py requirements-web.txt
```

**Restore from Backup**:
```bash
# Extract backup
cd /home/mcpuser
tar xzf ~/backups/mcp-gemini-client-20241206-120000.tar.gz

# Restore specific files
cp ~/backups/mcp-gemini-client/.env.backup /home/mcpuser/mcp-gemini-client/.env

# Restart service
sudo systemctl restart rahul-sysadmin-ai
```

### Security Hardening

**Restrict Network Access**:
```bash
# Allow only specific IP addresses
sudo firewall-cmd --permanent --add-rich-rule='
  rule family="ipv4"
  source address="192.168.242.0/24"
  port protocol="tcp" port="5000" accept'

# Remove general port rule
sudo firewall-cmd --permanent --remove-port=5000/tcp
sudo firewall-cmd --reload
```

**Enable HTTPS** (optional, requires certificate):
```python
# In web_app.py:
if __name__ == '__main__':
    socketio.run(app, 
                 host='0.0.0.0', 
                 port=5000,
                 ssl_context=('/path/to/cert.pem', '/path/to/key.pem'))
```

**Set Up Reverse Proxy** (Nginx):
```nginx
# /etc/nginx/conf.d/sysadmin-ai.conf
server {
    listen 80;
    server_name sysadmin-ai.example.com;
    
    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Security Considerations

⚠️ **Important Security Notes:**

1. **API Key Protection**
   - Never commit `.env` file to git
   - Use environment variables in production
   - Rotate API keys regularly

2. **Command Execution**
   - Agent executes real system commands
   - Ensure MCP server has appropriate permissions
   - Review and validate all operations

3. **Remote Access**
   - Use SSH key authentication
   - Implement IP whitelisting where possible
   - Monitor all agent actions via logs

4. **Rate Limiting**
   - Gemini API has usage limits
   - Implement proper error handling
   - Consider caching for repeated queries

5. **Data Privacy**
   - Conversation history sent to Gemini API
   - Don't share sensitive passwords or keys in chat
   - Review Gemini API privacy policy

## Development

### Adding Custom Functions

To extend the agent with custom capabilities:

1. Add new tool to MCP server (`src/index.ts`)
2. Client automatically discovers new tools on connect
3. Gemini will use new tools based on descriptions

### Modifying Prompts

Enhance system behavior by adding custom instructions:

```python
# In client.py, modify the chat method
system_instruction = """
You are a helpful Linux system administrator.
Always confirm destructive operations before executing.
Provide clear, concise responses.
"""

model = genai.GenerativeModel(
    model_name=self.model_name,
    tools=[gemini_tool] if gemini_tool else None,
    system_instruction=system_instruction
)
```

### Testing

```bash
# Run connection tests
python test_connection.py

# Run simple client
python simple_client.py

# Run full client with debug output
python client.py
```

## Implemented Features

- [x] **Web-based UI** - Modern dark-themed interface with SocketIO
- [x] **Conversational Memory** - Per-session chat history
- [x] **100+ System Operations** - Via MCP server integration
- [x] **Function Calling** - Native Gemini 2.5 Flash tool integration
- [x] **Real-time Updates** - WebSocket communication
- [x] **Quick Actions** - Pre-configured system tasks
- [x] **CLI Client** - Full-featured terminal interface
- [x] **Custom Branding** - "Rahul's SysAdmin AI"
- [x] **Production Deployment** - Systemd service configuration
- [x] **Error Handling** - Comprehensive logging and debugging

## Limitations

- **Function Call Depth**: Maximum 5 iterations per conversation turn (Gemini API limit)
- **Context Window**: Limited by Gemini model context length (~1M tokens for 2.5 Flash)
- **API Rate Limits**: 
  - Free tier: 60 requests per minute
  - Subject to Google Gemini API quotas
- **Network Dependency**: Requires stable internet connection for Gemini API
- **Permission Constraints**: Limited by MCP server user permissions on remote host
- **Session-Based History**: Chat history not persisted across browser refreshes
- **Single Server Focus**: Currently manages one remote host at a time
- **Fresh Client Overhead**: 2-3 second delay per request due to fresh client instantiation

## Future Enhancements

- [ ] **Conversation Persistence** - Save chat history to database
- [ ] **Streaming Responses** - Real-time token-by-token output
- [ ] **Voice Interface** - Speech-to-text and text-to-speech
- [ ] **Multi-Server Management** - Manage multiple RHEL9 hosts
- [ ] **Advanced Dashboards** - System metrics visualization
- [ ] **Automated Task Scheduling** - Schedule recurring admin tasks
- [ ] **Integration with Monitoring Tools** - Prometheus, Grafana, Nagios
- [ ] **Role-Based Access Control** - Multiple users with different permissions
- [ ] **Audit Logging** - Track all admin actions for compliance
- [ ] **Custom Prompt Templates** - Save and reuse common queries
- [ ] **Bulk Operations** - Execute commands across multiple servers
- [ ] **Alert Integration** - Respond to system alerts automatically

## Author

**Rahul Vishwakarma**

Creator of Rahul's SysAdmin AI - An AI-powered system administration tool that makes Linux management conversational and intuitive.


## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request with clear description

## Support

For issues and questions:
- Review troubleshooting section
- Check MCP server logs
- Verify Gemini API status
- Open an issue on GitHub

## Acknowledgments

- Built with [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)
- Powered by [Google Gemini AI](https://ai.google.dev/)
- Inspired by the need for conversational system administration

---

**Made with ❤️ by Rahul Vishwakarma for DevOps and SysAdmins who prefer chatting over typing commands**
