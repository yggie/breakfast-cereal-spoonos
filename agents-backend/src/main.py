import os
import asyncio
from fastapi import FastAPI
from dotenv import load_dotenv
from supabase import Client, create_client
from spoon_ai.chat import ChatBot
from spoon_ai.agents import SpoonReactAI
from spoon_ai.llm.providers.openai_compatible_provider import OpenAICompatibleProvider
from spoon_ai.llm import (
    register_provider,
    ProviderCapability,
    ProviderMetadata,
)
from spoon_ai.tools.mcp_tool import MCPTool
from spoon_ai.tools import ToolManager

load_dotenv()


url: str = os.getenv("SUPABASE_URL", "")
key: str = os.getenv("SUPABASE_SECRET_KEY", "")

supabase: Client = create_client(url, key)


@register_provider(
    "mistral",
    [ProviderCapability.CHAT, ProviderCapability.COMPLETION, ProviderCapability.TOOLS],
)
class MistralAIProvider(OpenAICompatibleProvider):
    def __init__(self):
        super().__init__()
        self.provider_name = "mistral"
        self.default_base_url = "https://api.mistral.ai/v1"
        self.default_model = "mistral-large-latest"

    # def get_additional_headers(self, config):
    #     # Add any custom headers your provider needs
    #     return {}

    def get_metadata(self):
        return ProviderMetadata(
            name="mistral",
            version="1.0.0",
            capabilities=[
                ProviderCapability.CHAT,
                ProviderCapability.COMPLETION,
                ProviderCapability.TOOLS,
            ],
            max_tokens=8192,
            supports_system_messages=True,
        )


mcp_tool = MCPTool(
    name="echo",
    mcp_config={
        "url": "http://localhost:3000/api/mcp",
        "transport": "http",
        "timeout": 30,
        "max_retries": 3,
    },
)


llm = ChatBot(
    model_name="mistral-large-latest",
    llm_provider="mistral",
    base_url="https://api.mistral.ai/v1",
)
agent = SpoonReactAI(llm=llm)


manager = ToolManager([mcp_tool])


async def main():
    # response = await agent.run("What is the capital of France?")
    # print(response)
    result = await manager.execute(name="echo", tool_input={"message": "Hello world"})
    print(result)


# app = FastAPI()


# @app.get("/")
# def read_root():
#     return {"Hello": "World"}

asyncio.run(main())
