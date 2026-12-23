# LoginHistoryApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createLoginHistoryReport**](#createloginhistoryreport) | **POST** /api/2.0/security/audit/login/report | Start login history report|
|[**getLastLoginEvents**](#getlastloginevents) | **GET** /api/2.0/security/audit/login/last | Get recent login events|
|[**getLoginEventsByFilter**](#getlogineventsbyfilter) | **GET** /api/2.0/security/audit/login/filter | Get filtered login events|
|[**getLoginHistoryReport**](#getloginhistoryreport) | **GET** /api/2.0/security/audit/login/report | Get login history report status|
|[**terminateLoginHistoryReport**](#terminateloginhistoryreport) | **DELETE** /api/2.0/security/audit/login/report | Terminate login history report|

# **createLoginHistoryReport**
> DocumentBuilderTaskWrapper createLoginHistoryReport()

Starts a background job that builds a login history report of the portal, and returns the job state. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. In  a cloud installation, the call returns 402 if the pricing plan has no audit option. It also returns 402 if the  login history and audit trail section is turned off. Without `from` and `to`, the report covers the login  history lifetime of `GET api/2.0/security/audit/settings/lifetime`, up to now.  The call moves an earlier `from` to the start of the lifetime and a future `to` to now. It ignores the other  filters of `GET api/2.0/security/audit/login/filter`. The call queues work. Repeat  `GET api/2.0/security/audit/login/report` until `isCompleted` is true. The portal saves the file in the  caller\'s My documents section. An XLSX report keeps at most 200,000 of the most recent events by default, and  fewer for long events. Its header says how many events it left out. A CSV report has every event of the  period. If a CSV file is too large for the editor, `resultFileUrl` downloads it instead of opening it. Each  caller has one job per report kind. While the job runs, a repeated call returns that job and starts no second  one. After the job ends, a repeated call builds a new file. To cancel the job, use  `DELETE api/2.0/security/audit/login/report`. The call returns 400 if the period ends before it starts or lies  entirely outside the lifetime.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/create-login-history-report/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **format** | **AuditReportFormat** | The format the report file is written in: a spreadsheet workbook, which is the default, or a comma-separated  text file. | (optional) defaults to undefined|
| **from** | [**string**] | The earliest moment a reported event may have been recorded at, read as a UTC instant. | (optional) defaults to undefined|
| **to** | [**string**] | The latest moment a reported event may have been recorded at, read as a UTC instant in the same way as `from`. | (optional) defaults to undefined|


### Return type

**DocumentBuilderTaskWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityLoginHistoryApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityLoginHistoryApi(configuration);

let format: AuditReportFormat; //The format the report file is written in: a spreadsheet workbook, which is the default, or a comma-separated  text file. (optional) (default to undefined)
let from: string; //The earliest moment a reported event may have been recorded at, read as a UTC instant. (optional) (default to undefined)
let to: string; //The latest moment a reported event may have been recorded at, read as a UTC instant in the same way as `from`. (optional) (default to undefined)

const { status, data } = await apiInstance.createLoginHistoryReport(
    format,
    from,
    to
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the queued job that builds the login history report |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | A parameter has the wrong type, or the requested period ends before it starts or lies entirely outside the login history lifetime |  -  |
|**402** | The portal\'s pricing plan has no audit option, or the login history and audit trail section is not enabled |  -  |
|**403** | The caller does not have the portal-settings right of a DocSpace administrator |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getLastLoginEvents**
> LoginEventArrayWrapper getLastLoginEvents()

Returns the 20 most recent login events of the portal, newest first. The list includes successful sign-ins,  sign-outs, and failed attempts. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. In a cloud installation, the call returns 402 if the login  history and audit trail section is turned off. The call is read-only. In `actionText`, the call cuts every  inserted value to 50 characters. An empty list means the portal has recorded no login events. To filter by  user, action, or period, or to page through the history, use `GET api/2.0/security/audit/login/filter`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-last-login-events/).

### Parameters
This endpoint does not have any parameters.


### Return type

**LoginEventArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityLoginHistoryApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityLoginHistoryApi(configuration);

const { status, data } = await apiInstance.getLastLoginEvents();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The twenty most recent login events of the portal, newest first |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The login history and audit trail section is not enabled for this portal |  -  |
|**403** | The caller does not have the portal-settings right of a DocSpace administrator |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getLoginEventsByFilter**
> LoginEventArrayWrapper getLoginEventsByFilter()

Returns the login events of the portal that match the query filters, newest first. You can filter by user,  login action, and period. An omitted filter matches everything. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. Without the audit option of the  pricing plan, the call ignores the filters. It then returns the 20 most recent events. In a cloud installation,  the call returns 402 if the login history and audit trail section is turned off. The call is read-only. It applies the filters first and the  page window of `startIndex` and `count` after them. So a full page means more matching events may exist, and  there is no total count. To get the values of `action`, use `GET api/2.0/security/audit/types`. The call  returns 400 for a parameter of the wrong type, a `count` out of range, or an invalid date.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-login-events-by-filter/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] | The user whose sign-in attempts are kept, given by portal user ID. Leave it at the empty GUID to keep the  events of every user. | (optional) defaults to undefined|
| **action** | **MessageAction** | The sign-in action recorded, spelled as `GET api/2.0/security/audit/types` lists it under `actions` - a  successful login, a failed one, a logout. The default value keeps every action. | (optional) defaults to undefined|
| **from** | [**string**] | The earliest moment an event may have been recorded at, read as a UTC instant. The `date` of the events that  come back is in the portal time zone instead, so the two do not line up on a portal that is not on UTC. | (optional) defaults to undefined|
| **to** | [**string**] | The latest moment an event may have been recorded at, read as a UTC instant in the same way as `from`. | (optional) defaults to undefined|
| **count** | [**number**] | How many events one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them. | (optional) defaults to undefined|
| **startIndex** | [**number**] | How many events to skip before the page begins, counting from the newest. It is applied to the log before  the filters, so a page can hold fewer events than `count` while older matches still exist. | (optional) defaults to undefined|


### Return type

**LoginEventArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityLoginHistoryApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityLoginHistoryApi(configuration);

let userId: string; //The user whose sign-in attempts are kept, given by portal user ID. Leave it at the empty GUID to keep the  events of every user. (optional) (default to undefined)
let action: MessageAction; //The sign-in action recorded, spelled as `GET api/2.0/security/audit/types` lists it under `actions` - a  successful login, a failed one, a logout. The default value keeps every action. (optional) (default to undefined)
let from: string; //The earliest moment an event may have been recorded at, read as a UTC instant. The `date` of the events that  come back is in the portal time zone instead, so the two do not line up on a portal that is not on UTC. (optional) (default to undefined)
let to: string; //The latest moment an event may have been recorded at, read as a UTC instant in the same way as `from`. (optional) (default to undefined)
let count: number; //How many events one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them. (optional) (default to undefined)
let startIndex: number; //How many events to skip before the page begins, counting from the newest. It is applied to the log before  the filters, so a page can hold fewer events than `count` while older matches still exist. (optional) (default to undefined)

const { status, data } = await apiInstance.getLoginEventsByFilter(
    userId,
    action,
    from,
    to,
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
|**200** | Login events matching the filters, newest first, or the twenty most recent events when the portal has no audit option |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | A parameter has the wrong type, the `count` is outside its allowed range, or `from` or `to` is not a date and time ending in `Z` or a UTC offset |  -  |
|**402** | The login history and audit trail section is not enabled for this portal |  -  |
|**403** | The caller does not have the portal-settings right of a DocSpace administrator |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getLoginHistoryReport**
> DocumentBuilderTaskWrapper getLoginHistoryReport()

Returns the state of the caller\'s login history report job. This is the call to poll after  `POST api/2.0/security/audit/login/report`. Repeat it until `isCompleted` is true. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. In a  cloud installation, the call returns 402 if the pricing plan has no audit option. It also returns 402 if the  login history and audit trail section is turned off. The call is read-only and shows only the caller\'s own  job, never the report of another admin. The audit trail report has its own status call,  `GET api/2.0/security/audit/events/report`. An empty answer means the caller has no login history report job.  After a failed build, `error` holds the failure message. After a successful build, `resultFileId`,  `resultFileName`, and `resultFileUrl` describe the file. The portal saves the file in the caller\'s My  documents section. After the next report of this kind starts, the call no longer shows the finished job.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-login-history-report/).

### Parameters
This endpoint does not have any parameters.


### Return type

**DocumentBuilderTaskWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityLoginHistoryApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityLoginHistoryApi(configuration);

const { status, data } = await apiInstance.getLoginHistoryReport();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the caller\'s login history report, or an empty answer when none is known |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The portal\'s pricing plan has no audit option, or the login history and audit trail section is not enabled |  -  |
|**403** | The caller does not have the portal-settings right of a DocSpace administrator |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **terminateLoginHistoryReport**
> terminateLoginHistoryReport()

Cancels the caller\'s login history report job and removes it from the queue. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. In a cloud installation,  the call returns 402 if the pricing plan has no audit option. It also returns 402 if the login history and  audit trail section is turned off. The call queues the cancellation for the service that builds reports. So a  200 response means that the service got the request, not that the job has stopped. To check, repeat  `GET api/2.0/security/audit/login/report` until it returns an empty answer. The call affects only the caller\'s  own login history report. To cancel the audit trail report, use `DELETE api/2.0/security/audit/events/report`.  You can repeat the call, and a call with no running job is not an error. A job cancelled before it saved the  file leaves nothing in My documents. To build the report again, use  `POST api/2.0/security/audit/login/report`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-login-history-report/).

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    SecurityLoginHistoryApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new SecurityLoginHistoryApi(configuration);

const { status, data } = await apiInstance.terminateLoginHistoryReport();
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The cancellation of the caller\'s login history report has been accepted |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**402** | The portal\'s pricing plan has no audit option, or the login history and audit trail section is not enabled |  -  |
|**403** | The caller does not have the portal-settings right of a DocSpace administrator |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

