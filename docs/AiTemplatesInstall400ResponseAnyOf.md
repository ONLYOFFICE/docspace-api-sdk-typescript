# AiTemplatesInstall400ResponseAnyOf


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **string** | The reason phrase of the step that failed, as a plain refusal carries it. | [default to undefined]
**skillSets** | [**Array&lt;AiTemplatesInstall400ResponseAnyOfSkillSetsInner&gt;**](AiTemplatesInstall400ResponseAnyOfSkillSetsInner.md) | The Instructions rooms made before the failure, for skill sets. | [default to undefined]
**knowledgeBases** | [**Array&lt;AiTemplatesInstall400ResponseAnyOfSkillSetsInner&gt;**](AiTemplatesInstall400ResponseAnyOfSkillSetsInner.md) | The Knowledge rooms made before the failure, for knowledge bases. | [default to undefined]
**agent** | [**AiTemplatesInstall400ResponseAnyOfAgent**](AiTemplatesInstall400ResponseAnyOfAgent.md) |  | [optional] [default to undefined]
**unconfirmed** | [**AiTemplatesInstall400ResponseAnyOfUnconfirmed**](AiTemplatesInstall400ResponseAnyOfUnconfirmed.md) |  | [optional] [default to undefined]
**warning** | **string** | `installIncomplete`: the rooms listed exist and were not undone, and the `unconfirmed` room may exist. | [default to undefined]

## Example

```typescript
import { AiTemplatesInstall400ResponseAnyOf } from '@onlyoffice/docspace-api-sdk';

const instance: AiTemplatesInstall400ResponseAnyOf = {
    error,
    skillSets,
    knowledgeBases,
    agent,
    unconfirmed,
    warning,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
