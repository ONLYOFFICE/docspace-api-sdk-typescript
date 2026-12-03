# AiTemplatesInstall200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**kind** | **string** |  | [default to undefined]
**skillSets** | [**Array&lt;AiTemplatesInstall200ResponseSkillSetsInner&gt;**](AiTemplatesInstall200ResponseSkillSetsInner.md) | The Instructions rooms made for an agent\'s skill sets; empty for the other kinds. | [default to undefined]
**knowledgeBases** | [**Array&lt;AiTemplatesInstall200ResponseSkillSetsInner&gt;**](AiTemplatesInstall200ResponseSkillSetsInner.md) | The Knowledge rooms made for an agent\'s knowledge bases; empty for the other kinds. | [default to undefined]
**warnings** | **Array&lt;string&gt;** | What was skipped: `modelNotSaved` when the agent could not be given the portal\'s chat model, `modelUnconfirmed` when the write of that model got no usable answer (a timeout, a dropped connection, a 5xx) and the model may be stored, `instructionsNotSaved` for every agent, as its instructions are not installed yet. | [default to undefined]
**templateId** | **string** | The id of the template the room was made from. | [default to undefined]
**id** | **string** | The ID of the new room. | [default to undefined]
**title** | **string** | The title the room was created with. | [default to undefined]

## Example

```typescript
import { AiTemplatesInstall200Response } from '@onlyoffice/docspace-api-sdk';

const instance: AiTemplatesInstall200Response = {
    kind,
    skillSets,
    knowledgeBases,
    warnings,
    templateId,
    id,
    title,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
