# PortalApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**changeStatus**](#changestatus) | **PUT** /apisystem/portal/status | Change a portal status|
|[**checkExistingNamePortal**](#checkexistingnameportal) | **POST** /apisystem/portal/validateportalname | Validate the portal name|
|[**createDocumentServerLicenseQuotaReport**](#createdocumentserverlicensequotareport) | **POST** /apisystem/portal/licensequota/report | Generate the Document Server license quota report|
|[**getDocumentServerLicenseQuota**](#getdocumentserverlicensequota) | **GET** /apisystem/portal/licensequota | Get an Document Server license quota|
|[**getPortals**](#getportals) | **GET** /apisystem/portal/get | Get portals|
|[**provision**](#provision) | **POST** /apisystem/portal/provision | Provision a portal with an OAuth provider|
|[**register**](#register) | **POST** /apisystem/portal/register | Register a portal|
|[**registerByEmail**](#registerbyemail) | **POST** /apisystem/portal/registerbyemail | Register a portal by email|
|[**registerByOAuth**](#registerbyoauth) | **POST** /apisystem/portal/registerbyoauth | Register a portal by OAuth|
|[**remove**](#remove) | **DELETE** /apisystem/portal/remove | Remove a portal|
|[**signInToPortal**](#signintoportal) | **POST** /apisystem/portal/signin | Sign in to the portal|

# **changeStatus**
> PortalStatusResponseDto changeStatus()

Changes a portal activation status with a value specified in the request.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/change-status/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantModel** | **TenantModel**|  | |


### Return type

**PortalStatusResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    TenantModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let tenantModel: TenantModel; // (optional)

const { status, data } = await apiInstance.changeStatus(
    tenantModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, neither `portalName` nor `tenantId` is given, or no portal matches them |  -  |
|**403** | The method is available on a server installation only |  -  |
|**401** | Unauthorized |  -  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **checkExistingNamePortal**
> PortalNameValidationResponseDto checkExistingNamePortal()

Checks if the specified name is available to create a portal.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/check-existing-name-portal/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantModel** | **TenantModel**|  | |


### Return type

**PortalNameValidationResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    TenantModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let tenantModel: TenantModel; // (optional)

const { status, data } = await apiInstance.checkExistingNamePortal(
    tenantModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, or `portalName` is empty, already taken, too short or holds characters a portal address may not have, or could not be checked |  -  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createDocumentServerLicenseQuotaReport**
> LicenseQuotaReportResponseDto createDocumentServerLicenseQuotaReport()

Generates the Document Server license quota report.  Raises the `file.created` webhook for the report file it saves into the caller\'s personal section, unless there is no license quota data to report.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/create-document-server-license-quota-report/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **useCache** | [**boolean**] |  | (optional) defaults to true|


### Return type

**LicenseQuotaReportResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let useCache: boolean; // (optional) (default to true)

const { status, data } = await apiInstance.createDocumentServerLicenseQuotaReport(
    useCache
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | URL to the xlsx report file |  -  |
|**403** | The method is available on a server installation only |  -  |
|**401** | Unauthorized |  -  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getDocumentServerLicenseQuota**
> LicenseQuotaResponseDto getDocumentServerLicenseQuota()

Returns an Document Server license quota.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-document-server-license-quota/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **useCache** | [**boolean**] |  | (optional) defaults to true|


### Return type

**LicenseQuotaResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let useCache: boolean; // (optional) (default to true)

const { status, data } = await apiInstance.getDocumentServerLicenseQuota(
    useCache
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**403** | The method is available on a server installation only |  -  |
|**401** | Unauthorized |  -  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPortals**
> PortalListResponseDto getPortals()

Returns a list of all the portals registered for the user with the email address specified in the request.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portals/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **portalName** | [**string**] | The portal name. | (optional) defaults to undefined|
| **tenantId** | [**number**] | The tenant ID. | (optional) defaults to undefined|
| **affiliateId** | [**string**] | The affiliate ID. | (optional) defaults to undefined|
| **partnerId** | [**string**] | The partner ID. | (optional) defaults to undefined|
| **campaign** | [**string**] | The portal campaign. | (optional) defaults to undefined|
| **firstName** | [**string**] | The first name of the portal owner. | (optional) defaults to undefined|
| **email** | [**string**] | The email address of the portal owner. | (optional) defaults to undefined|
| **industry** | [**number**] | The tenant industry. | (optional) defaults to undefined|
| **language** | [**string**] | The portal language. | (optional) defaults to undefined|
| **lastName** | [**string**] | The last name of the portal owner. | (optional) defaults to undefined|
| **module** | [**string**] | The name for the storage module to be configured. | (optional) defaults to undefined|
| **password** | [**string**] | The password of the portal owner. | (optional) defaults to undefined|
| **passwordHash** | [**string**] | The password hash. | (optional) defaults to undefined|
| **phone** | [**string**] | The phone numberr of the portal owner. | (optional) defaults to undefined|
| **recaptchaResponse** | [**string**] | The user\'s response to the CAPTCHA challenge. | (optional) defaults to undefined|
| **recaptchaType** | **RecaptchaType** | The type of CAPTCHA validation used. | (optional) defaults to undefined|
| **region** | [**string**] | The portal region. | (optional) defaults to undefined|
| **awsRegion** | [**string**] | The portal AWS region. | (optional) defaults to undefined|
| **status** | **TenantStatus** | The tenant status. | (optional) defaults to undefined|
| **skipWelcome** | [**boolean**] | Specifies whether to send the welcome email to the user or not. | (optional) defaults to undefined|
| **timeZoneName** | [**string**] | The portal time zone name. | (optional) defaults to undefined|
| **spam** | [**boolean**] | Specifies if the ONLYOFFICE newsletter is allowed or not. | (optional) defaults to undefined|
| **calls** | [**boolean**] | Specifies if the calls are available for the current tenant or not. | (optional) defaults to undefined|
| **appKey** | [**string**] | The application key. | (optional) defaults to undefined|
| **limitedAccessSpace** | [**boolean**] | Specifies whether the access to the space management is limited or not. | (optional) defaults to undefined|
| **thirdPartyProfile** | [**string**] | The serialized third party profile. | (optional) defaults to undefined|
| **provider** | [**string**] | The type of authentication provider (e.g., internal, Google, Azure). | (optional) defaults to undefined|
| **accessToken** | [**string**] | The access token used for authentication with external providers. | (optional) defaults to undefined|
| **codeOAuth** | [**string**] | The authorization code used for obtaining OAuth tokens. | (optional) defaults to undefined|
| **statistics** | [**boolean**] |  | (optional) defaults to undefined|


### Return type

**PortalListResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let portalName: string; //The portal name. (optional) (default to undefined)
let tenantId: number; //The tenant ID. (optional) (default to undefined)
let affiliateId: string; //The affiliate ID. (optional) (default to undefined)
let partnerId: string; //The partner ID. (optional) (default to undefined)
let campaign: string; //The portal campaign. (optional) (default to undefined)
let firstName: string; //The first name of the portal owner. (optional) (default to undefined)
let email: string; //The email address of the portal owner. (optional) (default to undefined)
let industry: number; //The tenant industry. (optional) (default to undefined)
let language: string; //The portal language. (optional) (default to undefined)
let lastName: string; //The last name of the portal owner. (optional) (default to undefined)
let module: string; //The name for the storage module to be configured. (optional) (default to undefined)
let password: string; //The password of the portal owner. (optional) (default to undefined)
let passwordHash: string; //The password hash. (optional) (default to undefined)
let phone: string; //The phone numberr of the portal owner. (optional) (default to undefined)
let recaptchaResponse: string; //The user\'s response to the CAPTCHA challenge. (optional) (default to undefined)
let recaptchaType: RecaptchaType; //The type of CAPTCHA validation used. (optional) (default to undefined)
let region: string; //The portal region. (optional) (default to undefined)
let awsRegion: string; //The portal AWS region. (optional) (default to undefined)
let status: TenantStatus; //The tenant status. (optional) (default to undefined)
let skipWelcome: boolean; //Specifies whether to send the welcome email to the user or not. (optional) (default to undefined)
let timeZoneName: string; //The portal time zone name. (optional) (default to undefined)
let spam: boolean; //Specifies if the ONLYOFFICE newsletter is allowed or not. (optional) (default to undefined)
let calls: boolean; //Specifies if the calls are available for the current tenant or not. (optional) (default to undefined)
let appKey: string; //The application key. (optional) (default to undefined)
let limitedAccessSpace: boolean; //Specifies whether the access to the space management is limited or not. (optional) (default to undefined)
let thirdPartyProfile: string; //The serialized third party profile. (optional) (default to undefined)
let provider: string; //The type of authentication provider (e.g., internal, Google, Azure). (optional) (default to undefined)
let accessToken: string; //The access token used for authentication with external providers. (optional) (default to undefined)
let codeOAuth: string; //The authorization code used for obtaining OAuth tokens. (optional) (default to undefined)
let statistics: boolean; // (optional) (default to undefined)

const { status, data } = await apiInstance.getPortals(
    portalName,
    tenantId,
    affiliateId,
    partnerId,
    campaign,
    firstName,
    email,
    industry,
    language,
    lastName,
    module,
    password,
    passwordHash,
    phone,
    recaptchaResponse,
    recaptchaType,
    region,
    awsRegion,
    status,
    skipWelcome,
    timeZoneName,
    spam,
    calls,
    appKey,
    limitedAccessSpace,
    thirdPartyProfile,
    provider,
    accessToken,
    codeOAuth,
    statistics
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | A query value is longer than its limit or `email` is malformed |  -  |
|**403** | The method is available on a server installation only |  -  |
|**500** | A server failure while reading the portals or their statistics |  -  |
|**401** | Unauthorized |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **provision**
> PortalRegistrationResponseDto provision()

Registers a new portal and immediately configures the specified OAuth provider, so the owner can sign in  without a password. Supports any provider registered in the system.  Provider keys are matched to the consumer\'s managed keys by conventional suffix (clientId, clientSecret,  baseUrl, redirectUrl/redirectUri).

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/provision/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **provisionPortalRequestDto** | **ProvisionPortalRequestDto**|  | |


### Return type

**PortalRegistrationResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    ProvisionPortalRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let provisionPortalRequestDto: ProvisionPortalRequestDto; // (optional)

const { status, data } = await apiInstance.provision(
    provisionPortalRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, `provisionProvider` or its `name`, `clientId` or `clientSecret` is missing, `email` is empty, the provider is not a known sign-in provider, the first or last name is not a valid user name, the portal address is already taken, no free portal address could be generated, too many registrations came from this network address, the reCAPTCHA response is invalid, or `password` does not meet the password policy |  -  |
|**500** | A server failure while saving the portal or in a step after it, such as sending the welcome email; a portal saved before the failure stays registered |  -  |
|**401** | Unauthorized |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **register**
> PortalRegistrationResponseDto register()

Creates a portal with its owner account from the request body. The answer has a sign-in link for the owner in  `reference` and the new portal in `tenant`. The call changes data. Do not repeat it. A repeated call with the  same `portalName` returns 400. The call returns 400 if a field is invalid or too long. A password that breaks  the password policy also returns 400. It also returns 400 for a taken portal name or a wrong reCAPTCHA  response. Too many registrations from one network address also return 400. If the server fails while saving  the portal or after it, the call returns 500. A portal saved before that failure stays registered.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/register/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantModel** | **TenantModel**|  | |


### Return type

**PortalRegistrationResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    TenantModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let tenantModel: TenantModel; // (optional)

const { status, data } = await apiInstance.register(
    tenantModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, `email` is empty, the password does not meet the password policy, the first name is empty or the first and last names do not form a valid user name, the portal address is already taken, no free portal address could be generated, too many registrations came from this network address, or the reCAPTCHA response is invalid |  -  |
|**500** | A server failure while saving the portal or in a step after it, such as sending the welcome email; a portal saved before the failure stays registered |  -  |
|**401** | Unauthorized |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **registerByEmail**
> PortalRegistrationResponseDto registerByEmail()

Registers a new portal by email with the parameters specified in the request.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-email/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantModel** | **TenantModel**|  | |


### Return type

**PortalRegistrationResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    TenantModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let tenantModel: TenantModel; // (optional)

const { status, data } = await apiInstance.registerByEmail(
    tenantModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, `email` is empty and no third-party profile supplied one, `password` does not meet the password policy, the portal address is already taken, no free portal address could be generated, or too many registrations came from this network address |  -  |
|**500** | A server failure while saving the portal or in a step after it, such as sending the welcome email; a portal saved before the failure stays registered |  -  |
|**401** | Unauthorized |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **registerByOAuth**
> PortalRegistrationResponseDto registerByOAuth()

Registers a new portal by OAuth with the parameters specified in the request.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-oauth/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantModel** | **TenantModel**|  | |


### Return type

**PortalRegistrationResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    TenantModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let tenantModel: TenantModel; // (optional)

const { status, data } = await apiInstance.registerByOAuth(
    tenantModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, `provider` is empty, `accessToken` and `codeOAuth` are both empty, the provider returned no profile or no email address, `password` does not meet the password policy, the portal address is already taken, no free portal address could be generated, or too many registrations came from this network address |  -  |
|**500** | A server failure while saving the portal or in a step after it, such as sending the welcome email; a portal saved before the failure stays registered |  -  |
|**401** | Unauthorized |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **remove**
> PortalRemovalResponseDto remove()

Deletes a portal with a name specified in the request.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/remove/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **portalName** | [**string**] | The portal name. | (optional) defaults to undefined|
| **tenantId** | [**number**] | The tenant ID. | (optional) defaults to undefined|
| **affiliateId** | [**string**] | The affiliate ID. | (optional) defaults to undefined|
| **partnerId** | [**string**] | The partner ID. | (optional) defaults to undefined|
| **campaign** | [**string**] | The portal campaign. | (optional) defaults to undefined|
| **firstName** | [**string**] | The first name of the portal owner. | (optional) defaults to undefined|
| **email** | [**string**] | The email address of the portal owner. | (optional) defaults to undefined|
| **industry** | [**number**] | The tenant industry. | (optional) defaults to undefined|
| **language** | [**string**] | The portal language. | (optional) defaults to undefined|
| **lastName** | [**string**] | The last name of the portal owner. | (optional) defaults to undefined|
| **module** | [**string**] | The name for the storage module to be configured. | (optional) defaults to undefined|
| **password** | [**string**] | The password of the portal owner. | (optional) defaults to undefined|
| **passwordHash** | [**string**] | The password hash. | (optional) defaults to undefined|
| **phone** | [**string**] | The phone numberr of the portal owner. | (optional) defaults to undefined|
| **recaptchaResponse** | [**string**] | The user\'s response to the CAPTCHA challenge. | (optional) defaults to undefined|
| **recaptchaType** | **RecaptchaType** | The type of CAPTCHA validation used. | (optional) defaults to undefined|
| **region** | [**string**] | The portal region. | (optional) defaults to undefined|
| **awsRegion** | [**string**] | The portal AWS region. | (optional) defaults to undefined|
| **status** | **TenantStatus** | The tenant status. | (optional) defaults to undefined|
| **skipWelcome** | [**boolean**] | Specifies whether to send the welcome email to the user or not. | (optional) defaults to undefined|
| **timeZoneName** | [**string**] | The portal time zone name. | (optional) defaults to undefined|
| **spam** | [**boolean**] | Specifies if the ONLYOFFICE newsletter is allowed or not. | (optional) defaults to undefined|
| **calls** | [**boolean**] | Specifies if the calls are available for the current tenant or not. | (optional) defaults to undefined|
| **appKey** | [**string**] | The application key. | (optional) defaults to undefined|
| **limitedAccessSpace** | [**boolean**] | Specifies whether the access to the space management is limited or not. | (optional) defaults to undefined|
| **thirdPartyProfile** | [**string**] | The serialized third party profile. | (optional) defaults to undefined|
| **provider** | [**string**] | The type of authentication provider (e.g., internal, Google, Azure). | (optional) defaults to undefined|
| **accessToken** | [**string**] | The access token used for authentication with external providers. | (optional) defaults to undefined|
| **codeOAuth** | [**string**] | The authorization code used for obtaining OAuth tokens. | (optional) defaults to undefined|


### Return type

**PortalRemovalResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let portalName: string; //The portal name. (optional) (default to undefined)
let tenantId: number; //The tenant ID. (optional) (default to undefined)
let affiliateId: string; //The affiliate ID. (optional) (default to undefined)
let partnerId: string; //The partner ID. (optional) (default to undefined)
let campaign: string; //The portal campaign. (optional) (default to undefined)
let firstName: string; //The first name of the portal owner. (optional) (default to undefined)
let email: string; //The email address of the portal owner. (optional) (default to undefined)
let industry: number; //The tenant industry. (optional) (default to undefined)
let language: string; //The portal language. (optional) (default to undefined)
let lastName: string; //The last name of the portal owner. (optional) (default to undefined)
let module: string; //The name for the storage module to be configured. (optional) (default to undefined)
let password: string; //The password of the portal owner. (optional) (default to undefined)
let passwordHash: string; //The password hash. (optional) (default to undefined)
let phone: string; //The phone numberr of the portal owner. (optional) (default to undefined)
let recaptchaResponse: string; //The user\'s response to the CAPTCHA challenge. (optional) (default to undefined)
let recaptchaType: RecaptchaType; //The type of CAPTCHA validation used. (optional) (default to undefined)
let region: string; //The portal region. (optional) (default to undefined)
let awsRegion: string; //The portal AWS region. (optional) (default to undefined)
let status: TenantStatus; //The tenant status. (optional) (default to undefined)
let skipWelcome: boolean; //Specifies whether to send the welcome email to the user or not. (optional) (default to undefined)
let timeZoneName: string; //The portal time zone name. (optional) (default to undefined)
let spam: boolean; //Specifies if the ONLYOFFICE newsletter is allowed or not. (optional) (default to undefined)
let calls: boolean; //Specifies if the calls are available for the current tenant or not. (optional) (default to undefined)
let appKey: string; //The application key. (optional) (default to undefined)
let limitedAccessSpace: boolean; //Specifies whether the access to the space management is limited or not. (optional) (default to undefined)
let thirdPartyProfile: string; //The serialized third party profile. (optional) (default to undefined)
let provider: string; //The type of authentication provider (e.g., internal, Google, Azure). (optional) (default to undefined)
let accessToken: string; //The access token used for authentication with external providers. (optional) (default to undefined)
let codeOAuth: string; //The authorization code used for obtaining OAuth tokens. (optional) (default to undefined)

const { status, data } = await apiInstance.remove(
    portalName,
    tenantId,
    affiliateId,
    partnerId,
    campaign,
    firstName,
    email,
    industry,
    language,
    lastName,
    module,
    password,
    passwordHash,
    phone,
    recaptchaResponse,
    recaptchaType,
    region,
    awsRegion,
    status,
    skipWelcome,
    timeZoneName,
    spam,
    calls,
    appKey,
    limitedAccessSpace,
    thirdPartyProfile,
    provider,
    accessToken,
    codeOAuth
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | A query value is longer than its limit or `email` is malformed, neither `portalName` nor `tenantId` is given, no portal matches them, or the portal is the last one with full space access |  -  |
|**403** | The method is available on a server installation only |  -  |
|**401** | Unauthorized |  -  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **signInToPortal**
> PortalSignInResponseDto signInToPortal()

Returns the portals of the installation where an account has the email address and password hash of the body.  Each item has a sign-in link for that portal. With a third-party profile in the body, the call lists the portals  of that profile instead. Anyone can call it without signing in. The call changes no data and does not sign the  caller in. It counts each call as an attempt of the network address. After too many attempts, the call needs a  reCAPTCHA response. Without  one, the call returns 403. With a wrong one, it returns 401. If no portal has an account with these  credentials, the call returns 401. If `email` or `passwordHash` is empty, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/sign-in-to-portal/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tenantModel** | **TenantModel**|  | |


### Return type

**PortalSignInResponseDto**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    APISystemPortalApi,
    Configuration,
    TenantModel
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new APISystemPortalApi(configuration);

let tenantModel: TenantModel; // (optional)

const { status, data } = await apiInstance.signInToPortal(
    tenantModel
);
```

### HTTP request headers

 - **Content-Type**: application/json, application/xml, text/xml, application/*+xml
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**400** | The request body cannot be read, a field is longer than its limit or `email` is malformed, or no third-party profile was resolved and `email` or `passwordHash` is empty |  -  |
|**401** | No portal has an account with this email address and password hash, or too many attempts came from this network address and the reCAPTCHA response is invalid |  -  |
|**403** | Too many attempts came from this network address and no reCAPTCHA response was sent |  -  |
|**500** | A server failure while looking up the portals |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

