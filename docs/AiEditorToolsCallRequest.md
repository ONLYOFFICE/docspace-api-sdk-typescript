# AiEditorToolsCallRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | Name of the tool to run, as listed by the tools endpoint. A name that is unknown or excluded from the editor is rejected with 400. | [default to undefined]
**arguments** | **{ [key: string]: any; }** | Arguments for the tool, shaped by that tool\'s own input schema. Treated as empty when it is not an object. | [optional] [default to undefined]
**entityId** | **string** | Room the call is scoped to. Left out for a portal-wide call. | [optional] [default to undefined]
**knowledgeRoomIds** | [**Array&lt;AiEditorToolsCallRequestKnowledgeRoomIdsInner&gt;**](AiEditorToolsCallRequestKnowledgeRoomIdsInner.md) | Knowledge rooms the editor\'s chat has connected, the same ones it passed to the tools endpoint. They scope the knowledge search: without them that tool is not known here and its call is rejected with 400. Values that are not positive integer ids are skipped, duplicates count once, and only the first 20 are read. | [optional] [default to undefined]

## Example

```typescript
import { AiEditorToolsCallRequest } from '@onlyoffice/docspace-api-sdk';

const instance: AiEditorToolsCallRequest = {
    name,
    arguments,
    entityId,
    knowledgeRoomIds,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
