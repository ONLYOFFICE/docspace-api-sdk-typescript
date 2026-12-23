# PortalGuestsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getGuestSharingLink**](#getguestsharinglink) | **GET** /api/2.0/people/guests/{userId}/share | Get a guest sharing link|

# **getGuestSharingLink**
> StringWrapper getGuestSharingLink()

Returns a link that lets another admin add a guest of the caller to their own guest list. Any signed-in user can  call it, except a guest. A guest gets 403. If the caller cannot see the account, the call also returns 403. If  the account is not a guest, the call returns 400. If no account has the ID, the call returns 404. The call is  read-only. It returns a short confirmation link. Give it to the room admin or DocSpace admin who should get the  guest. They accept it with `POST api/2.0/people/guests/share/approve`. The link has a token that expires, so  create it right before use.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-guest-sharing-link/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] | The ID of the guest to be handed over, taken from the route. The account has to exist, has to be a guest, and  has to be one the caller can see. | defaults to undefined|


### Return type

**StringWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PortalGuestsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PortalGuestsApi(configuration);

let userId: string; //The ID of the guest to be handed over, taken from the route. The account has to exist, has to be a guest, and  has to be one the caller can see. (default to undefined)

const { status, data } = await apiInstance.getGuestSharingLink(
    userId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The shortened confirmation link, as plain text |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The account is not a guest |  -  |
|**403** | The caller is a guest, or is not allowed to see that account |  -  |
|**404** | No account has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

