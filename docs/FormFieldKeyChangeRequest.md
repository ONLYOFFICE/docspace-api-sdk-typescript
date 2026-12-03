# FormFieldKeyChangeRequest

A field whose key the user changed in the editor.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oldKey** | **string** | The key the field had when the editor opened the form. | [default to undefined]
**newKey** | **string** | The key the field has now. | [default to undefined]

## Example

```typescript
import { FormFieldKeyChangeRequest } from '@onlyoffice/docspace-api-sdk';

const instance: FormFieldKeyChangeRequest = {
    oldKey,
    newKey,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
