# OperationsApi

All URIs are relative to *https://your-docspace.onlyoffice.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**abortUploadSession**](#abortuploadsession) | **DELETE** /api/2.0/files/{folderId}/session/{sessionId} | Abort an upload session|
|[**addFavorites**](#addfavorites) | **POST** /api/2.0/files/favorites | Add favorite files and folders|
|[**bulkDownload**](#bulkdownload) | **PUT** /api/2.0/files/fileops/bulkdownload | Bulk download|
|[**checkConversionStatus**](#checkconversionstatus) | **GET** /api/2.0/files/file/{fileId}/checkconversion | Get conversion status|
|[**checkMoveOrCopyBatchItems**](#checkmoveorcopybatchitems) | **GET** /api/2.0/files/fileops/move | Check move or copy conflicts|
|[**checkMoveOrCopyDestFolder**](#checkmoveorcopydestfolder) | **GET** /api/2.0/files/fileops/checkdestfolder | Check the destination folder|
|[**copyBatchItems**](#copybatchitems) | **PUT** /api/2.0/files/fileops/copy | Copy files and folders|
|[**createUploadSession**](#createuploadsession) | **POST** /api/2.0/files/{folderId}/upload/create_session | Chunked upload|
|[**createUploadSessionInFolder**](#createuploadsessioninfolder) | **POST** /api/2.0/files/{folderId}/session | Create an upload session|
|[**deleteBatchItems**](#deletebatchitems) | **PUT** /api/2.0/files/fileops/delete | Delete files and folders|
|[**deleteFavoritesFromBody**](#deletefavoritesfrombody) | **DELETE** /api/2.0/files/favorites | Delete favorite files and folders|
|[**deleteFileVersions**](#deletefileversions) | **PUT** /api/2.0/files/fileops/deleteversion | Delete file versions|
|[**duplicateBatchItems**](#duplicatebatchitems) | **PUT** /api/2.0/files/fileops/duplicate | Duplicate files and folders|
|[**emptyTrash**](#emptytrash) | **PUT** /api/2.0/files/fileops/emptytrash | Empty the Trash folder|
|[**finalizeSession**](#finalizesession) | **PUT** /api/2.0/files/{folderId}/session/{sessionId}/finalize | Finalize an upload session|
|[**getOperationStatuses**](#getoperationstatuses) | **GET** /api/2.0/files/fileops | Get active file operations|
|[**getOperationStatusesByType**](#getoperationstatusesbytype) | **GET** /api/2.0/files/fileops/{operationType} | Get file operations by type|
|[**markAsRead**](#markasread) | **PUT** /api/2.0/files/fileops/markasread | Mark files and folders as read|
|[**moveBatchItems**](#movebatchitems) | **PUT** /api/2.0/files/fileops/move | Move files and folders|
|[**startFileConversion**](#startfileconversion) | **PUT** /api/2.0/files/file/{fileId}/checkconversion | Start file conversion|
|[**terminateTasks**](#terminatetasks) | **PUT** /api/2.0/files/fileops/terminate/{id} | Cancel file operations|
|[**updateFileComment**](#updatefilecomment) | **PUT** /api/2.0/files/file/{fileId}/comment | Update a comment|
|[**uploadAsyncSession**](#uploadasyncsession) | **POST** /api/2.0/files/{folderId}/session/{sessionId}/upload | Upload a numbered chunk|
|[**uploadSession**](#uploadsession) | **POST** /api/2.0/files/{folderId}/session/{sessionId} | Upload the next chunk|

# **abortUploadSession**
> abortUploadSession()

Deletes a chunked upload session and the parts it has received. The file does not appear in the folder. Only  the account that opened the session can delete it. Other callers get 403. The call cannot be undone, and a  repeated call returns 404. The call returns 404 if the session does not exist, is finalized, has expired, or  was opened for another folder. The response has no body. A session expires 12 hours after it opens or gets its  last part. So an abandoned upload needs no call.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/abort-upload-session/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sessionId** | [**string**] | The session to cancel, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own. | defaults to undefined|
| **folderId** | [**number**] | The folder the session was opened against. Take it from the path the session was created on. | defaults to undefined|


### Return type

void (empty response body)

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `folderId: string`.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let sessionId: string; //The session to cancel, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own. (default to undefined)
let folderId: number; //The folder the session was opened against. Take it from the path the session was created on. (default to undefined)

const { status, data } = await apiInstance.abortUploadSession(
    sessionId,
    folderId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The session and the parts received so far have been discarded |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The session was opened by another account |  -  |
|**404** | No open session with the specified ID in this folder: it never existed, was finalized or aborted, has expired, or belongs to another folder |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addFavorites**
> BooleanWrapper addFavorites()

Marks files and folders as favorites of the calling account. Other users do not see the mark, and the entries  stay where they are. Any signed-in user can call it. The call skips unknown ids and items without read access.  It also skips private rooms, their folders and their encrypted files. The call changes data. You can repeat it  with the same body, and a marked item stays listed once. It returns `true` even when it marks nothing. To see  the result, use `GET api/2.0/files/@favorites`. A marked entry in the trash is not listed there until it is  restored. The call reads only `fileIds` and `folderIds` from the body. To delete marks, use `DELETE  api/2.0/files/favorites`. To mark one file, use `GET api/2.0/files/favorites/{fileId}`. A numeric id that is not  a 32-bit integer returns 400. If a string id points to a storage account that is not connected, the call also  returns 400. If it names an unknown storage type, the call returns 404.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/add-favorites/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **baseBatchRequestDto** | **BaseBatchRequestDto**|  | |


### Return type

**BooleanWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    BaseBatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let baseBatchRequestDto: BaseBatchRequestDto; // (optional)

const { status, data } = await apiInstance.addFavorites(
    baseBatchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Always true: the request was understood, which does not mean that anything was marked |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, a numeric identifier is not a 32-bit integer, or a third-party identifier refers to a storage account that is not connected |  -  |
|**404** | A third-party identifier names a storage type the portal does not know |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **bulkDownload**
> FileOperationArrayWrapper bulkDownload()

Starts a background job that packs files and folders into one archive. The call converts the files of  `fileConvertIds` before it packs them. Requires the right to download the listed items. If the caller can  download none of them, the call returns 403. A room that forbids downloads denies this right to the Read role.  The settings of an external link can deny it too. The call checks the portal\'s own items and the items on  third-party storage as two separate groups. Each group with listed items needs one item the caller can  download. The archive skips the items the caller cannot download and the ids that do not exist. A caller who  is not signed in needs an external link to the items. Without one, the call returns 401. The call queues work.  Repeat `GET api/2.0/files/fileops` until `finished` is true. Then take the archive address from `url`. Do not  repeat the call while the job runs. Until it ends, each call of the same caller returns 403, even with an empty  selection. At other times, an empty selection queues nothing and returns the existing operations. The call  returns the download operations of the caller, including the new one. If no listed item of a group exists, the  call returns 404. The call returns 400 if the body cannot be read or an item of `fileConvertIds` has no `key` or  `value`. An empty `value` packs the file without conversion. Any other `value` must be Latin letters and  digits, with an optional leading dot. Otherwise the call returns 400.  Raises the `folder.downloaded` webhook for each listed folder or room when the job packs it, not for the folders inside. Raises the `file.downloaded` webhook for each listed file when the job packs it, not for the files inside listed folders.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/bulk-download/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **downloadRequestDto** | **DownloadRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    DownloadRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let downloadRequestDto: DownloadRequestDto; // (optional)

const { status, data } = await apiInstance.bulkDownload(
    downloadRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The download operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, an item of `fileConvertIds` has no `key` or `value` or has a non-empty `value` that is not Latin letters and digits with an optional leading dot, or a number in `folderIds`, `fileIds` or a `key` is not a 32-bit integer |  -  |
|**401** | The caller is not signed in and holds no external link |  -  |
|**403** | The caller can download none of the listed items that exist, counted separately for the portal\'s own items and for those on third-party accounts, or another download of theirs is still queued or running |  -  |
|**404** | None of the listed items exists, counted separately for the portal\'s own items and for those on third-party accounts |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **checkConversionStatus**
> ConversationResultArrayWrapper checkConversionStatus()

Returns the conversion status of a file as a list with one entry or none. With `start=true`, the call also  starts the conversion with the format from the portal settings and no password. Requires read access to the  file. Other callers get 403. With `start=true`, the call also requires the right to convert, which a room  manager and a content creator have. Without `start`, the call is read-only. With `start=true`, it queues work.  This is the call to poll after `PUT api/2.0/files/file/{fileId}/checkconversion`. Repeat it until `progress`  is 100 or the list is empty. Read the converted file from `file` and the reason of a failure from `error`. The  call returns a finished entry once and then deletes it. It deletes the entry of a stopped conversion a few  minutes later. So an empty list means the result was already returned, the conversion never started, or no  file has this id. If `fileId` is neither a number nor the id of a third-party file, the call returns 404.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/check-conversion-status/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fileId** | [**number**] | The file whose conversion is asked about. | defaults to undefined|
| **start** | [**boolean**] | Whether to start the conversion as well: `true` queues it with the default output format and no password,  `false` only reports what the portal already knows. | (optional) defaults to undefined|


### Return type

**ConversationResultArrayWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `fileId: string`.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let fileId: number; //The file whose conversion is asked about. (default to undefined)
let start: boolean; //Whether to start the conversion as well: `true` queues it with the default output format and no password,  `false` only reports what the portal already knows. (optional) (default to undefined)

const { status, data } = await apiInstance.checkConversionStatus(
    fileId,
    start
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The conversion entry of the file, or an empty list when the portal has none |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**403** | The caller cannot read the file, or, with `start=true`, may not convert it |  -  |
|**404** | The file id is neither a number nor the id of a file in a known third-party storage |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **checkMoveOrCopyBatchItems**
> FileEntryBaseArrayWrapper checkMoveOrCopyBatchItems()

Returns the listed files and folders that have a same-named item in `destFolderId`. Use it to settle name  clashes before a move or a copy. With `content` true, the call checks the content of each listed folder  instead of the folder. Requires the right to create content in the destination. Other callers get 403. The  call is read-only, though `PUT api/2.0/files/fileops/move` has the same path. An empty list means no clashes.  The call ignores `conflictResolveType`, encrypted files, and ids that do not exist. It checks only the listed  folders the caller can read. To check that the destination accepts the files, use  `GET api/2.0/files/fileops/checkdestfolder`. The call also returns 403 if the destination is an archived room,  a listed folder, or inside one. A file or a plain folder sent to the Rooms, Forms, or AI agents root also  returns 403. A plain folder sent to a knowledge folder or the archive also returns 403. A room sent anywhere  except the Rooms root or the archive also returns 403. If the destination does not exist, the call  returns 404. Without `destFolderId`, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-batch-items/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **returnSingleOperation** | [**boolean**] | Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list. | (optional) defaults to undefined|
| **folderIds** | **Array&lt;string&gt;** | The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list. | (optional) defaults to undefined|
| **fileIds** | **Array&lt;string&gt;** | The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list. | (optional) defaults to undefined|
| **destFolderId** | [**string**] | The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room. | (optional) defaults to undefined|
| **conflictResolveType** | **FileConflictResolveType** | What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash. | (optional) defaults to undefined|
| **deleteAfter** | [**boolean**] | Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them. | (optional) defaults to undefined|
| **content** | [**boolean**] | What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there. | (optional) defaults to undefined|
| **toFillOut** | [**boolean**] | Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected. | (optional) defaults to undefined|


### Return type

**FileEntryBaseArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let returnSingleOperation: boolean; //Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list. (optional) (default to undefined)
let folderIds: Array<string>; //The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list. (optional) (default to undefined)
let fileIds: Array<string>; //The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list. (optional) (default to undefined)
let destFolderId: string; //The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room. (optional) (default to undefined)
let conflictResolveType: FileConflictResolveType; //What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash. (optional) (default to undefined)
let deleteAfter: boolean; //Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them. (optional) (default to undefined)
let content: boolean; //What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there. (optional) (default to undefined)
let toFillOut: boolean; //Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected. (optional) (default to undefined)

const { status, data } = await apiInstance.checkMoveOrCopyBatchItems(
    returnSingleOperation,
    folderIds,
    fileIds,
    destFolderId,
    conflictResolveType,
    deleteAfter,
    content,
    toFillOut
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The listed items that already have a same-named entry in the destination folder |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | `destFolderId` is not given |  -  |
|**403** | The caller cannot create items in the destination folder, the destination is a listed folder or lies inside one, a file or a folder that is not a room is offered to the Rooms, Forms or AI agents section root, or a room is offered anywhere but the Rooms root or the archive |  -  |
|**404** | The destination folder does not exist |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **checkMoveOrCopyDestFolder**
> CheckDestFolderWrapper checkMoveOrCopyDestFolder()

Returns whether the destination folder accepts the listed files before a move or a copy. The call reads only  `fileIds` and `destFolderId` from the request. A form-filling room accepts only PDF forms. Every other folder  accepts every file. A file listed twice counts once. Requires the right to create content in the destination.  Other callers get 403. The call also returns 403 for an archived room and for the Rooms, Forms, and AI agents  section roots. The call is read-only. It does not look for name clashes. To find them, use  `GET api/2.0/files/fileops/move`. If the destination does not exist, the call returns 404. Without  `destFolderId`, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-dest-folder/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **returnSingleOperation** | [**boolean**] | Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list. | (optional) defaults to undefined|
| **folderIds** | **Array&lt;string&gt;** | The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list. | (optional) defaults to undefined|
| **fileIds** | **Array&lt;string&gt;** | The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list. | (optional) defaults to undefined|
| **destFolderId** | [**string**] | The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room. | (optional) defaults to undefined|
| **conflictResolveType** | **FileConflictResolveType** | What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash. | (optional) defaults to undefined|
| **deleteAfter** | [**boolean**] | Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them. | (optional) defaults to undefined|
| **content** | [**boolean**] | What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there. | (optional) defaults to undefined|
| **toFillOut** | [**boolean**] | Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected. | (optional) defaults to undefined|


### Return type

**CheckDestFolderWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let returnSingleOperation: boolean; //Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list. (optional) (default to undefined)
let folderIds: Array<string>; //The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list. (optional) (default to undefined)
let fileIds: Array<string>; //The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list. (optional) (default to undefined)
let destFolderId: string; //The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room. (optional) (default to undefined)
let conflictResolveType: FileConflictResolveType; //What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash. (optional) (default to undefined)
let deleteAfter: boolean; //Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them. (optional) (default to undefined)
let content: boolean; //What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there. (optional) (default to undefined)
let toFillOut: boolean; //Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected. (optional) (default to undefined)

const { status, data } = await apiInstance.checkMoveOrCopyDestFolder(
    returnSingleOperation,
    folderIds,
    fileIds,
    destFolderId,
    conflictResolveType,
    deleteAfter,
    content,
    toFillOut
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Whether the destination accepts all of the listed files, some of them or none, and which ones it accepts |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | `destFolderId` is not given |  -  |
|**403** | The caller cannot create items in the destination folder, or the destination is the Rooms, Forms or AI agents section root, which holds rooms only |  -  |
|**404** | The destination folder does not exist |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **copyBatchItems**
> FileOperationArrayWrapper copyBatchItems()

Starts a background job that copies files and folders into `destFolderId`. With `content` true, the call copies  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to copy every listed item. Other callers get 403. In a room, room managers and content creators can create  content. A room that forbids downloads denies copying to the Read role. Into an AI project, the right to chat  there is enough, and only files can be copied. Each copy is stored there as a new file, whatever  `conflictResolveType` says. A listed folder returns 403 there. A file that is neither a picture nor a document  with readable text returns 415. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. Its `files` and `folders` then name the copies. What a repeated  call does depends on `conflictResolveType`. With `Skip`, it skips clashing files, except encrypted files, rooms,  and copies into knowledge folders. With `Overwrite`, it adds a new version to each earlier copy of a file. With  `Duplicate`, it makes new copies under new names. The call returns the copy operations of the caller, including  the new one. An empty selection queues nothing and returns the existing operations. To find name clashes first,  use `GET api/2.0/files/fileops/move`. To check that the destination accepts the files, use `GET  api/2.0/files/fileops/checkdestfolder`. To move the items instead, use `PUT api/2.0/files/fileops/move`. The  call also returns 403 if the destination is inside a listed folder. A listed folder that would exceed a room or  user quota also returns 403. It also returns 403 if a file to overwrite is locked, open for editing, or not  editable by the caller. A file that is not a PDF form sent to a form-filling room also returns 403. A listed  file too large for a knowledge folder also returns 403. If the destination or a listed file or folder does not  exist, the call returns 404. The call returns 415 for a file format the portal does not accept for upload. It  also returns 415 for a format a knowledge folder cannot index. If a number in `folderIds` or `fileIds` is not a  32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every copied folder, and for its subfolders only within one storage. Raises the `room.copied` webhook for every listed room copied into its own section. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every copied file, and for files inside copied folders only within one storage.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-batch-items/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **batchRequestDto** | **BatchRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    BatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let batchRequestDto: BatchRequestDto; // (optional)

const { status, data } = await apiInstance.copyBatchItems(
    batchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The copy operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `folderIds` or `fileIds` is not a 32-bit integer |  -  |
|**403** | The caller cannot create items in the destination folder or, for an AI project, cannot chat in it, cannot copy one of the listed items, the destination is a listed folder or lies inside one, a folder is listed for an AI project, a listed folder would exceed the room or user quota, a file that is not a PDF form goes to a form-filling room, a file is too large for a knowledge folder, or a file to overwrite is locked, open for editing or cannot be edited by the caller |  -  |
|**404** | The destination folder, a listed file or a listed folder does not exist |  -  |
|**415** | A listed file has a format the portal does not accept for upload, one a knowledge folder cannot index, or, for an AI project, is neither a picture nor a document with readable text |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createUploadSession**
> ChunkedUploadSessionResultWrapper createUploadSession(sessionRequest)

Opens a chunked upload session for a file in the folder and returns it in a success envelope. This call is  deprecated. Use `POST api/2.0/files/{folderId}/session`, which returns the same session without the envelope.  No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Each  part is at most `chunkUploadSize` from `GET api/2.0/files/settings`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sessionRequest** | **SessionRequest**| The file the session is opened for, and how a clash with an existing name is settled. | |
| **folderId** | [**number**] | The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not. | defaults to undefined|


### Return type

**ChunkedUploadSessionResultWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `folderId: string` and the answer is **ThirdPartyChunkedUploadSessionResultWrapper**.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    SessionRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let folderId: number; //The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not. (default to undefined)
let sessionRequest: SessionRequest; //The file the session is opened for, and how a clash with an existing name is settled.

const { status, data } = await apiInstance.createUploadSession(
    folderId,
    sessionRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The created session, wrapped in the success envelope |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, has no `fileName`, `fileSize` is negative, the name of a file in a private room is not a lowercase UUID with an optional lowercase extension, a file going into an AI project is neither a picture nor a document with readable text, or, for a `fileSize` of `chunkUploadSize` or more, the Google Drive or OneDrive storage that holds the target folder has no free space left in its own account; free up space there and repeat the call |  -  |
|**402** | The declared `fileSize` exceeds the portal limit for chunked uploads or the size allowed in a knowledge folder |  -  |
|**403** | The caller cannot add content to the target folder or, for an AI project, cannot chat in it, the folder is a section root, a knowledge folder does not accept this format, a `relativePath` points into a knowledge folder, an instructions room or an AI project, or the file going into a private room is not marked `encrypted` |  -  |
|**404** | No folder with the specified ID |  -  |
|**415** | The installation restricts uploadable formats and the file extension is not among them |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createUploadSessionInFolder**
> ChunkedUploadSessionWrapper createUploadSessionInFolder(sessionRequest)

Opens a chunked upload session for a file in the folder and returns it. If `fileSize` is below  `chunkUploadSize` from `GET api/2.0/files/settings`, send the whole file in one  `POST api/2.0/files/{folderId}/session/{sessionId}`. That call stores the file and returns 201. For a larger  file, send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session-in-folder/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sessionRequest** | **SessionRequest**| The file the session is opened for, and how a clash with an existing name is settled. | |
| **folderId** | [**number**] | The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not. | defaults to undefined|


### Return type

**ChunkedUploadSessionWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `folderId: string` and the answer is **ThirdPartyChunkedUploadSessionWrapper**.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    SessionRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let folderId: number; //The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not. (default to undefined)
let sessionRequest: SessionRequest; //The file the session is opened for, and how a clash with an existing name is settled.

const { status, data } = await apiInstance.createUploadSessionInFolder(
    folderId,
    sessionRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The created upload session |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, has no `fileName`, `fileSize` is negative, the name of a file in a private room is not a lowercase UUID with an optional lowercase extension, a file going into an AI project is neither a picture nor a document with readable text, or, for a `fileSize` of `chunkUploadSize` or more, the Google Drive or OneDrive storage that holds the target folder has no free space left in its own account; free up space there and repeat the call |  -  |
|**402** | The declared `fileSize` exceeds the portal limit for chunked uploads or the size allowed in a knowledge folder |  -  |
|**403** | The caller cannot add content to the target folder or, for an AI project, cannot chat in it, the folder is a section root, a knowledge folder does not accept this format, a `relativePath` points into a knowledge folder, an instructions room or an AI project, or the file going into a private room is not marked `encrypted` |  -  |
|**404** | No folder with the specified ID |  -  |
|**415** | The installation restricts uploadable formats and the file extension is not among them |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteBatchItems**
> FileOperationArrayWrapper deleteBatchItems()

Starts a background job that deletes files and folders. With `immediately` false, the call moves them to the  Trash of the caller. With `immediately` true, it deletes them for good. It always deletes for good the items in  the Trash, in a private room, or on a third-party storage. The call deletes a folder with all its content.  Requires the right to delete each listed item. Other callers get 403. In a room, a room manager can delete any  item, and a content creator only their own. The call queues work, and a deletion for good cannot be undone.  Repeat `GET api/2.0/files/fileops` until `finished` is true. A failure on one item shows in `error`, not as a  status code. Do not repeat the call. A repeat deletes for good the items that the first call moved to the Trash.  It moves the items restored in the meantime to the Trash again. After a deletion for good, a repeated call  returns 404. The call returns the delete operations of the caller, including the new one. An empty selection  queues nothing and returns the existing operations. To empty the Trash, use `PUT  api/2.0/files/fileops/emptytrash`. The call also returns 403 if an item is locked by another user or open for  editing. It also returns 403 for a room when `immediately` is false. If a listed file or folder does not exist,  the call returns 404. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.trashed` webhook for every listed folder moved to the trash, not for the folders inside it. Raises the `folder.deleted` webhook instead for a listed folder deleted for good, not moved to the trash. Raises the `room.deleted` webhook for every listed room. Raises the `agent.deleted` webhook instead for a listed AI agent. Raises the `skillSet.deleted` webhook instead for a listed skill set. Raises the `knowledgeBase.deleted` webhook instead for a listed knowledge base. Raises the `file.trashed` webhook for every listed file moved to the trash, not for the files inside listed folders. Raises the `file.deleted` webhook instead for a listed file deleted for good, not moved to the trash.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-batch-items/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteBatchRequestDto** | **DeleteBatchRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    DeleteBatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let deleteBatchRequestDto: DeleteBatchRequestDto; // (optional)

const { status, data } = await apiInstance.deleteBatchItems(
    deleteBatchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The delete operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `folderIds` or `fileIds` is not a 32-bit integer |  -  |
|**403** | The caller does not have the rights to delete one of the listed items, one of them is locked by another user or open for editing, or a room is sent to Trash without `immediately` |  -  |
|**404** | A listed file or folder does not exist |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteFavoritesFromBody**
> BooleanWrapper deleteFavoritesFromBody()

Deletes the favorite marks of the calling account from files and folders. The entries themselves stay  unchanged and no longer appear in `GET api/2.0/files/@favorites`. Marks of other users stay. Any signed-in  user can call it. The call skips items without read access. The call changes data. You can repeat it with the  same body. It returns `true` even when it deletes nothing. The call reads only `fileIds` and `folderIds` from  the body. The route also accepts them as repeated query parameters, but only in a request without a body. To  delete the entries themselves, use `PUT api/2.0/files/fileops/delete`. To mark entries again, use  `POST api/2.0/files/favorites`. A numeric id that is not a 32-bit integer returns 400. If a string id points to  a storage account that is not connected, the call also returns 400. If it names an unknown storage type, the  call returns 404.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-favorites-from-body/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **baseBatchRequestDto** | **BaseBatchRequestDto**|  | |


### Return type

**BooleanWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    BaseBatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let baseBatchRequestDto: BaseBatchRequestDto; // (optional)

const { status, data } = await apiInstance.deleteFavoritesFromBody(
    baseBatchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Always true: the marks named in the request are gone or were never there |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, a numeric identifier is not a 32-bit integer, or a third-party identifier refers to a storage account that is not connected |  -  |
|**404** | A third-party identifier names a storage type the portal does not know |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteFileVersions**
> FileOperationArrayWrapper deleteFileVersions()

Starts a background job that deletes versions from the history of one file. The file stays with its other  versions. An empty `versions` list deletes the whole file instead. Requires the right to delete the file.  Other callers get 403. A DocSpace admin also gets 403 for a file in the personal documents of another user.  The call queues work, and deleted versions cannot be restored. Repeat `GET api/2.0/files/fileops` until  `finished` is true. A failure during the job shows in `error`, not as a status code. The call skips version  numbers that do not exist, so you can repeat it. The call returns the delete operations of the caller,  including the new one. To delete the file itself, use `PUT api/2.0/files/fileops/delete`. The call also  returns 403 if `versions` includes the current version. It also returns 403 if the file is locked, open for  editing, in an archived room, or in the Trash. If the file does not exist, the call returns 404. The call  returns 400 if the body cannot be read or has no `fileId` or `versions`.  Raises the `file.updated` webhook once for every removed version. Raises the `file.deleted` webhook instead when `versions` is empty, which deletes the whole file for good.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file-versions/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteVersionBatchRequestDto** | **DeleteVersionBatchRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    DeleteVersionBatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let deleteVersionBatchRequestDto: DeleteVersionBatchRequestDto; // (optional)

const { status, data } = await apiInstance.deleteFileVersions(
    deleteVersionBatchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The delete operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `fileId` or `versions` |  -  |
|**403** | The caller cannot delete the file, the file is locked by another user, open for editing, in an archived room or in Trash, or `versions` includes the current version |  -  |
|**404** | The file does not exist |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **duplicateBatchItems**
> FileOperationArrayWrapper duplicateBatchItems()

Starts a background job that copies each listed file and folder into the folder that holds it. A copy gets the  name of the original with a number added. The call copies a folder with its content. Requires the right to  create content in the folder that holds each item. Other callers get 403. In a room, a member with the Editing  or Read role also gets 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true.  Do not repeat the call. Each call adds one more copy of every item. The call returns the duplicate operations  of the caller, including the new one. An empty selection queues nothing and returns the existing operations.  To copy items to another folder, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 for an item  in an archived room or in the Trash. If a listed file or folder does not exist, the call returns 404. The call  returns 415 for a file format the portal does not accept for upload. If a number in `folderIds` or `fileIds` is  not a 32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every duplicated folder, the folders inside it included. Raises the `room.copied` webhook for every listed room. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every duplicated file, including the files inside duplicated folders and rooms.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/duplicate-batch-items/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **duplicateRequestDto** | **DuplicateRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    DuplicateRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let duplicateRequestDto: DuplicateRequestDto; // (optional)

const { status, data } = await apiInstance.duplicateBatchItems(
    duplicateRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The duplicate operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `folderIds` or `fileIds` is not a 32-bit integer |  -  |
|**403** | The caller cannot create items in the folder that holds one of the listed items, or cannot copy that item |  -  |
|**404** | A listed file or folder does not exist |  -  |
|**415** | A listed file has a format the portal does not accept for upload |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **emptyTrash**
> FileOperationArrayWrapper emptyTrash()

Starts a background job that deletes for good the content of the Trash of the caller. With `folderType`, the  call deletes only the items that came from sections or rooms of those types. Without it, the call empties the  whole Trash. Any signed-in user can call it. The call queues work, and the deletion cannot be undone. Repeat  `GET api/2.0/files/fileops` until `finished` is true. You can repeat the call. A repeat while a job of this  call still runs can show `error` for the items that job deleted. On an empty Trash, the call queues nothing and  returns the existing operations. The call returns the delete operations of the caller, including the new one.  To move items to the Trash, use `PUT api/2.0/files/fileops/delete`. If `folderType` is not a folder type, the  call returns 400.  Raises the `folder.deleted` webhook for every folder lying directly in the trash. Raises the `file.deleted` webhook for each file directly in the trash, not for the files inside trashed folders.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/empty-trash/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **single** | [**boolean**] | Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every delete operation that the caller has running or unread. | (optional) defaults to undefined|
| **folderType** | **Array<0 &#124; 1 &#124; 2 &#124; 3 &#124; 5 &#124; 6 &#124; 8 &#124; 10 &#124; 11 &#124; 12 &#124; 13 &#124; 14 &#124; 15 &#124; 16 &#124; 19 &#124; 20 &#124; 21 &#124; 22 &#124; 25 &#124; 26 &#124; 27 &#124; 28 &#124; 29 &#124; 30 &#124; 31 &#124; 32 &#124; 33 &#124; 34 &#124; 35 &#124; 36 &#124; 37 &#124; 38 &#124; 39 &#124; 40 &#124; 41 &#124; 42>** | Limits the sweep to the items whose original location was inside a section or a room of one of the named  types, leaving the rest of the Trash untouched; without the parameter the whole Trash is emptied. `5` covers  what was deleted from personal documents, `14` what was deleted from rooms. | (optional) defaults to undefined|


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let single: boolean; //Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every delete operation that the caller has running or unread. (optional) (default to undefined)
let folderType: Array<0 | 1 | 2 | 3 | 5 | 6 | 8 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 19 | 20 | 21 | 22 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42>; //Limits the sweep to the items whose original location was inside a section or a room of one of the named  types, leaving the rest of the Trash untouched; without the parameter the whole Trash is emptied. `5` covers  what was deleted from personal documents, `14` what was deleted from rooms. (optional) (default to undefined)

const { status, data } = await apiInstance.emptyTrash(
    single,
    folderType
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The delete operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | `folderType` holds a value that is not a folder type |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **finalizeSession**
> UploadSessionResponseWrapper finalizeSession()

Stores the file of a chunked upload session from its parts and closes the session. A session from  `POST api/2.0/files/file/{fileId}/edit_session` replaces the content of that file and keeps its version. A  session for a folder creates a file, or adds a new version to the file with the same name. A PDF form loses  its form-filling state. Only the user who opened the session can call it. Other callers get 403. The call  returns 201 with the file. It changes data and deletes the session with its parts. A repeated call returns 404. If the parts do not  add up to the size of the session, the call returns 400. Then send the missing parts and repeat the call. It  returns 402 if the file is over a quota or size limit. A missing, finalized, or expired session returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full Box, Dropbox or WebDAV storage, the call returns 400. The user has to free up  space there first.  Raises the `file.uploaded` webhook without `file.created`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/finalize-session/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **folderId** | [**number**] | The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id. | defaults to undefined|
| **sessionId** | [**string**] | The session to assemble, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own. | defaults to undefined|


### Return type

**UploadSessionResponseWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `folderId: string` and the answer is **ThirdPartyUploadSessionResponseWrapper**.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let folderId: number; //The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id. (default to undefined)
let sessionId: string; //The session to assemble, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own. (default to undefined)

const { status, data } = await apiInstance.finalizeSession(
    folderId,
    sessionId
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | The assembled file and the identifiers of the closed session |  -  |
|**400** | The parts received so far do not add up to the size the session was opened for, or the Box, Dropbox or WebDAV storage that holds the target folder has no free space left in its own account; free up space there and repeat the call |  -  |
|**402** | Storing the file would exceed a storage quota or size limit |  -  |
|**403** | The session was opened by another user, or a file that is not a PDF is stored in a form-filling room |  -  |
|**404** | No open session with the specified ID in this folder: it never existed, was finalized or aborted, has expired, or belongs to another folder |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getOperationStatuses**
> FileOperationArrayWrapper getOperationStatuses()

Returns the background file operations of the caller that still run or have an unread result. The list starts  with duplications, then moves and copies, deletions, downloads, mark-as-read jobs, and builder runs. Anyone  can call it without signing in. Each caller sees only their own operations. An anonymous caller sees the  operations of their external link session. This is the call to poll. Repeat it until `finished` is true. A  finished operation appears in one answer only, here or in the answer of the call that started it. So an empty  list means nothing is left to report, not that the work failed. An unknown `id` returns an empty list. To read  one kind of operation, use `GET api/2.0/files/fileops/{operationType}`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error. | (optional) defaults to undefined|


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let id: string; //The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error. (optional) (default to undefined)

const { status, data } = await apiInstance.getOperationStatuses(
    id
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The file operations of the caller that are still running or not yet read |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getOperationStatusesByType**
> FileOperationArrayWrapper getOperationStatusesByType()

Returns the background file operations of the caller of one kind, named by `operationType`. Anyone can call it  without signing in. Each caller sees only their own operations. As in `GET api/2.0/files/fileops`, a finished  operation appears in one answer and then leaves the list. A kind without a queue of its own, such as an import  or a conversion, returns an empty list. To read moves, use `GET api/2.0/files/fileops` and pick the move  records. The path `api/2.0/files/fileops/move` belongs to another operation. If `operationType` is not a known  kind, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses-by-type/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **operationType** | **FileOperationType** | The kind of operation the answer is limited to. Only the kinds that have a queue of their own ever carry  records — a copy, a deletion, a download, a mark-as-read and a duplication — and moves cannot be read through  this route at all, because its address belongs to another operation. | defaults to undefined|
| **id** | [**string**] | The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error. | (optional) defaults to undefined|


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let operationType: FileOperationType; //The kind of operation the answer is limited to. Only the kinds that have a queue of their own ever carry  records — a copy, a deletion, a download, a mark-as-read and a duplication — and moves cannot be read through  this route at all, because its address belongs to another operation. (default to undefined)
let id: string; //The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error. (optional) (default to undefined)

const { status, data } = await apiInstance.getOperationStatusesByType(
    operationType,
    id
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The operations of the caller that are of the requested kind |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | `operationType` is neither the number nor the name of an operation type |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **markAsRead**
> FileOperationArrayWrapper markAsRead()

Starts a background job that clears the new-item badges of files and folders for the caller. Marking a folder  also clears the badges of its content. Other members keep their badges. Any signed-in user can call it. The  call skips the items the caller cannot read and the ids that do not exist, without an error. The call queues  work. Repeat `GET api/2.0/files/fileops` until `finished` is true. You can repeat it with the same body. The  call returns the mark-as-read operations of the caller, including the new one. An empty selection queues  nothing and returns the existing operations. To see new items, use `GET api/2.0/files/{folderId}/news` for a  folder or `GET api/2.0/files/rooms/news` for rooms. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/mark-as-read/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **baseBatchRequestDto** | **BaseBatchRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    BaseBatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let baseBatchRequestDto: BaseBatchRequestDto; // (optional)

const { status, data } = await apiInstance.markAsRead(
    baseBatchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The mark-as-read operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `folderIds` or `fileIds` is not a 32-bit integer |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **moveBatchItems**
> FileOperationArrayWrapper moveBatchItems()

Starts a background job that moves files and folders into `destFolderId`. With `content` true, the call moves  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to remove the items from their source. Other callers get 403. In a room, room managers and content creators  have the right to create content. In a room, a content creator can move only the items they created. The call  queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true. What a repeated call does depends on  `conflictResolveType`. With `Skip`, it changes nothing. With `Overwrite`, it adds to each listed file a new  version of itself. With `Duplicate`, it gives each listed folder a new name and a new id. The call returns the  move operations of the caller, including the new one. An empty selection queues nothing and returns the  existing operations. A room can move only between the Rooms section and the archive. Moving into an AI project  returns 403. To archive a room, use  `PUT api/2.0/files/rooms/{id}/archive`. To find name clashes first, use `GET api/2.0/files/fileops/move`. To  check that the destination accepts the files, use `GET api/2.0/files/fileops/checkdestfolder`. To keep the  originals, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 if the destination is inside a  listed folder. A listed folder that would exceed a room or user quota also returns 403. It also returns 403 if  a listed file is locked or open for editing. A file open for editing inside a listed folder also returns 403.  A file to overwrite that is locked, open for editing, or not editable by the caller also returns 403. A file  that is not a PDF form sent to a form-filling room also returns 403. A folder or several files moved into a  form-filling room from outside also return 403. A listed file too large for a knowledge folder also returns  403. If the destination or a listed file or folder does not exist, the call returns 404. The call returns 415  for a file format the portal does not accept for upload. It also returns 415 for a format a knowledge folder  cannot index. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.moved` webhook for each listed folder, and for subfolders of a merged folder. Raises the `folder.copied` webhook instead for a listed folder merged into an existing one. Raises the `folder.restored` webhook instead for a folder moved out of the trash. Raises the `room.archived` webhook for every listed room moved to the archive. Raises the `room.restored` webhook for every listed room moved out of the archive. Raises the `file.moved` webhook for each listed file, and for files of merged folders. Raises the `file.restored` webhook instead for a file moved out of the trash.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/move-batch-items/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **batchRequestDto** | **BatchRequestDto**|  | |


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    BatchRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let batchRequestDto: BatchRequestDto; // (optional)

const { status, data } = await apiInstance.moveBatchItems(
    batchRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The move operations of the caller, the one just queued included |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read, or a number in `folderIds` or `fileIds` is not a 32-bit integer |  -  |
|**403** | The caller cannot create items in the destination folder or cannot take one of the items out of its source, the destination is an AI project, a listed folder or lies inside one, a folder or several files are moved into a form-filling room from outside it, a listed folder would exceed the room or user quota, a file that is not a PDF form goes to a form-filling room, a file is too large for a knowledge folder, a listed file is locked or open for editing, a file inside a listed folder is open for editing, or a file to overwrite is locked, open for editing or cannot be edited by the caller |  -  |
|**404** | The destination folder, a listed file or a listed folder does not exist |  -  |
|**415** | A listed file has a format the portal does not accept for upload, or one a knowledge folder cannot index |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **startFileConversion**
> ConversationResultArrayWrapper startFileConversion()

Starts the conversion of a file into an editable format and returns the conversion entry to poll. You can omit  the whole body. If `outputType` is empty, the call uses the default format for the type of the file. With  `createNewIfExist=true`, the call creates a new file beside the source. With `false`, the default, it replaces  the converted file that already exists. With `sync=true`, the call converts within the request and returns the  finished result. Use it only for small documents. Requires the right to convert the file, which a room manager  and a content creator have. Other callers get 403. Without `sync`, the call queues work. While a queued  conversion runs, a repeated call without `sync` queues nothing. Otherwise, each call converts the file again.  After this call, repeat `GET api/2.0/files/file/{fileId}/checkconversion` until `progress` is 100. Then read the  converted file from `file`. If the format needs no conversion, the call queues nothing and returns the current  status. For a file that needs conversion, an `outputType` it cannot convert to returns 400. To save a PDF copy  in another folder, use `POST api/2.0/files/file/{id}/saveaspdf`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/start-file-conversion/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **checkConversionRequestDto** | **CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto**| The parameters of the conversion. The whole body may be omitted, in which case the defaults of the portal  apply. | |
| **fileId** | [**number**] | The file to convert. | defaults to undefined|


### Return type

**ConversationResultArrayWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `fileId: string` `checkConversionRequestDto: ThirdPartyCheckConversionRequestDto`.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    CheckConversionRequestDto
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let fileId: number; //The file to convert. (default to undefined)
let checkConversionRequestDto: CheckConversionRequestDto; //The parameters of the conversion. The whole body may be omitted, in which case the defaults of the portal  apply. (optional)

const { status, data } = await apiInstance.startFileConversion(
    fileId,
    checkConversionRequestDto
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The conversion entry to poll, or the finished result when the conversion is synchronous |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | `outputType` names a format the portal cannot convert this file to |  -  |
|**403** | The caller may not convert the file |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **terminateTasks**
> FileOperationArrayWrapper terminateTasks()

Cancels a background file operation of the caller and returns the operations that are left. Without `id`, the  call cancels every running operation of the caller. Anyone can call it without signing in. A caller can cancel  only their own operations. An anonymous caller reaches only the operations of their external link session. The  call stops the job but does not undo it. Items already copied, moved, or deleted stay that way. You can repeat  the call. An unknown `id` cancels nothing and is not an error. The answer is usually empty. After the job  stops, `GET api/2.0/files/fileops` lists it once, finished, with the status `Canceled`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tasks/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The operation to cancel, as returned in `id` when it was started. A call that leaves the route segment out  cancels every operation of the caller, and an id that is not among their operations cancels nothing without  being an error. | defaults to undefined|


### Return type

**FileOperationArrayWrapper**

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let id: string; //The operation to cancel, as returned in `id` when it was started. A call that leaves the route segment out  cancels every operation of the caller, and an id that is not among their operations cancels nothing without  being an error. (default to undefined)

const { status, data } = await apiInstance.terminateTasks(
    id
);
```

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The operations of the caller that are left after the cancellation |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**400** | Bad Request. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateFileComment**
> StringWrapper updateFileComment(updateCommentRequest)

Changes the comment of one version of a file and returns the stored comment. An empty comment clears it.  Requires the right to change the version history, which a room manager and a content creator have. Other  callers get 403, including an editor of another user\'s file. The call changes data, and you can repeat it with  the same body. If the version does not exist, the call returns 400. If no file has this id, the call  returns 404. A file that another user locked or a file in the trash also returns 403. An encrypted file of a  private room returns 403 for every caller. To read the comments of all versions, use  `GET api/2.0/files/file/{fileId}/edit/history`.  Raises the `file.updated` webhook.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-comment/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateCommentRequest** | **UpdateCommentRequest**| The version and the comment to store on it. | |
| **fileId** | [**number**] | The file whose version comment is replaced. | defaults to undefined|


### Return type

**StringWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `fileId: string`.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration,
    UpdateCommentRequest
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let fileId: number; //The file whose version comment is replaced. (default to undefined)
let updateCommentRequest: UpdateCommentRequest; //The version and the comment to store on it.

const { status, data } = await apiInstance.updateFileComment(
    fileId,
    updateCommentRequest
);
```

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The comment as it was stored |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request body cannot be read or has no `version`, the version is below 1 or does not exist, or the comment is longer than 255 characters |  -  |
|**403** | The caller may not change the version history of the file, the file is locked by somebody else, or it is an encrypted file of a private room |  -  |
|**404** | The file id resolves to nothing |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **uploadAsyncSession**
> ChunkedUploadSessionWrapper uploadAsyncSession()

Uploads one part of a file to a chunked upload session under the number in `chunkNumber`. The session keeps  parts by number. So you can resend a failed part with the same number. Without `chunkNumber`, the call numbers  parts in the order they arrive. Split the file into parts of at most `chunkUploadSize` from  `GET api/2.0/files/settings`. Only the user who opened the session can call it. Other callers get 403. The  call ignores the folder in the path. It changes data. With `chunkNumber`, a repeated part replaces the part with that number. Without  it, the session stores a repeated part as the next part. Then the file has that part twice, or the session  never stores the file. The call returns the session, not the file. After the last part, store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. A session below `chunkUploadSize` stores the file  on this call but still needs that call. In such a session, each repeated call stores the file again and adds a  version. A session from `POST api/2.0/files/file/{fileId}/edit_session` keeps the version instead. To store the  file with the last part, use `POST api/2.0/files/{folderId}/session/{sessionId}`. The call returns 400 if the  request has no `File` part, or `chunkNumber` is below 1. It returns 402 if the part is over `chunkUploadSize`,  or the file is over a quota or size limit. If the session does not exist, is finalized, or has expired, the  call returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-async-session/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **folderId** | [**number**] | The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id. | defaults to undefined|
| **sessionId** | [**string**] | The session this part belongs to, as returned in `id` when it was created; a 32-character hexadecimal string. | defaults to undefined|
| **chunkNumber** | [**number**] | The position of this part in the file, counted from 1. Sending the same number again replaces that part  instead of adding one, which is how a failed part is retried; leaving the number out makes the server count  the parts itself. | (optional) defaults to undefined|
| **file** | [**File**] | The part of the file to store, sent as the multipart field of the same name. It is kept under the number given  beside it, and a part larger than the portal chunk size is refused. | (optional) defaults to undefined|


### Return type

**ChunkedUploadSessionWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `folderId: string` and the answer is **ThirdPartyChunkedUploadSessionWrapper**.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let folderId: number; //The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id. (default to undefined)
let sessionId: string; //The session this part belongs to, as returned in `id` when it was created; a 32-character hexadecimal string. (default to undefined)
let chunkNumber: number; //The position of this part in the file, counted from 1. Sending the same number again replaces that part  instead of adding one, which is how a failed part is retried; leaving the number out makes the server count  the parts itself. (optional) (default to undefined)
let file: File; //The part of the file to store, sent as the multipart field of the same name. It is kept under the number given  beside it, and a part larger than the portal chunk size is refused. (optional) (default to undefined)

const { status, data } = await apiInstance.uploadAsyncSession(
    folderId,
    sessionId,
    chunkNumber,
    file
);
```

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The session with its progress after the part was stored |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**400** | The request has no `File` part, or `chunkNumber` is 0 or negative, or the connected storage other than SharePoint that holds the target folder has no free space left in its own account; free up space there and repeat the call |  -  |
|**402** | The part is larger than `chunkUploadSize`, or a session below that size would exceed a storage quota or size limit when storing the file |  -  |
|**403** | The session was opened by another user, or a session below `chunkUploadSize` stores a file that is not a PDF in a form-filling room |  -  |
|**404** | No open session with the specified ID in this folder: it never existed, was finalized or aborted, has expired, or belongs to another folder |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **uploadSession**
> UploadSessionResponseWrapper uploadSession()

Uploads the next part of a file to a chunked upload session. Send the part as the multipart `File` field. The  call adds parts in the order they arrive. Do not send two parts to one session at the same time. Only the user  who opened the session can call it. Other callers get 403. The call finds the session by its ID and ignores the  folder in the path.  The call changes data. Do not repeat a part. The session stores a repeated part as the next part. Then the file  has that part twice, or the session never stores the file. While bytes are missing, the response has `uploaded`  false. When the parts reach the size of the session, the call stores the file. It then returns 201, `uploaded`  true, and the file in `file`. A session below `chunkUploadSize` from `GET api/2.0/files/settings` stores the  file on the first call. It needs no `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. After the call  that stores the file, a repeated call returns 404. The call returns 400 if the request has no `File` part. It  returns 402 if the part is over `chunkUploadSize`, or the file is over a quota or size limit. If the session  does not exist, is finalized, or has expired, the call returns 404. If the file is not a PDF and the room is a  form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.  Raises the `file.uploaded` webhook on the request that completes the upload, without `file.created`.

For more information, see [api.onlyoffice.com](https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-session/).

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **folderId** | [**number**] | The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id. | defaults to undefined|
| **sessionId** | [**string**] | The session this part belongs to, as returned in `id` when it was created; the parts of one session must be  sent one after another, not in parallel. | defaults to undefined|
| **file** | [**File**] | The next part of the file, sent as the multipart field of the same name. Parts are appended in the order they  arrive, and a part larger than the portal chunk size is refused. | (optional) defaults to undefined|


### Return type

**UploadSessionResponseWrapper**

### Third-party storage

The same method serves an entry in a connected third-party storage, whose identifier is a string such as `sbox-42`: pass `folderId: string` and the answer is **ThirdPartyUploadSessionResponseWrapper**.

### Authorization

[Basic](../README.md#Basic), [OAuth2](../README.md#OAuth2), [ApiKeyBearer](../README.md#ApiKeyBearer), [asc_auth_key](../README.md#asc_auth_key), [Bearer](../README.md#Bearer), [OpenId](../README.md#OpenId)

### Example

```typescript
import {
    FilesOperationsApi,
    Configuration
} from '@onlyoffice/docspace-api-sdk';

const configuration = new Configuration();
const apiInstance = new FilesOperationsApi(configuration);

let folderId: number; //The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id. (default to undefined)
let sessionId: string; //The session this part belongs to, as returned in `id` when it was created; the parts of one session must be  sent one after another, not in parallel. (default to undefined)
let file: File; //The next part of the file, sent as the multipart field of the same name. Parts are appended in the order they  arrive, and a part larger than the portal chunk size is refused. (optional) (default to undefined)

const { status, data } = await apiInstance.uploadSession(
    folderId,
    sessionId,
    file
);
```

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | The part is stored and bytes are still missing; `uploaded` is false |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
|**201** | The last part has arrived and the file is stored; `uploaded` is true and `file` holds the file |  -  |
|**400** | The request has no `File` part, or the connected storage other than SharePoint that holds the target folder has no free space left in its own account; free up space there and repeat the call |  -  |
|**402** | The part is larger than `chunkUploadSize`, or storing the file would exceed a storage quota or size limit |  -  |
|**403** | The session was opened by another user, or a file that is not a PDF is stored in a form-filling room |  -  |
|**404** | No open session with the specified ID in this folder: it never existed, was finalized or aborted, has expired, or belongs to another folder |  -  |
|**401** | Unauthorized |  -  |
|**429** | Too Many Requests. |  * Retry-After -  <br>  |
|**500** | Internal Server Error. |  -  |
|**502** | Bad Gateway. Returned by the server when a service it depends on fails, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |
|**503** | Service Unavailable. Returned by the server, with a Retry-After header, when another request holds the same data, or by the reverse proxy; a response from the proxy may have an HTML body and not JSON. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

