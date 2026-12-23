# PortalSignInLinkDto

A portal with a sign-in link for the account.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**portalName** | **string** | The address of the portal with its scheme, not its short name. | [default to undefined]
**portalLink** | **string** | The link that signs the account in to this portal. | [default to undefined]

## Example

```typescript
import { PortalSignInLinkDto } from '@onlyoffice/docspace-api-sdk';

const instance: PortalSignInLinkDto = {
    portalName,
    portalLink,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
