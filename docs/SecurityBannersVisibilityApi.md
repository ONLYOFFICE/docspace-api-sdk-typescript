# SecurityBannersVisibilityApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**setTenantBannerSettings**](#settenantbannersettings) | **POST** /api/2.0/settings/banner | Set the banners visibility|

# **setTenantBannerSettings**
> TenantBannerSettingsWrapper setTenantBannerSettings()

Sets whether the portal hides its promotional banners from all users. The flag works only on a Standalone  installation, and SaaS portals always show the banners. If the installation has no Enterprise license, the  call returns 402. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call changes data. You can repeat it with the same body. It returns the saved  setting.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-banner-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantBannerSettingsRequestDto** | **TenantBannerSettingsRequestDto**|  | |


### Return type

**TenantBannerSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityBannersVisibilityApi,
    Configuration,
    TenantBannerSettingsRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityBannersVisibilityApi(configuration);

let tenantBannerSettingsRequestDto: TenantBannerSettingsRequestDto; // (optional)

const { status, data } = await apiInstance.setTenantBannerSettings(
    tenantBannerSettingsRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Saved promotional banners visibility setting |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The portal is not an Enterprise installation |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

