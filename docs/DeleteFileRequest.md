# DeleteFileRequest

The parameters of a single file deletion.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**deleteAfter** | **boolean** | Whether `GET api/2.0/files/fileops` keeps the finished deletion: `true` removes it from that list, so its  result cannot be read; `false` keeps it there. | [optional] [default to undefined]
**immediately** | **boolean** | Where the file goes: `false` moves it to the trash, from where it can be restored, `true` deletes it for good. | [optional] [default to undefined]

## Example

```typescript
import { DeleteFileRequest } from '@onlyoffice/docspace-api-sdk';

const instance: DeleteFileRequest = {
    deleteAfter,
    immediately,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
