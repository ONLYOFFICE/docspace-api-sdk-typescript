# APISystemSettingsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**checkApiSystemDomain**](#checkapisystemdomain) | **POST** /apisystem/settings/checkdomain | Check the domain name|
|[**getApiSystemSettings**](#getapisystemsettings) | **GET** /apisystem/settings/get | Get settings|
|[**saveApiSystemSettings**](#saveapisystemsettings) | **POST** /apisystem/settings/save | Save settings|

# **checkApiSystemDomain**
> DomainCheckResponseDto checkApiSystemDomain()

Checks whether a host name points to this server.  The call resolves `hostName` through DNS and compares the addresses with the addresses of the server.  It returns `value` as true if any address matches. If a lookup fails, `value` is false.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The call is read-only. The call returns 400 if the body cannot be read.  It also returns 400 if `hostName` is empty, too long, or not a DNS host name.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/check-api-system-domain/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **domainModel** | **DomainModel**|  | |


### Return type

**DomainCheckResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemSettingsApi,
    Configuration,
    DomainModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemSettingsApi(configuration);

let domainModel: DomainModel; // (optional)

const { status, data } = await apiInstance.checkApiSystemDomain(
    domainModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | True if success |  -  |
|**400** | The request body cannot be read, or `hostName` is empty, longer than 255 characters or not a DNS host name |  -  |
|**401** | The caller is not a DocSpace admin of the portal at the request address, and the request is not signed with the machine key |  -  |
|**403** | The method is available on a server installation only |  -  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getApiSystemSettings**
> PortalSettingResponseDto getApiSystemSettings()

Returns the stored value of one portal setting by its `key`. Name the portal by `portalName` or `tenantId`.  A `tenantId` of -1 means the whole installation. Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call is read-only. If the setting is not stored, the answer has no `settings` field.  The call returns 400 if `portalName` or `key` is too long, or no portal is named or found.  It also returns 400 if `key` is empty.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-api-system-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **portalName** | [**string**] | The portal name. | (optional) defaults to undefined|
| **tenantId** | [**number**] | The tenant ID. | (optional) defaults to undefined|
| **key** | [**string**] | The settings parameter key. | (optional) defaults to undefined|
| **value** | [**string**] | The settings parameter value. | (optional) defaults to undefined|


### Return type

**PortalSettingResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemSettingsApi(configuration);

let portalName: string; //The portal name. (optional) (default to undefined)
let tenantId: number; //The tenant ID. (optional) (default to undefined)
let key: string; //The settings parameter key. (optional) (default to undefined)
let value: string; //The settings parameter value. (optional) (default to undefined)

const { status, data } = await apiInstance.getApiSystemSettings(
    portalName,
    tenantId,
    key,
    value
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Settings |  -  |
|**400** | A query value is longer than 255 characters, neither `portalName` nor `tenantId` is given, no portal matches them, or `key` is empty |  -  |
|**401** | The caller is not a DocSpace admin of the portal at the request address, and the request is not signed with the machine key |  -  |
|**403** | The method is available on a server installation only |  -  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveApiSystemSettings**
> PortalSettingResponseDto saveApiSystemSettings()

Saves the value of one portal setting by its `key` and returns the saved value.  Name the portal by `portalName` or `tenantId`. A `tenantId` of -1 means the whole installation.  Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call replaces the stored value, and you can repeat it with the same body.  The call returns 400 if the body cannot be read, or `portalName` or `key` is too long.  It also returns 400 if no portal is named or found, or `key` or `value` is empty.  It also returns 400 if `key` is `BaseDomain` and `value` is not a DNS host name.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-api-system-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **settingsModel** | **SettingsModel**|  | |


### Return type

**PortalSettingResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemSettingsApi,
    Configuration,
    SettingsModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemSettingsApi(configuration);

let settingsModel: SettingsModel; // (optional)

const { status, data } = await apiInstance.saveApiSystemSettings(
    settingsModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Settings |  -  |
|**400** | The request body cannot be read or a field is longer than 255 characters, neither `portalName` nor `tenantId` is given, no portal matches them, `key` or `value` is empty, or the `value` of `BaseDomain` is not a DNS host name |  -  |
|**401** | The caller is not a DocSpace admin of the portal at the request address, and the request is not signed with the machine key |  -  |
|**403** | The method is available on a server installation only |  -  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

