# 🤖 Rahul's SysAdmin AI - RHEL9 Administration Suite

[![MCP](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-blue)](https://modelcontextprotocol.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.11+-green)](https://www.python.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini-2.0%20Flash-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

> **AI-Powered RHEL9 System Administration** - Manage your Linux servers through natural conversation via Web or CLI using Google Gemini AI and Model Context Protocol.

![Demo](https://img.shields.io/badge/Live%20Demo-Coming%20Soon-red)

---

## 🌟 **Features at a Glance**

| Interface | Description | Status |
|-----------|-------------|--------|
| 🌐 **Web Interface** | Modern dark theme with glassmorphism effects | ✅ Production Ready |
| 💻 **CLI Client** | Terminal-based AI assistant | ✅ Production Ready |
| 🔧 **MCP Server** | 100+ system administration tools | ✅ Production Ready |

---

## 🚀 **What Can It Do?**

Talk to your servers naturally:

```
You: "How much disk space do I have?"
AI: ✅ Your disk usage is at 72% (100GB used of 140GB)

You: "Is nginx running?"
AI: ✅ Yes, nginx is active and running since Dec 5

You: "Show me top CPU processes"
AI: ✅ Top 5 processes:
    1. mysql (25%)
    2. httpd (18%)
    ...
```

---

## 📱 **Multiple Access Methods**

### 1. **Web Interface** 
Beautiful dark theme UI with real-time chat
```
http://your-server:5000
```

### 2. **Command Line**
Terminal-based AI assistant for power users
```bash
python client.py "check system health"
```

---

## 🎯 **Quick Links**

| Resource | Description |
|----------|-------------|
| **[🤖 MCP Server](#-mcp-server-features)** | 100+ system administration tools (Node.js/TypeScript) |
| **[🌐 Web Client](./mcp-gemini-client/README.md)** | Python AI client with Flask web interface |
| **[🔄 Server Restart](./SERVER_RESTART_GUIDE.md)** | Recovery guide after server reboot |

---

## 📸 **Screenshots**

### Web Interface
here are some sample screenshots.

<img width="1903" height="824" alt="image" src="https://github.com/user-attachments/assets/cba8dc71-c3a2-4f29-a09e-031f1bca8ec7" />

<img width="1378" height="518" alt="image" src="https://github.com/user-attachments/assets/79b308b6-97bc-4367-b3a2-ad42f3e4c416" />

<img width="1347" height="292" alt="image" src="https://github.com/user-attachments/assets/e55075cb-105b-4c9c-88a1-647a27b9f693" />

<img width="1916" height="732" alt="image" src="https://github.com/user-attachments/assets/40a33403-85e9-4bb6-8943-5f36000dee91" />




---

## 🏗️ **Architecture**

```
┌─────────────────────────────────────────────────────────┐
│                    User Interfaces                       │
├──────────────┬───────────────────────────────────────────┤
│  Web Browser │   Terminal (CLI)                          │
│  (Port 5000) │   (python client.py)                      │
└──────┬───────┴──────┬────────────────────────────────────┘
       │              │
       └──────────────┘
                      │
       ┌──────────────▼──────────────────┐
       │   MCP Gemini Client (Python)    │
       │   - Google Gemini AI            │
       │   - Flask Web Server            │
       └──────────────┬──────────────────┘
                      │ STDIO
       ┌──────────────▼──────────────────┐
       │   MCP Server (Node.js/TypeScript)│
       │   - 100+ Administration Tools    │
       │   - SSH Command Execution        │
       └──────────────┬──────────────────┘
                      │ SSH
       ┌──────────────▼──────────────────┐
       │   RHEL9 Servers                  │
       │   - Master, Node1, Node2, etc.   │
       └──────────────────────────────────┘
```

---

## 🔧 **MCP Server Features**

## Features Overview

### 🔐 SSH & Connection Management
- SSH configuration and key management
- Add and manage remote hosts
- Generate and deploy SSH keys
- Create and manage SSH tunnels
- Test remote connections

### 📁 File & Directory Operations
- Complete CRUD operations (create, read, update, delete)
- Upload and download files
- Directory synchronization
- File search and permissions management
- Archive compression and extraction
- Symbolic links and file info

### 👥 User & Group Management
- Create, delete, and modify users
- Password management
- Group operations (create, delete, add/remove members)
- List users and groups
- Advanced user properties (UID, GID, home directory, shell)

### 📦 Package Management (DNF/YUM)
- Install, remove, and update packages
- System-wide updates
- Package search and information
- List installed packages

### ⚙️ Service Management (systemd)
- Start, stop, restart services
- Enable/disable services at boot
- Check service status
- Reload service configurations
- List all services

### 🌐 Network Operations
- Firewall management (firewalld)
- Port management (open/close ports)
- Network interface configuration
- Connection monitoring
- Diagnostic tools (ping, traceroute, DNS lookup)
- Port scanning and connectivity checks

### 🔍 Process Management
- List and monitor processes
- Kill processes with signals
- View top CPU/memory consumers
- Process tree visualization
- Start background processes
- Detailed process information

### 📊 System Monitoring
- Comprehensive system information
- CPU, memory, and disk monitoring
- System load and uptime
- User login tracking
- Real-time system monitoring
- Disk I/O and network statistics

### 📝 Log Management
- View and tail log files
- Search logs with patterns
- journalctl integration
- Log rotation
- Clear logs

### 🔒 Security & Audit
- Failed login attempts tracking
- Sudo command logs
- SELinux status and management
- Security audit for open ports
- File permission auditing
- Command history analysis

### ⏰ Cron & Scheduling
- List, add, and remove cron jobs
- Enable/disable cron jobs
- Schedule one-time jobs with 'at'
- Job management

### 💾 Disk & Storage
- Mount and unmount filesystems
- Disk health checks
- Partition management
- LVM information
- Storage usage analysis

### 💼 Backup & Recovery
- Directory and database backups
- Backup restoration
- List available backups
- Snapshot creation

### 🐳 Docker/Container Operations
- Container lifecycle management (start, stop, restart)
- View container logs
- Execute commands in containers
- Image management (pull, list, remove)
- List running containers

### 🗄️ Database Operations
- MySQL, PostgreSQL, Redis, MongoDB support
- Execute database queries
- Database backups
- Database-specific CLI access

### 🌍 Web Server Operations
- Nginx configuration testing and reload
- Apache configuration testing and reload
- Website availability checks
- SSL certificate information

### 🔧 System Configuration
- Hostname management
- Timezone configuration
- DNS settings
- Hosts file management
- NTP configuration
- System reboot and shutdown

### 📈 Performance & Troubleshooting
- I/O performance analysis
- Network speed testing
- Memory pressure monitoring
- Disk I/O statistics
- Network statistics
- System health diagnostics
- Slow system diagnosis

### 🤖 Scripts & Automation
- Execute remote scripts
- Create and manage scripts
- Schedule script execution
- List available scripts

## Installation

### Prerequisites
- Node.js 16 or higher
- npm
- RHEL9 system or compatible Linux distribution
- Appropriate permissions for system administration tasks

### Setup

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

## Usage

### With Claude Desktop

Add the server to your Claude Desktop configuration file (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "rhel9-admin": {
      "command": "node",
      "args": [
        "/ABSOLUTE/PATH/TO/build/index.js"
      ]
    }
  }
}
```

### With MCP Inspector (Testing)

Test the server using the MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node build/index.js
```

### With Rahul's SysAdmin AI (Recommended)

The best way to use this MCP server is through **[Rahul's SysAdmin AI](./mcp-gemini-client)** - a Python-based AI interface powered by Google Gemini:

**Web Interface** (Browser-based):
```bash
cd mcp-gemini-client
python web_app.py
# Access at http://192.168.242.135:5000
```

**CLI Interface** (Command-line):
```bash
cd mcp-gemini-client
python client.py
```

Features:
- 🤖 Natural language system administration
- 🌐 Modern dark-themed web UI with real-time chat
- 💬 Conversational context memory
- 🔧 100+ automated system operations
- 📊 Quick action buttons for common tasks

See [MCP Client README](./mcp-gemini-client/README.md) for detailed setup.
      "args": ["./build/index.js"]
    }
  }
}
```

### Remote Management via SSH

For managing remote RHEL9 systems, use SSH connection:

```json
{
  "mcpServers": {
    "rhel9-remote": {
      "command": "ssh",
      "args": [
        "-T",
        "user@remote-host",
        "node /path/to/mcp-server/build/index.js"
      ]
    }
  }
}
```

### Testing with MCP Inspector

Local testing:
```bash
npx @modelcontextprotocol/inspector node build/index.js
```

Remote server testing:
```bash
npx @modelcontextprotocol/inspector ssh -T user@remote-host "node /path/to/mcp-server/build/index.js"
```

## Tool Reference

### remote_management

The comprehensive remote management tool with 100+ actions. All operations support remote execution via SSH.

**Core Parameters:**
- `action` (required): The management action to perform (see Actions section below)
- `host` (optional): Remote host address or alias
- `user` (optional): Remote username
- `port` (optional): SSH port (default: 22)
- `keyPath` (optional): Path to SSH key

**Action-Specific Parameters:**

#### SSH & Connection
- `command`: Command to execute
- `localPort`, `remotePort`: For SSH tunnels

#### File Operations
- `filePath`: Target file path
- `content`: File content for write operations
- `source`, `destination`: For copy/move operations
- `pattern`: Search pattern
- `permissions`: File permissions (e.g., "755")
- `owner`, `group`: Ownership settings
- `recursive`: Recursive operation flag

#### User/Group Management
- `username`: Username
- `password`: User password
- `groupName`: Group name
- `uid`, `gid`: User/Group IDs
- `homeDir`: Home directory path
- `shell`: User shell

#### Package Management
- `packageName`: Package name

#### Service Management
- `serviceName`: Service name

#### Network Operations
- `portNumber`: Port number
- `protocol`: Protocol (tcp/udp)
- `ipAddress`: IP address
- `interface`: Network interface name
- `zone`: Firewall zone (default: public)

#### Process Management
- `pid`: Process ID
- `processName`: Process name
- `signal`: Kill signal (default: TERM)

#### Log Management
- `logFile`: Log file path
- `lines`: Number of lines to display (default: 50)

#### Database Operations
- `database`: Database name
- `query`: SQL/NoSQL query
- `dbUser`, `dbPassword`: Database credentials

#### Container Operations
- `container`: Container name or ID
- `image`: Container image name

#### Backup Operations
- `backupPath`: Backup destination
- `compression`: Use compression (default: true)

#### System Configuration
- `hostname`: System hostname
- `timezone`: Timezone (e.g., "America/New_York")
- `dnsServer`: DNS server address

#### Cron/Scheduling
- `cronSchedule`: Cron expression (e.g., "0 2 * * *")
- `cronCommand`: Command to schedule

#### General Options
- `options`: Additional command options
- `force`: Force operation (default: false)

## Action Categories

### Basic Operations
- `execute` - Execute arbitrary command
- `test_connection` - Test remote connectivity

### SSH Management
- `ssh_config` - View SSH configuration
- `add_host` - Add host to SSH config
- `generate_key` - Generate SSH key pair
- `deploy_key` - Deploy SSH key to remote host
- `list_keys` - List SSH keys
- `tunnel_create` - Create SSH tunnel
- `tunnel_list` - List active tunnels
- `tunnel_close` - Close SSH tunnel

### File Operations
- `create_file`, `create_directory` - Create files/directories
- `delete_file`, `delete_directory` - Delete files/directories
- `read_file` - Read file contents
- `write_file` - Write to file
- `append_file` - Append to file
- `edit_file` - Edit file in place
- `upload_file`, `download_file` - Transfer files
- `sync_directory` - Synchronize directories
- `list_directory` - List directory contents
- `search_files` - Search for files
- `change_permissions` - Modify file permissions
- `change_owner` - Change file ownership
- `create_symlink` - Create symbolic link
- `compress_file`, `extract_archive` - Archive operations
- `file_info` - Get file metadata

### User Management
- `create_user`, `delete_user`, `modify_user` - User operations
- `list_users` - List all users
- `change_password` - Change user password
- `add_to_group`, `remove_from_group` - Group membership
- `list_groups`, `create_group`, `delete_group` - Group operations

### Package Management
- `install_package`, `remove_package`, `update_package` - Package operations
- `update_system` - System-wide update
- `search_package` - Search packages
- `list_packages` - List installed packages
- `package_info` - Package details

### Service Management
- `start_service`, `stop_service`, `restart_service` - Service control
- `enable_service`, `disable_service` - Boot configuration
- `service_status` - Check status
- `list_services` - List all services
- `reload_service` - Reload configuration

### Network Operations
- `open_port`, `close_port` - Port management
- `list_open_ports` - List open ports
- `firewall_status`, `firewall_enable`, `firewall_disable` - Firewall control
- `add_firewall_rule`, `remove_firewall_rule`, `list_firewall_rules` - Rule management
- `network_interfaces` - List interfaces
- `set_ip_address` - Configure IP
- `network_connections` - Active connections
- `ping_test`, `traceroute`, `dns_lookup` - Network diagnostics
- `check_port` - Port connectivity check

### Process Management
- `list_processes` - List all processes
- `kill_process` - Terminate process
- `process_info` - Process details
- `top_cpu_processes`, `top_memory_processes` - Resource-heavy processes
- `process_tree` - Process hierarchy
- `start_background_process` - Start daemon

### System Monitoring
- `system_info` - System information
- `cpu_info`, `memory_info`, `disk_info` - Hardware info
- `disk_usage` - Disk space usage
- `check_load` - System load average
- `system_uptime` - Uptime information
- `who_logged_in` - Current users
- `last_logins` - Login history
- `system_monitor` - Real-time monitoring

### Log Management
- `view_logs` - View log files
- `tail_logs` - Follow log files
- `search_logs` - Search in logs
- `clear_logs` - Clear log files
- `log_rotate` - Rotate logs
- `journalctl_logs` - systemd journal logs

### Security & Audit
- `failed_logins` - Failed login attempts
- `sudo_logs` - Sudo command history
- `selinux_status`, `set_selinux` - SELinux management
- `list_open_ports_security` - Security audit for ports
- `check_rootkit` - Rootkit detection
- `last_commands` - Command history
- `audit_permissions` - Permission audit

### Cron & Scheduling
- `list_cron` - List cron jobs
- `add_cron`, `remove_cron` - Manage cron jobs
- `enable_cron`, `disable_cron` - Toggle cron jobs
- `list_at_jobs`, `schedule_at_job` - One-time scheduling

### Disk & Storage
- `mount_disk`, `unmount_disk` - Mount operations
- `list_mounts` - List mounted filesystems
- `check_disk_health` - Disk health status
- `disk_partitions` - Partition information
- `lvm_info` - LVM details
- `create_partition` - Create new partition

### Backup & Recovery
- `backup_directory`, `backup_database` - Create backups
- `restore_backup` - Restore from backup
- `list_backups` - List available backups
- `create_snapshot` - Create system snapshot

### Docker/Container Operations
- `docker_ps` - List containers
- `docker_start`, `docker_stop`, `docker_restart` - Container lifecycle
- `docker_logs` - View container logs
- `docker_exec` - Execute in container
- `docker_pull` - Pull image
- `docker_images` - List images
- `docker_rm` - Remove container

### Database Operations
- `mysql_query`, `postgres_query` - SQL queries
- `redis_cli` - Redis commands
- `mongodb_query` - MongoDB queries
- `backup_mysql`, `backup_postgres` - Database backups

### Web Server Operations
- `nginx_test`, `nginx_reload` - Nginx management
- `apache_test`, `apache_reload` - Apache management
- `check_website` - Website availability
- `ssl_cert_info` - SSL certificate details

### System Configuration
- `set_hostname` - Set hostname
- `set_timezone` - Configure timezone
- `set_dns` - DNS configuration
- `add_hosts_entry` - Modify /etc/hosts
- `configure_ntp` - NTP setup
- `system_reboot`, `system_shutdown` - Power management

### Performance & Troubleshooting
- `check_io` - I/O statistics
- `check_network_speed` - Network speed test
- `memory_pressure` - Memory pressure info
- `disk_io_stats` - Disk I/O statistics
- `network_stats` - Network statistics
- `diagnose_slow` - Diagnose slow system
- `system_health` - Overall health check

### Scripts & Automation
- `run_script` - Execute script
- `create_script` - Create new script
- `schedule_script` - Schedule script execution
- `list_scripts` - List available scripts

## Usage Examples

### Basic Connection Testing
```json
{
  "action": "test_connection",
  "host": "192.168.1.100",
  "user": "admin"
}
```

### Execute Command
```json
{
  "action": "execute",
  "command": "uptime",
  "host": "server1"
}
```

### File Operations
```json
{
  "action": "create_file",
  "filePath": "/tmp/test.txt",
  "content": "Hello World",
  "host": "server1"
}
```

### User Management
```json
{
  "action": "create_user",
  "username": "newuser",
  "homeDir": "/home/newuser",
  "shell": "/bin/bash"
}
```

### Service Management
```json
{
  "action": "restart_service",
  "serviceName": "nginx"
}
```

### Network Configuration
```json
{
  "action": "open_port",
  "portNumber": "8080",
  "protocol": "tcp",
  "zone": "public"
}
```

### System Monitoring
```json
{
  "action": "system_monitor"
}
```

### Log Analysis
```json
{
  "action": "search_logs",
  "logFile": "/var/log/messages",
  "pattern": "error",
  "lines": 100
}
```

### Docker Operations
```json
{
  "action": "docker_ps"
}
```

### Database Query
```json
{
  "action": "mysql_query",
  "database": "mydb",
  "query": "SELECT * FROM users LIMIT 10",
  "dbUser": "root"
}
```

### manage_packages
Manage system packages using dnf

**Parameters:**
- `action` (required): "install", "update", "remove", "list", or "search"
- `package` (optional): Package name

**Example:**
```
Install nginx
Search for python packages
```

### control_service
Control systemd services

**Parameters:**
- `action` (required): "start", "stop", "restart", "status", "enable", or "disable"
- `service` (required): Service name

**Example:**
```
Start nginx service
Check status of sshd
```

### analyze_logs
Read and analyze system logs

**Parameters:**
- `logFile` (required): Log file path (e.g., /var/log/messages)
- `lines` (optional): Number of lines to read (default: 50)
- `pattern` (optional): Pattern to search for

**Example:**
```
Read last 100 lines of /var/log/messages
Search for "error" in /var/log/secure
```

## Security Considerations

⚠️ **Critical Security Notes:**

1. **Root Privileges**: Many operations require root or sudo privileges. Configure passwordless sudo for automation or run with appropriate user permissions.

2. **SSH Key Security**: 
   - Always use SSH key authentication for remote connections
   - Protect private keys with appropriate permissions (chmod 600)
   - Never commit private keys to version control

3. **Command Execution**: This server executes arbitrary shell commands with the privileges of the running user. Potential risks:
   - Command injection vulnerabilities
   - Unauthorized system access
   - Data loss or corruption
   - System instability

4. **Access Control**: 
   - Limit MCP server access to trusted users only
   - Use firewall rules to restrict SSH access
   - Implement IP whitelisting where possible
   - Use SELinux or AppArmor for additional protection

5. **Audit Logging**: 
   - Enable and monitor system audit logs
   - Track all MCP server operations
   - Review sudo logs regularly (`/var/log/secure`)
   - Set up alerts for suspicious activities

6. **Network Security**:
   - Use SSH tunneling for remote connections
   - Disable password authentication (keys only)
   - Change default SSH port if exposed to internet
   - Use fail2ban or similar tools to prevent brute force attacks

7. **Database & Sensitive Data**:
   - Never hardcode database passwords
   - Use environment variables or secure vaults for credentials
   - Limit database user permissions to minimum required
   - Encrypt sensitive data in transit and at rest

8. **Container Security**:
   - Run containers with non-root users when possible
   - Limit container capabilities
   - Keep images updated and scan for vulnerabilities
   - Use resource limits to prevent DoS

9. **Production Use**: 
   - Thoroughly test all operations in development/staging first
   - Implement proper change management procedures
   - Have rollback plans for critical operations
   - Document all system modifications

10. **Principle of Least Privilege**:
    - Run MCP server with minimal required permissions
    - Use dedicated service accounts
    - Avoid running as root unless absolutely necessary
    - Regularly audit user permissions

## Best Practices

### Remote Server Configuration

1. **SSH Configuration** (`/etc/ssh/sshd_config`):
```bash
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
AllowUsers mcpuser
```

2. **Sudo Configuration** (for automation):
```bash
# Allow specific commands without password
mcpuser ALL=(ALL) NOPASSWD: /usr/bin/systemctl, /usr/bin/tail, /usr/bin/grep
```

3. **Firewall Rules**:
```bash
# Allow SSH only from specific IP
firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="192.168.1.0/24" port port="22" protocol="tcp" accept'
```

### Development Workflow

1. **Local Testing**: Always test actions locally before remote execution
2. **Version Control**: Keep server code in git with proper `.gitignore`
3. **Documentation**: Document all custom configurations and modifications
4. **Monitoring**: Set up monitoring for the MCP server process
5. **Backups**: Regular backups before making system changes

## Development

### Project Structure
```
.
├── src/
│   └── index.ts          # Main server implementation
├── build/                 # Compiled JavaScript output
├── .vscode/
│   └── mcp.json          # VS Code MCP configuration
├── package.json
├── tsconfig.json
└── README.md
```

### Build Commands

- `npm run build` - Compile TypeScript to JavaScript
- `npm run watch` - Watch mode for development
- `npm run prepare` - Pre-publish build step

## Troubleshooting

### Server Startup Issues

#### Server Won't Start

**Check Node.js**:
```bash
# Verify Node.js version (16+ required)
/opt/nodejs/bin/node --version

# Test server directly
cd /home/mcpuser/mcp-server
/opt/nodejs/bin/node build/index.js

# Should output MCP protocol JSON like:
# {"jsonrpc":"2.0","method":"notifications/initialized"}
```

**Check Build Directory**:
```bash
# Verify compiled JavaScript exists
ls -la /home/mcpuser/mcp-server/build/index.js

# If missing, rebuild
npm run build

# Check for build errors
npm run build 2>&1 | grep -i error
```

**Check Permissions**:
```bash
# Ensure executable permissions
chmod +x build/index.js
chmod +x node_modules/.bin/*

# Check ownership
ls -la build/index.js
# Should be: mcpuser:mcpuser (or your user)
```

### Connection Issues

#### SSH Connection Failures

**Verify SSH Configuration**:
```bash
# Test SSH manually
ssh remoteuser@remotehost

# Check SSH key permissions (CRITICAL)
ls -la ~/.ssh/
# id_rsa should be: -rw------- (600)
# id_rsa.pub should be: -rw-r--r-- (644)
# .ssh directory should be: drwx------ (700)

# Fix permissions if needed
chmod 600 ~/.ssh/id_rsa
chmod 644 ~/.ssh/id_rsa.pub
chmod 700 ~/.ssh
```

**Add Host to Known Hosts**:
```bash
# First connection requires manual acceptance
ssh-keyscan -H remotehost >> ~/.ssh/known_hosts

# Or connect manually once
ssh remoteuser@remotehost
# Type "yes" when prompted
```

#### MCP Client Can't Connect

**Verify Server Path**:
```bash
# Check path used by client
cat /home/mcpuser/mcp-gemini-client/.env | grep MCP_SERVER_PATH

# Verify file exists
ls -la /home/mcpuser/mcp-server/build/index.js

# Verify Node.js path
which node
ls -la /opt/nodejs/bin/node
```

**Test Server Manually**:
```bash
# Run server and check output
/opt/nodejs/bin/node /home/mcpuser/mcp-server/build/index.js

# Should print MCP protocol messages
# Ctrl+C to exit
```

### Performance Issues

#### Commands Timeout or Hang

**Check Remote Host Connectivity**:
```bash
# Ping remote host
ping -c 3 remotehost

# Test SSH with timeout
timeout 5 ssh remoteuser@remotehost "echo test"

# Check network latency
ssh remoteuser@remotehost "ping -c 3 localhost"
```

**Increase Timeout** (if needed):
```typescript
// In src/index.ts, find SSH execution and add timeout:
const result = await ssh.execCommand(command, {
  cwd: options?.cwd,
  timeout: 300000  // 5 minutes in milliseconds (default: 30s)
});
```

**Note**: After editing `index.ts`, rebuild with `npm run build`

#### High Resource Usage

**Monitor Server**:
```bash
# Check Node.js process
ps aux | grep node

# Monitor in real-time
top -p $(pgrep -f "node.*index.js")

# Check memory usage
free -h
```

**Limit Resources**:
```bash
# Set Node.js memory limit (512MB)
/opt/nodejs/bin/node --max-old-space-size=512 build/index.js

# Or use systemd service with resource limits (see Deployment section)
```

### Permission Issues

#### Permission Denied Errors

**For sudo Commands**:
```bash
# Configure passwordless sudo for specific commands
sudo visudo

# Add line (customize commands as needed):
mcpuser ALL=(ALL) NOPASSWD: /usr/bin/systemctl, /usr/bin/dnf, /usr/bin/firewall-cmd, /usr/bin/tail

# Test
sudo systemctl status sshd  # Should not prompt for password
```

**For File Operations**:
```bash
# Check file permissions
ls -la /path/to/file

# Fix ownership
sudo chown mcpuser:mcpuser /path/to/file

# Fix permissions
chmod 644 /path/to/file        # Read/write for owner, read for others
chmod 755 /path/to/directory   # Execute needed for directories
```

**For Log Files**:
```bash
# Add user to adm group (for log access)
sudo usermod -aG adm mcpuser

# Or use sudo for log reading (in visudo)
mcpuser ALL=(ALL) NOPASSWD: /usr/bin/tail /var/log/*

# Re-login for group changes to take effect
```

### Development Issues

#### After Updating index.ts

**IMPORTANT**: Always rebuild and restart after code changes!

```bash
cd /home/mcpuser/mcp-server

# Step 1: Rebuild TypeScript
npm run build

# Verify build succeeded
echo $?  # Should output: 0 (success)

# Check for errors
npm run build 2>&1 | grep -i error

# Verify output file timestamp
ls -la build/index.js
```

**Step 2: Restart MCP Server** (if running as service):
```bash
# Using systemd
sudo systemctl restart mcp-server

# Verify restart
sudo systemctl status mcp-server

# Check logs
journalctl -u mcp-server -n 50
```

**Step 3: Restart Web Client** (if using web interface):
```bash
# Web client caches MCP tools on connect
cd /home/mcpuser/mcp-gemini-client

# Kill web app
pkill -f web_app.py

# Restart web app
nohup python web_app.py > /tmp/web_app.log 2>&1 &

# Verify running
ps aux | grep web_app.py
```

**Step 4: Reconnect from Browser**:
- Click "Disconnect from MCP" button
- Wait 2 seconds
- Click "Connect to MCP Server" button
- Verify status shows "🟢 Connected"

#### TypeScript Compilation Errors

**Check TypeScript Version**:
```bash
npx tsc --version
# Should be 5.0 or higher

# Reinstall if needed
npm install --save-dev typescript
```

**Common Errors**:
```bash
# Error: Cannot find module 'node-ssh'
npm install node-ssh node-ssh2

# Error: Cannot find type definitions
npm install --save-dev @types/node

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Debugging

#### Enable Debug Output

**For MCP Server**:
```bash
# Run with Node.js debug flags
NODE_DEBUG=* /opt/nodejs/bin/node build/index.js

# Or with MCP Inspector
npx @modelcontextprotocol/inspector /opt/nodejs/bin/node build/index.js
```

**For Systemd Service**:
```bash
# Check logs
journalctl -u mcp-server -f

# Show last 100 lines
journalctl -u mcp-server -n 100

# Show errors only
journalctl -u mcp-server -p err

# Show logs since specific time
journalctl -u mcp-server --since "1 hour ago"
journalctl -u mcp-server --since "2024-12-06 10:00:00"
```

#### Test Individual Components

```bash
# Test Node.js
/opt/nodejs/bin/node --version
/opt/nodejs/bin/node -e "console.log('OK')"

# Test TypeScript compilation
cd /home/mcpuser/mcp-server
npm run build

# Test MCP server startup
/opt/nodejs/bin/node build/index.js
# Press Ctrl+C to exit

# Test SSH connection
ssh remoteuser@remotehost "echo test"

# Test sudo commands
sudo systemctl status sshd

# Test npm dependencies
npm list | grep node-ssh
```

#### Collect Debug Information

```bash
# System information
uname -a
cat /etc/os-release

# Node.js information
/opt/nodejs/bin/node --version
npm --version
npx tsc --version

# MCP server information
ls -la /home/mcpuser/mcp-server/build/
cat /home/mcpuser/mcp-server/package.json | grep version

# SSH configuration
cat ~/.ssh/config
ls -la ~/.ssh/

# Network status
netstat -tulpn | grep node
ss -tulpn | grep node

# Service status (if using systemd)
systemctl status mcp-server
systemctl status sshd
```

### Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| `Cannot find module 'node-ssh'` | Missing dependencies | Run `npm install` |
| `ENOENT: no such file or directory` | Wrong file path | Verify path exists, use absolute paths |
| `EACCES: permission denied` | Insufficient permissions | Check file/directory permissions, configure sudo |
| `Connection refused` | SSH server down or wrong host | Verify `systemctl status sshd`, check hostname/IP |
| `Host key verification failed` | New/changed SSH host key | Run `ssh-keyscan -H host >> ~/.ssh/known_hosts` |
| `Authentication failed` | Wrong SSH credentials | Check username, password, or SSH keys (600 perms) |
| `spawn sh ENOENT` | Shell not found | Verify shell exists: `which bash`, check PATH |
| `Timeout waiting for response` | Command took too long | Increase timeout in `index.ts`, check remote performance |
| `Command not found` | Binary not in PATH | Use absolute path or add to PATH |
| `Module build failed` | TypeScript error | Check `npm run build` output, fix syntax errors |

### Permission Denied Errors

**Issue**: Operations fail with "Permission denied"

**Solutions**:
```bash
# Option 1: Configure passwordless sudo for specific commands
sudo visudo
# Add line: mcpuser ALL=(ALL) NOPASSWD: /usr/bin/systemctl, /usr/bin/tail

# Option 2: Add user to appropriate groups
sudo usermod -aG wheel mcpuser  # For admin tasks
sudo usermod -aG adm mcpuser    # For log access
sudo usermod -aG docker mcpuser  # For Docker commands

# Option 3: Check file permissions
ls -la /path/to/file
chmod 755 /path/to/file
```

### Command Not Found

**Issue**: Commands like `free`, `node`, or `dnf` not found

**Solutions**:
```bash
# Check PATH
echo $PATH
which free
which node

# Use absolute paths in server code
/usr/bin/free -h
/opt/nodejs/bin/node

# Install missing packages
sudo dnf install procps-ng  # For 'free' command
```

### Connection Issues

**SSH Connection Failures**:
```bash
# Test SSH connectivity
ssh -v user@host

# Check SSH service
sudo systemctl status sshd

# Verify firewall rules
sudo firewall-cmd --list-all

# Test with key
ssh -i ~/.ssh/id_rsa user@host
```

**Node.js Not Found**:
```bash
# Verify Node.js installation
node --version

# Check Node.js path
which node

# Update PATH in shell profile
echo 'export PATH=/opt/nodejs/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### MCP Client Connection Issues

**Claude Desktop**:
1. Check config file syntax: `C:\Users\<user>\AppData\Roaming\Claude\claude_desktop_config.json`
2. Restart Claude Desktop completely
3. Check logs in Claude Desktop (Help → View Logs)
4. Verify SSH connection works manually first

**VS Code**:
1. Install GitHub Copilot extension with MCP support
2. Check `.vscode/mcp.json` configuration
3. Use absolute paths in configuration
4. Restart VS Code

### npm/Node.js Installation Issues

**SSL Certificate Errors**:
```bash
# Bypass SSL checks (temporary, use with caution)
npm config set strict-ssl false

# Install with ignore scripts
npm install --ignore-scripts
```

**Repository Errors**:
```bash
# Remove problematic repositories
sudo rm -f /etc/yum.repos.d/nodesource*.repo

# Clean dnf cache
sudo dnf clean all
```

### Performance Issues

**Slow Command Execution**:
- Check system resources: `top` or `htop`
- Review network latency: `ping remote-host`
- Monitor disk I/O: `iostat -x 1`
- Check SSH connection: Add compression with `-C` flag

**High Resource Usage**:
```bash
# Find resource-heavy processes
ps aux --sort=-%cpu | head -10
ps aux --sort=-%mem | head -10

# Set resource limits
ulimit -u 100  # Limit processes
ulimit -v 1048576  # Limit memory (1GB)
```

### Log File Access Issues

**Cannot Read Protected Logs**:
```bash
# Add user to appropriate group
sudo usermod -aG adm mcpuser

# Or configure sudo for log reading
mcpuser ALL=(ALL) NOPASSWD: /usr/bin/tail /var/log/*

# Or use journalctl for systemd logs
journalctl -xe --no-pager
```

### Database Connection Issues

**MySQL/PostgreSQL Access Denied**:
```bash
# Check database permissions
mysql -u root -p -e "SHOW GRANTS FOR 'user'@'localhost';"

# Grant necessary permissions
GRANT SELECT, INSERT, UPDATE ON database.* TO 'user'@'localhost';
```

### Docker Issues

**Permission Denied on Docker Socket**:
```bash
# Add user to docker group
sudo usermod -aG docker mcpuser

# Restart docker service
sudo systemctl restart docker

# Re-login for group changes to take effect
```

### Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| `ENOENT: no such file or directory` | File path incorrect or doesn't exist | Verify path, use absolute paths |
| `EACCES: permission denied` | Insufficient permissions | Use sudo or fix permissions |
| `command not found` | Command not in PATH | Use absolute path or install package |
| `Connection refused` | Service not running or firewall blocking | Start service, check firewall |
| `Authentication failed` | SSH key or password incorrect | Verify credentials, check key permissions |
| `spawn sh ENOENT` | Shell not found | Verify shell path in user settings |

### Debug Mode

Enable verbose logging:
```bash
# Run with Node.js debug output
NODE_DEBUG=* node build/index.js

# SSH with verbose output
ssh -vvv user@host

# MCP Inspector for debugging
npx @modelcontextprotocol/inspector node build/index.js
```

---

## 🚀 **Quick Installation**

### Prerequisites
- RHEL9 server (or compatible Linux)
- Node.js 18+ (for MCP Server)
- Python 3.11+ (for AI Client)
- Gemini API key ([Get it here](https://aistudio.google.com/app/apikey))

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/rhel9-mcp-sysadmin-ai.git
cd rhel9-mcp-sysadmin-ai
```

### 2. Install MCP Server
```bash
npm install
npm run build
node build/index.js  # Test it works
```

### 3. Install AI Client
```bash
cd mcp-gemini-client
python3.11 -m venv venv_client
source venv_client/bin/activate
pip install -r requirements-web.txt
```

### 4. Configure Environment
```bash
cp .env.example .env
nano .env  # Add your Gemini API key
```

### 5. Start Services
```bash
# Start Web Interface
python web_app.py
# Access: http://localhost:5000
```

---

## 📖 **Usage Examples**

### Web Interface
1. Open browser: `http://your-server:5000`
2. Click "Connect to MCP Server"
3. Start chatting: "Show me disk usage"

### CLI Client
```bash
python client.py "list all running services"
python client.py "check if nginx is running"
python client.py "show top 5 CPU processes"
```

---

## 🎓 **Learning Resources**

- **[Model Context Protocol](https://modelcontextprotocol.io/)** - Official MCP documentation
- **[Google Gemini AI](https://ai.google.dev/docs)** - Gemini API docs
- **[RHEL9 Documentation](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/9)** - Red Hat official docs

---

## 🤝 **Contributing**

Contributions are welcome! Please ensure:
- ✅ Code follows TypeScript/Python best practices
- ✅ All tools are properly documented
- ✅ Security implications are considered
- ✅ Tests are added for new features

### Development Setup
```bash
# MCP Server development
npm run dev

# Watch mode with auto-rebuild
npm run watch
```

---

## 📊 **Project Stats**

- **100+** System administration tools
- **2** Access interfaces (Web, CLI)
- **Multiple** remote servers supported
- **Natural language** processing with AI

---

## 🌟 **Star History**

If you find this project useful, please give it a ⭐ on GitHub!

---

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 **Author**

**Rahul Vishwakarma**
- 📧 Email: rahulvishwakarmadmo@gmail.com
- 💼 LinkedIn: [Connect with me](#)
- 🐙 GitHub: [@rahulvishwakarma](#)

---

## 🙏 **Acknowledgments**

- **Anthropic** - Model Context Protocol creators
- **Google** - Gemini AI platform
- **Red Hat** - RHEL9 operating system

---

## ⚠️ **Disclaimer**

This tool provides powerful system administration capabilities. Use responsibly and ensure you understand the implications of each command before execution. Always test in a non-production environment first.

---

## 💬 **Support**

- 🐛 **Issues**: [GitHub Issues](https://github.com/YOUR_USERNAME/rhel9-mcp-sysadmin-ai/issues)
- 📧 **Email**: rahulvishwakarmadmo@gmail.com
- 💬 **Discussions**: [GitHub Discussions](https://github.com/YOUR_USERNAME/rhel9-mcp-sysadmin-ai/discussions)

---

<div align="center">

**Made with ❤️ by Rahul Vishwakarma**

⭐ **Star this repo if you find it useful!** ⭐

</div>

