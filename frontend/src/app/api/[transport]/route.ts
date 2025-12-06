import { createMcpHandler } from "mcp-handler";
import z from "zod";

const handler = createMcpHandler(
  async (server) => {
    server.registerTool(
      "echo",
      {
        description: "",
        inputSchema: z.object({
          message: z.string(),
        }),
      },
      async ({ message }) => ({
        content: [{ type: "text", text: `Tool echo: ${message}` }],
      }),
    );
  },
  {
    capabilities: {
      // tools: {
      //   echo: {
      //     description: "echo a message",
      //   },
      // },
    },
  },
  {
    basePath: "/api",
    verboseLogs: true,
    maxDuration: 60,
    disableSse: true,
  },
);

export { handler as GET, handler as POST, handler as DELETE };
