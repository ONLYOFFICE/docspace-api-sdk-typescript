# PortalNameValidationResponseDto

The result of a successful check of a portal name.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **string** | The result code. The only value is `portalNameReadyToRegister`: the name is valid and not taken. | [optional] [default to undefined]

## Example

```typescript
import { PortalNameValidationResponseDto } from '@onlyoffice/docspace-api-sdk';

const instance: PortalNameValidationResponseDto = {
    message,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
