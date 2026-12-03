# ExternalShareRequestParam

The password that unlocks a protected external share link.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**password** | **string** | The password chosen by the member who shared the entry, spelled exactly as they typed it. It is compared  against the stored value and never returned back; a mismatch is reported through the answer\'s status instead  of an error. | [optional] [default to undefined]
**proof** | **string** | For a link of an item of a private room, in place of `password`: the ordinary base64 of the 32 bytes that the  visitor\'s page derives from the link\'s secret, and from the password when the link has one. | [optional] [default to undefined]

## Example

```typescript
import { ExternalShareRequestParam } from '@onlyoffice/docspace-api-sdk';

const instance: ExternalShareRequestParam = {
    password,
    proof,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
