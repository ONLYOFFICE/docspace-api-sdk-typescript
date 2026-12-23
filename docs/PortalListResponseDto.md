# PortalListResponseDto

The active portals that match the request.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tenants** | [**Array&lt;TenantResponseDto&gt;**](TenantResponseDto.md) | The portals, ordered by tenant ID. Empty if no active portal matches. | [optional] [default to undefined]

## Example

```typescript
import { PortalListResponseDto } from '@onlyoffice/docspace-api-sdk';

const instance: PortalListResponseDto = {
    tenants,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
