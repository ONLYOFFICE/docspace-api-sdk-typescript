# LoginSettingsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getLoginSettings**](#getloginsettings) | **GET** /api/2.0/settings/security/loginsettings | Get login settings|
|[**setDefaultLoginSettings**](#setdefaultloginsettings) | **DELETE** /api/2.0/settings/security/loginsettings | Reset login settings|
|[**updateLoginSettings**](#updateloginsettings) | **PUT** /api/2.0/settings/security/loginsettings | Update login settings|

# **getLoginSettings**
> LoginSettingsWrapper getLoginSettings()

Returns the brute-force protection of the portal sign-in. It has the tolerated failed attempts, the counting  window, and the block time. The window and the block time are in seconds. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. It  supports `If-Modified-Since` with the `Last-Modified` value of an earlier answer. If the settings have not changed  since then, the call returns 304 with an empty body. A portal that nobody configured allows 5 failed attempts in  60 seconds and blocks for 60 seconds. Then `isDefault` is `true`, and it becomes `false` when any of the three  values differs. The answer does not show which accounts or addresses are blocked now. To read past lockouts in the  login history, use `GET api/2.0/security/audit/login/filter`. To change the values, use  `PUT api/2.0/settings/security/loginsettings`. To restore the defaults, use  `DELETE api/2.0/settings/security/loginsettings`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-login-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**LoginSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLoginSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLoginSettingsApi(configuration);

const { status, data } = await apiInstance.getLoginSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The brute-force protection settings of the portal: the tolerated attempts, the counting window and the block in seconds, and whether they match the shipped defaults |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**304** | The brute-force protection settings have not changed since the `Last-Modified` value sent back in `If-Modified-Since`; the body is empty |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setDefaultLoginSettings**
> LoginSettingsWrapper setDefaultLoginSettings()

Resets the brute-force protection of the portal sign-in to the defaults. The defaults are 5 failed attempts, a  window of 60 seconds, and a block of 60 seconds. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call changes data and takes no parameters. It  overwrites the current values without a confirmation. To keep them, first read them with  `GET api/2.0/settings/security/loginsettings`. You can repeat the call. The reset applies to attempts made after  this call. Sign-ins that are already blocked stay blocked until their block ends. Running attempt counters stay as  they are. The sign-in form asks for a captcha one attempt before the block. The call returns the restored settings  with `isDefault` set to `true`. To set your own values, use `PUT api/2.0/settings/security/loginsettings`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-login-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**LoginSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLoginSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLoginSettingsApi(configuration);

const { status, data } = await apiInstance.setDefaultLoginSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The brute-force protection settings restored to the shipped defaults |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateLoginSettings**
> LoginSettingsWrapper updateLoginSettings()

Updates the brute-force protection of the portal sign-in. After `attemptCount` failed attempts within  `checkPeriod` seconds, the portal blocks the sign-in for `blockTime` seconds. The call replaces all three values  together. So to change one value, first read the others with `GET api/2.0/settings/security/loginsettings`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data, and you can repeat it with the same body. The new values apply to attempts made  after this call. Running counters and blocks stay as they are. The portal counts failed attempts per user name  and IP address. So one blocked member does not block the rest of the portal. A blocked pair cannot sign in even  with the correct password, unless it passes the CAPTCHA. The call returns 400 if the body cannot be read, or a  value is missing or out of range. It returns the stored settings and whether they match the defaults.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-login-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginSettingsRequestDto** | **LoginSettingsRequestDto**|  | |


### Return type

**LoginSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLoginSettingsApi,
    Configuration,
    LoginSettingsRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLoginSettingsApi(configuration);

let loginSettingsRequestDto: LoginSettingsRequestDto; // (optional)

const { status, data } = await apiInstance.updateLoginSettings(
    loginSettingsRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The brute-force protection settings as they were stored, with the flag that says whether they match the shipped defaults |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or `attemptCount`, `checkPeriod` or `blockTime` is missing or outside 1-9999 |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

