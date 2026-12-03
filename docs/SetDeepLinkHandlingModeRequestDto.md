# SetDeepLinkHandlingModeRequestDto

How the caller wants to open documents in a mobile browser.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**handlingMode** | [**DeepLinkHandlingMode**](DeepLinkHandlingMode.md) | Whether a document asks each time, stays in the browser, or opens in the mobile app. | [optional] [default to undefined]

## Example

```typescript
import { SetDeepLinkHandlingModeRequestDto } from '@onlyoffice/docspace-api-sdk';

const instance: SetDeepLinkHandlingModeRequestDto = {
    handlingMode,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
