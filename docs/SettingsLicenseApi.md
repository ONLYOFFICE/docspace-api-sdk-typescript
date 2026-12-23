# LicenseApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**acceptLicense**](#acceptlicense) | **POST** /api/2.0/settings/license/accept | Activate a license|
|[**getIsLicenseRequired**](#getislicenserequired) | **GET** /api/2.0/settings/license/required | Check if a license is required|
|[**refreshLicense**](#refreshlicense) | **GET** /api/2.0/settings/license/refresh | Refresh the license|
|[**uploadLicense**](#uploadlicense) | **POST** /api/2.0/settings/license | Upload a license|

# **acceptLicense**
> StringWrapper acceptLicense()

Activates the license file staged by `POST api/2.0/settings/license` on this Enterprise installation. The call  makes the staged file the active one and applies its quota and tariff to the portal. This replaces any trial in  force. Without a staged file, it applies the active license file again. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it. Read the result from the body, not from the status  code. An empty string means the license is now active. Any other string is a message that explains why the activation failed. The call  returns such a message for a missing or incorrect file, or a license the editing service rejects. It also  returns a message if the license starts later. The call records the acceptance of the license even if the  activation fails. On a SaaS or open-source installation, the call changes nothing. It returns a message that the  pricing plan does not support the option. The call works while the portal is unpaid.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/accept-license/).

### Parameters
This endpoint does not have any parameters.


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLicenseApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLicenseApi(configuration);

const { status, data } = await apiInstance.acceptLicense();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | An empty string when the license is now active, or a localized sentence explaining why it was not activated |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller is not a DocSpace admin |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getIsLicenseRequired**
> BooleanWrapper getIsLicenseRequired()

Returns whether this installation still needs a license file. The setup wizard asks this before it offers a  license upload. Anyone can call it without signing in. The call is read-only, except that its tariff read may  start the 30-day trial. It returns `true` only for an Enterprise installation whose license file is not on disk  yet. The editing service must also run no trial of its own. While that trial runs, the call returns `false`. The  wizard then completes without a file. After that, the portal\'s trial ends by the day the editing service\'s trial  ends. If the portal\'s own trial already ended, the call still returns `true`. It asks the editing service only  about its trial, not the active license. It reuses the editing service\'s answer for up to 15 minutes. While the  service does not answer, the call uses its last answer for up to 3 days. With no answer known yet, a silent  service counts as no trial. It returns `false` on a SaaS or open-source installation, which needs no license. It  also returns `false` if the portal lets anyone in without an account, or hides the pricing section. The same  applies to an installation set up from cloud image metadata. So `false` does not mean the portal has a license.  An uploaded file makes the answer `false` only once it is activated, not on upload. To activate it, use `POST  api/2.0/settings/license/accept`. The call works while the portal is unpaid.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-license-required/).

### Parameters
This endpoint does not have any parameters.


### Return type

**BooleanWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLicenseApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLicenseApi(configuration);

const { status, data } = await apiInstance.getIsLicenseRequired();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | `true` when this Enterprise installation still needs a license file, `false` when one is already active, the editing service\'s trial stands in for it, or the build needs none |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **refreshLicense**
> BooleanWrapper refreshLicense()

Re-reads the license file of this Enterprise installation and applies its quota and tariff to the portal. So a  replaced file or a renewed license takes effect without a restart. If a file was staged by  `POST api/2.0/settings/license`, the call activates it. For the first activation, use  `POST api/2.0/settings/license/accept` instead. Requires a DocSpace admin. Other callers get 403. Despite the  `GET`, the call changes data. You can repeat it, and each call applies the same license again. The call returns  `true` when it applied the license. It returns `false` and changes nothing on a SaaS or open-source installation, which  has no license path. The call returns 402 if the file is missing, cannot be read, or has no customer id or  signature. It also returns 402 if the editing service does not confirm the license or reports another one. If  the license starts later, the call returns 400. The call works while the portal is unpaid.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/refresh-license/).

### Parameters
This endpoint does not have any parameters.


### Return type

**BooleanWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLicenseApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLicenseApi(configuration);

const { status, data } = await apiInstance.refreshLicense();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | `true` when the license file was re-read and the portal quota and tariff rewritten from it, `false` on an installation that has no license path configured |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The license file does not start until a later date |  -  |
|**402** | No license file is on disk, the file cannot be read as a license or carries no customer id or signature, or the editing service does not confirm it |  -  |
|**403** | The caller is not a DocSpace admin |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **uploadLicense**
> StringWrapper uploadLicense()

Uploads a license file for this Enterprise installation as `multipart/form-data` and stages it. The call reads  only the first entry of `Files` and ignores the rest. It checks the file but does not activate it. To activate  it, use `POST api/2.0/settings/license/accept`. Until then, the portal keeps its current license. Requires a  DocSpace admin, or a wizard or admin link token before the setup wizard is complete. Other callers get 403,  including such a token after the wizard is complete. The call changes data. A  new upload replaces the staged file, so you can repeat it. The call returns a localized text that you can show  to the user. For a license past its due date, the text adds the date when support and updates ended. The call  still accepts such a license. The call returns 400 if the request has no file or the license starts later. It  also returns 400 for a file that is empty, cannot be read, or has no customer ID or signature. It returns 415  on a SaaS or open-source installation, which takes no license file. An installation without a license path also  returns 415. The editing service checks the license  only at activation.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-license/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **files** | **Array&lt;File&gt;** | The license file, sent as `multipart/form-data`. Only the first entry is read and the rest are ignored, and a  request carrying none is refused with 400. A file that cannot be read as a license, that carries no customer  id or signature, or that was issued for the other edition fails the call; one whose start date has not  arrived yet is refused, while one already past its due date is still accepted. Staging only stores the file -  `POST api/2.0/settings/license/accept` puts it in force - and a file staged earlier is overwritten. | defaults to undefined|


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsLicenseApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsLicenseApi(configuration);

let files: Array<File>; //The license file, sent as `multipart/form-data`. Only the first entry is read and the rest are ignored, and a  request carrying none is refused with 400. A file that cannot be read as a license, that carries no customer  id or signature, or that was issued for the other edition fails the call; one whose start date has not  arrived yet is refused, while one already past its due date is still accepted. Staging only stores the file -  `POST api/2.0/settings/license/accept` puts it in force - and a file staged earlier is overwritten. (default to undefined)

const { status, data } = await apiInstance.uploadLicense(
    files
);
```

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A localized confirmation that the file was staged, carrying the date support and updates ended when the license is already overdue |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request carried no license file, the file is empty, cannot be read or has no customer ID or signature, or the license does not start until a later date |  -  |
|**403** | The caller is not a DocSpace administrator, or a confirmation link was used after the setup wizard had already been completed |  -  |
|**415** | The installation takes no license file: it is SaaS or open source, or it has no license path configured |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

