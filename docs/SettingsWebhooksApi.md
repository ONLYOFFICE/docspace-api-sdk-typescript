# WebhooksApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createWebhook**](#createwebhook) | **POST** /api/2.0/settings/webhook | Create a webhook|
|[**enableWebhook**](#enablewebhook) | **PUT** /api/2.0/settings/webhook/enable | Switch a webhook on or off|
|[**getTenantWebhooks**](#gettenantwebhooks) | **GET** /api/2.0/settings/webhook | Get the portal webhooks|
|[**getWebhookTriggers**](#getwebhooktriggers) | **GET** /api/2.0/settings/webhook/triggers | Get the webhook triggers|
|[**getWebhooksLogs**](#getwebhookslogs) | **GET** /api/2.0/settings/webhooks/log | Get the webhook delivery log|
|[**removeWebhook**](#removewebhook) | **DELETE** /api/2.0/settings/webhook/{id} | Remove a webhook|
|[**retryWebhook**](#retrywebhook) | **PUT** /api/2.0/settings/webhook/{id}/retry | Retry a webhook delivery|
|[**retryWebhooks**](#retrywebhooks) | **PUT** /api/2.0/settings/webhook/retry | Retry webhook deliveries|
|[**updateWebhook**](#updatewebhook) | **PUT** /api/2.0/settings/webhook | Update a webhook|

# **createWebhook**
> WebhooksConfigWrapper createWebhook()

Creates a webhook subscription of the portal. The portal then posts a signed JSON payload to `uri` when a  subscribed event happens. Any signed-in user can call it, except a guest. A guest gets 403. If the portal  restricts the developer tools, only DocSpace admins can call it. Other callers then get 403. The call changes  data. A repeated call with the same `name` and `uri` returns 400. The response never contains the secret key.  Before saving, the call sends a HEAD request to `uri` and does not follow redirects. If you leave out `ssl`, it  is `true` for an `https` address and `false` for an `http` one. If `triggers` is 0, the subscription gets every  event that the role of its creator allows. To find the triggers your role allows, use  `GET api/2.0/settings/webhook/triggers`. A subscription delivers only while it is on, and only events that its  creator can see. The call returns 400 if `name` or `uri` is empty, a value is too long, or `uri` is not allowed.  It also returns 400 if `uri` answers the HEAD request with an error code. It also returns 400 if `secretKey`  breaks the password rules or your role does not allow a trigger. For user or group events, `targetId` must name  a user or group that you can see. If it does not, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/create-webhook/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createWebhooksConfigRequestDto** | **CreateWebhooksConfigRequestDto**|  | |


### Return type

**WebhooksConfigWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration,
    CreateWebhooksConfigRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let createWebhooksConfigRequestDto: CreateWebhooksConfigRequestDto; // (optional)

const { status, data } = await apiInstance.createWebhook(
    createWebhooksConfigRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The created webhook subscription, without its secret key |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, `name` or `uri` is missing or empty, `name` or `secretKey` is longer than 50 characters or `targetId` longer than 255, the target URL is unusable or refuses the connection, times out or answers the HEAD request with a non-success code, or the secret key, a trigger flag or the `targetId` of user or group events was rejected: no user or group the creator may see has that ID, or the portal already has a subscription with the same `name` and `uri` |  -  |
|**403** | The caller is a `Guest`, or a non-admin caller while the developer tools are restricted |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **enableWebhook**
> WebhooksConfigWrapper enableWebhook()

Turns a webhook subscription on or off and keeps its other parameters. The call reads only `id` and `enabled`  from the body. The schema still requires `name` and `uri`, but the call ignores their values. To change other  fields, use `PUT api/2.0/settings/webhook`. Any signed-in user can call it, except a guest. A guest gets 403.  The portal owner and DocSpace admins can switch any subscription. Other users can switch only the subscriptions  they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace  admins get 403 too. The call changes data. You can repeat it with the same body. If no subscription has this  `id`, the call returns 404 before the access check. Turning a subscription off checks nothing. Turning it on  checks the stored values again. The call sends a HEAD request to the stored address. It checks the stored secret  against the current password rules. It checks the stored triggers against the current role of the subscription\'s  creator. If any of these checks fails, the call returns 400. So you cannot turn on a subscription whose address  no longer answers. A deleted `targetId` is not checked. Update the subscription first.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/enable-webhook/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateWebhooksConfigRequestDto** | **UpdateWebhooksConfigRequestDto**|  | |


### Return type

**WebhooksConfigWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration,
    UpdateWebhooksConfigRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let updateWebhooksConfigRequestDto: UpdateWebhooksConfigRequestDto; // (optional)

const { status, data } = await apiInstance.enableWebhook(
    updateWebhooksConfigRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The webhook subscription in its new state, without its secret key |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `id`, `name` or `uri` is missing or empty, `name` or `secretKey` is longer than 50 characters or `targetId` longer than 255, although this call reads only `id` and `enabled`, or on switching on the saved target refuses the connection, times out or answers the HEAD request with a non-success code or the saved secret no longer passes the password rules, or a saved trigger is no longer open to the creator\'s role |  -  |
|**403** | The subscription belongs to another member, or the caller may not use webhooks at all |  -  |
|**404** | No webhook subscription with this ID exists in the portal |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTenantWebhooks**
> WebhooksConfigWithStatusArrayWrapper getTenantWebhooks()

Returns the webhook subscriptions of the portal, each with the outcome of its last delivery. Any signed-in  user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools, only DocSpace  admins can call it. Other callers then get 403. To read this setting, use  `GET api/2.0/settings/devtoolsaccess`. The portal owner and DocSpace admins see every subscription. Other  users see only the subscriptions they created. The call is read-only. The response never contains the secret  key. The list has no paging and no fixed order. An empty list means that the caller has no subscriptions. To  create a subscription, use `POST api/2.0/settings/webhook`. To read single deliveries, use  `GET api/2.0/settings/webhooks/log`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-webhooks/).

### Parameters
This endpoint does not have any parameters.


### Return type

**WebhooksConfigWithStatusArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

const { status, data } = await apiInstance.getTenantWebhooks();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The webhook subscriptions visible to the caller, each with the status of its last delivery |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller is a `Guest`, or a non-admin caller while the developer tools are restricted |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getWebhookTriggers**
> WebhookTriggerArrayWrapper getWebhookTriggers()

Returns the events that a webhook subscription can listen to. Any signed-in user can call it, including a guest.  The developer tools restriction does not apply here. The call is read-only. The list is the same for every  portal and has no paging. It shows user, group, file, folder, room, form, agent, skill set, and knowledge base  events, in this order. To build `triggers`, add the `id` values of the wanted events. The entry `*` has the  value 0 and means every event that the role of the creator allows. Use it alone. The `available` field shows  whether your role can subscribe to the event. The list also includes the events that your role cannot use. The  portal refuses such an event when you create or change a subscription.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhook-triggers/).

### Parameters
This endpoint does not have any parameters.


### Return type

**WebhookTriggerArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

const { status, data } = await apiInstance.getWebhookTriggers();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The triggers a webhook may subscribe to, each marked available for the caller\'s role or not |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getWebhooksLogs**
> WebhooksLogArrayWrapper getWebhooksLogs()

Returns the delivery log of the portal webhooks, newest first. Each record is one delivery of an event.  Automatic retries update the same record. A manual retry adds a new record with the same `eventId`. Any  signed-in user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools,  only DocSpace admins can call it. Other callers then get 403. Users who are not DocSpace admins see only the  deliveries of their own subscriptions. For them, the call replaces `userId` with their own ID. The call is  read-only. The call pages with `startIndex` and `count`, up to 100 records a page. The response gives the  number of matching records in `total`. All filters combine with AND. A `groupStatus` or `trigger` of 0 means  no filter. To get every record of one event, filter by its `eventId`. With the `id` of a manual retry record  as `eventId`, the call returns only that record. If `count` is out of its range, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhooks-logs/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deliveryFrom** | [**string**] | The earliest delivery moment a record may carry. Records of attempts still on their way have no delivery  moment yet and fall outside any bound set here. | (optional) defaults to undefined|
| **deliveryTo** | [**string**] | The latest delivery moment a record may carry. All the filters combine with AND, so it narrows whatever the  other ones already kept. | (optional) defaults to undefined|
| **hookUri** | [**string**] | The subscription target address, matched in full rather than as a prefix. Filtering by `configId` is the  reliable way to pick one subscription, since several may share an address. | (optional) defaults to undefined|
| **configId** | [**number**] | The subscription whose deliveries are kept, by the `id` that `GET api/2.0/settings/webhook` reports. | (optional) defaults to undefined|
| **eventId** | [**number**] | One event, by the `eventId` of its delivery records, which is also the `event.id` the receiver got. | (optional) defaults to undefined|
| **groupStatus** | **WebhookGroupStatus** | The classes of answered status to keep, as a bitmask; 0 keeps every record whatever the target answered. | (optional) defaults to undefined|
| **userId** | [**string**] | The member whose subscriptions the records belong to, by portal user ID - who created the subscription, not  who caused the event. For a caller who is not a DocSpace administrator it is overwritten with the caller own  ID, so such a caller never sees another member deliveries whatever is sent here. | (optional) defaults to undefined|
| **trigger** | **WebhookTrigger** | The single event kind to keep; 0 keeps every kind. It names one trigger rather than a mask of several, unlike  the `triggers` a subscription is created with. | (optional) defaults to undefined|
| **count** | [**number**] | How many records one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them; the number of records matching the filter comes back as `total` beside the page. | (optional) defaults to undefined|
| **startIndex** | [**number**] | How many matching records to skip before the page begins, counting from the newest. Advance it by `count` to  walk back through the log. | (optional) defaults to undefined|


### Return type

**WebhooksLogArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let deliveryFrom: string; //The earliest delivery moment a record may carry. Records of attempts still on their way have no delivery  moment yet and fall outside any bound set here. (optional) (default to undefined)
let deliveryTo: string; //The latest delivery moment a record may carry. All the filters combine with AND, so it narrows whatever the  other ones already kept. (optional) (default to undefined)
let hookUri: string; //The subscription target address, matched in full rather than as a prefix. Filtering by `configId` is the  reliable way to pick one subscription, since several may share an address. (optional) (default to undefined)
let configId: number; //The subscription whose deliveries are kept, by the `id` that `GET api/2.0/settings/webhook` reports. (optional) (default to undefined)
let eventId: number; //One event, by the `eventId` of its delivery records, which is also the `event.id` the receiver got. (optional) (default to undefined)
let groupStatus: WebhookGroupStatus; //The classes of answered status to keep, as a bitmask; 0 keeps every record whatever the target answered. (optional) (default to undefined)
let userId: string; //The member whose subscriptions the records belong to, by portal user ID - who created the subscription, not  who caused the event. For a caller who is not a DocSpace administrator it is overwritten with the caller own  ID, so such a caller never sees another member deliveries whatever is sent here. (optional) (default to undefined)
let trigger: WebhookTrigger; //The single event kind to keep; 0 keeps every kind. It names one trigger rather than a mask of several, unlike  the `triggers` a subscription is created with. (optional) (default to undefined)
let count: number; //How many records one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them; the number of records matching the filter comes back as `total` beside the page. (optional) (default to undefined)
let startIndex: number; //How many matching records to skip before the page begins, counting from the newest. Advance it by `count` to  walk back through the log. (optional) (default to undefined)

const { status, data } = await apiInstance.getWebhooksLogs(
    deliveryFrom,
    deliveryTo,
    hookUri,
    configId,
    eventId,
    groupStatus,
    userId,
    trigger,
    count,
    startIndex
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The matching delivery records, newest first, with the total count reported beside them |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The `count` is outside its allowed range |  -  |
|**403** | The caller is a `Guest`, or a non-admin caller while the developer tools are restricted |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **removeWebhook**
> WebhooksConfigWrapper removeWebhook()

Deletes a webhook subscription of the portal by its `id`. The portal then stops queueing its events. Any  signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can delete  any subscription. Other users can delete only the subscriptions they created and get 403 for others. If the  portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call cannot be  undone. A repeated call returns 404. The response returns the subscription as it was before the deletion,  without the secret key. To restore a subscription, create it again with `POST api/2.0/settings/webhook`. It  then gets a new `id`, and you must send the secret key again. To pause deliveries and keep the settings, use  `PUT api/2.0/settings/webhook/enable`. If no subscription has this `id`, the call returns 404.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-webhook/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found. | defaults to undefined|


### Return type

**WebhooksConfigWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let id: number; //The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found. (default to undefined)

const { status, data } = await apiInstance.removeWebhook(
    id
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The removed webhook subscription, as it was just before the removal |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The subscription belongs to another member, or the caller may not use webhooks at all |  -  |
|**404** | No webhook subscription with this ID exists in the portal |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **retryWebhook**
> WebhooksLogWrapper retryWebhook()

Sends one past webhook delivery again. The path `id` is a delivery record from  `GET api/2.0/settings/webhooks/log`, not a subscription. Any signed-in user can call it, except a guest. A  guest gets 403. The portal owner and DocSpace admins can retry any delivery. Other users can retry only  deliveries of their own subscriptions and get 403 for others. If the portal restricts the developer tools,  users who are not DocSpace admins get 403 too. The call queues work. It returns a new delivery record with its  own `id`, the old `eventId`, and the caller in `retriedBy`. The old record keeps its outcome. Each call queues  a new delivery and stops the deliveries queued earlier for the event. The receiver gets the same event ID in a  body that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with  `eventId` set to the returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means  success, and an empty one means that the portal gave up. On the default schedule, the portal tries six more  times over about 18 hours. The call is rate limited. More calls return 429. If `id` is 0, the call  returns 400. If no delivery record has this `id`, the call returns 404. It returns 409 and queues nothing for  an event being sent now, a disabled subscription, or an outdated record.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhook/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found. | defaults to undefined|


### Return type

**WebhooksLogWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let id: number; //The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found. (default to undefined)

const { status, data } = await apiInstance.retryWebhook(
    id
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The new delivery record queued for the event, with its own identifier and the retried record\'s event identifier |  * X-RateLimit-Limit - Rate limit: 5 requests per 15 minutes per user/IP. <br>  * X-RateLimit-Remaining - Requests remaining in the current 15-minute window. <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The delivery record identifier is 0 |  -  |
|**403** | The delivery belongs to another member\'s subscription, or the caller may not use webhooks |  -  |
|**404** | No delivery record with this ID exists in the portal |  -  |
|**409** | Nothing was queued: a delivery of the same event is being sent at this moment, the subscription is disabled, or the record predates the current delivery format |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After - Seconds to wait before retrying (5 req / 15 min limit per user/IP). <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **retryWebhooks**
> WebhooksLogArrayWrapper retryWebhooks()

Sends several past webhook deliveries again. The body lists delivery records from  `GET api/2.0/settings/webhooks/log` in `ids`. Any signed-in user can call it, except a guest. A guest  gets 403. If the portal restricts the developer tools, only DocSpace admins can call it. Other callers then  get 403. The call queues work. For each record, it queues a new delivery of the same event and returns the new  record. Each new record has its own `id`, the old `eventId`, and the caller in `retriedBy`. Each call also  stops the deliveries queued earlier for these events. The call retries each event once and skips other records  of the same event. It also skips unknown records and records that it cannot queue now. Users who are not  DocSpace admins can retry only records of their own subscriptions. The call skips other records for them. So  compare the response with `ids`. An empty `ids` queues nothing. Each receiver gets the same event ID in a body  that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with `eventId` set  to each returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means success, and an  empty one means that the portal gave up. The call is rate limited. More calls return 429. If `ids` has more  than 100 records, the call returns 400. To learn why the call skipped a record, use  `PUT api/2.0/settings/webhook/{id}/retry`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhooks/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webhookRetryRequestDto** | **WebhookRetryRequestDto**|  | |


### Return type

**WebhooksLogArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration,
    WebhookRetryRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let webhookRetryRequestDto: WebhookRetryRequestDto; // (optional)

const { status, data } = await apiInstance.retryWebhooks(
    webhookRetryRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The new delivery records, one for every event that could be retried, each with its own identifier |  * X-RateLimit-Limit - Rate limit: 5 requests per 15 minutes per user/IP. <br>  * X-RateLimit-Remaining - Requests remaining in the current 15-minute window. <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or `ids` holds more than 100 identifiers |  -  |
|**403** | The caller is a `Guest`, or a non-admin caller while the developer tools are restricted |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After - Seconds to wait before retrying (5 req / 15 min limit per user/IP). <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateWebhook**
> WebhooksConfigWrapper updateWebhook()

Changes all parameters of a webhook subscription that the body names by `id`. The call overwrites every stored  field with the body. So a left-out `enabled`, `triggers`, or `targetId` becomes `false`, 0, or empty. First  read the current values with `GET api/2.0/settings/webhook`. Then send back the values that must stay. Two  fields are exceptions. An empty `secretKey` keeps the stored secret. A left-out `ssl` keeps the stored  setting. So pass `ssl` when you move the target between `http` and `https`. Any signed-in user can call it,  except a guest. A guest gets 403. The portal owner and DocSpace admins can change any subscription. Other  users can change only the subscriptions they created and get 403 for others. If the portal restricts the  developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with  the same body. A missing `name` or `uri` returns 400 before any other check. If no subscription has this `id`,  the call returns 404 before the access check. Then the call checks the body as `POST api/2.0/settings/webhook`  does. It checks the triggers against the role of the subscription\'s creator, not of the caller. If a check  fails, the call returns 400. To turn a subscription on or off only, use `PUT api/2.0/settings/webhook/enable`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-webhook/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateWebhooksConfigRequestDto** | **UpdateWebhooksConfigRequestDto**|  | |


### Return type

**WebhooksConfigWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SettingsWebhooksApi,
    Configuration,
    UpdateWebhooksConfigRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SettingsWebhooksApi(configuration);

let updateWebhooksConfigRequestDto: UpdateWebhooksConfigRequestDto; // (optional)

const { status, data } = await apiInstance.updateWebhook(
    updateWebhooksConfigRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The updated webhook subscription, without its secret key |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `id`, `name` or `uri` is missing or empty, `name` or `secretKey` is longer than 50 characters or `targetId` longer than 255, the target URL is unusable or refuses the connection, times out or answers the HEAD request with a non-success code, or the secret key, a trigger flag or the `targetId` of user or group events was rejected: no user or group the subscription\'s creator may see has that ID |  -  |
|**403** | The subscription belongs to another member, or the caller may not use webhooks at all |  -  |
|**404** | No webhook subscription with this ID exists in the portal |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

