# WebPluginRequest

The state kept for an installed web plugin: whether it runs, and its own settings blob.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**enabled** | **boolean** | Whether the plugin runs: for the whole portal, or for its owner alone when it is a personal plugin. | [optional] [default to undefined]
**settings** | **string** | The configuration the plugin reads at run time, as a JSON document serialised into a string. Its shape is  defined by the plugin and not by the portal. It replaces whatever was stored rather than merging into it, so  send `{}` when there is nothing to keep. | [default to undefined]

## Example

```typescript
import { WebPluginRequest } from '@onlyoffice/docspace-api-sdk';

const instance: WebPluginRequest = {
    enabled,
    settings,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
