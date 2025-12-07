#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

// Comprehensive Remote Management Schema
const RemoteManagementSchema = z.object({
  action: z.enum([
    // Basic Operations
    "execute",
    "test_connection",
    
    // SSH & Connection Management
    "ssh_config",
    "add_host",
    "generate_key",
    "deploy_key",
    "list_keys",
    "tunnel_create",
    "tunnel_list",
    "tunnel_close",
    
    // File & Directory Operations
    "create_file",
    "create_directory",
    "delete_file",
    "delete_directory",
    "read_file",
    "write_file",
    "append_file",
    "edit_file",
    "upload_file",
    "download_file",
    "sync_directory",
    "list_directory",
    "search_files",
    "change_permissions",
    "change_owner",
    "create_symlink",
    "compress_file",
    "extract_archive",
    "file_info",
    
    // User Management
    "create_user",
    "delete_user",
    "modify_user",
    "list_users",
    "change_password",
    "add_to_group",
    "remove_from_group",
    "list_groups",
    "create_group",
    "delete_group",
    
    // Package Management
    "install_package",
    "remove_package",
    "update_package",
    "update_system",
    "search_package",
    "list_packages",
    "package_info",
    
    // Service Management
    "start_service",
    "stop_service",
    "restart_service",
    "enable_service",
    "disable_service",
    "service_status",
    "list_services",
    "reload_service",
    
    // Network Operations
    "open_port",
    "close_port",
    "list_open_ports",
    "firewall_status",
    "firewall_enable",
    "firewall_disable",
    "add_firewall_rule",
    "remove_firewall_rule",
    "list_firewall_rules",
    "network_interfaces",
    "set_ip_address",
    "network_connections",
    "ping_test",
    "traceroute",
    "dns_lookup",
    "check_port",
    
    // Process Management
    "list_processes",
    "kill_process",
    "process_info",
    "top_cpu_processes",
    "top_memory_processes",
    "process_tree",
    "start_background_process",
    
    // System Monitoring
    "system_info",
    "cpu_info",
    "memory_info",
    "disk_info",
    "disk_usage",
    "check_load",
    "system_uptime",
    "who_logged_in",
    "last_logins",
    "system_monitor",
    
    // Log Management
    "view_logs",
    "tail_logs",
    "search_logs",
    "clear_logs",
    "log_rotate",
    "journalctl_logs",
    
    // Security & Audit
    "failed_logins",
    "sudo_logs",
    "selinux_status",
    "set_selinux",
    "list_open_ports_security",
    "check_rootkit",
    "last_commands",
    "audit_permissions",
    
    // Cron & Scheduling
    "list_cron",
    "add_cron",
    "remove_cron",
    "enable_cron",
    "disable_cron",
    "list_at_jobs",
    "schedule_at_job",
    
    // Disk & Storage
    "mount_disk",
    "unmount_disk",
    "list_mounts",
    "check_disk_health",
    "disk_partitions",
    "lvm_info",
    "create_partition",
    
    // Backup & Recovery
    "backup_directory",
    "backup_database",
    "restore_backup",
    "list_backups",
    "create_snapshot",
    
    // Docker/Container Operations
    "docker_ps",
    "docker_start",
    "docker_stop",
    "docker_restart",
    "docker_logs",
    "docker_exec",
    "docker_pull",
    "docker_images",
    "docker_rm",
    
    // Database Operations
    "mysql_query",
    "postgres_query",
    "redis_cli",
    "mongodb_query",
    "backup_mysql",
    "backup_postgres",
    
    // Web Server Operations
    "nginx_test",
    "nginx_reload",
    "apache_test",
    "apache_reload",
    "check_website",
    "ssl_cert_info",
    
    // System Configuration
    "set_hostname",
    "set_timezone",
    "set_dns",
    "add_hosts_entry",
    "configure_ntp",
    "system_reboot",
    "system_shutdown",
    
    // Performance & Troubleshooting
    "check_io",
    "check_network_speed",
    "memory_pressure",
    "disk_io_stats",
    "network_stats",
    "diagnose_slow",
    "system_health",
    
    // Scripts & Automation
    "run_script",
    "create_script",
    "schedule_script",
    "list_scripts",
  ]).describe("Remote management action"),
  
  host: z.string().optional().describe("Remote host address or alias"),
  user: z.string().optional().describe("Remote user"),
  port: z.number().optional().default(22).describe("SSH port"),
  keyPath: z.string().optional().describe("Path to SSH key"),
  
  // Command & Execution
  command: z.string().optional().describe("Command to execute"),
  script: z.string().optional().describe("Script path or content"),
  
  // File Operations
  filePath: z.string().optional().describe("File path"),
  content: z.string().optional().describe("File content"),
  source: z.string().optional().describe("Source path"),
  destination: z.string().optional().describe("Destination path"),
  pattern: z.string().optional().describe("Search pattern"),
  permissions: z.string().optional().describe("File permissions (e.g., 755)"),
  owner: z.string().optional().describe("File owner"),
  group: z.string().optional().describe("File group"),
  
  // User/Group Operations
  username: z.string().optional().describe("Username"),
  password: z.string().optional().describe("Password"),
  groupName: z.string().optional().describe("Group name"),
  uid: z.number().optional().describe("User ID"),
  gid: z.number().optional().describe("Group ID"),
  homeDir: z.string().optional().describe("Home directory"),
  shell: z.string().optional().describe("User shell"),
  
  // Package Operations
  packageName: z.string().optional().describe("Package name"),
  
  // Service Operations
  serviceName: z.string().optional().describe("Service name"),
  
  // Network Operations
  portNumber: z.string().optional().describe("Port number"),
  protocol: z.string().optional().default("tcp").describe("Protocol (tcp/udp)"),
  ipAddress: z.string().optional().describe("IP address"),
  interface: z.string().optional().describe("Network interface"),
  zone: z.string().optional().default("public").describe("Firewall zone"),
  
  // Process Operations
  pid: z.number().optional().describe("Process ID"),
  processName: z.string().optional().describe("Process name"),
  signal: z.string().optional().default("TERM").describe("Kill signal"),
  
  // Log Operations
  logFile: z.string().optional().describe("Log file path"),
  lines: z.number().optional().default(50).describe("Number of lines"),
  
  // Database Operations
  database: z.string().optional().describe("Database name"),
  query: z.string().optional().describe("Database query"),
  dbUser: z.string().optional().describe("Database user"),
  dbPassword: z.string().optional().describe("Database password"),
  
  // Container Operations
  container: z.string().optional().describe("Container name/ID"),
  image: z.string().optional().describe("Container image"),
  
  // Backup Operations
  backupPath: z.string().optional().describe("Backup destination path"),
  compression: z.boolean().optional().default(true).describe("Use compression"),
  
  // System Configuration
  hostname: z.string().optional().describe("Hostname"),
  timezone: z.string().optional().describe("Timezone"),
  dnsServer: z.string().optional().describe("DNS server"),
  
  // Cron Operations
  cronSchedule: z.string().optional().describe("Cron schedule expression"),
  cronCommand: z.string().optional().describe("Cron command"),
  
  // Tunnel Operations
  localPort: z.number().optional().describe("Local port"),
  remotePort: z.number().optional().describe("Remote port"),
  
  // General Options
  options: z.string().optional().describe("Additional options"),
  force: z.boolean().optional().default(false).describe("Force operation"),
  recursive: z.boolean().optional().default(false).describe("Recursive operation"),
});

const server = new Server(
  {
    name: "rhel9-complete-remote-admin",
    version: "3.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

async function executeCommand(command: string): Promise<{ stdout: string; stderr: string }> {
  try {
    const { stdout, stderr } = await execAsync(command, { maxBuffer: 1024 * 1024 * 10 });
    return { stdout, stderr };
  } catch (error: any) {
    return {
      stdout: error.stdout || "",
      stderr: error.stderr || error.message || "Command execution failed",
    };
  }
}

function buildSSHCommand(host: string, user?: string, port?: number, keyPath?: string, options?: string): string {
  let sshCmd = "ssh";
  const sshOptions: string[] = [];
  
  if (port && port !== 22) sshOptions.push(`-p ${port}`);
  if (keyPath) sshOptions.push(`-i ${keyPath}`);
  if (options) sshOptions.push(options);
  
  const optionsStr = sshOptions.length > 0 ? ` ${sshOptions.join(" ")}` : "";
  const userHost = user ? `${user}@${host}` : host;
  
  return `${sshCmd}${optionsStr} ${userHost}`;
}

function escapeShellArg(arg: string): string {
  return arg.replace(/'/g, "'\\''");
}

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "remote_management",
        description: "Complete remote Linux/RHEL9 system administration - manage files, users, packages, services, network, firewall, processes, logs, databases, containers, backups, security, and everything else. Execute ANY sysadmin task on remote servers using natural language!",
        inputSchema: {
          type: "object",
          properties: {
            action: {
              type: "string",
              description: "System administration action to perform",
            },
            host: { type: "string", description: "Remote host" },
            user: { type: "string", description: "Remote username" },
            port: { type: "number", description: "SSH port", default: 22 },
            keyPath: { type: "string", description: "SSH key path" },
            command: { type: "string", description: "Shell command" },
            script: { type: "string", description: "Script content or path" },
            filePath: { type: "string", description: "File path" },
            content: { type: "string", description: "File content" },
            source: { type: "string", description: "Source path" },
            destination: { type: "string", description: "Destination path" },
            pattern: { type: "string", description: "Search pattern" },
            permissions: { type: "string", description: "Permissions (755)" },
            owner: { type: "string", description: "Owner" },
            group: { type: "string", description: "Group" },
            username: { type: "string", description: "Username" },
            password: { type: "string", description: "Password" },
            groupName: { type: "string", description: "Group name" },
            packageName: { type: "string", description: "Package name" },
            serviceName: { type: "string", description: "Service name" },
            portNumber: { type: "string", description: "Port number" },
            protocol: { type: "string", description: "Protocol", default: "tcp" },
            ipAddress: { type: "string", description: "IP address" },
            interface: { type: "string", description: "Network interface" },
            zone: { type: "string", description: "Firewall zone", default: "public" },
            pid: { type: "number", description: "Process ID" },
            processName: { type: "string", description: "Process name" },
            logFile: { type: "string", description: "Log file path" },
            lines: { type: "number", description: "Number of lines", default: 50 },
            database: { type: "string", description: "Database name" },
            query: { type: "string", description: "Database query" },
            container: { type: "string", description: "Container name/ID" },
            image: { type: "string", description: "Container image" },
            hostname: { type: "string", description: "Hostname" },
            timezone: { type: "string", description: "Timezone" },
            cronSchedule: { type: "string", description: "Cron schedule" },
            cronCommand: { type: "string", description: "Cron command" },
            localPort: { type: "number", description: "Local port" },
            remotePort: { type: "number", description: "Remote port" },
            options: { type: "string", description: "Additional options" },
            force: { type: "boolean", description: "Force", default: false },
            recursive: { type: "boolean", description: "Recursive", default: false },
          },
          required: ["action"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "remote_management") {
      const params = RemoteManagementSchema.parse(args);
      const { action, host, user, port, keyPath, options } = params;

      let cmd = "";
      let resultText = "";
      let remoteCmd = "";

      // Helper to execute remote command
      const executeRemote = async (remoteCommand: string) => {
        if (!host) throw new Error("Host required for this action");
        const sshCmd = buildSSHCommand(host, user, port, keyPath, options);
        const escapedCmd = remoteCommand.replace(/"/g, '\\"');
        cmd = `${sshCmd} "${escapedCmd}"`;
        return await executeCommand(cmd);
      };

      switch (action) {
        // ============ BASIC OPERATIONS ============
        case "execute": {
          if (!params.command) throw new Error("Command required");
          const result = await executeRemote(params.command);
          resultText = `Executed on ${host}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "test_connection": {
          const result = await executeRemote("echo 'Connected!' && uname -a");
          resultText = result.stdout ? `✓ Connected to ${host}\n\n${result.stdout}` : `✗ Failed: ${result.stderr}`;
          break;
        }

        // ============ FILE & DIRECTORY OPERATIONS ============
        case "create_file": {
          if (!params.filePath) throw new Error("filePath required");
          remoteCmd = `touch '${escapeShellArg(params.filePath)}'`;
          if (params.content) {
            remoteCmd = `echo '${escapeShellArg(params.content)}' > '${escapeShellArg(params.filePath)}'`;
          }
          const result = await executeRemote(remoteCmd);
          resultText = `File created: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "create_directory": {
          if (!params.filePath) throw new Error("filePath required");
          remoteCmd = `mkdir ${params.recursive ? "-p" : ""} '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Directory created: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "delete_file": {
          if (!params.filePath) throw new Error("filePath required");
          remoteCmd = `rm ${params.force ? "-f" : ""} '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `File deleted: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "delete_directory": {
          if (!params.filePath) throw new Error("filePath required");
          remoteCmd = `rm -r ${params.force ? "f" : ""} '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Directory deleted: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "read_file": {
          if (!params.filePath) throw new Error("filePath required");
          remoteCmd = params.lines ? `tail -n ${params.lines} '${escapeShellArg(params.filePath)}'` : `cat '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Content of ${params.filePath}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "write_file": {
          if (!params.filePath || !params.content) throw new Error("filePath and content required");
          remoteCmd = `echo '${escapeShellArg(params.content)}' > '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Content written to ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "append_file": {
          if (!params.filePath || !params.content) throw new Error("filePath and content required");
          remoteCmd = `echo '${escapeShellArg(params.content)}' >> '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Content appended to ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_directory": {
          const path = params.filePath || ".";
          remoteCmd = `ls -lah '${escapeShellArg(path)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Directory listing of ${path}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "search_files": {
          if (!params.pattern) throw new Error("pattern required");
          const path = params.filePath || "/";
          remoteCmd = `find '${escapeShellArg(path)}' -name '${escapeShellArg(params.pattern)}' 2>/dev/null | head -100`;
          const result = await executeRemote(remoteCmd);
          resultText = `Files matching '${params.pattern}':\n\n${result.stdout || "No files found"}`;
          break;
        }

        case "change_permissions": {
          if (!params.filePath || !params.permissions) throw new Error("filePath and permissions required");
          remoteCmd = `chmod ${params.recursive ? "-R" : ""} ${params.permissions} '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Permissions changed: ${params.filePath} -> ${params.permissions}\n${result.stderr || "Success"}`;
          break;
        }

        case "change_owner": {
          if (!params.filePath) throw new Error("filePath required");
          const ownerGroup = params.group ? `${params.owner}:${params.group}` : params.owner;
          remoteCmd = `chown ${params.recursive ? "-R" : ""} ${ownerGroup} '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Owner changed: ${params.filePath} -> ${ownerGroup}\n${result.stderr || "Success"}`;
          break;
        }

        case "file_info": {
          if (!params.filePath) throw new Error("filePath required");
          remoteCmd = `stat '${escapeShellArg(params.filePath)}' && file '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `File info for ${params.filePath}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "compress_file": {
          if (!params.source || !params.destination) throw new Error("source and destination required");
          remoteCmd = `tar -czf '${escapeShellArg(params.destination)}' '${escapeShellArg(params.source)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Compressed: ${params.source} -> ${params.destination}\n${result.stderr || "Success"}`;
          break;
        }

        case "extract_archive": {
          if (!params.source) throw new Error("source required");
          const dest = params.destination || ".";
          remoteCmd = `tar -xzf '${escapeShellArg(params.source)}' -C '${escapeShellArg(dest)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Extracted: ${params.source} to ${dest}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ USER MANAGEMENT ============
        case "create_user": {
          if (!params.username) throw new Error("username required");
          const opts = [];
          if (params.homeDir) opts.push(`-d ${params.homeDir}`);
          if (params.shell) opts.push(`-s ${params.shell}`);
          if (params.uid) opts.push(`-u ${params.uid}`);
          if (params.groupName) opts.push(`-g ${params.groupName}`);
          remoteCmd = `sudo useradd ${opts.join(" ")} ${params.username}`;
          const result = await executeRemote(remoteCmd);
          resultText = `User created: ${params.username}\n${result.stderr || "Success"}`;
          break;
        }

        case "delete_user": {
          if (!params.username) throw new Error("username required");
          remoteCmd = `sudo userdel ${params.force ? "-r" : ""} ${params.username}`;
          const result = await executeRemote(remoteCmd);
          resultText = `User deleted: ${params.username}\n${result.stderr || "Success"}`;
          break;
        }

        case "modify_user": {
          if (!params.username) throw new Error("username required");
          const opts = [];
          if (params.homeDir) opts.push(`-d ${params.homeDir}`);
          if (params.shell) opts.push(`-s ${params.shell}`);
          remoteCmd = `sudo usermod ${opts.join(" ")} ${params.username}`;
          const result = await executeRemote(remoteCmd);
          resultText = `User modified: ${params.username}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_users": {
          remoteCmd = "cat /etc/passwd | cut -d: -f1 | sort";
          const result = await executeRemote(remoteCmd);
          resultText = `Users on ${host}:\n\n${result.stdout}`;
          break;
        }

        case "change_password": {
          if (!params.username || !params.password) throw new Error("username and password required");
          remoteCmd = `echo '${params.username}:${params.password}' | sudo chpasswd`;
          const result = await executeRemote(remoteCmd);
          resultText = `Password changed for: ${params.username}\n${result.stderr || "Success"}`;
          break;
        }

        case "add_to_group": {
          if (!params.username || !params.groupName) throw new Error("username and groupName required");
          remoteCmd = `sudo usermod -aG ${params.groupName} ${params.username}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Added ${params.username} to group ${params.groupName}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_groups": {
          remoteCmd = "cat /etc/group | cut -d: -f1 | sort";
          const result = await executeRemote(remoteCmd);
          resultText = `Groups on ${host}:\n\n${result.stdout}`;
          break;
        }

        // ============ PACKAGE MANAGEMENT ============
        case "install_package": {
          if (!params.packageName) throw new Error("packageName required");
          remoteCmd = `sudo dnf install -y ${params.packageName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Installing ${params.packageName}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "remove_package": {
          if (!params.packageName) throw new Error("packageName required");
          remoteCmd = `sudo dnf remove -y ${params.packageName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Removing ${params.packageName}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "update_package": {
          if (!params.packageName) throw new Error("packageName required");
          remoteCmd = `sudo dnf update -y ${params.packageName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Updating ${params.packageName}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "update_system": {
          remoteCmd = "sudo dnf update -y";
          const result = await executeRemote(remoteCmd);
          resultText = `System update:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "search_package": {
          if (!params.packageName) throw new Error("packageName required");
          remoteCmd = `dnf search ${params.packageName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Search results for '${params.packageName}':\n\n${result.stdout}`;
          break;
        }

        case "list_packages": {
          remoteCmd = "dnf list installed";
          const result = await executeRemote(remoteCmd);
          resultText = `Installed packages:\n\n${result.stdout}`;
          break;
        }

        // ============ SERVICE MANAGEMENT ============
        case "start_service": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl start ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Started service: ${params.serviceName}\n${result.stderr || "Success"}`;
          break;
        }

        case "stop_service": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl stop ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Stopped service: ${params.serviceName}\n${result.stderr || "Success"}`;
          break;
        }

        case "restart_service": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl restart ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Restarted service: ${params.serviceName}\n${result.stderr || "Success"}`;
          break;
        }

        case "enable_service": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl enable ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Enabled service: ${params.serviceName}\n${result.stderr || "Success"}`;
          break;
        }

        case "disable_service": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl disable ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Disabled service: ${params.serviceName}\n${result.stderr || "Success"}`;
          break;
        }

        case "service_status": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl status ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Service status - ${params.serviceName}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "list_services": {
          remoteCmd = "sudo systemctl list-units --type=service --all";
          const result = await executeRemote(remoteCmd);
          resultText = `Services:\n\n${result.stdout}`;
          break;
        }

        case "reload_service": {
          if (!params.serviceName) throw new Error("serviceName required");
          remoteCmd = `sudo systemctl reload ${params.serviceName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Reloaded service: ${params.serviceName}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ NETWORK OPERATIONS ============
        case "open_port": {
          if (!params.portNumber) throw new Error("portNumber required");
          remoteCmd = `sudo firewall-cmd --zone=${params.zone} --add-port=${params.portNumber}/${params.protocol} --permanent && sudo firewall-cmd --reload`;
          const result = await executeRemote(remoteCmd);
          resultText = `Opened port ${params.portNumber}/${params.protocol}\n${result.stdout || result.stderr}`;
          break;
        }

        case "close_port": {
          if (!params.portNumber) throw new Error("portNumber required");
          remoteCmd = `sudo firewall-cmd --zone=${params.zone} --remove-port=${params.portNumber}/${params.protocol} --permanent && sudo firewall-cmd --reload`;
          const result = await executeRemote(remoteCmd);
          resultText = `Closed port ${params.portNumber}/${params.protocol}\n${result.stdout || result.stderr}`;
          break;
        }

        case "list_open_ports": {
          remoteCmd = "sudo ss -tuln | grep LISTEN";
          const result = await executeRemote(remoteCmd);
          resultText = `Open ports on ${host}:\n\n${result.stdout}`;
          break;
        }

        case "firewall_status": {
          remoteCmd = "sudo firewall-cmd --state && sudo firewall-cmd --list-all";
          const result = await executeRemote(remoteCmd);
          resultText = `Firewall status:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "list_firewall_rules": {
          remoteCmd = `sudo firewall-cmd --zone=${params.zone} --list-all`;
          const result = await executeRemote(remoteCmd);
          resultText = `Firewall rules for ${params.zone}:\n\n${result.stdout}`;
          break;
        }

        case "network_interfaces": {
          remoteCmd = "ip addr show && nmcli device status";
          const result = await executeRemote(remoteCmd);
          resultText = `Network interfaces:\n\n${result.stdout}`;
          break;
        }

        case "network_connections": {
          remoteCmd = "ss -tunapl";
          const result = await executeRemote(remoteCmd);
          resultText = `Network connections:\n\n${result.stdout}`;
          break;
        }

        case "ping_test": {
          if (!params.ipAddress) throw new Error("ipAddress required");
          remoteCmd = `ping -c 4 ${params.ipAddress}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Ping test to ${params.ipAddress}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "traceroute": {
          if (!params.ipAddress) throw new Error("ipAddress required");
          remoteCmd = `traceroute -m 15 ${params.ipAddress}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Traceroute to ${params.ipAddress}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "dns_lookup": {
          if (!params.ipAddress) throw new Error("ipAddress/hostname required");
          remoteCmd = `nslookup ${params.ipAddress}`;
          const result = await executeRemote(remoteCmd);
          resultText = `DNS lookup for ${params.ipAddress}:\n\n${result.stdout}`;
          break;
        }

        case "check_port": {
          if (!params.ipAddress || !params.portNumber) throw new Error("ipAddress and portNumber required");
          remoteCmd = `nc -zv ${params.ipAddress} ${params.portNumber} 2>&1 || telnet ${params.ipAddress} ${params.portNumber} 2>&1 | head -5`;
          const result = await executeRemote(remoteCmd);
          resultText = `Port check ${params.ipAddress}:${params.portNumber}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ PROCESS MANAGEMENT ============
        case "list_processes": {
          remoteCmd = params.processName ? `ps aux | grep "${params.processName}"` : "ps aux | head -50";
          const result = await executeRemote(remoteCmd);
          resultText = `Processes:\n\n${result.stdout}`;
          break;
        }

        case "kill_process": {
          if (!params.pid && !params.processName) throw new Error("pid or processName required");
          if (params.pid) {
            remoteCmd = `sudo kill -${params.signal} ${params.pid}`;
          } else {
            remoteCmd = `sudo pkill -${params.signal} "${params.processName}"`;
          }
          const result = await executeRemote(remoteCmd);
          resultText = `Process killed\n${result.stderr || "Success"}`;
          break;
        }

        case "process_info": {
          if (!params.pid) throw new Error("pid required");
          remoteCmd = `ps -p ${params.pid} -o pid,ppid,cmd,%mem,%cpu,stat,start && cat /proc/${params.pid}/status 2>/dev/null | head -20`;
          const result = await executeRemote(remoteCmd);
          resultText = `Process info for PID ${params.pid}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "top_cpu_processes": {
          remoteCmd = "ps aux --sort=-%cpu | head -15";
          const result = await executeRemote(remoteCmd);
          resultText = `Top CPU processes:\n\n${result.stdout}`;
          break;
        }

        case "top_memory_processes": {
          remoteCmd = "ps aux --sort=-%mem | head -15";
          const result = await executeRemote(remoteCmd);
          resultText = `Top memory processes:\n\n${result.stdout}`;
          break;
        }

        case "process_tree": {
          remoteCmd = "pstree -aup | head -50";
          const result = await executeRemote(remoteCmd);
          resultText = `Process tree:\n\n${result.stdout}`;
          break;
        }

        // ============ SYSTEM MONITORING ============
        case "system_info": {
          remoteCmd = "uname -a && cat /etc/os-release && lscpu | head -20";
          const result = await executeRemote(remoteCmd);
          resultText = `System information:\n\n${result.stdout}`;
          break;
        }

        case "cpu_info": {
          remoteCmd = "lscpu && top -bn1 | grep 'Cpu(s)'";
          const result = await executeRemote(remoteCmd);
          resultText = `CPU information:\n\n${result.stdout}`;
          break;
        }

        case "memory_info": {
          remoteCmd = "free -h && cat /proc/meminfo | head -15";
          const result = await executeRemote(remoteCmd);
          resultText = `Memory information:\n\n${result.stdout}`;
          break;
        }

        case "disk_info": {
          remoteCmd = "df -h && lsblk -f";
          const result = await executeRemote(remoteCmd);
          resultText = `Disk information:\n\n${result.stdout}`;
          break;
        }

        case "disk_usage": {
          const path = params.filePath || "/";
          remoteCmd = `du -sh ${path}/* 2>/dev/null | sort -rh | head -20`;
          const result = await executeRemote(remoteCmd);
          resultText = `Disk usage in ${path}:\n\n${result.stdout}`;
          break;
        }

        case "check_load": {
          remoteCmd = "uptime && cat /proc/loadavg && w";
          const result = await executeRemote(remoteCmd);
          resultText = `System load:\n\n${result.stdout}`;
          break;
        }

        case "system_uptime": {
          remoteCmd = "uptime && who -b && last reboot | head -5";
          const result = await executeRemote(remoteCmd);
          resultText = `System uptime:\n\n${result.stdout}`;
          break;
        }

        case "who_logged_in": {
          remoteCmd = "who && w";
          const result = await executeRemote(remoteCmd);
          resultText = `Currently logged in users:\n\n${result.stdout}`;
          break;
        }

        case "system_monitor": {
          remoteCmd = `
            echo "=== SYSTEM INFO ===" && uname -a &&
            echo -e "\n=== UPTIME & LOAD ===" && uptime &&
            echo -e "\n=== CPU ===" && top -bn1 | grep 'Cpu(s)' &&
            echo -e "\n=== MEMORY ===" && free -h &&
            echo -e "\n=== DISK ===" && df -h / &&
            echo -e "\n=== TOP CPU PROCESSES ===" && ps aux --sort=-%cpu | head -6 &&
            echo -e "\n=== TOP MEMORY PROCESSES ===" && ps aux --sort=-%mem | head -6
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `Complete system monitor - ${host}:\n\n${result.stdout}`;
          break;
        }

        // ============ LOG MANAGEMENT ============
        case "view_logs": {
          const logPath = params.logFile || "/var/log/messages";
          remoteCmd = `sudo tail -n ${params.lines} ${logPath}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Logs from ${logPath}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "tail_logs": {
          const logPath = params.logFile || "/var/log/messages";
          remoteCmd = `sudo tail -f -n ${params.lines} ${logPath} & sleep 5; kill $!`;
          const result = await executeRemote(remoteCmd);
          resultText = `Recent logs from ${logPath}:\n\n${result.stdout}`;
          break;
        }

        case "search_logs": {
          if (!params.pattern) throw new Error("pattern required");
          const logPath = params.logFile || "/var/log/messages";
          remoteCmd = `sudo grep -i "${params.pattern}" ${logPath} | tail -n ${params.lines}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Search results in ${logPath}:\n\n${result.stdout || "No matches found"}`;
          break;
        }

        case "journalctl_logs": {
          remoteCmd = `sudo journalctl -n ${params.lines} ${params.serviceName ? `-u ${params.serviceName}` : ""}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Journalctl logs:\n\n${result.stdout}`;
          break;
        }

        // ============ DOCKER/CONTAINER OPERATIONS ============
        case "docker_ps": {
          remoteCmd = "sudo docker ps -a || podman ps -a";
          const result = await executeRemote(remoteCmd);
          resultText = `Containers:\n\n${result.stdout}`;
          break;
        }

        case "docker_start": {
          if (!params.container) throw new Error("container required");
          remoteCmd = `sudo docker start ${params.container} || podman start ${params.container}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Started container: ${params.container}\n${result.stdout || result.stderr}`;
          break;
        }

        case "docker_stop": {
          if (!params.container) throw new Error("container required");
          remoteCmd = `sudo docker stop ${params.container} || podman stop ${params.container}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Stopped container: ${params.container}\n${result.stdout || result.stderr}`;
          break;
        }

        case "docker_logs": {
          if (!params.container) throw new Error("container required");
          remoteCmd = `sudo docker logs --tail ${params.lines} ${params.container} || podman logs --tail ${params.lines} ${params.container}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Container logs for ${params.container}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "docker_exec": {
          if (!params.container || !params.command) throw new Error("container and command required");
          remoteCmd = `sudo docker exec ${params.container} ${params.command} || podman exec ${params.container} ${params.command}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Command output from ${params.container}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ WEB SERVER OPERATIONS ============
        case "nginx_test": {
          remoteCmd = "sudo nginx -t";
          const result = await executeRemote(remoteCmd);
          resultText = `Nginx configuration test:\n\n${result.stderr || result.stdout}`;
          break;
        }

        case "nginx_reload": {
          remoteCmd = "sudo nginx -s reload || sudo systemctl reload nginx";
          const result = await executeRemote(remoteCmd);
          resultText = `Nginx reloaded\n${result.stderr || "Success"}`;
          break;
        }

        case "apache_test": {
          remoteCmd = "sudo apachectl configtest || sudo httpd -t";
          const result = await executeRemote(remoteCmd);
          resultText = `Apache configuration test:\n\n${result.stderr || result.stdout}`;
          break;
        }

        case "apache_reload": {
          remoteCmd = "sudo systemctl reload httpd || sudo systemctl reload apache2";
          const result = await executeRemote(remoteCmd);
          resultText = `Apache reloaded\n${result.stderr || "Success"}`;
          break;
        }

        case "check_website": {
          if (!params.ipAddress) throw new Error("URL/domain required in ipAddress field");
          remoteCmd = `curl -I ${params.ipAddress} 2>&1`;
          const result = await executeRemote(remoteCmd);
          resultText = `Website check for ${params.ipAddress}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ SYSTEM CONFIGURATION ============
        case "set_hostname": {
          if (!params.hostname) throw new Error("hostname required");
          remoteCmd = `sudo hostnamectl set-hostname ${params.hostname}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Hostname set to: ${params.hostname}\n${result.stderr || "Success"}`;
          break;
        }

        case "set_timezone": {
          if (!params.timezone) throw new Error("timezone required");
          remoteCmd = `sudo timedatectl set-timezone ${params.timezone}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Timezone set to: ${params.timezone}\n${result.stderr || "Success"}`;
          break;
        }

        case "system_reboot": {
          remoteCmd = "sudo reboot";
          const result = await executeRemote(remoteCmd);
          resultText = `System reboot initiated\n${result.stderr || "Rebooting..."}`;
          break;
        }

        case "system_shutdown": {
          remoteCmd = "sudo shutdown -h now";
          const result = await executeRemote(remoteCmd);
          resultText = `System shutdown initiated\n${result.stderr || "Shutting down..."}`;
          break;
        }

        // ============ CRON & SCHEDULING ============
        case "list_cron": {
          const cronUser = params.username || "root";
          remoteCmd = `sudo crontab -u ${cronUser} -l 2>&1`;
          const result = await executeRemote(remoteCmd);
          resultText = `Cron jobs for ${cronUser}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "add_cron": {
          if (!params.cronSchedule || !params.cronCommand) throw new Error("cronSchedule and cronCommand required");
          const cronUser = params.username || "root";
          remoteCmd = `(sudo crontab -u ${cronUser} -l 2>/dev/null; echo "${params.cronSchedule} ${params.cronCommand}") | sudo crontab -u ${cronUser} -`;
          const result = await executeRemote(remoteCmd);
          resultText = `Cron job added for ${cronUser}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ SECURITY & AUDIT ============
        case "failed_logins": {
          remoteCmd = `sudo grep "Failed password" /var/log/secure 2>/dev/null | tail -n ${params.lines} || sudo grep "Failed password" /var/log/auth.log 2>/dev/null | tail -n ${params.lines}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Failed login attempts:\n\n${result.stdout || "No failed logins found"}`;
          break;
        }

        case "sudo_logs": {
          remoteCmd = `sudo grep "sudo:" /var/log/secure 2>/dev/null | tail -n ${params.lines} || sudo grep "sudo:" /var/log/auth.log 2>/dev/null | tail -n ${params.lines}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Sudo command history:\n\n${result.stdout || "No sudo logs found"}`;
          break;
        }

        case "selinux_status": {
          remoteCmd = "sudo sestatus && sudo getenforce";
          const result = await executeRemote(remoteCmd);
          resultText = `SELinux status:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "system_health": {
          remoteCmd = `
            echo "=== UPTIME ===" && uptime &&
            echo -e "\n=== LOAD ===" && cat /proc/loadavg &&
            echo -e "\n=== DISK ===" && df -h / &&
            echo -e "\n=== MEMORY ===" && free -h &&
            echo -e "\n=== FAILED SERVICES ===" && sudo systemctl --failed &&
            echo -e "\n=== RECENT ERRORS ===" && sudo journalctl -p err -n 10 --no-pager
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `System health check:\n\n${result.stdout}`;
          break;
        }

        // ============ BACKUP & RECOVERY ============
        case "backup_directory": {
          if (!params.source || !params.destination) throw new Error("source and destination required");
          const timestamp = `$(date +%Y%m%d_%H%M%S)`;
          remoteCmd = `sudo tar -czf ${params.destination}/backup_${timestamp}.tar.gz ${params.source}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Backup created: ${params.source} -> ${params.destination}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ FILE TRANSFER ============
        case "upload_file": {
          if (!host || !params.source || !params.destination) throw new Error("host, source, and destination required");
          let scpOptions = "";
          if (port && port !== 22) scpOptions += `-P ${port} `;
          if (keyPath) scpOptions += `-i ${keyPath} `;
          const userHost = user ? `${user}@${host}` : host;
          cmd = `scp ${scpOptions}${params.options || ""} ${params.source} ${userHost}:${params.destination}`;
          const result = await executeCommand(cmd);
          resultText = `Uploaded: ${params.source} -> ${host}:${params.destination}\n${result.stderr || "Success"}`;
          break;
        }

        case "download_file": {
          if (!host || !params.source || !params.destination) throw new Error("host, source, and destination required");
          let scpOptions = "";
          if (port && port !== 22) scpOptions += `-P ${port} `;
          if (keyPath) scpOptions += `-i ${keyPath} `;
          const userHost = user ? `${user}@${host}` : host;
          cmd = `scp ${scpOptions}${params.options || ""} ${userHost}:${params.source} ${params.destination}`;
          const result = await executeCommand(cmd);
          resultText = `Downloaded: ${host}:${params.source} -> ${params.destination}\n${result.stderr || "Success"}`;
          break;
        }

        case "sync_directory": {
          if (!host || !params.source || !params.destination) throw new Error("host, source, and destination required");
          const rsyncOptions = params.options || "-avz --progress";
          const sshOptions = port && port !== 22 ? `-e "ssh -p ${port}"` : "";
          const userHost = user ? `${user}@${host}` : host;
          if (params.source.includes(":")) {
            cmd = `rsync ${rsyncOptions} ${sshOptions} ${params.source} ${params.destination}`;
          } else {
            cmd = `rsync ${rsyncOptions} ${sshOptions} ${params.source} ${userHost}:${params.destination}`;
          }
          const result = await executeCommand(cmd);
          resultText = `Directory synced\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ SSH MANAGEMENT ============
        case "ssh_config": {
          cmd = "cat ~/.ssh/config 2>/dev/null || echo 'No SSH config'";
          const result = await executeCommand(cmd);
          resultText = `SSH Configuration:\n\n${result.stdout}`;
          break;
        }

        case "add_host": {
          if (!host) throw new Error("host required");
          const username = user || "root";
          const sshPort = port || 22;
          const keyFile = keyPath || "~/.ssh/id_ed25519";
          const configEntry = `\nHost ${host}\n    HostName ${host}\n    User ${username}\n    Port ${sshPort}\n    IdentityFile ${keyFile}\n    ServerAliveInterval 60\n`;
          cmd = `mkdir -p ~/.ssh && chmod 700 ~/.ssh && echo '${configEntry}' >> ~/.ssh/config`;
          const result = await executeCommand(cmd);
          resultText = `SSH host added: ${host}\n${configEntry}`;
          break;
        }
        case "deploy_key": {
          if (!host) throw new Error("host required");
          cmd = `ssh-copy-id ${keyPath ? `-i ${keyPath}` : ""} ${port && port !== 22 ? `-p ${port}` : ""} ${user ? `${user}@` : ""}${host}`;
          const result = await executeCommand(cmd);
          resultText = `SSH key deployed to ${host}\n${result.stdout || result.stderr}`;
          break;
        }

        case "list_keys": {
          cmd = "ls -lh ~/.ssh/*.pub 2>/dev/null";
          const result = await executeCommand(cmd);
          resultText = `SSH Keys:\n\n${result.stdout || "No keys found"}`;
          break;
        }

        // ============ TUNNEL MANAGEMENT ============
        case "tunnel_create": {
          if (!host || !params.localPort || !params.remotePort) throw new Error("host, localPort, and remotePort required");
          const sshCmd = buildSSHCommand(host, user, port, keyPath, params.options);
          cmd = `${sshCmd} -fNL ${params.localPort}:localhost:${params.remotePort}`;
          const result = await executeCommand(cmd);
          resultText = `SSH Tunnel: localhost:${params.localPort} -> ${host}:${params.remotePort}\n${result.stderr || "Tunnel created"}`;
          break;
        }

        case "tunnel_list": {
          cmd = "ps aux | grep 'ssh.*-[f]N'";
          const result = await executeCommand(cmd);
          resultText = `Active SSH Tunnels:\n\n${result.stdout || "No tunnels"}`;
          break;
        }

        case "tunnel_close": {
          if (!params.localPort) throw new Error("localPort required");
          cmd = `pkill -f "ssh.*-fN.*${params.localPort}:localhost"`;
          const result = await executeCommand(cmd);
          resultText = `SSH tunnel on port ${params.localPort} closed\n${result.stderr || "Success"}`;
          break;
        }

        // ============ ADDITIONAL FILE OPERATIONS ============
        case "edit_file": {
          if (!params.filePath) throw new Error("filePath required");
          if (!params.content && !params.pattern) throw new Error("content or pattern required");
          if (params.pattern && params.content) {
            remoteCmd = `sed -i 's|${escapeShellArg(params.pattern)}|${escapeShellArg(params.content)}|g' '${escapeShellArg(params.filePath)}'`;
          } else {
            remoteCmd = `echo '${escapeShellArg(params.content || "")}' > '${escapeShellArg(params.filePath)}'`;
          }
          const result = await executeRemote(remoteCmd);
          resultText = `File edited: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "create_symlink": {
          if (!params.source || !params.destination) throw new Error("source and destination required");
          remoteCmd = `ln -s '${escapeShellArg(params.source)}' '${escapeShellArg(params.destination)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Symlink created: ${params.destination} -> ${params.source}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ ADDITIONAL SSH OPERATIONS ============
        case "generate_key": {
          const keyType = params.options || "ed25519";
          const keyFile = params.keyPath || `~/.ssh/id_${keyType}`;
          cmd = `ssh-keygen -t ${keyType} -f ${keyFile} -N "" -C "${user}@${host || 'localhost'}"`;
          const result = await executeCommand(cmd);
          resultText = `SSH key generated: ${keyFile}\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL DISK OPERATIONS ============
        case "check_disk_health": {
          remoteCmd = `
            echo "=== DISK HEALTH ===" &&
            #sudo smartctl -H /dev/sda 2>/dev/null || echo "smartctl not available" &&
            echo -e "\n=== DISK USAGE ===" && df -h &&
            echo -e "\n=== DISK I/O ===" && iostat -dx 2 2 | tail -n +4 2>/dev/null || echo "iostat not available" &&
            echo -e "\n=== MOUNTED FILESYSTEMS ===" && mount | grep ^/dev
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `Disk health check:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "disk_partitions": {
          remoteCmd = "lsblk -o NAME,SIZE,TYPE,MOUNTPOINT,FSTYPE && echo -e '\n' && sudo fdisk -l 2>/dev/null | head -50";
          const result = await executeRemote(remoteCmd);
          resultText = `Disk partitions:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "lvm_info": {
          remoteCmd = "sudo pvs && echo && sudo vgs && echo && sudo lvs";
          const result = await executeRemote(remoteCmd);
          resultText = `LVM information:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "create_partition": {
          if (!params.filePath) throw new Error("device path required in filePath");
          remoteCmd = `sudo fdisk ${params.filePath}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Partition operations on ${params.filePath}:\n${result.stdout || result.stderr}\nNote: Use fdisk interactively for actual partitioning`;
          break;
        }

        case "mount_disk": {
          if (!params.source || !params.destination) throw new Error("source and destination required");
          remoteCmd = `sudo mount ${params.source} ${params.destination}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Mounted: ${params.source} -> ${params.destination}\n${result.stderr || "Success"}`;
          break;
        }

        case "unmount_disk": {
          if (!params.filePath) throw new Error("mount point required in filePath");
          remoteCmd = `sudo umount ${params.force ? "-f" : ""} ${params.filePath}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Unmounted: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_mounts": {
          remoteCmd = "mount | column -t && echo && df -hT";
          const result = await executeRemote(remoteCmd);
          resultText = `Mounted filesystems:\n\n${result.stdout}`;
          break;
        }

        // ============ ADDITIONAL NETWORK OPERATIONS ============
        case "firewall_enable": {
          remoteCmd = "sudo systemctl enable firewalld && sudo systemctl start firewalld";
          const result = await executeRemote(remoteCmd);
          resultText = `Firewall enabled\n${result.stderr || "Success"}`;
          break;
        }

        case "firewall_disable": {
          remoteCmd = "sudo systemctl disable firewalld && sudo systemctl stop firewalld";
          const result = await executeRemote(remoteCmd);
          resultText = `Firewall disabled\n${result.stderr || "Warning: System is now unprotected"}`;
          break;
        }

        case "add_firewall_rule": {
          if (!params.portNumber) throw new Error("portNumber or rule required");
          remoteCmd = `sudo firewall-cmd --zone=${params.zone} --add-port=${params.portNumber}/${params.protocol} --permanent && sudo firewall-cmd --reload`;
          const result = await executeRemote(remoteCmd);
          resultText = `Firewall rule added: ${params.portNumber}/${params.protocol}\n${result.stdout || result.stderr}`;
          break;
        }

        case "remove_firewall_rule": {
          if (!params.portNumber) throw new Error("portNumber required");
          remoteCmd = `sudo firewall-cmd --zone=${params.zone} --remove-port=${params.portNumber}/${params.protocol} --permanent && sudo firewall-cmd --reload`;
          const result = await executeRemote(remoteCmd);
          resultText = `Firewall rule removed: ${params.portNumber}/${params.protocol}\n${result.stdout || result.stderr}`;
          break;
        }

        case "set_ip_address": {
          if (!params.interface || !params.ipAddress) throw new Error("interface and ipAddress required");
          remoteCmd = `sudo nmcli con mod ${params.interface} ipv4.addresses ${params.ipAddress} && sudo nmcli con up ${params.interface}`;
          const result = await executeRemote(remoteCmd);
          resultText = `IP address set: ${params.interface} -> ${params.ipAddress}\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL LOG OPERATIONS ============
        case "clear_logs": {
          const logPath = params.logFile || "/var/log/messages";
          remoteCmd = `sudo truncate -s 0 ${logPath}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Log cleared: ${logPath}\n${result.stderr || "Success"}`;
          break;
        }

        case "log_rotate": {
          remoteCmd = "sudo logrotate -f /etc/logrotate.conf";
          const result = await executeRemote(remoteCmd);
          resultText = `Log rotation executed\n${result.stderr || "Success"}`;
          break;
        }

        // ============ ADDITIONAL SECURITY OPERATIONS ============
        case "set_selinux": {
          if (!params.options) throw new Error("SELinux mode required in options (enforcing/permissive/disabled)");
          remoteCmd = `sudo setenforce ${params.options === "disabled" ? "0" : params.options === "permissive" ? "0" : "1"}`;
          const result = await executeRemote(remoteCmd);
          resultText = `SELinux mode set to: ${params.options}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_open_ports_security": {
          remoteCmd = `
            echo "=== LISTENING PORTS ===" && sudo ss -tulpn | grep LISTEN &&
            echo -e "\n=== FIREWALL PORTS ===" && sudo firewall-cmd --list-ports 2>/dev/null &&
            echo -e "\n=== NETSTAT ===" && sudo netstat -tuln | grep LISTEN 2>/dev/null || true
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `Open ports (security audit):\n\n${result.stdout}`;
          break;
        }

        case "check_rootkit": {
          remoteCmd = "sudo rkhunter --check --sk 2>/dev/null || sudo chkrootkit 2>/dev/null || echo 'Rootkit scanners not installed'";
          const result = await executeRemote(remoteCmd);
          resultText = `Rootkit check:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "last_commands": {
          const username = params.username || "";
          remoteCmd = username ? `sudo cat /home/${username}/.bash_history | tail -n ${params.lines}` : `history | tail -n ${params.lines}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Last commands${username ? ` for ${username}` : ""}:\n\n${result.stdout || "No history"}`;
          break;
        }

        case "audit_permissions": {
          const path = params.filePath || "/";
          remoteCmd = `sudo find ${path} -type f \\( -perm -4000 -o -perm -2000 \\) -ls 2>/dev/null | head -50`;
          const result = await executeRemote(remoteCmd);
          resultText = `SUID/SGID files in ${path}:\n\n${result.stdout || "None found"}`;
          break;
        }

        // ============ ADDITIONAL CRON OPERATIONS ============
        case "remove_cron": {
          if (!params.pattern) throw new Error("pattern required to identify cron job");
          const cronUser = params.username || "root";
          remoteCmd = `sudo crontab -u ${cronUser} -l 2>/dev/null | grep -v "${params.pattern}" | sudo crontab -u ${cronUser} -`;
          const result = await executeRemote(remoteCmd);
          resultText = `Cron job removed for ${cronUser}\n${result.stderr || "Success"}`;
          break;
        }

        case "enable_cron": {
          remoteCmd = "sudo systemctl enable crond && sudo systemctl start crond";
          const result = await executeRemote(remoteCmd);
          resultText = `Cron service enabled\n${result.stderr || "Success"}`;
          break;
        }

        case "disable_cron": {
          remoteCmd = "sudo systemctl disable crond && sudo systemctl stop crond";
          const result = await executeRemote(remoteCmd);
          resultText = `Cron service disabled\n${result.stderr || "Success"}`;
          break;
        }

        case "list_at_jobs": {
          remoteCmd = "atq && echo && for job in $(atq | cut -f1); do echo \"=== Job $job ===\"; at -c $job | tail -20; done";
          const result = await executeRemote(remoteCmd);
          resultText = `Scheduled at jobs:\n\n${result.stdout || "No at jobs"}`;
          break;
        }

        case "schedule_at_job": {
          if (!params.command || !params.cronSchedule) throw new Error("command and time required");
          remoteCmd = `echo "${params.command}" | at ${params.cronSchedule}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Job scheduled at ${params.cronSchedule}:\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL BACKUP OPERATIONS ============
        case "backup_database": {
          if (!params.database) throw new Error("database name required");
          const dbType = params.options || "mysql";
          const backupFile = params.backupPath || `/tmp/${params.database}_$(date +%Y%m%d_%H%M%S).sql`;
          if (dbType === "mysql") {
            remoteCmd = `mysqldump -u ${params.dbUser || "root"} ${params.dbPassword ? `-p${params.dbPassword}` : ""} ${params.database} > ${backupFile}`;
          } else if (dbType === "postgres") {
            remoteCmd = `pg_dump -U ${params.dbUser || "postgres"} ${params.database} > ${backupFile}`;
          }
          const result = await executeRemote(remoteCmd);
          resultText = `Database backup created: ${backupFile}\n${result.stderr || "Success"}`;
          break;
        }

        case "restore_backup": {
          if (!params.source) throw new Error("backup file path required");
          remoteCmd = `sudo tar -xzf ${params.source} -C ${params.destination || "/"} ${params.options || ""}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Backup restored from: ${params.source}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_backups": {
          const backupDir = params.filePath || "/backup";
          remoteCmd = `ls -lhtr ${backupDir}/*.tar.gz ${backupDir}/*.sql 2>/dev/null || echo "No backups found"`;
          const result = await executeRemote(remoteCmd);
          resultText = `Backups in ${backupDir}:\n\n${result.stdout}`;
          break;
        }

        case "create_snapshot": {
          if (!params.source) throw new Error("LVM volume required in source");
          const snapshotName = params.destination || `${params.source}_snap`;
          const size = params.options || "1G";
          remoteCmd = `sudo lvcreate -L ${size} -s -n ${snapshotName} ${params.source}`;
          const result = await executeRemote(remoteCmd);
          resultText = `LVM snapshot created: ${snapshotName}\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL DOCKER OPERATIONS ============
        case "docker_restart": {
          if (!params.container) throw new Error("container required");
          remoteCmd = `sudo docker restart ${params.container} || podman restart ${params.container}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Container restarted: ${params.container}\n${result.stdout || result.stderr}`;
          break;
        }

        case "docker_pull": {
          if (!params.image) throw new Error("image required");
          remoteCmd = `sudo docker pull ${params.image} || podman pull ${params.image}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Image pulled: ${params.image}\n${result.stdout || result.stderr}`;
          break;
        }

        case "docker_images": {
          remoteCmd = "sudo docker images || podman images";
          const result = await executeRemote(remoteCmd);
          resultText = `Container images:\n\n${result.stdout}`;
          break;
        }

        case "docker_rm": {
          if (!params.container) throw new Error("container required");
          remoteCmd = `sudo docker rm ${params.force ? "-f" : ""} ${params.container} || podman rm ${params.force ? "-f" : ""} ${params.container}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Container removed: ${params.container}\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL DATABASE OPERATIONS ============
        case "backup_mysql": {
          if (!params.database) throw new Error("database required");
          const backupFile = params.backupPath || `/tmp/mysql_${params.database}_$(date +%Y%m%d_%H%M%S).sql`;
          remoteCmd = `mysqldump -u ${params.dbUser || "root"} ${params.dbPassword ? `-p${params.dbPassword}` : ""} ${params.database} > ${backupFile} && ls -lh ${backupFile}`;
          const result = await executeRemote(remoteCmd);
          resultText = `MySQL backup created:\n${result.stdout || result.stderr}`;
          break;
        }

        case "backup_postgres": {
          if (!params.database) throw new Error("database required");
          const backupFile = params.backupPath || `/tmp/postgres_${params.database}_$(date +%Y%m%d_%H%M%S).sql`;
          remoteCmd = `pg_dump -U ${params.dbUser || "postgres"} ${params.database} > ${backupFile} && ls -lh ${backupFile}`;
          const result = await executeRemote(remoteCmd);
          resultText = `PostgreSQL backup created:\n${result.stdout || result.stderr}`;
          break;
        }

        case "redis_cli": {
          if (!params.command) throw new Error("Redis command required");
          remoteCmd = `redis-cli ${params.command}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Redis response:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "mongodb_query": {
          if (!params.database || !params.query) throw new Error("database and query required");
          remoteCmd = `mongo ${params.database} --eval "${params.query}"`;
          const result = await executeRemote(remoteCmd);
          resultText = `MongoDB query result:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL WEB SERVER OPERATIONS ============
        case "ssl_cert_info": {
          if (!params.filePath) throw new Error("certificate path required");
          remoteCmd = `openssl x509 -in ${params.filePath} -text -noout`;
          const result = await executeRemote(remoteCmd);
          resultText = `SSL Certificate info:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL SYSTEM CONFIGURATION ============
        case "set_dns": {
          if (!params.dnsServer) throw new Error("DNS server required");
          remoteCmd = `echo "nameserver ${params.dnsServer}" | sudo tee /etc/resolv.conf`;
          const result = await executeRemote(remoteCmd);
          resultText = `DNS server set to: ${params.dnsServer}\n${result.stdout}`;
          break;
        }

        case "add_hosts_entry": {
          if (!params.ipAddress || !params.hostname) throw new Error("ipAddress and hostname required");
          remoteCmd = `echo "${params.ipAddress} ${params.hostname}" | sudo tee -a /etc/hosts`;
          const result = await executeRemote(remoteCmd);
          resultText = `Hosts entry added: ${params.ipAddress} ${params.hostname}\n${result.stdout}`;
          break;
        }

        case "configure_ntp": {
          const ntpServer = params.options || "pool.ntp.org";
          remoteCmd = `sudo timedatectl set-ntp true && echo "server ${ntpServer}" | sudo tee -a /etc/chrony.conf && sudo systemctl restart chronyd`;
          const result = await executeRemote(remoteCmd);
          resultText = `NTP configured with server: ${ntpServer}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ ADDITIONAL PERFORMANCE & TROUBLESHOOTING ============
        case "check_io": {
          remoteCmd = "iostat -x 2 3 || sar -d 1 3 || echo 'iostat/sar not installed'";
          const result = await executeRemote(remoteCmd);
          resultText = `I/O statistics:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "check_network_speed": {
          if (!params.ipAddress) throw new Error("target host required");
          remoteCmd = `ping -c 10 ${params.ipAddress} | tail -5`;
          const result = await executeRemote(remoteCmd);
          resultText = `Network speed test to ${params.ipAddress}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "memory_pressure": {
          remoteCmd = `
            echo "=== MEMORY INFO ===" && free -h &&
            echo -e "\n=== SWAP USAGE ===" && swapon --show &&
            echo -e "\n=== TOP MEMORY CONSUMERS ===" && ps aux --sort=-%mem | head -11 &&
            echo -e "\n=== OOM KILLS ===" && sudo dmesg | grep -i "out of memory" | tail -5
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `Memory pressure analysis:\n\n${result.stdout}`;
          break;
        }

        case "disk_io_stats": {
          remoteCmd = "iostat -dx 2 2 | tail -n +4";
          const result = await executeRemote(remoteCmd);
          resultText = `Disk I/O statistics:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "network_stats": {
          remoteCmd = `
            echo "=== INTERFACE STATS ===" && ip -s link &&
            echo -e "\n=== CONNECTIONS ===" && ss -s &&
            echo -e "\n=== LISTENING ===" && ss -tuln | grep LISTEN | wc -l && echo "listening ports"
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `Network statistics:\n\n${result.stdout}`;
          break;
        }

        case "diagnose_slow": {
          remoteCmd = `
            echo "=== TOP CPU PROCESSES ===" && ps aux --sort=-%cpu | head -6 &&
            echo -e "\n=== TOP I/O PROCESSES ===" && sudo iotop -b -n 1 2>/dev/null | head -15 || echo "iotop not available" &&
            echo -e "\n=== LOAD AVERAGE ===" && uptime &&
            echo -e "\n=== DISK I/O ===" && iostat -x 1 2 | tail -5 2>/dev/null || echo "iostat not available"
          `;
          const result = await executeRemote(remoteCmd);
          resultText = `System slowness diagnosis:\n\n${result.stdout}`;
          break;
        }

        // ============ ADDITIONAL SCRIPTS & AUTOMATION ============
        case "create_script": {
          if (!params.filePath || !params.script) throw new Error("filePath and script content required");
          remoteCmd = `echo '${escapeShellArg(params.script)}' > '${escapeShellArg(params.filePath)}' && chmod +x '${escapeShellArg(params.filePath)}'`;
          const result = await executeRemote(remoteCmd);
          resultText = `Script created: ${params.filePath}\n${result.stderr || "Success"}`;
          break;
        }

        case "schedule_script": {
          if (!params.filePath || !params.cronSchedule) throw new Error("script path and schedule required");
          const cronUser = params.username || "root";
          remoteCmd = `(sudo crontab -u ${cronUser} -l 2>/dev/null; echo "${params.cronSchedule} ${params.filePath}") | sudo crontab -u ${cronUser} -`;
          const result = await executeRemote(remoteCmd);
          resultText = `Script scheduled: ${params.filePath} at ${params.cronSchedule}\n${result.stderr || "Success"}`;
          break;
        }

        case "list_scripts": {
          const scriptDir = params.filePath || "/usr/local/bin";
          remoteCmd = `find ${scriptDir} -type f -executable -name "*.sh" -o -name "*.py" 2>/dev/null | head -50`;
          const result = await executeRemote(remoteCmd);
          resultText = `Scripts in ${scriptDir}:\n\n${result.stdout || "No scripts found"}`;
          break;
        }

        // ============ ADDITIONAL GROUP OPERATIONS ============
        case "remove_from_group": {
          if (!params.username || !params.groupName) throw new Error("username and groupName required");
          remoteCmd = `sudo gpasswd -d ${params.username} ${params.groupName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Removed ${params.username} from group ${params.groupName}\n${result.stderr || result.stdout}`;
          break;
        }

        case "create_group": {
          if (!params.groupName) throw new Error("groupName required");
          remoteCmd = `sudo groupadd ${params.gid ? `-g ${params.gid}` : ""} ${params.groupName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Group created: ${params.groupName}\n${result.stderr || "Success"}`;
          break;
        }

        case "delete_group": {
          if (!params.groupName) throw new Error("groupName required");
          remoteCmd = `sudo groupdel ${params.groupName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Group deleted: ${params.groupName}\n${result.stderr || "Success"}`;
          break;
        }

        // ============ ADDITIONAL DATABASE QUERIES ============
        case "mysql_query": {
          if (!params.database || !params.query) throw new Error("database and query required");
          remoteCmd = `mysql -u ${params.dbUser || "root"} ${params.dbPassword ? `-p${params.dbPassword}` : ""} ${params.database} -e "${params.query}"`;
          const result = await executeRemote(remoteCmd);
          resultText = `MySQL query result:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "postgres_query": {
          if (!params.database || !params.query) throw new Error("database and query required");
          remoteCmd = `psql -U ${params.dbUser || "postgres"} ${params.database} -c "${params.query}"`;
          const result = await executeRemote(remoteCmd);
          resultText = `PostgreSQL query result:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL PACKAGE OPERATIONS ============
        case "package_info": {
          if (!params.packageName) throw new Error("packageName required");
          remoteCmd = `dnf info ${params.packageName}`;
          const result = await executeRemote(remoteCmd);
          resultText = `Package information for ${params.packageName}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        // ============ ADDITIONAL PROCESS OPERATIONS ============
        case "start_background_process": {
          if (!params.command) throw new Error("command required");
          remoteCmd = `nohup ${params.command} > /tmp/bg_process_$$.log 2>&1 & echo $!`;
          const result = await executeRemote(remoteCmd);
          resultText = `Background process started. PID: ${result.stdout.trim()}\n`;
          break;
        }

        // ============ ADDITIONAL LOG OPERATIONS ============
        case "last_logins": {
          remoteCmd = "last -n 20 && echo && lastb -n 10 2>/dev/null";
          const result = await executeRemote(remoteCmd);
          resultText = `Recent logins:\n\n${result.stdout || result.stderr}`;
          break;
        }

        case "run_script": {
          if (!host || !params.script) throw new Error("host and script required");
          if (params.script.startsWith("/") || params.script.startsWith("./")) {
            const sshCmd = buildSSHCommand(host, user, port, keyPath, params.options);
            cmd = `cat ${params.script} | ${sshCmd} "bash -s"`;
          } else {
            remoteCmd = params.script;
            const result = await executeRemote(remoteCmd);
            resultText = `Script executed:\n\n${result.stdout || result.stderr}`;
            break;
          }
          const result = await executeCommand(cmd);
          resultText = `Script executed on ${host}:\n\n${result.stdout || result.stderr}`;
          break;
        }

        default:
          throw new Error(`Unknown action: ${action}`);
      }

      return {
        content: [
          {
            type: "text",
            text: resultText,
          },
        ],
      };
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (error: any) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});