# DarkThemeSettingsDto

The interface theme the calling account has chosen.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**theme** | [**DarkThemeSettingsType**](DarkThemeSettingsType.md) | The theme type. | [optional] [default to undefined]
**pluginTheme** | **string** | The plugin theme drawn over `theme`, as the web client writes it: the plugin name and the key of one of its  themes joined by a colon. Null when the account uses `theme` alone. | [optional] [default to undefined]
**lastModified** | **string** | The last modified date. | [optional] [default to undefined]

## Example

```typescript
import { DarkThemeSettingsDto } from '@onlyoffice/docspace-api-sdk';

const instance: DarkThemeSettingsDto = {
    theme,
    pluginTheme,
    lastModified,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
