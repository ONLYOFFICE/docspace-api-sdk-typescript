# PortalSignInResponseDto

The portals where the account can sign in.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tenants** | [**Array&lt;PortalSignInLinkDto&gt;**](PortalSignInLinkDto.md) | The portals with their sign-in links. Empty if no portal has an account of the third-party profile. | [optional] [default to undefined]

## Example

```typescript
import { PortalSignInResponseDto } from '@onlyoffice/docspace-api-sdk';

const instance: PortalSignInResponseDto = {
    tenants,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
