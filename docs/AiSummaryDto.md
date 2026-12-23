# AiSummaryDto

What an AI project works with: its own chat model and the rooms linked to it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**model** | [**AiSummaryModelDto**](AiSummaryModelDto.md) | The chat model chosen for the project itself. Null when the project has no model of its own and chats with the  portal\'s default one, and also when the model chosen for it is no longer available, so that the project chats  with the default one as well. While the list of available models cannot be read, a model of its own is reported  with a null `name`, whether it is still available or not. | [optional] [default to undefined]
**skillSets** | [**Array&lt;AiSummaryRoomDto&gt;**](AiSummaryRoomDto.md) | The Instructions rooms linked to the project, all of them, sorted by title and then by ID. Empty when no  Instructions room is linked. | [optional] [default to undefined]
**knowledgeBases** | [**Array&lt;AiSummaryRoomDto&gt;**](AiSummaryRoomDto.md) | The Knowledge rooms linked to the project, all of them, sorted by title and then by ID. Empty when no Knowledge  room is linked. | [optional] [default to undefined]

## Example

```typescript
import { AiSummaryDto } from '@onlyoffice/docspace-api-sdk';

const instance: AiSummaryDto = {
    model,
    skillSets,
    knowledgeBases,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
