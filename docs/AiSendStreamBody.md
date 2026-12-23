# AiSendStreamBody

Shared body of the two streaming send endpoints (`sendWithStream` and its OpenAI-framed twin) — the `Chat` action is implied, so there is no `actionType`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**threadId** | **string** | Target thread; a new one is created (with an auto title) when omitted. | [optional] [default to undefined]
**userMessage** | [**AiThreadMessageLike**](AiThreadMessageLike.md) | The user turn to send. | [default to undefined]
**actionArgs** | [**AiActionArgs**](AiActionArgs.md) | Per-request options of the round: extra tools, reasoning, a prompt override and the connected context. | [optional] [default to undefined]
**entityId** | **string** | Optional entity (room) scope for profile resolution. | [optional] [default to undefined]
**contextEntityId** | **string** | The folder or room the user is in. Tools run against it and the model is told it is the user\'s location; falls back to `entityId` when omitted. | [optional] [default to undefined]
**profileId** | **string** | Session-level profile override for this request only. | [optional] [default to undefined]
**queuedMessages** | [**Array&lt;AiThreadMessageLike&gt;**](AiThreadMessageLike.md) | The messages the user queued while a reply ran, as they stood when this request left, oldest first. Each is a user message with a client `id` of 1 to 64 letters, digits, `-` or `_`, and text or an attachment within the limit. The round stores them right after its user message. | [optional] [default to undefined]
**queueId** | **string** | Names the round for `POST api/2.0/ai/ai/queue-messages`, which hands it the messages the user queues while it runs. Opens no queue on `send-with-stream-openai`, whose stream reports no stored user message. One that a running round of the caller still holds is refused with 409. | [optional] [default to undefined]

## Example

```typescript
import { AiSendStreamBody } from '@onlyoffice/docspace-api-sdk';

const instance: AiSendStreamBody = {
    threadId,
    userMessage,
    actionArgs,
    entityId,
    contextEntityId,
    profileId,
    queuedMessages,
    queueId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
