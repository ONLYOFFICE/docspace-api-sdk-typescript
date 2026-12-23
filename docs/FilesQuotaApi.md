# QuotaApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**resetRoomQuota**](#resetroomquota) | **PUT** /api/2.0/files/rooms/resetquota | Reset the room quota limit|
|[**updateRoomsQuota**](#updateroomsquota) | **PUT** /api/2.0/files/rooms/roomquota | Change the room quota limit|

# **resetRoomQuota**
> FolderArrayWrapper resetRoomQuota()

Restores the default room quota of the portal on each listed room. AI projects, Knowledge rooms and  Instructions rooms get the default AI agent quota instead. It returns the updated rooms in the order of  `roomIds`. This does not remove the limit. The room then follows the portal default, which a  DocSpace admin can change at any time. Requires the room manager role in each room. Other callers get 403.  The call changes data, and you can repeat it with the same body. The call skips unknown rooms and rooms in  third-party storage. The call is not atomic. If a room fails, the rooms before it keep the default, and the  rest keep their limit. It returns 403 if the room quota feature is off, or a room is in Trash or the archive.  For AI projects, Knowledge rooms and Instructions rooms, it checks the AI agent quota feature instead. To give  the rooms their own value, use `PUT api/2.0/files/rooms/roomquota`. To remove the custom limit, send a  `quota` of `-1` to `PUT api/2.0/files/rooms/{id}`. If a number in  `roomIds` is not a 32-bit integer, the call returns 400.  Raises the `room.updated` webhook for every listed room, even when its quota does not change. Raises the `agent.updated` webhook instead for a listed AI agent. Raises the `skillSet.updated` webhook instead for a listed skill set. Raises the `knowledgeBase.updated` webhook instead for a listed knowledge base. Raises the `folder.updated` webhook instead for a listed ID that is a folder, not a room.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-room-quota/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateRoomsRoomIdsRequestDto** | **UpdateRoomsRoomIdsRequestDto**|  | |


### Return type

**FolderArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesQuotaApi,
    Configuration,
    UpdateRoomsRoomIdsRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesQuotaApi(configuration);

let updateRoomsRoomIdsRequestDto: UpdateRoomsRoomIdsRequestDto; // (optional)

const { status, data } = await apiInstance.resetRoomQuota(
    updateRoomsRoomIdsRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The rooms as they are after the default limit was restored |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `roomIds` is not a 32-bit integer |  -  |
|**403** | The storage quota for rooms (for an AI project, a Knowledge room or an Instructions room, for AI agents) is turned off, or the caller may not edit a listed room or it lies in Trash or in the archive |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateRoomsQuota**
> FolderArrayWrapper updateRoomsQuota()

Sets one custom storage limit, in bytes, on each listed room. It returns the updated rooms in the order of  `roomIds`. Requires the room manager role in each room. Other callers get 403. The call changes data, and you  can repeat it with the same body. A room that already has this limit stays the same and is still returned.  The call skips unknown rooms and rooms in third-party storage. The call is not atomic. If a room fails, the  rooms before it keep the new limit. So check each room after a failed call. The call returns 403 if the room  quota feature is turned off, or `quota` exceeds the portal storage limit. For AI projects, Knowledge rooms  and Instructions rooms, it checks the AI agent quota feature instead. It also returns 403 for a room in Trash  or in the archive. To restore the portal default, use `PUT api/2.0/files/rooms/resetquota`. To remove the  custom limit, send a `quota` of `-1` to `PUT api/2.0/files/rooms/{id}`. If a number in  `roomIds` is not a 32-bit integer, the call returns 400.  Raises the `room.updated` webhook for every listed room, even when its quota does not change. Raises the `agent.updated` webhook instead for a listed AI agent. Raises the `skillSet.updated` webhook instead for a listed skill set. Raises the `knowledgeBase.updated` webhook instead for a listed knowledge base. Raises the `folder.updated` webhook instead for a listed ID that is a folder, not a room.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-rooms-quota/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateRoomsQuotaRequestDto** | **UpdateRoomsQuotaRequestDto**|  | |


### Return type

**FolderArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesQuotaApi,
    Configuration,
    UpdateRoomsQuotaRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesQuotaApi(configuration);

let updateRoomsQuotaRequestDto: UpdateRoomsQuotaRequestDto; // (optional)

const { status, data } = await apiInstance.updateRoomsQuota(
    updateRoomsQuotaRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The rooms as they are after the new limit was applied |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `roomIds` is not a 32-bit integer |  -  |
|**403** | The storage quota for rooms (for an AI project, a Knowledge room or an Instructions room, for AI agents) is turned off, `quota` exceeds the storage limit of the portal, or the caller may not edit a listed room or it lies in Trash or in the archive |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

