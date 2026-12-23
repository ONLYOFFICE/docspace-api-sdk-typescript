# UserStatusApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getByStatus**](#getbystatus) | **GET** /api/2.0/people/status/{status} | Get profiles by status|
|[**updateUserActivationStatus**](#updateuseractivationstatus) | **PUT** /api/2.0/people/activationstatus/{activationStatus} | Set my activation status|
|[**updateUserStatus**](#updateuserstatus) | **PUT** /api/2.0/people/status/{status} | Change a user status|

# **getByStatus**
> EmployeeFullArrayWrapper getByStatus()

Returns a page of the accounts with the status from the route, with full profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. The call is read-only. The response  has the total number of matches. If `count` is out of range, the call returns 400. The call filters the  accounts by name and email with `filterValue`. If `filterBy` is `group` and `filterValue` is not a group ID,  the call returns 400. The call keeps the members of that group and also matches the ID against names  and emails. So it usually finds nothing. To filter by group, use `GET api/2.0/people/filter` with `groupId`.  For active accounts only, the same call is `GET api/2.0/people`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-by-status/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **status** | **EmployeeStatus** | The account state to list, taken from the route: `Active` for working accounts, `Terminated` for disabled  ones, `Pending` for open invitations, or `All` for every state. | defaults to undefined|
| **filterBy** | [**string**] | The only recognised value is `group`, which makes `filterValue` the ID of the group to keep the members of.  Any other value, and omitting the field, applies no group filter. | (optional) defaults to undefined|
| **count** | [**number**] | The size of the page. It defaults to 100, which is also the largest value the operation accepts. | (optional) defaults to undefined|
| **startIndex** | [**number**] | The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response. | (optional) defaults to undefined|
| **sortBy** | [**string**] | What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`. | (optional) defaults to undefined|
| **sortOrder** | **SortOrder** | The direction of the ordering: `Ascending`, which is the default, or `Descending`. | (optional) defaults to undefined|
| **filterSeparator** | [**string**] | The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match. | (optional) defaults to undefined|
| **filterValue** | [**string**] | The text to match against the name and the email of the account, case-insensitively. Omit it to apply no  text filter. | (optional) defaults to undefined|


### Return type

**EmployeeFullArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserStatusApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserStatusApi(configuration);

let status: EmployeeStatus; //The account state to list, taken from the route: `Active` for working accounts, `Terminated` for disabled  ones, `Pending` for open invitations, or `All` for every state. (default to undefined)
let filterBy: string; //The only recognised value is `group`, which makes `filterValue` the ID of the group to keep the members of.  Any other value, and omitting the field, applies no group filter. (optional) (default to undefined)
let count: number; //The size of the page. It defaults to 100, which is also the largest value the operation accepts. (optional) (default to undefined)
let startIndex: number; //The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response. (optional) (default to undefined)
let sortBy: string; //What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`. (optional) (default to undefined)
let sortOrder: SortOrder; //The direction of the ordering: `Ascending`, which is the default, or `Descending`. (optional) (default to undefined)
let filterSeparator: string; //The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match. (optional) (default to undefined)
let filterValue: string; //The text to match against the name and the email of the account, case-insensitively. Omit it to apply no  text filter. (optional) (default to undefined)

const { status, data } = await apiInstance.getByStatus(
    status,
    filterBy,
    count,
    startIndex,
    sortBy,
    sortOrder,
    filterSeparator,
    filterValue
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A page of accounts in the requested state, with their full profiles |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | A parameter has the wrong type, the `count` is outside its allowed range, or `filterValue` is not a group ID while `filterBy` is `group` |  -  |
|**403** | The caller is a member or a guest |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateUserActivationStatus**
> EmployeeFullArrayWrapper updateUserActivationStatus(updateMembersRequestDto)

Sets the activation status of the account of the caller. A person uses it to confirm their email after following  the emailed link. Sign the request with the confirmation token from that link. An invalid or expired token  returns 401. A signed-in caller without this token gets 403. A token from another kind of link also returns 403.  The `userIds` list must hold only the ID of the caller. Otherwise the call returns 400. The call changes data.  With the activation link of a new account, a repeated call returns 401. With a link that confirms an email  address, you can repeat it with the same body. If the portal owner gets `Activated`, the call sends the admin  welcome email once per portal. If the account no longer exists or is disabled, the call returns 401. To enable  or disable an account, use `PUT api/2.0/people/status/{status}`.  Raises the `user.updated` webhook for the caller\'s account, even when the status does not change.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-activation-status/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMembersRequestDto** | **UpdateMembersRequestDto**| The account to change. Only `userIds` is read, it has to hold exactly one entry, and that entry has to be the  calling account; `resendAll` is ignored here. | |
| **activationStatus** | **EmployeeActivationStatus** | The activation state to set on the calling account, taken from the route: `NotActivated`, `Activated`,  `Pending` or `AutoGenerated`. | defaults to undefined|


### Return type

**EmployeeFullArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserStatusApi,
    Configuration,
    UpdateMembersRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserStatusApi(configuration);

let activationStatus: EmployeeActivationStatus; //The activation state to set on the calling account, taken from the route: `NotActivated`, `Activated`,  `Pending` or `AutoGenerated`. (default to undefined)
let updateMembersRequestDto: UpdateMembersRequestDto; //The account to change. Only `userIds` is read, it has to hold exactly one entry, and that entry has to be the  calling account; `resendAll` is ignored here.

const { status, data } = await apiInstance.updateUserActivationStatus(
    activationStatus,
    updateMembersRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The profile of the caller in its new activation state |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The list is empty, holds more than one ID, or names an account other than the caller |  -  |
|**401** | The link is invalid or expired, or the account no longer exists or is disabled |  -  |
|**403** | The caller is signed in but sent no activation link token, or sent a valid confirmation token of another link type |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateUserStatus**
> EmployeeFullArrayWrapper updateUserStatus(updateMembersRequestDto)

Enables or disables several accounts. A disabled account keeps its data and can be enabled later. The route  accepts only `Active` and `Terminated`. Any other status returns 400. Requires a DocSpace admin. Other callers  get 403. The call checks the whole list before it changes anything. If the list has a system or LDAP account,  the portal owner, or the caller, the call returns 403. Only the portal owner can change a DocSpace admin. The  call changes data. You can repeat it with the same body. Disabling ends all sessions of the account, frees its  seat, and deletes its file keys of private rooms. If an account to disable owns a private room, the call returns  403 and changes nothing. Enabling takes a seat again. If the tariff or quota has no free seat, the call returns  402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The  call enables the accounts one by one, so a 402 leaves the earlier ones enabled. Enabling changes only disabled  accounts. An account with no name and an unused invitation becomes `Pending`, not `Active`. So check `status` in  the response. Deletion with `DELETE api/2.0/people/{userId}` requires the `Terminated` status.  Raises the `user.updated` webhook for every listed account, changed or not, and for none after a 402.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-status/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMembersRequestDto** | **UpdateMembersRequestDto**| The accounts to enable or disable. Only `userIds` is read by this operation; `resendAll` belongs to the  invitation operations and is ignored here. | |
| **status** | **EmployeeStatus** | The state to put the listed accounts into, taken from the route. Only `Active`, which enables an account,  and `Terminated`, which disables it, are accepted; any other value is rejected with 400. | defaults to undefined|


### Return type

**EmployeeFullArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    PeopleUserStatusApi,
    Configuration,
    UpdateMembersRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new PeopleUserStatusApi(configuration);

let status: EmployeeStatus; //The state to put the listed accounts into, taken from the route. Only `Active`, which enables an account,  and `Terminated`, which disables it, are accepted; any other value is rejected with 400. (default to undefined)
let updateMembersRequestDto: UpdateMembersRequestDto; //The accounts to enable or disable. Only `userIds` is read by this operation; `resendAll` belongs to the  invitation operations and is ignored here.

const { status, data } = await apiInstance.updateUserStatus(
    status,
    updateMembersRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The listed accounts with their statuses after the change |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The requested status is neither Active nor Terminated |  -  |
|**402** | The tariff or the user quota does not allow enabling one more account, or the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows |  -  |
|**403** | No permissions to perform this action, the list names a system, LDAP, owner, self or DocSpace admin account, or an account to disable owns a private room |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

