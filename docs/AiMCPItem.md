# AiMCPItem

Descriptor for a tool exposed by an MCP server.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | Tool name as registered on the MCP server (e.g. `web_search`, `insert_text`). | [default to undefined]
**description** | **string** | Human-readable description shown to the AI model and in the tools list UI. | [default to undefined]
**inputSchema** | **object** | JSON Schema describing the tool\'s input parameters. | [default to undefined]
**enabled** | **boolean** | Whether this tool is currently enabled. Disabled tools are hidden from the AI model. | [optional] [default to undefined]
**serverType** | **string** | The server or tool group the tool belongs to (an MCP server name or a host tool group ID): the key a disabled tool is stored under, so a tool sent in `actionArgs.tools` is still matched to its group. | [optional] [default to undefined]
**requireApproval** | **boolean** | Whether the tool asks for approval before it runs, under the `auto` tool permission mode: `false` runs it without asking; `true` or absent leaves it to the always-allow list and the tool\'s MCP annotations (see `annotations`). Under `ask` every call asks and under `allow` none does, whatever this says. Host tools default to `false`; MCP and custom-server tools leave it unset. | [optional] [default to undefined]
**annotations** | [**AiToolAnnotations**](AiToolAnnotations.md) | The MCP tool annotations as the server declared them in `tools/list`; never sent to the model. Under the `auto` tool permission mode a tool that cannot destroy anything runs without approval - one annotated `readOnlyHint: true`, or one with an explicit `destructiveHint: false`; a destructive tool, and one with no annotations (the protocol\'s default is destructive), keeps asking. | [optional] [default to undefined]
**strict** | **boolean** | Hold the model\'s arguments to `inputSchema` (`strict` of OpenAI and Anthropic tools). Set by the chat action for a closed schema on a profile whose provider takes it. | [optional] [default to undefined]

## Example

```typescript
import { AiMCPItem } from '@onlyoffice/docspace-api-sdk';

const instance: AiMCPItem = {
    name,
    description,
    inputSchema,
    enabled,
    serverType,
    requireApproval,
    annotations,
    strict,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
