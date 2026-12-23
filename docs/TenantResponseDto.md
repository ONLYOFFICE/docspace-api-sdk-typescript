# TenantResponseDto

Tenant information response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**created** | **string** | Gets the date and time when the tenant was created, in UTC. | [default to undefined]
**domain** | **string** | Gets the tenant domain name. | [default to undefined]
**mappedDomain** | **string** | Gets or initializes the custom domain name that is mapped to this tenant. | [optional] [default to undefined]
**hostedRegion** | **string** | Gets or initializes the region where the tenant is hosted. | [optional] [default to undefined]
**industry** | [**TenantIndustry**](TenantIndustry.md) | Gets the industry type associated with the tenant.  Represents the business or organizational sector that the tenant operates in. | [default to undefined]
**language** | **string** | Gets the language code of the tenant. | [default to undefined]
**name** | **string** | Gets or sets the name of the tenant. | [default to undefined]
**ownerId** | **string** | Gets the unique identifier of the tenant owner. | [default to undefined]
**paymentId** | **string** | Gets or sets the unique identifier for the payment associated with the tenant. | [optional] [default to undefined]
**partnerId** | **string** | Gets or initializes the identifier of the partner associated with the tenant. | [optional] [default to undefined]
**portalName** | **string** | Gets the portal alias name used to identify and access the tenant.  This is the subdomain or unique identifier portion of the portal URL. | [default to undefined]
**status** | **string** | Gets the tenant status. | [default to undefined]
**tenantId** | **number** | Gets the unique identifier of the tenant. | [default to undefined]
**timeZoneId** | **string** | Gets or initializes the IANA time zone identifier for the tenant. | [default to undefined]
**timeZoneName** | **string** | Gets the display name of the tenant\'s time zone. | [default to undefined]
**quotaUsage** | [**QuotaUsageDto**](QuotaUsageDto.md) | Gets or sets the quota usage information for the tenant.  Contains details about storage, paid users, guests, rooms, AI rooms, and their respective limits.  Filled only when `portal/get` is called with `statistics` set to true; missing otherwise. | [optional] [default to undefined]
**customQuota** | **number** | Gets the custom quota value for the tenant in bytes.  Returns -1 if the quota is unlimited (when MaxTotalSize is long.MaxValue).  Returns the custom quota if it\'s enabled and less than or equal to the tariff\'s maximum total size.  Otherwise, returns the tariff\'s maximum total size. | [default to undefined]
**owner** | [**TenantOwnerDto**](TenantOwnerDto.md) | Gets or initializes the tenant owner information.  Filled only when `portal/get` is called with `statistics` set to true; missing otherwise.  Also missing if the account of the owner is not found. | [optional] [default to undefined]
**wizardSettings** | [**TenantWizardSettingsDto**](TenantWizardSettingsDto.md) | Gets or initializes the wizard settings for the tenant.  Contains the completion status of the setup wizard and its date.  Filled only when `portal/get` is called with `statistics` set to true; missing otherwise. | [optional] [default to undefined]

## Example

```typescript
import { TenantResponseDto } from '@onlyoffice/docspace-api-sdk';

const instance: TenantResponseDto = {
    created,
    domain,
    mappedDomain,
    hostedRegion,
    industry,
    language,
    name,
    ownerId,
    paymentId,
    partnerId,
    portalName,
    status,
    tenantId,
    timeZoneId,
    timeZoneName,
    quotaUsage,
    customQuota,
    owner,
    wizardSettings,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
