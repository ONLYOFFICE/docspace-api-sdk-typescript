# AiSummaryModelDto

The chat model chosen for an AI project.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**profileId** | **string** | ID of the AI profile of the model, the one `GET api/2.0/files/rooms/{id}/model` reports for the project. | [optional] [default to undefined]
**name** | **string** | The display name of the model. Null when the list of available models could not be read, because of an error  or no answer within the wait; the profile ID is reported all the same. | [optional] [default to undefined]

## Example

```typescript
import { AiSummaryModelDto } from '@onlyoffice/docspace-api-sdk';

const instance: AiSummaryModelDto = {
    profileId,
    name,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
