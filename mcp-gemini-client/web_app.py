"""
MCP-Gemini Web Interface
Flask-based web application for AI-powered system administration
"""

import asyncio
import os
import logging
from datetime import datetime
from flask import Flask, render_template, request, jsonify, session
from flask_socketio import SocketIO, emit
from client import MCPGeminiClient

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = Flask(__name__)
app.config['SECRET_KEY'] = os.urandom(24)
app.config['APPLICATION_NAME'] = "Rahul's SysAdmin AI"
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='threading', logger=True, engineio_logger=True)

# Global client instance
mcp_client = None
chat_histories = {}
mcp_connected = False


@app.route('/')
def index():
    """Render main page"""
    return render_template('index.html')


@socketio.on('connect')
def handle_connect():
    """Handle client connection"""
    session_id = request.sid
    chat_histories[session_id] = None
    logger.info(f"Client connected: {session_id}")
    emit('status', {'message': 'Connected to web server', 'type': 'info'})


@socketio.on('disconnect')
def handle_disconnect():
    """Handle client disconnection"""
    session_id = request.sid
    if session_id in chat_histories:
        del chat_histories[session_id]


@socketio.on('connect_mcp')
def handle_mcp_connect():
    """Connect to MCP server"""
    global mcp_client, mcp_connected
    
    logger.info("Attempting to connect to MCP server...")
    
    try:
        if mcp_client is None:
            mcp_client = MCPGeminiClient()
            
            # Run async connection
            loop = asyncio.new_event_loop()
            asyncio.set_event_loop(loop)
            logger.info("Connecting to MCP server...")
            tools = loop.run_until_complete(mcp_client.connect_to_server())
            loop.close()
            logger.info(f"Connected! Found {len(tools)} tools")
            
            mcp_connected = True
            
            emit('mcp_connected', {
                'success': True,
                'tools': [{'name': t.name, 'description': t.description} for t in tools],
                'message': f'Connected to MCP server! Found {len(tools)} tools'
            })
        else:
            logger.info("Already connected to MCP server")
            emit('mcp_connected', {
                'success': True,
                'message': 'Already connected to MCP server'
            })
    except Exception as e:
        logger.error(f"MCP connection failed: {e}", exc_info=True)
        mcp_connected = False
        emit('mcp_connected', {
            'success': False,
            'error': str(e)
        })


@socketio.on('send_message')
def handle_message(data):
    """Handle chat message"""
    global mcp_connected
    session_id = request.sid
    
    if not mcp_connected:
        logger.warning("Message received but not connected to MCP")
        emit('error', {'message': 'Not connected to MCP server'})
        return
    
    user_message = data.get('message', '').strip()
    if not user_message:
        return
    
    logger.info(f"Received message: {user_message}")
    
    # Send typing indicator immediately
    emit('typing', {'typing': True})
    
    # Process in background thread with fresh client
    def process_chat():
        temp_client = None
        try:
            # Get chat history for this session
            chat_history = chat_histories.get(session_id)
            
            logger.info("Creating fresh MCP client for this request...")
            
            # Create fresh client and connect
            import asyncio
            loop = asyncio.new_event_loop()
            asyncio.set_event_loop(loop)
            
            async def chat_with_fresh_client():
                nonlocal temp_client
                temp_client = MCPGeminiClient()
                await temp_client.connect_to_server()
                logger.info("Fresh client connected, processing chat...")
                result = await temp_client.chat(user_message, chat_history)
                await temp_client.close()
                return result
            
            try:
                # Set timeout to 90 seconds
                response, new_history = loop.run_until_complete(
                    asyncio.wait_for(chat_with_fresh_client(), timeout=90.0)
                )
                
                logger.info(f"Response received: {len(response)} characters")
                
                # Update chat history
                chat_histories[session_id] = new_history
                
                # Send response
                socketio.emit('typing', {'typing': False}, room=session_id)
                socketio.emit('message', {
                    'type': 'assistant',
                    'content': response,
                    'timestamp': datetime.now().strftime('%H:%M:%S')
                }, room=session_id)
                
            except asyncio.TimeoutError:
                logger.error("Chat request timed out after 90 seconds")
                socketio.emit('typing', {'typing': False}, room=session_id)
                socketio.emit('error', {'message': 'Request timed out after 90 seconds. Try a simpler question.'}, room=session_id)
            finally:
                loop.close()
            
        except Exception as e:
            logger.error(f"Error in process_chat: {e}", exc_info=True)
            socketio.emit('typing', {'typing': False}, room=session_id)
            socketio.emit('error', {'message': f'Error: {str(e)}'}, room=session_id)
    
    # Start background thread
    import threading
    thread = threading.Thread(target=process_chat)
    thread.daemon = True
    thread.start()


@socketio.on('quick_action')
def handle_quick_action(data):
    """Handle quick action button"""
    action = data.get('action')
    
    action_messages = {
        'system_info': 'Show system information',
        'disk_usage': 'Check disk usage',
        'memory_status': 'Show memory status',
        'list_services': 'List all running services',
        'list_users': 'List all system users',
        'top_processes': 'Show top 10 CPU processes'
    }
    
    message = action_messages.get(action, action)
    handle_message({'message': message})


@socketio.on('disconnect_mcp')
def handle_mcp_disconnect():
    """Disconnect from MCP server"""
    global mcp_client
    
    if mcp_client:
        try:
            loop = asyncio.new_event_loop()
            asyncio.set_event_loop(loop)
            loop.run_until_complete(mcp_client.close())
        except:
            pass
        mcp_client = None
    
    emit('mcp_disconnected', {'message': 'Disconnected from MCP server'})


if __name__ == '__main__':
    print("=" * 60)
    print("MCP-Gemini Web Interface")
    print("=" * 60)
    print("Starting server on http://0.0.0.0:5000")
    print("Access from your browser at http://192.168.242.135:5000")
    print("=" * 60)
    
    socketio.run(app, host='0.0.0.0', port=5000, debug=False, allow_unsafe_werkzeug=True)
