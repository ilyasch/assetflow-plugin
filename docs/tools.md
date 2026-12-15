# MCP tools

My AssetsFlow gives your assistant a read-only view of the assets you’ve shared and their recorded maintenance. You can ask a question in plain language. The assistant selects the tool and uses the records available to it.

| Tool | What it reads | Example question |
| --- | --- | --- |
| `list_assets` | Shared assets and their IDs | “Which appliances have I shared?” |
| `get_asset` | Recorded details for one shared asset | “Show the details I’ve saved for my washing machine.” |
| `list_tasks` | Recorded maintenance tasks and their status | “What tasks are open for my car?” |
| `list_task_schedules` | Calendar dates and usage-based service intervals | “When is my car’s next service and how much usage remains?” |

If several assets have the same name, give the assistant more detail to help it select the right one. Use My AssetsFlow to edit records or mark maintenance complete. An observation date describes the last recorded reading. Ask your assistant to flag missing dates or readings so you know what to update.

When calling the tools directly, use the asset ID returned by `list_assets`. Both task tools can read across shared assets when you omit the asset ID. To continue a list, pass the cursor returned by the previous page.
