# WebpluginsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addWebPluginFromFile**](#addwebpluginfromfile) | **POST** /api/2.0/settings/webplugins | Add a web plugin|
|[**deleteMemberWebPlugin**](#deletememberwebplugin) | **DELETE** /api/2.0/settings/personalwebplugins/plugins/{userId}/{name} | Delete a member\'s web plugin|
|[**deleteWebPlugin**](#deletewebplugin) | **DELETE** /api/2.0/settings/webplugins/{name} | Delete a web plugin|
|[**getMembersWebPlugins**](#getmemberswebplugins) | **GET** /api/2.0/settings/personalwebplugins/plugins | List members\' web plugins|
|[**getWebPlugin**](#getwebplugin) | **GET** /api/2.0/settings/webplugins/{name} | Get a web plugin by name|
|[**getWebPlugins**](#getwebplugins) | **GET** /api/2.0/settings/webplugins | Get web plugins|
|[**refreshWebPlugin**](#refreshwebplugin) | **PUT** /api/2.0/settings/webplugins/{name}/refresh | Refresh a web plugin|
|[**setMemberWebPlugin**](#setmemberwebplugin) | **PUT** /api/2.0/settings/personalwebplugins/plugins/{userId}/{name} | Switch a member\'s web plugin|
|[**updateWebPlugin**](#updatewebplugin) | **PUT** /api/2.0/settings/webplugins/{name} | Update a web plugin|

# **addWebPluginFromFile**
> WebPluginWrapper addWebPluginFromFile()

Installs a web plugin from an uploaded package and switches it on. Without `personal`, the plugin serves the  portal. With `personal` set to true, it serves the caller alone. Send a `.zip` archive with `config.json` and  `plugin.js` as `multipart/form-data`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. With `personal` set to true, any signed-in user can call it, except  a guest. A guest gets 403. The call also returns 403 while the installation turns off web plugins or their  upload. With `personal`, it also returns 403 while the installation turns off personal plugins. While the portal  limits developer tools to DocSpace admins, a personal upload by any other caller returns 403 too. The personal  plugins installed before keep working, and their owner can only switch them off or delete them. With `system` set to true, a  standalone installation installs an installation-wide plugin. Elsewhere `system` returns 403. An installation-wide  upload returns 400 while a portal plugin of any portal has its `name` or `pluginName`. A package that keeps  the `name` and `pluginName` of an installed installation-wide plugin is accepted. The check skips a portal whose  plugins cannot be read. It also misses a portal plugin uploaded at the same time. With both `system`  and `personal`, the call returns 400. The call changes data and can be repeated. A package with an installed  name replaces its files and keeps its settings. A portal plugin\'s domains go into the portal Content Security  Policy. A personal plugin\'s domains apply to the caller\'s pages only. Domains that would make the header too large  return 403. The call then changes nothing. A concurrent portal policy change can still give 403 after the  install. A personal upload still succeeds when the check fails or a concurrent change overtakes it. The  caller\'s pages then get the portal header. A personal  plugin whose `cspDomains` lists an invalid address or is too long returns 400. A bad package or manifest returns 400. A `pluginName` that another portal or installation-wide  plugin uses also returns 400. For a personal plugin, so does one that another personal plugin of the caller  uses. A personal plugin with the `name` of a portal plugin returns 400 too. A new plugin returns 400 at 100  portal plugins or 10 personal ones by default. A request that carries the session cookie or Basic credentials must come  from a portal page. Otherwise the call returns 403. A script uses a Bearer token or an API key without the  session cookie.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.  A failure after the upload started to store the package returns 500. The plugin may or may not be installed  then, and the call can be repeated.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/add-web-plugin-from-file/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **system** | [**boolean**] | Whether the plugin is installed for every portal of the installation rather than only this one. An  installation-wide plugin hides a portal plugin that carries the same name. | (optional) defaults to undefined|
| **personal** | [**boolean**] | Whether the plugin is installed for the calling user alone rather than for the portal. | (optional) defaults to undefined|


### Return type

**WebPluginWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let system: boolean; //Whether the plugin is installed for every portal of the installation rather than only this one. An  installation-wide plugin hides a portal plugin that carries the same name. (optional) (default to undefined)
let personal: boolean; //Whether the plugin is installed for the calling user alone rather than for the portal. (optional) (default to undefined)

const { status, data } = await apiInstance.addWebPluginFromFile(
    system,
    personal
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The installed web plugin, enabled, with the `url` its script is served from |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The uploaded package is missing, more than one file was sent, the package is of the wrong type, empty or too large, the archive or its manifest is rejected, another portal or installation-wide plugin, or another personal plugin of the caller for a personal upload, uses its `pluginName`, an installation-wide upload takes the `name` or `pluginName` of a portal plugin of any portal, a personal plugin takes the `name` or `pluginName` of a portal or installation-wide plugin or its `cspDomains` lists an invalid address or is too long, `personal` is combined with `system`, or the portal or the caller already holds the maximum number of plugins |  -  |
|**403** | The caller has no portal-settings right, or for a personal plugin is a guest, personal plugins are switched off for the installation, or the portal limits developer tools to administrators and the caller is not a DocSpace admin; the request is not a form, the request carries the session cookie or Basic credentials and does not come from a portal page, web plugins or plugin uploads are switched off for the installation, `system` was requested outside a standalone installation, or the domains the plugin declares would push the Content Security Policy header over its size limit |  -  |
|**409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated |  -  |
|**500** | The upload failed after it started to store the package; the plugin may or may not be installed, and the call can be repeated |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteMemberWebPlugin**
> deleteMemberWebPlugin()

Deletes a personal web plugin of a member together with the files of its package. Take the member from  `createBy` and the name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. It works on the plugins of every member, the  owner included. It also works while the installation forbids deleting the portal\'s own plugins. The call ignores  the case of the name. The call cannot be undone. It also deletes the state and the settings the member stored for the plugin. The call returns 400 if  `userId` is not a valid GUID. It returns 404 if the member has no plugin with this name. A repeated call  returns 404 too.  The call returns 409 while another change of the member\'s personal plugins is still running.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-web-plugin/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] | The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin. | defaults to undefined|
| **name** | [**string**] | The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`. | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let userId: string; //The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin. (default to undefined)
let name: string; //The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`. (default to undefined)

const { status, data } = await apiInstance.deleteMemberWebPlugin(
    userId,
    name
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The personal web plugin of the member and the files of its package are removed |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The member identifier is not a valid GUID |  -  |
|**403** | The caller has no portal-settings right, or the installation turns off web plugins |  -  |
|**404** | The member has no personal web plugin with this manifest name |  -  |
|**409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteWebPlugin**
> deleteWebPlugin()

Deletes a web plugin together with the files of its package. Without `personal`, it deletes a portal plugin.  With `personal` set to true, it deletes one of the caller\'s personal plugins. A portal plugin of the same name  stays installed. Take the name, in any case, from the `name` field of `GET api/2.0/settings/webplugins`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. With `personal` set to true, any signed-in user can call it, except a guest. A guest gets 403. The call  also returns 403 while the installation turns off web plugins. With `personal`, it also returns 403 while the  installation turns off personal plugins. A portal plugin also needs plugin deletion on. A plugin with `system` set to true is installation-wide. Only a standalone installation can  delete it, from every portal. Elsewhere the call returns 403. The call cannot be undone. It deletes the stored  state and settings of the plugin. For a portal plugin, it also removes its domains from the portal Content  Security Policy. Uploading the package again with `POST api/2.0/settings/webplugins` restores the plugin without  its old settings. If no plugin has this name or its files are missing, the call returns 404. A repeated call  also returns 404.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-web-plugin/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`. | defaults to undefined|
| **personal** | [**boolean**] | Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal. | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let name: string; //The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`. (default to undefined)
let personal: boolean; //Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal. (optional) (default to undefined)

const { status, data } = await apiInstance.deleteWebPlugin(
    name,
    personal
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The web plugin and the files of its package are removed |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | Web plugins are switched off; for a portal plugin plugin deletion is switched off, the caller has no portal-settings right, or the plugin is installation-wide outside a standalone installation; for a personal plugin the caller is a guest or personal plugins are switched off for the installation |  -  |
|**404** | No web plugin with this manifest name is installed at the level asked for, or the files of its package are missing from storage |  -  |
|**409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMembersWebPlugins**
> MemberWebPluginArrayWrapper getMembersWebPlugins()

Returns the personal web plugins that the members of the portal installed for themselves. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. The call is read-only. The list includes  plugins hidden by a portal plugin, and the plugins kept while the installation turns off personal plugins. It  also includes the  plugins of deleted members. It is empty when the installation keeps no storage for personal plugins. The plugins  come without the `settings` field. The `enabled` field is the state stored for the member. A plugin hidden by a  portal plugin keeps that state but does not run. The list is ordered by `name`, then by the member\'s ID. The  call pages with `startIndex` and `count`, up to 100 plugins a page. The response gives the number of all the  members\' plugins in `total`. If `count` or `startIndex` is out of its range, the call returns 400. After a portal restore,  the list can miss the restored plugins for up to an hour. An upload of a new personal  plugin is refused once its member holds 10 by default. To switch a plugin off for its member, use  `PUT api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-members-web-plugins/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **count** | [**number**] | How many plugins one page may hold. The maximum is also the default. | (optional) defaults to undefined|
| **startIndex** | [**number**] | How many plugins to skip before the page begins, in the order of the list. Advance it by `count` to read the  next page. | (optional) defaults to undefined|


### Return type

**MemberWebPluginArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let count: number; //How many plugins one page may hold. The maximum is also the default. (optional) (default to undefined)
let startIndex: number; //How many plugins to skip before the page begins, in the order of the list. Advance it by `count` to read the  next page. (optional) (default to undefined)

const { status, data } = await apiInstance.getMembersWebPlugins(
    count,
    startIndex
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | One page of the personal web plugins of all members, each with its member in `createBy`, with the total count reported beside them |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The `count` or `startIndex` is outside its allowed range |  -  |
|**403** | The caller has no portal-settings right, or the installation turns off web plugins |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getWebPlugin**
> WebPluginWrapper getWebPlugin()

Returns one web plugin by its manifest name. Without `personal`, the call searches the portal plugins,  including the installation-wide ones. With `personal` set to true, it searches only the caller\'s personal  plugins. Take the name from the `name` field of `GET api/2.0/settings/webplugins`. The call ignores the case of  the name. Any signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets  403 while the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is  read-only, except that it switches off a plugin whose stored settings cannot be decrypted. The response  includes the `enabled` state and the `settings` stored for the plugin. If no  plugin has this name, the call returns 404. To change the state of the plugin, use  `PUT api/2.0/settings/webplugins/{name}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugin/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`. | defaults to undefined|
| **personal** | [**boolean**] | Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal. | (optional) defaults to undefined|


### Return type

**WebPluginWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let name: string; //The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`. (default to undefined)
let personal: boolean; //Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal. (optional) (default to undefined)

const { status, data } = await apiInstance.getWebPlugin(
    name,
    personal
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The requested web plugin with the state stored for it |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | Web plugins are switched off for the installation, or `personal=true` was sent by a guest or while personal plugins are switched off for the installation |  -  |
|**404** | No web plugin with this manifest name is installed at the level asked for |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getWebPlugins**
> WebPluginArrayWrapper getWebPlugins()

Returns the web plugins available to the caller. The installation-wide plugins come first, then the portal  plugins, then the caller\'s personal plugins. The list leaves out a portal plugin with the name of an  installation-wide plugin. It also leaves out a personal plugin whose `name` or `pluginName` a plugin above uses.  With `personal` set to true, the call returns only the caller\'s personal plugins, the hidden ones included. Any  signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets 403 while  the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is read-only, except that it  switches off a plugin whose stored settings cannot be decrypted. Without `personal`, it refreshes the caller\'s  personal Content Security Policy. It also sets or clears the `asc_personal_csp` cookie that  `GET api/2.0/security/csp` reads. Each entry includes the `enabled` state and the `settings` stored for the  plugin. The `personal` field marks the caller\'s own. With `enabled` set, the call returns only the plugins in  that state. An empty list means that there are no plugins of this kind. The list has no paging. It holds at most 100  portal and installation-wide plugins by default. To get one plugin, use  `GET api/2.0/settings/webplugins/{name}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugins/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **enabled** | [**boolean**] | Which plugins are kept: `true` the ones switched on, `false` the ones switched off. Omitting it lists every  installed plugin whatever its state. | (optional) defaults to undefined|
| **personal** | [**boolean**] | Whether to list the calling user\'s personal plugins alone instead of every plugin available to the caller. | (optional) defaults to undefined|


### Return type

**WebPluginArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let enabled: boolean; //Which plugins are kept: `true` the ones switched on, `false` the ones switched off. Omitting it lists every  installed plugin whatever its state. (optional) (default to undefined)
let personal: boolean; //Whether to list the calling user\'s personal plugins alone instead of every plugin available to the caller. (optional) (default to undefined)

const { status, data } = await apiInstance.getWebPlugins(
    enabled,
    personal
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The web plugins available to the caller, the installation-wide ones first and the personal ones last |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | Web plugins are switched off for the installation, or `personal=true` was sent by a guest or while personal plugins are switched off for the installation |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **refreshWebPlugin**
> WebPluginWrapper refreshWebPlugin()

Reloads a web plugin whose files someone replaced in storage without an upload. For example, a deployment can  put a new version of an installation-wide plugin in storage. Take the name from the `name` field of  `GET api/2.0/settings/webplugins`. The call ignores the case of the name. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the installation turns  off web plugins, the call also returns 403. The call compares the version it serves with the `version` of the  manifest in storage. The server reloads the plugin list if they differ or the plugin appeared or disappeared.  For an installation-wide plugin, it reloads the list of every portal. The call changes data only then, so you  can repeat it. It does not change the stored state, the settings, or the portal Content Security Policy. After a  reload, the members of this portal get their personal policy computed anew. The call does not check personal  plugins. The call returns the plugin as the portal serves it after the check. If no plugin  has this name after the check, the call returns 404. To install a new version, use  `POST api/2.0/settings/webplugins`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/refresh-web-plugin/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | The plugin to check, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`. It is neither  the localized display name nor the JavaScript object name in `pluginName`. | defaults to undefined|


### Return type

**WebPluginWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let name: string; //The plugin to check, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`. It is neither  the localized display name nor the JavaScript object name in `pluginName`. (default to undefined)

const { status, data } = await apiInstance.refreshWebPlugin(
    name
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The web plugin as served after the version check |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller has no portal-settings right, or web plugins are switched off for the installation |  -  |
|**404** | No web plugin with this manifest name is available in the portal after the check |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setMemberWebPlugin**
> MemberWebPluginWrapper setMemberWebPlugin(setMemberWebPluginRequest)

Switches a personal web plugin of a member on or off for that member. Take the member from `createBy` and the  name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403  while the installation turns off web plugins. It works on the plugins of every member, the owner included. The  call changes data, and you can repeat it with the same body. A call that keeps the state changes nothing.  The call ignores the case of the name. It keeps the settings the member saved. The member can switch the  plugin on again. A member who is not a DocSpace admin cannot while the portal limits developer tools to  administrators. Nor can a guest, or anyone while the installation turns off personal plugins. The call returns 400 if `userId` is not a valid GUID or the body  cannot be read. It returns 404 if the member has no plugin with this name. To remove the plugin, use  `DELETE api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.  The call returns 409 while another change of the member\'s personal plugins is still running.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/set-member-web-plugin/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **setMemberWebPluginRequest** | **SetMemberWebPluginRequest**| The state the plugin is to have for the member. | |
| **userId** | [**string**] | The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin. | defaults to undefined|
| **name** | [**string**] | The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`. | defaults to undefined|


### Return type

**MemberWebPluginWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration,
    SetMemberWebPluginRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let userId: string; //The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin. (default to undefined)
let name: string; //The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`. (default to undefined)
let setMemberWebPluginRequest: SetMemberWebPluginRequest; //The state the plugin is to have for the member.

const { status, data } = await apiInstance.setMemberWebPlugin(
    userId,
    name,
    setMemberWebPluginRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The personal web plugin of the member after the change |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The member identifier is not a valid GUID, or the request body cannot be read |  -  |
|**403** | The caller has no portal-settings right, or the installation turns off web plugins |  -  |
|**404** | The member has no personal web plugin with this manifest name |  -  |
|**409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateWebPlugin**
> updateWebPlugin(webPluginRequest)

Switches an installed web plugin on or off and saves its settings string. Without `personal`, it changes a  portal plugin. With `personal` set to true, it changes one of the caller\'s personal plugins. Take the name, in  any case, from the `name` field of `GET api/2.0/settings/webplugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `personal` set to true,  any signed-in user can call it, except a guest. A guest gets 403. The call also returns 403 while the  installation turns off web plugins. With `personal`, it also returns 403 while the installation turns off  personal plugins. While the portal limits developer tools to DocSpace admins, other callers can only switch a  personal plugin off. A call with `enabled` true or with other settings returns 403.  The call changes data. The body replaces the stored state and settings, so you can repeat the  call with the same body. Switching a portal plugin on adds its manifest domains to the portal Content Security Policy. Switching it  off removes them. Switching a plugin on can add domains that make a policy header too large. Then the call  returns 403 and changes nothing. A concurrent portal policy change can still give 403 after the switch. A  personal switch-on still succeeds when the check fails or a concurrent change overtakes it. The caller\'s pages  then get the portal header. A personal plugin keeps its state for the caller alone. The call returns  400 if the body has no `settings` or `settings` is too long. If no plugin has this name, the call returns 404. To install a plugin, use  `POST api/2.0/settings/webplugins`.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-web-plugin/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webPluginRequest** | **WebPluginRequest**| The whole state the plugin is to have afterwards. It replaces what was stored instead of merging into it, so  both the enabled flag and the settings have to be sent every time. | |
| **name** | [**string**] | The plugin to change, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`, so it cannot be read off the interface. | defaults to undefined|
| **personal** | [**boolean**] | Whether the plugin to change is the calling user\'s personal plugin rather than a plugin of the portal. | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebpluginsApi,
    Configuration,
    WebPluginRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebpluginsApi(configuration);

let name: string; //The plugin to change, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`, so it cannot be read off the interface. (default to undefined)
let webPluginRequest: WebPluginRequest; //The whole state the plugin is to have afterwards. It replaces what was stored instead of merging into it, so  both the enabled flag and the settings have to be sent every time.
let personal: boolean; //Whether the plugin to change is the calling user\'s personal plugin rather than a plugin of the portal. (optional) (default to undefined)

const { status, data } = await apiInstance.updateWebPlugin(
    name,
    webPluginRequest,
    personal
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state and the settings of the web plugin are saved |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `settings`, or `settings` is longer than 4096 characters |  -  |
|**403** | The caller has no portal-settings right, or for a personal plugin is a guest, personal plugins are switched off for the installation, or the portal limits developer tools to administrators and a caller who is not a DocSpace admin sends `enabled` true or other settings; web plugins are switched off for the installation, or switching the plugin on would push the Content Security Policy header over its size limit |  -  |
|**404** | No web plugin with this manifest name is installed at the level asked for |  -  |
|**409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

