# LinkSecretWrapRequest

The secret of an external link of an item in a private room, wrapped by a manager\'s browser for one user who manages  the room\'s links.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**userId** | **string** | The room owner or a room manager the wrap is made for. Obtain the managers with `GET api/2.0/files/rooms/{id}/share`. | [optional] [default to undefined]
**publicKeyId** | **string** | The id of that user\'s public key the secret is wrapped for, as `GET api/2.0/privacyroom/{roomId}/access` lists it. | [optional] [default to undefined]
**wrap** | **string** | The secret of the link wrapped for that public key by the browser. | [optional] [default to undefined]

## Example

```typescript
import { LinkSecretWrapRequest } from '@onlyoffice/docspace-api-sdk';

const instance: LinkSecretWrapRequest = {
    userId,
    publicKeyId,
    wrap,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
