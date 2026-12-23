# ProvisionProviderDto

The OAuth provider configuration for portal provisioning.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | The provider name. | [default to undefined]
**clientId** | **string** | The OAuth client ID. | [default to undefined]
**clientSecret** | **string** | The OAuth client secret. | [default to undefined]
**baseUrl** | **string** | The base URL of the provider instance. | [optional] [default to undefined]
**redirectUri** | **string** | The OAuth redirect URI registered on the provider side. | [optional] [default to undefined]
**cspDomain** | **string** | The domain to add to the portal\'s Content Security Policy whitelist. | [optional] [default to undefined]

## Example

```typescript
import { ProvisionProviderDto } from '@onlyoffice/docspace-api-sdk';

const instance: ProvisionProviderDto = {
    name,
    clientId,
    clientSecret,
    baseUrl,
    redirectUri,
    cspDomain,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
