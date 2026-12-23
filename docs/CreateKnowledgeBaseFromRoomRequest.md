# CreateKnowledgeBaseFromRoomRequest

The parameters of a knowledge base made from a room.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | The name of the knowledge base to create. The title of the source room is not reused, so pass it here to keep  it; a blank value is rejected. | [default to undefined]
**confirmProtected** | **boolean** | Confirms that the knowledge base may be made from a room that protects its content, as `protected` of  `GET api/2.0/files/rooms/{id}/knowledgebase/summary` shows. True starts the job for such a room; false or no  value makes the call refuse it. The value is ignored for a room that is not protected. | [optional] [default to undefined]

## Example

```typescript
import { CreateKnowledgeBaseFromRoomRequest } from '@onlyoffice/docspace-api-sdk';

const instance: CreateKnowledgeBaseFromRoomRequest = {
    title,
    confirmProtected,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
