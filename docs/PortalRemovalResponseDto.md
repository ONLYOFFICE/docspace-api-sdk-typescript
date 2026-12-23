# PortalRemovalResponseDto

The result of a request to remove a portal.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tenant** | [**TenantResponseDto**](TenantResponseDto.md) | The portal the request names. | [optional] [default to undefined]
**removed** | **boolean** | True if the portal is removed: its setup wizard was not completed yet. False if the portal still works  and was asked to send its owner a letter with the removal instructions. A failure to send is not reported. | [optional] [default to undefined]

## Example

```typescript
import { PortalRemovalResponseDto } from '@onlyoffice/docspace-api-sdk';

const instance: PortalRemovalResponseDto = {
    tenant,
    removed,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
