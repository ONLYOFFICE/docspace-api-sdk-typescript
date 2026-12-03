# AiEditorToolsList200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tools** | [**Array&lt;AiEditorToolsList200ResponseToolsInner&gt;**](AiEditorToolsList200ResponseToolsInner.md) | The tools the editor may offer, flattened across every server. | [default to undefined]
**prompt** | **string** | The system-prompt fragment the DocSpace tools ship for this catalog - the one the DocSpace chat appends to its own system prompt, such as the knowledge search\'s instructions. Empty when the tools have none or it could not be read. | [default to undefined]

## Example

```typescript
import { AiEditorToolsList200Response } from '@onlyoffice/docspace-api-sdk';

const instance: AiEditorToolsList200Response = {
    tools,
    prompt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
