# GroupApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addGroup**](#addgroup) | **POST** /api/2.0/group | Add a new group|
|[**addMembersTo**](#addmembersto) | **PUT** /api/2.0/group/{id}/members | Add group members|
|[**deleteGroup**](#deletegroup) | **DELETE** /api/2.0/group/{id} | Delete a group|
|[**getGroup**](#getgroup) | **GET** /api/2.0/group/{id} | Get a group|
|[**getGroupByUserId**](#getgroupbyuserid) | **GET** /api/2.0/group/user/{userId} | Get user groups|
|[**getGroups**](#getgroups) | **GET** /api/2.0/group | Get groups|
|[**moveMembersTo**](#movemembersto) | **PUT** /api/2.0/group/{fromId}/members/{toId} | Move group members|
|[**removeMembersFrom**](#removemembersfrom) | **DELETE** /api/2.0/group/{id}/members | Remove group members|
|[**setGroupManager**](#setgroupmanager) | **PUT** /api/2.0/group/{id}/manager | Set a group manager|
|[**setMembersTo**](#setmembersto) | **POST** /api/2.0/group/{id}/members | Replace group members|
|[**updateGroup**](#updategroup) | **PUT** /api/2.0/group/{id} | Update a group|

# **addGroup**
> GroupWrapper addGroup()

Creates a group with a name and, optionally, a manager and members. The manager also becomes a member.  Requires a DocSpace admin. Other callers get 403. A room admin can read groups but also gets 403 here. The  call changes data. Do not repeat it. Group names are not unique, so each call creates another group. The  response is the new group with its members. The call returns 400 if the name is missing, blank, or too long.  It also returns 400 if the manager or any member is a guest, a disabled account, or an unknown ID. In that  case, the call creates nothing.  Raises the `group.created` webhook once for the new group, without `user.*` webhooks for its members.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/add-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **groupRequestDto** | **GroupRequestDto**|  | |


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration,
    GroupRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let groupRequestDto: GroupRequestDto; // (optional)

const { status, data } = await apiInstance.addGroup(
    groupRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The new group, with its members |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `groupName`, the group name is `null`, blank or longer than 128 characters, or one of the listed members or the manager is a guest, is disabled or does not exist |  -  |
|**403** | No permissions to perform this action |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addMembersTo**
> GroupWrapper addMembersTo(membersRequest)

Adds the listed accounts to a group and keeps its current members. Requires a DocSpace admin. Other callers  get 403. A room admin can read groups but also gets 403 here. The call changes data. You can repeat it with  the same body. The call skips a guest, a disabled account, an unknown ID, and a current member. An empty list  changes nothing. The response is the group with its members after the call. If no group has this ID, the call  returns 404. This call does not change the manager. To set the manager, use  `PUT api/2.0/group/{id}/manager`. To replace all members, use `POST api/2.0/group/{id}/members`.  Raises the `group.updated` webhook only when the call adds an account, without `user.*` webhooks for it.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/add-members-to/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **membersRequest** | **MembersRequest**| The accounts to add, replace with, or remove. | |
| **id** | [**string**] | The ID of the group whose members are changed, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. | defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration,
    MembersRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group whose members are changed, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. (default to undefined)
let membersRequest: MembersRequest; //The accounts to add, replace with, or remove.

const { status, data } = await apiInstance.addMembersTo(
    id,
    membersRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The group with its members after the addition |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteGroup**
> deleteGroup()

Deletes a group and removes its access to rooms, folders, and files. Members who had access only through the  group lose it. The call keeps the accounts of the members. Requires a DocSpace admin. Other callers get 403.  The deletion cannot be undone. A repeated call returns 404. The call returns 204 with no body. If no group  has this ID, the call returns 404. To empty a group without deleting it, use  `DELETE api/2.0/group/{id}/members`.  Raises the `group.deleted` webhook once for the deleted group, without `user.*` webhooks for its former members.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the group to delete, taken from the route. It has to be a group that has not been deleted already,  otherwise the operation answers 404. | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group to delete, taken from the route. It has to be a group that has not been deleted already,  otherwise the operation answers 404. (default to undefined)

const { status, data } = await apiInstance.deleteGroup(
    id
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | The group is deleted. No content is returned |  -  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getGroup**
> GroupWrapper getGroup()

Returns one group by its ID, with its name, its manager, and its members. Requires a DocSpace admin or a room  admin. Other callers get 403. The call is read-only. Set `includeMembers` to false to leave out the members  of a large group. If no group has this ID or the group is deleted, the call returns 404. To find a group by  name, use `GET api/2.0/group`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the group to read, taken from the route. It has to be a group that has not been deleted, otherwise  the operation answers 404. | defaults to undefined|
| **includeMembers** | [**boolean**] | Whether to fill in the member list of the group. It defaults to true, so set it to false when only the name  and the manager are needed and the group may be large. | (optional) defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group to read, taken from the route. It has to be a group that has not been deleted, otherwise  the operation answers 404. (default to undefined)
let includeMembers: boolean; //Whether to fill in the member list of the group. It defaults to true, so set it to false when only the name  and the manager are needed and the group may be large. (optional) (default to undefined)

const { status, data } = await apiInstance.getGroup(
    id,
    includeMembers
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The group, with its members when includeMembers was set |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getGroupByUserId**
> GroupSummaryArrayWrapper getGroupByUserId()

Returns all groups that an account belongs to, as ID and name pairs. Requires a DocSpace admin or a room  admin. Other callers get 403, even for their own groups. The call is read-only and does not page the list.  The entries have no manager and no members. An empty list means the account is in no group or does not  exist. To read one group in full, use `GET api/2.0/group/{id}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-group-by-user-id/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] | The ID of the account whose groups are listed, taken from the route. An ID that matches no account yields an  empty list rather than 404. | defaults to undefined|


### Return type

**GroupSummaryArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let userId: string; //The ID of the account whose groups are listed, taken from the route. An ID that matches no account yields an  empty list rather than 404. (default to undefined)

const { status, data } = await apiInstance.getGroupByUserId(
    userId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The groups the account belongs to, as ID and name pairs |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | No permissions to perform this action |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getGroups**
> GroupArrayWrapper getGroups()

Returns the groups of the portal, one page at a time. Each entry has the ID, the name, and the manager, but no  members. Requires a DocSpace admin or a room admin. Other callers get 403. The call is read-only. The  response reports the total number of matching groups, so you can page with `count` and `startIndex`. The  call matches `filterValue` against any part of the group name and ignores case. With `userId`, it keeps only  the groups of that account. With `manager` set to true, it keeps only the groups that account manages. An  unknown `sortBy` value orders the groups by title. The call returns 400 if `count` is out of range or a  parameter has the wrong type. To read the members of one group, use `GET api/2.0/group/{id}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] | Keeps only the groups the account with this ID takes part in. Omit it to search every group of the portal. | (optional) defaults to undefined|
| **manager** | [**boolean**] | Narrows `userId` down to the groups that account manages, instead of every group it belongs to. It has no  effect on its own and defaults to false. | (optional) defaults to undefined|
| **count** | [**number**] | The size of the page. It defaults to 100, which is also the largest value the operation accepts. | (optional) defaults to undefined|
| **startIndex** | [**number**] | The number of matching groups to skip before the page starts. It defaults to 0, and the total number of  matches is reported in the total count of the response. | (optional) defaults to undefined|
| **sortBy** | [**string**] | What to order the groups by: `Title`, `Manager` or `MembersCount`, compared without regard to case. Any other  value, and omitting the field, orders by title. | (optional) defaults to undefined|
| **sortOrder** | **SortOrder** | The direction of the ordering: `Ascending`, which is the default, or `Descending`. | (optional) defaults to undefined|
| **filterValue** | [**string**] | The text to match against the group name. Omit it to get every group. | (optional) defaults to undefined|


### Return type

**GroupArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let userId: string; //Keeps only the groups the account with this ID takes part in. Omit it to search every group of the portal. (optional) (default to undefined)
let manager: boolean; //Narrows `userId` down to the groups that account manages, instead of every group it belongs to. It has no  effect on its own and defaults to false. (optional) (default to undefined)
let count: number; //The size of the page. It defaults to 100, which is also the largest value the operation accepts. (optional) (default to undefined)
let startIndex: number; //The number of matching groups to skip before the page starts. It defaults to 0, and the total number of  matches is reported in the total count of the response. (optional) (default to undefined)
let sortBy: string; //What to order the groups by: `Title`, `Manager` or `MembersCount`, compared without regard to case. Any other  value, and omitting the field, orders by title. (optional) (default to undefined)
let sortOrder: SortOrder; //The direction of the ordering: `Ascending`, which is the default, or `Descending`. (optional) (default to undefined)
let filterValue: string; //The text to match against the group name. Omit it to get every group. (optional) (default to undefined)

const { status, data } = await apiInstance.getGroups(
    userId,
    manager,
    count,
    startIndex,
    sortBy,
    sortOrder,
    filterValue
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The matching groups, with their summary information |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | A parameter has the wrong type, or the `count` is outside its allowed range |  -  |
|**403** | No permissions to perform this action |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **moveMembersTo**
> GroupWrapper moveMembersTo()

Moves the members of one group to another group. The source group stays, without these members. Requires a  DocSpace admin. Other callers get 403. A room admin can read groups but also gets 403 here. The call changes  data, and you can repeat it. If both IDs are the same, the call changes nothing. The destination group keeps  its manager. If the manager of the source group leaves it, the source group has no manager after the call.  The call skips disabled members, so they stay in the source group. A guest member leaves the source group  but does not join the destination. The response is the destination group with its members. If no group has  one of the IDs, the call returns 404. To move only some members, use `PUT api/2.0/group/{id}/members` and  `DELETE api/2.0/group/{id}/members`. To delete the source group, use `DELETE api/2.0/group/{id}`.  Raises the `group.updated` webhook for the source group if the two IDs differ and the source has enabled members. Raises the `group.updated` webhook for the destination group only when its members change, without `user.*` webhooks.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/move-members-to/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fromId** | [**string**] | The ID of the group the members are taken from. It is emptied but not deleted, and it has to be a group that  has not been deleted already. | defaults to undefined|
| **toId** | [**string**] | The ID of the group the members are moved into. It is the group the answer describes, and it has to be a  group that has not been deleted already. | defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let fromId: string; //The ID of the group the members are taken from. It is emptied but not deleted, and it has to be a group that  has not been deleted already. (default to undefined)
let toId: string; //The ID of the group the members are moved into. It is the group the answer describes, and it has to be a  group that has not been deleted already. (default to undefined)

const { status, data } = await apiInstance.moveMembersTo(
    fromId,
    toId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The destination group with its members |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has one of the specified IDs |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **removeMembersFrom**
> GroupWrapper removeMembersFrom(membersRequest)

Removes the listed accounts from a group and keeps the other members. The accounts stay, but they lose the  access they had through the group. Requires a DocSpace admin. Other callers get 403. A room admin can read  groups but also gets 403 here. The call changes data. You can repeat it with the same body. The call skips  an ID that is not a member or matches no account. If the list includes the manager, the group is left without  one. An empty list changes nothing. The response is the group  with the remaining members. If no group has this ID, the call returns 404. To remove all members, list them  all here.  Raises the `group.updated` webhook only when the call removes a member, without `user.*` webhooks for it.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-members-from/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **membersRequest** | **MembersRequest**| The accounts to add, replace with, or remove. | |
| **id** | [**string**] | The ID of the group whose members are changed, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. | defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration,
    MembersRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group whose members are changed, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. (default to undefined)
let membersRequest: MembersRequest; //The accounts to add, replace with, or remove.

const { status, data } = await apiInstance.removeMembersFrom(
    id,
    membersRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The group with the members that remain |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setGroupManager**
> GroupWrapper setGroupManager(setManagerRequest)

Makes an account the manager of a group and replaces the previous manager. The account also becomes a member.  The previous manager stays a member. Requires a DocSpace admin. Other callers get 403. A room admin can read  groups but also gets 403 here. The call changes data. You can repeat it with the same body. If the account is  a guest or disabled, the call changes nothing. The response is the group with its manager. The call returns  404 if no group has this ID or no account has `userId`. It also returns 400 if `userId` is missing. To  change the members, use `PUT api/2.0/group/{id}/members`.  Raises the `group.updated` webhook only when the manager or the members change, without `user.*` webhooks for them.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/set-group-manager/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **setManagerRequest** | **SetManagerRequest**| The account to make the manager of the group. | |
| **id** | [**string**] | The ID of the group whose manager is set, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. | defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration,
    SetManagerRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group whose manager is set, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. (default to undefined)
let setManagerRequest: SetManagerRequest; //The account to make the manager of the group.

const { status, data } = await apiInstance.setGroupManager(
    id,
    setManagerRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The group with its new manager |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `userId` |  -  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID, or no account has the specified userId |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setMembersTo**
> GroupWrapper setMembersTo(membersRequest)

Replaces the members of a group with the listed accounts. Requires a DocSpace admin. Other callers get 403. A  room admin can read groups but also gets 403 here. The call changes data. You can repeat it with the same  body. First, the call removes the current members, except disabled ones. Then it adds the listed accounts. It  skips a guest, a disabled account, or an unknown ID. These two steps are not atomic. So a failure between  them can leave the group empty. The response is the group with the members it ends up with. If no group has  this ID, the call returns 404. The call returns 400 if the list is missing, empty, or has no account that can  be a member. In that case, the group does not change. To add or remove a few accounts, use  `PUT api/2.0/group/{id}/members` or `DELETE api/2.0/group/{id}/members`.  Raises the `group.updated` webhook only when the members or the manager change, without `user.*` webhooks for them.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/set-members-to/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **membersRequest** | **MembersRequest**| The accounts to add, replace with, or remove. | |
| **id** | [**string**] | The ID of the group whose members are changed, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. | defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration,
    MembersRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group whose members are changed, taken from the route. It has to be a group that has not been  deleted, otherwise the operation answers 404. (default to undefined)
let membersRequest: MembersRequest; //The accounts to add, replace with, or remove.

const { status, data } = await apiInstance.setMembersTo(
    id,
    membersRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The group with the members it ends up with |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `members` list, or none of the listed accounts can be a group member |  -  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateGroup**
> GroupWrapper updateGroup(updateGroupRequest)

Changes the name and the manager of a group, and adds or removes members, in one call. Requires a DocSpace  admin. Other callers get 403. A room admin can read groups but also gets 403 here. The call changes data. You  can repeat it with the same body. A field that you leave out keeps its current value. The call cannot clear the  manager through `groupManager`. If `membersToRemove` lists the manager, the group is left without one. It skips  a guest, a disabled account, or an unknown ID in `groupManager` and `membersToAdd`. It also skips an ID in  `membersToRemove` that is not a member. The call adds members first and then removes them. So an account in both  lists ends up removed. The response is the group after the update. Compare it with the request to see what the  call skipped. If no group has this ID, the call returns 404. The call returns 400 if `groupName` is too long.  Raises the `group.updated` webhook only when the name, the manager, or the members change, without `user.*` webhooks.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateGroupRequest** | **UpdateGroupRequest**| The fields to change. Every field is optional and the ones that are left out keep their current values, so an  empty object changes nothing. | |
| **id** | [**string**] | The ID of the group to update, taken from the route. It has to be a group that has not been deleted,  otherwise the operation answers 404. | defaults to undefined|


### Return type

**GroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    GroupApi,
    Configuration,
    UpdateGroupRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new GroupApi(configuration);

let id: string; //The ID of the group to update, taken from the route. It has to be a group that has not been deleted,  otherwise the operation answers 404. (default to undefined)
let updateGroupRequest: UpdateGroupRequest; //The fields to change. Every field is optional and the ones that are left out keep their current values, so an  empty object changes nothing.

const { status, data } = await apiInstance.updateGroup(
    id,
    updateGroupRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The group as it is after the update |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or `groupName` is longer than 128 characters |  -  |
|**403** | No permissions to perform this action |  -  |
|**404** | No group has the specified ID |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

