# ThirdPartyApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getThirdPartyCode**](#getthirdpartycode) | **GET** /api/2.0/thirdparty/{provider} | Get provider consent URL|

# **getThirdPartyCode**
> StringWrapper getThirdPartyCode()

Returns the OAuth 2.0 consent URL of an external provider as a string. The user opens it in a browser to give  the portal access to their account. First, save the client ID, secret, and redirect URI of the provider with  `POST api/2.0/settings/authservice`. Without them, the URL has no `client_id`, and the provider refuses it.  Any signed-in user can call it. The call is read-only. The URL also asks for the scopes the portal needs, such  as Drive with offline access for Google. Its `state` points to the `thirdparty/{provider}/code` page of the  portal. There, the provider returns the code, or an error if the user declines. Only Google, Dropbox,  DocuSign, Box, OneDrive, WordPress, and GitHub produce a URL. The installation must register each of them. For any  other provider, the call returns 200 with no URL. If the provider is not a valid value, the call returns 400.  With `desktop=true` in the query, the call copies the query string into `state` for the callback. This call  does not exchange the code. To connect a storage account, pass the code as `token` to `POST api/2.0/files/thirdparty`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-code/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **provider** | **LoginProvider** | The provider whose consent screen is wanted. Only Google, Dropbox, Docusign, Box, OneDrive, Wordpress and  Github produce a URL; any other provider is answered with 200 and no URL rather than an error. The provider  credentials have to be saved with `POST api/2.0/settings/authservice` first, or the URL comes back without a  client identifier and the provider refuses it. | defaults to undefined|


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    ThirdPartyApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new ThirdPartyApi(configuration);

let provider: LoginProvider; //The provider whose consent screen is wanted. Only Google, Dropbox, Docusign, Box, OneDrive, Wordpress and  Github produce a URL; any other provider is answered with 200 and no URL rather than an error. The provider  credentials have to be saved with `POST api/2.0/settings/authservice` first, or the URL comes back without a  client identifier and the provider refuses it. (default to undefined)

const { status, data } = await apiInstance.getThirdPartyCode(
    provider
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The consent URL of the provider, ready to be opened in a browser; empty when the requested provider is not one of the seven this operation supports or the installation does not register it |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The `provider` in the path is not one of the login provider names or numbers |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

