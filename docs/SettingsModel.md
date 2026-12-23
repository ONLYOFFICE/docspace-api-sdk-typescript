# SettingsModel

The request parameters for managing portal settings.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**portalName** | **string** | The portal name. | [optional] [default to undefined]
**tenantId** | **number** | The tenant ID. | [optional] [default to undefined]
**key** | **string** | The settings parameter key. | [optional] [default to undefined]
**value** | **string** | The settings parameter value. | [optional] [default to undefined]

## Example

```typescript
import { SettingsModel } from '@onlyoffice/docspace-api-sdk';

const instance: SettingsModel = {
    portalName,
    tenantId,
    key,
    value,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
