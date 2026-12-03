# RoomMissingFileKeysDto

One user who cannot open some encrypted files of a private room yet.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**userId** | **string** | The user the keys are missing for. | [default to undefined]
**fileIds** | **Array&lt;number&gt;** | The encrypted files that hold no key for this user, anywhere in the room. Never empty: a user who has every key  is not listed at all. | [default to undefined]
**isLink** | **boolean** | True when `userId` is the id of an external link, not of a user. Its `fileIds` are then the encrypted files the  link opens that hold no wrap for it. The field is absent for a user. | [optional] [default to undefined]

## Example

```typescript
import { RoomMissingFileKeysDto } from '@onlyoffice/docspace-api-sdk';

const instance: RoomMissingFileKeysDto = {
    userId,
    fileIds,
    isLink,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
