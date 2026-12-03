# AiPromptsCreateFolder400Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **boolean** | True when the folder was persisted. | [default to undefined]
**folder** | [**AiPromptFolder**](AiPromptFolder.md) | The persisted folder. Present on success. | [optional] [default to undefined]
**error** | **string** | The error message, ready to be shown to the caller. | [default to undefined]

## Example

```typescript
import { AiPromptsCreateFolder400Response } from '@onlyoffice/docspace-api-sdk';

const instance: AiPromptsCreateFolder400Response = {
    success,
    folder,
    error,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
