# LinkSecretWrapDto

The secret of an external link of an item in a private room, wrapped for the user who reads the link.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**publicKeyId** | **string** | The id of the reader\'s public key the secret was wrapped for. When it is not the reader\'s current key, the wrap  opens only with the earlier private key. | [optional] [default to undefined]
**wrap** | **string** | The wrapped secret, which the reader\'s private key opens; the secret completes the address of the link after `#`. | [optional] [default to undefined]

## Example

```typescript
import { LinkSecretWrapDto } from '@onlyoffice/docspace-api-sdk';

const instance: LinkSecretWrapDto = {
    publicKeyId,
    wrap,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
