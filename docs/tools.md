# MCP tools

The connection reads structured data for assets currently shared with external AI. Asset names and task text may contain information entered by users.

| Tool | Purpose | Example arguments |
| --- | --- | --- |
| `list_assets` | Find shared assets and their IDs | `{"limit":3}` |
| `get_asset` | Read one shared asset | `{"asset_id":"11111111-1111-4111-8111-111111111111"}` |
| `list_tasks` | Read tasks for shared assets | `{"asset_id":"11111111-1111-4111-8111-111111111111","limit":10}` |
| `list_task_schedules` | Read calendar and usage schedules | `{"limit":10}` |

Use IDs returned by `list_assets`. The two task tools can read across shared assets when the asset ID is omitted. List tools accept limits from 1 to 50 and accept the cursor returned by the preceding page. Treat calendar dates and usage thresholds separately. An observation date describes a recorded reading.
