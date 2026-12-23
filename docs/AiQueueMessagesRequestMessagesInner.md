# AiQueueMessagesRequestMessagesInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | The client id of the message: a message is taken once per id, and its `user-message-stored` event carries it as `clientMessageId`. | [default to undefined]
**content** | **any** |  | [default to undefined]

## Example

```typescript
import { AiQueueMessagesRequestMessagesInner } from '@onlyoffice/docspace-api-sdk';

const instance: AiQueueMessagesRequestMessagesInner = {
    id,
    content,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
