# AiQueueMessagesRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**queueId** | **string** | The `queueId` of the running round\'s request: `send-with-stream`, `approve-tool-call` or `deny-tool-call`. | [default to undefined]
**messages** | [**Array&lt;AiQueueMessagesRequestMessagesInner&gt;**](AiQueueMessagesRequestMessagesInner.md) | The messages queued since the round\'s request left, oldest first. Each is a user message with text or an attachment, at most 5 file and 5 image parts. | [default to undefined]

## Example

```typescript
import { AiQueueMessagesRequest } from '@onlyoffice/docspace-api-sdk';

const instance: AiQueueMessagesRequest = {
    queueId,
    messages,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
