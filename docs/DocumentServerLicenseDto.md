# DocumentServerLicenseDto

The license of the Document Server.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**originalLicense** | **string** | The text of the license file. Missing if only the license fields are known. | [optional] [default to undefined]
**branding** | **boolean** | Whether the license allows branding. | [optional] [default to undefined]
**customization** | **boolean** | Whether the license allows customization. | [optional] [default to undefined]
**timeLimited** | **boolean** | The `timelimited` flag of the license. It can be false for a license that has an end date, such as a trial. | [optional] [default to undefined]
**start_date** | **string** | The date when the license starts, in UTC. | [optional] [default to undefined]
**end_date** | **string** | The date when the license ends, in UTC. | [optional] [default to undefined]
**trial** | **boolean** | Whether the license is a trial. | [optional] [default to undefined]
**customer_id** | **string** | The ID of the customer that owns the license. | [optional] [default to undefined]
**resource_key** | **string** | The key that identifies the license. | [optional] [default to undefined]
**users_count** | **number** | The number of users the license allows. 0 if the license does not count users. | [optional] [default to undefined]
**users_expire** | **number** | The number of days after which a user frees the place in the license. | [optional] [default to undefined]
**connections** | **number** | The number of simultaneous connections the license allows. 0 if the license does not count them. | [optional] [default to undefined]
**signature** | **string** | The signature of the license. | [optional] [default to undefined]
**docspace_dev** | **boolean** | The `docspace_dev` flag of the license. False if the license has no such flag, which can be the case for  a Docs Developer license too. | [optional] [default to undefined]
**advanced_api** | **boolean** | Whether the license allows the Automation API. | [optional] [default to undefined]

## Example

```typescript
import { DocumentServerLicenseDto } from '@onlyoffice/docspace-api-sdk';

const instance: DocumentServerLicenseDto = {
    originalLicense,
    branding,
    customization,
    timeLimited,
    start_date,
    end_date,
    trial,
    customer_id,
    resource_key,
    users_count,
    users_expire,
    connections,
    signature,
    docspace_dev,
    advanced_api,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
