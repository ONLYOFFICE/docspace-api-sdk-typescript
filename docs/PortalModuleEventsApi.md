# ModuleEventsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**sendModuleEvent**](#sendmoduleevent) | **POST** /api/2.0/portal/moduleevents | Send a module event|

# **sendModuleEvent**
> sendModuleEvent()

Sends one event from an integration module to the open DocSpace pages of the request host\'s portal. Set  exactly one addressee, `user` or `room`. With `user`, only that portal user\'s open sessions receive it. With  `room`, everyone in the portal subscribed to `plugin-{module}-{room}` receives it. Browsers receive the  socket event `plugin:{module}:{event}` with `{ message }`. The key, not the body, sets `{module}`. Anyone  can call it without signing in, with the module key in the `X-Module-Key` header. A missing or unknown key  returns 401. The installation administrator issues each key for a list of portals. A key not allowed for  this portal returns 403. The call only queues the event for delivery and stores nothing. A user with no open  session never sees the event. Each repeated call delivers the event again. If the portal\'s payment has  lapsed, the call returns 402. If `user` names no active user of this portal, the call returns 404. The call  returns 400 for a missing body, an invalid event or room name, or not exactly one addressee. A body over  64 KB returns 413.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/send-module-event/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sendModuleEventRequest** | **SendModuleEventRequest**| The event to deliver. | |
| **xModuleKey** | [**string**] | The secret key the installation administrator issued to the module. It is not a user or portal credential:  the module the event belongs to is the one this key is configured for, so the key is the module\'s identity. | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PortalModuleEventsApi,
    Configuration,
    SendModuleEventRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PortalModuleEventsApi(configuration);

let xModuleKey: string; //The secret key the installation administrator issued to the module. It is not a user or portal credential:  the module the event belongs to is the one this key is configured for, so the key is the module\'s identity. (optional) (default to undefined)
let sendModuleEventRequest: SendModuleEventRequest; //The event to deliver. (optional)

const { status, data } = await apiInstance.sendModuleEvent(
    xModuleKey,
    sendModuleEventRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The event was handed to the socket service for delivery |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The body is missing, the event or room name is invalid, or there is not exactly one addressee |  -  |
|**401** | The X-Module-Key header is missing or matches no configured module |  -  |
|**402** | The portal\'s payment has lapsed |  -  |
|**403** | The module key is not allowed for this portal |  -  |
|**404** | No active user of this portal has the given e-mail |  -  |
|**413** | The body is larger than 64 KB |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

