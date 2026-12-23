# AiApproveToolCallRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**result** | **any** |  | [default to undefined]
**allowAlways** | **boolean** | Persist auto-approve for this tool\'s name. | [optional] [default to undefined]
**threadId** | **string** | Thread the assistant message belongs to. | [default to undefined]
**messageId** | **string** | Storage id of the assistant message holding the tool call. | [default to undefined]
**idx** | **number** | Index of the tool-call content part inside `message.content`. | [default to undefined]
**message** | [**AiThreadMessageLike**](AiThreadMessageLike.md) | A copy of the assistant message as it was when the tool call surfaced. Optional and ignored: the round resumes from the stored message. Leave it out - a long conversation\'s copy can push the body past the size limit. | [optional] [default to undefined]
**actionArgs** | [**AiActionArgs**](AiActionArgs.md) | Per-request options of the round: extra tools, reasoning, a prompt override and the connected context. | [optional] [default to undefined]
**entityId** | **string** | Optional entity (room) scope for profile resolution. | [optional] [default to undefined]
**contextEntityId** | **string** | The folder or room the user is in. Tools run against it and the model is told it is the user\'s location; falls back to `entityId` when omitted. | [optional] [default to undefined]
**profileId** | **string** | Session-level profile override for this request only. | [optional] [default to undefined]
**queuedMessages** | [**Array&lt;AiThreadMessageLike&gt;**](AiThreadMessageLike.md) | The messages the user queued while the reply ran, as they stood when this request left, oldest first. Each is a user message with a client `id` of 1 to 64 letters, digits, `-` or `_`, and text or an attachment within the limit. The round stores them once every tool call of the answer has its result. | [optional] [default to undefined]
**queueId** | **string** | Names the round for `POST api/2.0/ai/ai/queue-messages`, which hands it the messages the user queues while it runs. One that a running round of the caller still holds is refused with 409. | [optional] [default to undefined]

## Example

```typescript
import { AiApproveToolCallRequest } from '@onlyoffice/docspace-api-sdk';

const instance: AiApproveToolCallRequest = {
    result,
    allowAlways,
    threadId,
    messageId,
    idx,
    message,
    actionArgs,
    entityId,
    contextEntityId,
    profileId,
    queuedMessages,
    queueId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
