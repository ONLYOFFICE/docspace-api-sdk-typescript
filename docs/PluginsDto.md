# PluginsDto

What the installation allows to be done with web plugins.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**enabled** | **boolean** | Whether web plugins run on this portal at all. While it is `false` the operations under  `api/2.0/settings/webplugins` and `api/2.0/settings/personalwebplugins` are of no use, whatever the other  flags say. It is `false`, and so are  `upload` and `delete`, unless the installation switched them on in its configuration. | [optional] [default to undefined]
**upload** | **boolean** | Whether a plugin may be added through `POST api/2.0/settings/webplugins`: for the portal by an  administrator, or for themselves by a member while `personal` is `true` and, if the portal limits developer  tools to DocSpace admins, only by them. While it is `false` nothing new can be added, and the plugins  installed before stay available. | [optional] [default to undefined]
**_delete** | **boolean** | Whether a portal plugin may be removed again through `DELETE api/2.0/settings/webplugins/{name}`. A member  removes their own personal plugins whatever this flag says. | [optional] [default to undefined]
**personal** | **boolean** | Whether a portal member other than a guest may install plugins for themselves alone through  `POST api/2.0/settings/webplugins?personal=true`. It is `true` unless the installation switched personal  plugins off in its configuration or keeps no storage for them. It is of no use while `enabled` is `false`, and  uploading one still needs `upload`; while the portal limits developer tools to DocSpace admins, only they can.  While it is `false`, the personal plugins installed before are neither  listed for nor loaded by their members, and the calls with `personal=true` are refused. | [optional] [default to undefined]

## Example

```typescript
import { PluginsDto } from '@onlyoffice/docspace-api-sdk';

const instance: PluginsDto = {
    enabled,
    upload,
    _delete,
    personal,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
