# SetFormFieldChangesRequest

The field keys the user changed in the editor.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**version** | **number** | The version of the form the editor opened; the old keys are the keys of that version. | [optional] [default to undefined]
**sequence** | **number** | The number of this report within the editor session, growing with each one, such as the time it was taken in  milliseconds. | [optional] [default to undefined]
**sessionId** | **string** | The editor session the report comes from: an id the editor makes up once each time it opens the form, such as a  GUID, of letters, digits, hyphens and underscores. | [optional] [default to undefined]
**renames** | [**Array&lt;FormFieldKeyChangeRequest&gt;**](FormFieldKeyChangeRequest.md) | Every field whose key the user changed since the editor opened the form, told apart by the field id the editor  keeps, with the key it had in the opened version and the key it has now; empty when no key changed. | [default to undefined]

## Example

```typescript
import { SetFormFieldChangesRequest } from '@onlyoffice/docspace-api-sdk';

const instance: SetFormFieldChangesRequest = {
    version,
    sequence,
    sessionId,
    renames,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
