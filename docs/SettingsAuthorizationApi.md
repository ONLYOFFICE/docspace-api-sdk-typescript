# SettingsAuthorizationApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getAuthServices**](#getauthservices) | **GET** /api/2.0/settings/authservice | Get the authorization services|
|[**saveAuthKeys**](#saveauthkeys) | **POST** /api/2.0/settings/authservice | Save the authorization keys|
|[**testExternalDatabaseConnection**](#testexternaldatabaseconnection) | **POST** /api/2.0/settings/authservice/externaldb/test | Test external database connection|

# **getAuthServices**
> AuthServiceArrayWrapper getAuthServices()

Returns the third-party providers that the portal can connect, such as Amazon S3, Dropbox, Google, or  Telegram. Each entry includes its keys with their saved values. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. It returns the  whole list without paging, in the display order of the providers. The list skips providers that have no keys  to set. To save keys, use `POST api/2.0/settings/authservice`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-auth-services/).

### Parameters
This endpoint does not have any parameters.


### Return type

**AuthServiceArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsAuthorizationApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsAuthorizationApi(configuration);

const { status, data } = await apiInstance.getAuthServices();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Third-party providers with a manageable key, and their last-saved key values |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveAuthKeys**
> BooleanWrapper saveAuthKeys()

Saves the keys of one third-party provider, or clears them if every value is empty. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. It also  returns 403 for an unknown provider, or one whose keys you cannot set. The call returns 402 if the  installation hides third-party authorization. It also returns 402 for a paid provider that the plan lacks,  except on a Standalone installation. The call changes data. You can repeat it with the same body. It returns  true if any key changed, and false if all keys were the same. Clearing the keys always returns true. If the  provider rejects the keys, the call clears all its keys and returns 400. It also returns 400 if `name` or  `props` is missing. A key with no name, no value, or a too long value also returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-auth-keys/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **saveAuthKeysRequestDto** | **SaveAuthKeysRequestDto**|  | |


### Return type

**BooleanWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsAuthorizationApi,
    Configuration,
    SaveAuthKeysRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsAuthorizationApi(configuration);

let saveAuthKeysRequestDto: SaveAuthKeysRequestDto; // (optional)

const { status, data } = await apiInstance.saveAuthKeys(
    saveAuthKeysRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Whether the provider\'s keys actually changed |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `name` or `props`, a key has no `name` or `value` or a `value` longer than 4000 characters, or the submitted keys failed the provider\'s own validation |  -  |
|**402** | The provider is a paid option not covered by the portal\'s current pricing plan |  -  |
|**403** | The caller has no portal-settings right, or the provider is unknown or its keys cannot be set |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **testExternalDatabaseConnection**
> ConnectionTestResultWrapper testExternalDatabaseConnection()

Tests a connection to an external database with the settings of the body. The call saves nothing. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call is read-only. A failed connection is not an HTTP error. The call returns 200 with `success` false and the  reason in `error`. On SaaS, an SQLite database always fails this way.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/test-external-database-connection/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **externalDatabaseConnectionRequestDto** | **ExternalDatabaseConnectionRequestDto**|  | |


### Return type

**ConnectionTestResultWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsAuthorizationApi,
    Configuration,
    ExternalDatabaseConnectionRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsAuthorizationApi(configuration);

let externalDatabaseConnectionRequestDto: ExternalDatabaseConnectionRequestDto; // (optional)

const { status, data } = await apiInstance.testExternalDatabaseConnection(
    externalDatabaseConnectionRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Connection test result: a success flag and, on failure, an error message |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

