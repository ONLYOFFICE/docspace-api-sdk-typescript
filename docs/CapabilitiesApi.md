# CapabilitiesApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getPortalCapabilities**](#getportalcapabilities) | **GET** /api/2.0/capabilities | Get portal capabilities|

# **getPortalCapabilities**
> CapabilitiesWrapper getPortalCapabilities()

Returns the portal sign-in methods: LDAP, external identity providers, SAML single sign-on, and the built-in  identity server. A login app calls it before the user signs in. Anyone can call it without signing  in. It also works while the portal is not paid. The call is read-only. Only the `providers` list depends on  the caller. Its order follows the country of the caller\'s IP address. On a server installation, mobile apps  do not get Facebook and Apple ID in it. If the portal cannot read the settings of a method, it reports the  method as off. The call still succeeds. The answer holds no settings of these methods. To read them, use  `GET api/2.0/settings/ssov2` and `GET api/2.0/settings/authservice`. Both need the EditPortalSettings  permission, which the portal owner and DocSpace admins have.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-capabilities/).

### Parameters
This endpoint does not have any parameters.


### Return type

**CapabilitiesWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    CapabilitiesApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new CapabilitiesApi(configuration);

const { status, data } = await apiInstance.getPortalCapabilities();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The sign-in methods the portal offers: LDAP, the external identity providers, single sign-on and the identity server, each with the state it has for this portal |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

