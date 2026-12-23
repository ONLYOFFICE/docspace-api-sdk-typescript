# IPRestrictionsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getIpRestrictions**](#getiprestrictions) | **GET** /api/2.0/settings/iprestrictions | Get IP restrictions|
|[**readIpRestrictionsSettings**](#readiprestrictionssettings) | **GET** /api/2.0/settings/iprestrictions/settings | Get IP restriction settings|
|[**saveIpRestrictions**](#saveiprestrictions) | **PUT** /api/2.0/settings/iprestrictions | Save IP restrictions|
|[**updateIpRestrictionsSettings**](#updateiprestrictionssettings) | **PUT** /api/2.0/settings/iprestrictions/settings | Update IP restriction settings|

# **getIpRestrictions**
> IpRestrictionArrayWrapper getIpRestrictions()

Returns the IP restriction list of the current portal, the addresses allowed to reach it. Each entry has its `id`  and the `forAdmin` flag. An entry with `forAdmin` admits only DocSpace admins. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and  honours `If-None-Match`. The list has no defined order. On a portal without restrictions, the list is empty, and  an empty list blocks nobody. The portal owner and the installation\'s own networks are never blocked. If it holds  the `ETag` of an earlier answer, unchanged addresses return 304 with an empty body. The `ETag` covers only the  addresses, so a change of `forAdmin` alone also returns 304. To check whether the restrictions are enforced, use  `GET api/2.0/settings/iprestrictions/settings`. To replace the whole list, use  `PUT api/2.0/settings/iprestrictions`. It takes addresses, not the IDs returned here. You cannot add or delete a  single entry.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ip-restrictions/).

### Parameters
This endpoint does not have any parameters.


### Return type

**IpRestrictionArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsIPRestrictionsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsIPRestrictionsApi(configuration);

const { status, data } = await apiInstance.getIpRestrictions();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The IP addresses allowed to reach the portal, each with its ID and administrators-only flag; an empty list when the portal has no restrictions |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**304** | The addresses have not changed since the `ETag` sent back in `If-None-Match`, which ignores the administrators-only flags; the body is empty |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **readIpRestrictionsSettings**
> IpRestrictionsSettingsWrapper readIpRestrictionsSettings()

Returns whether the IP restrictions of the current portal are enforced, and when the setting last changed.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and honours `If-Modified-Since`. If it holds the `Last-Modified` of an earlier  answer, an unchanged setting returns 304 with an empty body. On a portal nobody has configured, `enable` is  `false`. A `true` flag blocks nothing while the address list is empty. To read the addresses, use  `GET api/2.0/settings/iprestrictions`. The installation configuration can also turn enforcement off for all its  portals. The portal owner and the installation\'s own networks are never blocked. To change the flag, use  `PUT api/2.0/settings/iprestrictions/settings`. It also replaces the address list, so resend the addresses in  force.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/read-ip-restrictions-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**IpRestrictionsSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsIPRestrictionsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsIPRestrictionsApi(configuration);

const { status, data } = await apiInstance.readIpRestrictionsSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The enforcement flag of the IP restrictions and the date the setting was last modified |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**304** | The enforcement flag has not changed since the `Last-Modified` value sent back in `If-Modified-Since`; the body is empty |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveIpRestrictions**
> IpRestrictionsWrapper saveIpRestrictions()

Replaces the whole IP restriction list of the current portal and stores the enforcement flag. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. It deletes every stored entry that the body does not  repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with addresses and  off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true` with an empty  list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks also  return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who leaves  out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an omitted  `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ip-restrictions/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **ipRestrictionsDto** | **IpRestrictionsDto**|  | |


### Return type

**IpRestrictionsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsIPRestrictionsApi,
    Configuration,
    IpRestrictionsDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsIPRestrictionsApi(configuration);

let ipRestrictionsDto: IpRestrictionsDto; // (optional)

const { status, data } = await apiInstance.saveIpRestrictions(
    ipRestrictionsDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The saved addresses and enforcement flag echoed back exactly as sent, without the IDs of the stored entries |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `ipRestrictions`, an entry is not a single IPv4 or IPv6 address, or `enable` is `true` with an empty list |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateIpRestrictionsSettings**
> IpRestrictionsWrapper updateIpRestrictionsSettings()

Stores the enforcement flag of the IP restrictions of the current portal, together with the whole address list. It  works exactly like `PUT api/2.0/settings/iprestrictions`. So to change only the flag, resend the addresses in  force. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call changes data, and you can repeat it with the same body. It deletes every stored entry that the  body does not repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with  addresses and off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true`  with an empty list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks  also return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who  leaves out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an  omitted `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-ip-restrictions-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **ipRestrictionsDto** | **IpRestrictionsDto**|  | |


### Return type

**IpRestrictionsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsIPRestrictionsApi,
    Configuration,
    IpRestrictionsDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsIPRestrictionsApi(configuration);

let ipRestrictionsDto: IpRestrictionsDto; // (optional)

const { status, data } = await apiInstance.updateIpRestrictionsSettings(
    ipRestrictionsDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The stored enforcement flag and addresses echoed back exactly as sent, without the IDs of the stored entries |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `ipRestrictions`, an entry is not a single IPv4 or IPv6 address, or `enable` is `true` with an empty list |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

