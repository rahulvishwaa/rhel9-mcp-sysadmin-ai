import asyncio
import os
from typing import Optional
from contextlib import AsyncExitStack
from dotenv import load_dotenv

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
import google.generativeai as genai
from google.generativeai.types import Tool

load_dotenv()

class MCPGeminiClient:
    def __init__(self):
        self.session: Optional[ClientSession] = None
        self.exit_stack = AsyncExitStack()
        self.mcp_tools = []
        
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in .env file")
        
        genai.configure(api_key=api_key)
        self.model_name = os.getenv("GEMINI_MODEL", "gemini-2.0-flash-exp")
        print(f"✓ Gemini configured with model: {self.model_name}")
    
    async def connect_to_server(self):
        """Connect to your Node.js MCP server"""
        print(f"\n📡 Connecting to MCP server...")
        
        server_params = StdioServerParameters(
            command="/opt/nodejs/bin/node",
            args=["/home/mcpuser/mcp-server/build/index.js"],
            env=None
        )
        
        stdio_transport = await self.exit_stack.enter_async_context(
            stdio_client(server_params)
        )
        self.stdio, self.write = stdio_transport
        
        self.session = await self.exit_stack.enter_async_context(
            ClientSession(self.stdio, self.write)
        )
        
        await self.session.initialize()
        
        response = await self.session.list_tools()
        self.mcp_tools = response.tools
        
        print(f"✓ Connected! Found {len(self.mcp_tools)} tools:")
        for tool in self.mcp_tools:
            print(f"  - {tool.name}: {tool.description}")
        
        return self.mcp_tools
    
    def clean_schema_for_gemini(self, schema):
        """Remove fields that Gemini doesn't support"""
        if not isinstance(schema, dict):
            return schema
        
        # Fields to remove that Gemini doesn't support
        unsupported_fields = ['default', 'examples', 'nullable', 'deprecated', 'readOnly', 'writeOnly']
        
        cleaned = {}
        for key, value in schema.items():
            if key in unsupported_fields:
                continue
            
            if isinstance(value, dict):
                cleaned[key] = self.clean_schema_for_gemini(value)
            elif isinstance(value, list):
                cleaned[key] = [self.clean_schema_for_gemini(item) if isinstance(item, dict) else item for item in value]
            else:
                cleaned[key] = value
        
        return cleaned
    
    def convert_mcp_tools_to_gemini(self):
        """Convert MCP tool definitions to Gemini format"""
        gemini_tools = []
        
        for mcp_tool in self.mcp_tools:
            # Clean the input schema
            cleaned_schema = self.clean_schema_for_gemini(mcp_tool.inputSchema)
            
            function_declaration = {
                "name": mcp_tool.name,
                "description": mcp_tool.description,
                "parameters": cleaned_schema
            }
            gemini_tools.append(function_declaration)
        
        return Tool(function_declarations=gemini_tools) if gemini_tools else None
    
    async def call_tool(self, tool_name: str, arguments: dict):
        """Call an MCP tool"""
        if not self.session:
            raise RuntimeError("Not connected to MCP server")
        
        print(f"\n🔧 Calling tool: {tool_name}")
        print(f"   Arguments: {arguments}")
        
        result = await self.session.call_tool(tool_name, arguments)
        result_text = str(result.content[0].text if result.content else "")
        print(f"   Result: {result_text[:200]}...")
        
        return result
    
    async def chat(self, user_message: str, chat_history=None):
        """Chat with Gemini using MCP tools"""
        if not self.session:
            raise RuntimeError("Not connected to MCP server")
        
        print(f"\n💬 You: {user_message}")
        
        gemini_tool = self.convert_mcp_tools_to_gemini()
        
        model = genai.GenerativeModel(
            model_name=self.model_name,
            tools=[gemini_tool] if gemini_tool else None
        )
        
        if chat_history:
            chat = model.start_chat(history=chat_history)
        else:
            chat = model.start_chat()
        
        response = chat.send_message(user_message)
        
        # Handle function calls
        max_iterations = 5
        iteration = 0
        
        while iteration < max_iterations:
            # Check if response has candidates and parts
            if not response.candidates or not response.candidates[0].content.parts:
                print("⚠️ No response candidates or parts")
                break
                
            first_part = response.candidates[0].content.parts[0]
            
            # Check if this part has a function call
            if not hasattr(first_part, 'function_call') or not first_part.function_call:
                # No function call, we're done with iterations
                break
            
            # Extract function call details
            function_call = first_part.function_call
            tool_name = function_call.name
            tool_args = dict(function_call.args)
            
            print(f"🔧 Calling tool: {tool_name}")
            print(f"   Arguments: {tool_args}")
            
            # Call the tool
            tool_result = await self.call_tool(tool_name, tool_args)
            result_content = str(tool_result.content[0].text if tool_result.content else "")
            
            print(f"   Result: {result_content[:200]}..." if len(result_content) > 200 else f"   Result: {result_content}")
            
            # Send tool result back to model
            response = chat.send_message(
                genai.protos.Part(
                    function_response=genai.protos.FunctionResponse(
                        name=tool_name,
                        response={"result": result_content}
                    )
                )
            )
            
            iteration += 1
        
        # Extract final response text
        try:
            final_response = response.text
        except Exception as e:
            # If response.text fails, try to extract text from parts
            print(f"⚠️ Could not get response.text: {e}")
            if response.candidates and response.candidates[0].content.parts:
                text_parts = []
                for part in response.candidates[0].content.parts:
                    if hasattr(part, 'text') and part.text:
                        text_parts.append(part.text)
                final_response = '\n'.join(text_parts) if text_parts else "I couldn't generate a response. Please try again."
            else:
                final_response = "I encountered an error processing your request. Please try rephrasing your question."
        
        print(f"🤖 Rahul : {final_response}")
        
        return final_response, chat.history
    
    async def close(self):
        """Close connection"""
        await self.exit_stack.aclose()
        print("\n👋 Connection closed")


async def main():
    client = MCPGeminiClient()
    
    try:
        await client.connect_to_server()
        
        chat_history = None
        print("\n" + "="*60)
        print("MCP-Gemini Agent - AI-Powered System Administrator")
        print("Type 'quit' to exit")
        print("="*60)
        
        while True:
            user_input = input("\nYou: ").strip()
            
            if user_input.lower() in ['quit', 'exit', 'q']:
                break
            
            if not user_input:
                continue
            
            response, chat_history = await client.chat(user_input, chat_history)
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        await client.close()


if __name__ == "__main__":
    asyncio.run(main())
