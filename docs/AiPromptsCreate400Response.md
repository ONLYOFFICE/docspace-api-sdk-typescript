# AiPromptsCreate400Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **boolean** | True when the prompt was persisted. | [default to undefined]
**prompt** | [**AiPrompt**](AiPrompt.md) | The persisted prompt. Present on success. | [optional] [default to undefined]
**error** | **string** | The error message, ready to be shown to the caller. | [default to undefined]

## Example

```typescript
import { AiPromptsCreate400Response } from '@onlyoffice/docspace-api-sdk';

const instance: AiPromptsCreate400Response = {
    success,
    prompt,
    error,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
