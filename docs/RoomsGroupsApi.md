# GroupsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addRoomGroup**](#addroomgroup) | **POST** /api/2.0/files/group | Add a new room group|
|[**changeRoomGroupIcon**](#changeroomgroupicon) | **POST** /api/2.0/files/group/{id}/icon | Change room group icon|
|[**deleteRoomGroup**](#deleteroomgroup) | **DELETE** /api/2.0/files/group/{id} | Delete a room group|
|[**getRoomGroupInfo**](#getroomgroupinfo) | **GET** /api/2.0/files/group/{id} | Get room group info|
|[**getRoomGroups**](#getroomgroups) | **GET** /api/2.0/files/group | List room groups|
|[**updateRoomGroup**](#updateroomgroup) | **PUT** /api/2.0/files/group/{id} | Update room group|

# **addRoomGroup**
> RoomGroupWrapper addRoomGroup()

Creates a room group, a personal collection of rooms with a name and an icon. Other members of the portal never  see the group. Any signed-in user can call it, including a guest. The call checks read access to each listed  room. It changes data. Do not repeat it. Each call creates another group. The call returns 400 for a blank or  too long name, or an unknown icon. It also returns 400 if `searchArea` is not `Active`, `Forms`, or  `PrivateRooms`. It also returns 400 for a malformed room identifier or a disconnected storage account. An empty  `rooms` list returns 403. If no listed room can be added, the call creates no group. It returns 403 if a listed  identifier exists but is not a room the caller can read. If all existing rooms are readable but in the other  section, it returns 400. If no listed room exists, it returns 404. A string identifier that names no third-party  storage also returns 404. If only some rooms can be added, the call creates the group with them but returns 403.  So read `GET api/2.0/files/group` before you retry.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/add-room-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **roomGroupRequestDto** | **RoomGroupRequestDto**|  | |


### Return type

**RoomGroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    RoomsGroupsApi,
    Configuration,
    RoomGroupRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new RoomsGroupsApi(configuration);

let roomGroupRequestDto: RoomGroupRequestDto; // (optional)

const { status, data } = await apiInstance.addRoomGroup(
    roomGroupRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The created room group with the rooms that were linked to it |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `name`, `icon` or `rooms`, the name is blank or longer than 128 characters, the icon is not a built-in cover, `searchArea` names a section other than `Active`, `Forms` and `PrivateRooms`, a room identifier is neither a positive number nor a non-numeric string, a third-party room identifier refers to a storage account that is not connected, or none of the listed rooms can be added and the existing ones all belong to the other section than `searchArea` |  -  |
|**403** | The `rooms` list is empty, the listed rooms exist but none of them is a room the caller can read, or only some of them could be added - the group is then created with those |  -  |
|**404** | None of the listed rooms exists, or a string room identifier does not name a third-party storage |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **changeRoomGroupIcon**
> RoomGroupWrapper changeRoomGroupIcon()

Changes the icon of a room group of the caller. Any signed-in user can call it, including a guest. A missing  group or a group of another account returns 404, even for a DocSpace admin. The call changes data. You can repeat it with the same body. An empty `icon` removes the icon, and a null or missing  `icon` changes nothing. The call returns 400 if `icon` is neither a built-in cover nor an empty string. It  also returns 400 if the body is missing or is not JSON.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/change-room-group-icon/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **iconRequest** | **IconRequest**| The icon to give the group. A body that leaves the icon out is accepted and changes nothing. | |
| **id** | [**number**] | The room group to re-icon, identified by the value `GET api/2.0/files/group` reports for it. A group of  another account cannot be addressed and reads as missing. | defaults to undefined|


### Return type

**RoomGroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    RoomsGroupsApi,
    Configuration,
    IconRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new RoomsGroupsApi(configuration);

let id: number; //The room group to re-icon, identified by the value `GET api/2.0/files/group` reports for it. A group of  another account cannot be addressed and reads as missing. (default to undefined)
let iconRequest: IconRequest; //The icon to give the group. A body that leaves the icon out is accepted and changes nothing. (optional)

const { status, data } = await apiInstance.changeRoomGroupIcon(
    id,
    iconRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The room group with the new icon |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or the icon is neither a built-in cover nor an empty string |  -  |
|**404** | The group does not exist or belongs to another account |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteRoomGroup**
> deleteRoomGroup()

Deletes a room group of the caller. The rooms of the group, their content, and their shares stay unchanged.  Any signed-in user can call it, including a guest. If the group belongs to another account, the call returns  403, even for a DocSpace admin. The call cannot be undone, and a repeated call returns 404. If the group does  not exist, the call returns 404. The response body is empty. The call ignores `includeMembers`. To keep the  list of rooms, read the group first with `GET api/2.0/files/group/{id}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | The room group to act on, identified by the value `GET api/2.0/files/group` reports for it. A group of another  account cannot be addressed and reads as missing. | defaults to undefined|
| **includeMembers** | [**boolean**] | Whether the rooms of the group are listed in the answer: true fills the `rooms` array, false leaves it out and  reports only how many there are in `totalRooms`. | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    RoomsGroupsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new RoomsGroupsApi(configuration);

let id: number; //The room group to act on, identified by the value `GET api/2.0/files/group` reports for it. A group of another  account cannot be addressed and reads as missing. (default to undefined)
let includeMembers: boolean; //Whether the rooms of the group are listed in the answer: true fills the `rooms` array, false leaves it out and  reports only how many there are in `totalRooms`. (optional) (default to undefined)

const { status, data } = await apiInstance.deleteRoomGroup(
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
|**200** | The room group no longer exists; the body is empty and the rooms it gathered are left as they were |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The group belongs to another account |  -  |
|**404** | The group does not exist |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getRoomGroupInfo**
> RoomGroupWrapper getRoomGroupInfo()

Returns one room group of the caller with its rooms. Any signed-in user can call it, including a guest. A  missing group or a group of another account returns 404, even for a DocSpace admin. The call is read-only. With `includeMembers` set to false, `rooms` is null, but `totalRooms` is still filled. The  `rooms` list skips archived rooms, rooms of the other section, and rooms the caller can no longer read. The  `totalRooms` count uses the same rule. A skipped room returns after it leaves the archive or the caller gets  access again. Rooms stored in the portal come before rooms of third-party storages.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-group-info/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | The room group to act on, identified by the value `GET api/2.0/files/group` reports for it. A group of another  account cannot be addressed and reads as missing. | defaults to undefined|
| **includeMembers** | [**boolean**] | Whether the rooms of the group are listed in the answer: true fills the `rooms` array, false leaves it out and  reports only how many there are in `totalRooms`. | (optional) defaults to undefined|


### Return type

**RoomGroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    RoomsGroupsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new RoomsGroupsApi(configuration);

let id: number; //The room group to act on, identified by the value `GET api/2.0/files/group` reports for it. A group of another  account cannot be addressed and reads as missing. (default to undefined)
let includeMembers: boolean; //Whether the rooms of the group are listed in the answer: true fills the `rooms` array, false leaves it out and  reports only how many there are in `totalRooms`. (optional) (default to undefined)

const { status, data } = await apiInstance.getRoomGroupInfo(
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
|**200** | The room group with the rooms it gathers |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**404** | The group does not exist or belongs to another account |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getRoomGroups**
> RoomGroupArrayWrapper getRoomGroups()

Returns the room groups of the caller in the section of `searchArea`, each with its rooms. Groups  of other members never appear, even for a DocSpace admin. Any signed-in user can call it, including a guest. The  call is read-only. The list has no paging or total, and its order is not fixed. An empty array means the caller  has no groups in this section. With `includeMembers` set to false, `rooms` is null in every entry, but  `totalRooms` is still filled. Each `rooms` list skips archived rooms, rooms of the other section, and rooms the  caller can no longer read. The `totalRooms` count uses the same rule. A skipped room returns after it leaves the  archive or the caller gets access again. If `searchArea` is not `Active`, `Forms`, or `PrivateRooms`, the call  returns 400. To get one group, use `GET api/2.0/files/group/{id}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-groups/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **includeMembers** | [**boolean**] | Whether the rooms of each group are listed in the answer: true fills the `rooms` array of every entry, false  leaves it out and reports only how many there are in `totalRooms`. | (optional) defaults to undefined|
| **searchArea** | **SearchArea** | The section to list the groups of: Active for Rooms and Forms for Forms. Active when omitted. | (optional) defaults to undefined|


### Return type

**RoomGroupArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    RoomsGroupsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new RoomsGroupsApi(configuration);

let includeMembers: boolean; //Whether the rooms of each group are listed in the answer: true fills the `rooms` array of every entry, false  leaves it out and reports only how many there are in `totalRooms`. (optional) (default to undefined)
let searchArea: SearchArea; //The section to list the groups of: Active for Rooms and Forms for Forms. Active when omitted. (optional) (default to undefined)

const { status, data } = await apiInstance.getRoomGroups(
    includeMembers,
    searchArea
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The room groups of the calling account |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The `searchArea` names a section other than `Active`, `Forms` and `PrivateRooms` |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateRoomGroup**
> RoomGroupWrapper updateRoomGroup(updateRoomGroupRequest)

Updates a room group of the caller. It can rename the group, add rooms, and remove rooms in one call. Any  signed-in user can call it, including a guest. A missing group or a group of another account returns 404, even  for a DocSpace admin. The call changes data. You can repeat it with the same body. It applies the name first,  then `roomsToAdd`, then `roomsToRemove`. A later failure does not undo the earlier steps. An empty body changes  nothing. If every field the body sends is null, the call returns 400. The call removes a linked room even  without access, unless an earlier step of the call fails. If no room of `roomsToAdd` can be added, the call  fails. It returns 403 if a listed identifier exists but is not a room the caller can read. If all existing rooms  are readable but in the other section, it returns 400. If no listed room exists, it returns 404. These rules  also apply to the identifiers of `roomsToRemove` that are not in the group, without the section check. If only  some rooms can be applied, the call applies them but returns 403. A string identifier that names no third-party  storage also returns 404. The call returns 400 for a blank or too long name, a malformed room identifier, or a  disconnected storage account.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room-group/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateRoomGroupRequest** | **UpdateRoomGroupRequest**| The changes to apply. Carrying none of them leaves the group as it is, and each of them may be sent on its own  or together with the others. | |
| **id** | [**number**] | The room group to change, identified by the value `GET api/2.0/files/group` reports for it. A group of another  account cannot be addressed and reads as missing. | defaults to undefined|


### Return type

**RoomGroupWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    RoomsGroupsApi,
    Configuration,
    UpdateRoomGroupRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new RoomsGroupsApi(configuration);

let id: number; //The room group to change, identified by the value `GET api/2.0/files/group` reports for it. A group of another  account cannot be addressed and reads as missing. (default to undefined)
let updateRoomGroupRequest: UpdateRoomGroupRequest; //The changes to apply. Carrying none of them leaves the group as it is, and each of them may be sent on its own  or together with the others.

const { status, data } = await apiInstance.updateRoomGroup(
    id,
    updateRoomGroupRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The room group as stored after the change |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or names its members with every one of them null, the new name is blank or longer than 128 characters, a room identifier is neither a positive number nor a non-numeric string, a third-party room identifier refers to a storage account that is not connected, or none of the rooms of `roomsToAdd` can be added and the existing ones all belong to the other section than the group |  -  |
|**403** | The rooms of `roomsToAdd`, or the rooms of `roomsToRemove` that are not in the group, exist but none of them is a room the caller can read, or only some of the rooms could be applied - the earlier steps stay applied |  -  |
|**404** | The group does not exist or belongs to another account, none of the rooms of `roomsToAdd` or of the rooms of `roomsToRemove` that are not in the group exists, or a string room identifier does not name a third-party storage |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

