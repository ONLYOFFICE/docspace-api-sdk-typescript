/**
 *
 * (c) Copyright Ascensio System SIA 2026
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 */
import type { Configuration } from '../../configuration';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import globalAxios from 'axios';
// Some imports not used depending on template conditions
// @ts-ignore
import { DUMMY_BASE_URL, assertParamExists, setApiKeyToObject, setBasicAuthToObject, setBearerAuthToObject, setOAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '../../common';
// @ts-ignore
import { BASE_PATH, COLLECTION_FORMATS, type RequestArgs, BaseAPI, RequiredError, operationServerMap } from '../../base';
// @ts-ignore
import type { BaseBatchRequestDto } from '../../models';
// @ts-ignore
import type { BatchRequestDto } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { CheckConversionRequestDto } from '../../models';
// @ts-ignore
import type { CheckDestFolderWrapper } from '../../models';
// @ts-ignore
import type { ChunkedUploadSessionResultWrapper } from '../../models';
// @ts-ignore
import type { ChunkedUploadSessionWrapper } from '../../models';
// @ts-ignore
import type { ConversationResultArrayWrapper } from '../../models';
// @ts-ignore
import type { DeleteBatchRequestDto } from '../../models';
// @ts-ignore
import type { DeleteVersionBatchRequestDto } from '../../models';
// @ts-ignore
import type { DownloadRequestDto } from '../../models';
// @ts-ignore
import type { DuplicateRequestDto } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { FileConflictResolveType } from '../../models';
// @ts-ignore
import type { FileEntryBaseArrayWrapper } from '../../models';
// @ts-ignore
import type { FileOperationArrayWrapper } from '../../models';
// @ts-ignore
import type { FileOperationType } from '../../models';
// @ts-ignore
import type { SessionRequest } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyCheckConversionRequestDto } from '../../models';
// @ts-ignore
import type { ThirdPartyChunkedUploadSessionResultWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyChunkedUploadSessionWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyUploadSessionResponseWrapper } from '../../models';
// @ts-ignore
import type { UpdateCommentRequest } from '../../models';
// @ts-ignore
import type { UploadSessionResponseWrapper } from '../../models';
/**
 * OperationsApi - axios parameter creator
 * @export
 */
export const OperationsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Deletes a chunked upload session and the parts it has received. The file does not appear in the folder. Only  the account that opened the session can delete it. Other callers get 403. The call cannot be undone, and a  repeated call returns 404. The call returns 404 if the session does not exist, is finalized, has expired, or  was opened for another folder. The response has no body. A session expires 12 hours after it opens or gets its  last part. So an abandoned upload needs no call.
         * @summary Abort an upload session
         * @param {string} sessionId The session to cancel, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own.
         * @param {number | string} folderId The folder the session was opened against. Take it from the path the session was created on.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for abortUploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/abort-upload-session/
         */
        abortUploadSession: async (sessionId: string, folderId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'sessionId' is not null or undefined
            assertParamExists('abortUploadSession', 'sessionId', sessionId)
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('abortUploadSession', 'folderId', folderId)

            const localVarPath = `/api/2.0/files/{folderId}/session/{sessionId}`
                .replace(`{${"sessionId"}}`, encodeURIComponent(String(sessionId)))
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'DELETE', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Marks files and folders as favorites of the calling account. Other users do not see the mark, and the entries  stay where they are. Any signed-in user can call it. The call skips unknown ids and items without read access.  It also skips private rooms, their folders and their encrypted files. The call changes data. You can repeat it  with the same body, and a marked item stays listed once. It returns `true` even when it marks nothing. To see  the result, use `GET api/2.0/files/@favorites`. A marked entry in the trash is not listed there until it is  restored. The call reads only `fileIds` and `folderIds` from the body. To delete marks, use `DELETE  api/2.0/files/favorites`. To mark one file, use `GET api/2.0/files/favorites/{fileId}`. A numeric id that is not  a 32-bit integer returns 400. If a string id points to a storage account that is not connected, the call also  returns 400. If it names an unknown storage type, the call returns 404.
         * @summary Add favorite files and folders
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addFavorites operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-favorites/
         */
        addFavorites: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/favorites`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(baseBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that packs files and folders into one archive. The call converts the files of  `fileConvertIds` before it packs them. Requires the right to download the listed items. If the caller can  download none of them, the call returns 403. A room that forbids downloads denies this right to the Read role.  The settings of an external link can deny it too. The call checks the portal\'s own items and the items on  third-party storage as two separate groups. Each group with listed items needs one item the caller can  download. The archive skips the items the caller cannot download and the ids that do not exist. A caller who  is not signed in needs an external link to the items. Without one, the call returns 401. The call queues work.  Repeat `GET api/2.0/files/fileops` until `finished` is true. Then take the archive address from `url`. Do not  repeat the call while the job runs. Until it ends, each call of the same caller returns 403, even with an empty  selection. At other times, an empty selection queues nothing and returns the existing operations. The call  returns the download operations of the caller, including the new one. If no listed item of a group exists, the  call returns 404. The call returns 400 if the body cannot be read or an item of `fileConvertIds` has no `key` or  `value`. An empty `value` packs the file without conversion. Any other `value` must be Latin letters and  digits, with an optional leading dot. Otherwise the call returns 400.  Raises the `folder.downloaded` webhook for each listed folder or room when the job packs it, not for the folders inside. Raises the `file.downloaded` webhook for each listed file when the job packs it, not for the files inside listed folders.
         * @summary Bulk download
         * @param {DownloadRequestDto} [downloadRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for bulkDownload operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/bulk-download/
         */
        bulkDownload: async (downloadRequestDto?: DownloadRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/bulkdownload`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(downloadRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the conversion status of a file as a list with one entry or none. With `start=true`, the call also  starts the conversion with the format from the portal settings and no password. Requires read access to the  file. Other callers get 403. With `start=true`, the call also requires the right to convert, which a room  manager and a content creator have. Without `start`, the call is read-only. With `start=true`, it queues work.  This is the call to poll after `PUT api/2.0/files/file/{fileId}/checkconversion`. Repeat it until `progress`  is 100 or the list is empty. Read the converted file from `file` and the reason of a failure from `error`. The  call returns a finished entry once and then deletes it. It deletes the entry of a stopped conversion a few  minutes later. So an empty list means the result was already returned, the conversion never started, or no  file has this id. If `fileId` is neither a number nor the id of a third-party file, the call returns 404.
         * @summary Get conversion status
         * @param {number | string} fileId The file whose conversion is asked about.
         * @param {boolean} [start] Whether to start the conversion as well: `true` queues it with the default output format and no password,  `false` only reports what the portal already knows.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkConversionStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-conversion-status/
         */
        checkConversionStatus: async (fileId: number | string, start?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('checkConversionStatus', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/checkconversion`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (start !== undefined) {
                localVarQueryParameter['start'] = start;
            }


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the listed files and folders that have a same-named item in `destFolderId`. Use it to settle name  clashes before a move or a copy. With `content` true, the call checks the content of each listed folder  instead of the folder. Requires the right to create content in the destination. Other callers get 403. The  call is read-only, though `PUT api/2.0/files/fileops/move` has the same path. An empty list means no clashes.  The call ignores `conflictResolveType`, encrypted files, and ids that do not exist. It checks only the listed  folders the caller can read. To check that the destination accepts the files, use  `GET api/2.0/files/fileops/checkdestfolder`. The call also returns 403 if the destination is an archived room,  a listed folder, or inside one. A file or a plain folder sent to the Rooms, Forms, or AI agents root also  returns 403. A plain folder sent to a knowledge folder or the archive also returns 403. A room sent anywhere  except the Rooms root or the archive also returns 403. If the destination does not exist, the call  returns 404. Without `destFolderId`, the call returns 400.
         * @summary Check move or copy conflicts
         * @param {boolean} [returnSingleOperation] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
         * @param {Array<string> | null} [folderIds] The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list.
         * @param {Array<string> | null} [fileIds] The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list.
         * @param {string} [destFolderId] The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room.
         * @param {FileConflictResolveType} [conflictResolveType] What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash.
         * @param {boolean} [deleteAfter] Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them.
         * @param {boolean} [content] What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there.
         * @param {boolean} [toFillOut] Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkMoveOrCopyBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-batch-items/
         */
        checkMoveOrCopyBatchItems: async (returnSingleOperation?: boolean, folderIds?: Array<string> | null, fileIds?: Array<string> | null, destFolderId?: string, conflictResolveType?: FileConflictResolveType, deleteAfter?: boolean, content?: boolean, toFillOut?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/move`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (returnSingleOperation !== undefined) {
                localVarQueryParameter['returnSingleOperation'] = returnSingleOperation;
            }

            if (folderIds) {
                localVarQueryParameter['folderIds'] = folderIds;
            }

            if (fileIds) {
                localVarQueryParameter['fileIds'] = fileIds;
            }

            if (destFolderId !== undefined) {
                localVarQueryParameter['destFolderId'] = destFolderId;
            }

            if (conflictResolveType !== undefined) {
                localVarQueryParameter['conflictResolveType'] = conflictResolveType;
            }

            if (deleteAfter !== undefined) {
                localVarQueryParameter['deleteAfter'] = deleteAfter;
            }

            if (content !== undefined) {
                localVarQueryParameter['content'] = content;
            }

            if (toFillOut !== undefined) {
                localVarQueryParameter['toFillOut'] = toFillOut;
            }


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns whether the destination folder accepts the listed files before a move or a copy. The call reads only  `fileIds` and `destFolderId` from the request. A form-filling room accepts only PDF forms. Every other folder  accepts every file. A file listed twice counts once. Requires the right to create content in the destination.  Other callers get 403. The call also returns 403 for an archived room and for the Rooms, Forms, and AI agents  section roots. The call is read-only. It does not look for name clashes. To find them, use  `GET api/2.0/files/fileops/move`. If the destination does not exist, the call returns 404. Without  `destFolderId`, the call returns 400.
         * @summary Check the destination folder
         * @param {boolean} [returnSingleOperation] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
         * @param {Array<string> | null} [folderIds] The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list.
         * @param {Array<string> | null} [fileIds] The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list.
         * @param {string} [destFolderId] The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room.
         * @param {FileConflictResolveType} [conflictResolveType] What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash.
         * @param {boolean} [deleteAfter] Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them.
         * @param {boolean} [content] What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there.
         * @param {boolean} [toFillOut] Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkMoveOrCopyDestFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-dest-folder/
         */
        checkMoveOrCopyDestFolder: async (returnSingleOperation?: boolean, folderIds?: Array<string> | null, fileIds?: Array<string> | null, destFolderId?: string, conflictResolveType?: FileConflictResolveType, deleteAfter?: boolean, content?: boolean, toFillOut?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/checkdestfolder`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (returnSingleOperation !== undefined) {
                localVarQueryParameter['returnSingleOperation'] = returnSingleOperation;
            }

            if (folderIds) {
                localVarQueryParameter['folderIds'] = folderIds;
            }

            if (fileIds) {
                localVarQueryParameter['fileIds'] = fileIds;
            }

            if (destFolderId !== undefined) {
                localVarQueryParameter['destFolderId'] = destFolderId;
            }

            if (conflictResolveType !== undefined) {
                localVarQueryParameter['conflictResolveType'] = conflictResolveType;
            }

            if (deleteAfter !== undefined) {
                localVarQueryParameter['deleteAfter'] = deleteAfter;
            }

            if (content !== undefined) {
                localVarQueryParameter['content'] = content;
            }

            if (toFillOut !== undefined) {
                localVarQueryParameter['toFillOut'] = toFillOut;
            }


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that copies files and folders into `destFolderId`. With `content` true, the call copies  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to copy every listed item. Other callers get 403. In a room, room managers and content creators can create  content. A room that forbids downloads denies copying to the Read role. Into an AI project, the right to chat  there is enough, and only files can be copied. Each copy is stored there as a new file, whatever  `conflictResolveType` says. A listed folder returns 403 there. A file that is neither a picture nor a document  with readable text returns 415. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. Its `files` and `folders` then name the copies. What a repeated  call does depends on `conflictResolveType`. With `Skip`, it skips clashing files, except encrypted files, rooms,  and copies into knowledge folders. With `Overwrite`, it adds a new version to each earlier copy of a file. With  `Duplicate`, it makes new copies under new names. The call returns the copy operations of the caller, including  the new one. An empty selection queues nothing and returns the existing operations. To find name clashes first,  use `GET api/2.0/files/fileops/move`. To check that the destination accepts the files, use `GET  api/2.0/files/fileops/checkdestfolder`. To move the items instead, use `PUT api/2.0/files/fileops/move`. The  call also returns 403 if the destination is inside a listed folder. A listed folder that would exceed a room or  user quota also returns 403. It also returns 403 if a file to overwrite is locked, open for editing, or not  editable by the caller. A file that is not a PDF form sent to a form-filling room also returns 403. A listed  file too large for a knowledge folder also returns 403. If the destination or a listed file or folder does not  exist, the call returns 404. The call returns 415 for a file format the portal does not accept for upload. It  also returns 415 for a format a knowledge folder cannot index. If a number in `folderIds` or `fileIds` is not a  32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every copied folder, and for its subfolders only within one storage. Raises the `room.copied` webhook for every listed room copied into its own section. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every copied file, and for files inside copied folders only within one storage.
         * @summary Copy files and folders
         * @param {BatchRequestDto} [batchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for copyBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-batch-items/
         */
        copyBatchItems: async (batchRequestDto?: BatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/copy`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(batchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Opens a chunked upload session for a file in the folder and returns it in a success envelope. This call is  deprecated. Use `POST api/2.0/files/{folderId}/session`, which returns the same session without the envelope.  No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Each  part is at most `chunkUploadSize` from `GET api/2.0/files/settings`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Chunked upload
         * @param {number | string} folderId The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not.
         * @param {SessionRequest} sessionRequest The file the session is opened for, and how a clash with an existing name is settled.
         * @param {*} [options] Override http request option.
         * @deprecated
         * @throws {RequiredError}
         * REST API Reference for createUploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session/
         */
        createUploadSession: async (folderId: number | string, sessionRequest: SessionRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('createUploadSession', 'folderId', folderId)
            // verify required parameter 'sessionRequest' is not null or undefined
            assertParamExists('createUploadSession', 'sessionRequest', sessionRequest)

            const localVarPath = `/api/2.0/files/{folderId}/upload/create_session`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(sessionRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Opens a chunked upload session for a file in the folder and returns it. If `fileSize` is below  `chunkUploadSize` from `GET api/2.0/files/settings`, send the whole file in one  `POST api/2.0/files/{folderId}/session/{sessionId}`. That call stores the file and returns 201. For a larger  file, send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Create an upload session
         * @param {number | string} folderId The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not.
         * @param {SessionRequest} sessionRequest The file the session is opened for, and how a clash with an existing name is settled.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createUploadSessionInFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session-in-folder/
         */
        createUploadSessionInFolder: async (folderId: number | string, sessionRequest: SessionRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('createUploadSessionInFolder', 'folderId', folderId)
            // verify required parameter 'sessionRequest' is not null or undefined
            assertParamExists('createUploadSessionInFolder', 'sessionRequest', sessionRequest)

            const localVarPath = `/api/2.0/files/{folderId}/session`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(sessionRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that deletes files and folders. With `immediately` false, the call moves them to the  Trash of the caller. With `immediately` true, it deletes them for good. It always deletes for good the items in  the Trash, in a private room, or on a third-party storage. The call deletes a folder with all its content.  Requires the right to delete each listed item. Other callers get 403. In a room, a room manager can delete any  item, and a content creator only their own. The call queues work, and a deletion for good cannot be undone.  Repeat `GET api/2.0/files/fileops` until `finished` is true. A failure on one item shows in `error`, not as a  status code. Do not repeat the call. A repeat deletes for good the items that the first call moved to the Trash.  It moves the items restored in the meantime to the Trash again. After a deletion for good, a repeated call  returns 404. The call returns the delete operations of the caller, including the new one. An empty selection  queues nothing and returns the existing operations. To empty the Trash, use `PUT  api/2.0/files/fileops/emptytrash`. The call also returns 403 if an item is locked by another user or open for  editing. It also returns 403 for a room when `immediately` is false. If a listed file or folder does not exist,  the call returns 404. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.trashed` webhook for every listed folder moved to the trash, not for the folders inside it. Raises the `folder.deleted` webhook instead for a listed folder deleted for good, not moved to the trash. Raises the `room.deleted` webhook for every listed room. Raises the `agent.deleted` webhook instead for a listed AI agent. Raises the `skillSet.deleted` webhook instead for a listed skill set. Raises the `knowledgeBase.deleted` webhook instead for a listed knowledge base. Raises the `file.trashed` webhook for every listed file moved to the trash, not for the files inside listed folders. Raises the `file.deleted` webhook instead for a listed file deleted for good, not moved to the trash.
         * @summary Delete files and folders
         * @param {DeleteBatchRequestDto} [deleteBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-batch-items/
         */
        deleteBatchItems: async (deleteBatchRequestDto?: DeleteBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/delete`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(deleteBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes the favorite marks of the calling account from files and folders. The entries themselves stay  unchanged and no longer appear in `GET api/2.0/files/@favorites`. Marks of other users stay. Any signed-in  user can call it. The call skips items without read access. The call changes data. You can repeat it with the  same body. It returns `true` even when it deletes nothing. The call reads only `fileIds` and `folderIds` from  the body. The route also accepts them as repeated query parameters, but only in a request without a body. To  delete the entries themselves, use `PUT api/2.0/files/fileops/delete`. To mark entries again, use  `POST api/2.0/files/favorites`. A numeric id that is not a 32-bit integer returns 400. If a string id points to  a storage account that is not connected, the call also returns 400. If it names an unknown storage type, the  call returns 404.
         * @summary Delete favorite files and folders
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteFavoritesFromBody operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-favorites-from-body/
         */
        deleteFavoritesFromBody: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/favorites`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'DELETE', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(baseBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that deletes versions from the history of one file. The file stays with its other  versions. An empty `versions` list deletes the whole file instead. Requires the right to delete the file.  Other callers get 403. A DocSpace admin also gets 403 for a file in the personal documents of another user.  The call queues work, and deleted versions cannot be restored. Repeat `GET api/2.0/files/fileops` until  `finished` is true. A failure during the job shows in `error`, not as a status code. The call skips version  numbers that do not exist, so you can repeat it. The call returns the delete operations of the caller,  including the new one. To delete the file itself, use `PUT api/2.0/files/fileops/delete`. The call also  returns 403 if `versions` includes the current version. It also returns 403 if the file is locked, open for  editing, in an archived room, or in the Trash. If the file does not exist, the call returns 404. The call  returns 400 if the body cannot be read or has no `fileId` or `versions`.  Raises the `file.updated` webhook once for every removed version. Raises the `file.deleted` webhook instead when `versions` is empty, which deletes the whole file for good.
         * @summary Delete file versions
         * @param {DeleteVersionBatchRequestDto} [deleteVersionBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteFileVersions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file-versions/
         */
        deleteFileVersions: async (deleteVersionBatchRequestDto?: DeleteVersionBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/deleteversion`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(deleteVersionBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that copies each listed file and folder into the folder that holds it. A copy gets the  name of the original with a number added. The call copies a folder with its content. Requires the right to  create content in the folder that holds each item. Other callers get 403. In a room, a member with the Editing  or Read role also gets 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true.  Do not repeat the call. Each call adds one more copy of every item. The call returns the duplicate operations  of the caller, including the new one. An empty selection queues nothing and returns the existing operations.  To copy items to another folder, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 for an item  in an archived room or in the Trash. If a listed file or folder does not exist, the call returns 404. The call  returns 415 for a file format the portal does not accept for upload. If a number in `folderIds` or `fileIds` is  not a 32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every duplicated folder, the folders inside it included. Raises the `room.copied` webhook for every listed room. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every duplicated file, including the files inside duplicated folders and rooms.
         * @summary Duplicate files and folders
         * @param {DuplicateRequestDto} [duplicateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for duplicateBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/duplicate-batch-items/
         */
        duplicateBatchItems: async (duplicateRequestDto?: DuplicateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/duplicate`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(duplicateRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that deletes for good the content of the Trash of the caller. With `folderType`, the  call deletes only the items that came from sections or rooms of those types. Without it, the call empties the  whole Trash. Any signed-in user can call it. The call queues work, and the deletion cannot be undone. Repeat  `GET api/2.0/files/fileops` until `finished` is true. You can repeat the call. A repeat while a job of this  call still runs can show `error` for the items that job deleted. On an empty Trash, the call queues nothing and  returns the existing operations. The call returns the delete operations of the caller, including the new one.  To move items to the Trash, use `PUT api/2.0/files/fileops/delete`. If `folderType` is not a folder type, the  call returns 400.  Raises the `folder.deleted` webhook for every folder lying directly in the trash. Raises the `file.deleted` webhook for each file directly in the trash, not for the files inside trashed folders.
         * @summary Empty the Trash folder
         * @param {boolean} [single] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every delete operation that the caller has running or unread.
         * @param {Array<EmptyTrashFolderTypeEnum>} [folderType] Limits the sweep to the items whose original location was inside a section or a room of one of the named  types, leaving the rest of the Trash untouched; without the parameter the whole Trash is emptied. `5` covers  what was deleted from personal documents, `14` what was deleted from rooms.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for emptyTrash operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/empty-trash/
         */
        emptyTrash: async (single?: boolean, folderType?: Array<EmptyTrashFolderTypeEnum>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/emptytrash`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (single !== undefined) {
                localVarQueryParameter['single'] = single;
            }

            if (folderType) {
                localVarQueryParameter['folderType'] = folderType;
            }


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Stores the file of a chunked upload session from its parts and closes the session. A session from  `POST api/2.0/files/file/{fileId}/edit_session` replaces the content of that file and keeps its version. A  session for a folder creates a file, or adds a new version to the file with the same name. A PDF form loses  its form-filling state. Only the user who opened the session can call it. Other callers get 403. The call  returns 201 with the file. It changes data and deletes the session with its parts. A repeated call returns 404. If the parts do not  add up to the size of the session, the call returns 400. Then send the missing parts and repeat the call. It  returns 402 if the file is over a quota or size limit. A missing, finalized, or expired session returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full Box, Dropbox or WebDAV storage, the call returns 400. The user has to free up  space there first.  Raises the `file.uploaded` webhook without `file.created`.
         * @summary Finalize an upload session
         * @param {number | string} folderId The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
         * @param {string} sessionId The session to assemble, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for finalizeSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/finalize-session/
         */
        finalizeSession: async (folderId: number | string, sessionId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('finalizeSession', 'folderId', folderId)
            // verify required parameter 'sessionId' is not null or undefined
            assertParamExists('finalizeSession', 'sessionId', sessionId)

            const localVarPath = `/api/2.0/files/{folderId}/session/{sessionId}/finalize`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)))
                .replace(`{${"sessionId"}}`, encodeURIComponent(String(sessionId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the background file operations of the caller that still run or have an unread result. The list starts  with duplications, then moves and copies, deletions, downloads, mark-as-read jobs, and builder runs. Anyone  can call it without signing in. Each caller sees only their own operations. An anonymous caller sees the  operations of their external link session. This is the call to poll. Repeat it until `finished` is true. A  finished operation appears in one answer only, here or in the answer of the call that started it. So an empty  list means nothing is left to report, not that the work failed. An unknown `id` returns an empty list. To read  one kind of operation, use `GET api/2.0/files/fileops/{operationType}`.
         * @summary Get active file operations
         * @param {string} [id] The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getOperationStatuses operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses/
         */
        getOperationStatuses: async (id?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (id !== undefined) {
                localVarQueryParameter['id'] = id;
            }


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the background file operations of the caller of one kind, named by `operationType`. Anyone can call it  without signing in. Each caller sees only their own operations. As in `GET api/2.0/files/fileops`, a finished  operation appears in one answer and then leaves the list. A kind without a queue of its own, such as an import  or a conversion, returns an empty list. To read moves, use `GET api/2.0/files/fileops` and pick the move  records. The path `api/2.0/files/fileops/move` belongs to another operation. If `operationType` is not a known  kind, the call returns 400.
         * @summary Get file operations by type
         * @param {FileOperationType} operationType The kind of operation the answer is limited to. Only the kinds that have a queue of their own ever carry  records — a copy, a deletion, a download, a mark-as-read and a duplication — and moves cannot be read through  this route at all, because its address belongs to another operation.
         * @param {string} [id] The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getOperationStatusesByType operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses-by-type/
         */
        getOperationStatusesByType: async (operationType: FileOperationType, id?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'operationType' is not null or undefined
            assertParamExists('getOperationStatusesByType', 'operationType', operationType)

            const localVarPath = `/api/2.0/files/fileops/{operationType}`
                .replace(`{${"operationType"}}`, encodeURIComponent(String(operationType)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (id !== undefined) {
                localVarQueryParameter['id'] = id;
            }


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that clears the new-item badges of files and folders for the caller. Marking a folder  also clears the badges of its content. Other members keep their badges. Any signed-in user can call it. The  call skips the items the caller cannot read and the ids that do not exist, without an error. The call queues  work. Repeat `GET api/2.0/files/fileops` until `finished` is true. You can repeat it with the same body. The  call returns the mark-as-read operations of the caller, including the new one. An empty selection queues  nothing and returns the existing operations. To see new items, use `GET api/2.0/files/{folderId}/news` for a  folder or `GET api/2.0/files/rooms/news` for rooms. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
         * @summary Mark files and folders as read
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for markAsRead operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/mark-as-read/
         */
        markAsRead: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/markasread`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(baseBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that moves files and folders into `destFolderId`. With `content` true, the call moves  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to remove the items from their source. Other callers get 403. In a room, room managers and content creators  have the right to create content. In a room, a content creator can move only the items they created. The call  queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true. What a repeated call does depends on  `conflictResolveType`. With `Skip`, it changes nothing. With `Overwrite`, it adds to each listed file a new  version of itself. With `Duplicate`, it gives each listed folder a new name and a new id. The call returns the  move operations of the caller, including the new one. An empty selection queues nothing and returns the  existing operations. A room can move only between the Rooms section and the archive. Moving into an AI project  returns 403. To archive a room, use  `PUT api/2.0/files/rooms/{id}/archive`. To find name clashes first, use `GET api/2.0/files/fileops/move`. To  check that the destination accepts the files, use `GET api/2.0/files/fileops/checkdestfolder`. To keep the  originals, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 if the destination is inside a  listed folder. A listed folder that would exceed a room or user quota also returns 403. It also returns 403 if  a listed file is locked or open for editing. A file open for editing inside a listed folder also returns 403.  A file to overwrite that is locked, open for editing, or not editable by the caller also returns 403. A file  that is not a PDF form sent to a form-filling room also returns 403. A folder or several files moved into a  form-filling room from outside also return 403. A listed file too large for a knowledge folder also returns  403. If the destination or a listed file or folder does not exist, the call returns 404. The call returns 415  for a file format the portal does not accept for upload. It also returns 415 for a format a knowledge folder  cannot index. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.moved` webhook for each listed folder, and for subfolders of a merged folder. Raises the `folder.copied` webhook instead for a listed folder merged into an existing one. Raises the `folder.restored` webhook instead for a folder moved out of the trash. Raises the `room.archived` webhook for every listed room moved to the archive. Raises the `room.restored` webhook for every listed room moved out of the archive. Raises the `file.moved` webhook for each listed file, and for files of merged folders. Raises the `file.restored` webhook instead for a file moved out of the trash.
         * @summary Move files and folders
         * @param {BatchRequestDto} [batchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for moveBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/move-batch-items/
         */
        moveBatchItems: async (batchRequestDto?: BatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/fileops/move`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(batchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts the conversion of a file into an editable format and returns the conversion entry to poll. You can omit  the whole body. If `outputType` is empty, the call uses the default format for the type of the file. With  `createNewIfExist=true`, the call creates a new file beside the source. With `false`, the default, it replaces  the converted file that already exists. With `sync=true`, the call converts within the request and returns the  finished result. Use it only for small documents. Requires the right to convert the file, which a room manager  and a content creator have. Other callers get 403. Without `sync`, the call queues work. While a queued  conversion runs, a repeated call without `sync` queues nothing. Otherwise, each call converts the file again.  After this call, repeat `GET api/2.0/files/file/{fileId}/checkconversion` until `progress` is 100. Then read the  converted file from `file`. If the format needs no conversion, the call queues nothing and returns the current  status. For a file that needs conversion, an `outputType` it cannot convert to returns 400. To save a PDF copy  in another folder, use `POST api/2.0/files/file/{id}/saveaspdf`.
         * @summary Start file conversion
         * @param {number | string} fileId The file to convert.
         * @param {CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto} [checkConversionRequestDto] The parameters of the conversion. The whole body may be omitted, in which case the defaults of the portal  apply.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startFileConversion operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-file-conversion/
         */
        startFileConversion: async (fileId: number | string, checkConversionRequestDto?: CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('startFileConversion', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/checkconversion`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(checkConversionRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Cancels a background file operation of the caller and returns the operations that are left. Without `id`, the  call cancels every running operation of the caller. Anyone can call it without signing in. A caller can cancel  only their own operations. An anonymous caller reaches only the operations of their external link session. The  call stops the job but does not undo it. Items already copied, moved, or deleted stay that way. You can repeat  the call. An unknown `id` cancels nothing and is not an error. The answer is usually empty. After the job  stops, `GET api/2.0/files/fileops` lists it once, finished, with the status `Canceled`.
         * @summary Cancel file operations
         * @param {string} id The operation to cancel, as returned in `id` when it was started. A call that leaves the route segment out  cancels every operation of the caller, and an id that is not among their operations cancels nothing without  being an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateTasks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tasks/
         */
        terminateTasks: async (id: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('terminateTasks', 'id', id)

            const localVarPath = `/api/2.0/files/fileops/terminate/{id}`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the comment of one version of a file and returns the stored comment. An empty comment clears it.  Requires the right to change the version history, which a room manager and a content creator have. Other  callers get 403, including an editor of another user\'s file. The call changes data, and you can repeat it with  the same body. If the version does not exist, the call returns 400. If no file has this id, the call  returns 404. A file that another user locked or a file in the trash also returns 403. An encrypted file of a  private room returns 403 for every caller. To read the comments of all versions, use  `GET api/2.0/files/file/{fileId}/edit/history`.  Raises the `file.updated` webhook.
         * @summary Update a comment
         * @param {number | string} fileId The file whose version comment is replaced.
         * @param {UpdateCommentRequest} updateCommentRequest The version and the comment to store on it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFileComment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-comment/
         */
        updateFileComment: async (fileId: number | string, updateCommentRequest: UpdateCommentRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('updateFileComment', 'fileId', fileId)
            // verify required parameter 'updateCommentRequest' is not null or undefined
            assertParamExists('updateFileComment', 'updateCommentRequest', updateCommentRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/comment`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(updateCommentRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Uploads one part of a file to a chunked upload session under the number in `chunkNumber`. The session keeps  parts by number. So you can resend a failed part with the same number. Without `chunkNumber`, the call numbers  parts in the order they arrive. Split the file into parts of at most `chunkUploadSize` from  `GET api/2.0/files/settings`. Only the user who opened the session can call it. Other callers get 403. The  call ignores the folder in the path. It changes data. With `chunkNumber`, a repeated part replaces the part with that number. Without  it, the session stores a repeated part as the next part. Then the file has that part twice, or the session  never stores the file. The call returns the session, not the file. After the last part, store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. A session below `chunkUploadSize` stores the file  on this call but still needs that call. In such a session, each repeated call stores the file again and adds a  version. A session from `POST api/2.0/files/file/{fileId}/edit_session` keeps the version instead. To store the  file with the last part, use `POST api/2.0/files/{folderId}/session/{sessionId}`. The call returns 400 if the  request has no `File` part, or `chunkNumber` is below 1. It returns 402 if the part is over `chunkUploadSize`,  or the file is over a quota or size limit. If the session does not exist, is finalized, or has expired, the  call returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.
         * @summary Upload a numbered chunk
         * @param {number | string} folderId The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
         * @param {string} sessionId The session this part belongs to, as returned in `id` when it was created; a 32-character hexadecimal string.
         * @param {number} [chunkNumber] The position of this part in the file, counted from 1. Sending the same number again replaces that part  instead of adding one, which is how a failed part is retried; leaving the number out makes the server count  the parts itself.
         * @param {File} [file] The part of the file to store, sent as the multipart field of the same name. It is kept under the number given  beside it, and a part larger than the portal chunk size is refused.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadAsyncSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-async-session/
         */
        uploadAsyncSession: async (folderId: number | string, sessionId: string, chunkNumber?: number, file?: File, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('uploadAsyncSession', 'folderId', folderId)
            // verify required parameter 'sessionId' is not null or undefined
            assertParamExists('uploadAsyncSession', 'sessionId', sessionId)

            const localVarPath = `/api/2.0/files/{folderId}/session/{sessionId}/upload`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)))
                .replace(`{${"sessionId"}}`, encodeURIComponent(String(sessionId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            const localVarFormParams = new ((configuration && configuration.formDataCtor) || FormData)();

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required

            if (chunkNumber !== undefined) {
                localVarQueryParameter['chunkNumber'] = chunkNumber;
            }


            if (file !== undefined) { 
                localVarFormParams.append('file', file as any);
            }
    
    
            localVarHeaderParameter['Content-Type'] = 'multipart/form-data';
    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = localVarFormParams;

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Uploads the next part of a file to a chunked upload session. Send the part as the multipart `File` field. The  call adds parts in the order they arrive. Do not send two parts to one session at the same time. Only the user  who opened the session can call it. Other callers get 403. The call finds the session by its ID and ignores the  folder in the path.  The call changes data. Do not repeat a part. The session stores a repeated part as the next part. Then the file  has that part twice, or the session never stores the file. While bytes are missing, the response has `uploaded`  false. When the parts reach the size of the session, the call stores the file. It then returns 201, `uploaded`  true, and the file in `file`. A session below `chunkUploadSize` from `GET api/2.0/files/settings` stores the  file on the first call. It needs no `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. After the call  that stores the file, a repeated call returns 404. The call returns 400 if the request has no `File` part. It  returns 402 if the part is over `chunkUploadSize`, or the file is over a quota or size limit. If the session  does not exist, is finalized, or has expired, the call returns 404. If the file is not a PDF and the room is a  form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.  Raises the `file.uploaded` webhook on the request that completes the upload, without `file.created`.
         * @summary Upload the next chunk
         * @param {number | string} folderId The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
         * @param {string} sessionId The session this part belongs to, as returned in `id` when it was created; the parts of one session must be  sent one after another, not in parallel.
         * @param {File} [file] The next part of the file, sent as the multipart field of the same name. Parts are appended in the order they  arrive, and a part larger than the portal chunk size is refused.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-session/
         */
        uploadSession: async (folderId: number | string, sessionId: string, file?: File, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('uploadSession', 'folderId', folderId)
            // verify required parameter 'sessionId' is not null or undefined
            assertParamExists('uploadSession', 'sessionId', sessionId)

            const localVarPath = `/api/2.0/files/{folderId}/session/{sessionId}`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)))
                .replace(`{${"sessionId"}}`, encodeURIComponent(String(sessionId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            const localVarFormParams = new ((configuration && configuration.formDataCtor) || FormData)();

            // authentication Basic required
            // http basic authentication required
            setBasicAuthToObject(localVarRequestOptions, configuration)

            // authentication OAuth2 required
            // oauth required
            await setOAuthToObject(localVarHeaderParameter, "OAuth2", ["read", "write"], configuration)

            // authentication ApiKeyBearer required
            await setApiKeyToObject(localVarHeaderParameter, "ApiKeyBearer", configuration)

            // authentication asc_auth_key required

            // authentication Bearer required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)

            // authentication OpenId required


            if (file !== undefined) { 
                localVarFormParams.append('file', file as any);
            }
    
    
            localVarHeaderParameter['Content-Type'] = 'multipart/form-data';
    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = localVarFormParams;

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * OperationsApi - functional programming interface
 * @export
 */
export const OperationsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = OperationsApiAxiosParamCreator(configuration)
    return {
        /**
         * Deletes a chunked upload session and the parts it has received. The file does not appear in the folder. Only  the account that opened the session can delete it. Other callers get 403. The call cannot be undone, and a  repeated call returns 404. The call returns 404 if the session does not exist, is finalized, has expired, or  was opened for another folder. The response has no body. A session expires 12 hours after it opens or gets its  last part. So an abandoned upload needs no call.
         * @summary Abort an upload session
         * @param {string} sessionId The session to cancel, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own.
         * @param {number | string} folderId The folder the session was opened against. Take it from the path the session was created on.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for abortUploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/abort-upload-session/
         */
        async abortUploadSession(sessionId: string, folderId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.abortUploadSession(sessionId, folderId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.abortUploadSession']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Marks files and folders as favorites of the calling account. Other users do not see the mark, and the entries  stay where they are. Any signed-in user can call it. The call skips unknown ids and items without read access.  It also skips private rooms, their folders and their encrypted files. The call changes data. You can repeat it  with the same body, and a marked item stays listed once. It returns `true` even when it marks nothing. To see  the result, use `GET api/2.0/files/@favorites`. A marked entry in the trash is not listed there until it is  restored. The call reads only `fileIds` and `folderIds` from the body. To delete marks, use `DELETE  api/2.0/files/favorites`. To mark one file, use `GET api/2.0/files/favorites/{fileId}`. A numeric id that is not  a 32-bit integer returns 400. If a string id points to a storage account that is not connected, the call also  returns 400. If it names an unknown storage type, the call returns 404.
         * @summary Add favorite files and folders
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addFavorites operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-favorites/
         */
        async addFavorites(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.addFavorites(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.addFavorites']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that packs files and folders into one archive. The call converts the files of  `fileConvertIds` before it packs them. Requires the right to download the listed items. If the caller can  download none of them, the call returns 403. A room that forbids downloads denies this right to the Read role.  The settings of an external link can deny it too. The call checks the portal\'s own items and the items on  third-party storage as two separate groups. Each group with listed items needs one item the caller can  download. The archive skips the items the caller cannot download and the ids that do not exist. A caller who  is not signed in needs an external link to the items. Without one, the call returns 401. The call queues work.  Repeat `GET api/2.0/files/fileops` until `finished` is true. Then take the archive address from `url`. Do not  repeat the call while the job runs. Until it ends, each call of the same caller returns 403, even with an empty  selection. At other times, an empty selection queues nothing and returns the existing operations. The call  returns the download operations of the caller, including the new one. If no listed item of a group exists, the  call returns 404. The call returns 400 if the body cannot be read or an item of `fileConvertIds` has no `key` or  `value`. An empty `value` packs the file without conversion. Any other `value` must be Latin letters and  digits, with an optional leading dot. Otherwise the call returns 400.  Raises the `folder.downloaded` webhook for each listed folder or room when the job packs it, not for the folders inside. Raises the `file.downloaded` webhook for each listed file when the job packs it, not for the files inside listed folders.
         * @summary Bulk download
         * @param {DownloadRequestDto} [downloadRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for bulkDownload operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/bulk-download/
         */
        async bulkDownload(downloadRequestDto?: DownloadRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.bulkDownload(downloadRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.bulkDownload']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the conversion status of a file as a list with one entry or none. With `start=true`, the call also  starts the conversion with the format from the portal settings and no password. Requires read access to the  file. Other callers get 403. With `start=true`, the call also requires the right to convert, which a room  manager and a content creator have. Without `start`, the call is read-only. With `start=true`, it queues work.  This is the call to poll after `PUT api/2.0/files/file/{fileId}/checkconversion`. Repeat it until `progress`  is 100 or the list is empty. Read the converted file from `file` and the reason of a failure from `error`. The  call returns a finished entry once and then deletes it. It deletes the entry of a stopped conversion a few  minutes later. So an empty list means the result was already returned, the conversion never started, or no  file has this id. If `fileId` is neither a number nor the id of a third-party file, the call returns 404.
         * @summary Get conversion status
         * @param {number | string} fileId The file whose conversion is asked about.
         * @param {boolean} [start] Whether to start the conversion as well: `true` queues it with the default output format and no password,  `false` only reports what the portal already knows.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkConversionStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-conversion-status/
         */
        async checkConversionStatus(fileId: number | string, start?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ConversationResultArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkConversionStatus(fileId, start, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.checkConversionStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the listed files and folders that have a same-named item in `destFolderId`. Use it to settle name  clashes before a move or a copy. With `content` true, the call checks the content of each listed folder  instead of the folder. Requires the right to create content in the destination. Other callers get 403. The  call is read-only, though `PUT api/2.0/files/fileops/move` has the same path. An empty list means no clashes.  The call ignores `conflictResolveType`, encrypted files, and ids that do not exist. It checks only the listed  folders the caller can read. To check that the destination accepts the files, use  `GET api/2.0/files/fileops/checkdestfolder`. The call also returns 403 if the destination is an archived room,  a listed folder, or inside one. A file or a plain folder sent to the Rooms, Forms, or AI agents root also  returns 403. A plain folder sent to a knowledge folder or the archive also returns 403. A room sent anywhere  except the Rooms root or the archive also returns 403. If the destination does not exist, the call  returns 404. Without `destFolderId`, the call returns 400.
         * @summary Check move or copy conflicts
         * @param {boolean} [returnSingleOperation] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
         * @param {Array<string> | null} [folderIds] The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list.
         * @param {Array<string> | null} [fileIds] The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list.
         * @param {string} [destFolderId] The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room.
         * @param {FileConflictResolveType} [conflictResolveType] What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash.
         * @param {boolean} [deleteAfter] Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them.
         * @param {boolean} [content] What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there.
         * @param {boolean} [toFillOut] Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkMoveOrCopyBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-batch-items/
         */
        async checkMoveOrCopyBatchItems(returnSingleOperation?: boolean, folderIds?: Array<string> | null, fileIds?: Array<string> | null, destFolderId?: string, conflictResolveType?: FileConflictResolveType, deleteAfter?: boolean, content?: boolean, toFillOut?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileEntryBaseArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkMoveOrCopyBatchItems(returnSingleOperation, folderIds, fileIds, destFolderId, conflictResolveType, deleteAfter, content, toFillOut, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.checkMoveOrCopyBatchItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the destination folder accepts the listed files before a move or a copy. The call reads only  `fileIds` and `destFolderId` from the request. A form-filling room accepts only PDF forms. Every other folder  accepts every file. A file listed twice counts once. Requires the right to create content in the destination.  Other callers get 403. The call also returns 403 for an archived room and for the Rooms, Forms, and AI agents  section roots. The call is read-only. It does not look for name clashes. To find them, use  `GET api/2.0/files/fileops/move`. If the destination does not exist, the call returns 404. Without  `destFolderId`, the call returns 400.
         * @summary Check the destination folder
         * @param {boolean} [returnSingleOperation] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
         * @param {Array<string> | null} [folderIds] The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list.
         * @param {Array<string> | null} [fileIds] The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list.
         * @param {string} [destFolderId] The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room.
         * @param {FileConflictResolveType} [conflictResolveType] What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash.
         * @param {boolean} [deleteAfter] Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them.
         * @param {boolean} [content] What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there.
         * @param {boolean} [toFillOut] Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkMoveOrCopyDestFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-dest-folder/
         */
        async checkMoveOrCopyDestFolder(returnSingleOperation?: boolean, folderIds?: Array<string> | null, fileIds?: Array<string> | null, destFolderId?: string, conflictResolveType?: FileConflictResolveType, deleteAfter?: boolean, content?: boolean, toFillOut?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CheckDestFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkMoveOrCopyDestFolder(returnSingleOperation, folderIds, fileIds, destFolderId, conflictResolveType, deleteAfter, content, toFillOut, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.checkMoveOrCopyDestFolder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that copies files and folders into `destFolderId`. With `content` true, the call copies  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to copy every listed item. Other callers get 403. In a room, room managers and content creators can create  content. A room that forbids downloads denies copying to the Read role. Into an AI project, the right to chat  there is enough, and only files can be copied. Each copy is stored there as a new file, whatever  `conflictResolveType` says. A listed folder returns 403 there. A file that is neither a picture nor a document  with readable text returns 415. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. Its `files` and `folders` then name the copies. What a repeated  call does depends on `conflictResolveType`. With `Skip`, it skips clashing files, except encrypted files, rooms,  and copies into knowledge folders. With `Overwrite`, it adds a new version to each earlier copy of a file. With  `Duplicate`, it makes new copies under new names. The call returns the copy operations of the caller, including  the new one. An empty selection queues nothing and returns the existing operations. To find name clashes first,  use `GET api/2.0/files/fileops/move`. To check that the destination accepts the files, use `GET  api/2.0/files/fileops/checkdestfolder`. To move the items instead, use `PUT api/2.0/files/fileops/move`. The  call also returns 403 if the destination is inside a listed folder. A listed folder that would exceed a room or  user quota also returns 403. It also returns 403 if a file to overwrite is locked, open for editing, or not  editable by the caller. A file that is not a PDF form sent to a form-filling room also returns 403. A listed  file too large for a knowledge folder also returns 403. If the destination or a listed file or folder does not  exist, the call returns 404. The call returns 415 for a file format the portal does not accept for upload. It  also returns 415 for a format a knowledge folder cannot index. If a number in `folderIds` or `fileIds` is not a  32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every copied folder, and for its subfolders only within one storage. Raises the `room.copied` webhook for every listed room copied into its own section. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every copied file, and for files inside copied folders only within one storage.
         * @summary Copy files and folders
         * @param {BatchRequestDto} [batchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for copyBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-batch-items/
         */
        async copyBatchItems(batchRequestDto?: BatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.copyBatchItems(batchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.copyBatchItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Opens a chunked upload session for a file in the folder and returns it in a success envelope. This call is  deprecated. Use `POST api/2.0/files/{folderId}/session`, which returns the same session without the envelope.  No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Each  part is at most `chunkUploadSize` from `GET api/2.0/files/settings`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Chunked upload
         * @param {number | string} folderId The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not.
         * @param {SessionRequest} sessionRequest The file the session is opened for, and how a clash with an existing name is settled.
         * @param {*} [options] Override http request option.
         * @deprecated
         * @throws {RequiredError}
         * REST API Reference for createUploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session/
         */
        async createUploadSession(folderId: number | string, sessionRequest: SessionRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ChunkedUploadSessionResultWrapper | ThirdPartyChunkedUploadSessionResultWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createUploadSession(folderId, sessionRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.createUploadSession']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Opens a chunked upload session for a file in the folder and returns it. If `fileSize` is below  `chunkUploadSize` from `GET api/2.0/files/settings`, send the whole file in one  `POST api/2.0/files/{folderId}/session/{sessionId}`. That call stores the file and returns 201. For a larger  file, send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Create an upload session
         * @param {number | string} folderId The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not.
         * @param {SessionRequest} sessionRequest The file the session is opened for, and how a clash with an existing name is settled.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createUploadSessionInFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session-in-folder/
         */
        async createUploadSessionInFolder(folderId: number | string, sessionRequest: SessionRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ChunkedUploadSessionWrapper | ThirdPartyChunkedUploadSessionWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createUploadSessionInFolder(folderId, sessionRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.createUploadSessionInFolder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that deletes files and folders. With `immediately` false, the call moves them to the  Trash of the caller. With `immediately` true, it deletes them for good. It always deletes for good the items in  the Trash, in a private room, or on a third-party storage. The call deletes a folder with all its content.  Requires the right to delete each listed item. Other callers get 403. In a room, a room manager can delete any  item, and a content creator only their own. The call queues work, and a deletion for good cannot be undone.  Repeat `GET api/2.0/files/fileops` until `finished` is true. A failure on one item shows in `error`, not as a  status code. Do not repeat the call. A repeat deletes for good the items that the first call moved to the Trash.  It moves the items restored in the meantime to the Trash again. After a deletion for good, a repeated call  returns 404. The call returns the delete operations of the caller, including the new one. An empty selection  queues nothing and returns the existing operations. To empty the Trash, use `PUT  api/2.0/files/fileops/emptytrash`. The call also returns 403 if an item is locked by another user or open for  editing. It also returns 403 for a room when `immediately` is false. If a listed file or folder does not exist,  the call returns 404. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.trashed` webhook for every listed folder moved to the trash, not for the folders inside it. Raises the `folder.deleted` webhook instead for a listed folder deleted for good, not moved to the trash. Raises the `room.deleted` webhook for every listed room. Raises the `agent.deleted` webhook instead for a listed AI agent. Raises the `skillSet.deleted` webhook instead for a listed skill set. Raises the `knowledgeBase.deleted` webhook instead for a listed knowledge base. Raises the `file.trashed` webhook for every listed file moved to the trash, not for the files inside listed folders. Raises the `file.deleted` webhook instead for a listed file deleted for good, not moved to the trash.
         * @summary Delete files and folders
         * @param {DeleteBatchRequestDto} [deleteBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-batch-items/
         */
        async deleteBatchItems(deleteBatchRequestDto?: DeleteBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteBatchItems(deleteBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.deleteBatchItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the favorite marks of the calling account from files and folders. The entries themselves stay  unchanged and no longer appear in `GET api/2.0/files/@favorites`. Marks of other users stay. Any signed-in  user can call it. The call skips items without read access. The call changes data. You can repeat it with the  same body. It returns `true` even when it deletes nothing. The call reads only `fileIds` and `folderIds` from  the body. The route also accepts them as repeated query parameters, but only in a request without a body. To  delete the entries themselves, use `PUT api/2.0/files/fileops/delete`. To mark entries again, use  `POST api/2.0/files/favorites`. A numeric id that is not a 32-bit integer returns 400. If a string id points to  a storage account that is not connected, the call also returns 400. If it names an unknown storage type, the  call returns 404.
         * @summary Delete favorite files and folders
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteFavoritesFromBody operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-favorites-from-body/
         */
        async deleteFavoritesFromBody(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteFavoritesFromBody(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.deleteFavoritesFromBody']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that deletes versions from the history of one file. The file stays with its other  versions. An empty `versions` list deletes the whole file instead. Requires the right to delete the file.  Other callers get 403. A DocSpace admin also gets 403 for a file in the personal documents of another user.  The call queues work, and deleted versions cannot be restored. Repeat `GET api/2.0/files/fileops` until  `finished` is true. A failure during the job shows in `error`, not as a status code. The call skips version  numbers that do not exist, so you can repeat it. The call returns the delete operations of the caller,  including the new one. To delete the file itself, use `PUT api/2.0/files/fileops/delete`. The call also  returns 403 if `versions` includes the current version. It also returns 403 if the file is locked, open for  editing, in an archived room, or in the Trash. If the file does not exist, the call returns 404. The call  returns 400 if the body cannot be read or has no `fileId` or `versions`.  Raises the `file.updated` webhook once for every removed version. Raises the `file.deleted` webhook instead when `versions` is empty, which deletes the whole file for good.
         * @summary Delete file versions
         * @param {DeleteVersionBatchRequestDto} [deleteVersionBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteFileVersions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file-versions/
         */
        async deleteFileVersions(deleteVersionBatchRequestDto?: DeleteVersionBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteFileVersions(deleteVersionBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.deleteFileVersions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that copies each listed file and folder into the folder that holds it. A copy gets the  name of the original with a number added. The call copies a folder with its content. Requires the right to  create content in the folder that holds each item. Other callers get 403. In a room, a member with the Editing  or Read role also gets 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true.  Do not repeat the call. Each call adds one more copy of every item. The call returns the duplicate operations  of the caller, including the new one. An empty selection queues nothing and returns the existing operations.  To copy items to another folder, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 for an item  in an archived room or in the Trash. If a listed file or folder does not exist, the call returns 404. The call  returns 415 for a file format the portal does not accept for upload. If a number in `folderIds` or `fileIds` is  not a 32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every duplicated folder, the folders inside it included. Raises the `room.copied` webhook for every listed room. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every duplicated file, including the files inside duplicated folders and rooms.
         * @summary Duplicate files and folders
         * @param {DuplicateRequestDto} [duplicateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for duplicateBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/duplicate-batch-items/
         */
        async duplicateBatchItems(duplicateRequestDto?: DuplicateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.duplicateBatchItems(duplicateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.duplicateBatchItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that deletes for good the content of the Trash of the caller. With `folderType`, the  call deletes only the items that came from sections or rooms of those types. Without it, the call empties the  whole Trash. Any signed-in user can call it. The call queues work, and the deletion cannot be undone. Repeat  `GET api/2.0/files/fileops` until `finished` is true. You can repeat the call. A repeat while a job of this  call still runs can show `error` for the items that job deleted. On an empty Trash, the call queues nothing and  returns the existing operations. The call returns the delete operations of the caller, including the new one.  To move items to the Trash, use `PUT api/2.0/files/fileops/delete`. If `folderType` is not a folder type, the  call returns 400.  Raises the `folder.deleted` webhook for every folder lying directly in the trash. Raises the `file.deleted` webhook for each file directly in the trash, not for the files inside trashed folders.
         * @summary Empty the Trash folder
         * @param {boolean} [single] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every delete operation that the caller has running or unread.
         * @param {Array<EmptyTrashFolderTypeEnum>} [folderType] Limits the sweep to the items whose original location was inside a section or a room of one of the named  types, leaving the rest of the Trash untouched; without the parameter the whole Trash is emptied. `5` covers  what was deleted from personal documents, `14` what was deleted from rooms.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for emptyTrash operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/empty-trash/
         */
        async emptyTrash(single?: boolean, folderType?: Array<EmptyTrashFolderTypeEnum>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.emptyTrash(single, folderType, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.emptyTrash']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stores the file of a chunked upload session from its parts and closes the session. A session from  `POST api/2.0/files/file/{fileId}/edit_session` replaces the content of that file and keeps its version. A  session for a folder creates a file, or adds a new version to the file with the same name. A PDF form loses  its form-filling state. Only the user who opened the session can call it. Other callers get 403. The call  returns 201 with the file. It changes data and deletes the session with its parts. A repeated call returns 404. If the parts do not  add up to the size of the session, the call returns 400. Then send the missing parts and repeat the call. It  returns 402 if the file is over a quota or size limit. A missing, finalized, or expired session returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full Box, Dropbox or WebDAV storage, the call returns 400. The user has to free up  space there first.  Raises the `file.uploaded` webhook without `file.created`.
         * @summary Finalize an upload session
         * @param {number | string} folderId The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
         * @param {string} sessionId The session to assemble, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for finalizeSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/finalize-session/
         */
        async finalizeSession(folderId: number | string, sessionId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UploadSessionResponseWrapper | ThirdPartyUploadSessionResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.finalizeSession(folderId, sessionId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.finalizeSession']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the background file operations of the caller that still run or have an unread result. The list starts  with duplications, then moves and copies, deletions, downloads, mark-as-read jobs, and builder runs. Anyone  can call it without signing in. Each caller sees only their own operations. An anonymous caller sees the  operations of their external link session. This is the call to poll. Repeat it until `finished` is true. A  finished operation appears in one answer only, here or in the answer of the call that started it. So an empty  list means nothing is left to report, not that the work failed. An unknown `id` returns an empty list. To read  one kind of operation, use `GET api/2.0/files/fileops/{operationType}`.
         * @summary Get active file operations
         * @param {string} [id] The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getOperationStatuses operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses/
         */
        async getOperationStatuses(id?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getOperationStatuses(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.getOperationStatuses']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the background file operations of the caller of one kind, named by `operationType`. Anyone can call it  without signing in. Each caller sees only their own operations. As in `GET api/2.0/files/fileops`, a finished  operation appears in one answer and then leaves the list. A kind without a queue of its own, such as an import  or a conversion, returns an empty list. To read moves, use `GET api/2.0/files/fileops` and pick the move  records. The path `api/2.0/files/fileops/move` belongs to another operation. If `operationType` is not a known  kind, the call returns 400.
         * @summary Get file operations by type
         * @param {FileOperationType} operationType The kind of operation the answer is limited to. Only the kinds that have a queue of their own ever carry  records — a copy, a deletion, a download, a mark-as-read and a duplication — and moves cannot be read through  this route at all, because its address belongs to another operation.
         * @param {string} [id] The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getOperationStatusesByType operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses-by-type/
         */
        async getOperationStatusesByType(operationType: FileOperationType, id?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getOperationStatusesByType(operationType, id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.getOperationStatusesByType']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that clears the new-item badges of files and folders for the caller. Marking a folder  also clears the badges of its content. Other members keep their badges. Any signed-in user can call it. The  call skips the items the caller cannot read and the ids that do not exist, without an error. The call queues  work. Repeat `GET api/2.0/files/fileops` until `finished` is true. You can repeat it with the same body. The  call returns the mark-as-read operations of the caller, including the new one. An empty selection queues  nothing and returns the existing operations. To see new items, use `GET api/2.0/files/{folderId}/news` for a  folder or `GET api/2.0/files/rooms/news` for rooms. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
         * @summary Mark files and folders as read
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for markAsRead operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/mark-as-read/
         */
        async markAsRead(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.markAsRead(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.markAsRead']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that moves files and folders into `destFolderId`. With `content` true, the call moves  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to remove the items from their source. Other callers get 403. In a room, room managers and content creators  have the right to create content. In a room, a content creator can move only the items they created. The call  queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true. What a repeated call does depends on  `conflictResolveType`. With `Skip`, it changes nothing. With `Overwrite`, it adds to each listed file a new  version of itself. With `Duplicate`, it gives each listed folder a new name and a new id. The call returns the  move operations of the caller, including the new one. An empty selection queues nothing and returns the  existing operations. A room can move only between the Rooms section and the archive. Moving into an AI project  returns 403. To archive a room, use  `PUT api/2.0/files/rooms/{id}/archive`. To find name clashes first, use `GET api/2.0/files/fileops/move`. To  check that the destination accepts the files, use `GET api/2.0/files/fileops/checkdestfolder`. To keep the  originals, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 if the destination is inside a  listed folder. A listed folder that would exceed a room or user quota also returns 403. It also returns 403 if  a listed file is locked or open for editing. A file open for editing inside a listed folder also returns 403.  A file to overwrite that is locked, open for editing, or not editable by the caller also returns 403. A file  that is not a PDF form sent to a form-filling room also returns 403. A folder or several files moved into a  form-filling room from outside also return 403. A listed file too large for a knowledge folder also returns  403. If the destination or a listed file or folder does not exist, the call returns 404. The call returns 415  for a file format the portal does not accept for upload. It also returns 415 for a format a knowledge folder  cannot index. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.moved` webhook for each listed folder, and for subfolders of a merged folder. Raises the `folder.copied` webhook instead for a listed folder merged into an existing one. Raises the `folder.restored` webhook instead for a folder moved out of the trash. Raises the `room.archived` webhook for every listed room moved to the archive. Raises the `room.restored` webhook for every listed room moved out of the archive. Raises the `file.moved` webhook for each listed file, and for files of merged folders. Raises the `file.restored` webhook instead for a file moved out of the trash.
         * @summary Move files and folders
         * @param {BatchRequestDto} [batchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for moveBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/move-batch-items/
         */
        async moveBatchItems(batchRequestDto?: BatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.moveBatchItems(batchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.moveBatchItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts the conversion of a file into an editable format and returns the conversion entry to poll. You can omit  the whole body. If `outputType` is empty, the call uses the default format for the type of the file. With  `createNewIfExist=true`, the call creates a new file beside the source. With `false`, the default, it replaces  the converted file that already exists. With `sync=true`, the call converts within the request and returns the  finished result. Use it only for small documents. Requires the right to convert the file, which a room manager  and a content creator have. Other callers get 403. Without `sync`, the call queues work. While a queued  conversion runs, a repeated call without `sync` queues nothing. Otherwise, each call converts the file again.  After this call, repeat `GET api/2.0/files/file/{fileId}/checkconversion` until `progress` is 100. Then read the  converted file from `file`. If the format needs no conversion, the call queues nothing and returns the current  status. For a file that needs conversion, an `outputType` it cannot convert to returns 400. To save a PDF copy  in another folder, use `POST api/2.0/files/file/{id}/saveaspdf`.
         * @summary Start file conversion
         * @param {number | string} fileId The file to convert.
         * @param {CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto} [checkConversionRequestDto] The parameters of the conversion. The whole body may be omitted, in which case the defaults of the portal  apply.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startFileConversion operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-file-conversion/
         */
        async startFileConversion(fileId: number | string, checkConversionRequestDto?: CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ConversationResultArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startFileConversion(fileId, checkConversionRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.startFileConversion']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Cancels a background file operation of the caller and returns the operations that are left. Without `id`, the  call cancels every running operation of the caller. Anyone can call it without signing in. A caller can cancel  only their own operations. An anonymous caller reaches only the operations of their external link session. The  call stops the job but does not undo it. Items already copied, moved, or deleted stay that way. You can repeat  the call. An unknown `id` cancels nothing and is not an error. The answer is usually empty. After the job  stops, `GET api/2.0/files/fileops` lists it once, finished, with the status `Canceled`.
         * @summary Cancel file operations
         * @param {string} id The operation to cancel, as returned in `id` when it was started. A call that leaves the route segment out  cancels every operation of the caller, and an id that is not among their operations cancels nothing without  being an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateTasks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tasks/
         */
        async terminateTasks(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateTasks(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.terminateTasks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the comment of one version of a file and returns the stored comment. An empty comment clears it.  Requires the right to change the version history, which a room manager and a content creator have. Other  callers get 403, including an editor of another user\'s file. The call changes data, and you can repeat it with  the same body. If the version does not exist, the call returns 400. If no file has this id, the call  returns 404. A file that another user locked or a file in the trash also returns 403. An encrypted file of a  private room returns 403 for every caller. To read the comments of all versions, use  `GET api/2.0/files/file/{fileId}/edit/history`.  Raises the `file.updated` webhook.
         * @summary Update a comment
         * @param {number | string} fileId The file whose version comment is replaced.
         * @param {UpdateCommentRequest} updateCommentRequest The version and the comment to store on it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFileComment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-comment/
         */
        async updateFileComment(fileId: number | string, updateCommentRequest: UpdateCommentRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateFileComment(fileId, updateCommentRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.updateFileComment']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Uploads one part of a file to a chunked upload session under the number in `chunkNumber`. The session keeps  parts by number. So you can resend a failed part with the same number. Without `chunkNumber`, the call numbers  parts in the order they arrive. Split the file into parts of at most `chunkUploadSize` from  `GET api/2.0/files/settings`. Only the user who opened the session can call it. Other callers get 403. The  call ignores the folder in the path. It changes data. With `chunkNumber`, a repeated part replaces the part with that number. Without  it, the session stores a repeated part as the next part. Then the file has that part twice, or the session  never stores the file. The call returns the session, not the file. After the last part, store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. A session below `chunkUploadSize` stores the file  on this call but still needs that call. In such a session, each repeated call stores the file again and adds a  version. A session from `POST api/2.0/files/file/{fileId}/edit_session` keeps the version instead. To store the  file with the last part, use `POST api/2.0/files/{folderId}/session/{sessionId}`. The call returns 400 if the  request has no `File` part, or `chunkNumber` is below 1. It returns 402 if the part is over `chunkUploadSize`,  or the file is over a quota or size limit. If the session does not exist, is finalized, or has expired, the  call returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.
         * @summary Upload a numbered chunk
         * @param {number | string} folderId The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
         * @param {string} sessionId The session this part belongs to, as returned in `id` when it was created; a 32-character hexadecimal string.
         * @param {number} [chunkNumber] The position of this part in the file, counted from 1. Sending the same number again replaces that part  instead of adding one, which is how a failed part is retried; leaving the number out makes the server count  the parts itself.
         * @param {File} [file] The part of the file to store, sent as the multipart field of the same name. It is kept under the number given  beside it, and a part larger than the portal chunk size is refused.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadAsyncSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-async-session/
         */
        async uploadAsyncSession(folderId: number | string, sessionId: string, chunkNumber?: number, file?: File, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ChunkedUploadSessionWrapper | ThirdPartyChunkedUploadSessionWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.uploadAsyncSession(folderId, sessionId, chunkNumber, file, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.uploadAsyncSession']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Uploads the next part of a file to a chunked upload session. Send the part as the multipart `File` field. The  call adds parts in the order they arrive. Do not send two parts to one session at the same time. Only the user  who opened the session can call it. Other callers get 403. The call finds the session by its ID and ignores the  folder in the path.  The call changes data. Do not repeat a part. The session stores a repeated part as the next part. Then the file  has that part twice, or the session never stores the file. While bytes are missing, the response has `uploaded`  false. When the parts reach the size of the session, the call stores the file. It then returns 201, `uploaded`  true, and the file in `file`. A session below `chunkUploadSize` from `GET api/2.0/files/settings` stores the  file on the first call. It needs no `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. After the call  that stores the file, a repeated call returns 404. The call returns 400 if the request has no `File` part. It  returns 402 if the part is over `chunkUploadSize`, or the file is over a quota or size limit. If the session  does not exist, is finalized, or has expired, the call returns 404. If the file is not a PDF and the room is a  form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.  Raises the `file.uploaded` webhook on the request that completes the upload, without `file.created`.
         * @summary Upload the next chunk
         * @param {number | string} folderId The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
         * @param {string} sessionId The session this part belongs to, as returned in `id` when it was created; the parts of one session must be  sent one after another, not in parallel.
         * @param {File} [file] The next part of the file, sent as the multipart field of the same name. Parts are appended in the order they  arrive, and a part larger than the portal chunk size is refused.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-session/
         */
        async uploadSession(folderId: number | string, sessionId: string, file?: File, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UploadSessionResponseWrapper | ThirdPartyUploadSessionResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.uploadSession(folderId, sessionId, file, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OperationsApi.uploadSession']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * OperationsApi - factory interface
 * @export
 */
export const OperationsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = OperationsApiFp(configuration)
    return {
        /**
         * Deletes a chunked upload session and the parts it has received. The file does not appear in the folder. Only  the account that opened the session can delete it. Other callers get 403. The call cannot be undone, and a  repeated call returns 404. The call returns 404 if the session does not exist, is finalized, has expired, or  was opened for another folder. The response has no body. A session expires 12 hours after it opens or gets its  last part. So an abandoned upload needs no call.
         * @summary Abort an upload session
         * @param {OperationsApiAbortUploadSessionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for abortUploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/abort-upload-session/
         * @throws {RequiredError}
         */
        abortUploadSession(requestParameters: OperationsApiAbortUploadSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.abortUploadSession(requestParameters.sessionId, requestParameters.folderId, options).then((request) => request(axios, basePath));
        },
        /**
         * Marks files and folders as favorites of the calling account. Other users do not see the mark, and the entries  stay where they are. Any signed-in user can call it. The call skips unknown ids and items without read access.  It also skips private rooms, their folders and their encrypted files. The call changes data. You can repeat it  with the same body, and a marked item stays listed once. It returns `true` even when it marks nothing. To see  the result, use `GET api/2.0/files/@favorites`. A marked entry in the trash is not listed there until it is  restored. The call reads only `fileIds` and `folderIds` from the body. To delete marks, use `DELETE  api/2.0/files/favorites`. To mark one file, use `GET api/2.0/files/favorites/{fileId}`. A numeric id that is not  a 32-bit integer returns 400. If a string id points to a storage account that is not connected, the call also  returns 400. If it names an unknown storage type, the call returns 404.
         * @summary Add favorite files and folders
         * @param {OperationsApiAddFavoritesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for addFavorites operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-favorites/
         * @throws {RequiredError}
         */
        addFavorites(requestParameters: OperationsApiAddFavoritesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.addFavorites(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that packs files and folders into one archive. The call converts the files of  `fileConvertIds` before it packs them. Requires the right to download the listed items. If the caller can  download none of them, the call returns 403. A room that forbids downloads denies this right to the Read role.  The settings of an external link can deny it too. The call checks the portal\'s own items and the items on  third-party storage as two separate groups. Each group with listed items needs one item the caller can  download. The archive skips the items the caller cannot download and the ids that do not exist. A caller who  is not signed in needs an external link to the items. Without one, the call returns 401. The call queues work.  Repeat `GET api/2.0/files/fileops` until `finished` is true. Then take the archive address from `url`. Do not  repeat the call while the job runs. Until it ends, each call of the same caller returns 403, even with an empty  selection. At other times, an empty selection queues nothing and returns the existing operations. The call  returns the download operations of the caller, including the new one. If no listed item of a group exists, the  call returns 404. The call returns 400 if the body cannot be read or an item of `fileConvertIds` has no `key` or  `value`. An empty `value` packs the file without conversion. Any other `value` must be Latin letters and  digits, with an optional leading dot. Otherwise the call returns 400.  Raises the `folder.downloaded` webhook for each listed folder or room when the job packs it, not for the folders inside. Raises the `file.downloaded` webhook for each listed file when the job packs it, not for the files inside listed folders.
         * @summary Bulk download
         * @param {OperationsApiBulkDownloadRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for bulkDownload operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/bulk-download/
         * @throws {RequiredError}
         */
        bulkDownload(requestParameters: OperationsApiBulkDownloadRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.bulkDownload(requestParameters.downloadRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the conversion status of a file as a list with one entry or none. With `start=true`, the call also  starts the conversion with the format from the portal settings and no password. Requires read access to the  file. Other callers get 403. With `start=true`, the call also requires the right to convert, which a room  manager and a content creator have. Without `start`, the call is read-only. With `start=true`, it queues work.  This is the call to poll after `PUT api/2.0/files/file/{fileId}/checkconversion`. Repeat it until `progress`  is 100 or the list is empty. Read the converted file from `file` and the reason of a failure from `error`. The  call returns a finished entry once and then deletes it. It deletes the entry of a stopped conversion a few  minutes later. So an empty list means the result was already returned, the conversion never started, or no  file has this id. If `fileId` is neither a number nor the id of a third-party file, the call returns 404.
         * @summary Get conversion status
         * @param {OperationsApiCheckConversionStatusRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkConversionStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-conversion-status/
         * @throws {RequiredError}
         */
        checkConversionStatus(requestParameters: OperationsApiCheckConversionStatusRequest, options?: RawAxiosRequestConfig): AxiosPromise<ConversationResultArrayWrapper> {
            return localVarFp.checkConversionStatus(requestParameters.fileId, requestParameters.start, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the listed files and folders that have a same-named item in `destFolderId`. Use it to settle name  clashes before a move or a copy. With `content` true, the call checks the content of each listed folder  instead of the folder. Requires the right to create content in the destination. Other callers get 403. The  call is read-only, though `PUT api/2.0/files/fileops/move` has the same path. An empty list means no clashes.  The call ignores `conflictResolveType`, encrypted files, and ids that do not exist. It checks only the listed  folders the caller can read. To check that the destination accepts the files, use  `GET api/2.0/files/fileops/checkdestfolder`. The call also returns 403 if the destination is an archived room,  a listed folder, or inside one. A file or a plain folder sent to the Rooms, Forms, or AI agents root also  returns 403. A plain folder sent to a knowledge folder or the archive also returns 403. A room sent anywhere  except the Rooms root or the archive also returns 403. If the destination does not exist, the call  returns 404. Without `destFolderId`, the call returns 400.
         * @summary Check move or copy conflicts
         * @param {OperationsApiCheckMoveOrCopyBatchItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkMoveOrCopyBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-batch-items/
         * @throws {RequiredError}
         */
        checkMoveOrCopyBatchItems(requestParameters: OperationsApiCheckMoveOrCopyBatchItemsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileEntryBaseArrayWrapper> {
            return localVarFp.checkMoveOrCopyBatchItems(requestParameters.returnSingleOperation, requestParameters.folderIds, requestParameters.fileIds, requestParameters.destFolderId, requestParameters.conflictResolveType, requestParameters.deleteAfter, requestParameters.content, requestParameters.toFillOut, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the destination folder accepts the listed files before a move or a copy. The call reads only  `fileIds` and `destFolderId` from the request. A form-filling room accepts only PDF forms. Every other folder  accepts every file. A file listed twice counts once. Requires the right to create content in the destination.  Other callers get 403. The call also returns 403 for an archived room and for the Rooms, Forms, and AI agents  section roots. The call is read-only. It does not look for name clashes. To find them, use  `GET api/2.0/files/fileops/move`. If the destination does not exist, the call returns 404. Without  `destFolderId`, the call returns 400.
         * @summary Check the destination folder
         * @param {OperationsApiCheckMoveOrCopyDestFolderRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkMoveOrCopyDestFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-move-or-copy-dest-folder/
         * @throws {RequiredError}
         */
        checkMoveOrCopyDestFolder(requestParameters: OperationsApiCheckMoveOrCopyDestFolderRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<CheckDestFolderWrapper> {
            return localVarFp.checkMoveOrCopyDestFolder(requestParameters.returnSingleOperation, requestParameters.folderIds, requestParameters.fileIds, requestParameters.destFolderId, requestParameters.conflictResolveType, requestParameters.deleteAfter, requestParameters.content, requestParameters.toFillOut, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that copies files and folders into `destFolderId`. With `content` true, the call copies  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to copy every listed item. Other callers get 403. In a room, room managers and content creators can create  content. A room that forbids downloads denies copying to the Read role. Into an AI project, the right to chat  there is enough, and only files can be copied. Each copy is stored there as a new file, whatever  `conflictResolveType` says. A listed folder returns 403 there. A file that is neither a picture nor a document  with readable text returns 415. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. Its `files` and `folders` then name the copies. What a repeated  call does depends on `conflictResolveType`. With `Skip`, it skips clashing files, except encrypted files, rooms,  and copies into knowledge folders. With `Overwrite`, it adds a new version to each earlier copy of a file. With  `Duplicate`, it makes new copies under new names. The call returns the copy operations of the caller, including  the new one. An empty selection queues nothing and returns the existing operations. To find name clashes first,  use `GET api/2.0/files/fileops/move`. To check that the destination accepts the files, use `GET  api/2.0/files/fileops/checkdestfolder`. To move the items instead, use `PUT api/2.0/files/fileops/move`. The  call also returns 403 if the destination is inside a listed folder. A listed folder that would exceed a room or  user quota also returns 403. It also returns 403 if a file to overwrite is locked, open for editing, or not  editable by the caller. A file that is not a PDF form sent to a form-filling room also returns 403. A listed  file too large for a knowledge folder also returns 403. If the destination or a listed file or folder does not  exist, the call returns 404. The call returns 415 for a file format the portal does not accept for upload. It  also returns 415 for a format a knowledge folder cannot index. If a number in `folderIds` or `fileIds` is not a  32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every copied folder, and for its subfolders only within one storage. Raises the `room.copied` webhook for every listed room copied into its own section. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every copied file, and for files inside copied folders only within one storage.
         * @summary Copy files and folders
         * @param {OperationsApiCopyBatchItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for copyBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-batch-items/
         * @throws {RequiredError}
         */
        copyBatchItems(requestParameters: OperationsApiCopyBatchItemsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.copyBatchItems(requestParameters.batchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Opens a chunked upload session for a file in the folder and returns it in a success envelope. This call is  deprecated. Use `POST api/2.0/files/{folderId}/session`, which returns the same session without the envelope.  No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Each  part is at most `chunkUploadSize` from `GET api/2.0/files/settings`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Chunked upload
         * @param {OperationsApiCreateUploadSessionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * @deprecated
         * REST API Reference for createUploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session/
         * @throws {RequiredError}
         */
        createUploadSession(requestParameters: OperationsApiCreateUploadSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionResultWrapper | ThirdPartyChunkedUploadSessionResultWrapper> {
            return localVarFp.createUploadSession(requestParameters.folderId, requestParameters.sessionRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Opens a chunked upload session for a file in the folder and returns it. If `fileSize` is below  `chunkUploadSize` from `GET api/2.0/files/settings`, send the whole file in one  `POST api/2.0/files/{folderId}/session/{sessionId}`. That call stores the file and returns 201. For a larger  file, send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Create an upload session
         * @param {OperationsApiCreateUploadSessionInFolderRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createUploadSessionInFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-upload-session-in-folder/
         * @throws {RequiredError}
         */
        createUploadSessionInFolder(requestParameters: OperationsApiCreateUploadSessionInFolderRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionWrapper | ThirdPartyChunkedUploadSessionWrapper> {
            return localVarFp.createUploadSessionInFolder(requestParameters.folderId, requestParameters.sessionRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that deletes files and folders. With `immediately` false, the call moves them to the  Trash of the caller. With `immediately` true, it deletes them for good. It always deletes for good the items in  the Trash, in a private room, or on a third-party storage. The call deletes a folder with all its content.  Requires the right to delete each listed item. Other callers get 403. In a room, a room manager can delete any  item, and a content creator only their own. The call queues work, and a deletion for good cannot be undone.  Repeat `GET api/2.0/files/fileops` until `finished` is true. A failure on one item shows in `error`, not as a  status code. Do not repeat the call. A repeat deletes for good the items that the first call moved to the Trash.  It moves the items restored in the meantime to the Trash again. After a deletion for good, a repeated call  returns 404. The call returns the delete operations of the caller, including the new one. An empty selection  queues nothing and returns the existing operations. To empty the Trash, use `PUT  api/2.0/files/fileops/emptytrash`. The call also returns 403 if an item is locked by another user or open for  editing. It also returns 403 for a room when `immediately` is false. If a listed file or folder does not exist,  the call returns 404. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.trashed` webhook for every listed folder moved to the trash, not for the folders inside it. Raises the `folder.deleted` webhook instead for a listed folder deleted for good, not moved to the trash. Raises the `room.deleted` webhook for every listed room. Raises the `agent.deleted` webhook instead for a listed AI agent. Raises the `skillSet.deleted` webhook instead for a listed skill set. Raises the `knowledgeBase.deleted` webhook instead for a listed knowledge base. Raises the `file.trashed` webhook for every listed file moved to the trash, not for the files inside listed folders. Raises the `file.deleted` webhook instead for a listed file deleted for good, not moved to the trash.
         * @summary Delete files and folders
         * @param {OperationsApiDeleteBatchItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-batch-items/
         * @throws {RequiredError}
         */
        deleteBatchItems(requestParameters: OperationsApiDeleteBatchItemsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.deleteBatchItems(requestParameters.deleteBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the favorite marks of the calling account from files and folders. The entries themselves stay  unchanged and no longer appear in `GET api/2.0/files/@favorites`. Marks of other users stay. Any signed-in  user can call it. The call skips items without read access. The call changes data. You can repeat it with the  same body. It returns `true` even when it deletes nothing. The call reads only `fileIds` and `folderIds` from  the body. The route also accepts them as repeated query parameters, but only in a request without a body. To  delete the entries themselves, use `PUT api/2.0/files/fileops/delete`. To mark entries again, use  `POST api/2.0/files/favorites`. A numeric id that is not a 32-bit integer returns 400. If a string id points to  a storage account that is not connected, the call also returns 400. If it names an unknown storage type, the  call returns 404.
         * @summary Delete favorite files and folders
         * @param {OperationsApiDeleteFavoritesFromBodyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteFavoritesFromBody operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-favorites-from-body/
         * @throws {RequiredError}
         */
        deleteFavoritesFromBody(requestParameters: OperationsApiDeleteFavoritesFromBodyRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.deleteFavoritesFromBody(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that deletes versions from the history of one file. The file stays with its other  versions. An empty `versions` list deletes the whole file instead. Requires the right to delete the file.  Other callers get 403. A DocSpace admin also gets 403 for a file in the personal documents of another user.  The call queues work, and deleted versions cannot be restored. Repeat `GET api/2.0/files/fileops` until  `finished` is true. A failure during the job shows in `error`, not as a status code. The call skips version  numbers that do not exist, so you can repeat it. The call returns the delete operations of the caller,  including the new one. To delete the file itself, use `PUT api/2.0/files/fileops/delete`. The call also  returns 403 if `versions` includes the current version. It also returns 403 if the file is locked, open for  editing, in an archived room, or in the Trash. If the file does not exist, the call returns 404. The call  returns 400 if the body cannot be read or has no `fileId` or `versions`.  Raises the `file.updated` webhook once for every removed version. Raises the `file.deleted` webhook instead when `versions` is empty, which deletes the whole file for good.
         * @summary Delete file versions
         * @param {OperationsApiDeleteFileVersionsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteFileVersions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file-versions/
         * @throws {RequiredError}
         */
        deleteFileVersions(requestParameters: OperationsApiDeleteFileVersionsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.deleteFileVersions(requestParameters.deleteVersionBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that copies each listed file and folder into the folder that holds it. A copy gets the  name of the original with a number added. The call copies a folder with its content. Requires the right to  create content in the folder that holds each item. Other callers get 403. In a room, a member with the Editing  or Read role also gets 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true.  Do not repeat the call. Each call adds one more copy of every item. The call returns the duplicate operations  of the caller, including the new one. An empty selection queues nothing and returns the existing operations.  To copy items to another folder, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 for an item  in an archived room or in the Trash. If a listed file or folder does not exist, the call returns 404. The call  returns 415 for a file format the portal does not accept for upload. If a number in `folderIds` or `fileIds` is  not a 32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every duplicated folder, the folders inside it included. Raises the `room.copied` webhook for every listed room. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every duplicated file, including the files inside duplicated folders and rooms.
         * @summary Duplicate files and folders
         * @param {OperationsApiDuplicateBatchItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for duplicateBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/duplicate-batch-items/
         * @throws {RequiredError}
         */
        duplicateBatchItems(requestParameters: OperationsApiDuplicateBatchItemsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.duplicateBatchItems(requestParameters.duplicateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that deletes for good the content of the Trash of the caller. With `folderType`, the  call deletes only the items that came from sections or rooms of those types. Without it, the call empties the  whole Trash. Any signed-in user can call it. The call queues work, and the deletion cannot be undone. Repeat  `GET api/2.0/files/fileops` until `finished` is true. You can repeat the call. A repeat while a job of this  call still runs can show `error` for the items that job deleted. On an empty Trash, the call queues nothing and  returns the existing operations. The call returns the delete operations of the caller, including the new one.  To move items to the Trash, use `PUT api/2.0/files/fileops/delete`. If `folderType` is not a folder type, the  call returns 400.  Raises the `folder.deleted` webhook for every folder lying directly in the trash. Raises the `file.deleted` webhook for each file directly in the trash, not for the files inside trashed folders.
         * @summary Empty the Trash folder
         * @param {OperationsApiEmptyTrashRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for emptyTrash operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/empty-trash/
         * @throws {RequiredError}
         */
        emptyTrash(requestParameters: OperationsApiEmptyTrashRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.emptyTrash(requestParameters.single, requestParameters.folderType, options).then((request) => request(axios, basePath));
        },
        /**
         * Stores the file of a chunked upload session from its parts and closes the session. A session from  `POST api/2.0/files/file/{fileId}/edit_session` replaces the content of that file and keeps its version. A  session for a folder creates a file, or adds a new version to the file with the same name. A PDF form loses  its form-filling state. Only the user who opened the session can call it. Other callers get 403. The call  returns 201 with the file. It changes data and deletes the session with its parts. A repeated call returns 404. If the parts do not  add up to the size of the session, the call returns 400. Then send the missing parts and repeat the call. It  returns 402 if the file is over a quota or size limit. A missing, finalized, or expired session returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full Box, Dropbox or WebDAV storage, the call returns 400. The user has to free up  space there first.  Raises the `file.uploaded` webhook without `file.created`.
         * @summary Finalize an upload session
         * @param {OperationsApiFinalizeSessionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for finalizeSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/finalize-session/
         * @throws {RequiredError}
         */
        finalizeSession(requestParameters: OperationsApiFinalizeSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<UploadSessionResponseWrapper | ThirdPartyUploadSessionResponseWrapper> {
            return localVarFp.finalizeSession(requestParameters.folderId, requestParameters.sessionId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the background file operations of the caller that still run or have an unread result. The list starts  with duplications, then moves and copies, deletions, downloads, mark-as-read jobs, and builder runs. Anyone  can call it without signing in. Each caller sees only their own operations. An anonymous caller sees the  operations of their external link session. This is the call to poll. Repeat it until `finished` is true. A  finished operation appears in one answer only, here or in the answer of the call that started it. So an empty  list means nothing is left to report, not that the work failed. An unknown `id` returns an empty list. To read  one kind of operation, use `GET api/2.0/files/fileops/{operationType}`.
         * @summary Get active file operations
         * @param {OperationsApiGetOperationStatusesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getOperationStatuses operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses/
         * @throws {RequiredError}
         */
        getOperationStatuses(requestParameters: OperationsApiGetOperationStatusesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.getOperationStatuses(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the background file operations of the caller of one kind, named by `operationType`. Anyone can call it  without signing in. Each caller sees only their own operations. As in `GET api/2.0/files/fileops`, a finished  operation appears in one answer and then leaves the list. A kind without a queue of its own, such as an import  or a conversion, returns an empty list. To read moves, use `GET api/2.0/files/fileops` and pick the move  records. The path `api/2.0/files/fileops/move` belongs to another operation. If `operationType` is not a known  kind, the call returns 400.
         * @summary Get file operations by type
         * @param {OperationsApiGetOperationStatusesByTypeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getOperationStatusesByType operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-operation-statuses-by-type/
         * @throws {RequiredError}
         */
        getOperationStatusesByType(requestParameters: OperationsApiGetOperationStatusesByTypeRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.getOperationStatusesByType(requestParameters.operationType, requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that clears the new-item badges of files and folders for the caller. Marking a folder  also clears the badges of its content. Other members keep their badges. Any signed-in user can call it. The  call skips the items the caller cannot read and the ids that do not exist, without an error. The call queues  work. Repeat `GET api/2.0/files/fileops` until `finished` is true. You can repeat it with the same body. The  call returns the mark-as-read operations of the caller, including the new one. An empty selection queues  nothing and returns the existing operations. To see new items, use `GET api/2.0/files/{folderId}/news` for a  folder or `GET api/2.0/files/rooms/news` for rooms. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
         * @summary Mark files and folders as read
         * @param {OperationsApiMarkAsReadRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for markAsRead operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/mark-as-read/
         * @throws {RequiredError}
         */
        markAsRead(requestParameters: OperationsApiMarkAsReadRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.markAsRead(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that moves files and folders into `destFolderId`. With `content` true, the call moves  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to remove the items from their source. Other callers get 403. In a room, room managers and content creators  have the right to create content. In a room, a content creator can move only the items they created. The call  queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true. What a repeated call does depends on  `conflictResolveType`. With `Skip`, it changes nothing. With `Overwrite`, it adds to each listed file a new  version of itself. With `Duplicate`, it gives each listed folder a new name and a new id. The call returns the  move operations of the caller, including the new one. An empty selection queues nothing and returns the  existing operations. A room can move only between the Rooms section and the archive. Moving into an AI project  returns 403. To archive a room, use  `PUT api/2.0/files/rooms/{id}/archive`. To find name clashes first, use `GET api/2.0/files/fileops/move`. To  check that the destination accepts the files, use `GET api/2.0/files/fileops/checkdestfolder`. To keep the  originals, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 if the destination is inside a  listed folder. A listed folder that would exceed a room or user quota also returns 403. It also returns 403 if  a listed file is locked or open for editing. A file open for editing inside a listed folder also returns 403.  A file to overwrite that is locked, open for editing, or not editable by the caller also returns 403. A file  that is not a PDF form sent to a form-filling room also returns 403. A folder or several files moved into a  form-filling room from outside also return 403. A listed file too large for a knowledge folder also returns  403. If the destination or a listed file or folder does not exist, the call returns 404. The call returns 415  for a file format the portal does not accept for upload. It also returns 415 for a format a knowledge folder  cannot index. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.moved` webhook for each listed folder, and for subfolders of a merged folder. Raises the `folder.copied` webhook instead for a listed folder merged into an existing one. Raises the `folder.restored` webhook instead for a folder moved out of the trash. Raises the `room.archived` webhook for every listed room moved to the archive. Raises the `room.restored` webhook for every listed room moved out of the archive. Raises the `file.moved` webhook for each listed file, and for files of merged folders. Raises the `file.restored` webhook instead for a file moved out of the trash.
         * @summary Move files and folders
         * @param {OperationsApiMoveBatchItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for moveBatchItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/move-batch-items/
         * @throws {RequiredError}
         */
        moveBatchItems(requestParameters: OperationsApiMoveBatchItemsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.moveBatchItems(requestParameters.batchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts the conversion of a file into an editable format and returns the conversion entry to poll. You can omit  the whole body. If `outputType` is empty, the call uses the default format for the type of the file. With  `createNewIfExist=true`, the call creates a new file beside the source. With `false`, the default, it replaces  the converted file that already exists. With `sync=true`, the call converts within the request and returns the  finished result. Use it only for small documents. Requires the right to convert the file, which a room manager  and a content creator have. Other callers get 403. Without `sync`, the call queues work. While a queued  conversion runs, a repeated call without `sync` queues nothing. Otherwise, each call converts the file again.  After this call, repeat `GET api/2.0/files/file/{fileId}/checkconversion` until `progress` is 100. Then read the  converted file from `file`. If the format needs no conversion, the call queues nothing and returns the current  status. For a file that needs conversion, an `outputType` it cannot convert to returns 400. To save a PDF copy  in another folder, use `POST api/2.0/files/file/{id}/saveaspdf`.
         * @summary Start file conversion
         * @param {OperationsApiStartFileConversionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startFileConversion operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-file-conversion/
         * @throws {RequiredError}
         */
        startFileConversion(requestParameters: OperationsApiStartFileConversionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ConversationResultArrayWrapper> {
            return localVarFp.startFileConversion(requestParameters.fileId, requestParameters.checkConversionRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Cancels a background file operation of the caller and returns the operations that are left. Without `id`, the  call cancels every running operation of the caller. Anyone can call it without signing in. A caller can cancel  only their own operations. An anonymous caller reaches only the operations of their external link session. The  call stops the job but does not undo it. Items already copied, moved, or deleted stay that way. You can repeat  the call. An unknown `id` cancels nothing and is not an error. The answer is usually empty. After the job  stops, `GET api/2.0/files/fileops` lists it once, finished, with the status `Canceled`.
         * @summary Cancel file operations
         * @param {OperationsApiTerminateTasksRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateTasks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tasks/
         * @throws {RequiredError}
         */
        terminateTasks(requestParameters: OperationsApiTerminateTasksRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.terminateTasks(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the comment of one version of a file and returns the stored comment. An empty comment clears it.  Requires the right to change the version history, which a room manager and a content creator have. Other  callers get 403, including an editor of another user\'s file. The call changes data, and you can repeat it with  the same body. If the version does not exist, the call returns 400. If no file has this id, the call  returns 404. A file that another user locked or a file in the trash also returns 403. An encrypted file of a  private room returns 403 for every caller. To read the comments of all versions, use  `GET api/2.0/files/file/{fileId}/edit/history`.  Raises the `file.updated` webhook.
         * @summary Update a comment
         * @param {OperationsApiUpdateFileCommentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateFileComment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-comment/
         * @throws {RequiredError}
         */
        updateFileComment(requestParameters: OperationsApiUpdateFileCommentRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.updateFileComment(requestParameters.fileId, requestParameters.updateCommentRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Uploads one part of a file to a chunked upload session under the number in `chunkNumber`. The session keeps  parts by number. So you can resend a failed part with the same number. Without `chunkNumber`, the call numbers  parts in the order they arrive. Split the file into parts of at most `chunkUploadSize` from  `GET api/2.0/files/settings`. Only the user who opened the session can call it. Other callers get 403. The  call ignores the folder in the path. It changes data. With `chunkNumber`, a repeated part replaces the part with that number. Without  it, the session stores a repeated part as the next part. Then the file has that part twice, or the session  never stores the file. The call returns the session, not the file. After the last part, store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. A session below `chunkUploadSize` stores the file  on this call but still needs that call. In such a session, each repeated call stores the file again and adds a  version. A session from `POST api/2.0/files/file/{fileId}/edit_session` keeps the version instead. To store the  file with the last part, use `POST api/2.0/files/{folderId}/session/{sessionId}`. The call returns 400 if the  request has no `File` part, or `chunkNumber` is below 1. It returns 402 if the part is over `chunkUploadSize`,  or the file is over a quota or size limit. If the session does not exist, is finalized, or has expired, the  call returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.
         * @summary Upload a numbered chunk
         * @param {OperationsApiUploadAsyncSessionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for uploadAsyncSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-async-session/
         * @throws {RequiredError}
         */
        uploadAsyncSession(requestParameters: OperationsApiUploadAsyncSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionWrapper | ThirdPartyChunkedUploadSessionWrapper> {
            return localVarFp.uploadAsyncSession(requestParameters.folderId, requestParameters.sessionId, requestParameters.chunkNumber, requestParameters.file, options).then((request) => request(axios, basePath));
        },
        /**
         * Uploads the next part of a file to a chunked upload session. Send the part as the multipart `File` field. The  call adds parts in the order they arrive. Do not send two parts to one session at the same time. Only the user  who opened the session can call it. Other callers get 403. The call finds the session by its ID and ignores the  folder in the path.  The call changes data. Do not repeat a part. The session stores a repeated part as the next part. Then the file  has that part twice, or the session never stores the file. While bytes are missing, the response has `uploaded`  false. When the parts reach the size of the session, the call stores the file. It then returns 201, `uploaded`  true, and the file in `file`. A session below `chunkUploadSize` from `GET api/2.0/files/settings` stores the  file on the first call. It needs no `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. After the call  that stores the file, a repeated call returns 404. The call returns 400 if the request has no `File` part. It  returns 402 if the part is over `chunkUploadSize`, or the file is over a quota or size limit. If the session  does not exist, is finalized, or has expired, the call returns 404. If the file is not a PDF and the room is a  form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.  Raises the `file.uploaded` webhook on the request that completes the upload, without `file.created`.
         * @summary Upload the next chunk
         * @param {OperationsApiUploadSessionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for uploadSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-session/
         * @throws {RequiredError}
         */
        uploadSession(requestParameters: OperationsApiUploadSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<UploadSessionResponseWrapper | ThirdPartyUploadSessionResponseWrapper> {
            return localVarFp.uploadSession(requestParameters.folderId, requestParameters.sessionId, requestParameters.file, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for abortUploadSession operation in OperationsApi.
 * @export
 * @interface OperationsApiAbortUploadSessionRequest
 */
export interface OperationsApiAbortUploadSessionRequest {
    /**
     * The session to cancel, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own.
     * @type {string}
     * @memberof OperationsApiAbortUploadSession
     */
    readonly sessionId: string

    /**
     * The folder the session was opened against. Take it from the path the session was created on.
     * @type {number | string}
     * @memberof OperationsApiAbortUploadSession
     */
    readonly folderId: number | string
}

/**
 * Request parameters for addFavorites operation in OperationsApi.
 * @export
 * @interface OperationsApiAddFavoritesRequest
 */
export interface OperationsApiAddFavoritesRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof OperationsApiAddFavorites
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for bulkDownload operation in OperationsApi.
 * @export
 * @interface OperationsApiBulkDownloadRequest
 */
export interface OperationsApiBulkDownloadRequest {
    /**
     * 
     * @type {DownloadRequestDto}
     * @memberof OperationsApiBulkDownload
     */
    readonly downloadRequestDto?: DownloadRequestDto
}

/**
 * Request parameters for checkConversionStatus operation in OperationsApi.
 * @export
 * @interface OperationsApiCheckConversionStatusRequest
 */
export interface OperationsApiCheckConversionStatusRequest {
    /**
     * The file whose conversion is asked about.
     * @type {number | string}
     * @memberof OperationsApiCheckConversionStatus
     */
    readonly fileId: number | string

    /**
     * Whether to start the conversion as well: `true` queues it with the default output format and no password,  `false` only reports what the portal already knows.
     * @type {boolean}
     * @memberof OperationsApiCheckConversionStatus
     */
    readonly start?: boolean
}

/**
 * Request parameters for checkMoveOrCopyBatchItems operation in OperationsApi.
 * @export
 * @interface OperationsApiCheckMoveOrCopyBatchItemsRequest
 */
export interface OperationsApiCheckMoveOrCopyBatchItemsRequest {
    /**
     * Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly returnSingleOperation?: boolean

    /**
     * The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list.
     * @type {Array<string>}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly folderIds?: Array<string> | null

    /**
     * The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list.
     * @type {Array<string>}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly fileIds?: Array<string> | null

    /**
     * The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room.
     * @type {string}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly destFolderId?: string

    /**
     * What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash.
     * @type {FileConflictResolveType}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly conflictResolveType?: FileConflictResolveType

    /**
     * Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly deleteAfter?: boolean

    /**
     * What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly content?: boolean

    /**
     * Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyBatchItems
     */
    readonly toFillOut?: boolean
}

/**
 * Request parameters for checkMoveOrCopyDestFolder operation in OperationsApi.
 * @export
 * @interface OperationsApiCheckMoveOrCopyDestFolderRequest
 */
export interface OperationsApiCheckMoveOrCopyDestFolderRequest {
    /**
     * Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly returnSingleOperation?: boolean

    /**
     * The folders to move or copy, by id. A number addresses a folder stored in the portal itself, a string  addresses a folder on a connected third-party account, and both kinds may be sent in one list.
     * @type {Array<string>}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly folderIds?: Array<string> | null

    /**
     * The files to move or copy, by id. A number addresses a file stored in the portal itself, a string addresses a  file on a connected third-party account, and both kinds may be sent in one list.
     * @type {Array<string>}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly fileIds?: Array<string> | null

    /**
     * The folder the items go to, by id — a number for a folder stored in the portal itself, a string for a folder  on a connected third-party account. Take it from a folder listing such as `GET api/2.0/files/@root`; the  caller has to be allowed to create items in it, and the id of a room addresses the root of that room.
     * @type {string}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly destFolderId?: string

    /**
     * What happens to an item whose name is already taken in the destination folder: `skip` leaves it where it is,  `overwrite` replaces the entry at the destination, and `duplicate` places it beside that entry under a name  with a numeric suffix. `GET api/2.0/files/fileops/move` reports which items would clash.
     * @type {FileConflictResolveType}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly conflictResolveType?: FileConflictResolveType

    /**
     * Whether the finished operation is still reported: `false` keeps its final record readable through  `GET api/2.0/files/fileops` until it has been read once, `true` drops the record as soon as the work is done.  It deletes nothing: a move takes the sources away in any case, and a copy always leaves them.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly deleteAfter?: boolean

    /**
     * What is taken from a listed folder: `false` moves or copies the folder itself, `true` takes only what it  contains, so its files and subfolders land in the destination and the folder is not recreated there.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly content?: boolean

    /**
     * Marks every copied PDF form as a draft prepared for filling, which is how such a copy reports its filling  status in a virtual data room. Files that are not forms are left unaffected.
     * @type {boolean}
     * @memberof OperationsApiCheckMoveOrCopyDestFolder
     */
    readonly toFillOut?: boolean
}

/**
 * Request parameters for copyBatchItems operation in OperationsApi.
 * @export
 * @interface OperationsApiCopyBatchItemsRequest
 */
export interface OperationsApiCopyBatchItemsRequest {
    /**
     * 
     * @type {BatchRequestDto}
     * @memberof OperationsApiCopyBatchItems
     */
    readonly batchRequestDto?: BatchRequestDto
}

/**
 * Request parameters for createUploadSession operation in OperationsApi.
 * @export
 * @interface OperationsApiCreateUploadSessionRequest
 */
export interface OperationsApiCreateUploadSessionRequest {
    /**
     * The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not.
     * @type {number | string}
     * @memberof OperationsApiCreateUploadSession
     */
    readonly folderId: number | string

    /**
     * The file the session is opened for, and how a clash with an existing name is settled.
     * @type {SessionRequest}
     * @memberof OperationsApiCreateUploadSession
     */
    readonly sessionRequest: SessionRequest
}

/**
 * Request parameters for createUploadSessionInFolder operation in OperationsApi.
 * @export
 * @interface OperationsApiCreateUploadSessionInFolderRequest
 */
export interface OperationsApiCreateUploadSessionInFolderRequest {
    /**
     * The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an  ordinary folder inside one is accepted, a section root is not.
     * @type {number | string}
     * @memberof OperationsApiCreateUploadSessionInFolder
     */
    readonly folderId: number | string

    /**
     * The file the session is opened for, and how a clash with an existing name is settled.
     * @type {SessionRequest}
     * @memberof OperationsApiCreateUploadSessionInFolder
     */
    readonly sessionRequest: SessionRequest
}

/**
 * Request parameters for deleteBatchItems operation in OperationsApi.
 * @export
 * @interface OperationsApiDeleteBatchItemsRequest
 */
export interface OperationsApiDeleteBatchItemsRequest {
    /**
     * 
     * @type {DeleteBatchRequestDto}
     * @memberof OperationsApiDeleteBatchItems
     */
    readonly deleteBatchRequestDto?: DeleteBatchRequestDto
}

/**
 * Request parameters for deleteFavoritesFromBody operation in OperationsApi.
 * @export
 * @interface OperationsApiDeleteFavoritesFromBodyRequest
 */
export interface OperationsApiDeleteFavoritesFromBodyRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof OperationsApiDeleteFavoritesFromBody
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for deleteFileVersions operation in OperationsApi.
 * @export
 * @interface OperationsApiDeleteFileVersionsRequest
 */
export interface OperationsApiDeleteFileVersionsRequest {
    /**
     * 
     * @type {DeleteVersionBatchRequestDto}
     * @memberof OperationsApiDeleteFileVersions
     */
    readonly deleteVersionBatchRequestDto?: DeleteVersionBatchRequestDto
}

/**
 * Request parameters for duplicateBatchItems operation in OperationsApi.
 * @export
 * @interface OperationsApiDuplicateBatchItemsRequest
 */
export interface OperationsApiDuplicateBatchItemsRequest {
    /**
     * 
     * @type {DuplicateRequestDto}
     * @memberof OperationsApiDuplicateBatchItems
     */
    readonly duplicateRequestDto?: DuplicateRequestDto
}

/**
 * Request parameters for emptyTrash operation in OperationsApi.
 * @export
 * @interface OperationsApiEmptyTrashRequest
 */
export interface OperationsApiEmptyTrashRequest {
    /**
     * Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every delete operation that the caller has running or unread.
     * @type {boolean}
     * @memberof OperationsApiEmptyTrash
     */
    readonly single?: boolean

    /**
     * Limits the sweep to the items whose original location was inside a section or a room of one of the named  types, leaving the rest of the Trash untouched; without the parameter the whole Trash is emptied. `5` covers  what was deleted from personal documents, `14` what was deleted from rooms.
     * @type {Array<0 | 1 | 2 | 3 | 5 | 6 | 8 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 19 | 20 | 21 | 22 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42>}
     * @memberof OperationsApiEmptyTrash
     */
    readonly folderType?: Array<EmptyTrashFolderTypeEnum>
}

/**
 * Request parameters for finalizeSession operation in OperationsApi.
 * @export
 * @interface OperationsApiFinalizeSessionRequest
 */
export interface OperationsApiFinalizeSessionRequest {
    /**
     * The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
     * @type {number | string}
     * @memberof OperationsApiFinalizeSession
     */
    readonly folderId: number | string

    /**
     * The session to assemble, as returned in `id` when it was created: a 32-character hexadecimal string that  identifies the session on its own.
     * @type {string}
     * @memberof OperationsApiFinalizeSession
     */
    readonly sessionId: string
}

/**
 * Request parameters for getOperationStatuses operation in OperationsApi.
 * @export
 * @interface OperationsApiGetOperationStatusesRequest
 */
export interface OperationsApiGetOperationStatusesRequest {
    /**
     * The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error.
     * @type {string}
     * @memberof OperationsApiGetOperationStatuses
     */
    readonly id?: string
}

/**
 * Request parameters for getOperationStatusesByType operation in OperationsApi.
 * @export
 * @interface OperationsApiGetOperationStatusesByTypeRequest
 */
export interface OperationsApiGetOperationStatusesByTypeRequest {
    /**
     * The kind of operation the answer is limited to. Only the kinds that have a queue of their own ever carry  records — a copy, a deletion, a download, a mark-as-read and a duplication — and moves cannot be read through  this route at all, because its address belongs to another operation.
     * @type {FileOperationType}
     * @memberof OperationsApiGetOperationStatusesByType
     */
    readonly operationType: FileOperationType

    /**
     * The operation to report on, as returned in `id` when it was started; without it every operation of the caller  is reported. An id that is not among the caller\'s operations gives an empty answer rather than an error.
     * @type {string}
     * @memberof OperationsApiGetOperationStatusesByType
     */
    readonly id?: string
}

/**
 * Request parameters for markAsRead operation in OperationsApi.
 * @export
 * @interface OperationsApiMarkAsReadRequest
 */
export interface OperationsApiMarkAsReadRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof OperationsApiMarkAsRead
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for moveBatchItems operation in OperationsApi.
 * @export
 * @interface OperationsApiMoveBatchItemsRequest
 */
export interface OperationsApiMoveBatchItemsRequest {
    /**
     * 
     * @type {BatchRequestDto}
     * @memberof OperationsApiMoveBatchItems
     */
    readonly batchRequestDto?: BatchRequestDto
}

/**
 * Request parameters for startFileConversion operation in OperationsApi.
 * @export
 * @interface OperationsApiStartFileConversionRequest
 */
export interface OperationsApiStartFileConversionRequest {
    /**
     * The file to convert.
     * @type {number | string}
     * @memberof OperationsApiStartFileConversion
     */
    readonly fileId: number | string

    /**
     * The parameters of the conversion. The whole body may be omitted, in which case the defaults of the portal  apply.
     * @type {CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto}
     * @memberof OperationsApiStartFileConversion
     */
    readonly checkConversionRequestDto?: CheckConversionRequestDto | ThirdPartyCheckConversionRequestDto
}

/**
 * Request parameters for terminateTasks operation in OperationsApi.
 * @export
 * @interface OperationsApiTerminateTasksRequest
 */
export interface OperationsApiTerminateTasksRequest {
    /**
     * The operation to cancel, as returned in `id` when it was started. A call that leaves the route segment out  cancels every operation of the caller, and an id that is not among their operations cancels nothing without  being an error.
     * @type {string}
     * @memberof OperationsApiTerminateTasks
     */
    readonly id: string
}

/**
 * Request parameters for updateFileComment operation in OperationsApi.
 * @export
 * @interface OperationsApiUpdateFileCommentRequest
 */
export interface OperationsApiUpdateFileCommentRequest {
    /**
     * The file whose version comment is replaced.
     * @type {number | string}
     * @memberof OperationsApiUpdateFileComment
     */
    readonly fileId: number | string

    /**
     * The version and the comment to store on it.
     * @type {UpdateCommentRequest}
     * @memberof OperationsApiUpdateFileComment
     */
    readonly updateCommentRequest: UpdateCommentRequest
}

/**
 * Request parameters for uploadAsyncSession operation in OperationsApi.
 * @export
 * @interface OperationsApiUploadAsyncSessionRequest
 */
export interface OperationsApiUploadAsyncSessionRequest {
    /**
     * The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
     * @type {number | string}
     * @memberof OperationsApiUploadAsyncSession
     */
    readonly folderId: number | string

    /**
     * The session this part belongs to, as returned in `id` when it was created; a 32-character hexadecimal string.
     * @type {string}
     * @memberof OperationsApiUploadAsyncSession
     */
    readonly sessionId: string

    /**
     * The position of this part in the file, counted from 1. Sending the same number again replaces that part  instead of adding one, which is how a failed part is retried; leaving the number out makes the server count  the parts itself.
     * @type {number}
     * @memberof OperationsApiUploadAsyncSession
     */
    readonly chunkNumber?: number

    /**
     * The part of the file to store, sent as the multipart field of the same name. It is kept under the number given  beside it, and a part larger than the portal chunk size is refused.
     * @type {File}
     * @memberof OperationsApiUploadAsyncSession
     */
    readonly file?: File
}

/**
 * Request parameters for uploadSession operation in OperationsApi.
 * @export
 * @interface OperationsApiUploadSessionRequest
 */
export interface OperationsApiUploadSessionRequest {
    /**
     * The folder the session was opened against. It is part of the route only and is not matched against the  session, which is found by its own id.
     * @type {number | string}
     * @memberof OperationsApiUploadSession
     */
    readonly folderId: number | string

    /**
     * The session this part belongs to, as returned in `id` when it was created; the parts of one session must be  sent one after another, not in parallel.
     * @type {string}
     * @memberof OperationsApiUploadSession
     */
    readonly sessionId: string

    /**
     * The next part of the file, sent as the multipart field of the same name. Parts are appended in the order they  arrive, and a part larger than the portal chunk size is refused.
     * @type {File}
     * @memberof OperationsApiUploadSession
     */
    readonly file?: File
}

/**
 * OperationsApi - object-oriented interface
 * @export
 * @class OperationsApi
 * @extends {BaseAPI}
 */
export class OperationsApi extends BaseAPI {
    /**
     * Deletes a chunked upload session and the parts it has received. The file does not appear in the folder. Only  the account that opened the session can delete it. Other callers get 403. The call cannot be undone, and a  repeated call returns 404. The call returns 404 if the session does not exist, is finalized, has expired, or  was opened for another folder. The response has no body. A session expires 12 hours after it opens or gets its  last part. So an abandoned upload needs no call.
     * @summary Abort an upload session
     * @param {FilesOperationsApiAbortUploadSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public abortUploadSession(requestParameters: OperationsApiAbortUploadSessionRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).abortUploadSession(requestParameters.sessionId, requestParameters.folderId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Marks files and folders as favorites of the calling account. Other users do not see the mark, and the entries  stay where they are. Any signed-in user can call it. The call skips unknown ids and items without read access.  It also skips private rooms, their folders and their encrypted files. The call changes data. You can repeat it  with the same body, and a marked item stays listed once. It returns `true` even when it marks nothing. To see  the result, use `GET api/2.0/files/@favorites`. A marked entry in the trash is not listed there until it is  restored. The call reads only `fileIds` and `folderIds` from the body. To delete marks, use `DELETE  api/2.0/files/favorites`. To mark one file, use `GET api/2.0/files/favorites/{fileId}`. A numeric id that is not  a 32-bit integer returns 400. If a string id points to a storage account that is not connected, the call also  returns 400. If it names an unknown storage type, the call returns 404.
     * @summary Add favorite files and folders
     * @param {FilesOperationsApiAddFavoritesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public addFavorites(requestParameters: OperationsApiAddFavoritesRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).addFavorites(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that packs files and folders into one archive. The call converts the files of  `fileConvertIds` before it packs them. Requires the right to download the listed items. If the caller can  download none of them, the call returns 403. A room that forbids downloads denies this right to the Read role.  The settings of an external link can deny it too. The call checks the portal\'s own items and the items on  third-party storage as two separate groups. Each group with listed items needs one item the caller can  download. The archive skips the items the caller cannot download and the ids that do not exist. A caller who  is not signed in needs an external link to the items. Without one, the call returns 401. The call queues work.  Repeat `GET api/2.0/files/fileops` until `finished` is true. Then take the archive address from `url`. Do not  repeat the call while the job runs. Until it ends, each call of the same caller returns 403, even with an empty  selection. At other times, an empty selection queues nothing and returns the existing operations. The call  returns the download operations of the caller, including the new one. If no listed item of a group exists, the  call returns 404. The call returns 400 if the body cannot be read or an item of `fileConvertIds` has no `key` or  `value`. An empty `value` packs the file without conversion. Any other `value` must be Latin letters and  digits, with an optional leading dot. Otherwise the call returns 400.  Raises the `folder.downloaded` webhook for each listed folder or room when the job packs it, not for the folders inside. Raises the `file.downloaded` webhook for each listed file when the job packs it, not for the files inside listed folders.
     * @summary Bulk download
     * @param {FilesOperationsApiBulkDownloadRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public bulkDownload(requestParameters: OperationsApiBulkDownloadRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).bulkDownload(requestParameters.downloadRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the conversion status of a file as a list with one entry or none. With `start=true`, the call also  starts the conversion with the format from the portal settings and no password. Requires read access to the  file. Other callers get 403. With `start=true`, the call also requires the right to convert, which a room  manager and a content creator have. Without `start`, the call is read-only. With `start=true`, it queues work.  This is the call to poll after `PUT api/2.0/files/file/{fileId}/checkconversion`. Repeat it until `progress`  is 100 or the list is empty. Read the converted file from `file` and the reason of a failure from `error`. The  call returns a finished entry once and then deletes it. It deletes the entry of a stopped conversion a few  minutes later. So an empty list means the result was already returned, the conversion never started, or no  file has this id. If `fileId` is neither a number nor the id of a third-party file, the call returns 404.
     * @summary Get conversion status
     * @param {FilesOperationsApiCheckConversionStatusRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public checkConversionStatus(requestParameters: OperationsApiCheckConversionStatusRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).checkConversionStatus(requestParameters.fileId, requestParameters.start, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the listed files and folders that have a same-named item in `destFolderId`. Use it to settle name  clashes before a move or a copy. With `content` true, the call checks the content of each listed folder  instead of the folder. Requires the right to create content in the destination. Other callers get 403. The  call is read-only, though `PUT api/2.0/files/fileops/move` has the same path. An empty list means no clashes.  The call ignores `conflictResolveType`, encrypted files, and ids that do not exist. It checks only the listed  folders the caller can read. To check that the destination accepts the files, use  `GET api/2.0/files/fileops/checkdestfolder`. The call also returns 403 if the destination is an archived room,  a listed folder, or inside one. A file or a plain folder sent to the Rooms, Forms, or AI agents root also  returns 403. A plain folder sent to a knowledge folder or the archive also returns 403. A room sent anywhere  except the Rooms root or the archive also returns 403. If the destination does not exist, the call  returns 404. Without `destFolderId`, the call returns 400.
     * @summary Check move or copy conflicts
     * @param {FilesOperationsApiCheckMoveOrCopyBatchItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public checkMoveOrCopyBatchItems(requestParameters: OperationsApiCheckMoveOrCopyBatchItemsRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).checkMoveOrCopyBatchItems(requestParameters.returnSingleOperation, requestParameters.folderIds, requestParameters.fileIds, requestParameters.destFolderId, requestParameters.conflictResolveType, requestParameters.deleteAfter, requestParameters.content, requestParameters.toFillOut, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the destination folder accepts the listed files before a move or a copy. The call reads only  `fileIds` and `destFolderId` from the request. A form-filling room accepts only PDF forms. Every other folder  accepts every file. A file listed twice counts once. Requires the right to create content in the destination.  Other callers get 403. The call also returns 403 for an archived room and for the Rooms, Forms, and AI agents  section roots. The call is read-only. It does not look for name clashes. To find them, use  `GET api/2.0/files/fileops/move`. If the destination does not exist, the call returns 404. Without  `destFolderId`, the call returns 400.
     * @summary Check the destination folder
     * @param {FilesOperationsApiCheckMoveOrCopyDestFolderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public checkMoveOrCopyDestFolder(requestParameters: OperationsApiCheckMoveOrCopyDestFolderRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).checkMoveOrCopyDestFolder(requestParameters.returnSingleOperation, requestParameters.folderIds, requestParameters.fileIds, requestParameters.destFolderId, requestParameters.conflictResolveType, requestParameters.deleteAfter, requestParameters.content, requestParameters.toFillOut, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that copies files and folders into `destFolderId`. With `content` true, the call copies  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to copy every listed item. Other callers get 403. In a room, room managers and content creators can create  content. A room that forbids downloads denies copying to the Read role. Into an AI project, the right to chat  there is enough, and only files can be copied. Each copy is stored there as a new file, whatever  `conflictResolveType` says. A listed folder returns 403 there. A file that is neither a picture nor a document  with readable text returns 415. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. Its `files` and `folders` then name the copies. What a repeated  call does depends on `conflictResolveType`. With `Skip`, it skips clashing files, except encrypted files, rooms,  and copies into knowledge folders. With `Overwrite`, it adds a new version to each earlier copy of a file. With  `Duplicate`, it makes new copies under new names. The call returns the copy operations of the caller, including  the new one. An empty selection queues nothing and returns the existing operations. To find name clashes first,  use `GET api/2.0/files/fileops/move`. To check that the destination accepts the files, use `GET  api/2.0/files/fileops/checkdestfolder`. To move the items instead, use `PUT api/2.0/files/fileops/move`. The  call also returns 403 if the destination is inside a listed folder. A listed folder that would exceed a room or  user quota also returns 403. It also returns 403 if a file to overwrite is locked, open for editing, or not  editable by the caller. A file that is not a PDF form sent to a form-filling room also returns 403. A listed  file too large for a knowledge folder also returns 403. If the destination or a listed file or folder does not  exist, the call returns 404. The call returns 415 for a file format the portal does not accept for upload. It  also returns 415 for a format a knowledge folder cannot index. If a number in `folderIds` or `fileIds` is not a  32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every copied folder, and for its subfolders only within one storage. Raises the `room.copied` webhook for every listed room copied into its own section. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every copied file, and for files inside copied folders only within one storage.
     * @summary Copy files and folders
     * @param {FilesOperationsApiCopyBatchItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public copyBatchItems(requestParameters: OperationsApiCopyBatchItemsRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).copyBatchItems(requestParameters.batchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Opens a chunked upload session for a file in the folder and returns it in a success envelope. This call is  deprecated. Use `POST api/2.0/files/{folderId}/session`, which returns the same session without the envelope.  No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Each  part is at most `chunkUploadSize` from `GET api/2.0/files/settings`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
     * @summary Chunked upload
     * @param {FilesOperationsApiCreateUploadSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @deprecated
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public createUploadSession(requestParameters: OperationsApiCreateUploadSessionRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionResultWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Chunked upload (third-party storage)
     * @param {FilesOperationsApiCreateUploadSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public createUploadSession(requestParameters: OperationsApiCreateUploadSessionRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyChunkedUploadSessionResultWrapper>;
    public createUploadSession(requestParameters: OperationsApiCreateUploadSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionResultWrapper | ThirdPartyChunkedUploadSessionResultWrapper>;
    public createUploadSession(requestParameters: OperationsApiCreateUploadSessionRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).createUploadSession(requestParameters.folderId, requestParameters.sessionRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Opens a chunked upload session for a file in the folder and returns it. If `fileSize` is below  `chunkUploadSize` from `GET api/2.0/files/settings`, send the whole file in one  `POST api/2.0/files/{folderId}/session/{sessionId}`. That call stores the file and returns 201. For a larger  file, send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Then store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the  folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has  it there only as a content creator. In My documents, the owner and anyone with read and write access to the  folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project,  the right to chat in the project is required instead. The file is stored in the project itself, visible to its  uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with  readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist  yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With  false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this  way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call  returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase  UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or  for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder  gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an  instructions room. If the installation does not allow uploads with this extension, the call returns 415.  If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a  `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
     * @summary Create an upload session
     * @param {FilesOperationsApiCreateUploadSessionInFolderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public createUploadSessionInFolder(requestParameters: OperationsApiCreateUploadSessionInFolderRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Create an upload session (third-party storage)
     * @param {FilesOperationsApiCreateUploadSessionInFolderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public createUploadSessionInFolder(requestParameters: OperationsApiCreateUploadSessionInFolderRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyChunkedUploadSessionWrapper>;
    public createUploadSessionInFolder(requestParameters: OperationsApiCreateUploadSessionInFolderRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionWrapper | ThirdPartyChunkedUploadSessionWrapper>;
    public createUploadSessionInFolder(requestParameters: OperationsApiCreateUploadSessionInFolderRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).createUploadSessionInFolder(requestParameters.folderId, requestParameters.sessionRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that deletes files and folders. With `immediately` false, the call moves them to the  Trash of the caller. With `immediately` true, it deletes them for good. It always deletes for good the items in  the Trash, in a private room, or on a third-party storage. The call deletes a folder with all its content.  Requires the right to delete each listed item. Other callers get 403. In a room, a room manager can delete any  item, and a content creator only their own. The call queues work, and a deletion for good cannot be undone.  Repeat `GET api/2.0/files/fileops` until `finished` is true. A failure on one item shows in `error`, not as a  status code. Do not repeat the call. A repeat deletes for good the items that the first call moved to the Trash.  It moves the items restored in the meantime to the Trash again. After a deletion for good, a repeated call  returns 404. The call returns the delete operations of the caller, including the new one. An empty selection  queues nothing and returns the existing operations. To empty the Trash, use `PUT  api/2.0/files/fileops/emptytrash`. The call also returns 403 if an item is locked by another user or open for  editing. It also returns 403 for a room when `immediately` is false. If a listed file or folder does not exist,  the call returns 404. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.trashed` webhook for every listed folder moved to the trash, not for the folders inside it. Raises the `folder.deleted` webhook instead for a listed folder deleted for good, not moved to the trash. Raises the `room.deleted` webhook for every listed room. Raises the `agent.deleted` webhook instead for a listed AI agent. Raises the `skillSet.deleted` webhook instead for a listed skill set. Raises the `knowledgeBase.deleted` webhook instead for a listed knowledge base. Raises the `file.trashed` webhook for every listed file moved to the trash, not for the files inside listed folders. Raises the `file.deleted` webhook instead for a listed file deleted for good, not moved to the trash.
     * @summary Delete files and folders
     * @param {FilesOperationsApiDeleteBatchItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public deleteBatchItems(requestParameters: OperationsApiDeleteBatchItemsRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).deleteBatchItems(requestParameters.deleteBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the favorite marks of the calling account from files and folders. The entries themselves stay  unchanged and no longer appear in `GET api/2.0/files/@favorites`. Marks of other users stay. Any signed-in  user can call it. The call skips items without read access. The call changes data. You can repeat it with the  same body. It returns `true` even when it deletes nothing. The call reads only `fileIds` and `folderIds` from  the body. The route also accepts them as repeated query parameters, but only in a request without a body. To  delete the entries themselves, use `PUT api/2.0/files/fileops/delete`. To mark entries again, use  `POST api/2.0/files/favorites`. A numeric id that is not a 32-bit integer returns 400. If a string id points to  a storage account that is not connected, the call also returns 400. If it names an unknown storage type, the  call returns 404.
     * @summary Delete favorite files and folders
     * @param {FilesOperationsApiDeleteFavoritesFromBodyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public deleteFavoritesFromBody(requestParameters: OperationsApiDeleteFavoritesFromBodyRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).deleteFavoritesFromBody(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that deletes versions from the history of one file. The file stays with its other  versions. An empty `versions` list deletes the whole file instead. Requires the right to delete the file.  Other callers get 403. A DocSpace admin also gets 403 for a file in the personal documents of another user.  The call queues work, and deleted versions cannot be restored. Repeat `GET api/2.0/files/fileops` until  `finished` is true. A failure during the job shows in `error`, not as a status code. The call skips version  numbers that do not exist, so you can repeat it. The call returns the delete operations of the caller,  including the new one. To delete the file itself, use `PUT api/2.0/files/fileops/delete`. The call also  returns 403 if `versions` includes the current version. It also returns 403 if the file is locked, open for  editing, in an archived room, or in the Trash. If the file does not exist, the call returns 404. The call  returns 400 if the body cannot be read or has no `fileId` or `versions`.  Raises the `file.updated` webhook once for every removed version. Raises the `file.deleted` webhook instead when `versions` is empty, which deletes the whole file for good.
     * @summary Delete file versions
     * @param {FilesOperationsApiDeleteFileVersionsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public deleteFileVersions(requestParameters: OperationsApiDeleteFileVersionsRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).deleteFileVersions(requestParameters.deleteVersionBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that copies each listed file and folder into the folder that holds it. A copy gets the  name of the original with a number added. The call copies a folder with its content. Requires the right to  create content in the folder that holds each item. Other callers get 403. In a room, a member with the Editing  or Read role also gets 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true.  Do not repeat the call. Each call adds one more copy of every item. The call returns the duplicate operations  of the caller, including the new one. An empty selection queues nothing and returns the existing operations.  To copy items to another folder, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 for an item  in an archived room or in the Trash. If a listed file or folder does not exist, the call returns 404. The call  returns 415 for a file format the portal does not accept for upload. If a number in `folderIds` or `fileIds` is  not a 32-bit integer, the call returns 400.  Raises the `folder.copied` webhook for every duplicated folder, the folders inside it included. Raises the `room.copied` webhook for every listed room. Raises the `skillSet.copied` webhook instead for the copy of a skill set. Raises the `knowledgeBase.copied` webhook instead for the copy of a knowledge base. Raises the `file.copied` webhook for every duplicated file, including the files inside duplicated folders and rooms.
     * @summary Duplicate files and folders
     * @param {FilesOperationsApiDuplicateBatchItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public duplicateBatchItems(requestParameters: OperationsApiDuplicateBatchItemsRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).duplicateBatchItems(requestParameters.duplicateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that deletes for good the content of the Trash of the caller. With `folderType`, the  call deletes only the items that came from sections or rooms of those types. Without it, the call empties the  whole Trash. Any signed-in user can call it. The call queues work, and the deletion cannot be undone. Repeat  `GET api/2.0/files/fileops` until `finished` is true. You can repeat the call. A repeat while a job of this  call still runs can show `error` for the items that job deleted. On an empty Trash, the call queues nothing and  returns the existing operations. The call returns the delete operations of the caller, including the new one.  To move items to the Trash, use `PUT api/2.0/files/fileops/delete`. If `folderType` is not a folder type, the  call returns 400.  Raises the `folder.deleted` webhook for every folder lying directly in the trash. Raises the `file.deleted` webhook for each file directly in the trash, not for the files inside trashed folders.
     * @summary Empty the Trash folder
     * @param {FilesOperationsApiEmptyTrashRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public emptyTrash(requestParameters: OperationsApiEmptyTrashRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).emptyTrash(requestParameters.single, requestParameters.folderType, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stores the file of a chunked upload session from its parts and closes the session. A session from  `POST api/2.0/files/file/{fileId}/edit_session` replaces the content of that file and keeps its version. A  session for a folder creates a file, or adds a new version to the file with the same name. A PDF form loses  its form-filling state. Only the user who opened the session can call it. Other callers get 403. The call  returns 201 with the file. It changes data and deletes the session with its parts. A repeated call returns 404. If the parts do not  add up to the size of the session, the call returns 400. Then send the missing parts and repeat the call. It  returns 402 if the file is over a quota or size limit. A missing, finalized, or expired session returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full Box, Dropbox or WebDAV storage, the call returns 400. The user has to free up  space there first.  Raises the `file.uploaded` webhook without `file.created`.
     * @summary Finalize an upload session
     * @param {FilesOperationsApiFinalizeSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public finalizeSession(requestParameters: OperationsApiFinalizeSessionRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<UploadSessionResponseWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Finalize an upload session (third-party storage)
     * @param {FilesOperationsApiFinalizeSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public finalizeSession(requestParameters: OperationsApiFinalizeSessionRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyUploadSessionResponseWrapper>;
    public finalizeSession(requestParameters: OperationsApiFinalizeSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<UploadSessionResponseWrapper | ThirdPartyUploadSessionResponseWrapper>;
    public finalizeSession(requestParameters: OperationsApiFinalizeSessionRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).finalizeSession(requestParameters.folderId, requestParameters.sessionId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the background file operations of the caller that still run or have an unread result. The list starts  with duplications, then moves and copies, deletions, downloads, mark-as-read jobs, and builder runs. Anyone  can call it without signing in. Each caller sees only their own operations. An anonymous caller sees the  operations of their external link session. This is the call to poll. Repeat it until `finished` is true. A  finished operation appears in one answer only, here or in the answer of the call that started it. So an empty  list means nothing is left to report, not that the work failed. An unknown `id` returns an empty list. To read  one kind of operation, use `GET api/2.0/files/fileops/{operationType}`.
     * @summary Get active file operations
     * @param {FilesOperationsApiGetOperationStatusesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public getOperationStatuses(requestParameters: OperationsApiGetOperationStatusesRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).getOperationStatuses(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the background file operations of the caller of one kind, named by `operationType`. Anyone can call it  without signing in. Each caller sees only their own operations. As in `GET api/2.0/files/fileops`, a finished  operation appears in one answer and then leaves the list. A kind without a queue of its own, such as an import  or a conversion, returns an empty list. To read moves, use `GET api/2.0/files/fileops` and pick the move  records. The path `api/2.0/files/fileops/move` belongs to another operation. If `operationType` is not a known  kind, the call returns 400.
     * @summary Get file operations by type
     * @param {FilesOperationsApiGetOperationStatusesByTypeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public getOperationStatusesByType(requestParameters: OperationsApiGetOperationStatusesByTypeRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).getOperationStatusesByType(requestParameters.operationType, requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that clears the new-item badges of files and folders for the caller. Marking a folder  also clears the badges of its content. Other members keep their badges. Any signed-in user can call it. The  call skips the items the caller cannot read and the ids that do not exist, without an error. The call queues  work. Repeat `GET api/2.0/files/fileops` until `finished` is true. You can repeat it with the same body. The  call returns the mark-as-read operations of the caller, including the new one. An empty selection queues  nothing and returns the existing operations. To see new items, use `GET api/2.0/files/{folderId}/news` for a  folder or `GET api/2.0/files/rooms/news` for rooms. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
     * @summary Mark files and folders as read
     * @param {FilesOperationsApiMarkAsReadRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public markAsRead(requestParameters: OperationsApiMarkAsReadRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).markAsRead(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that moves files and folders into `destFolderId`. With `content` true, the call moves  the content of each listed folder, not the folder. Requires the right to create content in the destination and  to remove the items from their source. Other callers get 403. In a room, room managers and content creators  have the right to create content. In a room, a content creator can move only the items they created. The call  queues work. Repeat `GET api/2.0/files/fileops` until `finished` is true. What a repeated call does depends on  `conflictResolveType`. With `Skip`, it changes nothing. With `Overwrite`, it adds to each listed file a new  version of itself. With `Duplicate`, it gives each listed folder a new name and a new id. The call returns the  move operations of the caller, including the new one. An empty selection queues nothing and returns the  existing operations. A room can move only between the Rooms section and the archive. Moving into an AI project  returns 403. To archive a room, use  `PUT api/2.0/files/rooms/{id}/archive`. To find name clashes first, use `GET api/2.0/files/fileops/move`. To  check that the destination accepts the files, use `GET api/2.0/files/fileops/checkdestfolder`. To keep the  originals, use `PUT api/2.0/files/fileops/copy`. The call also returns 403 if the destination is inside a  listed folder. A listed folder that would exceed a room or user quota also returns 403. It also returns 403 if  a listed file is locked or open for editing. A file open for editing inside a listed folder also returns 403.  A file to overwrite that is locked, open for editing, or not editable by the caller also returns 403. A file  that is not a PDF form sent to a form-filling room also returns 403. A folder or several files moved into a  form-filling room from outside also return 403. A listed file too large for a knowledge folder also returns  403. If the destination or a listed file or folder does not exist, the call returns 404. The call returns 415  for a file format the portal does not accept for upload. It also returns 415 for a format a knowledge folder  cannot index. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.  Raises the `folder.moved` webhook for each listed folder, and for subfolders of a merged folder. Raises the `folder.copied` webhook instead for a listed folder merged into an existing one. Raises the `folder.restored` webhook instead for a folder moved out of the trash. Raises the `room.archived` webhook for every listed room moved to the archive. Raises the `room.restored` webhook for every listed room moved out of the archive. Raises the `file.moved` webhook for each listed file, and for files of merged folders. Raises the `file.restored` webhook instead for a file moved out of the trash.
     * @summary Move files and folders
     * @param {FilesOperationsApiMoveBatchItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public moveBatchItems(requestParameters: OperationsApiMoveBatchItemsRequest = {}, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).moveBatchItems(requestParameters.batchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts the conversion of a file into an editable format and returns the conversion entry to poll. You can omit  the whole body. If `outputType` is empty, the call uses the default format for the type of the file. With  `createNewIfExist=true`, the call creates a new file beside the source. With `false`, the default, it replaces  the converted file that already exists. With `sync=true`, the call converts within the request and returns the  finished result. Use it only for small documents. Requires the right to convert the file, which a room manager  and a content creator have. Other callers get 403. Without `sync`, the call queues work. While a queued  conversion runs, a repeated call without `sync` queues nothing. Otherwise, each call converts the file again.  After this call, repeat `GET api/2.0/files/file/{fileId}/checkconversion` until `progress` is 100. Then read the  converted file from `file`. If the format needs no conversion, the call queues nothing and returns the current  status. For a file that needs conversion, an `outputType` it cannot convert to returns 400. To save a PDF copy  in another folder, use `POST api/2.0/files/file/{id}/saveaspdf`.
     * @summary Start file conversion
     * @param {FilesOperationsApiStartFileConversionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public startFileConversion(requestParameters: OperationsApiStartFileConversionRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).startFileConversion(requestParameters.fileId, requestParameters.checkConversionRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Cancels a background file operation of the caller and returns the operations that are left. Without `id`, the  call cancels every running operation of the caller. Anyone can call it without signing in. A caller can cancel  only their own operations. An anonymous caller reaches only the operations of their external link session. The  call stops the job but does not undo it. Items already copied, moved, or deleted stay that way. You can repeat  the call. An unknown `id` cancels nothing and is not an error. The answer is usually empty. After the job  stops, `GET api/2.0/files/fileops` lists it once, finished, with the status `Canceled`.
     * @summary Cancel file operations
     * @param {FilesOperationsApiTerminateTasksRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public terminateTasks(requestParameters: OperationsApiTerminateTasksRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).terminateTasks(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the comment of one version of a file and returns the stored comment. An empty comment clears it.  Requires the right to change the version history, which a room manager and a content creator have. Other  callers get 403, including an editor of another user\'s file. The call changes data, and you can repeat it with  the same body. If the version does not exist, the call returns 400. If no file has this id, the call  returns 404. A file that another user locked or a file in the trash also returns 403. An encrypted file of a  private room returns 403 for every caller. To read the comments of all versions, use  `GET api/2.0/files/file/{fileId}/edit/history`.  Raises the `file.updated` webhook.
     * @summary Update a comment
     * @param {FilesOperationsApiUpdateFileCommentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public updateFileComment(requestParameters: OperationsApiUpdateFileCommentRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).updateFileComment(requestParameters.fileId, requestParameters.updateCommentRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Uploads one part of a file to a chunked upload session under the number in `chunkNumber`. The session keeps  parts by number. So you can resend a failed part with the same number. Without `chunkNumber`, the call numbers  parts in the order they arrive. Split the file into parts of at most `chunkUploadSize` from  `GET api/2.0/files/settings`. Only the user who opened the session can call it. Other callers get 403. The  call ignores the folder in the path. It changes data. With `chunkNumber`, a repeated part replaces the part with that number. Without  it, the session stores a repeated part as the next part. Then the file has that part twice, or the session  never stores the file. The call returns the session, not the file. After the last part, store the file with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. A session below `chunkUploadSize` stores the file  on this call but still needs that call. In such a session, each repeated call stores the file again and adds a  version. A session from `POST api/2.0/files/file/{fileId}/edit_session` keeps the version instead. To store the  file with the last part, use `POST api/2.0/files/{folderId}/session/{sessionId}`. The call returns 400 if the  request has no `File` part, or `chunkNumber` is below 1. It returns 402 if the part is over `chunkUploadSize`,  or the file is over a quota or size limit. If the session does not exist, is finalized, or has expired, the  call returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.
     * @summary Upload a numbered chunk
     * @param {FilesOperationsApiUploadAsyncSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public uploadAsyncSession(requestParameters: OperationsApiUploadAsyncSessionRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Upload a numbered chunk (third-party storage)
     * @param {FilesOperationsApiUploadAsyncSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public uploadAsyncSession(requestParameters: OperationsApiUploadAsyncSessionRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyChunkedUploadSessionWrapper>;
    public uploadAsyncSession(requestParameters: OperationsApiUploadAsyncSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionWrapper | ThirdPartyChunkedUploadSessionWrapper>;
    public uploadAsyncSession(requestParameters: OperationsApiUploadAsyncSessionRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).uploadAsyncSession(requestParameters.folderId, requestParameters.sessionId, requestParameters.chunkNumber, requestParameters.file, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Uploads the next part of a file to a chunked upload session. Send the part as the multipart `File` field. The  call adds parts in the order they arrive. Do not send two parts to one session at the same time. Only the user  who opened the session can call it. Other callers get 403. The call finds the session by its ID and ignores the  folder in the path.  The call changes data. Do not repeat a part. The session stores a repeated part as the next part. Then the file  has that part twice, or the session never stores the file. While bytes are missing, the response has `uploaded`  false. When the parts reach the size of the session, the call stores the file. It then returns 201, `uploaded`  true, and the file in `file`. A session below `chunkUploadSize` from `GET api/2.0/files/settings` stores the  file on the first call. It needs no `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. After the call  that stores the file, a repeated call returns 404. The call returns 400 if the request has no `File` part. It  returns 402 if the part is over `chunkUploadSize`, or the file is over a quota or size limit. If the session  does not exist, is finalized, or has expired, the call returns 404. If the file is not a PDF and the room is a  form-filling room, the call returns 403.  If the target folder is in a full connected storage other than SharePoint, the call can return 400.  The user has to free up space there first.  Raises the `file.uploaded` webhook on the request that completes the upload, without `file.created`.
     * @summary Upload the next chunk
     * @param {FilesOperationsApiUploadSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public uploadSession(requestParameters: OperationsApiUploadSessionRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<UploadSessionResponseWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Upload the next chunk (third-party storage)
     * @param {FilesOperationsApiUploadSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OperationsApi
     */
    public uploadSession(requestParameters: OperationsApiUploadSessionRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyUploadSessionResponseWrapper>;
    public uploadSession(requestParameters: OperationsApiUploadSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<UploadSessionResponseWrapper | ThirdPartyUploadSessionResponseWrapper>;
    public uploadSession(requestParameters: OperationsApiUploadSessionRequest, options?: RawAxiosRequestConfig) {
        return OperationsApiFp(this.configuration).uploadSession(requestParameters.folderId, requestParameters.sessionId, requestParameters.file, options).then((request) => request(this.axios, this.basePath));
    }
}

/**
 * @export
 */
export const EmptyTrashFolderTypeEnum = {
    DEFAULT: 0,
    COMMON: 1,
    BUNCH: 2,
    TRASH: 3,
    USER: 5,
    SHARE: 6,
    Projects: 8,
    Favorites: 10,
    Recent: 11,
    Templates: 12,
    Privacy: 13,
    VirtualRooms: 14,
    FillingFormsRoom: 15,
    EditingRoom: 16,
    CustomRoom: 19,
    Archive: 20,
    ThirdpartyBackup: 21,
    PublicRoom: 22,
    ReadyFormFolder: 25,
    InProcessFormFolder: 26,
    FormFillingFolderDone: 27,
    FormFillingFolderInProgress: 28,
    VirtualDataRoom: 29,
    RoomTemplates: 30,
    AiRoom: 31,
    Knowledge: 32,
    ChatOutputs: 33,
    AiAgents: 34,
    DefaultTemplates: 35,
    Forms: 36,
    Ai: 37,
    InstructionsRoom: 38,
    KnowledgeRoom: 39,
    AiProjectRoom: 40,
    AiHub: 41,
    PrivateRooms: 42
} as const;
export type EmptyTrashFolderTypeEnum = typeof EmptyTrashFolderTypeEnum[keyof typeof EmptyTrashFolderTypeEnum];
