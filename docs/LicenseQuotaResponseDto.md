# LicenseQuotaResponseDto

The use of the Document Server license.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**userQuota** | **{ [key: string]: string; }** | The users that take a place in the license: the user ID and the date when the place becomes free, in UTC.  Empty if there are none or the Document Server gave no data. | [optional] [default to undefined]
**license** | [**DocumentServerLicenseDto**](DocumentServerLicenseDto.md) | The Document Server license. Missing if the Document Server gave no license data. | [optional] [default to undefined]
**totalUsers** | **number** | The number of entries in `userQuota`. | [optional] [default to undefined]
**portalUsers** | **number** | The number of `userQuota` entries whose ID is a GUID, as the IDs of portal accounts are. | [optional] [default to undefined]
**externalUsers** | **number** | The number of `userQuota` entries with any other ID, such as anonymous users of an external link. | [optional] [default to undefined]
**licenseTypeByUsers** | **boolean** | True if the license sets a number of users and no number of connections. False in every other case,  also when there is no license data. | [optional] [default to undefined]

## Example

```typescript
import { LicenseQuotaResponseDto } from '@onlyoffice/docspace-api-sdk';

const instance: LicenseQuotaResponseDto = {
    userQuota,
    license,
    totalUsers,
    portalUsers,
    externalUsers,
    licenseTypeByUsers,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
