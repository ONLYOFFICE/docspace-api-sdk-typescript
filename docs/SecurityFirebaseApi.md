# FirebaseApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**docRegisterPusnNotificationDevice**](#docregisterpusnnotificationdevice) | **POST** /api/2.0/settings/push/docregisterdevice | Register a push device|
|[**subscribeDocumentsPushNotification**](#subscribedocumentspushnotification) | **PUT** /api/2.0/settings/push/docsubscribe | Set push subscription|

# **docRegisterPusnNotificationDevice**
> FirebaseDeviceWrapper docRegisterPusnNotificationDevice()

Registers a mobile device of the calling user for push notifications of the Documents app. First get the  device\'s Firebase token on the device. The call stores the token with the initial `isSubscribed` state. Any  signed-in user can call it, including a guest. Each registration belongs to the caller and the current portal.  The call changes data, and you can repeat it with the same body. If the token is already registered, the call  returns the stored registration unchanged. It then ignores `isSubscribed`. To turn an existing registration on  or off, use `PUT api/2.0/settings/push/docsubscribe`. In the response, `application` is always `doc`. Only a  subscribed device gets room activity messages, such as an invitation to a room or a new document. The  installation also needs Firebase credentials to send them. If `firebaseDeviceToken` is longer than 255  characters, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/doc-register-pusn-notification-device/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **firebaseRequestDto** | **FirebaseRequestDto**|  | |


### Return type

**FirebaseDeviceWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityFirebaseApi,
    Configuration,
    FirebaseRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityFirebaseApi(configuration);

let firebaseRequestDto: FirebaseRequestDto; // (optional)

const { status, data } = await apiInstance.docRegisterPusnNotificationDevice(
    firebaseRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The stored device registration of the calling user, with the Firebase token, the `doc` application and the subscription state as they are kept |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or `firebaseDeviceToken` is longer than 255 characters |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **subscribeDocumentsPushNotification**
> FirebaseDeviceWrapper subscribeDocumentsPushNotification()

Changes the push subscription of one registered device of the calling user in the Documents app. Send the  device\'s Firebase token with `isSubscribed` true to turn notifications on, or false to turn them off. First  register the device with `POST api/2.0/settings/push/docregisterdevice`. Any signed-in user can call it,  including a guest. The call matches only registrations of the caller on the current portal. It changes only  the subscription state, never the token. The call changes data, and you can repeat it with the same body. It  returns the updated registration. An empty response means that no registration of the caller has this token.  Then nothing changes, so register the device and call again. A device that is turned off keeps its token but  gets no messages. Other devices of the same account do not change. The kinds of notification an account gets  are a separate setting, returned by `GET api/2.0/settings/notification/{type}`. If the request body cannot be  read, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/subscribe-documents-push-notification/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **firebaseRequestDto** | **FirebaseRequestDto**|  | |


### Return type

**FirebaseDeviceWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityFirebaseApi,
    Configuration,
    FirebaseRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityFirebaseApi(configuration);

let firebaseRequestDto: FirebaseRequestDto; // (optional)

const { status, data } = await apiInstance.subscribeDocumentsPushNotification(
    firebaseRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The device registration as it stands after the change, or an empty response when no registration of the calling user carries the token that was sent |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

