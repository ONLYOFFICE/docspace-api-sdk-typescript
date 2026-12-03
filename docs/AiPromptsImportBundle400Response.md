# AiPromptsImportBundle400Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **boolean** | True when the whole bundle was imported. | [default to undefined]
**imported** | [**AiImportResultImported**](AiImportResultImported.md) |  | [optional] [default to undefined]
**errors** | [**Array&lt;AiImportError&gt;**](AiImportError.md) | What was rejected, per entry. Present on failure - and then nothing was imported. | [optional] [default to undefined]
**error** | **string** | The error message, ready to be shown to the caller. | [default to undefined]

## Example

```typescript
import { AiPromptsImportBundle400Response } from '@onlyoffice/docspace-api-sdk';

const instance: AiPromptsImportBundle400Response = {
    success,
    imported,
    errors,
    error,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
