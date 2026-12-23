# ProvisionPortalRequestDto

The request parameters for provisioning a portal with an OAuth provider.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**portalName** | **string** | The portal name. | [optional] [default to undefined]
**tenantId** | **number** | The tenant ID. | [optional] [default to undefined]
**affiliateId** | **string** | The affiliate ID. | [optional] [default to undefined]
**partnerId** | **string** | The partner ID. | [optional] [default to undefined]
**campaign** | **string** | The portal campaign. | [optional] [default to undefined]
**firstName** | **string** | The first name of the portal owner. | [optional] [default to undefined]
**email** | **string** | The email address of the portal owner. | [optional] [default to undefined]
**industry** | **number** | The tenant industry. | [optional] [default to undefined]
**language** | **string** | The portal language. | [optional] [default to undefined]
**lastName** | **string** | The last name of the portal owner. | [optional] [default to undefined]
**module** | **string** | The name for the storage module to be configured. | [optional] [default to undefined]
**password** | **string** | The password of the portal owner. | [optional] [default to undefined]
**passwordHash** | **string** | The password hash. | [optional] [default to undefined]
**phone** | **string** | The phone numberr of the portal owner. | [optional] [default to undefined]
**recaptchaResponse** | **string** | The user\'s response to the CAPTCHA challenge. | [optional] [default to undefined]
**recaptchaType** | [**RecaptchaType**](RecaptchaType.md) | The type of CAPTCHA validation used. | [optional] [default to undefined]
**region** | **string** | The portal region. | [optional] [default to undefined]
**awsRegion** | **string** | The portal AWS region. | [optional] [default to undefined]
**status** | [**TenantStatus**](TenantStatus.md) | The tenant status. | [optional] [default to undefined]
**skipWelcome** | **boolean** | Specifies whether to send the welcome email to the user or not. | [optional] [default to undefined]
**timeZoneName** | **string** | The portal time zone name. | [optional] [default to undefined]
**spam** | **boolean** | Specifies if the ONLYOFFICE newsletter is allowed or not. | [optional] [default to undefined]
**calls** | **boolean** | Specifies if the calls are available for the current tenant or not. | [optional] [default to undefined]
**appKey** | **string** | The application key. | [optional] [default to undefined]
**limitedAccessSpace** | **boolean** | Specifies whether the access to the space management is limited or not. | [optional] [default to undefined]
**thirdPartyProfile** | **string** | The serialized third party profile. | [optional] [default to undefined]
**provider** | **string** | The type of authentication provider (e.g., internal, Google, Azure). | [optional] [default to undefined]
**accessToken** | **string** | The access token used for authentication with external providers. | [optional] [default to undefined]
**codeOAuth** | **string** | The authorization code used for obtaining OAuth tokens. | [optional] [default to undefined]
**provisionProvider** | [**ProvisionProviderDto**](ProvisionProviderDto.md) | The OAuth provider configuration. | [default to undefined]

## Example

```typescript
import { ProvisionPortalRequestDto } from '@onlyoffice/docspace-api-sdk';

const instance: ProvisionPortalRequestDto = {
    portalName,
    tenantId,
    affiliateId,
    partnerId,
    campaign,
    firstName,
    email,
    industry,
    language,
    lastName,
    module,
    password,
    passwordHash,
    phone,
    recaptchaResponse,
    recaptchaType,
    region,
    awsRegion,
    status,
    skipWelcome,
    timeZoneName,
    spam,
    calls,
    appKey,
    limitedAccessSpace,
    thirdPartyProfile,
    provider,
    accessToken,
    codeOAuth,
    provisionProvider,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
