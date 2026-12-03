# AiTemplatesInstall400ResponseAnyOfUnconfirmed

The room whose creation got an answer that does not say whether it was made (a timeout, a dropped connection, a 5xx, a 2xx that names no room). It may exist in the portal under this title; its id is not known.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**templateId** | **string** | The template the room was asked for. | [default to undefined]
**title** | **string** | The title the room was asked with. | [default to undefined]

## Example

```typescript
import { AiTemplatesInstall400ResponseAnyOfUnconfirmed } from '@onlyoffice/docspace-api-sdk';

const instance: AiTemplatesInstall400ResponseAnyOfUnconfirmed = {
    templateId,
    title,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
