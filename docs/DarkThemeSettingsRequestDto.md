# DarkThemeSettingsRequestDto

The theme settings request parameters.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**theme** | [**DarkThemeSettingsType**](DarkThemeSettingsType.md) | The portal theme settings type. | [default to undefined]
**pluginTheme** | **string** | The plugin theme to draw over `theme`, as the web client writes it: the plugin name and the key of one of its  themes joined by a colon. | [optional] [default to undefined]

## Example

```typescript
import { DarkThemeSettingsRequestDto } from '@onlyoffice/docspace-api-sdk';

const instance: DarkThemeSettingsRequestDto = {
    theme,
    pluginTheme,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
