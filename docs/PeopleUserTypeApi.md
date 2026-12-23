# UserTypeApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getUserTypeUpdateProgress**](#getusertypeupdateprogress) | **GET** /api/2.0/people/type/progress/{userId} | Get the user type change progress|
|[**startUserTypeUpdate**](#startusertypeupdate) | **POST** /api/2.0/people/type | Start updating user type|
|[**terminateUserTypeUpdate**](#terminateusertypeupdate) | **PUT** /api/2.0/people/type/terminate | Terminate updating user type|
|[**updateUserType**](#updateusertype) | **PUT** /api/2.0/people/type/{type} | Change a user type|

# **getUserTypeUpdateProgress**
> TaskProgressResponseWrapper getUserTypeUpdateProgress()

Returns the state of the type change job of an account. Start the job with `POST api/2.0/people/type`. Requires  a DocSpace admin. Other callers get 403. A room admin also gets 403, even for its own job. Only the portal owner  can read the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403 for it. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. If no job exists for the account,  the call returns 200 with an empty body. A failed job has its message in `error`. To cancel a running job, use  `PUT api/2.0/people/type/terminate`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-type-update-progress/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] | The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started. | defaults to undefined|


### Return type

**TaskProgressResponseWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserTypeApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserTypeApi(configuration);

let userId: string; //The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started. (default to undefined)

const { status, data } = await apiInstance.getUserTypeUpdateProgress(
    userId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the queued user type change, or an empty body when nothing is queued for the user |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller is not a DocSpace admin, or the account is a DocSpace admin and the caller is not the portal owner |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **startUserTypeUpdate**
> TaskProgressResponseWrapper startUserTypeUpdate()

Starts a job that changes an account to `Guest` or `User`. The same job moves the rooms and shared files of the  account to another admin. Changing an account to `Guest` also removes it from every AI project. The job deletes  its chat threads there, with their files. For other types, use `PUT api/2.0/people/type/{type}`. Any other type  returns 400. Requires a room admin or a DocSpace admin. Other callers get 403. A room admin also gets 403 for a  guest they are not related to, such as one another member invited. The `Guest` type also returns 403 if the  portal does not allow inviting guests. Only the portal owner can change a DocSpace admin. Otherwise the call  returns 400. The call also returns 400 for a system or disabled account, or for the account of the caller. The  recipient is `reassignUserId`, or the caller if it is empty. It must be an active room admin or DocSpace admin,  other than the account. Otherwise the call returns 400. A new guest leaves every private room. The recipient  gets its own private rooms. Its file keys and key pair are deleted, and a later type change restores none of  it. If the recipient lacks an encryption key or a key of an encrypted file there, the call returns 403. The  call queues work. While the job runs, a repeated call returns its state and starts nothing. After the job ends,  a repeat starts a new job, which emails the caller again. Poll `GET api/2.0/people/type/progress/{userId}`  until `isCompleted` is true. To cancel the job, use `PUT api/2.0/people/type/terminate`. A failure inside the  job shows in `error` of the progress, not as a status code. Terminating the job after it took a user out of  private rooms brings back no room, key, or key pair.  Raises the `user.updated` webhook once the queued type change succeeds, not when it is cancelled or fails. Raises the `room.updated` webhook for every room of the account, once the job moves it to the recipient. Raises the `agent.updated` webhook instead for an AI agent the account owns. Raises the `skillSet.updated` webhook instead for a skill set the account owns. Raises the `knowledgeBase.updated` webhook instead for a knowledge base the account owns.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/start-user-type-update/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startUpdateUserTypeDto** | **StartUpdateUserTypeDto**|  | |


### Return type

**TaskProgressResponseWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserTypeApi,
    Configuration,
    StartUpdateUserTypeDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserTypeApi(configuration);

let startUpdateUserTypeDto: StartUpdateUserTypeDto; // (optional)

const { status, data } = await apiInstance.startUserTypeUpdate(
    startUpdateUserTypeDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the queued user type change |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The requested type is neither Guest nor User, the account is a system account, disabled or the caller, the recipient is the same account or is not an active admin, or a non-owner tried to convert a DocSpace admin |  -  |
|**403** | The caller may not change account types or cannot see the account, the portal does not allow guests for `Guest`, or the recipient cannot take a private room of the account: no encryption key or a missing key of an encrypted file |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **terminateUserTypeUpdate**
> TaskProgressResponseWrapper terminateUserTypeUpdate()

Cancels the type change job of an account. Requires a DocSpace admin. Other callers get 403. Only the portal  owner can cancel the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403  for it. The call changes  data, and you can repeat it. If no job exists for the account, the call returns 200 with an empty body.  Cancelling does not undo the type change or the moves that the job already made. You cannot resume a cancelled  job. To try again, start a new job with `POST api/2.0/people/type`. The response has `status` set to `Canceled`  and `isCompleted` set to true. If `userId` is missing, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-user-type-update/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **terminateRequestDto** | **TerminateRequestDto**|  | |


### Return type

**TaskProgressResponseWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserTypeApi,
    Configuration,
    TerminateRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserTypeApi(configuration);

let terminateRequestDto: TerminateRequestDto; // (optional)

const { status, data } = await apiInstance.terminateUserTypeUpdate(
    terminateRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The state of the cancelled user type change, or an empty body when nothing was queued for the user |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `userId` |  -  |
|**403** | The caller is not a DocSpace admin, or the account is a DocSpace admin and the caller is not the portal owner |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateUserType**
> EmployeeFullArrayWrapper updateUserType(updateMembersRequestDto)

Changes the type of the listed accounts to the type in the route. Only these changes work: a guest to `User`, a  user or guest to `RoomAdmin`, and any account to `DocSpaceAdmin`. The portal owner can also make a DocSpace  admin a `RoomAdmin`. Any other change returns 403, including any change to `Guest`. A room admin can make a  guest a `User`. Only a DocSpace admin can set `RoomAdmin`, and only the portal owner can set `DocSpaceAdmin`.  Other callers get 403. Nobody can change their own type or the type of the portal owner. The caller must see  each account, and no account can be disabled. Otherwise the call returns 403. The call changes data, and a  repeated call returns 403. It emails each changed account. An account that got an email about the same type  recently gets no new one. The call changes the accounts one by one, so an error in the middle leaves the earlier  ones changed. A paid type takes a paid seat. If the tariff has no free paid seat, the call returns 402. A change  to a paid type also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff`  shows. If `userIds` is missing, the call returns 400. The call does not move rooms or shared files. To move them  in the same step, use `POST api/2.0/people/type`.  Raises the `user.updated` webhook for every changed account, one by one.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-type/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMembersRequestDto** | **UpdateMembersRequestDto**| The accounts to convert. Only `userIds` is read by this operation; `resendAll` belongs to the invitation  operations and is ignored here. | |
| **type** | **EmployeeType** | The type to convert the listed accounts to, taken from the route: `User`, `Guest`, `RoomAdmin` or  `DocSpaceAdmin`. `RoomAdmin` and `DocSpaceAdmin` take a paid seat. | defaults to undefined|


### Return type

**EmployeeFullArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserTypeApi,
    Configuration,
    UpdateMembersRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserTypeApi(configuration);

let type: EmployeeType; //The type to convert the listed accounts to, taken from the route: `User`, `Guest`, `RoomAdmin` or  `DocSpaceAdmin`. `RoomAdmin` and `DocSpaceAdmin` take a paid seat. (default to undefined)
let updateMembersRequestDto: UpdateMembersRequestDto; //The accounts to convert. Only `userIds` is read by this operation; `resendAll` belongs to the invitation  operations and is ignored here.

const { status, data } = await apiInstance.updateUserType(
    type,
    updateMembersRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The converted users with their detailed information |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `userIds` |  -  |
|**402** | The tariff or the paid-user quota does not allow one more paid user, or a change to a paid type meets a restricted tariff, as `restricted` of `GET api/2.0/portal/tariff` shows |  -  |
|**403** | No permissions to perform this action |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

