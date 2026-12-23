# KnowledgeBaseCreatingStatusDto

The progress of the job that makes a knowledge base from a room.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | The ID of the job. Pass it as `id` to `GET api/2.0/files/rooms/knowledgebase/status` to read this job only. | [default to undefined]
**sourceRoomId** | **number** | The ID of the room the job takes the files from. | [default to undefined]
**roomId** | **number** | The ID of the knowledge base the job creates, or -1 when there is no such room. | [default to undefined]
**progress** | **number** | How far the job has got, in percent. It grows with every file handled and reaches 100 only after a  successful job. | [default to undefined]
**error** | **string** | Why the job failed or stopped, as a text you can show to the user. Null while the job runs and after a  successful one. | [optional] [default to undefined]
**isCompleted** | **boolean** | Whether the job has ended. True after a success and after a failure alike, so `error` tells the two apart. | [default to undefined]
**copiedCount** | **number** | The number of files copied into the knowledge base so far. | [default to undefined]
**skippedCount** | **number** | The number of files of the room left out so far: those a knowledge base does not accept, those the caller  may not copy, and those whose copy failed. | [default to undefined]

## Example

```typescript
import { KnowledgeBaseCreatingStatusDto } from '@onlyoffice/docspace-api-sdk';

const instance: KnowledgeBaseCreatingStatusDto = {
    id,
    sourceRoomId,
    roomId,
    progress,
    error,
    isCompleted,
    copiedCount,
    skippedCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
