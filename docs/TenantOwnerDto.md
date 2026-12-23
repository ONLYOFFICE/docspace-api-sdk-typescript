# TenantOwnerDto

The owner of a portal.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | The ID of the account of the portal owner. | [optional] [default to undefined]
**email** | **string** | The email address of the portal owner. | [optional] [default to undefined]
**displayName** | **string** | The name of the portal owner, as the portal shows it. | [optional] [default to undefined]

## Example

```typescript
import { TenantOwnerDto } from '@onlyoffice/docspace-api-sdk';

const instance: TenantOwnerDto = {
    id,
    email,
    displayName,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
