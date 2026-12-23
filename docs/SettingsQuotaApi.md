# SettingsQuotaApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getUserQuotaSettings**](#getuserquotasettings) | **GET** /api/2.0/settings/userquotasettings | Get the user quota settings|
|[**saveAiAgentQuotaSettings**](#saveaiagentquotasettings) | **POST** /api/2.0/settings/aiagentquotasettings | Save the AI Agent quota settings|
|[**saveRoomQuotaSettings**](#saveroomquotasettings) | **POST** /api/2.0/settings/roomquotasettings | Save the room quota settings|
|[**setTenantQuotaSettings**](#settenantquotasettings) | **PUT** /api/2.0/settings/tenantquotasettings | Save the tenant quota settings|

# **getUserQuotaSettings**
> EntityQuotaSettingsWrapper getUserQuotaSettings()

Returns the default storage quota for each user of the portal: whether it is on, and its size in bytes.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `enableQuota` is false, the portal does not apply the default size. It supports  `If-Modified-Since` with the `Last-Modified` value of the last answer. If nothing changed, it returns 304 with  an empty body.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-quota-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**EntityQuotaSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsQuotaApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsQuotaApi(configuration);

const { status, data } = await apiInstance.getUserQuotaSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Current per-user default storage quota settings |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**304** | The per-user quota settings have not changed since the `Last-Modified` value sent back in `If-Modified-Since`; the body is empty |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveAiAgentQuotaSettings**
> EntityQuotaSettingsWrapper saveAiAgentQuotaSettings()

Sets the default storage quota of the AI rooms section. It limits each AI agent, knowledge base and skill set  without a limit of its own. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. If the plan of a SaaS portal lacks the statistics feature, the call  returns 402. The call changes data. You can repeat it with the same body. If `enableQuota` is false, the  portal does not limit these rooms. A zero or negative size saves 0. It returns the saved settings, not the  usage of the rooms. The call returns 400 if `defaultQuota` is not a JSON number. A number that is not a  whole 64-bit number also returns 400. A size over the storage quota of the portal also returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ai-agent-quota-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **quotaSettingsRequestDto** | **QuotaSettingsRequestDto**|  | |


### Return type

**EntityQuotaSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsQuotaApi,
    Configuration,
    QuotaSettingsRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsQuotaApi(configuration);

let quotaSettingsRequestDto: QuotaSettingsRequestDto; // (optional)

const { status, data } = await apiInstance.saveAiAgentQuotaSettings(
    quotaSettingsRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Saved default AI agent storage quota settings |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `defaultQuota`, or `defaultQuota` is not a JSON number, not a whole number of the 64-bit range, or greater than the storage quota of the portal |  -  |
|**402** | The portal\'s pricing plan does not include the statistics feature required for AI agent quotas |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveRoomQuotaSettings**
> EntityQuotaSettingsWrapper saveRoomQuotaSettings()

Sets the default storage quota for rooms of the portal, the starting limit of each new room. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. If the  plan of a SaaS portal lacks the statistics feature, the call returns 402. The call changes data. You can  repeat it with the same body. If `enableQuota` is false, the portal does not apply the size to new rooms. A  zero or negative size saves 0. It returns the saved settings, not the usage of rooms. The call returns 400 if  `defaultQuota` is not a JSON number. A number that is not a whole 64-bit number also returns 400. A size over  the storage quota of the portal also returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-room-quota-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **quotaSettingsRequestDto** | **QuotaSettingsRequestDto**|  | |


### Return type

**EntityQuotaSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsQuotaApi,
    Configuration,
    QuotaSettingsRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsQuotaApi(configuration);

let quotaSettingsRequestDto: QuotaSettingsRequestDto; // (optional)

const { status, data } = await apiInstance.saveRoomQuotaSettings(
    quotaSettingsRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Saved default per-room storage quota settings |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `defaultQuota`, or `defaultQuota` is not a JSON number, not a whole number of the 64-bit range, or greater than the storage quota of the portal |  -  |
|**402** | The portal\'s pricing plan does not include the statistics feature required for room quotas |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setTenantQuotaSettings**
> TenantQuotaSettingsWrapper setTenantQuotaSettings()

Sets or removes the storage quota of a portal on a Standalone installation. A `quota` of 0 or more turns the  limit on with that size in bytes. A negative `quota` removes the limit. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On SaaS, the call returns  402 if the plan lacks the statistics feature, and 415 otherwise. The call changes data. You can repeat it with  the same body. It returns the saved quota settings of that portal, not its usage. If the body has no  `tenantId`, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-quota-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantQuotaSettingsRequestDto** | **TenantQuotaSettingsRequestDto**|  | |


### Return type

**TenantQuotaSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsQuotaApi,
    Configuration,
    TenantQuotaSettingsRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsQuotaApi(configuration);

let tenantQuotaSettingsRequestDto: TenantQuotaSettingsRequestDto; // (optional)

const { status, data } = await apiInstance.setTenantQuotaSettings(
    tenantQuotaSettingsRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Saved tenant storage quota settings |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `tenantId` |  -  |
|**402** | The portal\'s pricing plan does not include the statistics feature required for tenant quotas |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**415** | The caller is not a DocSpace administrator, or the portal is not a Standalone installation |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

