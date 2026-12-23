# OAuth2Api

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**generateJwtToken**](#generatejwttoken) | **GET** /api/2.0/security/oauth2/token | Generate JWT token|

# **generateJwtToken**
> StringWrapper generateJwtToken()

Issues a JWT that identifies the caller to the identity service. That service stores the OAuth2 apps of the  installation. Any signed-in user can call it, including a guest. The token always describes the caller, never  another user. The installation signs it with its own key, and it expires after five minutes. The token  carries the user ID, name, and email, and the portal ID and address. It also says if the caller is a DocSpace  admin or a guest. Last, it says if the developer tools setting opens OAuth2 apps to all users. Send the token  to the identity service in the `x-signature` header. This API does not accept it instead of the token of  `POST api/2.0/authentication`. The call is read-only and returns the token as a plain string. Request a new  token before each exchange instead of storing it.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-jwt-token/).

### Parameters
This endpoint does not have any parameters.


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityOAuth2Api,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityOAuth2Api(configuration);

const { status, data } = await apiInstance.generateJwtToken();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The signed JWT identifying the caller, valid for five minutes |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

