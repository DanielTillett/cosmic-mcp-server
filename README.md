# COSMIC MCP server

Search the indexed COSMIC data and retrieve download links for authorised accounts.

Public searches use an indexed dataset. File links require `COSMIC_EMAIL` and `COSMIC_PASSWORD`. Keep these settings out of shared configuration.

## Connect a client

Use Node.js 26 or later. Run these commands in the repository directory.

```sh
npm ci
npm test
```

Replace `/absolute/path/to` with the directory that contains your checkout. Add this entry to your client’s Model Context Protocol (MCP) configuration. The client starts the server over standard input and output.

```json
{
  "mcpServers": {
    "cosmic": {
      "command": "node",
      "args": [
        "/absolute/path/to/cosmic-mcp-server/build/index.js"
      ]
    }
  }
}
```

## Try a request

Select `cosmic_data` in your MCP client. Pass this JSON as the tool arguments.

```json
{
  "method": "search_by_gene",
  "gene": "BRAF",
  "limit": 1
}
```

## Use with BioClaw

Set `COSMIC_MCP_SERVER_PATH` in BioClaw’s `.env` to the absolute path of this checkout. Run `npm run test:genomics` from BioClaw to check the [whole suite](https://github.com/DanielTillett/bioclaw/blob/main/docs/servers.md). Prepare the other servers in the suite first.

## Operation reference

The server exposes 1 tool and 10 operations.

### `cosmic_data`

Pass one of these values in `method`. Use `tools/list` to check the input schema. Each row shows the other fields in one example request. A dash means the example used only `method`.

| Method | Example fields |
| --- | --- |
| `search_by_gene` | `gene`, `limit` |
| `get_mutation` | `mutation_id` |
| `search_by_site` | `site`, `gene`, `limit` |
| `search_by_mutation_aa` | `mutation`, `gene`, `limit` |
| `search_by_mutation_cds` | `mutation`, `gene`, `limit` |
| `search_by_position` | `position`, `limit` |
| `search_free_text` | `query`, `limit` |
| `get_gene_mutation_profile` | `gene` |
| `get_file_download_url` | `filepath` |
| `list_fields` | — |

## Reading the results

Public Clinical Tables searches need no credentials. To request a file URL, configure your own `COSMIC_EMAIL` and `COSMIC_PASSWORD` in the server environment. Do not commit account details.
