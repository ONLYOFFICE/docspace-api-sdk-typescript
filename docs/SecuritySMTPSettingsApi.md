# SMTPSettingsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getSmtpOperationStatus**](#getsmtpoperationstatus) | **GET** /api/2.0/smtpsettings/smtp/test/status | Get SMTP test status|
|[**getSmtpSettings**](#getsmtpsettings) | **GET** /api/2.0/smtpsettings/smtp | Get SMTP settings|
|[**resetSmtpSettings**](#resetsmtpsettings) | **DELETE** /api/2.0/smtpsettings/smtp | Reset SMTP settings|
|[**saveSmtpSettings**](#savesmtpsettings) | **POST** /api/2.0/smtpsettings/smtp | Save SMTP settings|
|[**testSmtpSettings**](#testsmtpsettings) | **GET** /api/2.0/smtpsettings/smtp/test | Test SMTP settings|

# **getSmtpOperationStatus**
> SmtpOperationStatusWrapper getSmtpOperationStatus()

Returns the state of the SMTP test email that `GET api/2.0/smtpsettings/smtp/test` started for the portal.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. This is the call to  poll. Repeat it until `completed` is true. The call changes data only once. The first answer with `completed`  true deletes the finished job. So keep `error` from that answer. If `error` is empty, the mail server accepted the email. An empty answer  means that no test was started, or its result was already returned.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-operation-status/).

### Parameters
This endpoint does not have any parameters.


### Return type

**SmtpOperationStatusWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecuritySMTPSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecuritySMTPSettingsApi(configuration);

const { status, data } = await apiInstance.getSmtpOperationStatus();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the test message of the portal, or an empty answer when no test is on record |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The SMTP settings section is not enabled for this portal |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getSmtpSettings**
> SmtpSettingsWrapper getSmtpSettings()

Returns the SMTP settings that the portal sends its mail through. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned  off for the portal, the call returns 402. The call is read-only. If `isDefaultSettings` is true, the portal has  no settings of its own and uses those of the installation. A standalone installation then returns its values,  and a cloud portal returns empty fields. The password in `credentialsUserPassword` is always empty. So ask the  user for it before you save the settings again. To check that the mail server accepts mail, use  `GET api/2.0/smtpsettings/smtp/test`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**SmtpSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecuritySMTPSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecuritySMTPSettingsApi(configuration);

const { status, data } = await apiInstance.getSmtpSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The SMTP settings stored for the portal, with an empty password and `isDefaultSettings` telling whether the configuration of the installation is in use |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The SMTP settings section is not enabled for this portal |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resetSmtpSettings**
> SmtpSettingsWrapper resetSmtpSettings()

Deletes the SMTP settings of the portal. After this call, the portal uses the mail settings of the  installation. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The  call cannot be undone. To use the deleted settings again, save them with `POST api/2.0/smtpsettings/smtp`.  You can repeat the call. If the portal has no settings of its own, it changes nothing. The call returns the  settings now in use, with `isDefaultSettings` true. A standalone installation returns its values, and a cloud  portal returns empty fields. The password is always empty.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-smtp-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**SmtpSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecuritySMTPSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecuritySMTPSettingsApi(configuration);

const { status, data } = await apiInstance.resetSmtpSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The settings in force after the reset - the configuration of the installation, or an empty settings object in a cloud portal |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The SMTP settings section is not enabled for this portal |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveSmtpSettings**
> SmtpSettingsWrapper saveSmtpSettings()

Saves the SMTP settings of the portal and replaces the saved ones or the settings of the installation.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The call changes  data. You can repeat it with the same body. The portal uses the new settings for its next email. The call does not  connect to `host` or check the settings. To check them, use `GET api/2.0/smtpsettings/smtp/test` after this  call. If `port` is omitted, the portal saves `25`. If `enableAuth` is false, the portal saves `useNtlm` as false.  It returns the saved settings with an empty password. The call returns 400 if `host` or  `senderAddress` is empty, or `senderDisplayName` is missing. It also returns 400 if `enableAuth` is true and  `credentialsUserName` or `credentialsUserPassword` is empty. It also returns 400 if a text field is too long or  `port` is out of range. Nothing is saved after a 400. To return to the settings of the installation, use  `DELETE api/2.0/smtpsettings/smtp`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/save-smtp-settings/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **smtpSettingsDto** | **SmtpSettingsDto**|  | |


### Return type

**SmtpSettingsWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecuritySMTPSettingsApi,
    Configuration,
    SmtpSettingsDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecuritySMTPSettingsApi(configuration);

let smtpSettingsDto: SmtpSettingsDto; // (optional)

const { status, data } = await apiInstance.saveSmtpSettings(
    smtpSettingsDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The SMTP settings now stored for the portal, with an empty password |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, `host` or `senderAddress` is empty, `senderDisplayName` is missing, `enableAuth` is true without `credentialsUserName` or `credentialsUserPassword`, a text field is longer than 255 characters, or `port` is outside 1-65535 |  -  |
|**402** | The SMTP settings section is not enabled for this portal |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **testSmtpSettings**
> SmtpOperationStatusWrapper testSmtpSettings()

Starts a job that sends a test email through the saved SMTP settings of the portal. The portal sends it to the  email address of the caller. First, save the settings with `POST api/2.0/smtpsettings/smtp`. Without them, the  job uses the settings of the installation. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned off for the portal, the  call returns 402. The call queues work and sends an email. While a test runs, a repeated call returns the same  job. After the test ends, each call sends another email. The call returns before the email is sent. Repeat  `GET api/2.0/smtpsettings/smtp/test/status` until `completed` is true. Then an empty `error` means that the  mail server accepted the email. Otherwise, `error` holds the reason. A failed test does not make the request  fail. By default, the limit is 5 calls in 15 minutes per user. More calls return 429.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/test-smtp-settings/).

### Parameters
This endpoint does not have any parameters.


### Return type

**SmtpOperationStatusWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecuritySMTPSettingsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecuritySMTPSettingsApi(configuration);

const { status, data } = await apiInstance.testSmtpSettings();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the queued test message, to be polled until `completed` is true |  * X-RateLimit-Limit - Rate limit: 5 requests per 15 minutes per user/IP. <br>  * X-RateLimit-Remaining - Requests remaining in the current 15-minute window. <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The SMTP settings section is not enabled for this portal |  -  |
|**403** | The caller has no portal-settings right |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After - Seconds to wait before retrying (5 req / 15 min limit per user/IP). <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

