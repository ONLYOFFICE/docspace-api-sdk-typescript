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
import type { AccessRequestKeyDto } from '../../models';
// @ts-ignore
import type { BaseBatchRequestDto } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { ChangeHistoryRequest } from '../../models';
// @ts-ignore
import type { CheckFillFormDraftRequest } from '../../models';
// @ts-ignore
import type { ChunkedUploadSessionResultWrapper } from '../../models';
// @ts-ignore
import type { ConfigurationWrapper } from '../../models';
// @ts-ignore
import type { CopyAsRequest } from '../../models';
// @ts-ignore
import type { CreateFileRequest } from '../../models';
// @ts-ignore
import type { CreateTextOrHtmlFileRequest } from '../../models';
// @ts-ignore
import type { CustomFilterRequest } from '../../models';
// @ts-ignore
import type { DeleteFileRequest } from '../../models';
// @ts-ignore
import type { DocumentBuilderTaskWrapper } from '../../models';
// @ts-ignore
import type { EditHistoryArrayWrapper } from '../../models';
// @ts-ignore
import type { EditHistoryDataWrapper } from '../../models';
// @ts-ignore
import type { EditorType } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { FileArrayWrapper } from '../../models';
// @ts-ignore
import type { FileEncryptionInfoWrapper } from '../../models';
// @ts-ignore
import type { FileEntryArrayWrapper } from '../../models';
// @ts-ignore
import type { FileEntryBaseWrapper } from '../../models';
// @ts-ignore
import type { FileKeysWrittenWrapper } from '../../models';
// @ts-ignore
import type { FileLinkRequest } from '../../models';
// @ts-ignore
import type { FileLinkWrapper } from '../../models';
// @ts-ignore
import type { FileOperationArrayWrapper } from '../../models';
// @ts-ignore
import type { FileReferenceWrapper } from '../../models';
// @ts-ignore
import type { FileShareArrayWrapper } from '../../models';
// @ts-ignore
import type { FileShareWrapper } from '../../models';
// @ts-ignore
import type { FileWrapper } from '../../models';
// @ts-ignore
import type { FillingFormResultWrapper } from '../../models';
// @ts-ignore
import type { FormRoleArrayWrapper } from '../../models';
// @ts-ignore
import type { FormSubmissionsWrapper } from '../../models';
// @ts-ignore
import type { GetReferenceDataDto } from '../../models';
// @ts-ignore
import type { HistoryArrayWrapper } from '../../models';
// @ts-ignore
import type { ItemKeyValuePairBooleanStringWrapper } from '../../models';
// @ts-ignore
import type { LockFileRequest } from '../../models';
// @ts-ignore
import type { ManageFormFillingDto } from '../../models';
// @ts-ignore
import type { MentionArrayWrapper } from '../../models';
// @ts-ignore
import type { ObjectArrayWrapper } from '../../models';
// @ts-ignore
import type { OrderRequestDto } from '../../models';
// @ts-ignore
import type { OrdersRequestDto } from '../../models';
// @ts-ignore
import type { SaveAsPdfRequest } from '../../models';
// @ts-ignore
import type { SaveFormRoleMappingDto } from '../../models';
// @ts-ignore
import type { SetFormFieldChangesRequest } from '../../models';
// @ts-ignore
import type { StartEditRequest } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { TemplatesRequestDto } from '../../models';
// @ts-ignore
import type { ThirdPartyChunkedUploadSessionResultWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyConfigurationWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyFileArrayWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyFileWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartySaveAsPdfRequest } from '../../models';
// @ts-ignore
import type { UpdateFileRequest } from '../../models';
// @ts-ignore
import type { XlsxReportResponseWrapper } from '../../models';
/**
 * FilesApi - axios parameter creator
 * @export
 */
export const FilesApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Adds a file to the top of the Recent section of the calling account and returns the file. Other users do not  see the change, and the file itself stays unchanged. Requires read access to the file, including access  through an external link. Other callers get 403. The call changes data. You can repeat it, and the file keeps  one entry. The section keeps the 1000 newest entries of the account and deletes older ones. The call returns  an encrypted file of a private room but does not add it. To read the section, use `GET api/2.0/files/recent`.  To delete entries, use `DELETE api/2.0/files/recent`. To hide the section, use  `PUT api/2.0/files/displayrecent`. The call returns 404 for an unknown file or for a string id with an unknown  storage type. If a string id points to a storage account that is not connected, the call returns 400.
         * @summary Add a file to Recent
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addFileToRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-file-to-recent/
         */
        addFileToRecent: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('addFileToRecent', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/recent`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Adds files to the personal template list of the calling account. The portal offers this list when a user  starts a new document from an existing one. Any signed-in user can call it, except a guest. A guest gets 403.  The call skips files without read access and unknown ids. It also skips a file whose extension is not in  `extsWebTemplate` of `GET api/2.0/files/settings`. The call changes data. You can repeat it with the same  body. It returns `true` even when it adds nothing. No operation of this API reads the list back. To delete  files from the list, use `DELETE api/2.0/files/templates`.
         * @summary Add template files
         * @param {TemplatesRequestDto} [templatesRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-templates/
         */
        addTemplates: async (templatesRequestDto?: TemplatesRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/templates`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(templatesRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Closes or reopens a revision group in the version history of a file. It returns every stored version of the  file, newest first. A `version` of 0 means the current version. With `continueVersion=false`, the call copies  the current version as a new version. That version starts a new revision group, so later edits no longer  extend the previous one. For an older `version`, or while someone edits the file, it changes nothing. With  `continueVersion=true`, the call merges the revision group after `version` into the group of `version`. If no  group follows it, nothing changes. Requires the right to change the version history, which a room manager and  a content creator have. Other callers get 403, including an editor. The call changes data. Do not repeat it.  With `continueVersion=false`, a repeat adds another version only if `version` is 0. With  `continueVersion=true`, each call merges the next revision group, if any, into the group of `version`. If the  body has no `version`, the call returns 400. If the file or the version does not exist, the call returns 404.  If copying the current version exceeds the room or user storage quota, the call returns 402. A file that another  user locked also returns 403. The call does not work for a file in the trash or on a third-party storage.  An encrypted file of a private room returns 403 for every caller.
         * @summary Change version history
         * @param {number | string} fileId The file whose version history is changed.
         * @param {ChangeHistoryRequest} changeHistoryRequest The change to make to the revision group.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeVersionHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-version-history/
         */
        changeVersionHistory: async (fileId: number | string, changeHistoryRequest: ChangeHistoryRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('changeVersionHistory', 'fileId', fileId)
            // verify required parameter 'changeHistoryRequest' is not null or undefined
            assertParamExists('changeVersionHistory', 'changeHistoryRequest', changeHistoryRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/history`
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
            localVarRequestOptions.data = serializeDataIfNeeded(changeHistoryRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the editor address of a PDF form, or of a personal draft that it creates.  To start filling in a form-filling room, use `PUT api/2.0/files/file/{fileId}/manageformfilling` first.  Requires read access to the form. Other callers get 403. An external link holder can call it without signing  in. Without a sign-in or link key, the call returns 401. With `action` set to `view` or `embedded`, the call  returns the address of the form itself. It does the same for a caller who can edit the form, and before  filling starts. Otherwise, a caller with fill-forms access gets a personal draft. The first such call changes  data. It copies the form to the in-progress folder under the caller\'s name and clears its new mark. A repeated  call returns the same draft. It creates a new one if the draft is deleted, in Trash, or locked by another user.  Without a sign-in, each call creates a new draft. For an invalid draft, the call returns its address with a  notice to discard it. A draft becomes invalid if the form is deleted or changed, or the caller loses fill-forms  access. The next call on the form then creates a new draft. When the call creates or rejects a draft, the address  ends with a `#message/` notice for the editor. For the full editor configuration, use  `GET api/2.0/files/file/{fileId}/openedit`. The call returns 403 for a form in Trash or in a folder where the  caller cannot fill forms. It also returns 403 for a past revision without history access. The call returns  404 for an unknown file or revision. It returns 400 if the body has no `version`. It returns 415 for a format  the editors cannot open. It returns 402 if the draft exceeds the storage quota.
         * @summary Open a form draft for filling
         * @param {number | string} fileId The identifier of the PDF form to open, as it is returned by a room listing such as  `GET api/2.0/files/{folderId}`. The identifier of an already created draft is accepted here as well.
         * @param {CheckFillFormDraftRequest} checkFillFormDraftRequest The revision of the form to open and what the caller intends to do with it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkFillFormDraft operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-fill-form-draft/
         */
        checkFillFormDraft: async (fileId: number | string, checkFillFormDraftRequest: CheckFillFormDraftRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('checkFillFormDraft', 'fileId', fileId)
            // verify required parameter 'checkFillFormDraftRequest' is not null or undefined
            assertParamExists('checkFillFormDraft', 'checkFillFormDraftRequest', checkFillFormDraftRequest)

            const localVarPath = `/api/2.0/files/masterform/{fileId}/checkfillformdraft`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(checkFillFormDraftRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Copies a file into a folder under a new title and returns the copy. If the new title has another extension,  the call converts the content. The extension of `destTitle` decides the action. The same extension as the  source copies the content as it is. Another extension makes the document service convert it first. With  `toForm=true`, the call converts a document into a PDF form. Requires read access to the file and the right to  create files in the destination folder. Other callers get 403. The call changes data. Do not repeat it. Each  call adds another copy. If `destFolderId` is neither a number nor a string, the call copies nothing and  returns an empty body. It also returns 403 for an encrypted file, and for a file or a destination in a private  room. If the file or the folder does not exist, the call returns 404. If the copy exceeds the storage quota or  the converted content exceeds the maximum upload size, the call returns 402. If the installation does not  accept the format of the new title, the call returns 415. If the new title is empty and the source has no  extension, the call returns 400. It also returns 400 if `destFolderId` is a number that is not a 32-bit integer.  To copy many items without conversion, use `PUT api/2.0/files/fileops/copy`.  If the destination folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook. Raises the `file.uploaded` webhook as well when the copy is converted to another format.
         * @summary Copy a file
         * @param {number | string} fileId The file to copy.
         * @param {CopyAsRequest} copyAsRequest The title, the destination and the conversion options of the copy.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for copyFileAs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-file-as/
         */
        copyFileAs: async (fileId: number | string, copyAsRequest: CopyAsRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('copyFileAs', 'fileId', fileId)
            // verify required parameter 'copyAsRequest' is not null or undefined
            assertParamExists('copyFileAs', 'copyAsRequest', copyAsRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/copyas`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(copyAsRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Opens a chunked upload session that replaces the content of an existing file. WebDAV apps save over a document  this way. No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`,  with the folder of the file as `folderId`. Then store the content with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. The new content replaces the current version and  adds no version. The file also loses its encrypted state and its converted copy. Requires editing access to the  file. Other callers get 403. A guest also gets 403. The call changes data. A repeated call opens another  session. A  `fileSize` of -1 means the size is unknown, as for a WebDAV body without Content-Length. If the file does not  exist, the call returns 404. The call returns 400 if `fileSize` is below -1. It returns 402 if `fileSize` is  over the portal limit for chunked uploads. It also returns 403 if the file is locked, open in the editor, in  the trash, or encrypted.  If the file is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a `fileSize`  of -1 or of `chunkUploadSize` and more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Create the editing session
         * @param {number | string} fileId The file whose content the session will replace; take the id from a folder listing or from the file itself.
         * @param {number} [fileSize] The number of bytes the new content will take. It is checked against the portal limit for chunked uploads  before the session opens, and a session left at 0 takes the whole content in a single part.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createEditSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-edit-session/
         */
        createEditSession: async (fileId: number | string, fileSize?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('createEditSession', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/edit_session`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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

            if (fileSize !== undefined) {
                localVarQueryParameter['fileSize'] = fileSize;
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
         * Creates a file in a folder and returns the stored file. The extension in `title` decides the format. The call  changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. It adds DOCX to a title  without an extension. It keeps an unknown extension and the few formats that the portal stores as they are. With  `enableExternalExt=true`, the call keeps the extension of `title` in lower case and does not change the format.  If `templateId` is set, the call copies that file, which the caller must be able to read. A numeric `templateId`  is set even when it is 0. Otherwise, `formUrl` copies a template file from the template gallery. Without both,  the call uses the blank template of the format in the caller\'s language. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call creates another file. The  call returns 403 in the Rooms root, the archive, and the template sections, even for a DocSpace admin. It also  returns 403 for a missing or unreadable `templateId` file. The server downloads `formUrl` only under the address  the installation trusts for the gallery\'s files. It must have the same scheme, host, and port. Its path must  lie inside the trusted path. It must have no user info. Its path must end with the extension of the stored  title. Any other address, or one that is too long, returns 400, and the server does not request it. An empty  `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters still  returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl` instead.  With a `formUrl`, the call returns 404 when the installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it has no such file. A string `templateId` that  matches no third-party file also returns 404. The call returns 502 if the host of the file is unreachable or  takes over 30 seconds. It also returns 502 if the host answers with another error or a redirect. The server does  not follow redirects. A file over 50 MB also returns 502. A PDF without  a PDF header in its first 1024 bytes also returns 502. A DOCX, XLSX, or PPTX without a ZIP signature also  returns 502. A failed creation can make up to 3 attempts to get the file. The server counts download requests  per host over 30 seconds. A request fails if it times out or fails before a valid answer. An error status of a  template file is not a failure. The server stops asking that host for 30 seconds after a failed request. This happens when at  least half of 5 or more requests failed. Meanwhile, requests to that host fail immediately, and the call  returns 502. This holds for all portals of the server process. The gallery availability check can still return  `true` then. If the new file exceeds the storage quota, the call returns 402. The call returns 400 if `title` is  missing, empty, or too long. It also returns 400 if `templateId` is a number that is not a 32-bit integer. A  folder id of 0 means My documents of the caller. A guest without My documents gets 404 for it. To create the  file in your own section, use `POST api/2.0/files/@my/file`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook.
         * @summary Create a file
         * @param {number | string} folderId The folder the file is created in.
         * @param {CreateFileRequest} createFileRequest The title of the new file and the source of its content.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file/
         */
        createFile: async (folderId: number | string, createFileRequest: CreateFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('createFile', 'folderId', folderId)
            // verify required parameter 'createFileRequest' is not null or undefined
            assertParamExists('createFile', 'createFileRequest', createFileRequest)

            const localVarPath = `/api/2.0/files/{folderId}/file`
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
            localVarRequestOptions.data = serializeDataIfNeeded(createFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a file in the My documents section of the caller and returns it. The extension in the title sets the  format. The portal changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. A title  without an extension gets DOCX. The portal keeps an unknown extension and a few other formats. If  `enableExternalExt` is true, the portal keeps the extension of the title in lower case. If `templateId` is set,  the portal copies that file and ignores `formUrl`. A numeric `templateId` is set even when it is 0. Otherwise, a  `formUrl` makes the portal copy that template file from the template gallery. If neither is set, the portal  uses its blank template for the format and the language of the caller. If there is no such template, or  `enableExternalExt` is true, the file is empty. Any signed-in user can call it, except a guest. A guest who has  My documents gets 403. A guest without it gets 404. The call changes data. Do not repeat it. Each call creates  another file. The returned title shows the extension that the portal stored. To create a file in a room or  another folder, use `POST api/2.0/files/{folderId}/file`. The call returns 400 if `title` is missing, empty, or  too long. A `templateId` number that is not a 32-bit integer also returns 400. The portal downloads `formUrl`  only under the address the installation trusts for the gallery\'s files. It must have the same scheme, host, and  port. Its path must lie inside the trusted path. It must have no user info. Its path must end with the extension  of the stored title. Any other address, or one that is too long, returns 400, and the portal does not request it.  An empty `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters  still returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl`  instead. It returns 402 if the file does not fit into a storage quota. It returns 403  if the `templateId` file does not exist or the caller cannot read it. A `formUrl` returns 404 when the  installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it  has no such file. If a string `templateId` is not a file of a connected third-party storage, the call also returns  404. The call returns 502 if the host of the file is unreachable or takes over 30 seconds. It also returns 502  if the host answers with another error or a redirect. The portal does not follow redirects. A file over 50 MB also returns 502. A PDF without a PDF header in its first 1024 bytes also returns 502.  A DOCX, XLSX, or PPTX without a ZIP signature also returns 502. A failed creation can make up to 3 attempts to  get the file. The server counts download requests per host over 30 seconds. A request fails if it times out or  fails before a valid answer. An error status of a template file is not a failure. The server stops asking that host for 30  seconds after a failed request. This happens when at least half of 5 or more requests failed. Meanwhile,  requests to that host fail immediately, and the call returns 502. This holds for all portals of the server  process. The gallery availability check can still return `true` then.  Raises the `file.created` webhook.
         * @summary Create a file in My documents
         * @param {CreateFileRequest} [createFileRequest] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file-in-my-documents/
         */
        createFileInMyDocuments: async (createFileRequest?: CreateFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/@my/file`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the primary external link of a file, and creates it if the file has none. The body sets only a new link: its  rights, lifetime, password, download restriction, and sign-in requirement. In a personal section, a link without  `expirationDate` never expires. A new link to a PDF allows filling, except in a public room, where it is read-only.  For a form in a form-filling room, the call returns the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data only when it creates the link. You can repeat  it. Later calls return the existing link and ignore the body. If the primary link was revoked, the call creates a  new one with a new ID. Until then, `GET api/2.0/files/file/{id}/link` returns 404. The call returns 403 if links to  this file cannot have this access level, or the link limit is reached. It also returns 403 if the portal allows  external links only in public rooms. It returns 400 if the password does not meet the password policy or  `expirationDate` is over 10 years ahead. If no file has this id, the call returns 404. The address is in  `sharedTo.shareLink`. To change the link, use `PUT api/2.0/files/file/{id}/links`. On an item of a private room, a  link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. It may also carry `linkSecretWraps`, the  link\'s secret wrapped for the room owner and room managers. Such a link reads only and takes `passwordRequired`  instead of `password`. A new link without `passwordRequired` asks for a password. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers create links. Other  callers get 403. Such a link without key fields also returns 403. One with other access or with `denyDownload` also  returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such links are closed while the  portal setting for them or the encrypted rooms app is off. An archived room and a Virtual Data Room that restricts  downloading also close them. Then the call returns 403. It returns 400 if `linkPublicKey` or `linkProofHash` is not  base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A  wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400.
         * @summary Create the file primary external link
         * @param {number | string} id The file the link points at.
         * @param {FileLinkRequest} fileLinkRequest The settings of the link. They are applied in full, so a field left out is reset rather than kept.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createFilePrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file-primary-external-link/
         */
        createFilePrimaryExternalLink: async (id: number | string, fileLinkRequest: FileLinkRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('createFilePrimaryExternalLink', 'id', id)
            // verify required parameter 'fileLinkRequest' is not null or undefined
            assertParamExists('createFilePrimaryExternalLink', 'fileLinkRequest', fileLinkRequest)

            const localVarPath = `/api/2.0/files/file/{id}/link`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(fileLinkRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates an HTML file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.html` to the title if the title does not end with it. The parameter `createNewIfExist`  works the opposite way to its name. With `true`, the call updates the file with this title and adds a version  to its history. With `false`, the default, each call creates another file with a unique title, such as  `Notes (1).html`. The call never updates a file that is locked, encrypted, in the trash, or open for editing.  It also never updates a file that the caller cannot edit. In these cases, it creates a new file instead.  Requires the right to create files in the folder. Other callers get 403. The call changes data. Do not repeat  it. Each call adds a file or a version. If the folder does not exist, the call returns 404. If the content  exceeds the maximum upload size or the storage quota, the call returns 402. If `content` is missing, the call  returns 400. To create the file in your own section, use `POST api/2.0/files/@my/html`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create an HTML file
         * @param {number | string} folderId The folder the file is created in.
         * @param {CreateTextOrHtmlFileRequest} createTextOrHtmlFileRequest The title, the content and the collision behaviour of the new file.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createHtmlFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-html-file/
         */
        createHtmlFile: async (folderId: number | string, createTextOrHtmlFileRequest: CreateTextOrHtmlFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('createHtmlFile', 'folderId', folderId)
            // verify required parameter 'createTextOrHtmlFileRequest' is not null or undefined
            assertParamExists('createHtmlFile', 'createTextOrHtmlFileRequest', createTextOrHtmlFileRequest)

            const localVarPath = `/api/2.0/files/{folderId}/html`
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
            localVarRequestOptions.data = serializeDataIfNeeded(createTextOrHtmlFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates an HTML file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal adds `.html` to a title without it. If  `createNewIfExist` is true, the portal adds a version to the file with this title. If there is no such file,  it creates one. If `createNewIfExist` is false, the default, the portal creates another file with a unique  title, such as `Notes (1).html`. The portal does not update a file that is locked, open for editing, or  encrypted. It creates another file with the same title instead. Any signed-in user can call it, except a  guest. A guest who has My documents gets 403. Other guests get 404. The call changes data. A repeat with  `createNewIfExist` true adds a version. A repeat with false adds a numbered copy. To create the file in a room  or another folder, use `POST api/2.0/files/{folderId}/html`. The call returns 400 if `title` or `content` is  missing, or if `title` is blank or too long. It returns 402 if the content is too large for an upload or for a  storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create an HTML file in My documents
         * @param {CreateTextOrHtmlFileRequest} [createTextOrHtmlFileRequest] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createHtmlFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-html-file-in-my-documents/
         */
        createHtmlFileInMyDocuments: async (createTextOrHtmlFileRequest?: CreateTextOrHtmlFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/@my/html`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createTextOrHtmlFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a text file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.txt` to the title, or `.html` if the content has something like an HTML tag. It adds no  extension if the title already ends with it. The parameter `createNewIfExist` works the opposite way to its  name. With `true`, the call updates the file with this title and adds a version to its history. With `false`,  the default, each call creates another file with a unique title, such as `Notes (1).txt`. The call never  updates a file that is locked, encrypted, in the trash, or open for editing. It also never updates a file that  the caller cannot edit. In these cases, it creates a new file instead. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call adds a file or a  version. If the folder does not exist, the call returns 404. If the content exceeds the maximum upload size or  the storage quota, the call returns 402. If `content` is missing, the call returns 400. To create the file in  your own section, use `POST api/2.0/files/@my/text`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create a text file
         * @param {number | string} folderId The folder the file is created in.
         * @param {CreateTextOrHtmlFileRequest} createTextOrHtmlFileRequest The title, the content and the collision behaviour of the new file.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTextFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-text-file/
         */
        createTextFile: async (folderId: number | string, createTextOrHtmlFileRequest: CreateTextOrHtmlFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('createTextFile', 'folderId', folderId)
            // verify required parameter 'createTextOrHtmlFileRequest' is not null or undefined
            assertParamExists('createTextFile', 'createTextOrHtmlFileRequest', createTextOrHtmlFileRequest)

            const localVarPath = `/api/2.0/files/{folderId}/text`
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
            localVarRequestOptions.data = serializeDataIfNeeded(createTextOrHtmlFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a text file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal uses the `.txt` extension. If `content`  has a tag with attributes, it uses `.html` instead. A tag without a space inside, such as a bare `p` tag, does  not count. The portal adds the extension to a title without it. If `createNewIfExist` is true, the portal adds  a version to the file with this title. If there is no such file, it creates one. If `createNewIfExist` is  false, the default, the portal creates another file with a unique title, such as `Notes (1).txt`. The portal  does not update a file that is locked, open for editing, or encrypted. It creates another file with the same  title instead. Any signed-in user can call it, except a guest. A guest who has My documents gets 403. Other  guests get 404. The call changes data. A repeat with `createNewIfExist` true adds a version. A repeat with  false adds a numbered copy. To create the file in a room or another folder, use  `POST api/2.0/files/{folderId}/text`. The call returns 400 if `title` or `content` is missing, or if `title`  is blank or too long. It returns 402 if the content is too large for an upload or for a storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create a text file in My documents
         * @param {CreateTextOrHtmlFileRequest} [createTextOrHtmlFileRequest] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTextFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-text-file-in-my-documents/
         */
        createTextFileInMyDocuments: async (createTextOrHtmlFileRequest?: CreateTextOrHtmlFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/@my/text`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createTextOrHtmlFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts building preview thumbnails for the files in `fileIds`. The call reads only `fileIds` from the body. It  returns these ids unchanged, and an empty list without them. This answer does not confirm that the portal  queued anything. The portal writes a failure to queue the work to its log and does not report it. The portal  does not build thumbnails for files of a third-party storage. The call does not check access to the files. Any  signed-in user can call it. Anyone with an external share link can call it without signing in. Other callers  get 401. The call queues work. You can repeat it. The response has no thumbnails. To get one, poll  `GET api/2.0/files/file/{fileId}` until `thumbnailStatus` shows that the thumbnail is created. Then read  `thumbnailUrl`.
         * @summary Queue file thumbnails
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createThumbnails operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-thumbnails/
         */
        createThumbnails: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thumbnails`;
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
         * Queues the deletion of a file. It returns the file operations of the caller, including this one. By default,  the call moves the file to the trash, where you can restore it. With `immediately=true`, the call deletes the  file for good. It always deletes for good a file in the trash, an encrypted file, or a third-party file.  Requires the right to delete the file. Other callers get 403, including an editor. A room manager has this  right, and a content creator has it for their own files. The call queues work. Do not repeat it. A repeat  after the move to the trash deletes the file for good. The file may still be there when the response arrives.  Repeat `GET api/2.0/files/fileops` until the operation has `finished` set to true. Then read its `error` to  learn if the deletion failed. With `deleteAfter=true`,  `GET api/2.0/files/fileops` stops listing the operation when it ends. So you cannot read its result. With  `returnSingleOperation=true`, the call returns only this deletion. If the file is locked by another user or  open for editing, the call returns 403. If no file has this id, the call returns 404. To delete several items,  use `PUT api/2.0/files/fileops/delete`.  Raises the `file.trashed` webhook once the queued operation moves the file to the trash. Raises the `file.deleted` webhook instead when the file is deleted for good, not moved to the trash.
         * @summary Delete a file
         * @param {number | string} fileId The file to delete.
         * @param {DeleteFileRequest} deleteFileRequest When and how the file is deleted.
         * @param {boolean} [returnSingleOperation] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file/
         */
        deleteFile: async (fileId: number | string, deleteFileRequest: DeleteFileRequest, returnSingleOperation?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('deleteFile', 'fileId', fileId)
            // verify required parameter 'deleteFileRequest' is not null or undefined
            assertParamExists('deleteFile', 'deleteFileRequest', deleteFileRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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

            if (returnSingleOperation !== undefined) {
                localVarQueryParameter['returnSingleOperation'] = returnSingleOperation;
            }


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(deleteFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes files from the Recent section of the calling account, which `GET api/2.0/files/recent` returns. The  files themselves and the sections of other users stay unchanged. Any signed-in user can call it. The call does  not check access, so you can delete a file that you can no longer read. Folder ids change nothing. If a  third-party storage no longer has the file, its entry stays. The call changes data. You can repeat it with the  same body. It returns an empty body and does not report what it deleted. The portal adds an entry again when  the caller opens the file or calls `POST api/2.0/files/file/{fileId}/recent`. The call reads only `fileIds`  and `folderIds` from the body. To hide the whole section, use `PUT api/2.0/files/displayrecent`. A numeric id  that is not a 32-bit integer returns 400. If a string id points to a storage account that is not connected,  the call also returns 400. If it names an unknown storage type, the call returns 404.
         * @summary Delete recent files
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-recent/
         */
        deleteRecent: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/recent`;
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
         * Deletes files from the personal template list of the calling account. The files themselves stay unchanged.  Any signed-in user can call it, except a guest. A guest gets 403. The call skips files without read access.  The call changes data. You can repeat it with the same body. It returns `true` even when it deletes nothing.  The body is a bare JSON array of file ids. The call returns 400 if the body is not such an array. To add files  to the list, use `POST api/2.0/files/templates`. That call takes an object with `fileIds`, not a bare array.
         * @summary Delete template files
         * @param {Array<number>} [deleteTemplateFilesRequestDto] The files to take off the template list, by id; this array is the whole request body. Only a file stored in  the portal itself can be a template, which is why an id here is always numeric.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-templates/
         */
        deleteTemplates: async (deleteTemplateFilesRequestDto?: Array<number>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/templates`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(deleteTemplateFilesRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Queues a spreadsheet with all answers to a PDF form in a form-filling room. It returns the  task, the original form, and whether the report file is new. Pass the id of the original form, or of an XLSX  or CSV result file in the Complete folder. For a result file, the portal finds the form behind it. Before this  call, start filling the form with `PUT api/2.0/files/file/{fileId}/startfilling`. The form must still be in  the room that started it. Requires a DocSpace admin, or the room role room manager or content creator. Other  callers get 403. It also returns 403 if form filling has not started or the room is not a form-filling room.  The call changes data and queues work. A repeated call during a run returns that run. After the run, a repeated  call rebuilds the spreadsheet in the same file. If that file was deleted or moved, the call creates a new one.  Then `isNewFile` is true. The spreadsheet is not ready when the response arrives. To track it, poll  `GET api/2.0/files/file/{fileId}/xlsx` with the id of the original form. When the task completes, take the file  from the task. If the file or the form behind a result file does not exist, the call returns 404.
         * @summary Generate a form answers report
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for generateXlsx operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-xlsx/
         */
        generateXlsx: async (fileId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('generateXlsx', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/xlsx`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the roles of a PDF form with the state of each. The roles of earlier turns are complete, and the roles  of later turns are waiting. The role of the current turn is yours to fill, or in progress if its user opened  the form. After a stop, the role where the filling stopped shows as stopped. A form whose filling never  started returns an empty list. Requires read access to the form. Other callers get 403. The call is read-only.  The file must be a PDF form or a filled copy of one, and another file returns 403. If no file has this id, the  call returns 404. To assign the roles, use `POST api/2.0/files/file/{fileId}/formrolemapping`.
         * @summary Get form roles
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllFormRoles operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-form-roles/
         */
        getAllFormRoles: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getAllFormRoles', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/formroles`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns what an editor needs to show the changes of one file version. It holds the address, key, and format of  the version, and the same for the version before it. It also holds the address of the changes and a token that  signs the answer for the document service. A `version` of 0 means the current version. Requires the right to  read the file history, which editing access gives. Other callers get 403, including read-only and commenting  access. An anonymous caller and a file in a third-party storage also get 403. The call is read-only. The  fields `changesUrl` and `previous` are set only if the portal stored the changes of the version. An editing  session stores them, and an uploaded version has none. If there is no earlier version, `previous` points to a  blank template. The addresses carry their own time-limited keys. If the file or the version does not exist,  the call returns 404. To list the versions, use `GET api/2.0/files/file/{fileId}/edit/history`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get changes URL
         * @param {number | string} fileId The file whose changes are read.
         * @param {number} [version] The version to show the changes of, as reported by `GET api/2.0/files/file/{fileId}/edit/history`; 0 means the  current version.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEditDiffUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-edit-diff-url/
         */
        getEditDiffUrl: async (fileId: number | string, version?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getEditDiffUrl', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/edit/diff`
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

            if (version !== undefined) {
                localVarQueryParameter['version'] = version;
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
         * Returns the editing revisions of a file, oldest first. The list has only the versions that a person saved,  without the autosaves of editing sessions. That is how it differs from  `GET api/2.0/files/file/{fileId}/history`. Requires the right to read the file history, which editing access  gives. Other callers get 403, including read-only and commenting access. An anonymous caller and a file in a  third-party storage also get 403. The call is read-only. If no file has this id, the call returns 404. To show  the changes of an entry, use `GET api/2.0/files/file/{fileId}/edit/diff`. To restore an entry, use  `POST api/2.0/files/file/{fileId}/restoreversion`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get version history
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEditHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-edit-history/
         */
        getEditHistory: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getEditHistory', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/edit/history`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the keys that the caller needs to decrypt a file of an end-to-end encrypted private room. The field  `userKeys` holds the key pairs of the caller, and `fileKeys` the file keys issued to the caller. The call never  returns the keys of other users. Requires read access to the file. Other callers get 403. If the file does not  exist, the call also returns 403. The call is read-only. Without a key pair, `userKeys` is null. An empty  `fileKeys` means that no key was issued to the caller, whether or not the file is encrypted. A file in a  third-party storage also returns an empty `fileKeys`. If `fileId` is neither a number nor the id of a  third-party file, the call returns 404. To issue keys, use `PUT api/2.0/files/{fileId}/access`. To manage your  own key pairs, use `api/2.0/privacyroom/keys`.
         * @summary Get file encryption information
         * @param {number | string} fileId The file whose encryption keys are read. Only a file in an end-to-end encrypted              private room has any.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEncryptionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-encryption-info/
         */
        getEncryptionInfo: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getEncryptionInfo', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/{fileId}/access`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the activity log of one file from the portal audit trail. The log shows who renamed, moved, shared,  converted, locked, or edited the file, and when. Requires read access to the file. Other callers get 403. A  file inside an AI project has no log, so the call returns 403 for it to everyone. The call is read-only.  Entries come newest first. The call merges the events of one action into one entry, and its  `related` list holds the others. The response headers carry the total number of entries, not the body. If no  file has this id, the call returns 404. The call returns 400 if `fromDate` or `toDate` has no `Z` or UTC  offset. To read the log of a folder or a room, use `GET api/2.0/files/folder/{folderId}/log`.
         * @summary Get file history
         * @param {number} fileId The file whose activity log is read; only files stored in the portal itself have one.
         * @param {string} [fromDate] The earliest moment an entry may have, read in the time zone of the portal; left out, the log starts at the  oldest entry the portal still keeps.
         * @param {string} [toDate] The latest moment an entry may have, read in the time zone of the portal; left out, the log ends at the newest  entry.
         * @param {number} [count] How many entries one page holds. The number of entries that match the query is reported in the response  headers, not in the body.
         * @param {number} [startIndex] How many entries to skip before the page begins, counted from the newest one, so pages are taken by adding the  page size to it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-history/
         */
        getFileHistory: async (fileId: number, fromDate?: string, toDate?: string, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getFileHistory', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/log`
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

            if (fromDate !== undefined) {
                localVarQueryParameter['fromDate'] = (fromDate as any instanceof Date) ?
                    (fromDate as any).toISOString() :
                    fromDate;
            }

            if (toDate !== undefined) {
                localVarQueryParameter['toDate'] = (toDate as any instanceof Date) ?
                    (toDate as any).toISOString() :
                    toDate;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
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
         * Returns a file with its state for the caller. The state includes the actions that the caller may perform and the  sharing rights that give access. A `version` of -1 means the current version. Requires read access to the file.  Other callers get 403. An anonymous caller without an external link gets 401. The call is read-only. Some files  lie in another person\'s section, in a folder that the caller cannot read. For them, the answer names the Shared  with me section as the folder. If the file or the version does not exist, the call returns 404. For a caller who  may only fill forms, a form whose filling has not started also returns 404. To read every version, use `GET  api/2.0/files/file/{fileId}/history`. While the end-to-end encrypted rooms app is off, a private room and its  items also return 404.
         * @summary Get file information
         * @param {number | string} fileId The file to read.
         * @param {number} [version] The version to read, as reported by `GET api/2.0/files/file/{fileId}/history`; -1, the default, reads the  current version.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-info/
         */
        getFileInfo: async (fileId: number | string, version?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getFileInfo', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}`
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

            if (version !== undefined) {
                localVarQueryParameter['version'] = version;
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
         * Returns the external links of a file. Requires read access to the file. Other callers get 403. A caller who  cannot share the file gets no links, except in a public room, where reading links is enough. In a private room,  the room owner and room managers see the links of its files. The call is read-only. The response headers carry  the total number of links, not the body. A file without links returns an empty list. The list includes the  primary link after `GET api/2.0/files/file/{id}/link` creates it. For a PDF form in a form-filling room, the  call adds the link of the room at the end. If no file has this id, the call returns 404. If `count` is outside  its allowed range, the call returns 400. To change or revoke a link, use `PUT api/2.0/files/file/{id}/links`  with its id.
         * @summary Get file external links
         * @param {number | string} id The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-links/
         */
        getFileLinks: async (id: number | string, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getFileLinks', 'id', id)

            const localVarPath = `/api/2.0/files/file/{id}/links`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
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
         * Returns the primary external link of a file, and creates it on the first call if the file has none. The new link  has read rights, no password, and no expiration date. For a PDF form in a form-filling room, the call returns  the link of the room. Requires the right to share the file, which its author and a room manager have. Other  callers get 403. In a private room, only the room owner and room managers get the link. There the call never  creates one. If the file has no link, it returns 403. An anonymous caller gets 401. The call changes data only  on the first call, and later calls return the same link. If the primary link was revoked, the call returns 404  and does not create it again. The address is in `sharedTo.shareLink`. If `count` is outside its allowed range,  the call returns 400. To list all links of the file, use `GET api/2.0/files/file/{id}/links`.
         * @summary Get the file primary external link
         * @param {number | string} id The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFilePrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-primary-external-link/
         */
        getFilePrimaryExternalLink: async (id: number | string, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getFilePrimaryExternalLink', 'id', id)

            const localVarPath = `/api/2.0/files/file/{id}/link`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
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
         * Returns every stored version of a file, newest first, each in the shape of a file. Unlike the list of  `GET api/2.0/files/file/{fileId}/edit/history`, this list includes the autosaves of editing sessions. Requires  the right to read the file history. Other callers get 403, including a DocSpace admin with only read access  and an anonymous caller. In a room, a room manager and a content creator have this right. In a personal  section, editing access is enough. The call is read-only. If no file has this id, the call also returns 403.  If `fileId` is neither a number nor the id of a third-party file, the call returns 404. To restore a version,  use `POST api/2.0/files/file/{fileId}/restoreversion`. To close or reopen a revision group, use  `PUT api/2.0/files/file/{fileId}/history`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get file versions
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileVersionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-version-info/
         */
        getFileVersionInfo: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getFileVersionInfo', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/history`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the result of a completed form-filling session. It holds the filled copy, the original form, and the  submission number in the room. It also holds the room and the account that started the filling. Anyone can  call it without signing in. The session id in `fillingSessionId` is the only secret. The call is read-only.  The portal keeps the result only for a limited time after the filling ends. So request it soon after the  document service reports the session id. The call returns 404 for a session that never completed, has expired,  or has a wrong format. If `fillingSessionId` is missing, the call returns 400. To read the filled copy, use  `GET api/2.0/files/file/{fileId}`.
         * @summary Get form-filling result
         * @param {string} [fillingSessionId] The identifier of the finished filling session, the value the document service reports when the filling ends.  The portal remembers it only for a while afterwards, so an older session is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFillResult operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-fill-result/
         */
        getFillResult: async (fillingSessionId?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/file/fillresult`;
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

            if (fillingSessionId !== undefined) {
                localVarQueryParameter['fillingSessionId'] = fillingSessionId;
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
         * Returns all submissions of a PDF form. The field `metadata` describes the form fields in layout order, and  `submissions` has one record per completed copy. The call returns only the submissions of the version that is  being filled now. The spreadsheet report of `POST api/2.0/files/file/{fileId}/xlsx` covers every version, one  sheet per group of versions with the same fields. Requires read access to the form. Other callers get 403.  The call is read-only. The call also returns 403 if the file does not exist or is not a PDF form. It returns  403 if the filling never started, the file is a filled copy, or the form left its room. To read the roles and  whose turn it is, use `GET api/2.0/files/file/{fileId}/formroles`.
         * @summary Get form submission results
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFormSubmissions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-form-submissions/
         */
        getFormSubmissions: async (fileId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getFormSubmissions', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/submissions`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns a direct download URL of the current file content and a signature token for the document service. The  portal rewrites the URL to the host that the document service can reach. So a browser may not reach this URL.  The response also has the file extension, with the leading dot. Requires read access to the file. Other  callers get 403. The call is read-only. Each call creates a new URL and token. Request them again after a  token expires. If the file does not exist, the call returns 404. To get a link for a person, use  `GET api/2.0/files/file/{fileId}/presigneduri`.
         * @summary Get a signed download address
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPresignedFileUri operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-presigned-file-uri/
         */
        getPresignedFileUri: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getPresignedFileUri', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/presigned`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns a download address for the current version of a file as a plain string. The address carries a  time-limited key, so an app that cannot sign in can download the file. Requires read access to the file. Other  callers get 403. The call is read-only, but each call creates a new key. The address stops working when its  key expires. It keeps the version that was current when the call built it. To download the content, follow the  address. If no file has this id, the call returns 404. For a caller who may only fill forms, a form whose  filling has not started returns 400. For an address that the document service signs, use  `GET api/2.0/files/file/{fileId}/presigned`.
         * @summary Get file download link
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPresignedUri operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-presigned-uri/
         */
        getPresignedUri: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getPresignedUri', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/presigneduri`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the users the file is shared with, to pick who can still edit a protected document. The list comes  from the whole access list of the file, including access from the room. Groups expand into their members. The  list excludes explicit denials, the caller, and deleted accounts. It is sorted by display name. For a file in  the legacy project storage, the list is empty. Any signed-in user can call it, except a guest. A guest  gets 403. An anonymous caller gets an empty response. The call is read-only. If the file does not exist, the  call also returns 403. To get the readers to mention in the editor, use  `GET api/2.0/files/file/{fileId}/sharedusers`.
         * @summary Get users for document protection
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProtectedFileUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-protected-file-users/
         */
        getProtectedFileUsers: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getProtectedFileUsers', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/protectusers`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Resolves a reference from a formula in one spreadsheet to another document. It returns the data that the  document service needs to read that document. The data has the title, download URL, file type, document key,  editor link, and signature token. First, the call looks up `fileKey` as a file id in the portal that  `instanceId` names. Then, it looks for `path` among the files in the folder of `sourceFileId`. Then, it reads  the file id from `link`, including short links. The first match wins. The call does not resolve a link outside  this portal and returns it as the URL. Requires read access to the referenced file. Other callers get 403. For a  `path` lookup, the call also checks read access to the source file and its folder. It also returns 403  for an encrypted file or a file in a private room. The call is read-only. If nothing resolves, the call  returns 200 with `error` set and the other fields empty. So read `error` before you use other fields. The call  returns 400 if the body has no `fileKey` or `instanceId`.
         * @summary Resolve a spreadsheet reference
         * @param {GetReferenceDataDto} [getReferenceDataDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getReferenceData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-reference-data/
         */
        getReferenceData: async (getReferenceDataDto?: GetReferenceDataDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/file/referencedata`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(getReferenceDataDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns whether the catalog page of the template gallery answers the server with a success status. Call it when  the gallery opens. If it returns `false`, show the gallery as  unavailable and do not offer its templates. The check does not ask for the template files. They can be on  another host. Any signed-in user can call it. Other callers get 401. The  call is read-only. The server keeps a `true` for 10 minutes for all portals of the installation. A failed check  keeps a known `true` for a day after the gallery last answered, however many checks fail. Without a shared  cache, each server process keeps its own answers, and a restart forgets them. With nothing known, a failed check  returns `false`. The server process that checked keeps that `false` for up to 1 minute. After 200 ms of waiting  for a refresh, the call can return an expired answer of the last day. A process may then return its own `false`  while another process got `true` more than 10 minutes ago. The request to the gallery times out after 4 seconds.  Without a configured gallery, the call returns `false` without asking. The same holds without a trusted address  for the gallery\'s files. The answer is not a promise that a template can be created. The server counts  download requests per host of the template files over 30 seconds. A request fails if it times out  or fails before a valid answer. The server stops asking that host for 30 seconds after a failed request. This happens when  at least half of 5 or more requests failed. Meanwhile, `POST api/2.0/files/{folderId}/file` with a `formUrl`  fails, while this call can still return `true`.
         * @summary Check the template gallery
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTemplateGalleryAvailable operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-template-gallery-available/
         */
        getTemplateGalleryAvailable: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/templategallery/available`;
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the state of the form answers spreadsheet that `POST api/2.0/files/file/{fileId}/xlsx` queued. Pass  the id of the original form, not of the spreadsheet. The portal keeps one run per portal, caller, and form. So  the call returns only the own run of the caller. The response has the completion flag, the progress, and the  error text of a failed run. Once the file exists, it also has its id, name, and URL. If no run exists for this  caller and form, the response is empty. This is normal before the first run. Any signed-in user can call it.  The portal checks access when it queues the run, not here. The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true.
         * @summary Get form report generation status
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getXlsx operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-xlsx/
         */
        getXlsx: async (fileId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getXlsx', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/xlsx`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns `true` if a file is a PDF form made in the editors, and `false` otherwise. Requires read access to the  file. Other callers get 403. The call is read-only. The call reads the start of the file and looks for the  mark that the editors write into their forms. So an ordinary PDF and a PDF form from other software return  `false`. A file without the PDF extension returns `false` without a read. Form filling can start only for a  file that returns `true`. To read the state of the filling, use `GET api/2.0/files/file/{fileId}/formroles`.  If no file has this id, the call returns 404.
         * @summary Check the PDF file
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for isFormPDF operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/is-form-pdf/
         */
        isFormPDF: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('isFormPDF', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/isformpdf`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Locks a file so that only its owner and room managers can change it, or removes the lock. It returns the file  with its lock state. With `lockFile=true`, the call removes all other users from the editing session of the  file. The lock then blocks editing, renaming, and deleting for everyone except its owner and room managers. With  `lockFile=false`, the call adds a note about the unlock to the comment of the current version. A file in a  third-party storage gets no note. Requires the right to lock the file, which a room manager and a content  creator have. Other callers get 403. A file in the trash also returns 403. Only a room manager can remove a lock  that another user set. The call changes data. You can repeat it with the same body. A repeated call changes  nothing and returns the file again. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook on every call, even one that changes nothing, and twice for an unlock in portal storage.
         * @summary Lock a file
         * @param {number | string} fileId The file to lock or unlock.
         * @param {LockFileRequest} lockFileRequest The lock state to reach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for lockFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/lock-file/
         */
        lockFile: async (fileId: number | string, lockFileRequest: LockFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('lockFile', 'fileId', fileId)
            // verify required parameter 'lockFileRequest' is not null or undefined
            assertParamExists('lockFile', 'lockFileRequest', lockFileRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/lock`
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
            localVarRequestOptions.data = serializeDataIfNeeded(lockFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the filling state of a PDF form as `action` sets. In a form-filling room, `Start` (2) opens the form  for filling to members who may only fill forms. If the form version differs from the one that `Edit`  remembered, `Start` also deletes the drafts of the previous round. The action `Stop` (0) stops the filling.  In a virtual data room, it records who stopped it and at which role. It also notifies the users of the other  roles. In a form-filling room, `Stop` closes the form for filling. The action `Resume` (1) continues a stopped  filling and clears that record. The action `Edit` (3) returns the form to editing, closes it for filling, and  remembers the version.  The call reads the form id only from `formId` in the body. Send the same value in the route. The form must be  a PDF in a room. The action `Start` requires the right to start the filling, which a room manager and a  content creator have. Other callers get 403. Only a room manager can stop a filling that another user started.  A content creator gets 403 there. In a form-filling room, `Edit` requires editing access to the form. The call  changes data. You can repeat `Resume` and `Edit` with the same body. A repeated `Stop` returns 403 in a  virtual data room and changes nothing in a form-filling room. Do not repeat `Start` in a form-filling room. A  repeat can delete the drafts that users started after the first call. In a virtual data room the action waits  for the active fill. If the lock wait expires (30 seconds by default), the call returns 503 and can be retried. If the body has no `formId`, the call  returns 400. If `action` is not a known value, the call returns 403. To read the resulting state, use  `GET api/2.0/files/file/{fileId}/formroles`.  Raises the `form.stopped` webhook for every `Stop`, even a repeated one, and for `Edit` that ends a started filling.
         * @summary Perform form filling action
         * @param {string} fileId The form the action applies to. Send the same value as the `formId` of the request body, which is the one the handler reads.
         * @param {ManageFormFillingDto} [manageFormFillingDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for manageFormFilling operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/manage-form-filling/
         */
        manageFormFilling: async (fileId: string, manageFormFillingDto?: ManageFormFillingDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('manageFormFilling', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/manageformfilling`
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
            localVarRequestOptions.data = serializeDataIfNeeded(manageFormFillingDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the editor configuration of the file. It holds the document data, the editor mode, the caller\'s  permissions, the callback URL, and the signature token. To open a past version, pass `version`. Without access  to the file history, the call then returns 403. For a PDF form, the room type sets the mode and can overrule  the request. A form from the templates folder opens read-only. Outside the mobile layout, it also opens  embedded. In a form-filling room, `edit` true stops the filling of the form for a caller who can edit it. If a  storage quota is exceeded, the configuration is read-only and names the exceeded scope. In a private room, the  configuration includes the encryption keys of the caller. Requires read access to the file through an  account or an external link. Other callers get 403. The call works without payment. The call is read-only,  except when it stops form filling. The call also returns 403 if the file is in Trash. If the file or version does  not exist, it returns 404. If the editors cannot open the format, it returns 415.  Raises the `form.stopped` webhook when `edit` true stops the filling of a form in a form-filling room.
         * @summary Get the editor configuration
         * @param {number | string} fileId The file the editor configuration is built for. Take the id from a folder listing such as  `GET api/2.0/files/{folderId}`.
         * @param {number} [version] Which entry of the file history to open, numbered the way the file versions are. Left out, the current  revision is opened; naming a version requires access to the history of the file.
         * @param {boolean} [view] Asks for a read-only configuration. Left off, the configuration is built for editing as far as the caller\'s  rights and the room the file lies in allow.
         * @param {EditorType} [editorType] Which editor layout the configuration is built for: the full desktop interface, the reduced mobile one, or the  embedded viewer meant to be framed inside another page.
         * @param {boolean} [edit] Asks for editing rather than viewing; the room the file lies in may still turn the request into viewing or  into filling.
         * @param {boolean} [fill] Asks for a PDF form to open for filling out rather than for editing. It has no effect on a file that is not a  form.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for openEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/open-edit-file/
         */
        openEditFile: async (fileId: number | string, version?: number, view?: boolean, editorType?: EditorType, edit?: boolean, fill?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('openEditFile', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/openedit`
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

            if (version !== undefined) {
                localVarQueryParameter['version'] = version;
            }

            if (view !== undefined) {
                localVarQueryParameter['view'] = view;
            }

            if (editorType !== undefined) {
                localVarQueryParameter['editorType'] = editorType;
            }

            if (edit !== undefined) {
                localVarQueryParameter['edit'] = edit;
            }

            if (fill !== undefined) {
                localVarQueryParameter['fill'] = fill;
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
         * Restores an earlier version of a file and returns the editing revisions after the restore. The call stores the  content of the version again as a new version, with a comment that names it. The versions in between stay.  With `url`, the call takes the content from that address instead. The document service uses it to return a  document with some changes rolled back. Requires the right to change the version history. Other callers  get 403, including an anonymous caller. With `url`, the call also requires editing access. The call changes  data. Do not repeat it. Each call adds another version. The call deletes the links to drafts of the file. It  marks the file as new for the other users who can read it. If `version` is missing or is the current version,  the call returns 400. Without `url`, a `version` above the current one copies the current version. If the file  or the version does not exist, the call returns 404. If the content exceeds  the storage quota, the call returns 402. A file that another user locked also returns 403. Without `url`, the  call does not work for an encrypted file or a file that someone is editing. It also does not work for a file in  the trash or on a third-party storage.  Raises the `file.updated` webhook.
         * @summary Restore a file version
         * @param {number | string} fileId The file whose version is restored.
         * @param {number} [version] The version to restore, as reported by `GET api/2.0/files/file/{fileId}/edit/history`. It has to name an  existing version that is not the current one.
         * @param {string} [url] The address the content of the new version is fetched from instead of the stored version, which is how the  document service hands back a document with a set of changes rolled back; left out, the stored version is  used.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for restoreFileVersion operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/restore-file-version/
         */
        restoreFileVersion: async (fileId: number | string, version?: number, url?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('restoreFileVersion', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/restoreversion`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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

            if (version !== undefined) {
                localVarQueryParameter['version'] = version;
            }

            if (url !== undefined) {
                localVarQueryParameter['url'] = url;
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
         * Replaces the content of a file with an edited copy and returns the file. Send the content as the `File` part  of a `multipart/form-data` body. Without that part, the call saves the raw request body. An empty body then  empties the file. The call does not download content from `downloadUri`. It reads only the extension from it,  when `fileExtension` is empty. If `fileExtension` differs from the stored format, the portal converts the  content. If a third-party storage cannot convert it, the portal saves a renamed copy. Requires editing access  to the file. Other callers get 403. The call changes data. Do not repeat it. Each call adds a version. If the  last save of the file was an autosave, the call replaces that version instead. With `forcesave` true, the call  saves an autosave and keeps the editing session open. Without it, the call closes a session opened with  `editingAlone` true. The call returns 403 if the file is locked by another user, is in Trash, or is encrypted.  It also returns 403 for a file in a private room. Without `forcesave`, it also returns 403 while the file is  open for co-editing. If the file does not exist, the call returns 404. If a string `fileId` points to a storage  account that is not connected, the call returns 400. If the content exceeds the storage quota, it returns 402.  For large content, use `POST api/2.0/files/file/{fileId}/edit_session`.  If the file is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.updated` webhook for the saved file, also for a renamed copy in third-party storage, never `file.created`.
         * @summary Save edited file content
         * @param {number | string} fileId The file whose content is replaced. The submitted content is written onto this file, so it has to be the file  the editing session was opened on rather than a copy of it.
         * @param {string} [downloadUri] An address the document service saved the document at. This operation does not fetch the content from it - the  content always comes from the request body - and reads it only for the extension, when no file extension is  given.
         * @param {string} [fileExtension] The format the submitted content is in, with the leading dot, as in `.docx`. When it differs from the format  the file is stored in, the portal converts the content before saving it. Left empty, the extension is read off  the download address, and failing that the stored format is assumed.
         * @param {File} [file] The edited content, sent as the `File` part of a `multipart/form-data` body. When the part is missing the raw  request body is saved as the content instead, so an empty body empties the file.
         * @param {boolean} [forcesave] Records the write as an editor autosave: the file keeps its running editing session and the previous autosave  revision is overwritten. Left off, the write closes the solo editing session, is refused while somebody else  has the file open, and adds a version to the history.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveEditingFileFromForm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-editing-file-from-form/
         */
        saveEditingFileFromForm: async (fileId: number | string, downloadUri?: string, fileExtension?: string, file?: File, forcesave?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('saveEditingFileFromForm', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/saveediting`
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

            if (downloadUri !== undefined) {
                localVarQueryParameter['downloadUri'] = downloadUri;
            }


            if (fileExtension !== undefined) { 
                localVarFormParams.append('fileExtension', fileExtension as any);
            }
    
            if (file !== undefined) { 
                localVarFormParams.append('file', file as any);
            }
    
            if (forcesave !== undefined) { 
                localVarFormParams.append('forcesave', String(forcesave) as any);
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
         * Converts a file to PDF and saves the PDF as a new file in the folder from the body. It returns the created  file, and the source stays as it is. The call adds `.pdf` to `title`. An empty `title` uses the name of the  source. The document service converts the file within the request, so the call takes as long as the  conversion. Requires read access to the source file and the right to create files in the destination folder.  Other callers get 403. The call changes data. Do not repeat it. Each call adds another PDF with the same  title. In a third-party storage, each PDF gets a unique title instead. The call marks the result as new in the  room. It saves the result as a PDF form if the portal recognizes the source as a form. If the body has no  `folderId` or `title`, the call returns 400. A source with a password, a too large source, or a format without  PDF conversion also returns 400. If the file or the folder does not exist, the call returns 404. If the PDF  exceeds the storage quota, the call returns 402. To convert the file itself, use `PUT  api/2.0/files/file/{fileId}/checkconversion`. If the destination folder is in a full connected storage other  than SharePoint, the call returns 400. The user has to free up space there first. If the document service does  not answer or fails, the call returns 502 and creates no PDF.  Raises the `file.created` webhook.
         * @summary Save a file as PDF
         * @param {number | string} id The file to convert; it is left untouched.
         * @param {SaveAsPdfRequest | ThirdPartySaveAsPdfRequest} saveAsPdfRequest The destination folder and the name of the PDF.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveFileAsPdf operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-file-as-pdf/
         */
        saveFileAsPdf: async (id: number | string, saveAsPdfRequest: SaveAsPdfRequest | ThirdPartySaveAsPdfRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('saveFileAsPdf', 'id', id)
            // verify required parameter 'saveAsPdfRequest' is not null or undefined
            assertParamExists('saveFileAsPdf', 'saveAsPdfRequest', saveAsPdfRequest)

            const localVarPath = `/api/2.0/files/file/{id}/saveaspdf`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(saveAsPdfRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Assigns the roles of a PDF form to users and starts the filling. The call marks the form as being filled and  records the caller as the user who started it. It notifies the users in the roles, except the caller. Members  who may only fill forms can then see the form. Each role has a name, an account, and a sequence number that  sets the turn. Roles with the same number are filled in parallel, and different numbers make a queue. The call  replaces the whole set of roles. In a virtual data room, an empty role list resets a stopped filling and  deletes the assignment. Elsewhere, or before a stop, an empty list returns 403. The call  reads the form id only from `formId` in the body. Send the same value in the route. The form must be a PDF in  a room. Requires the right to start or reset the filling, which a room manager and a content creator have.  Other callers get 403. The call changes data. Do not repeat it. In a virtual data room, a repeated call  returns 403. In a form-filling room, each call notifies the users in the roles again. If `roles` is missing,  the call returns 400. If the form does not exist, the call returns 403. To read the stored roles, use  `GET api/2.0/files/file/{fileId}/formroles`.
         * @summary Save form role mapping
         * @param {string} fileId The form the role mapping belongs to. Send the same value as the `formId` of the request body, which is the one the handler reads.
         * @param {SaveFormRoleMappingDto} [saveFormRoleMappingDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveFormRoleMapping operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-form-role-mapping/
         */
        saveFormRoleMapping: async (fileId: string, saveFormRoleMappingDto?: SaveFormRoleMappingDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('saveFormRoleMapping', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/formrolemapping`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(saveFormRoleMappingDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns the Custom Filter mode of a spreadsheet on or off and returns the file. In this mode, the sorting and  filters of one user are visible only to that user. With the mode off, all users share the filters again.  Turning it on removes other users from the editing session. Requires the right to use the mode, which a room  manager has. Other callers get 403, including read-only access. Only the user who turned the mode on, a room  manager, or a DocSpace admin can turn it off. Other users get 403. The call  changes data, and you can repeat it with the same body. If the format does not support the mode, the call  returns 400. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.
         * @summary Set the Custom Filter editing mode
         * @param {number | string} fileId The spreadsheet whose Custom Filter mode is switched.
         * @param {CustomFilterRequest} customFilterRequest The Custom Filter state to reach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setCustomFilterTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-custom-filter-tag/
         */
        setCustomFilterTag: async (fileId: number | string, customFilterRequest: CustomFilterRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('setCustomFilterTag', 'fileId', fileId)
            // verify required parameter 'customFilterRequest' is not null or undefined
            assertParamExists('setCustomFilterTag', 'customFilterRequest', customFilterRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/customfilter`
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
            localVarRequestOptions.data = serializeDataIfNeeded(customFilterRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Stores the file keys that let the named users open a file of an end-to-end encrypted private room. Each entry  names the account, the public key, and the key encrypted with it. So the portal never gets the plain key. Before  the call, encrypt the key for each recipient with the public key from `GET  api/2.0/files/file/{fileId}/publickeys`. The call replaces the keys of the named accounts and keeps all other  keys. Requires read access to the file and the right to create content in the room. Other callers get 403. The  call changes data. You can repeat it with the same body. A missing file or one outside a private room also  returns 403. If `fileId` is neither a number nor the id of a third-party file, the call returns 404. A recipient  may also be a working external link that covers the file. Take its id and public key from the `isLink` entries  of `GET api/2.0/privacyroom/{roomId}/access`. The call skips other recipients without read access to the file,  and links of other items or revoked links. It returns them in `skippedUserIds`. To read the keys, use `GET  api/2.0/files/{fileId}/access`.
         * @summary Set file encryption information
         * @param {number | string} fileId The file the keys are issued for; it has to lie in a private room.
         * @param {Array<AccessRequestKeyDto>} [accessRequestKeyDto] One key per account that is to open the file. The keys of the accounts named here are replaced and the keys of  everybody else are left as they are, so sending no entry for a person does not revoke that person\'s key.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setEncryptionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-encryption-info/
         */
        setEncryptionInfo: async (fileId: number | string, accessRequestKeyDto?: Array<AccessRequestKeyDto>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('setEncryptionInfo', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/{fileId}/access`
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
            localVarRequestOptions.data = serializeDataIfNeeded(accessRequestKeyDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates an external link of a file, or changes or revokes one, and returns the link. The value of `linkId`  decides the action. An unused id, including the empty one, creates a link. The id of an existing link changes  that link. The call applies every field each time, so a field that you leave out goes back to its default. An  `access` of `None` revokes the link, and the call returns an empty body. A later read does not create a revoked  primary link again. With `primary=true`, the link becomes the primary link of the file. For a PDF form in a  form-filling room, `FillForms` and `None` change the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data. Do not repeat a call with an empty  `linkId`. Each such call creates another link. With any other `linkId`, you can repeat it with the same body.  The call returns 403 if links to this file cannot have this access level, or the link limit is reached. It also  returns 403 if the portal settings for external links forbid the change. It returns 400 if the password does not  meet the password policy or `expirationDate` is over 10 years ahead. A past `expirationDate` leaves the date of  the link as it is. If no file has this id, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. A  change of a link may leave them out. It may send only `linkSecretWraps`, to add a manager\'s wrap of the link\'s  secret. A new password sends a new `linkPrivateKeyEnc` and `linkProofHash` with the same `linkPublicKey`. Such a  link reads only and takes `passwordRequired` instead of `password`. A new link without `passwordRequired` asks  for a password. A changed link keeps its value, and only new key fields may change it. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers set and revoke  links. Other callers get 403. A new such link without key fields also returns 403. One with other access or with  `denyDownload` also returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such  links are closed while the portal setting for them or the encrypted rooms app is off. An archived room and a  Virtual Data Room that restricts downloading also close them. Then setting a link returns 403. Revoking returns  403 too in an archived room and while the app is off. It returns 400 if `linkPublicKey` or `linkProofHash` is  not base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also  returns 400. A wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400. A  new `linkId` that belongs to a user, a group, or another link also returns 400. A changed link with another  `linkPublicKey` also returns 400. A changed `passwordRequired` without new key fields also returns 400. A change  that meets a revocation of the link under way returns 404. A change sent after the revocation sets a new link  under that id.
         * @summary Set a file external link
         * @param {number | string} id The file the link points at.
         * @param {FileLinkRequest} fileLinkRequest The settings of the link. They are applied in full, so a field left out is reset rather than kept.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-external-link/
         */
        setFileExternalLink: async (id: number | string, fileLinkRequest: FileLinkRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setFileExternalLink', 'id', id)
            // verify required parameter 'fileLinkRequest' is not null or undefined
            assertParamExists('setFileExternalLink', 'fileLinkRequest', fileLinkRequest)

            const localVarPath = `/api/2.0/files/file/{id}/links`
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


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(fileLinkRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Moves a file to a position in its folder and returns the file with its new `order`. Positions start at 1. The  call shifts the file at that position and all files after it, so the folder has no gaps. A position past the  end puts the file last. In a dotted path such as `1.2.3`, the call reads only the last part. The order matters  only in rooms with indexed contents. Elsewhere, the call stores it, but nothing uses it. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. If  no file has this id, the call returns 404. If `order` is below 1 or is not a number, the call returns 400. To  move several items, use `PUT api/2.0/files/order`.  Raises the `file.updated` webhook when the order changes.
         * @summary Set file order
         * @param {number | string} fileId The file to move.
         * @param {OrderRequestDto} [orderRequestDto] The position the file is to take.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileOrder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-order/
         */
        setFileOrder: async (fileId: number | string, orderRequestDto?: OrderRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('setFileOrder', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/{fileId}/order`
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
            localVarRequestOptions.data = serializeDataIfNeeded(orderRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Moves several files and folders to new positions and returns the moved entries with their positions. Each item  of `items` names an entry, its type, and its position from 1. In a dotted path such as `1.2.3`, the call reads  only the last part. The call applies the items one by one in the sent order, and each item shifts its  neighbors. So the result depends on the order of `items`. Requires the right to manage the room of every  entry, which a room manager has. Other callers get 403. An entry outside a room also returns 403. The call  changes data, and you can repeat it with the same body. The request is not one transaction. If an item fails,  the items before it stay moved. The order matters only in rooms with indexed contents. If an entry does not  exist or has the wrong `entryType`, the call returns 404. If an `order` is below 1 or is not a number, the  call returns 400. For one file, use `PUT api/2.0/files/{fileId}/order`.  Raises the `folder.updated` webhook for every folder in the list whose order changes. Raises the `file.updated` webhook for every file in the list whose order changes.
         * @summary Set order of files
         * @param {OrdersRequestDto} [ordersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFilesOrder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-files-order/
         */
        setFilesOrder: async (ordersRequestDto?: OrdersRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/order`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(ordersRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Reports which fields of the original PDF form of a form-filling room the user renamed in the editor since it opened  `version`, told apart by the field ids the editor keeps. The editor sends it while editing, only when  `GET api/2.0/files/file/{fileId}/openedit` returns `trackFormFieldChanges` true. The caller  needs the right to edit the form; once its filling is started, a content creator keeps it only for a form they  created or started. A report replaces the previous one of the same `sessionId`, even after a forcesave, and one  whose `sequence` is not above the last of that session is dropped, so a repeated or late call is harmless; give  every editor tab its own `sessionId`. A field left out of `renames` kept its key. When the editor saves the  version, a renamed field keeps its earlier answers under its new name in the forms database and the spreadsheet  report. Ignored, still with 200: a `version` the form does not have yet, a compared one older than the last  earlier version with responses, a new session past 20 of one user on one version, a report past the renames the  form can keep. With Document Server Community Edition the call is refused with 403.
         * @summary Report renamed form fields
         * @param {number} fileId The PDF form open in the editor: the original form of a form-filling room.
         * @param {SetFormFieldChangesRequest} setFormFieldChangesRequest The changed keys.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFormFieldChanges operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-form-field-changes/
         */
        setFormFieldChanges: async (fileId: number, setFormFieldChangesRequest: SetFormFieldChangesRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('setFormFieldChanges', 'fileId', fileId)
            // verify required parameter 'setFormFieldChangesRequest' is not null or undefined
            assertParamExists('setFormFieldChanges', 'setFormFieldChangesRequest', setFormFieldChangesRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/fieldchanges`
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
            localVarRequestOptions.data = serializeDataIfNeeded(setFormFieldChangesRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Opens an editing session on the file and returns its document key. An editor app passes this key to the document  service to join co-editing of this revision. While the session lasts, nobody can delete or move the file. With  `editingAlone` false, the portal asks the document service to track the document. The caller then needs the  right to edit, review, comment, fill forms, or edit filters. With `editingAlone` true, the caller claims the  file alone. If anybody already edits the file, the call returns 403. Requires editing access to the file. Other  callers get 403. With `editingAlone` true, an anonymous caller without editing access gets 401. The call changes  data, but not the document. While the session lasts, a repeated call with `editingAlone` true returns 403. That  call also deletes the portal\'s record of every editing session of the file. With `editingAlone` false, each call  returns the same key until the file gets a new version. A version from an autosave keeps the key. The call also  returns 403 if the file is locked or in Trash, or if the document service rejects tracking. If the file does not  exist, it returns 404. With `editingAlone` false, a format that the editors cannot open returns 415. To keep the  session alive, call `GET api/2.0/files/file/{fileId}/trackeditfile`. To end it, call that operation with  `isFinish` true.
         * @summary Open an editing session
         * @param {number | string} fileId The file to open the editing session on. The caller needs edit access to it.
         * @param {StartEditRequest} startEditRequest The session options. The body is required even when it only carries the default, so send an empty object to  open an ordinary co-editing session.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-edit-file/
         */
        startEditFile: async (fileId: number | string, startEditRequest: StartEditRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('startEditFile', 'fileId', fileId)
            // verify required parameter 'startEditRequest' is not null or undefined
            assertParamExists('startEditFile', 'startEditRequest', startEditRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}/startedit`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(startEditRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts filling of a PDF form in a form-filling room and returns the form. The portal saves the room, the  title, the starting account, and the original form id on the file. The portal then collects later submissions  for this form. For any other file, the call changes nothing and returns the file. A caller who cannot read the  file gets 403, whatever the file is. Requires a role in the room other than `FillForms`, or the right to edit  the room. Other callers get 403. The call changes data, and you can repeat it. A repeated call makes the caller  the starting account and takes the title from the current file name. The call also returns 403 for an encrypted  file. If the file does not exist, the call returns 404. To build a spreadsheet of the submitted answers, use  `POST api/2.0/files/file/{fileId}/xlsx`.
         * @summary Start filling a form
         * @param {number | string} fileId The PDF form to open for filling. It has to be the form as it lies in the form-filling room itself, not a copy  kept elsewhere and not a submitted result.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startFillingFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-filling-file/
         */
        startFillingFile: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('startFillingFile', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/startfilling`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Adds one file to the favorites of the calling account, or deletes it from them. If `favorite` is `true`, the  call adds the mark. If it is `false` or missing, the call deletes the mark. Other users do not see the mark,  and the file stays where it is. Any signed-in user can call it. Although this is a GET, the call changes data.  You can repeat it with the same value. The call skips an unknown file and a file without read access. It never  marks an encrypted file of a private room. It returns the value of `favorite` even when it changes nothing. To  see the result, use `GET api/2.0/files/@favorites`. A marked file in the trash is not listed there until it is  restored. To change the marks of several files and folders, use `POST api/2.0/files/favorites` or  `DELETE api/2.0/files/favorites`. If a string id points to a storage account that is not connected, the call  returns 400. It also returns 400 if `favorite` is not a boolean. If a string id names an unknown storage type,  the call returns 404.
         * @summary Set the file favorite status
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {boolean} [favorite] Which state to put the mark in: `true` adds the file to the favorites of the calling account, `false` removes  it from them. Leaving the field out of the request removes the mark rather than setting it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for toggleFileFavorite operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/toggle-file-favorite/
         */
        toggleFileFavorite: async (fileId: number | string, favorite?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('toggleFileFavorite', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/favorites/{fileId}`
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

            if (favorite !== undefined) {
                localVarQueryParameter['favorite'] = favorite;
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
         * Keeps an editing session on the file alive, or ends it. An editor app calls it repeatedly while a document is  open. Pass in `docKeyForTrack` the key that `POST api/2.0/files/file/{fileId}/startedit` returned. If the key  matches neither the current revision nor the edited one, the call returns 403. The call tracks each `tabId`  separately, so several tabs and users can edit one file. With `isFinish` false, the call refreshes the entry,  and the file stays marked as edited. With `isFinish` true, the call deletes the entry of this tab. A refresh  requires the right to edit, review, comment, fill forms, or edit filters. Other callers get 403. An  anonymous caller needs an external link. Without a link, it gets 401. A refresh through a link that does not  allow editing also returns 401. The call changes data of the session, not the document. You can repeat it. On  success, `key` is true and `value` is empty. A failure returns an error code, not a false `key`. If the file  does not exist, the call returns 404. A refresh of a file that another user locked returns 403.
         * @summary Track an editing session
         * @param {number | string} fileId The file whose editing session is being tracked.
         * @param {string} [tabId] The client tab that holds the session, a value the client makes up once and repeats on every call about that  tab. Two tabs sending different values are tracked as two sessions on the same file, while the all-zero value  belongs to a session claimed for a single editor.
         * @param {string} [docKeyForTrack] The document key of the revision being edited, as `POST api/2.0/files/file/{fileId}/startedit` returned it. It  is checked against the file\'s current key on every call, so a key left over from an older revision is refused.
         * @param {boolean} [isFinish] Ends the session for this tab and tells the other clients that editing has stopped. Left off, the session is  refreshed and the file stays marked as being edited.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for trackEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/track-edit-file/
         */
        trackEditFile: async (fileId: number | string, tabId?: string, docKeyForTrack?: string, isFinish?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('trackEditFile', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/trackeditfile`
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

            if (tabId !== undefined) {
                localVarQueryParameter['tabId'] = tabId;
            }

            if (docKeyForTrack !== undefined) {
                localVarQueryParameter['docKeyForTrack'] = docKeyForTrack;
            }

            if (isFinish !== undefined) {
                localVarQueryParameter['isFinish'] = isFinish;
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
         * Renames a file, restores one of its versions, or both, and returns the file. A non-empty `title` renames the  file but keeps the stored extension. So a rename cannot change the format. An empty `title` keeps the name. A  `lastVersion` above 0 restores that version as `POST api/2.0/files/file/{fileId}/restoreversion` does. With  both fields empty, the call only reads the file. Requires editing access to the file. Other callers get 403,  including a DocSpace admin who is not a room member. Renaming the file of another user also requires the room  manager role. A content creator can rename their own files. An anonymous caller without an external link  gets 401. The call changes data. You can repeat a rename with the same body, but each restore adds a version.  In Dropbox, SharePoint, and WebDAV storages, a rename changes the file id. A repeat then needs the new id from  the response. A rename marks the file as new for the other users who can read it. If `lastVersion` is the  current version, the call returns 400. A `lastVersion` above the current one copies the current version. If  the file or `lastVersion` does not exist, the call returns 404. For  a caller who may only fill forms, a form whose filling has not started also returns 404. If the restore  exceeds the room or user storage quota, the call returns 402. A file that another user locked also returns 403.  If the file is in a full connected storage other than SharePoint, the call can return 400. The user has to free  up space there first.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook for a rename that takes effect, and again for a switch to `lastVersion`.
         * @summary Update a file
         * @param {number | string} fileId The file to update.
         * @param {UpdateFileRequest} updateFileRequest The new title and the version to restore.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file/
         */
        updateFile: async (fileId: number | string, updateFileRequest: UpdateFileRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('updateFile', 'fileId', fileId)
            // verify required parameter 'updateFileRequest' is not null or undefined
            assertParamExists('updateFile', 'updateFileRequest', updateFileRequest)

            const localVarPath = `/api/2.0/files/file/{fileId}`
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateFileRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * FilesApi - functional programming interface
 * @export
 */
export const FilesApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = FilesApiAxiosParamCreator(configuration)
    return {
        /**
         * Adds a file to the top of the Recent section of the calling account and returns the file. Other users do not  see the change, and the file itself stays unchanged. Requires read access to the file, including access  through an external link. Other callers get 403. The call changes data. You can repeat it, and the file keeps  one entry. The section keeps the 1000 newest entries of the account and deletes older ones. The call returns  an encrypted file of a private room but does not add it. To read the section, use `GET api/2.0/files/recent`.  To delete entries, use `DELETE api/2.0/files/recent`. To hide the section, use  `PUT api/2.0/files/displayrecent`. The call returns 404 for an unknown file or for a string id with an unknown  storage type. If a string id points to a storage account that is not connected, the call returns 400.
         * @summary Add a file to Recent
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addFileToRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-file-to-recent/
         */
        async addFileToRecent(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.addFileToRecent(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.addFileToRecent']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Adds files to the personal template list of the calling account. The portal offers this list when a user  starts a new document from an existing one. Any signed-in user can call it, except a guest. A guest gets 403.  The call skips files without read access and unknown ids. It also skips a file whose extension is not in  `extsWebTemplate` of `GET api/2.0/files/settings`. The call changes data. You can repeat it with the same  body. It returns `true` even when it adds nothing. No operation of this API reads the list back. To delete  files from the list, use `DELETE api/2.0/files/templates`.
         * @summary Add template files
         * @param {TemplatesRequestDto} [templatesRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-templates/
         */
        async addTemplates(templatesRequestDto?: TemplatesRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.addTemplates(templatesRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.addTemplates']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Closes or reopens a revision group in the version history of a file. It returns every stored version of the  file, newest first. A `version` of 0 means the current version. With `continueVersion=false`, the call copies  the current version as a new version. That version starts a new revision group, so later edits no longer  extend the previous one. For an older `version`, or while someone edits the file, it changes nothing. With  `continueVersion=true`, the call merges the revision group after `version` into the group of `version`. If no  group follows it, nothing changes. Requires the right to change the version history, which a room manager and  a content creator have. Other callers get 403, including an editor. The call changes data. Do not repeat it.  With `continueVersion=false`, a repeat adds another version only if `version` is 0. With  `continueVersion=true`, each call merges the next revision group, if any, into the group of `version`. If the  body has no `version`, the call returns 400. If the file or the version does not exist, the call returns 404.  If copying the current version exceeds the room or user storage quota, the call returns 402. A file that another  user locked also returns 403. The call does not work for a file in the trash or on a third-party storage.  An encrypted file of a private room returns 403 for every caller.
         * @summary Change version history
         * @param {number | string} fileId The file whose version history is changed.
         * @param {ChangeHistoryRequest} changeHistoryRequest The change to make to the revision group.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeVersionHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-version-history/
         */
        async changeVersionHistory(fileId: number | string, changeHistoryRequest: ChangeHistoryRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileArrayWrapper | ThirdPartyFileArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeVersionHistory(fileId, changeHistoryRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.changeVersionHistory']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the editor address of a PDF form, or of a personal draft that it creates.  To start filling in a form-filling room, use `PUT api/2.0/files/file/{fileId}/manageformfilling` first.  Requires read access to the form. Other callers get 403. An external link holder can call it without signing  in. Without a sign-in or link key, the call returns 401. With `action` set to `view` or `embedded`, the call  returns the address of the form itself. It does the same for a caller who can edit the form, and before  filling starts. Otherwise, a caller with fill-forms access gets a personal draft. The first such call changes  data. It copies the form to the in-progress folder under the caller\'s name and clears its new mark. A repeated  call returns the same draft. It creates a new one if the draft is deleted, in Trash, or locked by another user.  Without a sign-in, each call creates a new draft. For an invalid draft, the call returns its address with a  notice to discard it. A draft becomes invalid if the form is deleted or changed, or the caller loses fill-forms  access. The next call on the form then creates a new draft. When the call creates or rejects a draft, the address  ends with a `#message/` notice for the editor. For the full editor configuration, use  `GET api/2.0/files/file/{fileId}/openedit`. The call returns 403 for a form in Trash or in a folder where the  caller cannot fill forms. It also returns 403 for a past revision without history access. The call returns  404 for an unknown file or revision. It returns 400 if the body has no `version`. It returns 415 for a format  the editors cannot open. It returns 402 if the draft exceeds the storage quota.
         * @summary Open a form draft for filling
         * @param {number | string} fileId The identifier of the PDF form to open, as it is returned by a room listing such as  `GET api/2.0/files/{folderId}`. The identifier of an already created draft is accepted here as well.
         * @param {CheckFillFormDraftRequest} checkFillFormDraftRequest The revision of the form to open and what the caller intends to do with it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkFillFormDraft operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-fill-form-draft/
         */
        async checkFillFormDraft(fileId: number | string, checkFillFormDraftRequest: CheckFillFormDraftRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkFillFormDraft(fileId, checkFillFormDraftRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.checkFillFormDraft']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Copies a file into a folder under a new title and returns the copy. If the new title has another extension,  the call converts the content. The extension of `destTitle` decides the action. The same extension as the  source copies the content as it is. Another extension makes the document service convert it first. With  `toForm=true`, the call converts a document into a PDF form. Requires read access to the file and the right to  create files in the destination folder. Other callers get 403. The call changes data. Do not repeat it. Each  call adds another copy. If `destFolderId` is neither a number nor a string, the call copies nothing and  returns an empty body. It also returns 403 for an encrypted file, and for a file or a destination in a private  room. If the file or the folder does not exist, the call returns 404. If the copy exceeds the storage quota or  the converted content exceeds the maximum upload size, the call returns 402. If the installation does not  accept the format of the new title, the call returns 415. If the new title is empty and the source has no  extension, the call returns 400. It also returns 400 if `destFolderId` is a number that is not a 32-bit integer.  To copy many items without conversion, use `PUT api/2.0/files/fileops/copy`.  If the destination folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook. Raises the `file.uploaded` webhook as well when the copy is converted to another format.
         * @summary Copy a file
         * @param {number | string} fileId The file to copy.
         * @param {CopyAsRequest} copyAsRequest The title, the destination and the conversion options of the copy.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for copyFileAs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-file-as/
         */
        async copyFileAs(fileId: number | string, copyAsRequest: CopyAsRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileEntryBaseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.copyFileAs(fileId, copyAsRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.copyFileAs']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Opens a chunked upload session that replaces the content of an existing file. WebDAV apps save over a document  this way. No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`,  with the folder of the file as `folderId`. Then store the content with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. The new content replaces the current version and  adds no version. The file also loses its encrypted state and its converted copy. Requires editing access to the  file. Other callers get 403. A guest also gets 403. The call changes data. A repeated call opens another  session. A  `fileSize` of -1 means the size is unknown, as for a WebDAV body without Content-Length. If the file does not  exist, the call returns 404. The call returns 400 if `fileSize` is below -1. It returns 402 if `fileSize` is  over the portal limit for chunked uploads. It also returns 403 if the file is locked, open in the editor, in  the trash, or encrypted.  If the file is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a `fileSize`  of -1 or of `chunkUploadSize` and more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Create the editing session
         * @param {number | string} fileId The file whose content the session will replace; take the id from a folder listing or from the file itself.
         * @param {number} [fileSize] The number of bytes the new content will take. It is checked against the portal limit for chunked uploads  before the session opens, and a session left at 0 takes the whole content in a single part.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createEditSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-edit-session/
         */
        async createEditSession(fileId: number | string, fileSize?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ChunkedUploadSessionResultWrapper | ThirdPartyChunkedUploadSessionResultWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createEditSession(fileId, fileSize, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createEditSession']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a file in a folder and returns the stored file. The extension in `title` decides the format. The call  changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. It adds DOCX to a title  without an extension. It keeps an unknown extension and the few formats that the portal stores as they are. With  `enableExternalExt=true`, the call keeps the extension of `title` in lower case and does not change the format.  If `templateId` is set, the call copies that file, which the caller must be able to read. A numeric `templateId`  is set even when it is 0. Otherwise, `formUrl` copies a template file from the template gallery. Without both,  the call uses the blank template of the format in the caller\'s language. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call creates another file. The  call returns 403 in the Rooms root, the archive, and the template sections, even for a DocSpace admin. It also  returns 403 for a missing or unreadable `templateId` file. The server downloads `formUrl` only under the address  the installation trusts for the gallery\'s files. It must have the same scheme, host, and port. Its path must  lie inside the trusted path. It must have no user info. Its path must end with the extension of the stored  title. Any other address, or one that is too long, returns 400, and the server does not request it. An empty  `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters still  returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl` instead.  With a `formUrl`, the call returns 404 when the installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it has no such file. A string `templateId` that  matches no third-party file also returns 404. The call returns 502 if the host of the file is unreachable or  takes over 30 seconds. It also returns 502 if the host answers with another error or a redirect. The server does  not follow redirects. A file over 50 MB also returns 502. A PDF without  a PDF header in its first 1024 bytes also returns 502. A DOCX, XLSX, or PPTX without a ZIP signature also  returns 502. A failed creation can make up to 3 attempts to get the file. The server counts download requests  per host over 30 seconds. A request fails if it times out or fails before a valid answer. An error status of a  template file is not a failure. The server stops asking that host for 30 seconds after a failed request. This happens when at  least half of 5 or more requests failed. Meanwhile, requests to that host fail immediately, and the call  returns 502. This holds for all portals of the server process. The gallery availability check can still return  `true` then. If the new file exceeds the storage quota, the call returns 402. The call returns 400 if `title` is  missing, empty, or too long. It also returns 400 if `templateId` is a number that is not a 32-bit integer. A  folder id of 0 means My documents of the caller. A guest without My documents gets 404 for it. To create the  file in your own section, use `POST api/2.0/files/@my/file`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook.
         * @summary Create a file
         * @param {number | string} folderId The folder the file is created in.
         * @param {CreateFileRequest} createFileRequest The title of the new file and the source of its content.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file/
         */
        async createFile(folderId: number | string, createFileRequest: CreateFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createFile(folderId, createFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a file in the My documents section of the caller and returns it. The extension in the title sets the  format. The portal changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. A title  without an extension gets DOCX. The portal keeps an unknown extension and a few other formats. If  `enableExternalExt` is true, the portal keeps the extension of the title in lower case. If `templateId` is set,  the portal copies that file and ignores `formUrl`. A numeric `templateId` is set even when it is 0. Otherwise, a  `formUrl` makes the portal copy that template file from the template gallery. If neither is set, the portal  uses its blank template for the format and the language of the caller. If there is no such template, or  `enableExternalExt` is true, the file is empty. Any signed-in user can call it, except a guest. A guest who has  My documents gets 403. A guest without it gets 404. The call changes data. Do not repeat it. Each call creates  another file. The returned title shows the extension that the portal stored. To create a file in a room or  another folder, use `POST api/2.0/files/{folderId}/file`. The call returns 400 if `title` is missing, empty, or  too long. A `templateId` number that is not a 32-bit integer also returns 400. The portal downloads `formUrl`  only under the address the installation trusts for the gallery\'s files. It must have the same scheme, host, and  port. Its path must lie inside the trusted path. It must have no user info. Its path must end with the extension  of the stored title. Any other address, or one that is too long, returns 400, and the portal does not request it.  An empty `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters  still returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl`  instead. It returns 402 if the file does not fit into a storage quota. It returns 403  if the `templateId` file does not exist or the caller cannot read it. A `formUrl` returns 404 when the  installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it  has no such file. If a string `templateId` is not a file of a connected third-party storage, the call also returns  404. The call returns 502 if the host of the file is unreachable or takes over 30 seconds. It also returns 502  if the host answers with another error or a redirect. The portal does not follow redirects. A file over 50 MB also returns 502. A PDF without a PDF header in its first 1024 bytes also returns 502.  A DOCX, XLSX, or PPTX without a ZIP signature also returns 502. A failed creation can make up to 3 attempts to  get the file. The server counts download requests per host over 30 seconds. A request fails if it times out or  fails before a valid answer. An error status of a template file is not a failure. The server stops asking that host for 30  seconds after a failed request. This happens when at least half of 5 or more requests failed. Meanwhile,  requests to that host fail immediately, and the call returns 502. This holds for all portals of the server  process. The gallery availability check can still return `true` then.  Raises the `file.created` webhook.
         * @summary Create a file in My documents
         * @param {CreateFileRequest} [createFileRequest] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file-in-my-documents/
         */
        async createFileInMyDocuments(createFileRequest?: CreateFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createFileInMyDocuments(createFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createFileInMyDocuments']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the primary external link of a file, and creates it if the file has none. The body sets only a new link: its  rights, lifetime, password, download restriction, and sign-in requirement. In a personal section, a link without  `expirationDate` never expires. A new link to a PDF allows filling, except in a public room, where it is read-only.  For a form in a form-filling room, the call returns the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data only when it creates the link. You can repeat  it. Later calls return the existing link and ignore the body. If the primary link was revoked, the call creates a  new one with a new ID. Until then, `GET api/2.0/files/file/{id}/link` returns 404. The call returns 403 if links to  this file cannot have this access level, or the link limit is reached. It also returns 403 if the portal allows  external links only in public rooms. It returns 400 if the password does not meet the password policy or  `expirationDate` is over 10 years ahead. If no file has this id, the call returns 404. The address is in  `sharedTo.shareLink`. To change the link, use `PUT api/2.0/files/file/{id}/links`. On an item of a private room, a  link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. It may also carry `linkSecretWraps`, the  link\'s secret wrapped for the room owner and room managers. Such a link reads only and takes `passwordRequired`  instead of `password`. A new link without `passwordRequired` asks for a password. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers create links. Other  callers get 403. Such a link without key fields also returns 403. One with other access or with `denyDownload` also  returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such links are closed while the  portal setting for them or the encrypted rooms app is off. An archived room and a Virtual Data Room that restricts  downloading also close them. Then the call returns 403. It returns 400 if `linkPublicKey` or `linkProofHash` is not  base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A  wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400.
         * @summary Create the file primary external link
         * @param {number | string} id The file the link points at.
         * @param {FileLinkRequest} fileLinkRequest The settings of the link. They are applied in full, so a field left out is reset rather than kept.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createFilePrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file-primary-external-link/
         */
        async createFilePrimaryExternalLink(id: number | string, fileLinkRequest: FileLinkRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createFilePrimaryExternalLink(id, fileLinkRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createFilePrimaryExternalLink']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates an HTML file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.html` to the title if the title does not end with it. The parameter `createNewIfExist`  works the opposite way to its name. With `true`, the call updates the file with this title and adds a version  to its history. With `false`, the default, each call creates another file with a unique title, such as  `Notes (1).html`. The call never updates a file that is locked, encrypted, in the trash, or open for editing.  It also never updates a file that the caller cannot edit. In these cases, it creates a new file instead.  Requires the right to create files in the folder. Other callers get 403. The call changes data. Do not repeat  it. Each call adds a file or a version. If the folder does not exist, the call returns 404. If the content  exceeds the maximum upload size or the storage quota, the call returns 402. If `content` is missing, the call  returns 400. To create the file in your own section, use `POST api/2.0/files/@my/html`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create an HTML file
         * @param {number | string} folderId The folder the file is created in.
         * @param {CreateTextOrHtmlFileRequest} createTextOrHtmlFileRequest The title, the content and the collision behaviour of the new file.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createHtmlFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-html-file/
         */
        async createHtmlFile(folderId: number | string, createTextOrHtmlFileRequest: CreateTextOrHtmlFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createHtmlFile(folderId, createTextOrHtmlFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createHtmlFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates an HTML file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal adds `.html` to a title without it. If  `createNewIfExist` is true, the portal adds a version to the file with this title. If there is no such file,  it creates one. If `createNewIfExist` is false, the default, the portal creates another file with a unique  title, such as `Notes (1).html`. The portal does not update a file that is locked, open for editing, or  encrypted. It creates another file with the same title instead. Any signed-in user can call it, except a  guest. A guest who has My documents gets 403. Other guests get 404. The call changes data. A repeat with  `createNewIfExist` true adds a version. A repeat with false adds a numbered copy. To create the file in a room  or another folder, use `POST api/2.0/files/{folderId}/html`. The call returns 400 if `title` or `content` is  missing, or if `title` is blank or too long. It returns 402 if the content is too large for an upload or for a  storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create an HTML file in My documents
         * @param {CreateTextOrHtmlFileRequest} [createTextOrHtmlFileRequest] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createHtmlFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-html-file-in-my-documents/
         */
        async createHtmlFileInMyDocuments(createTextOrHtmlFileRequest?: CreateTextOrHtmlFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createHtmlFileInMyDocuments(createTextOrHtmlFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createHtmlFileInMyDocuments']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a text file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.txt` to the title, or `.html` if the content has something like an HTML tag. It adds no  extension if the title already ends with it. The parameter `createNewIfExist` works the opposite way to its  name. With `true`, the call updates the file with this title and adds a version to its history. With `false`,  the default, each call creates another file with a unique title, such as `Notes (1).txt`. The call never  updates a file that is locked, encrypted, in the trash, or open for editing. It also never updates a file that  the caller cannot edit. In these cases, it creates a new file instead. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call adds a file or a  version. If the folder does not exist, the call returns 404. If the content exceeds the maximum upload size or  the storage quota, the call returns 402. If `content` is missing, the call returns 400. To create the file in  your own section, use `POST api/2.0/files/@my/text`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create a text file
         * @param {number | string} folderId The folder the file is created in.
         * @param {CreateTextOrHtmlFileRequest} createTextOrHtmlFileRequest The title, the content and the collision behaviour of the new file.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTextFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-text-file/
         */
        async createTextFile(folderId: number | string, createTextOrHtmlFileRequest: CreateTextOrHtmlFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createTextFile(folderId, createTextOrHtmlFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createTextFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a text file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal uses the `.txt` extension. If `content`  has a tag with attributes, it uses `.html` instead. A tag without a space inside, such as a bare `p` tag, does  not count. The portal adds the extension to a title without it. If `createNewIfExist` is true, the portal adds  a version to the file with this title. If there is no such file, it creates one. If `createNewIfExist` is  false, the default, the portal creates another file with a unique title, such as `Notes (1).txt`. The portal  does not update a file that is locked, open for editing, or encrypted. It creates another file with the same  title instead. Any signed-in user can call it, except a guest. A guest who has My documents gets 403. Other  guests get 404. The call changes data. A repeat with `createNewIfExist` true adds a version. A repeat with  false adds a numbered copy. To create the file in a room or another folder, use  `POST api/2.0/files/{folderId}/text`. The call returns 400 if `title` or `content` is missing, or if `title`  is blank or too long. It returns 402 if the content is too large for an upload or for a storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create a text file in My documents
         * @param {CreateTextOrHtmlFileRequest} [createTextOrHtmlFileRequest] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTextFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-text-file-in-my-documents/
         */
        async createTextFileInMyDocuments(createTextOrHtmlFileRequest?: CreateTextOrHtmlFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createTextFileInMyDocuments(createTextOrHtmlFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createTextFileInMyDocuments']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts building preview thumbnails for the files in `fileIds`. The call reads only `fileIds` from the body. It  returns these ids unchanged, and an empty list without them. This answer does not confirm that the portal  queued anything. The portal writes a failure to queue the work to its log and does not report it. The portal  does not build thumbnails for files of a third-party storage. The call does not check access to the files. Any  signed-in user can call it. Anyone with an external share link can call it without signing in. Other callers  get 401. The call queues work. You can repeat it. The response has no thumbnails. To get one, poll  `GET api/2.0/files/file/{fileId}` until `thumbnailStatus` shows that the thumbnail is created. Then read  `thumbnailUrl`.
         * @summary Queue file thumbnails
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createThumbnails operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-thumbnails/
         */
        async createThumbnails(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ObjectArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createThumbnails(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.createThumbnails']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Queues the deletion of a file. It returns the file operations of the caller, including this one. By default,  the call moves the file to the trash, where you can restore it. With `immediately=true`, the call deletes the  file for good. It always deletes for good a file in the trash, an encrypted file, or a third-party file.  Requires the right to delete the file. Other callers get 403, including an editor. A room manager has this  right, and a content creator has it for their own files. The call queues work. Do not repeat it. A repeat  after the move to the trash deletes the file for good. The file may still be there when the response arrives.  Repeat `GET api/2.0/files/fileops` until the operation has `finished` set to true. Then read its `error` to  learn if the deletion failed. With `deleteAfter=true`,  `GET api/2.0/files/fileops` stops listing the operation when it ends. So you cannot read its result. With  `returnSingleOperation=true`, the call returns only this deletion. If the file is locked by another user or  open for editing, the call returns 403. If no file has this id, the call returns 404. To delete several items,  use `PUT api/2.0/files/fileops/delete`.  Raises the `file.trashed` webhook once the queued operation moves the file to the trash. Raises the `file.deleted` webhook instead when the file is deleted for good, not moved to the trash.
         * @summary Delete a file
         * @param {number | string} fileId The file to delete.
         * @param {DeleteFileRequest} deleteFileRequest When and how the file is deleted.
         * @param {boolean} [returnSingleOperation] Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file/
         */
        async deleteFile(fileId: number | string, deleteFileRequest: DeleteFileRequest, returnSingleOperation?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteFile(fileId, deleteFileRequest, returnSingleOperation, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.deleteFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes files from the Recent section of the calling account, which `GET api/2.0/files/recent` returns. The  files themselves and the sections of other users stay unchanged. Any signed-in user can call it. The call does  not check access, so you can delete a file that you can no longer read. Folder ids change nothing. If a  third-party storage no longer has the file, its entry stays. The call changes data. You can repeat it with the  same body. It returns an empty body and does not report what it deleted. The portal adds an entry again when  the caller opens the file or calls `POST api/2.0/files/file/{fileId}/recent`. The call reads only `fileIds`  and `folderIds` from the body. To hide the whole section, use `PUT api/2.0/files/displayrecent`. A numeric id  that is not a 32-bit integer returns 400. If a string id points to a storage account that is not connected,  the call also returns 400. If it names an unknown storage type, the call returns 404.
         * @summary Delete recent files
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-recent/
         */
        async deleteRecent(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteRecent(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.deleteRecent']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes files from the personal template list of the calling account. The files themselves stay unchanged.  Any signed-in user can call it, except a guest. A guest gets 403. The call skips files without read access.  The call changes data. You can repeat it with the same body. It returns `true` even when it deletes nothing.  The body is a bare JSON array of file ids. The call returns 400 if the body is not such an array. To add files  to the list, use `POST api/2.0/files/templates`. That call takes an object with `fileIds`, not a bare array.
         * @summary Delete template files
         * @param {Array<number>} [deleteTemplateFilesRequestDto] The files to take off the template list, by id; this array is the whole request body. Only a file stored in  the portal itself can be a template, which is why an id here is always numeric.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-templates/
         */
        async deleteTemplates(deleteTemplateFilesRequestDto?: Array<number>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteTemplates(deleteTemplateFilesRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.deleteTemplates']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Queues a spreadsheet with all answers to a PDF form in a form-filling room. It returns the  task, the original form, and whether the report file is new. Pass the id of the original form, or of an XLSX  or CSV result file in the Complete folder. For a result file, the portal finds the form behind it. Before this  call, start filling the form with `PUT api/2.0/files/file/{fileId}/startfilling`. The form must still be in  the room that started it. Requires a DocSpace admin, or the room role room manager or content creator. Other  callers get 403. It also returns 403 if form filling has not started or the room is not a form-filling room.  The call changes data and queues work. A repeated call during a run returns that run. After the run, a repeated  call rebuilds the spreadsheet in the same file. If that file was deleted or moved, the call creates a new one.  Then `isNewFile` is true. The spreadsheet is not ready when the response arrives. To track it, poll  `GET api/2.0/files/file/{fileId}/xlsx` with the id of the original form. When the task completes, take the file  from the task. If the file or the form behind a result file does not exist, the call returns 404.
         * @summary Generate a form answers report
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for generateXlsx operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-xlsx/
         */
        async generateXlsx(fileId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<XlsxReportResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.generateXlsx(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.generateXlsx']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the roles of a PDF form with the state of each. The roles of earlier turns are complete, and the roles  of later turns are waiting. The role of the current turn is yours to fill, or in progress if its user opened  the form. After a stop, the role where the filling stopped shows as stopped. A form whose filling never  started returns an empty list. Requires read access to the form. Other callers get 403. The call is read-only.  The file must be a PDF form or a filled copy of one, and another file returns 403. If no file has this id, the  call returns 404. To assign the roles, use `POST api/2.0/files/file/{fileId}/formrolemapping`.
         * @summary Get form roles
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllFormRoles operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-form-roles/
         */
        async getAllFormRoles(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FormRoleArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllFormRoles(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getAllFormRoles']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns what an editor needs to show the changes of one file version. It holds the address, key, and format of  the version, and the same for the version before it. It also holds the address of the changes and a token that  signs the answer for the document service. A `version` of 0 means the current version. Requires the right to  read the file history, which editing access gives. Other callers get 403, including read-only and commenting  access. An anonymous caller and a file in a third-party storage also get 403. The call is read-only. The  fields `changesUrl` and `previous` are set only if the portal stored the changes of the version. An editing  session stores them, and an uploaded version has none. If there is no earlier version, `previous` points to a  blank template. The addresses carry their own time-limited keys. If the file or the version does not exist,  the call returns 404. To list the versions, use `GET api/2.0/files/file/{fileId}/edit/history`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get changes URL
         * @param {number | string} fileId The file whose changes are read.
         * @param {number} [version] The version to show the changes of, as reported by `GET api/2.0/files/file/{fileId}/edit/history`; 0 means the  current version.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEditDiffUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-edit-diff-url/
         */
        async getEditDiffUrl(fileId: number | string, version?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EditHistoryDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getEditDiffUrl(fileId, version, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getEditDiffUrl']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the editing revisions of a file, oldest first. The list has only the versions that a person saved,  without the autosaves of editing sessions. That is how it differs from  `GET api/2.0/files/file/{fileId}/history`. Requires the right to read the file history, which editing access  gives. Other callers get 403, including read-only and commenting access. An anonymous caller and a file in a  third-party storage also get 403. The call is read-only. If no file has this id, the call returns 404. To show  the changes of an entry, use `GET api/2.0/files/file/{fileId}/edit/diff`. To restore an entry, use  `POST api/2.0/files/file/{fileId}/restoreversion`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get version history
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEditHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-edit-history/
         */
        async getEditHistory(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EditHistoryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getEditHistory(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getEditHistory']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the keys that the caller needs to decrypt a file of an end-to-end encrypted private room. The field  `userKeys` holds the key pairs of the caller, and `fileKeys` the file keys issued to the caller. The call never  returns the keys of other users. Requires read access to the file. Other callers get 403. If the file does not  exist, the call also returns 403. The call is read-only. Without a key pair, `userKeys` is null. An empty  `fileKeys` means that no key was issued to the caller, whether or not the file is encrypted. A file in a  third-party storage also returns an empty `fileKeys`. If `fileId` is neither a number nor the id of a  third-party file, the call returns 404. To issue keys, use `PUT api/2.0/files/{fileId}/access`. To manage your  own key pairs, use `api/2.0/privacyroom/keys`.
         * @summary Get file encryption information
         * @param {number | string} fileId The file whose encryption keys are read. Only a file in an end-to-end encrypted              private room has any.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEncryptionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-encryption-info/
         */
        async getEncryptionInfo(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileEncryptionInfoWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getEncryptionInfo(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getEncryptionInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the activity log of one file from the portal audit trail. The log shows who renamed, moved, shared,  converted, locked, or edited the file, and when. Requires read access to the file. Other callers get 403. A  file inside an AI project has no log, so the call returns 403 for it to everyone. The call is read-only.  Entries come newest first. The call merges the events of one action into one entry, and its  `related` list holds the others. The response headers carry the total number of entries, not the body. If no  file has this id, the call returns 404. The call returns 400 if `fromDate` or `toDate` has no `Z` or UTC  offset. To read the log of a folder or a room, use `GET api/2.0/files/folder/{folderId}/log`.
         * @summary Get file history
         * @param {number} fileId The file whose activity log is read; only files stored in the portal itself have one.
         * @param {string} [fromDate] The earliest moment an entry may have, read in the time zone of the portal; left out, the log starts at the  oldest entry the portal still keeps.
         * @param {string} [toDate] The latest moment an entry may have, read in the time zone of the portal; left out, the log ends at the newest  entry.
         * @param {number} [count] How many entries one page holds. The number of entries that match the query is reported in the response  headers, not in the body.
         * @param {number} [startIndex] How many entries to skip before the page begins, counted from the newest one, so pages are taken by adding the  page size to it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-history/
         */
        async getFileHistory(fileId: number, fromDate?: string, toDate?: string, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<HistoryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFileHistory(fileId, fromDate, toDate, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFileHistory']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a file with its state for the caller. The state includes the actions that the caller may perform and the  sharing rights that give access. A `version` of -1 means the current version. Requires read access to the file.  Other callers get 403. An anonymous caller without an external link gets 401. The call is read-only. Some files  lie in another person\'s section, in a folder that the caller cannot read. For them, the answer names the Shared  with me section as the folder. If the file or the version does not exist, the call returns 404. For a caller who  may only fill forms, a form whose filling has not started also returns 404. To read every version, use `GET  api/2.0/files/file/{fileId}/history`. While the end-to-end encrypted rooms app is off, a private room and its  items also return 404.
         * @summary Get file information
         * @param {number | string} fileId The file to read.
         * @param {number} [version] The version to read, as reported by `GET api/2.0/files/file/{fileId}/history`; -1, the default, reads the  current version.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-info/
         */
        async getFileInfo(fileId: number | string, version?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFileInfo(fileId, version, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFileInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the external links of a file. Requires read access to the file. Other callers get 403. A caller who  cannot share the file gets no links, except in a public room, where reading links is enough. In a private room,  the room owner and room managers see the links of its files. The call is read-only. The response headers carry  the total number of links, not the body. A file without links returns an empty list. The list includes the  primary link after `GET api/2.0/files/file/{id}/link` creates it. For a PDF form in a form-filling room, the  call adds the link of the room at the end. If no file has this id, the call returns 404. If `count` is outside  its allowed range, the call returns 400. To change or revoke a link, use `PUT api/2.0/files/file/{id}/links`  with its id.
         * @summary Get file external links
         * @param {number | string} id The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-links/
         */
        async getFileLinks(id: number | string, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFileLinks(id, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFileLinks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the primary external link of a file, and creates it on the first call if the file has none. The new link  has read rights, no password, and no expiration date. For a PDF form in a form-filling room, the call returns  the link of the room. Requires the right to share the file, which its author and a room manager have. Other  callers get 403. In a private room, only the room owner and room managers get the link. There the call never  creates one. If the file has no link, it returns 403. An anonymous caller gets 401. The call changes data only  on the first call, and later calls return the same link. If the primary link was revoked, the call returns 404  and does not create it again. The address is in `sharedTo.shareLink`. If `count` is outside its allowed range,  the call returns 400. To list all links of the file, use `GET api/2.0/files/file/{id}/links`.
         * @summary Get the file primary external link
         * @param {number | string} id The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFilePrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-primary-external-link/
         */
        async getFilePrimaryExternalLink(id: number | string, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFilePrimaryExternalLink(id, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFilePrimaryExternalLink']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns every stored version of a file, newest first, each in the shape of a file. Unlike the list of  `GET api/2.0/files/file/{fileId}/edit/history`, this list includes the autosaves of editing sessions. Requires  the right to read the file history. Other callers get 403, including a DocSpace admin with only read access  and an anonymous caller. In a room, a room manager and a content creator have this right. In a personal  section, editing access is enough. The call is read-only. If no file has this id, the call also returns 403.  If `fileId` is neither a number nor the id of a third-party file, the call returns 404. To restore a version,  use `POST api/2.0/files/file/{fileId}/restoreversion`. To close or reopen a revision group, use  `PUT api/2.0/files/file/{fileId}/history`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get file versions
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileVersionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-version-info/
         */
        async getFileVersionInfo(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileArrayWrapper | ThirdPartyFileArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFileVersionInfo(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFileVersionInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the result of a completed form-filling session. It holds the filled copy, the original form, and the  submission number in the room. It also holds the room and the account that started the filling. Anyone can  call it without signing in. The session id in `fillingSessionId` is the only secret. The call is read-only.  The portal keeps the result only for a limited time after the filling ends. So request it soon after the  document service reports the session id. The call returns 404 for a session that never completed, has expired,  or has a wrong format. If `fillingSessionId` is missing, the call returns 400. To read the filled copy, use  `GET api/2.0/files/file/{fileId}`.
         * @summary Get form-filling result
         * @param {string} [fillingSessionId] The identifier of the finished filling session, the value the document service reports when the filling ends.  The portal remembers it only for a while afterwards, so an older session is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFillResult operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-fill-result/
         */
        async getFillResult(fillingSessionId?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FillingFormResultWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFillResult(fillingSessionId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFillResult']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns all submissions of a PDF form. The field `metadata` describes the form fields in layout order, and  `submissions` has one record per completed copy. The call returns only the submissions of the version that is  being filled now. The spreadsheet report of `POST api/2.0/files/file/{fileId}/xlsx` covers every version, one  sheet per group of versions with the same fields. Requires read access to the form. Other callers get 403.  The call is read-only. The call also returns 403 if the file does not exist or is not a PDF form. It returns  403 if the filling never started, the file is a filled copy, or the form left its room. To read the roles and  whose turn it is, use `GET api/2.0/files/file/{fileId}/formroles`.
         * @summary Get form submission results
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFormSubmissions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-form-submissions/
         */
        async getFormSubmissions(fileId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FormSubmissionsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFormSubmissions(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getFormSubmissions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a direct download URL of the current file content and a signature token for the document service. The  portal rewrites the URL to the host that the document service can reach. So a browser may not reach this URL.  The response also has the file extension, with the leading dot. Requires read access to the file. Other  callers get 403. The call is read-only. Each call creates a new URL and token. Request them again after a  token expires. If the file does not exist, the call returns 404. To get a link for a person, use  `GET api/2.0/files/file/{fileId}/presigneduri`.
         * @summary Get a signed download address
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPresignedFileUri operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-presigned-file-uri/
         */
        async getPresignedFileUri(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileLinkWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPresignedFileUri(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getPresignedFileUri']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a download address for the current version of a file as a plain string. The address carries a  time-limited key, so an app that cannot sign in can download the file. Requires read access to the file. Other  callers get 403. The call is read-only, but each call creates a new key. The address stops working when its  key expires. It keeps the version that was current when the call built it. To download the content, follow the  address. If no file has this id, the call returns 404. For a caller who may only fill forms, a form whose  filling has not started returns 400. For an address that the document service signs, use  `GET api/2.0/files/file/{fileId}/presigned`.
         * @summary Get file download link
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPresignedUri operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-presigned-uri/
         */
        async getPresignedUri(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPresignedUri(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getPresignedUri']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the users the file is shared with, to pick who can still edit a protected document. The list comes  from the whole access list of the file, including access from the room. Groups expand into their members. The  list excludes explicit denials, the caller, and deleted accounts. It is sorted by display name. For a file in  the legacy project storage, the list is empty. Any signed-in user can call it, except a guest. A guest  gets 403. An anonymous caller gets an empty response. The call is read-only. If the file does not exist, the  call also returns 403. To get the readers to mention in the editor, use  `GET api/2.0/files/file/{fileId}/sharedusers`.
         * @summary Get users for document protection
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProtectedFileUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-protected-file-users/
         */
        async getProtectedFileUsers(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MentionArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getProtectedFileUsers(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getProtectedFileUsers']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Resolves a reference from a formula in one spreadsheet to another document. It returns the data that the  document service needs to read that document. The data has the title, download URL, file type, document key,  editor link, and signature token. First, the call looks up `fileKey` as a file id in the portal that  `instanceId` names. Then, it looks for `path` among the files in the folder of `sourceFileId`. Then, it reads  the file id from `link`, including short links. The first match wins. The call does not resolve a link outside  this portal and returns it as the URL. Requires read access to the referenced file. Other callers get 403. For a  `path` lookup, the call also checks read access to the source file and its folder. It also returns 403  for an encrypted file or a file in a private room. The call is read-only. If nothing resolves, the call  returns 200 with `error` set and the other fields empty. So read `error` before you use other fields. The call  returns 400 if the body has no `fileKey` or `instanceId`.
         * @summary Resolve a spreadsheet reference
         * @param {GetReferenceDataDto} [getReferenceDataDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getReferenceData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-reference-data/
         */
        async getReferenceData(getReferenceDataDto?: GetReferenceDataDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileReferenceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getReferenceData(getReferenceDataDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getReferenceData']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the catalog page of the template gallery answers the server with a success status. Call it when  the gallery opens. If it returns `false`, show the gallery as  unavailable and do not offer its templates. The check does not ask for the template files. They can be on  another host. Any signed-in user can call it. Other callers get 401. The  call is read-only. The server keeps a `true` for 10 minutes for all portals of the installation. A failed check  keeps a known `true` for a day after the gallery last answered, however many checks fail. Without a shared  cache, each server process keeps its own answers, and a restart forgets them. With nothing known, a failed check  returns `false`. The server process that checked keeps that `false` for up to 1 minute. After 200 ms of waiting  for a refresh, the call can return an expired answer of the last day. A process may then return its own `false`  while another process got `true` more than 10 minutes ago. The request to the gallery times out after 4 seconds.  Without a configured gallery, the call returns `false` without asking. The same holds without a trusted address  for the gallery\'s files. The answer is not a promise that a template can be created. The server counts  download requests per host of the template files over 30 seconds. A request fails if it times out  or fails before a valid answer. The server stops asking that host for 30 seconds after a failed request. This happens when  at least half of 5 or more requests failed. Meanwhile, `POST api/2.0/files/{folderId}/file` with a `formUrl`  fails, while this call can still return `true`.
         * @summary Check the template gallery
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTemplateGalleryAvailable operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-template-gallery-available/
         */
        async getTemplateGalleryAvailable(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTemplateGalleryAvailable(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getTemplateGalleryAvailable']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the form answers spreadsheet that `POST api/2.0/files/file/{fileId}/xlsx` queued. Pass  the id of the original form, not of the spreadsheet. The portal keeps one run per portal, caller, and form. So  the call returns only the own run of the caller. The response has the completion flag, the progress, and the  error text of a failed run. Once the file exists, it also has its id, name, and URL. If no run exists for this  caller and form, the response is empty. This is normal before the first run. Any signed-in user can call it.  The portal checks access when it queues the run, not here. The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true.
         * @summary Get form report generation status
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getXlsx operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-xlsx/
         */
        async getXlsx(fileId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getXlsx(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.getXlsx']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns `true` if a file is a PDF form made in the editors, and `false` otherwise. Requires read access to the  file. Other callers get 403. The call is read-only. The call reads the start of the file and looks for the  mark that the editors write into their forms. So an ordinary PDF and a PDF form from other software return  `false`. A file without the PDF extension returns `false` without a read. Form filling can start only for a  file that returns `true`. To read the state of the filling, use `GET api/2.0/files/file/{fileId}/formroles`.  If no file has this id, the call returns 404.
         * @summary Check the PDF file
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for isFormPDF operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/is-form-pdf/
         */
        async isFormPDF(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.isFormPDF(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.isFormPDF']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Locks a file so that only its owner and room managers can change it, or removes the lock. It returns the file  with its lock state. With `lockFile=true`, the call removes all other users from the editing session of the  file. The lock then blocks editing, renaming, and deleting for everyone except its owner and room managers. With  `lockFile=false`, the call adds a note about the unlock to the comment of the current version. A file in a  third-party storage gets no note. Requires the right to lock the file, which a room manager and a content  creator have. Other callers get 403. A file in the trash also returns 403. Only a room manager can remove a lock  that another user set. The call changes data. You can repeat it with the same body. A repeated call changes  nothing and returns the file again. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook on every call, even one that changes nothing, and twice for an unlock in portal storage.
         * @summary Lock a file
         * @param {number | string} fileId The file to lock or unlock.
         * @param {LockFileRequest} lockFileRequest The lock state to reach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for lockFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/lock-file/
         */
        async lockFile(fileId: number | string, lockFileRequest: LockFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.lockFile(fileId, lockFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.lockFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the filling state of a PDF form as `action` sets. In a form-filling room, `Start` (2) opens the form  for filling to members who may only fill forms. If the form version differs from the one that `Edit`  remembered, `Start` also deletes the drafts of the previous round. The action `Stop` (0) stops the filling.  In a virtual data room, it records who stopped it and at which role. It also notifies the users of the other  roles. In a form-filling room, `Stop` closes the form for filling. The action `Resume` (1) continues a stopped  filling and clears that record. The action `Edit` (3) returns the form to editing, closes it for filling, and  remembers the version.  The call reads the form id only from `formId` in the body. Send the same value in the route. The form must be  a PDF in a room. The action `Start` requires the right to start the filling, which a room manager and a  content creator have. Other callers get 403. Only a room manager can stop a filling that another user started.  A content creator gets 403 there. In a form-filling room, `Edit` requires editing access to the form. The call  changes data. You can repeat `Resume` and `Edit` with the same body. A repeated `Stop` returns 403 in a  virtual data room and changes nothing in a form-filling room. Do not repeat `Start` in a form-filling room. A  repeat can delete the drafts that users started after the first call. In a virtual data room the action waits  for the active fill. If the lock wait expires (30 seconds by default), the call returns 503 and can be retried. If the body has no `formId`, the call  returns 400. If `action` is not a known value, the call returns 403. To read the resulting state, use  `GET api/2.0/files/file/{fileId}/formroles`.  Raises the `form.stopped` webhook for every `Stop`, even a repeated one, and for `Edit` that ends a started filling.
         * @summary Perform form filling action
         * @param {string} fileId The form the action applies to. Send the same value as the `formId` of the request body, which is the one the handler reads.
         * @param {ManageFormFillingDto} [manageFormFillingDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for manageFormFilling operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/manage-form-filling/
         */
        async manageFormFilling(fileId: string, manageFormFillingDto?: ManageFormFillingDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.manageFormFilling(fileId, manageFormFillingDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.manageFormFilling']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the editor configuration of the file. It holds the document data, the editor mode, the caller\'s  permissions, the callback URL, and the signature token. To open a past version, pass `version`. Without access  to the file history, the call then returns 403. For a PDF form, the room type sets the mode and can overrule  the request. A form from the templates folder opens read-only. Outside the mobile layout, it also opens  embedded. In a form-filling room, `edit` true stops the filling of the form for a caller who can edit it. If a  storage quota is exceeded, the configuration is read-only and names the exceeded scope. In a private room, the  configuration includes the encryption keys of the caller. Requires read access to the file through an  account or an external link. Other callers get 403. The call works without payment. The call is read-only,  except when it stops form filling. The call also returns 403 if the file is in Trash. If the file or version does  not exist, it returns 404. If the editors cannot open the format, it returns 415.  Raises the `form.stopped` webhook when `edit` true stops the filling of a form in a form-filling room.
         * @summary Get the editor configuration
         * @param {number | string} fileId The file the editor configuration is built for. Take the id from a folder listing such as  `GET api/2.0/files/{folderId}`.
         * @param {number} [version] Which entry of the file history to open, numbered the way the file versions are. Left out, the current  revision is opened; naming a version requires access to the history of the file.
         * @param {boolean} [view] Asks for a read-only configuration. Left off, the configuration is built for editing as far as the caller\'s  rights and the room the file lies in allow.
         * @param {EditorType} [editorType] Which editor layout the configuration is built for: the full desktop interface, the reduced mobile one, or the  embedded viewer meant to be framed inside another page.
         * @param {boolean} [edit] Asks for editing rather than viewing; the room the file lies in may still turn the request into viewing or  into filling.
         * @param {boolean} [fill] Asks for a PDF form to open for filling out rather than for editing. It has no effect on a file that is not a  form.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for openEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/open-edit-file/
         */
        async openEditFile(fileId: number | string, version?: number, view?: boolean, editorType?: EditorType, edit?: boolean, fill?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ConfigurationWrapper | ThirdPartyConfigurationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.openEditFile(fileId, version, view, editorType, edit, fill, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.openEditFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Restores an earlier version of a file and returns the editing revisions after the restore. The call stores the  content of the version again as a new version, with a comment that names it. The versions in between stay.  With `url`, the call takes the content from that address instead. The document service uses it to return a  document with some changes rolled back. Requires the right to change the version history. Other callers  get 403, including an anonymous caller. With `url`, the call also requires editing access. The call changes  data. Do not repeat it. Each call adds another version. The call deletes the links to drafts of the file. It  marks the file as new for the other users who can read it. If `version` is missing or is the current version,  the call returns 400. Without `url`, a `version` above the current one copies the current version. If the file  or the version does not exist, the call returns 404. If the content exceeds  the storage quota, the call returns 402. A file that another user locked also returns 403. Without `url`, the  call does not work for an encrypted file or a file that someone is editing. It also does not work for a file in  the trash or on a third-party storage.  Raises the `file.updated` webhook.
         * @summary Restore a file version
         * @param {number | string} fileId The file whose version is restored.
         * @param {number} [version] The version to restore, as reported by `GET api/2.0/files/file/{fileId}/edit/history`. It has to name an  existing version that is not the current one.
         * @param {string} [url] The address the content of the new version is fetched from instead of the stored version, which is how the  document service hands back a document with a set of changes rolled back; left out, the stored version is  used.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for restoreFileVersion operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/restore-file-version/
         */
        async restoreFileVersion(fileId: number | string, version?: number, url?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EditHistoryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.restoreFileVersion(fileId, version, url, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.restoreFileVersion']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the content of a file with an edited copy and returns the file. Send the content as the `File` part  of a `multipart/form-data` body. Without that part, the call saves the raw request body. An empty body then  empties the file. The call does not download content from `downloadUri`. It reads only the extension from it,  when `fileExtension` is empty. If `fileExtension` differs from the stored format, the portal converts the  content. If a third-party storage cannot convert it, the portal saves a renamed copy. Requires editing access  to the file. Other callers get 403. The call changes data. Do not repeat it. Each call adds a version. If the  last save of the file was an autosave, the call replaces that version instead. With `forcesave` true, the call  saves an autosave and keeps the editing session open. Without it, the call closes a session opened with  `editingAlone` true. The call returns 403 if the file is locked by another user, is in Trash, or is encrypted.  It also returns 403 for a file in a private room. Without `forcesave`, it also returns 403 while the file is  open for co-editing. If the file does not exist, the call returns 404. If a string `fileId` points to a storage  account that is not connected, the call returns 400. If the content exceeds the storage quota, it returns 402.  For large content, use `POST api/2.0/files/file/{fileId}/edit_session`.  If the file is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.updated` webhook for the saved file, also for a renamed copy in third-party storage, never `file.created`.
         * @summary Save edited file content
         * @param {number | string} fileId The file whose content is replaced. The submitted content is written onto this file, so it has to be the file  the editing session was opened on rather than a copy of it.
         * @param {string} [downloadUri] An address the document service saved the document at. This operation does not fetch the content from it - the  content always comes from the request body - and reads it only for the extension, when no file extension is  given.
         * @param {string} [fileExtension] The format the submitted content is in, with the leading dot, as in `.docx`. When it differs from the format  the file is stored in, the portal converts the content before saving it. Left empty, the extension is read off  the download address, and failing that the stored format is assumed.
         * @param {File} [file] The edited content, sent as the `File` part of a `multipart/form-data` body. When the part is missing the raw  request body is saved as the content instead, so an empty body empties the file.
         * @param {boolean} [forcesave] Records the write as an editor autosave: the file keeps its running editing session and the previous autosave  revision is overwritten. Left off, the write closes the solo editing session, is refused while somebody else  has the file open, and adds a version to the history.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveEditingFileFromForm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-editing-file-from-form/
         */
        async saveEditingFileFromForm(fileId: number | string, downloadUri?: string, fileExtension?: string, file?: File, forcesave?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveEditingFileFromForm(fileId, downloadUri, fileExtension, file, forcesave, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.saveEditingFileFromForm']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Converts a file to PDF and saves the PDF as a new file in the folder from the body. It returns the created  file, and the source stays as it is. The call adds `.pdf` to `title`. An empty `title` uses the name of the  source. The document service converts the file within the request, so the call takes as long as the  conversion. Requires read access to the source file and the right to create files in the destination folder.  Other callers get 403. The call changes data. Do not repeat it. Each call adds another PDF with the same  title. In a third-party storage, each PDF gets a unique title instead. The call marks the result as new in the  room. It saves the result as a PDF form if the portal recognizes the source as a form. If the body has no  `folderId` or `title`, the call returns 400. A source with a password, a too large source, or a format without  PDF conversion also returns 400. If the file or the folder does not exist, the call returns 404. If the PDF  exceeds the storage quota, the call returns 402. To convert the file itself, use `PUT  api/2.0/files/file/{fileId}/checkconversion`. If the destination folder is in a full connected storage other  than SharePoint, the call returns 400. The user has to free up space there first. If the document service does  not answer or fails, the call returns 502 and creates no PDF.  Raises the `file.created` webhook.
         * @summary Save a file as PDF
         * @param {number | string} id The file to convert; it is left untouched.
         * @param {SaveAsPdfRequest | ThirdPartySaveAsPdfRequest} saveAsPdfRequest The destination folder and the name of the PDF.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveFileAsPdf operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-file-as-pdf/
         */
        async saveFileAsPdf(id: number | string, saveAsPdfRequest: SaveAsPdfRequest | ThirdPartySaveAsPdfRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveFileAsPdf(id, saveAsPdfRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.saveFileAsPdf']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Assigns the roles of a PDF form to users and starts the filling. The call marks the form as being filled and  records the caller as the user who started it. It notifies the users in the roles, except the caller. Members  who may only fill forms can then see the form. Each role has a name, an account, and a sequence number that  sets the turn. Roles with the same number are filled in parallel, and different numbers make a queue. The call  replaces the whole set of roles. In a virtual data room, an empty role list resets a stopped filling and  deletes the assignment. Elsewhere, or before a stop, an empty list returns 403. The call  reads the form id only from `formId` in the body. Send the same value in the route. The form must be a PDF in  a room. Requires the right to start or reset the filling, which a room manager and a content creator have.  Other callers get 403. The call changes data. Do not repeat it. In a virtual data room, a repeated call  returns 403. In a form-filling room, each call notifies the users in the roles again. If `roles` is missing,  the call returns 400. If the form does not exist, the call returns 403. To read the stored roles, use  `GET api/2.0/files/file/{fileId}/formroles`.
         * @summary Save form role mapping
         * @param {string} fileId The form the role mapping belongs to. Send the same value as the `formId` of the request body, which is the one the handler reads.
         * @param {SaveFormRoleMappingDto} [saveFormRoleMappingDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveFormRoleMapping operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-form-role-mapping/
         */
        async saveFormRoleMapping(fileId: string, saveFormRoleMappingDto?: SaveFormRoleMappingDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveFormRoleMapping(fileId, saveFormRoleMappingDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.saveFormRoleMapping']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns the Custom Filter mode of a spreadsheet on or off and returns the file. In this mode, the sorting and  filters of one user are visible only to that user. With the mode off, all users share the filters again.  Turning it on removes other users from the editing session. Requires the right to use the mode, which a room  manager has. Other callers get 403, including read-only access. Only the user who turned the mode on, a room  manager, or a DocSpace admin can turn it off. Other users get 403. The call  changes data, and you can repeat it with the same body. If the format does not support the mode, the call  returns 400. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.
         * @summary Set the Custom Filter editing mode
         * @param {number | string} fileId The spreadsheet whose Custom Filter mode is switched.
         * @param {CustomFilterRequest} customFilterRequest The Custom Filter state to reach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setCustomFilterTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-custom-filter-tag/
         */
        async setCustomFilterTag(fileId: number | string, customFilterRequest: CustomFilterRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setCustomFilterTag(fileId, customFilterRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.setCustomFilterTag']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stores the file keys that let the named users open a file of an end-to-end encrypted private room. Each entry  names the account, the public key, and the key encrypted with it. So the portal never gets the plain key. Before  the call, encrypt the key for each recipient with the public key from `GET  api/2.0/files/file/{fileId}/publickeys`. The call replaces the keys of the named accounts and keeps all other  keys. Requires read access to the file and the right to create content in the room. Other callers get 403. The  call changes data. You can repeat it with the same body. A missing file or one outside a private room also  returns 403. If `fileId` is neither a number nor the id of a third-party file, the call returns 404. A recipient  may also be a working external link that covers the file. Take its id and public key from the `isLink` entries  of `GET api/2.0/privacyroom/{roomId}/access`. The call skips other recipients without read access to the file,  and links of other items or revoked links. It returns them in `skippedUserIds`. To read the keys, use `GET  api/2.0/files/{fileId}/access`.
         * @summary Set file encryption information
         * @param {number | string} fileId The file the keys are issued for; it has to lie in a private room.
         * @param {Array<AccessRequestKeyDto>} [accessRequestKeyDto] One key per account that is to open the file. The keys of the accounts named here are replaced and the keys of  everybody else are left as they are, so sending no entry for a person does not revoke that person\'s key.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setEncryptionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-encryption-info/
         */
        async setEncryptionInfo(fileId: number | string, accessRequestKeyDto?: Array<AccessRequestKeyDto>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileKeysWrittenWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setEncryptionInfo(fileId, accessRequestKeyDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.setEncryptionInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates an external link of a file, or changes or revokes one, and returns the link. The value of `linkId`  decides the action. An unused id, including the empty one, creates a link. The id of an existing link changes  that link. The call applies every field each time, so a field that you leave out goes back to its default. An  `access` of `None` revokes the link, and the call returns an empty body. A later read does not create a revoked  primary link again. With `primary=true`, the link becomes the primary link of the file. For a PDF form in a  form-filling room, `FillForms` and `None` change the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data. Do not repeat a call with an empty  `linkId`. Each such call creates another link. With any other `linkId`, you can repeat it with the same body.  The call returns 403 if links to this file cannot have this access level, or the link limit is reached. It also  returns 403 if the portal settings for external links forbid the change. It returns 400 if the password does not  meet the password policy or `expirationDate` is over 10 years ahead. A past `expirationDate` leaves the date of  the link as it is. If no file has this id, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. A  change of a link may leave them out. It may send only `linkSecretWraps`, to add a manager\'s wrap of the link\'s  secret. A new password sends a new `linkPrivateKeyEnc` and `linkProofHash` with the same `linkPublicKey`. Such a  link reads only and takes `passwordRequired` instead of `password`. A new link without `passwordRequired` asks  for a password. A changed link keeps its value, and only new key fields may change it. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers set and revoke  links. Other callers get 403. A new such link without key fields also returns 403. One with other access or with  `denyDownload` also returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such  links are closed while the portal setting for them or the encrypted rooms app is off. An archived room and a  Virtual Data Room that restricts downloading also close them. Then setting a link returns 403. Revoking returns  403 too in an archived room and while the app is off. It returns 400 if `linkPublicKey` or `linkProofHash` is  not base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also  returns 400. A wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400. A  new `linkId` that belongs to a user, a group, or another link also returns 400. A changed link with another  `linkPublicKey` also returns 400. A changed `passwordRequired` without new key fields also returns 400. A change  that meets a revocation of the link under way returns 404. A change sent after the revocation sets a new link  under that id.
         * @summary Set a file external link
         * @param {number | string} id The file the link points at.
         * @param {FileLinkRequest} fileLinkRequest The settings of the link. They are applied in full, so a field left out is reset rather than kept.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-external-link/
         */
        async setFileExternalLink(id: number | string, fileLinkRequest: FileLinkRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFileExternalLink(id, fileLinkRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.setFileExternalLink']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Moves a file to a position in its folder and returns the file with its new `order`. Positions start at 1. The  call shifts the file at that position and all files after it, so the folder has no gaps. A position past the  end puts the file last. In a dotted path such as `1.2.3`, the call reads only the last part. The order matters  only in rooms with indexed contents. Elsewhere, the call stores it, but nothing uses it. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. If  no file has this id, the call returns 404. If `order` is below 1 or is not a number, the call returns 400. To  move several items, use `PUT api/2.0/files/order`.  Raises the `file.updated` webhook when the order changes.
         * @summary Set file order
         * @param {number | string} fileId The file to move.
         * @param {OrderRequestDto} [orderRequestDto] The position the file is to take.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileOrder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-order/
         */
        async setFileOrder(fileId: number | string, orderRequestDto?: OrderRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFileOrder(fileId, orderRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.setFileOrder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Moves several files and folders to new positions and returns the moved entries with their positions. Each item  of `items` names an entry, its type, and its position from 1. In a dotted path such as `1.2.3`, the call reads  only the last part. The call applies the items one by one in the sent order, and each item shifts its  neighbors. So the result depends on the order of `items`. Requires the right to manage the room of every  entry, which a room manager has. Other callers get 403. An entry outside a room also returns 403. The call  changes data, and you can repeat it with the same body. The request is not one transaction. If an item fails,  the items before it stay moved. The order matters only in rooms with indexed contents. If an entry does not  exist or has the wrong `entryType`, the call returns 404. If an `order` is below 1 or is not a number, the  call returns 400. For one file, use `PUT api/2.0/files/{fileId}/order`.  Raises the `folder.updated` webhook for every folder in the list whose order changes. Raises the `file.updated` webhook for every file in the list whose order changes.
         * @summary Set order of files
         * @param {OrdersRequestDto} [ordersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFilesOrder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-files-order/
         */
        async setFilesOrder(ordersRequestDto?: OrdersRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileEntryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFilesOrder(ordersRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.setFilesOrder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Reports which fields of the original PDF form of a form-filling room the user renamed in the editor since it opened  `version`, told apart by the field ids the editor keeps. The editor sends it while editing, only when  `GET api/2.0/files/file/{fileId}/openedit` returns `trackFormFieldChanges` true. The caller  needs the right to edit the form; once its filling is started, a content creator keeps it only for a form they  created or started. A report replaces the previous one of the same `sessionId`, even after a forcesave, and one  whose `sequence` is not above the last of that session is dropped, so a repeated or late call is harmless; give  every editor tab its own `sessionId`. A field left out of `renames` kept its key. When the editor saves the  version, a renamed field keeps its earlier answers under its new name in the forms database and the spreadsheet  report. Ignored, still with 200: a `version` the form does not have yet, a compared one older than the last  earlier version with responses, a new session past 20 of one user on one version, a report past the renames the  form can keep. With Document Server Community Edition the call is refused with 403.
         * @summary Report renamed form fields
         * @param {number} fileId The PDF form open in the editor: the original form of a form-filling room.
         * @param {SetFormFieldChangesRequest} setFormFieldChangesRequest The changed keys.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFormFieldChanges operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-form-field-changes/
         */
        async setFormFieldChanges(fileId: number, setFormFieldChangesRequest: SetFormFieldChangesRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFormFieldChanges(fileId, setFormFieldChangesRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.setFormFieldChanges']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Opens an editing session on the file and returns its document key. An editor app passes this key to the document  service to join co-editing of this revision. While the session lasts, nobody can delete or move the file. With  `editingAlone` false, the portal asks the document service to track the document. The caller then needs the  right to edit, review, comment, fill forms, or edit filters. With `editingAlone` true, the caller claims the  file alone. If anybody already edits the file, the call returns 403. Requires editing access to the file. Other  callers get 403. With `editingAlone` true, an anonymous caller without editing access gets 401. The call changes  data, but not the document. While the session lasts, a repeated call with `editingAlone` true returns 403. That  call also deletes the portal\'s record of every editing session of the file. With `editingAlone` false, each call  returns the same key until the file gets a new version. A version from an autosave keeps the key. The call also  returns 403 if the file is locked or in Trash, or if the document service rejects tracking. If the file does not  exist, it returns 404. With `editingAlone` false, a format that the editors cannot open returns 415. To keep the  session alive, call `GET api/2.0/files/file/{fileId}/trackeditfile`. To end it, call that operation with  `isFinish` true.
         * @summary Open an editing session
         * @param {number | string} fileId The file to open the editing session on. The caller needs edit access to it.
         * @param {StartEditRequest} startEditRequest The session options. The body is required even when it only carries the default, so send an empty object to  open an ordinary co-editing session.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-edit-file/
         */
        async startEditFile(fileId: number | string, startEditRequest: StartEditRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startEditFile(fileId, startEditRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.startEditFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts filling of a PDF form in a form-filling room and returns the form. The portal saves the room, the  title, the starting account, and the original form id on the file. The portal then collects later submissions  for this form. For any other file, the call changes nothing and returns the file. A caller who cannot read the  file gets 403, whatever the file is. Requires a role in the room other than `FillForms`, or the right to edit  the room. Other callers get 403. The call changes data, and you can repeat it. A repeated call makes the caller  the starting account and takes the title from the current file name. The call also returns 403 for an encrypted  file. If the file does not exist, the call returns 404. To build a spreadsheet of the submitted answers, use  `POST api/2.0/files/file/{fileId}/xlsx`.
         * @summary Start filling a form
         * @param {number | string} fileId The PDF form to open for filling. It has to be the form as it lies in the form-filling room itself, not a copy  kept elsewhere and not a submitted result.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startFillingFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-filling-file/
         */
        async startFillingFile(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startFillingFile(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.startFillingFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Adds one file to the favorites of the calling account, or deletes it from them. If `favorite` is `true`, the  call adds the mark. If it is `false` or missing, the call deletes the mark. Other users do not see the mark,  and the file stays where it is. Any signed-in user can call it. Although this is a GET, the call changes data.  You can repeat it with the same value. The call skips an unknown file and a file without read access. It never  marks an encrypted file of a private room. It returns the value of `favorite` even when it changes nothing. To  see the result, use `GET api/2.0/files/@favorites`. A marked file in the trash is not listed there until it is  restored. To change the marks of several files and folders, use `POST api/2.0/files/favorites` or  `DELETE api/2.0/files/favorites`. If a string id points to a storage account that is not connected, the call  returns 400. It also returns 400 if `favorite` is not a boolean. If a string id names an unknown storage type,  the call returns 404.
         * @summary Set the file favorite status
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {boolean} [favorite] Which state to put the mark in: `true` adds the file to the favorites of the calling account, `false` removes  it from them. Leaving the field out of the request removes the mark rather than setting it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for toggleFileFavorite operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/toggle-file-favorite/
         */
        async toggleFileFavorite(fileId: number | string, favorite?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.toggleFileFavorite(fileId, favorite, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.toggleFileFavorite']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Keeps an editing session on the file alive, or ends it. An editor app calls it repeatedly while a document is  open. Pass in `docKeyForTrack` the key that `POST api/2.0/files/file/{fileId}/startedit` returned. If the key  matches neither the current revision nor the edited one, the call returns 403. The call tracks each `tabId`  separately, so several tabs and users can edit one file. With `isFinish` false, the call refreshes the entry,  and the file stays marked as edited. With `isFinish` true, the call deletes the entry of this tab. A refresh  requires the right to edit, review, comment, fill forms, or edit filters. Other callers get 403. An  anonymous caller needs an external link. Without a link, it gets 401. A refresh through a link that does not  allow editing also returns 401. The call changes data of the session, not the document. You can repeat it. On  success, `key` is true and `value` is empty. A failure returns an error code, not a false `key`. If the file  does not exist, the call returns 404. A refresh of a file that another user locked returns 403.
         * @summary Track an editing session
         * @param {number | string} fileId The file whose editing session is being tracked.
         * @param {string} [tabId] The client tab that holds the session, a value the client makes up once and repeats on every call about that  tab. Two tabs sending different values are tracked as two sessions on the same file, while the all-zero value  belongs to a session claimed for a single editor.
         * @param {string} [docKeyForTrack] The document key of the revision being edited, as `POST api/2.0/files/file/{fileId}/startedit` returned it. It  is checked against the file\'s current key on every call, so a key left over from an older revision is refused.
         * @param {boolean} [isFinish] Ends the session for this tab and tells the other clients that editing has stopped. Left off, the session is  refreshed and the file stays marked as being edited.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for trackEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/track-edit-file/
         */
        async trackEditFile(fileId: number | string, tabId?: string, docKeyForTrack?: string, isFinish?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ItemKeyValuePairBooleanStringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.trackEditFile(fileId, tabId, docKeyForTrack, isFinish, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.trackEditFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Renames a file, restores one of its versions, or both, and returns the file. A non-empty `title` renames the  file but keeps the stored extension. So a rename cannot change the format. An empty `title` keeps the name. A  `lastVersion` above 0 restores that version as `POST api/2.0/files/file/{fileId}/restoreversion` does. With  both fields empty, the call only reads the file. Requires editing access to the file. Other callers get 403,  including a DocSpace admin who is not a room member. Renaming the file of another user also requires the room  manager role. A content creator can rename their own files. An anonymous caller without an external link  gets 401. The call changes data. You can repeat a rename with the same body, but each restore adds a version.  In Dropbox, SharePoint, and WebDAV storages, a rename changes the file id. A repeat then needs the new id from  the response. A rename marks the file as new for the other users who can read it. If `lastVersion` is the  current version, the call returns 400. A `lastVersion` above the current one copies the current version. If  the file or `lastVersion` does not exist, the call returns 404. For  a caller who may only fill forms, a form whose filling has not started also returns 404. If the restore  exceeds the room or user storage quota, the call returns 402. A file that another user locked also returns 403.  If the file is in a full connected storage other than SharePoint, the call can return 400. The user has to free  up space there first.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook for a rename that takes effect, and again for a switch to `lastVersion`.
         * @summary Update a file
         * @param {number | string} fileId The file to update.
         * @param {UpdateFileRequest} updateFileRequest The new title and the version to restore.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file/
         */
        async updateFile(fileId: number | string, updateFileRequest: UpdateFileRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper | ThirdPartyFileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateFile(fileId, updateFileRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesApi.updateFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * FilesApi - factory interface
 * @export
 */
export const FilesApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = FilesApiFp(configuration)
    return {
        /**
         * Adds a file to the top of the Recent section of the calling account and returns the file. Other users do not  see the change, and the file itself stays unchanged. Requires read access to the file, including access  through an external link. Other callers get 403. The call changes data. You can repeat it, and the file keeps  one entry. The section keeps the 1000 newest entries of the account and deletes older ones. The call returns  an encrypted file of a private room but does not add it. To read the section, use `GET api/2.0/files/recent`.  To delete entries, use `DELETE api/2.0/files/recent`. To hide the section, use  `PUT api/2.0/files/displayrecent`. The call returns 404 for an unknown file or for a string id with an unknown  storage type. If a string id points to a storage account that is not connected, the call returns 400.
         * @summary Add a file to Recent
         * @param {FilesApiAddFileToRecentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for addFileToRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-file-to-recent/
         * @throws {RequiredError}
         */
        addFileToRecent(requestParameters: FilesApiAddFileToRecentRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.addFileToRecent(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Adds files to the personal template list of the calling account. The portal offers this list when a user  starts a new document from an existing one. Any signed-in user can call it, except a guest. A guest gets 403.  The call skips files without read access and unknown ids. It also skips a file whose extension is not in  `extsWebTemplate` of `GET api/2.0/files/settings`. The call changes data. You can repeat it with the same  body. It returns `true` even when it adds nothing. No operation of this API reads the list back. To delete  files from the list, use `DELETE api/2.0/files/templates`.
         * @summary Add template files
         * @param {FilesApiAddTemplatesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for addTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-templates/
         * @throws {RequiredError}
         */
        addTemplates(requestParameters: FilesApiAddTemplatesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.addTemplates(requestParameters.templatesRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Closes or reopens a revision group in the version history of a file. It returns every stored version of the  file, newest first. A `version` of 0 means the current version. With `continueVersion=false`, the call copies  the current version as a new version. That version starts a new revision group, so later edits no longer  extend the previous one. For an older `version`, or while someone edits the file, it changes nothing. With  `continueVersion=true`, the call merges the revision group after `version` into the group of `version`. If no  group follows it, nothing changes. Requires the right to change the version history, which a room manager and  a content creator have. Other callers get 403, including an editor. The call changes data. Do not repeat it.  With `continueVersion=false`, a repeat adds another version only if `version` is 0. With  `continueVersion=true`, each call merges the next revision group, if any, into the group of `version`. If the  body has no `version`, the call returns 400. If the file or the version does not exist, the call returns 404.  If copying the current version exceeds the room or user storage quota, the call returns 402. A file that another  user locked also returns 403. The call does not work for a file in the trash or on a third-party storage.  An encrypted file of a private room returns 403 for every caller.
         * @summary Change version history
         * @param {FilesApiChangeVersionHistoryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeVersionHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-version-history/
         * @throws {RequiredError}
         */
        changeVersionHistory(requestParameters: FilesApiChangeVersionHistoryRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper | ThirdPartyFileArrayWrapper> {
            return localVarFp.changeVersionHistory(requestParameters.fileId, requestParameters.changeHistoryRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the editor address of a PDF form, or of a personal draft that it creates.  To start filling in a form-filling room, use `PUT api/2.0/files/file/{fileId}/manageformfilling` first.  Requires read access to the form. Other callers get 403. An external link holder can call it without signing  in. Without a sign-in or link key, the call returns 401. With `action` set to `view` or `embedded`, the call  returns the address of the form itself. It does the same for a caller who can edit the form, and before  filling starts. Otherwise, a caller with fill-forms access gets a personal draft. The first such call changes  data. It copies the form to the in-progress folder under the caller\'s name and clears its new mark. A repeated  call returns the same draft. It creates a new one if the draft is deleted, in Trash, or locked by another user.  Without a sign-in, each call creates a new draft. For an invalid draft, the call returns its address with a  notice to discard it. A draft becomes invalid if the form is deleted or changed, or the caller loses fill-forms  access. The next call on the form then creates a new draft. When the call creates or rejects a draft, the address  ends with a `#message/` notice for the editor. For the full editor configuration, use  `GET api/2.0/files/file/{fileId}/openedit`. The call returns 403 for a form in Trash or in a folder where the  caller cannot fill forms. It also returns 403 for a past revision without history access. The call returns  404 for an unknown file or revision. It returns 400 if the body has no `version`. It returns 415 for a format  the editors cannot open. It returns 402 if the draft exceeds the storage quota.
         * @summary Open a form draft for filling
         * @param {FilesApiCheckFillFormDraftRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkFillFormDraft operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-fill-form-draft/
         * @throws {RequiredError}
         */
        checkFillFormDraft(requestParameters: FilesApiCheckFillFormDraftRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.checkFillFormDraft(requestParameters.fileId, requestParameters.checkFillFormDraftRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Copies a file into a folder under a new title and returns the copy. If the new title has another extension,  the call converts the content. The extension of `destTitle` decides the action. The same extension as the  source copies the content as it is. Another extension makes the document service convert it first. With  `toForm=true`, the call converts a document into a PDF form. Requires read access to the file and the right to  create files in the destination folder. Other callers get 403. The call changes data. Do not repeat it. Each  call adds another copy. If `destFolderId` is neither a number nor a string, the call copies nothing and  returns an empty body. It also returns 403 for an encrypted file, and for a file or a destination in a private  room. If the file or the folder does not exist, the call returns 404. If the copy exceeds the storage quota or  the converted content exceeds the maximum upload size, the call returns 402. If the installation does not  accept the format of the new title, the call returns 415. If the new title is empty and the source has no  extension, the call returns 400. It also returns 400 if `destFolderId` is a number that is not a 32-bit integer.  To copy many items without conversion, use `PUT api/2.0/files/fileops/copy`.  If the destination folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook. Raises the `file.uploaded` webhook as well when the copy is converted to another format.
         * @summary Copy a file
         * @param {FilesApiCopyFileAsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for copyFileAs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/copy-file-as/
         * @throws {RequiredError}
         */
        copyFileAs(requestParameters: FilesApiCopyFileAsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileEntryBaseWrapper> {
            return localVarFp.copyFileAs(requestParameters.fileId, requestParameters.copyAsRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Opens a chunked upload session that replaces the content of an existing file. WebDAV apps save over a document  this way. No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`,  with the folder of the file as `folderId`. Then store the content with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. The new content replaces the current version and  adds no version. The file also loses its encrypted state and its converted copy. Requires editing access to the  file. Other callers get 403. A guest also gets 403. The call changes data. A repeated call opens another  session. A  `fileSize` of -1 means the size is unknown, as for a WebDAV body without Content-Length. If the file does not  exist, the call returns 404. The call returns 400 if `fileSize` is below -1. It returns 402 if `fileSize` is  over the portal limit for chunked uploads. It also returns 403 if the file is locked, open in the editor, in  the trash, or encrypted.  If the file is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a `fileSize`  of -1 or of `chunkUploadSize` and more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
         * @summary Create the editing session
         * @param {FilesApiCreateEditSessionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createEditSession operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-edit-session/
         * @throws {RequiredError}
         */
        createEditSession(requestParameters: FilesApiCreateEditSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionResultWrapper | ThirdPartyChunkedUploadSessionResultWrapper> {
            return localVarFp.createEditSession(requestParameters.fileId, requestParameters.fileSize, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a file in a folder and returns the stored file. The extension in `title` decides the format. The call  changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. It adds DOCX to a title  without an extension. It keeps an unknown extension and the few formats that the portal stores as they are. With  `enableExternalExt=true`, the call keeps the extension of `title` in lower case and does not change the format.  If `templateId` is set, the call copies that file, which the caller must be able to read. A numeric `templateId`  is set even when it is 0. Otherwise, `formUrl` copies a template file from the template gallery. Without both,  the call uses the blank template of the format in the caller\'s language. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call creates another file. The  call returns 403 in the Rooms root, the archive, and the template sections, even for a DocSpace admin. It also  returns 403 for a missing or unreadable `templateId` file. The server downloads `formUrl` only under the address  the installation trusts for the gallery\'s files. It must have the same scheme, host, and port. Its path must  lie inside the trusted path. It must have no user info. Its path must end with the extension of the stored  title. Any other address, or one that is too long, returns 400, and the server does not request it. An empty  `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters still  returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl` instead.  With a `formUrl`, the call returns 404 when the installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it has no such file. A string `templateId` that  matches no third-party file also returns 404. The call returns 502 if the host of the file is unreachable or  takes over 30 seconds. It also returns 502 if the host answers with another error or a redirect. The server does  not follow redirects. A file over 50 MB also returns 502. A PDF without  a PDF header in its first 1024 bytes also returns 502. A DOCX, XLSX, or PPTX without a ZIP signature also  returns 502. A failed creation can make up to 3 attempts to get the file. The server counts download requests  per host over 30 seconds. A request fails if it times out or fails before a valid answer. An error status of a  template file is not a failure. The server stops asking that host for 30 seconds after a failed request. This happens when at  least half of 5 or more requests failed. Meanwhile, requests to that host fail immediately, and the call  returns 502. This holds for all portals of the server process. The gallery availability check can still return  `true` then. If the new file exceeds the storage quota, the call returns 402. The call returns 400 if `title` is  missing, empty, or too long. It also returns 400 if `templateId` is a number that is not a 32-bit integer. A  folder id of 0 means My documents of the caller. A guest without My documents gets 404 for it. To create the  file in your own section, use `POST api/2.0/files/@my/file`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook.
         * @summary Create a file
         * @param {FilesApiCreateFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file/
         * @throws {RequiredError}
         */
        createFile(requestParameters: FilesApiCreateFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.createFile(requestParameters.folderId, requestParameters.createFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a file in the My documents section of the caller and returns it. The extension in the title sets the  format. The portal changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. A title  without an extension gets DOCX. The portal keeps an unknown extension and a few other formats. If  `enableExternalExt` is true, the portal keeps the extension of the title in lower case. If `templateId` is set,  the portal copies that file and ignores `formUrl`. A numeric `templateId` is set even when it is 0. Otherwise, a  `formUrl` makes the portal copy that template file from the template gallery. If neither is set, the portal  uses its blank template for the format and the language of the caller. If there is no such template, or  `enableExternalExt` is true, the file is empty. Any signed-in user can call it, except a guest. A guest who has  My documents gets 403. A guest without it gets 404. The call changes data. Do not repeat it. Each call creates  another file. The returned title shows the extension that the portal stored. To create a file in a room or  another folder, use `POST api/2.0/files/{folderId}/file`. The call returns 400 if `title` is missing, empty, or  too long. A `templateId` number that is not a 32-bit integer also returns 400. The portal downloads `formUrl`  only under the address the installation trusts for the gallery\'s files. It must have the same scheme, host, and  port. Its path must lie inside the trusted path. It must have no user info. Its path must end with the extension  of the stored title. Any other address, or one that is too long, returns 400, and the portal does not request it.  An empty `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters  still returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl`  instead. It returns 402 if the file does not fit into a storage quota. It returns 403  if the `templateId` file does not exist or the caller cannot read it. A `formUrl` returns 404 when the  installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it  has no such file. If a string `templateId` is not a file of a connected third-party storage, the call also returns  404. The call returns 502 if the host of the file is unreachable or takes over 30 seconds. It also returns 502  if the host answers with another error or a redirect. The portal does not follow redirects. A file over 50 MB also returns 502. A PDF without a PDF header in its first 1024 bytes also returns 502.  A DOCX, XLSX, or PPTX without a ZIP signature also returns 502. A failed creation can make up to 3 attempts to  get the file. The server counts download requests per host over 30 seconds. A request fails if it times out or  fails before a valid answer. An error status of a template file is not a failure. The server stops asking that host for 30  seconds after a failed request. This happens when at least half of 5 or more requests failed. Meanwhile,  requests to that host fail immediately, and the call returns 502. This holds for all portals of the server  process. The gallery availability check can still return `true` then.  Raises the `file.created` webhook.
         * @summary Create a file in My documents
         * @param {FilesApiCreateFileInMyDocumentsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file-in-my-documents/
         * @throws {RequiredError}
         */
        createFileInMyDocuments(requestParameters: FilesApiCreateFileInMyDocumentsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper> {
            return localVarFp.createFileInMyDocuments(requestParameters.createFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the primary external link of a file, and creates it if the file has none. The body sets only a new link: its  rights, lifetime, password, download restriction, and sign-in requirement. In a personal section, a link without  `expirationDate` never expires. A new link to a PDF allows filling, except in a public room, where it is read-only.  For a form in a form-filling room, the call returns the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data only when it creates the link. You can repeat  it. Later calls return the existing link and ignore the body. If the primary link was revoked, the call creates a  new one with a new ID. Until then, `GET api/2.0/files/file/{id}/link` returns 404. The call returns 403 if links to  this file cannot have this access level, or the link limit is reached. It also returns 403 if the portal allows  external links only in public rooms. It returns 400 if the password does not meet the password policy or  `expirationDate` is over 10 years ahead. If no file has this id, the call returns 404. The address is in  `sharedTo.shareLink`. To change the link, use `PUT api/2.0/files/file/{id}/links`. On an item of a private room, a  link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. It may also carry `linkSecretWraps`, the  link\'s secret wrapped for the room owner and room managers. Such a link reads only and takes `passwordRequired`  instead of `password`. A new link without `passwordRequired` asks for a password. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers create links. Other  callers get 403. Such a link without key fields also returns 403. One with other access or with `denyDownload` also  returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such links are closed while the  portal setting for them or the encrypted rooms app is off. An archived room and a Virtual Data Room that restricts  downloading also close them. Then the call returns 403. It returns 400 if `linkPublicKey` or `linkProofHash` is not  base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A  wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400.
         * @summary Create the file primary external link
         * @param {FilesApiCreateFilePrimaryExternalLinkRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createFilePrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-file-primary-external-link/
         * @throws {RequiredError}
         */
        createFilePrimaryExternalLink(requestParameters: FilesApiCreateFilePrimaryExternalLinkRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareWrapper> {
            return localVarFp.createFilePrimaryExternalLink(requestParameters.id, requestParameters.fileLinkRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates an HTML file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.html` to the title if the title does not end with it. The parameter `createNewIfExist`  works the opposite way to its name. With `true`, the call updates the file with this title and adds a version  to its history. With `false`, the default, each call creates another file with a unique title, such as  `Notes (1).html`. The call never updates a file that is locked, encrypted, in the trash, or open for editing.  It also never updates a file that the caller cannot edit. In these cases, it creates a new file instead.  Requires the right to create files in the folder. Other callers get 403. The call changes data. Do not repeat  it. Each call adds a file or a version. If the folder does not exist, the call returns 404. If the content  exceeds the maximum upload size or the storage quota, the call returns 402. If `content` is missing, the call  returns 400. To create the file in your own section, use `POST api/2.0/files/@my/html`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create an HTML file
         * @param {FilesApiCreateHtmlFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createHtmlFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-html-file/
         * @throws {RequiredError}
         */
        createHtmlFile(requestParameters: FilesApiCreateHtmlFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.createHtmlFile(requestParameters.folderId, requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates an HTML file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal adds `.html` to a title without it. If  `createNewIfExist` is true, the portal adds a version to the file with this title. If there is no such file,  it creates one. If `createNewIfExist` is false, the default, the portal creates another file with a unique  title, such as `Notes (1).html`. The portal does not update a file that is locked, open for editing, or  encrypted. It creates another file with the same title instead. Any signed-in user can call it, except a  guest. A guest who has My documents gets 403. Other guests get 404. The call changes data. A repeat with  `createNewIfExist` true adds a version. A repeat with false adds a numbered copy. To create the file in a room  or another folder, use `POST api/2.0/files/{folderId}/html`. The call returns 400 if `title` or `content` is  missing, or if `title` is blank or too long. It returns 402 if the content is too large for an upload or for a  storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create an HTML file in My documents
         * @param {FilesApiCreateHtmlFileInMyDocumentsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createHtmlFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-html-file-in-my-documents/
         * @throws {RequiredError}
         */
        createHtmlFileInMyDocuments(requestParameters: FilesApiCreateHtmlFileInMyDocumentsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper> {
            return localVarFp.createHtmlFileInMyDocuments(requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a text file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.txt` to the title, or `.html` if the content has something like an HTML tag. It adds no  extension if the title already ends with it. The parameter `createNewIfExist` works the opposite way to its  name. With `true`, the call updates the file with this title and adds a version to its history. With `false`,  the default, each call creates another file with a unique title, such as `Notes (1).txt`. The call never  updates a file that is locked, encrypted, in the trash, or open for editing. It also never updates a file that  the caller cannot edit. In these cases, it creates a new file instead. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call adds a file or a  version. If the folder does not exist, the call returns 404. If the content exceeds the maximum upload size or  the storage quota, the call returns 402. If `content` is missing, the call returns 400. To create the file in  your own section, use `POST api/2.0/files/@my/text`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create a text file
         * @param {FilesApiCreateTextFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createTextFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-text-file/
         * @throws {RequiredError}
         */
        createTextFile(requestParameters: FilesApiCreateTextFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.createTextFile(requestParameters.folderId, requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a text file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal uses the `.txt` extension. If `content`  has a tag with attributes, it uses `.html` instead. A tag without a space inside, such as a bare `p` tag, does  not count. The portal adds the extension to a title without it. If `createNewIfExist` is true, the portal adds  a version to the file with this title. If there is no such file, it creates one. If `createNewIfExist` is  false, the default, the portal creates another file with a unique title, such as `Notes (1).txt`. The portal  does not update a file that is locked, open for editing, or encrypted. It creates another file with the same  title instead. Any signed-in user can call it, except a guest. A guest who has My documents gets 403. Other  guests get 404. The call changes data. A repeat with `createNewIfExist` true adds a version. A repeat with  false adds a numbered copy. To create the file in a room or another folder, use  `POST api/2.0/files/{folderId}/text`. The call returns 400 if `title` or `content` is missing, or if `title`  is blank or too long. It returns 402 if the content is too large for an upload or for a storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
         * @summary Create a text file in My documents
         * @param {FilesApiCreateTextFileInMyDocumentsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createTextFileInMyDocuments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-text-file-in-my-documents/
         * @throws {RequiredError}
         */
        createTextFileInMyDocuments(requestParameters: FilesApiCreateTextFileInMyDocumentsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper> {
            return localVarFp.createTextFileInMyDocuments(requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts building preview thumbnails for the files in `fileIds`. The call reads only `fileIds` from the body. It  returns these ids unchanged, and an empty list without them. This answer does not confirm that the portal  queued anything. The portal writes a failure to queue the work to its log and does not report it. The portal  does not build thumbnails for files of a third-party storage. The call does not check access to the files. Any  signed-in user can call it. Anyone with an external share link can call it without signing in. Other callers  get 401. The call queues work. You can repeat it. The response has no thumbnails. To get one, poll  `GET api/2.0/files/file/{fileId}` until `thumbnailStatus` shows that the thumbnail is created. Then read  `thumbnailUrl`.
         * @summary Queue file thumbnails
         * @param {FilesApiCreateThumbnailsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createThumbnails operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-thumbnails/
         * @throws {RequiredError}
         */
        createThumbnails(requestParameters: FilesApiCreateThumbnailsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ObjectArrayWrapper> {
            return localVarFp.createThumbnails(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Queues the deletion of a file. It returns the file operations of the caller, including this one. By default,  the call moves the file to the trash, where you can restore it. With `immediately=true`, the call deletes the  file for good. It always deletes for good a file in the trash, an encrypted file, or a third-party file.  Requires the right to delete the file. Other callers get 403, including an editor. A room manager has this  right, and a content creator has it for their own files. The call queues work. Do not repeat it. A repeat  after the move to the trash deletes the file for good. The file may still be there when the response arrives.  Repeat `GET api/2.0/files/fileops` until the operation has `finished` set to true. Then read its `error` to  learn if the deletion failed. With `deleteAfter=true`,  `GET api/2.0/files/fileops` stops listing the operation when it ends. So you cannot read its result. With  `returnSingleOperation=true`, the call returns only this deletion. If the file is locked by another user or  open for editing, the call returns 403. If no file has this id, the call returns 404. To delete several items,  use `PUT api/2.0/files/fileops/delete`.  Raises the `file.trashed` webhook once the queued operation moves the file to the trash. Raises the `file.deleted` webhook instead when the file is deleted for good, not moved to the trash.
         * @summary Delete a file
         * @param {FilesApiDeleteFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-file/
         * @throws {RequiredError}
         */
        deleteFile(requestParameters: FilesApiDeleteFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationArrayWrapper> {
            return localVarFp.deleteFile(requestParameters.fileId, requestParameters.deleteFileRequest, requestParameters.returnSingleOperation, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes files from the Recent section of the calling account, which `GET api/2.0/files/recent` returns. The  files themselves and the sections of other users stay unchanged. Any signed-in user can call it. The call does  not check access, so you can delete a file that you can no longer read. Folder ids change nothing. If a  third-party storage no longer has the file, its entry stays. The call changes data. You can repeat it with the  same body. It returns an empty body and does not report what it deleted. The portal adds an entry again when  the caller opens the file or calls `POST api/2.0/files/file/{fileId}/recent`. The call reads only `fileIds`  and `folderIds` from the body. To hide the whole section, use `PUT api/2.0/files/displayrecent`. A numeric id  that is not a 32-bit integer returns 400. If a string id points to a storage account that is not connected,  the call also returns 400. If it names an unknown storage type, the call returns 404.
         * @summary Delete recent files
         * @param {FilesApiDeleteRecentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-recent/
         * @throws {RequiredError}
         */
        deleteRecent(requestParameters: FilesApiDeleteRecentRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteRecent(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes files from the personal template list of the calling account. The files themselves stay unchanged.  Any signed-in user can call it, except a guest. A guest gets 403. The call skips files without read access.  The call changes data. You can repeat it with the same body. It returns `true` even when it deletes nothing.  The body is a bare JSON array of file ids. The call returns 400 if the body is not such an array. To add files  to the list, use `POST api/2.0/files/templates`. That call takes an object with `fileIds`, not a bare array.
         * @summary Delete template files
         * @param {FilesApiDeleteTemplatesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-templates/
         * @throws {RequiredError}
         */
        deleteTemplates(requestParameters: FilesApiDeleteTemplatesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.deleteTemplates(requestParameters.deleteTemplateFilesRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Queues a spreadsheet with all answers to a PDF form in a form-filling room. It returns the  task, the original form, and whether the report file is new. Pass the id of the original form, or of an XLSX  or CSV result file in the Complete folder. For a result file, the portal finds the form behind it. Before this  call, start filling the form with `PUT api/2.0/files/file/{fileId}/startfilling`. The form must still be in  the room that started it. Requires a DocSpace admin, or the room role room manager or content creator. Other  callers get 403. It also returns 403 if form filling has not started or the room is not a form-filling room.  The call changes data and queues work. A repeated call during a run returns that run. After the run, a repeated  call rebuilds the spreadsheet in the same file. If that file was deleted or moved, the call creates a new one.  Then `isNewFile` is true. The spreadsheet is not ready when the response arrives. To track it, poll  `GET api/2.0/files/file/{fileId}/xlsx` with the id of the original form. When the task completes, take the file  from the task. If the file or the form behind a result file does not exist, the call returns 404.
         * @summary Generate a form answers report
         * @param {FilesApiGenerateXlsxRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for generateXlsx operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-xlsx/
         * @throws {RequiredError}
         */
        generateXlsx(requestParameters: FilesApiGenerateXlsxRequest, options?: RawAxiosRequestConfig): AxiosPromise<XlsxReportResponseWrapper> {
            return localVarFp.generateXlsx(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the roles of a PDF form with the state of each. The roles of earlier turns are complete, and the roles  of later turns are waiting. The role of the current turn is yours to fill, or in progress if its user opened  the form. After a stop, the role where the filling stopped shows as stopped. A form whose filling never  started returns an empty list. Requires read access to the form. Other callers get 403. The call is read-only.  The file must be a PDF form or a filled copy of one, and another file returns 403. If no file has this id, the  call returns 404. To assign the roles, use `POST api/2.0/files/file/{fileId}/formrolemapping`.
         * @summary Get form roles
         * @param {FilesApiGetAllFormRolesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllFormRoles operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-form-roles/
         * @throws {RequiredError}
         */
        getAllFormRoles(requestParameters: FilesApiGetAllFormRolesRequest, options?: RawAxiosRequestConfig): AxiosPromise<FormRoleArrayWrapper> {
            return localVarFp.getAllFormRoles(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns what an editor needs to show the changes of one file version. It holds the address, key, and format of  the version, and the same for the version before it. It also holds the address of the changes and a token that  signs the answer for the document service. A `version` of 0 means the current version. Requires the right to  read the file history, which editing access gives. Other callers get 403, including read-only and commenting  access. An anonymous caller and a file in a third-party storage also get 403. The call is read-only. The  fields `changesUrl` and `previous` are set only if the portal stored the changes of the version. An editing  session stores them, and an uploaded version has none. If there is no earlier version, `previous` points to a  blank template. The addresses carry their own time-limited keys. If the file or the version does not exist,  the call returns 404. To list the versions, use `GET api/2.0/files/file/{fileId}/edit/history`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get changes URL
         * @param {FilesApiGetEditDiffUrlRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getEditDiffUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-edit-diff-url/
         * @throws {RequiredError}
         */
        getEditDiffUrl(requestParameters: FilesApiGetEditDiffUrlRequest, options?: RawAxiosRequestConfig): AxiosPromise<EditHistoryDataWrapper> {
            return localVarFp.getEditDiffUrl(requestParameters.fileId, requestParameters.version, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the editing revisions of a file, oldest first. The list has only the versions that a person saved,  without the autosaves of editing sessions. That is how it differs from  `GET api/2.0/files/file/{fileId}/history`. Requires the right to read the file history, which editing access  gives. Other callers get 403, including read-only and commenting access. An anonymous caller and a file in a  third-party storage also get 403. The call is read-only. If no file has this id, the call returns 404. To show  the changes of an entry, use `GET api/2.0/files/file/{fileId}/edit/diff`. To restore an entry, use  `POST api/2.0/files/file/{fileId}/restoreversion`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get version history
         * @param {FilesApiGetEditHistoryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getEditHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-edit-history/
         * @throws {RequiredError}
         */
        getEditHistory(requestParameters: FilesApiGetEditHistoryRequest, options?: RawAxiosRequestConfig): AxiosPromise<EditHistoryArrayWrapper> {
            return localVarFp.getEditHistory(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the keys that the caller needs to decrypt a file of an end-to-end encrypted private room. The field  `userKeys` holds the key pairs of the caller, and `fileKeys` the file keys issued to the caller. The call never  returns the keys of other users. Requires read access to the file. Other callers get 403. If the file does not  exist, the call also returns 403. The call is read-only. Without a key pair, `userKeys` is null. An empty  `fileKeys` means that no key was issued to the caller, whether or not the file is encrypted. A file in a  third-party storage also returns an empty `fileKeys`. If `fileId` is neither a number nor the id of a  third-party file, the call returns 404. To issue keys, use `PUT api/2.0/files/{fileId}/access`. To manage your  own key pairs, use `api/2.0/privacyroom/keys`.
         * @summary Get file encryption information
         * @param {FilesApiGetEncryptionInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getEncryptionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-encryption-info/
         * @throws {RequiredError}
         */
        getEncryptionInfo(requestParameters: FilesApiGetEncryptionInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileEncryptionInfoWrapper> {
            return localVarFp.getEncryptionInfo(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the activity log of one file from the portal audit trail. The log shows who renamed, moved, shared,  converted, locked, or edited the file, and when. Requires read access to the file. Other callers get 403. A  file inside an AI project has no log, so the call returns 403 for it to everyone. The call is read-only.  Entries come newest first. The call merges the events of one action into one entry, and its  `related` list holds the others. The response headers carry the total number of entries, not the body. If no  file has this id, the call returns 404. The call returns 400 if `fromDate` or `toDate` has no `Z` or UTC  offset. To read the log of a folder or a room, use `GET api/2.0/files/folder/{folderId}/log`.
         * @summary Get file history
         * @param {FilesApiGetFileHistoryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFileHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-history/
         * @throws {RequiredError}
         */
        getFileHistory(requestParameters: FilesApiGetFileHistoryRequest, options?: RawAxiosRequestConfig): AxiosPromise<HistoryArrayWrapper> {
            return localVarFp.getFileHistory(requestParameters.fileId, requestParameters.fromDate, requestParameters.toDate, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a file with its state for the caller. The state includes the actions that the caller may perform and the  sharing rights that give access. A `version` of -1 means the current version. Requires read access to the file.  Other callers get 403. An anonymous caller without an external link gets 401. The call is read-only. Some files  lie in another person\'s section, in a folder that the caller cannot read. For them, the answer names the Shared  with me section as the folder. If the file or the version does not exist, the call returns 404. For a caller who  may only fill forms, a form whose filling has not started also returns 404. To read every version, use `GET  api/2.0/files/file/{fileId}/history`. While the end-to-end encrypted rooms app is off, a private room and its  items also return 404.
         * @summary Get file information
         * @param {FilesApiGetFileInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFileInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-info/
         * @throws {RequiredError}
         */
        getFileInfo(requestParameters: FilesApiGetFileInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.getFileInfo(requestParameters.fileId, requestParameters.version, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the external links of a file. Requires read access to the file. Other callers get 403. A caller who  cannot share the file gets no links, except in a public room, where reading links is enough. In a private room,  the room owner and room managers see the links of its files. The call is read-only. The response headers carry  the total number of links, not the body. A file without links returns an empty list. The list includes the  primary link after `GET api/2.0/files/file/{id}/link` creates it. For a PDF form in a form-filling room, the  call adds the link of the room at the end. If no file has this id, the call returns 404. If `count` is outside  its allowed range, the call returns 400. To change or revoke a link, use `PUT api/2.0/files/file/{id}/links`  with its id.
         * @summary Get file external links
         * @param {FilesApiGetFileLinksRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFileLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-links/
         * @throws {RequiredError}
         */
        getFileLinks(requestParameters: FilesApiGetFileLinksRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.getFileLinks(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the primary external link of a file, and creates it on the first call if the file has none. The new link  has read rights, no password, and no expiration date. For a PDF form in a form-filling room, the call returns  the link of the room. Requires the right to share the file, which its author and a room manager have. Other  callers get 403. In a private room, only the room owner and room managers get the link. There the call never  creates one. If the file has no link, it returns 403. An anonymous caller gets 401. The call changes data only  on the first call, and later calls return the same link. If the primary link was revoked, the call returns 404  and does not create it again. The address is in `sharedTo.shareLink`. If `count` is outside its allowed range,  the call returns 400. To list all links of the file, use `GET api/2.0/files/file/{id}/links`.
         * @summary Get the file primary external link
         * @param {FilesApiGetFilePrimaryExternalLinkRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFilePrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-primary-external-link/
         * @throws {RequiredError}
         */
        getFilePrimaryExternalLink(requestParameters: FilesApiGetFilePrimaryExternalLinkRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareWrapper> {
            return localVarFp.getFilePrimaryExternalLink(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns every stored version of a file, newest first, each in the shape of a file. Unlike the list of  `GET api/2.0/files/file/{fileId}/edit/history`, this list includes the autosaves of editing sessions. Requires  the right to read the file history. Other callers get 403, including a DocSpace admin with only read access  and an anonymous caller. In a room, a room manager and a content creator have this right. In a personal  section, editing access is enough. The call is read-only. If no file has this id, the call also returns 403.  If `fileId` is neither a number nor the id of a third-party file, the call returns 404. To restore a version,  use `POST api/2.0/files/file/{fileId}/restoreversion`. To close or reopen a revision group, use  `PUT api/2.0/files/file/{fileId}/history`.  An encrypted file of a private room returns 403 for every caller.
         * @summary Get file versions
         * @param {FilesApiGetFileVersionInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFileVersionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-version-info/
         * @throws {RequiredError}
         */
        getFileVersionInfo(requestParameters: FilesApiGetFileVersionInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper | ThirdPartyFileArrayWrapper> {
            return localVarFp.getFileVersionInfo(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the result of a completed form-filling session. It holds the filled copy, the original form, and the  submission number in the room. It also holds the room and the account that started the filling. Anyone can  call it without signing in. The session id in `fillingSessionId` is the only secret. The call is read-only.  The portal keeps the result only for a limited time after the filling ends. So request it soon after the  document service reports the session id. The call returns 404 for a session that never completed, has expired,  or has a wrong format. If `fillingSessionId` is missing, the call returns 400. To read the filled copy, use  `GET api/2.0/files/file/{fileId}`.
         * @summary Get form-filling result
         * @param {FilesApiGetFillResultRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFillResult operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-fill-result/
         * @throws {RequiredError}
         */
        getFillResult(requestParameters: FilesApiGetFillResultRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FillingFormResultWrapper> {
            return localVarFp.getFillResult(requestParameters.fillingSessionId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns all submissions of a PDF form. The field `metadata` describes the form fields in layout order, and  `submissions` has one record per completed copy. The call returns only the submissions of the version that is  being filled now. The spreadsheet report of `POST api/2.0/files/file/{fileId}/xlsx` covers every version, one  sheet per group of versions with the same fields. Requires read access to the form. Other callers get 403.  The call is read-only. The call also returns 403 if the file does not exist or is not a PDF form. It returns  403 if the filling never started, the file is a filled copy, or the form left its room. To read the roles and  whose turn it is, use `GET api/2.0/files/file/{fileId}/formroles`.
         * @summary Get form submission results
         * @param {FilesApiGetFormSubmissionsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFormSubmissions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-form-submissions/
         * @throws {RequiredError}
         */
        getFormSubmissions(requestParameters: FilesApiGetFormSubmissionsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FormSubmissionsWrapper> {
            return localVarFp.getFormSubmissions(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a direct download URL of the current file content and a signature token for the document service. The  portal rewrites the URL to the host that the document service can reach. So a browser may not reach this URL.  The response also has the file extension, with the leading dot. Requires read access to the file. Other  callers get 403. The call is read-only. Each call creates a new URL and token. Request them again after a  token expires. If the file does not exist, the call returns 404. To get a link for a person, use  `GET api/2.0/files/file/{fileId}/presigneduri`.
         * @summary Get a signed download address
         * @param {FilesApiGetPresignedFileUriRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPresignedFileUri operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-presigned-file-uri/
         * @throws {RequiredError}
         */
        getPresignedFileUri(requestParameters: FilesApiGetPresignedFileUriRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileLinkWrapper> {
            return localVarFp.getPresignedFileUri(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a download address for the current version of a file as a plain string. The address carries a  time-limited key, so an app that cannot sign in can download the file. Requires read access to the file. Other  callers get 403. The call is read-only, but each call creates a new key. The address stops working when its  key expires. It keeps the version that was current when the call built it. To download the content, follow the  address. If no file has this id, the call returns 404. For a caller who may only fill forms, a form whose  filling has not started returns 400. For an address that the document service signs, use  `GET api/2.0/files/file/{fileId}/presigned`.
         * @summary Get file download link
         * @param {FilesApiGetPresignedUriRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPresignedUri operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-presigned-uri/
         * @throws {RequiredError}
         */
        getPresignedUri(requestParameters: FilesApiGetPresignedUriRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getPresignedUri(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the users the file is shared with, to pick who can still edit a protected document. The list comes  from the whole access list of the file, including access from the room. Groups expand into their members. The  list excludes explicit denials, the caller, and deleted accounts. It is sorted by display name. For a file in  the legacy project storage, the list is empty. Any signed-in user can call it, except a guest. A guest  gets 403. An anonymous caller gets an empty response. The call is read-only. If the file does not exist, the  call also returns 403. To get the readers to mention in the editor, use  `GET api/2.0/files/file/{fileId}/sharedusers`.
         * @summary Get users for document protection
         * @param {FilesApiGetProtectedFileUsersRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getProtectedFileUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-protected-file-users/
         * @throws {RequiredError}
         */
        getProtectedFileUsers(requestParameters: FilesApiGetProtectedFileUsersRequest, options?: RawAxiosRequestConfig): AxiosPromise<MentionArrayWrapper> {
            return localVarFp.getProtectedFileUsers(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Resolves a reference from a formula in one spreadsheet to another document. It returns the data that the  document service needs to read that document. The data has the title, download URL, file type, document key,  editor link, and signature token. First, the call looks up `fileKey` as a file id in the portal that  `instanceId` names. Then, it looks for `path` among the files in the folder of `sourceFileId`. Then, it reads  the file id from `link`, including short links. The first match wins. The call does not resolve a link outside  this portal and returns it as the URL. Requires read access to the referenced file. Other callers get 403. For a  `path` lookup, the call also checks read access to the source file and its folder. It also returns 403  for an encrypted file or a file in a private room. The call is read-only. If nothing resolves, the call  returns 200 with `error` set and the other fields empty. So read `error` before you use other fields. The call  returns 400 if the body has no `fileKey` or `instanceId`.
         * @summary Resolve a spreadsheet reference
         * @param {FilesApiGetReferenceDataRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getReferenceData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-reference-data/
         * @throws {RequiredError}
         */
        getReferenceData(requestParameters: FilesApiGetReferenceDataRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileReferenceWrapper> {
            return localVarFp.getReferenceData(requestParameters.getReferenceDataDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the catalog page of the template gallery answers the server with a success status. Call it when  the gallery opens. If it returns `false`, show the gallery as  unavailable and do not offer its templates. The check does not ask for the template files. They can be on  another host. Any signed-in user can call it. Other callers get 401. The  call is read-only. The server keeps a `true` for 10 minutes for all portals of the installation. A failed check  keeps a known `true` for a day after the gallery last answered, however many checks fail. Without a shared  cache, each server process keeps its own answers, and a restart forgets them. With nothing known, a failed check  returns `false`. The server process that checked keeps that `false` for up to 1 minute. After 200 ms of waiting  for a refresh, the call can return an expired answer of the last day. A process may then return its own `false`  while another process got `true` more than 10 minutes ago. The request to the gallery times out after 4 seconds.  Without a configured gallery, the call returns `false` without asking. The same holds without a trusted address  for the gallery\'s files. The answer is not a promise that a template can be created. The server counts  download requests per host of the template files over 30 seconds. A request fails if it times out  or fails before a valid answer. The server stops asking that host for 30 seconds after a failed request. This happens when  at least half of 5 or more requests failed. Meanwhile, `POST api/2.0/files/{folderId}/file` with a `formUrl`  fails, while this call can still return `true`.
         * @summary Check the template gallery
         * @param {*} [options] Override http request option.
         * REST API Reference for getTemplateGalleryAvailable operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-template-gallery-available/
         * @throws {RequiredError}
         */
        getTemplateGalleryAvailable(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.getTemplateGalleryAvailable(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the form answers spreadsheet that `POST api/2.0/files/file/{fileId}/xlsx` queued. Pass  the id of the original form, not of the spreadsheet. The portal keeps one run per portal, caller, and form. So  the call returns only the own run of the caller. The response has the completion flag, the progress, and the  error text of a failed run. Once the file exists, it also has its id, name, and URL. If no run exists for this  caller and form, the response is empty. This is normal before the first run. Any signed-in user can call it.  The portal checks access when it queues the run, not here. The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true.
         * @summary Get form report generation status
         * @param {FilesApiGetXlsxRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getXlsx operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-xlsx/
         * @throws {RequiredError}
         */
        getXlsx(requestParameters: FilesApiGetXlsxRequest, options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.getXlsx(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns `true` if a file is a PDF form made in the editors, and `false` otherwise. Requires read access to the  file. Other callers get 403. The call is read-only. The call reads the start of the file and looks for the  mark that the editors write into their forms. So an ordinary PDF and a PDF form from other software return  `false`. A file without the PDF extension returns `false` without a read. Form filling can start only for a  file that returns `true`. To read the state of the filling, use `GET api/2.0/files/file/{fileId}/formroles`.  If no file has this id, the call returns 404.
         * @summary Check the PDF file
         * @param {FilesApiIsFormPDFRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for isFormPDF operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/is-form-pdf/
         * @throws {RequiredError}
         */
        isFormPDF(requestParameters: FilesApiIsFormPDFRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.isFormPDF(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Locks a file so that only its owner and room managers can change it, or removes the lock. It returns the file  with its lock state. With `lockFile=true`, the call removes all other users from the editing session of the  file. The lock then blocks editing, renaming, and deleting for everyone except its owner and room managers. With  `lockFile=false`, the call adds a note about the unlock to the comment of the current version. A file in a  third-party storage gets no note. Requires the right to lock the file, which a room manager and a content  creator have. Other callers get 403. A file in the trash also returns 403. Only a room manager can remove a lock  that another user set. The call changes data. You can repeat it with the same body. A repeated call changes  nothing and returns the file again. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook on every call, even one that changes nothing, and twice for an unlock in portal storage.
         * @summary Lock a file
         * @param {FilesApiLockFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for lockFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/lock-file/
         * @throws {RequiredError}
         */
        lockFile(requestParameters: FilesApiLockFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.lockFile(requestParameters.fileId, requestParameters.lockFileRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the filling state of a PDF form as `action` sets. In a form-filling room, `Start` (2) opens the form  for filling to members who may only fill forms. If the form version differs from the one that `Edit`  remembered, `Start` also deletes the drafts of the previous round. The action `Stop` (0) stops the filling.  In a virtual data room, it records who stopped it and at which role. It also notifies the users of the other  roles. In a form-filling room, `Stop` closes the form for filling. The action `Resume` (1) continues a stopped  filling and clears that record. The action `Edit` (3) returns the form to editing, closes it for filling, and  remembers the version.  The call reads the form id only from `formId` in the body. Send the same value in the route. The form must be  a PDF in a room. The action `Start` requires the right to start the filling, which a room manager and a  content creator have. Other callers get 403. Only a room manager can stop a filling that another user started.  A content creator gets 403 there. In a form-filling room, `Edit` requires editing access to the form. The call  changes data. You can repeat `Resume` and `Edit` with the same body. A repeated `Stop` returns 403 in a  virtual data room and changes nothing in a form-filling room. Do not repeat `Start` in a form-filling room. A  repeat can delete the drafts that users started after the first call. In a virtual data room the action waits  for the active fill. If the lock wait expires (30 seconds by default), the call returns 503 and can be retried. If the body has no `formId`, the call  returns 400. If `action` is not a known value, the call returns 403. To read the resulting state, use  `GET api/2.0/files/file/{fileId}/formroles`.  Raises the `form.stopped` webhook for every `Stop`, even a repeated one, and for `Edit` that ends a started filling.
         * @summary Perform form filling action
         * @param {FilesApiManageFormFillingRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for manageFormFilling operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/manage-form-filling/
         * @throws {RequiredError}
         */
        manageFormFilling(requestParameters: FilesApiManageFormFillingRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.manageFormFilling(requestParameters.fileId, requestParameters.manageFormFillingDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the editor configuration of the file. It holds the document data, the editor mode, the caller\'s  permissions, the callback URL, and the signature token. To open a past version, pass `version`. Without access  to the file history, the call then returns 403. For a PDF form, the room type sets the mode and can overrule  the request. A form from the templates folder opens read-only. Outside the mobile layout, it also opens  embedded. In a form-filling room, `edit` true stops the filling of the form for a caller who can edit it. If a  storage quota is exceeded, the configuration is read-only and names the exceeded scope. In a private room, the  configuration includes the encryption keys of the caller. Requires read access to the file through an  account or an external link. Other callers get 403. The call works without payment. The call is read-only,  except when it stops form filling. The call also returns 403 if the file is in Trash. If the file or version does  not exist, it returns 404. If the editors cannot open the format, it returns 415.  Raises the `form.stopped` webhook when `edit` true stops the filling of a form in a form-filling room.
         * @summary Get the editor configuration
         * @param {FilesApiOpenEditFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for openEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/open-edit-file/
         * @throws {RequiredError}
         */
        openEditFile(requestParameters: FilesApiOpenEditFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<ConfigurationWrapper | ThirdPartyConfigurationWrapper> {
            return localVarFp.openEditFile(requestParameters.fileId, requestParameters.version, requestParameters.view, requestParameters.editorType, requestParameters.edit, requestParameters.fill, options).then((request) => request(axios, basePath));
        },
        /**
         * Restores an earlier version of a file and returns the editing revisions after the restore. The call stores the  content of the version again as a new version, with a comment that names it. The versions in between stay.  With `url`, the call takes the content from that address instead. The document service uses it to return a  document with some changes rolled back. Requires the right to change the version history. Other callers  get 403, including an anonymous caller. With `url`, the call also requires editing access. The call changes  data. Do not repeat it. Each call adds another version. The call deletes the links to drafts of the file. It  marks the file as new for the other users who can read it. If `version` is missing or is the current version,  the call returns 400. Without `url`, a `version` above the current one copies the current version. If the file  or the version does not exist, the call returns 404. If the content exceeds  the storage quota, the call returns 402. A file that another user locked also returns 403. Without `url`, the  call does not work for an encrypted file or a file that someone is editing. It also does not work for a file in  the trash or on a third-party storage.  Raises the `file.updated` webhook.
         * @summary Restore a file version
         * @param {FilesApiRestoreFileVersionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for restoreFileVersion operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/restore-file-version/
         * @throws {RequiredError}
         */
        restoreFileVersion(requestParameters: FilesApiRestoreFileVersionRequest, options?: RawAxiosRequestConfig): AxiosPromise<EditHistoryArrayWrapper> {
            return localVarFp.restoreFileVersion(requestParameters.fileId, requestParameters.version, requestParameters.url, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the content of a file with an edited copy and returns the file. Send the content as the `File` part  of a `multipart/form-data` body. Without that part, the call saves the raw request body. An empty body then  empties the file. The call does not download content from `downloadUri`. It reads only the extension from it,  when `fileExtension` is empty. If `fileExtension` differs from the stored format, the portal converts the  content. If a third-party storage cannot convert it, the portal saves a renamed copy. Requires editing access  to the file. Other callers get 403. The call changes data. Do not repeat it. Each call adds a version. If the  last save of the file was an autosave, the call replaces that version instead. With `forcesave` true, the call  saves an autosave and keeps the editing session open. Without it, the call closes a session opened with  `editingAlone` true. The call returns 403 if the file is locked by another user, is in Trash, or is encrypted.  It also returns 403 for a file in a private room. Without `forcesave`, it also returns 403 while the file is  open for co-editing. If the file does not exist, the call returns 404. If a string `fileId` points to a storage  account that is not connected, the call returns 400. If the content exceeds the storage quota, it returns 402.  For large content, use `POST api/2.0/files/file/{fileId}/edit_session`.  If the file is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.updated` webhook for the saved file, also for a renamed copy in third-party storage, never `file.created`.
         * @summary Save edited file content
         * @param {FilesApiSaveEditingFileFromFormRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveEditingFileFromForm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-editing-file-from-form/
         * @throws {RequiredError}
         */
        saveEditingFileFromForm(requestParameters: FilesApiSaveEditingFileFromFormRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.saveEditingFileFromForm(requestParameters.fileId, requestParameters.downloadUri, requestParameters.fileExtension, requestParameters.file, requestParameters.forcesave, options).then((request) => request(axios, basePath));
        },
        /**
         * Converts a file to PDF and saves the PDF as a new file in the folder from the body. It returns the created  file, and the source stays as it is. The call adds `.pdf` to `title`. An empty `title` uses the name of the  source. The document service converts the file within the request, so the call takes as long as the  conversion. Requires read access to the source file and the right to create files in the destination folder.  Other callers get 403. The call changes data. Do not repeat it. Each call adds another PDF with the same  title. In a third-party storage, each PDF gets a unique title instead. The call marks the result as new in the  room. It saves the result as a PDF form if the portal recognizes the source as a form. If the body has no  `folderId` or `title`, the call returns 400. A source with a password, a too large source, or a format without  PDF conversion also returns 400. If the file or the folder does not exist, the call returns 404. If the PDF  exceeds the storage quota, the call returns 402. To convert the file itself, use `PUT  api/2.0/files/file/{fileId}/checkconversion`. If the destination folder is in a full connected storage other  than SharePoint, the call returns 400. The user has to free up space there first. If the document service does  not answer or fails, the call returns 502 and creates no PDF.  Raises the `file.created` webhook.
         * @summary Save a file as PDF
         * @param {FilesApiSaveFileAsPdfRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveFileAsPdf operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-file-as-pdf/
         * @throws {RequiredError}
         */
        saveFileAsPdf(requestParameters: FilesApiSaveFileAsPdfRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.saveFileAsPdf(requestParameters.id, requestParameters.saveAsPdfRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Assigns the roles of a PDF form to users and starts the filling. The call marks the form as being filled and  records the caller as the user who started it. It notifies the users in the roles, except the caller. Members  who may only fill forms can then see the form. Each role has a name, an account, and a sequence number that  sets the turn. Roles with the same number are filled in parallel, and different numbers make a queue. The call  replaces the whole set of roles. In a virtual data room, an empty role list resets a stopped filling and  deletes the assignment. Elsewhere, or before a stop, an empty list returns 403. The call  reads the form id only from `formId` in the body. Send the same value in the route. The form must be a PDF in  a room. Requires the right to start or reset the filling, which a room manager and a content creator have.  Other callers get 403. The call changes data. Do not repeat it. In a virtual data room, a repeated call  returns 403. In a form-filling room, each call notifies the users in the roles again. If `roles` is missing,  the call returns 400. If the form does not exist, the call returns 403. To read the stored roles, use  `GET api/2.0/files/file/{fileId}/formroles`.
         * @summary Save form role mapping
         * @param {FilesApiSaveFormRoleMappingRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveFormRoleMapping operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-form-role-mapping/
         * @throws {RequiredError}
         */
        saveFormRoleMapping(requestParameters: FilesApiSaveFormRoleMappingRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.saveFormRoleMapping(requestParameters.fileId, requestParameters.saveFormRoleMappingDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns the Custom Filter mode of a spreadsheet on or off and returns the file. In this mode, the sorting and  filters of one user are visible only to that user. With the mode off, all users share the filters again.  Turning it on removes other users from the editing session. Requires the right to use the mode, which a room  manager has. Other callers get 403, including read-only access. Only the user who turned the mode on, a room  manager, or a DocSpace admin can turn it off. Other users get 403. The call  changes data, and you can repeat it with the same body. If the format does not support the mode, the call  returns 400. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.
         * @summary Set the Custom Filter editing mode
         * @param {FilesApiSetCustomFilterTagRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setCustomFilterTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-custom-filter-tag/
         * @throws {RequiredError}
         */
        setCustomFilterTag(requestParameters: FilesApiSetCustomFilterTagRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.setCustomFilterTag(requestParameters.fileId, requestParameters.customFilterRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Stores the file keys that let the named users open a file of an end-to-end encrypted private room. Each entry  names the account, the public key, and the key encrypted with it. So the portal never gets the plain key. Before  the call, encrypt the key for each recipient with the public key from `GET  api/2.0/files/file/{fileId}/publickeys`. The call replaces the keys of the named accounts and keeps all other  keys. Requires read access to the file and the right to create content in the room. Other callers get 403. The  call changes data. You can repeat it with the same body. A missing file or one outside a private room also  returns 403. If `fileId` is neither a number nor the id of a third-party file, the call returns 404. A recipient  may also be a working external link that covers the file. Take its id and public key from the `isLink` entries  of `GET api/2.0/privacyroom/{roomId}/access`. The call skips other recipients without read access to the file,  and links of other items or revoked links. It returns them in `skippedUserIds`. To read the keys, use `GET  api/2.0/files/{fileId}/access`.
         * @summary Set file encryption information
         * @param {FilesApiSetEncryptionInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setEncryptionInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-encryption-info/
         * @throws {RequiredError}
         */
        setEncryptionInfo(requestParameters: FilesApiSetEncryptionInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileKeysWrittenWrapper> {
            return localVarFp.setEncryptionInfo(requestParameters.fileId, requestParameters.accessRequestKeyDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates an external link of a file, or changes or revokes one, and returns the link. The value of `linkId`  decides the action. An unused id, including the empty one, creates a link. The id of an existing link changes  that link. The call applies every field each time, so a field that you leave out goes back to its default. An  `access` of `None` revokes the link, and the call returns an empty body. A later read does not create a revoked  primary link again. With `primary=true`, the link becomes the primary link of the file. For a PDF form in a  form-filling room, `FillForms` and `None` change the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data. Do not repeat a call with an empty  `linkId`. Each such call creates another link. With any other `linkId`, you can repeat it with the same body.  The call returns 403 if links to this file cannot have this access level, or the link limit is reached. It also  returns 403 if the portal settings for external links forbid the change. It returns 400 if the password does not  meet the password policy or `expirationDate` is over 10 years ahead. A past `expirationDate` leaves the date of  the link as it is. If no file has this id, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. A  change of a link may leave them out. It may send only `linkSecretWraps`, to add a manager\'s wrap of the link\'s  secret. A new password sends a new `linkPrivateKeyEnc` and `linkProofHash` with the same `linkPublicKey`. Such a  link reads only and takes `passwordRequired` instead of `password`. A new link without `passwordRequired` asks  for a password. A changed link keeps its value, and only new key fields may change it. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers set and revoke  links. Other callers get 403. A new such link without key fields also returns 403. One with other access or with  `denyDownload` also returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such  links are closed while the portal setting for them or the encrypted rooms app is off. An archived room and a  Virtual Data Room that restricts downloading also close them. Then setting a link returns 403. Revoking returns  403 too in an archived room and while the app is off. It returns 400 if `linkPublicKey` or `linkProofHash` is  not base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also  returns 400. A wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400. A  new `linkId` that belongs to a user, a group, or another link also returns 400. A changed link with another  `linkPublicKey` also returns 400. A changed `passwordRequired` without new key fields also returns 400. A change  that meets a revocation of the link under way returns 404. A change sent after the revocation sets a new link  under that id.
         * @summary Set a file external link
         * @param {FilesApiSetFileExternalLinkRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFileExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-external-link/
         * @throws {RequiredError}
         */
        setFileExternalLink(requestParameters: FilesApiSetFileExternalLinkRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareWrapper> {
            return localVarFp.setFileExternalLink(requestParameters.id, requestParameters.fileLinkRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Moves a file to a position in its folder and returns the file with its new `order`. Positions start at 1. The  call shifts the file at that position and all files after it, so the folder has no gaps. A position past the  end puts the file last. In a dotted path such as `1.2.3`, the call reads only the last part. The order matters  only in rooms with indexed contents. Elsewhere, the call stores it, but nothing uses it. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. If  no file has this id, the call returns 404. If `order` is below 1 or is not a number, the call returns 400. To  move several items, use `PUT api/2.0/files/order`.  Raises the `file.updated` webhook when the order changes.
         * @summary Set file order
         * @param {FilesApiSetFileOrderRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFileOrder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-order/
         * @throws {RequiredError}
         */
        setFileOrder(requestParameters: FilesApiSetFileOrderRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.setFileOrder(requestParameters.fileId, requestParameters.orderRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Moves several files and folders to new positions and returns the moved entries with their positions. Each item  of `items` names an entry, its type, and its position from 1. In a dotted path such as `1.2.3`, the call reads  only the last part. The call applies the items one by one in the sent order, and each item shifts its  neighbors. So the result depends on the order of `items`. Requires the right to manage the room of every  entry, which a room manager has. Other callers get 403. An entry outside a room also returns 403. The call  changes data, and you can repeat it with the same body. The request is not one transaction. If an item fails,  the items before it stay moved. The order matters only in rooms with indexed contents. If an entry does not  exist or has the wrong `entryType`, the call returns 404. If an `order` is below 1 or is not a number, the  call returns 400. For one file, use `PUT api/2.0/files/{fileId}/order`.  Raises the `folder.updated` webhook for every folder in the list whose order changes. Raises the `file.updated` webhook for every file in the list whose order changes.
         * @summary Set order of files
         * @param {FilesApiSetFilesOrderRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFilesOrder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-files-order/
         * @throws {RequiredError}
         */
        setFilesOrder(requestParameters: FilesApiSetFilesOrderRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileEntryArrayWrapper> {
            return localVarFp.setFilesOrder(requestParameters.ordersRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Reports which fields of the original PDF form of a form-filling room the user renamed in the editor since it opened  `version`, told apart by the field ids the editor keeps. The editor sends it while editing, only when  `GET api/2.0/files/file/{fileId}/openedit` returns `trackFormFieldChanges` true. The caller  needs the right to edit the form; once its filling is started, a content creator keeps it only for a form they  created or started. A report replaces the previous one of the same `sessionId`, even after a forcesave, and one  whose `sequence` is not above the last of that session is dropped, so a repeated or late call is harmless; give  every editor tab its own `sessionId`. A field left out of `renames` kept its key. When the editor saves the  version, a renamed field keeps its earlier answers under its new name in the forms database and the spreadsheet  report. Ignored, still with 200: a `version` the form does not have yet, a compared one older than the last  earlier version with responses, a new session past 20 of one user on one version, a report past the renames the  form can keep. With Document Server Community Edition the call is refused with 403.
         * @summary Report renamed form fields
         * @param {FilesApiSetFormFieldChangesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFormFieldChanges operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-form-field-changes/
         * @throws {RequiredError}
         */
        setFormFieldChanges(requestParameters: FilesApiSetFormFieldChangesRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.setFormFieldChanges(requestParameters.fileId, requestParameters.setFormFieldChangesRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Opens an editing session on the file and returns its document key. An editor app passes this key to the document  service to join co-editing of this revision. While the session lasts, nobody can delete or move the file. With  `editingAlone` false, the portal asks the document service to track the document. The caller then needs the  right to edit, review, comment, fill forms, or edit filters. With `editingAlone` true, the caller claims the  file alone. If anybody already edits the file, the call returns 403. Requires editing access to the file. Other  callers get 403. With `editingAlone` true, an anonymous caller without editing access gets 401. The call changes  data, but not the document. While the session lasts, a repeated call with `editingAlone` true returns 403. That  call also deletes the portal\'s record of every editing session of the file. With `editingAlone` false, each call  returns the same key until the file gets a new version. A version from an autosave keeps the key. The call also  returns 403 if the file is locked or in Trash, or if the document service rejects tracking. If the file does not  exist, it returns 404. With `editingAlone` false, a format that the editors cannot open returns 415. To keep the  session alive, call `GET api/2.0/files/file/{fileId}/trackeditfile`. To end it, call that operation with  `isFinish` true.
         * @summary Open an editing session
         * @param {FilesApiStartEditFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-edit-file/
         * @throws {RequiredError}
         */
        startEditFile(requestParameters: FilesApiStartEditFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.startEditFile(requestParameters.fileId, requestParameters.startEditRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts filling of a PDF form in a form-filling room and returns the form. The portal saves the room, the  title, the starting account, and the original form id on the file. The portal then collects later submissions  for this form. For any other file, the call changes nothing and returns the file. A caller who cannot read the  file gets 403, whatever the file is. Requires a role in the room other than `FillForms`, or the right to edit  the room. Other callers get 403. The call changes data, and you can repeat it. A repeated call makes the caller  the starting account and takes the title from the current file name. The call also returns 403 for an encrypted  file. If the file does not exist, the call returns 404. To build a spreadsheet of the submitted answers, use  `POST api/2.0/files/file/{fileId}/xlsx`.
         * @summary Start filling a form
         * @param {FilesApiStartFillingFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startFillingFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-filling-file/
         * @throws {RequiredError}
         */
        startFillingFile(requestParameters: FilesApiStartFillingFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.startFillingFile(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Adds one file to the favorites of the calling account, or deletes it from them. If `favorite` is `true`, the  call adds the mark. If it is `false` or missing, the call deletes the mark. Other users do not see the mark,  and the file stays where it is. Any signed-in user can call it. Although this is a GET, the call changes data.  You can repeat it with the same value. The call skips an unknown file and a file without read access. It never  marks an encrypted file of a private room. It returns the value of `favorite` even when it changes nothing. To  see the result, use `GET api/2.0/files/@favorites`. A marked file in the trash is not listed there until it is  restored. To change the marks of several files and folders, use `POST api/2.0/files/favorites` or  `DELETE api/2.0/files/favorites`. If a string id points to a storage account that is not connected, the call  returns 400. It also returns 400 if `favorite` is not a boolean. If a string id names an unknown storage type,  the call returns 404.
         * @summary Set the file favorite status
         * @param {FilesApiToggleFileFavoriteRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for toggleFileFavorite operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/toggle-file-favorite/
         * @throws {RequiredError}
         */
        toggleFileFavorite(requestParameters: FilesApiToggleFileFavoriteRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.toggleFileFavorite(requestParameters.fileId, requestParameters.favorite, options).then((request) => request(axios, basePath));
        },
        /**
         * Keeps an editing session on the file alive, or ends it. An editor app calls it repeatedly while a document is  open. Pass in `docKeyForTrack` the key that `POST api/2.0/files/file/{fileId}/startedit` returned. If the key  matches neither the current revision nor the edited one, the call returns 403. The call tracks each `tabId`  separately, so several tabs and users can edit one file. With `isFinish` false, the call refreshes the entry,  and the file stays marked as edited. With `isFinish` true, the call deletes the entry of this tab. A refresh  requires the right to edit, review, comment, fill forms, or edit filters. Other callers get 403. An  anonymous caller needs an external link. Without a link, it gets 401. A refresh through a link that does not  allow editing also returns 401. The call changes data of the session, not the document. You can repeat it. On  success, `key` is true and `value` is empty. A failure returns an error code, not a false `key`. If the file  does not exist, the call returns 404. A refresh of a file that another user locked returns 403.
         * @summary Track an editing session
         * @param {FilesApiTrackEditFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for trackEditFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/track-edit-file/
         * @throws {RequiredError}
         */
        trackEditFile(requestParameters: FilesApiTrackEditFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<ItemKeyValuePairBooleanStringWrapper> {
            return localVarFp.trackEditFile(requestParameters.fileId, requestParameters.tabId, requestParameters.docKeyForTrack, requestParameters.isFinish, options).then((request) => request(axios, basePath));
        },
        /**
         * Renames a file, restores one of its versions, or both, and returns the file. A non-empty `title` renames the  file but keeps the stored extension. So a rename cannot change the format. An empty `title` keeps the name. A  `lastVersion` above 0 restores that version as `POST api/2.0/files/file/{fileId}/restoreversion` does. With  both fields empty, the call only reads the file. Requires editing access to the file. Other callers get 403,  including a DocSpace admin who is not a room member. Renaming the file of another user also requires the room  manager role. A content creator can rename their own files. An anonymous caller without an external link  gets 401. The call changes data. You can repeat a rename with the same body, but each restore adds a version.  In Dropbox, SharePoint, and WebDAV storages, a rename changes the file id. A repeat then needs the new id from  the response. A rename marks the file as new for the other users who can read it. If `lastVersion` is the  current version, the call returns 400. A `lastVersion` above the current one copies the current version. If  the file or `lastVersion` does not exist, the call returns 404. For  a caller who may only fill forms, a form whose filling has not started also returns 404. If the restore  exceeds the room or user storage quota, the call returns 402. A file that another user locked also returns 403.  If the file is in a full connected storage other than SharePoint, the call can return 400. The user has to free  up space there first.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook for a rename that takes effect, and again for a switch to `lastVersion`.
         * @summary Update a file
         * @param {FilesApiUpdateFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file/
         * @throws {RequiredError}
         */
        updateFile(requestParameters: FilesApiUpdateFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper> {
            return localVarFp.updateFile(requestParameters.fileId, requestParameters.updateFileRequest, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for addFileToRecent operation in FilesApi.
 * @export
 * @interface FilesApiAddFileToRecentRequest
 */
export interface FilesApiAddFileToRecentRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiAddFileToRecent
     */
    readonly fileId: number | string
}

/**
 * Request parameters for addTemplates operation in FilesApi.
 * @export
 * @interface FilesApiAddTemplatesRequest
 */
export interface FilesApiAddTemplatesRequest {
    /**
     * 
     * @type {TemplatesRequestDto}
     * @memberof FilesApiAddTemplates
     */
    readonly templatesRequestDto?: TemplatesRequestDto
}

/**
 * Request parameters for changeVersionHistory operation in FilesApi.
 * @export
 * @interface FilesApiChangeVersionHistoryRequest
 */
export interface FilesApiChangeVersionHistoryRequest {
    /**
     * The file whose version history is changed.
     * @type {number | string}
     * @memberof FilesApiChangeVersionHistory
     */
    readonly fileId: number | string

    /**
     * The change to make to the revision group.
     * @type {ChangeHistoryRequest}
     * @memberof FilesApiChangeVersionHistory
     */
    readonly changeHistoryRequest: ChangeHistoryRequest
}

/**
 * Request parameters for checkFillFormDraft operation in FilesApi.
 * @export
 * @interface FilesApiCheckFillFormDraftRequest
 */
export interface FilesApiCheckFillFormDraftRequest {
    /**
     * The identifier of the PDF form to open, as it is returned by a room listing such as  `GET api/2.0/files/{folderId}`. The identifier of an already created draft is accepted here as well.
     * @type {number | string}
     * @memberof FilesApiCheckFillFormDraft
     */
    readonly fileId: number | string

    /**
     * The revision of the form to open and what the caller intends to do with it.
     * @type {CheckFillFormDraftRequest}
     * @memberof FilesApiCheckFillFormDraft
     */
    readonly checkFillFormDraftRequest: CheckFillFormDraftRequest
}

/**
 * Request parameters for copyFileAs operation in FilesApi.
 * @export
 * @interface FilesApiCopyFileAsRequest
 */
export interface FilesApiCopyFileAsRequest {
    /**
     * The file to copy.
     * @type {number | string}
     * @memberof FilesApiCopyFileAs
     */
    readonly fileId: number | string

    /**
     * The title, the destination and the conversion options of the copy.
     * @type {CopyAsRequest}
     * @memberof FilesApiCopyFileAs
     */
    readonly copyAsRequest: CopyAsRequest
}

/**
 * Request parameters for createEditSession operation in FilesApi.
 * @export
 * @interface FilesApiCreateEditSessionRequest
 */
export interface FilesApiCreateEditSessionRequest {
    /**
     * The file whose content the session will replace; take the id from a folder listing or from the file itself.
     * @type {number | string}
     * @memberof FilesApiCreateEditSession
     */
    readonly fileId: number | string

    /**
     * The number of bytes the new content will take. It is checked against the portal limit for chunked uploads  before the session opens, and a session left at 0 takes the whole content in a single part.
     * @type {number}
     * @memberof FilesApiCreateEditSession
     */
    readonly fileSize?: number
}

/**
 * Request parameters for createFile operation in FilesApi.
 * @export
 * @interface FilesApiCreateFileRequest
 */
export interface FilesApiCreateFileRequest {
    /**
     * The folder the file is created in.
     * @type {number | string}
     * @memberof FilesApiCreateFile
     */
    readonly folderId: number | string

    /**
     * The title of the new file and the source of its content.
     * @type {CreateFileRequest}
     * @memberof FilesApiCreateFile
     */
    readonly createFileRequest: CreateFileRequest
}

/**
 * Request parameters for createFileInMyDocuments operation in FilesApi.
 * @export
 * @interface FilesApiCreateFileInMyDocumentsRequest
 */
export interface FilesApiCreateFileInMyDocumentsRequest {
    /**
     * 
     * @type {CreateFileRequest}
     * @memberof FilesApiCreateFileInMyDocuments
     */
    readonly createFileRequest?: CreateFileRequest
}

/**
 * Request parameters for createFilePrimaryExternalLink operation in FilesApi.
 * @export
 * @interface FilesApiCreateFilePrimaryExternalLinkRequest
 */
export interface FilesApiCreateFilePrimaryExternalLinkRequest {
    /**
     * The file the link points at.
     * @type {number | string}
     * @memberof FilesApiCreateFilePrimaryExternalLink
     */
    readonly id: number | string

    /**
     * The settings of the link. They are applied in full, so a field left out is reset rather than kept.
     * @type {FileLinkRequest}
     * @memberof FilesApiCreateFilePrimaryExternalLink
     */
    readonly fileLinkRequest: FileLinkRequest
}

/**
 * Request parameters for createHtmlFile operation in FilesApi.
 * @export
 * @interface FilesApiCreateHtmlFileRequest
 */
export interface FilesApiCreateHtmlFileRequest {
    /**
     * The folder the file is created in.
     * @type {number | string}
     * @memberof FilesApiCreateHtmlFile
     */
    readonly folderId: number | string

    /**
     * The title, the content and the collision behaviour of the new file.
     * @type {CreateTextOrHtmlFileRequest}
     * @memberof FilesApiCreateHtmlFile
     */
    readonly createTextOrHtmlFileRequest: CreateTextOrHtmlFileRequest
}

/**
 * Request parameters for createHtmlFileInMyDocuments operation in FilesApi.
 * @export
 * @interface FilesApiCreateHtmlFileInMyDocumentsRequest
 */
export interface FilesApiCreateHtmlFileInMyDocumentsRequest {
    /**
     * 
     * @type {CreateTextOrHtmlFileRequest}
     * @memberof FilesApiCreateHtmlFileInMyDocuments
     */
    readonly createTextOrHtmlFileRequest?: CreateTextOrHtmlFileRequest
}

/**
 * Request parameters for createTextFile operation in FilesApi.
 * @export
 * @interface FilesApiCreateTextFileRequest
 */
export interface FilesApiCreateTextFileRequest {
    /**
     * The folder the file is created in.
     * @type {number | string}
     * @memberof FilesApiCreateTextFile
     */
    readonly folderId: number | string

    /**
     * The title, the content and the collision behaviour of the new file.
     * @type {CreateTextOrHtmlFileRequest}
     * @memberof FilesApiCreateTextFile
     */
    readonly createTextOrHtmlFileRequest: CreateTextOrHtmlFileRequest
}

/**
 * Request parameters for createTextFileInMyDocuments operation in FilesApi.
 * @export
 * @interface FilesApiCreateTextFileInMyDocumentsRequest
 */
export interface FilesApiCreateTextFileInMyDocumentsRequest {
    /**
     * 
     * @type {CreateTextOrHtmlFileRequest}
     * @memberof FilesApiCreateTextFileInMyDocuments
     */
    readonly createTextOrHtmlFileRequest?: CreateTextOrHtmlFileRequest
}

/**
 * Request parameters for createThumbnails operation in FilesApi.
 * @export
 * @interface FilesApiCreateThumbnailsRequest
 */
export interface FilesApiCreateThumbnailsRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof FilesApiCreateThumbnails
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for deleteFile operation in FilesApi.
 * @export
 * @interface FilesApiDeleteFileRequest
 */
export interface FilesApiDeleteFileRequest {
    /**
     * The file to delete.
     * @type {number | string}
     * @memberof FilesApiDeleteFile
     */
    readonly fileId: number | string

    /**
     * When and how the file is deleted.
     * @type {DeleteFileRequest}
     * @memberof FilesApiDeleteFile
     */
    readonly deleteFileRequest: DeleteFileRequest

    /**
     * Which operations the answer carries: `true` returns the operation this call started and nothing else, `false`  returns every operation of the same kind that the caller has running or unread. When nothing was queued, which  happens for an empty selection, `true` falls back to the full list.
     * @type {boolean}
     * @memberof FilesApiDeleteFile
     */
    readonly returnSingleOperation?: boolean
}

/**
 * Request parameters for deleteRecent operation in FilesApi.
 * @export
 * @interface FilesApiDeleteRecentRequest
 */
export interface FilesApiDeleteRecentRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof FilesApiDeleteRecent
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for deleteTemplates operation in FilesApi.
 * @export
 * @interface FilesApiDeleteTemplatesRequest
 */
export interface FilesApiDeleteTemplatesRequest {
    /**
     * The files to take off the template list, by id; this array is the whole request body. Only a file stored in  the portal itself can be a template, which is why an id here is always numeric.
     * @type {Array<number>}
     * @memberof FilesApiDeleteTemplates
     */
    readonly deleteTemplateFilesRequestDto?: Array<number>
}

/**
 * Request parameters for generateXlsx operation in FilesApi.
 * @export
 * @interface FilesApiGenerateXlsxRequest
 */
export interface FilesApiGenerateXlsxRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number}
     * @memberof FilesApiGenerateXlsx
     */
    readonly fileId: number
}

/**
 * Request parameters for getAllFormRoles operation in FilesApi.
 * @export
 * @interface FilesApiGetAllFormRolesRequest
 */
export interface FilesApiGetAllFormRolesRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetAllFormRoles
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getEditDiffUrl operation in FilesApi.
 * @export
 * @interface FilesApiGetEditDiffUrlRequest
 */
export interface FilesApiGetEditDiffUrlRequest {
    /**
     * The file whose changes are read.
     * @type {number | string}
     * @memberof FilesApiGetEditDiffUrl
     */
    readonly fileId: number | string

    /**
     * The version to show the changes of, as reported by `GET api/2.0/files/file/{fileId}/edit/history`; 0 means the  current version.
     * @type {number}
     * @memberof FilesApiGetEditDiffUrl
     */
    readonly version?: number
}

/**
 * Request parameters for getEditHistory operation in FilesApi.
 * @export
 * @interface FilesApiGetEditHistoryRequest
 */
export interface FilesApiGetEditHistoryRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetEditHistory
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getEncryptionInfo operation in FilesApi.
 * @export
 * @interface FilesApiGetEncryptionInfoRequest
 */
export interface FilesApiGetEncryptionInfoRequest {
    /**
     * The file whose encryption keys are read. Only a file in an end-to-end encrypted              private room has any.
     * @type {number | string}
     * @memberof FilesApiGetEncryptionInfo
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getFileHistory operation in FilesApi.
 * @export
 * @interface FilesApiGetFileHistoryRequest
 */
export interface FilesApiGetFileHistoryRequest {
    /**
     * The file whose activity log is read; only files stored in the portal itself have one.
     * @type {number}
     * @memberof FilesApiGetFileHistory
     */
    readonly fileId: number

    /**
     * The earliest moment an entry may have, read in the time zone of the portal; left out, the log starts at the  oldest entry the portal still keeps.
     * @type {string}
     * @memberof FilesApiGetFileHistory
     */
    readonly fromDate?: string

    /**
     * The latest moment an entry may have, read in the time zone of the portal; left out, the log ends at the newest  entry.
     * @type {string}
     * @memberof FilesApiGetFileHistory
     */
    readonly toDate?: string

    /**
     * How many entries one page holds. The number of entries that match the query is reported in the response  headers, not in the body.
     * @type {number}
     * @memberof FilesApiGetFileHistory
     */
    readonly count?: number

    /**
     * How many entries to skip before the page begins, counted from the newest one, so pages are taken by adding the  page size to it.
     * @type {number}
     * @memberof FilesApiGetFileHistory
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getFileInfo operation in FilesApi.
 * @export
 * @interface FilesApiGetFileInfoRequest
 */
export interface FilesApiGetFileInfoRequest {
    /**
     * The file to read.
     * @type {number | string}
     * @memberof FilesApiGetFileInfo
     */
    readonly fileId: number | string

    /**
     * The version to read, as reported by `GET api/2.0/files/file/{fileId}/history`; -1, the default, reads the  current version.
     * @type {number}
     * @memberof FilesApiGetFileInfo
     */
    readonly version?: number
}

/**
 * Request parameters for getFileLinks operation in FilesApi.
 * @export
 * @interface FilesApiGetFileLinksRequest
 */
export interface FilesApiGetFileLinksRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetFileLinks
     */
    readonly id: number | string

    /**
     * How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
     * @type {number}
     * @memberof FilesApiGetFileLinks
     */
    readonly count?: number

    /**
     * How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
     * @type {number}
     * @memberof FilesApiGetFileLinks
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getFilePrimaryExternalLink operation in FilesApi.
 * @export
 * @interface FilesApiGetFilePrimaryExternalLinkRequest
 */
export interface FilesApiGetFilePrimaryExternalLinkRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetFilePrimaryExternalLink
     */
    readonly id: number | string

    /**
     * How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
     * @type {number}
     * @memberof FilesApiGetFilePrimaryExternalLink
     */
    readonly count?: number

    /**
     * How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
     * @type {number}
     * @memberof FilesApiGetFilePrimaryExternalLink
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getFileVersionInfo operation in FilesApi.
 * @export
 * @interface FilesApiGetFileVersionInfoRequest
 */
export interface FilesApiGetFileVersionInfoRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetFileVersionInfo
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getFillResult operation in FilesApi.
 * @export
 * @interface FilesApiGetFillResultRequest
 */
export interface FilesApiGetFillResultRequest {
    /**
     * The identifier of the finished filling session, the value the document service reports when the filling ends.  The portal remembers it only for a while afterwards, so an older session is answered as not found.
     * @type {string}
     * @memberof FilesApiGetFillResult
     */
    readonly fillingSessionId?: string
}

/**
 * Request parameters for getFormSubmissions operation in FilesApi.
 * @export
 * @interface FilesApiGetFormSubmissionsRequest
 */
export interface FilesApiGetFormSubmissionsRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number}
     * @memberof FilesApiGetFormSubmissions
     */
    readonly fileId: number
}

/**
 * Request parameters for getPresignedFileUri operation in FilesApi.
 * @export
 * @interface FilesApiGetPresignedFileUriRequest
 */
export interface FilesApiGetPresignedFileUriRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetPresignedFileUri
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getPresignedUri operation in FilesApi.
 * @export
 * @interface FilesApiGetPresignedUriRequest
 */
export interface FilesApiGetPresignedUriRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetPresignedUri
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getProtectedFileUsers operation in FilesApi.
 * @export
 * @interface FilesApiGetProtectedFileUsersRequest
 */
export interface FilesApiGetProtectedFileUsersRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiGetProtectedFileUsers
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getReferenceData operation in FilesApi.
 * @export
 * @interface FilesApiGetReferenceDataRequest
 */
export interface FilesApiGetReferenceDataRequest {
    /**
     * 
     * @type {GetReferenceDataDto}
     * @memberof FilesApiGetReferenceData
     */
    readonly getReferenceDataDto?: GetReferenceDataDto
}

/**
 * Request parameters for getXlsx operation in FilesApi.
 * @export
 * @interface FilesApiGetXlsxRequest
 */
export interface FilesApiGetXlsxRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number}
     * @memberof FilesApiGetXlsx
     */
    readonly fileId: number
}

/**
 * Request parameters for isFormPDF operation in FilesApi.
 * @export
 * @interface FilesApiIsFormPDFRequest
 */
export interface FilesApiIsFormPDFRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiIsFormPDF
     */
    readonly fileId: number | string
}

/**
 * Request parameters for lockFile operation in FilesApi.
 * @export
 * @interface FilesApiLockFileRequest
 */
export interface FilesApiLockFileRequest {
    /**
     * The file to lock or unlock.
     * @type {number | string}
     * @memberof FilesApiLockFile
     */
    readonly fileId: number | string

    /**
     * The lock state to reach.
     * @type {LockFileRequest}
     * @memberof FilesApiLockFile
     */
    readonly lockFileRequest: LockFileRequest
}

/**
 * Request parameters for manageFormFilling operation in FilesApi.
 * @export
 * @interface FilesApiManageFormFillingRequest
 */
export interface FilesApiManageFormFillingRequest {
    /**
     * The form the action applies to. Send the same value as the `formId` of the request body, which is the one the handler reads.
     * @type {string}
     * @memberof FilesApiManageFormFilling
     */
    readonly fileId: string

    /**
     * 
     * @type {ManageFormFillingDto}
     * @memberof FilesApiManageFormFilling
     */
    readonly manageFormFillingDto?: ManageFormFillingDto
}

/**
 * Request parameters for openEditFile operation in FilesApi.
 * @export
 * @interface FilesApiOpenEditFileRequest
 */
export interface FilesApiOpenEditFileRequest {
    /**
     * The file the editor configuration is built for. Take the id from a folder listing such as  `GET api/2.0/files/{folderId}`.
     * @type {number | string}
     * @memberof FilesApiOpenEditFile
     */
    readonly fileId: number | string

    /**
     * Which entry of the file history to open, numbered the way the file versions are. Left out, the current  revision is opened; naming a version requires access to the history of the file.
     * @type {number}
     * @memberof FilesApiOpenEditFile
     */
    readonly version?: number

    /**
     * Asks for a read-only configuration. Left off, the configuration is built for editing as far as the caller\'s  rights and the room the file lies in allow.
     * @type {boolean}
     * @memberof FilesApiOpenEditFile
     */
    readonly view?: boolean

    /**
     * Which editor layout the configuration is built for: the full desktop interface, the reduced mobile one, or the  embedded viewer meant to be framed inside another page.
     * @type {EditorType}
     * @memberof FilesApiOpenEditFile
     */
    readonly editorType?: EditorType

    /**
     * Asks for editing rather than viewing; the room the file lies in may still turn the request into viewing or  into filling.
     * @type {boolean}
     * @memberof FilesApiOpenEditFile
     */
    readonly edit?: boolean

    /**
     * Asks for a PDF form to open for filling out rather than for editing. It has no effect on a file that is not a  form.
     * @type {boolean}
     * @memberof FilesApiOpenEditFile
     */
    readonly fill?: boolean
}

/**
 * Request parameters for restoreFileVersion operation in FilesApi.
 * @export
 * @interface FilesApiRestoreFileVersionRequest
 */
export interface FilesApiRestoreFileVersionRequest {
    /**
     * The file whose version is restored.
     * @type {number | string}
     * @memberof FilesApiRestoreFileVersion
     */
    readonly fileId: number | string

    /**
     * The version to restore, as reported by `GET api/2.0/files/file/{fileId}/edit/history`. It has to name an  existing version that is not the current one.
     * @type {number}
     * @memberof FilesApiRestoreFileVersion
     */
    readonly version?: number

    /**
     * The address the content of the new version is fetched from instead of the stored version, which is how the  document service hands back a document with a set of changes rolled back; left out, the stored version is  used.
     * @type {string}
     * @memberof FilesApiRestoreFileVersion
     */
    readonly url?: string
}

/**
 * Request parameters for saveEditingFileFromForm operation in FilesApi.
 * @export
 * @interface FilesApiSaveEditingFileFromFormRequest
 */
export interface FilesApiSaveEditingFileFromFormRequest {
    /**
     * The file whose content is replaced. The submitted content is written onto this file, so it has to be the file  the editing session was opened on rather than a copy of it.
     * @type {number | string}
     * @memberof FilesApiSaveEditingFileFromForm
     */
    readonly fileId: number | string

    /**
     * An address the document service saved the document at. This operation does not fetch the content from it - the  content always comes from the request body - and reads it only for the extension, when no file extension is  given.
     * @type {string}
     * @memberof FilesApiSaveEditingFileFromForm
     */
    readonly downloadUri?: string

    /**
     * The format the submitted content is in, with the leading dot, as in `.docx`. When it differs from the format  the file is stored in, the portal converts the content before saving it. Left empty, the extension is read off  the download address, and failing that the stored format is assumed.
     * @type {string}
     * @memberof FilesApiSaveEditingFileFromForm
     */
    readonly fileExtension?: string

    /**
     * The edited content, sent as the `File` part of a `multipart/form-data` body. When the part is missing the raw  request body is saved as the content instead, so an empty body empties the file.
     * @type {File}
     * @memberof FilesApiSaveEditingFileFromForm
     */
    readonly file?: File

    /**
     * Records the write as an editor autosave: the file keeps its running editing session and the previous autosave  revision is overwritten. Left off, the write closes the solo editing session, is refused while somebody else  has the file open, and adds a version to the history.
     * @type {boolean}
     * @memberof FilesApiSaveEditingFileFromForm
     */
    readonly forcesave?: boolean
}

/**
 * Request parameters for saveFileAsPdf operation in FilesApi.
 * @export
 * @interface FilesApiSaveFileAsPdfRequest
 */
export interface FilesApiSaveFileAsPdfRequest {
    /**
     * The file to convert; it is left untouched.
     * @type {number | string}
     * @memberof FilesApiSaveFileAsPdf
     */
    readonly id: number | string

    /**
     * The destination folder and the name of the PDF.
     * @type {SaveAsPdfRequest | ThirdPartySaveAsPdfRequest}
     * @memberof FilesApiSaveFileAsPdf
     */
    readonly saveAsPdfRequest: SaveAsPdfRequest | ThirdPartySaveAsPdfRequest
}

/**
 * Request parameters for saveFormRoleMapping operation in FilesApi.
 * @export
 * @interface FilesApiSaveFormRoleMappingRequest
 */
export interface FilesApiSaveFormRoleMappingRequest {
    /**
     * The form the role mapping belongs to. Send the same value as the `formId` of the request body, which is the one the handler reads.
     * @type {string}
     * @memberof FilesApiSaveFormRoleMapping
     */
    readonly fileId: string

    /**
     * 
     * @type {SaveFormRoleMappingDto}
     * @memberof FilesApiSaveFormRoleMapping
     */
    readonly saveFormRoleMappingDto?: SaveFormRoleMappingDto
}

/**
 * Request parameters for setCustomFilterTag operation in FilesApi.
 * @export
 * @interface FilesApiSetCustomFilterTagRequest
 */
export interface FilesApiSetCustomFilterTagRequest {
    /**
     * The spreadsheet whose Custom Filter mode is switched.
     * @type {number | string}
     * @memberof FilesApiSetCustomFilterTag
     */
    readonly fileId: number | string

    /**
     * The Custom Filter state to reach.
     * @type {CustomFilterRequest}
     * @memberof FilesApiSetCustomFilterTag
     */
    readonly customFilterRequest: CustomFilterRequest
}

/**
 * Request parameters for setEncryptionInfo operation in FilesApi.
 * @export
 * @interface FilesApiSetEncryptionInfoRequest
 */
export interface FilesApiSetEncryptionInfoRequest {
    /**
     * The file the keys are issued for; it has to lie in a private room.
     * @type {number | string}
     * @memberof FilesApiSetEncryptionInfo
     */
    readonly fileId: number | string

    /**
     * One key per account that is to open the file. The keys of the accounts named here are replaced and the keys of  everybody else are left as they are, so sending no entry for a person does not revoke that person\'s key.
     * @type {Array<AccessRequestKeyDto>}
     * @memberof FilesApiSetEncryptionInfo
     */
    readonly accessRequestKeyDto?: Array<AccessRequestKeyDto>
}

/**
 * Request parameters for setFileExternalLink operation in FilesApi.
 * @export
 * @interface FilesApiSetFileExternalLinkRequest
 */
export interface FilesApiSetFileExternalLinkRequest {
    /**
     * The file the link points at.
     * @type {number | string}
     * @memberof FilesApiSetFileExternalLink
     */
    readonly id: number | string

    /**
     * The settings of the link. They are applied in full, so a field left out is reset rather than kept.
     * @type {FileLinkRequest}
     * @memberof FilesApiSetFileExternalLink
     */
    readonly fileLinkRequest: FileLinkRequest
}

/**
 * Request parameters for setFileOrder operation in FilesApi.
 * @export
 * @interface FilesApiSetFileOrderRequest
 */
export interface FilesApiSetFileOrderRequest {
    /**
     * The file to move.
     * @type {number | string}
     * @memberof FilesApiSetFileOrder
     */
    readonly fileId: number | string

    /**
     * The position the file is to take.
     * @type {OrderRequestDto}
     * @memberof FilesApiSetFileOrder
     */
    readonly orderRequestDto?: OrderRequestDto
}

/**
 * Request parameters for setFilesOrder operation in FilesApi.
 * @export
 * @interface FilesApiSetFilesOrderRequest
 */
export interface FilesApiSetFilesOrderRequest {
    /**
     * 
     * @type {OrdersRequestDto}
     * @memberof FilesApiSetFilesOrder
     */
    readonly ordersRequestDto?: OrdersRequestDto
}

/**
 * Request parameters for setFormFieldChanges operation in FilesApi.
 * @export
 * @interface FilesApiSetFormFieldChangesRequest
 */
export interface FilesApiSetFormFieldChangesRequest {
    /**
     * The PDF form open in the editor: the original form of a form-filling room.
     * @type {number}
     * @memberof FilesApiSetFormFieldChanges
     */
    readonly fileId: number

    /**
     * The changed keys.
     * @type {SetFormFieldChangesRequest}
     * @memberof FilesApiSetFormFieldChanges
     */
    readonly setFormFieldChangesRequest: SetFormFieldChangesRequest
}

/**
 * Request parameters for startEditFile operation in FilesApi.
 * @export
 * @interface FilesApiStartEditFileRequest
 */
export interface FilesApiStartEditFileRequest {
    /**
     * The file to open the editing session on. The caller needs edit access to it.
     * @type {number | string}
     * @memberof FilesApiStartEditFile
     */
    readonly fileId: number | string

    /**
     * The session options. The body is required even when it only carries the default, so send an empty object to  open an ordinary co-editing session.
     * @type {StartEditRequest}
     * @memberof FilesApiStartEditFile
     */
    readonly startEditRequest: StartEditRequest
}

/**
 * Request parameters for startFillingFile operation in FilesApi.
 * @export
 * @interface FilesApiStartFillingFileRequest
 */
export interface FilesApiStartFillingFileRequest {
    /**
     * The PDF form to open for filling. It has to be the form as it lies in the form-filling room itself, not a copy  kept elsewhere and not a submitted result.
     * @type {number | string}
     * @memberof FilesApiStartFillingFile
     */
    readonly fileId: number | string
}

/**
 * Request parameters for toggleFileFavorite operation in FilesApi.
 * @export
 * @interface FilesApiToggleFileFavoriteRequest
 */
export interface FilesApiToggleFileFavoriteRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof FilesApiToggleFileFavorite
     */
    readonly fileId: number | string

    /**
     * Which state to put the mark in: `true` adds the file to the favorites of the calling account, `false` removes  it from them. Leaving the field out of the request removes the mark rather than setting it.
     * @type {boolean}
     * @memberof FilesApiToggleFileFavorite
     */
    readonly favorite?: boolean
}

/**
 * Request parameters for trackEditFile operation in FilesApi.
 * @export
 * @interface FilesApiTrackEditFileRequest
 */
export interface FilesApiTrackEditFileRequest {
    /**
     * The file whose editing session is being tracked.
     * @type {number | string}
     * @memberof FilesApiTrackEditFile
     */
    readonly fileId: number | string

    /**
     * The client tab that holds the session, a value the client makes up once and repeats on every call about that  tab. Two tabs sending different values are tracked as two sessions on the same file, while the all-zero value  belongs to a session claimed for a single editor.
     * @type {string}
     * @memberof FilesApiTrackEditFile
     */
    readonly tabId?: string

    /**
     * The document key of the revision being edited, as `POST api/2.0/files/file/{fileId}/startedit` returned it. It  is checked against the file\'s current key on every call, so a key left over from an older revision is refused.
     * @type {string}
     * @memberof FilesApiTrackEditFile
     */
    readonly docKeyForTrack?: string

    /**
     * Ends the session for this tab and tells the other clients that editing has stopped. Left off, the session is  refreshed and the file stays marked as being edited.
     * @type {boolean}
     * @memberof FilesApiTrackEditFile
     */
    readonly isFinish?: boolean
}

/**
 * Request parameters for updateFile operation in FilesApi.
 * @export
 * @interface FilesApiUpdateFileRequest
 */
export interface FilesApiUpdateFileRequest {
    /**
     * The file to update.
     * @type {number | string}
     * @memberof FilesApiUpdateFile
     */
    readonly fileId: number | string

    /**
     * The new title and the version to restore.
     * @type {UpdateFileRequest}
     * @memberof FilesApiUpdateFile
     */
    readonly updateFileRequest: UpdateFileRequest
}

/**
 * FilesApi - object-oriented interface
 * @export
 * @class FilesApi
 * @extends {BaseAPI}
 */
export class FilesApi extends BaseAPI {
    /**
     * Adds a file to the top of the Recent section of the calling account and returns the file. Other users do not  see the change, and the file itself stays unchanged. Requires read access to the file, including access  through an external link. Other callers get 403. The call changes data. You can repeat it, and the file keeps  one entry. The section keeps the 1000 newest entries of the account and deletes older ones. The call returns  an encrypted file of a private room but does not add it. To read the section, use `GET api/2.0/files/recent`.  To delete entries, use `DELETE api/2.0/files/recent`. To hide the section, use  `PUT api/2.0/files/displayrecent`. The call returns 404 for an unknown file or for a string id with an unknown  storage type. If a string id points to a storage account that is not connected, the call returns 400.
     * @summary Add a file to Recent
     * @param {FilesFilesApiAddFileToRecentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public addFileToRecent(requestParameters: FilesApiAddFileToRecentRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Add a file to Recent (third-party storage)
     * @param {FilesFilesApiAddFileToRecentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public addFileToRecent(requestParameters: FilesApiAddFileToRecentRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public addFileToRecent(requestParameters: FilesApiAddFileToRecentRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public addFileToRecent(requestParameters: FilesApiAddFileToRecentRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).addFileToRecent(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Adds files to the personal template list of the calling account. The portal offers this list when a user  starts a new document from an existing one. Any signed-in user can call it, except a guest. A guest gets 403.  The call skips files without read access and unknown ids. It also skips a file whose extension is not in  `extsWebTemplate` of `GET api/2.0/files/settings`. The call changes data. You can repeat it with the same  body. It returns `true` even when it adds nothing. No operation of this API reads the list back. To delete  files from the list, use `DELETE api/2.0/files/templates`.
     * @summary Add template files
     * @param {FilesFilesApiAddTemplatesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public addTemplates(requestParameters: FilesApiAddTemplatesRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).addTemplates(requestParameters.templatesRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Closes or reopens a revision group in the version history of a file. It returns every stored version of the  file, newest first. A `version` of 0 means the current version. With `continueVersion=false`, the call copies  the current version as a new version. That version starts a new revision group, so later edits no longer  extend the previous one. For an older `version`, or while someone edits the file, it changes nothing. With  `continueVersion=true`, the call merges the revision group after `version` into the group of `version`. If no  group follows it, nothing changes. Requires the right to change the version history, which a room manager and  a content creator have. Other callers get 403, including an editor. The call changes data. Do not repeat it.  With `continueVersion=false`, a repeat adds another version only if `version` is 0. With  `continueVersion=true`, each call merges the next revision group, if any, into the group of `version`. If the  body has no `version`, the call returns 400. If the file or the version does not exist, the call returns 404.  If copying the current version exceeds the room or user storage quota, the call returns 402. A file that another  user locked also returns 403. The call does not work for a file in the trash or on a third-party storage.  An encrypted file of a private room returns 403 for every caller.
     * @summary Change version history
     * @param {FilesFilesApiChangeVersionHistoryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public changeVersionHistory(requestParameters: FilesApiChangeVersionHistoryRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Change version history (third-party storage)
     * @param {FilesFilesApiChangeVersionHistoryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public changeVersionHistory(requestParameters: FilesApiChangeVersionHistoryRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileArrayWrapper>;
    public changeVersionHistory(requestParameters: FilesApiChangeVersionHistoryRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper | ThirdPartyFileArrayWrapper>;
    public changeVersionHistory(requestParameters: FilesApiChangeVersionHistoryRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).changeVersionHistory(requestParameters.fileId, requestParameters.changeHistoryRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the editor address of a PDF form, or of a personal draft that it creates.  To start filling in a form-filling room, use `PUT api/2.0/files/file/{fileId}/manageformfilling` first.  Requires read access to the form. Other callers get 403. An external link holder can call it without signing  in. Without a sign-in or link key, the call returns 401. With `action` set to `view` or `embedded`, the call  returns the address of the form itself. It does the same for a caller who can edit the form, and before  filling starts. Otherwise, a caller with fill-forms access gets a personal draft. The first such call changes  data. It copies the form to the in-progress folder under the caller\'s name and clears its new mark. A repeated  call returns the same draft. It creates a new one if the draft is deleted, in Trash, or locked by another user.  Without a sign-in, each call creates a new draft. For an invalid draft, the call returns its address with a  notice to discard it. A draft becomes invalid if the form is deleted or changed, or the caller loses fill-forms  access. The next call on the form then creates a new draft. When the call creates or rejects a draft, the address  ends with a `#message/` notice for the editor. For the full editor configuration, use  `GET api/2.0/files/file/{fileId}/openedit`. The call returns 403 for a form in Trash or in a folder where the  caller cannot fill forms. It also returns 403 for a past revision without history access. The call returns  404 for an unknown file or revision. It returns 400 if the body has no `version`. It returns 415 for a format  the editors cannot open. It returns 402 if the draft exceeds the storage quota.
     * @summary Open a form draft for filling
     * @param {FilesFilesApiCheckFillFormDraftRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public checkFillFormDraft(requestParameters: FilesApiCheckFillFormDraftRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).checkFillFormDraft(requestParameters.fileId, requestParameters.checkFillFormDraftRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Copies a file into a folder under a new title and returns the copy. If the new title has another extension,  the call converts the content. The extension of `destTitle` decides the action. The same extension as the  source copies the content as it is. Another extension makes the document service convert it first. With  `toForm=true`, the call converts a document into a PDF form. Requires read access to the file and the right to  create files in the destination folder. Other callers get 403. The call changes data. Do not repeat it. Each  call adds another copy. If `destFolderId` is neither a number nor a string, the call copies nothing and  returns an empty body. It also returns 403 for an encrypted file, and for a file or a destination in a private  room. If the file or the folder does not exist, the call returns 404. If the copy exceeds the storage quota or  the converted content exceeds the maximum upload size, the call returns 402. If the installation does not  accept the format of the new title, the call returns 415. If the new title is empty and the source has no  extension, the call returns 400. It also returns 400 if `destFolderId` is a number that is not a 32-bit integer.  To copy many items without conversion, use `PUT api/2.0/files/fileops/copy`.  If the destination folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook. Raises the `file.uploaded` webhook as well when the copy is converted to another format.
     * @summary Copy a file
     * @param {FilesFilesApiCopyFileAsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public copyFileAs(requestParameters: FilesApiCopyFileAsRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).copyFileAs(requestParameters.fileId, requestParameters.copyAsRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Opens a chunked upload session that replaces the content of an existing file. WebDAV apps save over a document  this way. No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`,  with the folder of the file as `folderId`. Then store the content with  `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. The new content replaces the current version and  adds no version. The file also loses its encrypted state and its converted copy. Requires editing access to the  file. Other callers get 403. A guest also gets 403. The call changes data. A repeated call opens another  session. A  `fileSize` of -1 means the size is unknown, as for a WebDAV body without Content-Length. If the file does not  exist, the call returns 404. The call returns 400 if `fileSize` is below -1. It returns 402 if `fileSize` is  over the portal limit for chunked uploads. It also returns 403 if the file is locked, open in the editor, in  the trash, or encrypted.  If the file is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a `fileSize`  of -1 or of `chunkUploadSize` and more. Box, Dropbox and WebDAV storages refuse later, when the file is  stored. The user has to free up space there first.
     * @summary Create the editing session
     * @param {FilesFilesApiCreateEditSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createEditSession(requestParameters: FilesApiCreateEditSessionRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionResultWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Create the editing session (third-party storage)
     * @param {FilesFilesApiCreateEditSessionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createEditSession(requestParameters: FilesApiCreateEditSessionRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyChunkedUploadSessionResultWrapper>;
    public createEditSession(requestParameters: FilesApiCreateEditSessionRequest, options?: RawAxiosRequestConfig): AxiosPromise<ChunkedUploadSessionResultWrapper | ThirdPartyChunkedUploadSessionResultWrapper>;
    public createEditSession(requestParameters: FilesApiCreateEditSessionRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createEditSession(requestParameters.fileId, requestParameters.fileSize, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a file in a folder and returns the stored file. The extension in `title` decides the format. The call  changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. It adds DOCX to a title  without an extension. It keeps an unknown extension and the few formats that the portal stores as they are. With  `enableExternalExt=true`, the call keeps the extension of `title` in lower case and does not change the format.  If `templateId` is set, the call copies that file, which the caller must be able to read. A numeric `templateId`  is set even when it is 0. Otherwise, `formUrl` copies a template file from the template gallery. Without both,  the call uses the blank template of the format in the caller\'s language. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call creates another file. The  call returns 403 in the Rooms root, the archive, and the template sections, even for a DocSpace admin. It also  returns 403 for a missing or unreadable `templateId` file. The server downloads `formUrl` only under the address  the installation trusts for the gallery\'s files. It must have the same scheme, host, and port. Its path must  lie inside the trusted path. It must have no user info. Its path must end with the extension of the stored  title. Any other address, or one that is too long, returns 400, and the server does not request it. An empty  `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters still  returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl` instead.  With a `formUrl`, the call returns 404 when the installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it has no such file. A string `templateId` that  matches no third-party file also returns 404. The call returns 502 if the host of the file is unreachable or  takes over 30 seconds. It also returns 502 if the host answers with another error or a redirect. The server does  not follow redirects. A file over 50 MB also returns 502. A PDF without  a PDF header in its first 1024 bytes also returns 502. A DOCX, XLSX, or PPTX without a ZIP signature also  returns 502. A failed creation can make up to 3 attempts to get the file. The server counts download requests  per host over 30 seconds. A request fails if it times out or fails before a valid answer. An error status of a  template file is not a failure. The server stops asking that host for 30 seconds after a failed request. This happens when at  least half of 5 or more requests failed. Meanwhile, requests to that host fail immediately, and the call  returns 502. This holds for all portals of the server process. The gallery availability check can still return  `true` then. If the new file exceeds the storage quota, the call returns 402. The call returns 400 if `title` is  missing, empty, or too long. It also returns 400 if `templateId` is a number that is not a 32-bit integer. A  folder id of 0 means My documents of the caller. A guest without My documents gets 404 for it. To create the  file in your own section, use `POST api/2.0/files/@my/file`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook.
     * @summary Create a file
     * @param {FilesFilesApiCreateFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createFile(requestParameters: FilesApiCreateFileRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Create a file (third-party storage)
     * @param {FilesFilesApiCreateFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createFile(requestParameters: FilesApiCreateFileRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public createFile(requestParameters: FilesApiCreateFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public createFile(requestParameters: FilesApiCreateFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createFile(requestParameters.folderId, requestParameters.createFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a file in the My documents section of the caller and returns it. The extension in the title sets the  format. The portal changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. A title  without an extension gets DOCX. The portal keeps an unknown extension and a few other formats. If  `enableExternalExt` is true, the portal keeps the extension of the title in lower case. If `templateId` is set,  the portal copies that file and ignores `formUrl`. A numeric `templateId` is set even when it is 0. Otherwise, a  `formUrl` makes the portal copy that template file from the template gallery. If neither is set, the portal  uses its blank template for the format and the language of the caller. If there is no such template, or  `enableExternalExt` is true, the file is empty. Any signed-in user can call it, except a guest. A guest who has  My documents gets 403. A guest without it gets 404. The call changes data. Do not repeat it. Each call creates  another file. The returned title shows the extension that the portal stored. To create a file in a room or  another folder, use `POST api/2.0/files/{folderId}/file`. The call returns 400 if `title` is missing, empty, or  too long. A `templateId` number that is not a 32-bit integer also returns 400. The portal downloads `formUrl`  only under the address the installation trusts for the gallery\'s files. It must have the same scheme, host, and  port. Its path must lie inside the trusted path. It must have no user info. Its path must end with the extension  of the stored title. Any other address, or one that is too long, returns 400, and the portal does not request it.  An empty `formUrl` counts as none. With a `templateId`, `formUrl` is not checked, but one over 2048 characters  still returns 400. A `formId` other than 0 returns 400. Send the address of the template file in `formUrl`  instead. It returns 402 if the file does not fit into a storage quota. It returns 403  if the `templateId` file does not exist or the caller cannot read it. A `formUrl` returns 404 when the  installation trusts no address for the gallery\'s files. It also returns 404 when the host of the file says it  has no such file. If a string `templateId` is not a file of a connected third-party storage, the call also returns  404. The call returns 502 if the host of the file is unreachable or takes over 30 seconds. It also returns 502  if the host answers with another error or a redirect. The portal does not follow redirects. A file over 50 MB also returns 502. A PDF without a PDF header in its first 1024 bytes also returns 502.  A DOCX, XLSX, or PPTX without a ZIP signature also returns 502. A failed creation can make up to 3 attempts to  get the file. The server counts download requests per host over 30 seconds. A request fails if it times out or  fails before a valid answer. An error status of a template file is not a failure. The server stops asking that host for 30  seconds after a failed request. This happens when at least half of 5 or more requests failed. Meanwhile,  requests to that host fail immediately, and the call returns 502. This holds for all portals of the server  process. The gallery availability check can still return `true` then.  Raises the `file.created` webhook.
     * @summary Create a file in My documents
     * @param {FilesFilesApiCreateFileInMyDocumentsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createFileInMyDocuments(requestParameters: FilesApiCreateFileInMyDocumentsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createFileInMyDocuments(requestParameters.createFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the primary external link of a file, and creates it if the file has none. The body sets only a new link: its  rights, lifetime, password, download restriction, and sign-in requirement. In a personal section, a link without  `expirationDate` never expires. A new link to a PDF allows filling, except in a public room, where it is read-only.  For a form in a form-filling room, the call returns the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data only when it creates the link. You can repeat  it. Later calls return the existing link and ignore the body. If the primary link was revoked, the call creates a  new one with a new ID. Until then, `GET api/2.0/files/file/{id}/link` returns 404. The call returns 403 if links to  this file cannot have this access level, or the link limit is reached. It also returns 403 if the portal allows  external links only in public rooms. It returns 400 if the password does not meet the password policy or  `expirationDate` is over 10 years ahead. If no file has this id, the call returns 404. The address is in  `sharedTo.shareLink`. To change the link, use `PUT api/2.0/files/file/{id}/links`. On an item of a private room, a  link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. It may also carry `linkSecretWraps`, the  link\'s secret wrapped for the room owner and room managers. Such a link reads only and takes `passwordRequired`  instead of `password`. A new link without `passwordRequired` asks for a password. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers create links. Other  callers get 403. Such a link without key fields also returns 403. One with other access or with `denyDownload` also  returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such links are closed while the  portal setting for them or the encrypted rooms app is off. An archived room and a Virtual Data Room that restricts  downloading also close them. Then the call returns 403. It returns 400 if `linkPublicKey` or `linkProofHash` is not  base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A  wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400.
     * @summary Create the file primary external link
     * @param {FilesFilesApiCreateFilePrimaryExternalLinkRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createFilePrimaryExternalLink(requestParameters: FilesApiCreateFilePrimaryExternalLinkRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createFilePrimaryExternalLink(requestParameters.id, requestParameters.fileLinkRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates an HTML file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.html` to the title if the title does not end with it. The parameter `createNewIfExist`  works the opposite way to its name. With `true`, the call updates the file with this title and adds a version  to its history. With `false`, the default, each call creates another file with a unique title, such as  `Notes (1).html`. The call never updates a file that is locked, encrypted, in the trash, or open for editing.  It also never updates a file that the caller cannot edit. In these cases, it creates a new file instead.  Requires the right to create files in the folder. Other callers get 403. The call changes data. Do not repeat  it. Each call adds a file or a version. If the folder does not exist, the call returns 404. If the content  exceeds the maximum upload size or the storage quota, the call returns 402. If `content` is missing, the call  returns 400. To create the file in your own section, use `POST api/2.0/files/@my/html`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
     * @summary Create an HTML file
     * @param {FilesFilesApiCreateHtmlFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createHtmlFile(requestParameters: FilesApiCreateHtmlFileRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Create an HTML file (third-party storage)
     * @param {FilesFilesApiCreateHtmlFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createHtmlFile(requestParameters: FilesApiCreateHtmlFileRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public createHtmlFile(requestParameters: FilesApiCreateHtmlFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public createHtmlFile(requestParameters: FilesApiCreateHtmlFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createHtmlFile(requestParameters.folderId, requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates an HTML file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal adds `.html` to a title without it. If  `createNewIfExist` is true, the portal adds a version to the file with this title. If there is no such file,  it creates one. If `createNewIfExist` is false, the default, the portal creates another file with a unique  title, such as `Notes (1).html`. The portal does not update a file that is locked, open for editing, or  encrypted. It creates another file with the same title instead. Any signed-in user can call it, except a  guest. A guest who has My documents gets 403. Other guests get 404. The call changes data. A repeat with  `createNewIfExist` true adds a version. A repeat with false adds a numbered copy. To create the file in a room  or another folder, use `POST api/2.0/files/{folderId}/html`. The call returns 400 if `title` or `content` is  missing, or if `title` is blank or too long. It returns 402 if the content is too large for an upload or for a  storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
     * @summary Create an HTML file in My documents
     * @param {FilesFilesApiCreateHtmlFileInMyDocumentsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createHtmlFileInMyDocuments(requestParameters: FilesApiCreateHtmlFileInMyDocumentsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createHtmlFileInMyDocuments(requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a text file in a folder from `content`, or saves it as a new version of a file. It returns the stored  file. The call adds `.txt` to the title, or `.html` if the content has something like an HTML tag. It adds no  extension if the title already ends with it. The parameter `createNewIfExist` works the opposite way to its  name. With `true`, the call updates the file with this title and adds a version to its history. With `false`,  the default, each call creates another file with a unique title, such as `Notes (1).txt`. The call never  updates a file that is locked, encrypted, in the trash, or open for editing. It also never updates a file that  the caller cannot edit. In these cases, it creates a new file instead. Requires the right to create files in  the folder. Other callers get 403. The call changes data. Do not repeat it. Each call adds a file or a  version. If the folder does not exist, the call returns 404. If the content exceeds the maximum upload size or  the storage quota, the call returns 402. If `content` is missing, the call returns 400. To create the file in  your own section, use `POST api/2.0/files/@my/text`.  If the folder is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
     * @summary Create a text file
     * @param {FilesFilesApiCreateTextFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createTextFile(requestParameters: FilesApiCreateTextFileRequest & { folderId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Create a text file (third-party storage)
     * @param {FilesFilesApiCreateTextFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createTextFile(requestParameters: FilesApiCreateTextFileRequest & { folderId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public createTextFile(requestParameters: FilesApiCreateTextFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public createTextFile(requestParameters: FilesApiCreateTextFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createTextFile(requestParameters.folderId, requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a text file in the My documents section of the caller, or updates one with the same title. The call  saves `content` as the file content and returns the file. The portal uses the `.txt` extension. If `content`  has a tag with attributes, it uses `.html` instead. A tag without a space inside, such as a bare `p` tag, does  not count. The portal adds the extension to a title without it. If `createNewIfExist` is true, the portal adds  a version to the file with this title. If there is no such file, it creates one. If `createNewIfExist` is  false, the default, the portal creates another file with a unique title, such as `Notes (1).txt`. The portal  does not update a file that is locked, open for editing, or encrypted. It creates another file with the same  title instead. Any signed-in user can call it, except a guest. A guest who has My documents gets 403. Other  guests get 404. The call changes data. A repeat with `createNewIfExist` true adds a version. A repeat with  false adds a numbered copy. To create the file in a room or another folder, use  `POST api/2.0/files/{folderId}/text`. The call returns 400 if `title` or `content` is missing, or if `title`  is blank or too long. It returns 402 if the content is too large for an upload or for a storage quota.  Raises the `file.created` webhook for a new file and for a new version of an existing file.
     * @summary Create a text file in My documents
     * @param {FilesFilesApiCreateTextFileInMyDocumentsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createTextFileInMyDocuments(requestParameters: FilesApiCreateTextFileInMyDocumentsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createTextFileInMyDocuments(requestParameters.createTextOrHtmlFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts building preview thumbnails for the files in `fileIds`. The call reads only `fileIds` from the body. It  returns these ids unchanged, and an empty list without them. This answer does not confirm that the portal  queued anything. The portal writes a failure to queue the work to its log and does not report it. The portal  does not build thumbnails for files of a third-party storage. The call does not check access to the files. Any  signed-in user can call it. Anyone with an external share link can call it without signing in. Other callers  get 401. The call queues work. You can repeat it. The response has no thumbnails. To get one, poll  `GET api/2.0/files/file/{fileId}` until `thumbnailStatus` shows that the thumbnail is created. Then read  `thumbnailUrl`.
     * @summary Queue file thumbnails
     * @param {FilesFilesApiCreateThumbnailsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public createThumbnails(requestParameters: FilesApiCreateThumbnailsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).createThumbnails(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Queues the deletion of a file. It returns the file operations of the caller, including this one. By default,  the call moves the file to the trash, where you can restore it. With `immediately=true`, the call deletes the  file for good. It always deletes for good a file in the trash, an encrypted file, or a third-party file.  Requires the right to delete the file. Other callers get 403, including an editor. A room manager has this  right, and a content creator has it for their own files. The call queues work. Do not repeat it. A repeat  after the move to the trash deletes the file for good. The file may still be there when the response arrives.  Repeat `GET api/2.0/files/fileops` until the operation has `finished` set to true. Then read its `error` to  learn if the deletion failed. With `deleteAfter=true`,  `GET api/2.0/files/fileops` stops listing the operation when it ends. So you cannot read its result. With  `returnSingleOperation=true`, the call returns only this deletion. If the file is locked by another user or  open for editing, the call returns 403. If no file has this id, the call returns 404. To delete several items,  use `PUT api/2.0/files/fileops/delete`.  Raises the `file.trashed` webhook once the queued operation moves the file to the trash. Raises the `file.deleted` webhook instead when the file is deleted for good, not moved to the trash.
     * @summary Delete a file
     * @param {FilesFilesApiDeleteFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public deleteFile(requestParameters: FilesApiDeleteFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).deleteFile(requestParameters.fileId, requestParameters.deleteFileRequest, requestParameters.returnSingleOperation, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes files from the Recent section of the calling account, which `GET api/2.0/files/recent` returns. The  files themselves and the sections of other users stay unchanged. Any signed-in user can call it. The call does  not check access, so you can delete a file that you can no longer read. Folder ids change nothing. If a  third-party storage no longer has the file, its entry stays. The call changes data. You can repeat it with the  same body. It returns an empty body and does not report what it deleted. The portal adds an entry again when  the caller opens the file or calls `POST api/2.0/files/file/{fileId}/recent`. The call reads only `fileIds`  and `folderIds` from the body. To hide the whole section, use `PUT api/2.0/files/displayrecent`. A numeric id  that is not a 32-bit integer returns 400. If a string id points to a storage account that is not connected,  the call also returns 400. If it names an unknown storage type, the call returns 404.
     * @summary Delete recent files
     * @param {FilesFilesApiDeleteRecentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public deleteRecent(requestParameters: FilesApiDeleteRecentRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).deleteRecent(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes files from the personal template list of the calling account. The files themselves stay unchanged.  Any signed-in user can call it, except a guest. A guest gets 403. The call skips files without read access.  The call changes data. You can repeat it with the same body. It returns `true` even when it deletes nothing.  The body is a bare JSON array of file ids. The call returns 400 if the body is not such an array. To add files  to the list, use `POST api/2.0/files/templates`. That call takes an object with `fileIds`, not a bare array.
     * @summary Delete template files
     * @param {FilesFilesApiDeleteTemplatesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public deleteTemplates(requestParameters: FilesApiDeleteTemplatesRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).deleteTemplates(requestParameters.deleteTemplateFilesRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Queues a spreadsheet with all answers to a PDF form in a form-filling room. It returns the  task, the original form, and whether the report file is new. Pass the id of the original form, or of an XLSX  or CSV result file in the Complete folder. For a result file, the portal finds the form behind it. Before this  call, start filling the form with `PUT api/2.0/files/file/{fileId}/startfilling`. The form must still be in  the room that started it. Requires a DocSpace admin, or the room role room manager or content creator. Other  callers get 403. It also returns 403 if form filling has not started or the room is not a form-filling room.  The call changes data and queues work. A repeated call during a run returns that run. After the run, a repeated  call rebuilds the spreadsheet in the same file. If that file was deleted or moved, the call creates a new one.  Then `isNewFile` is true. The spreadsheet is not ready when the response arrives. To track it, poll  `GET api/2.0/files/file/{fileId}/xlsx` with the id of the original form. When the task completes, take the file  from the task. If the file or the form behind a result file does not exist, the call returns 404.
     * @summary Generate a form answers report
     * @param {FilesFilesApiGenerateXlsxRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public generateXlsx(requestParameters: FilesApiGenerateXlsxRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).generateXlsx(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the roles of a PDF form with the state of each. The roles of earlier turns are complete, and the roles  of later turns are waiting. The role of the current turn is yours to fill, or in progress if its user opened  the form. After a stop, the role where the filling stopped shows as stopped. A form whose filling never  started returns an empty list. Requires read access to the form. Other callers get 403. The call is read-only.  The file must be a PDF form or a filled copy of one, and another file returns 403. If no file has this id, the  call returns 404. To assign the roles, use `POST api/2.0/files/file/{fileId}/formrolemapping`.
     * @summary Get form roles
     * @param {FilesFilesApiGetAllFormRolesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getAllFormRoles(requestParameters: FilesApiGetAllFormRolesRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getAllFormRoles(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns what an editor needs to show the changes of one file version. It holds the address, key, and format of  the version, and the same for the version before it. It also holds the address of the changes and a token that  signs the answer for the document service. A `version` of 0 means the current version. Requires the right to  read the file history, which editing access gives. Other callers get 403, including read-only and commenting  access. An anonymous caller and a file in a third-party storage also get 403. The call is read-only. The  fields `changesUrl` and `previous` are set only if the portal stored the changes of the version. An editing  session stores them, and an uploaded version has none. If there is no earlier version, `previous` points to a  blank template. The addresses carry their own time-limited keys. If the file or the version does not exist,  the call returns 404. To list the versions, use `GET api/2.0/files/file/{fileId}/edit/history`.  An encrypted file of a private room returns 403 for every caller.
     * @summary Get changes URL
     * @param {FilesFilesApiGetEditDiffUrlRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getEditDiffUrl(requestParameters: FilesApiGetEditDiffUrlRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getEditDiffUrl(requestParameters.fileId, requestParameters.version, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the editing revisions of a file, oldest first. The list has only the versions that a person saved,  without the autosaves of editing sessions. That is how it differs from  `GET api/2.0/files/file/{fileId}/history`. Requires the right to read the file history, which editing access  gives. Other callers get 403, including read-only and commenting access. An anonymous caller and a file in a  third-party storage also get 403. The call is read-only. If no file has this id, the call returns 404. To show  the changes of an entry, use `GET api/2.0/files/file/{fileId}/edit/diff`. To restore an entry, use  `POST api/2.0/files/file/{fileId}/restoreversion`.  An encrypted file of a private room returns 403 for every caller.
     * @summary Get version history
     * @param {FilesFilesApiGetEditHistoryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getEditHistory(requestParameters: FilesApiGetEditHistoryRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getEditHistory(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the keys that the caller needs to decrypt a file of an end-to-end encrypted private room. The field  `userKeys` holds the key pairs of the caller, and `fileKeys` the file keys issued to the caller. The call never  returns the keys of other users. Requires read access to the file. Other callers get 403. If the file does not  exist, the call also returns 403. The call is read-only. Without a key pair, `userKeys` is null. An empty  `fileKeys` means that no key was issued to the caller, whether or not the file is encrypted. A file in a  third-party storage also returns an empty `fileKeys`. If `fileId` is neither a number nor the id of a  third-party file, the call returns 404. To issue keys, use `PUT api/2.0/files/{fileId}/access`. To manage your  own key pairs, use `api/2.0/privacyroom/keys`.
     * @summary Get file encryption information
     * @param {FilesFilesApiGetEncryptionInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getEncryptionInfo(requestParameters: FilesApiGetEncryptionInfoRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getEncryptionInfo(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the activity log of one file from the portal audit trail. The log shows who renamed, moved, shared,  converted, locked, or edited the file, and when. Requires read access to the file. Other callers get 403. A  file inside an AI project has no log, so the call returns 403 for it to everyone. The call is read-only.  Entries come newest first. The call merges the events of one action into one entry, and its  `related` list holds the others. The response headers carry the total number of entries, not the body. If no  file has this id, the call returns 404. The call returns 400 if `fromDate` or `toDate` has no `Z` or UTC  offset. To read the log of a folder or a room, use `GET api/2.0/files/folder/{folderId}/log`.
     * @summary Get file history
     * @param {FilesFilesApiGetFileHistoryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFileHistory(requestParameters: FilesApiGetFileHistoryRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFileHistory(requestParameters.fileId, requestParameters.fromDate, requestParameters.toDate, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a file with its state for the caller. The state includes the actions that the caller may perform and the  sharing rights that give access. A `version` of -1 means the current version. Requires read access to the file.  Other callers get 403. An anonymous caller without an external link gets 401. The call is read-only. Some files  lie in another person\'s section, in a folder that the caller cannot read. For them, the answer names the Shared  with me section as the folder. If the file or the version does not exist, the call returns 404. For a caller who  may only fill forms, a form whose filling has not started also returns 404. To read every version, use `GET  api/2.0/files/file/{fileId}/history`. While the end-to-end encrypted rooms app is off, a private room and its  items also return 404.
     * @summary Get file information
     * @param {FilesFilesApiGetFileInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFileInfo(requestParameters: FilesApiGetFileInfoRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Get file information (third-party storage)
     * @param {FilesFilesApiGetFileInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFileInfo(requestParameters: FilesApiGetFileInfoRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public getFileInfo(requestParameters: FilesApiGetFileInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public getFileInfo(requestParameters: FilesApiGetFileInfoRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFileInfo(requestParameters.fileId, requestParameters.version, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the external links of a file. Requires read access to the file. Other callers get 403. A caller who  cannot share the file gets no links, except in a public room, where reading links is enough. In a private room,  the room owner and room managers see the links of its files. The call is read-only. The response headers carry  the total number of links, not the body. A file without links returns an empty list. The list includes the  primary link after `GET api/2.0/files/file/{id}/link` creates it. For a PDF form in a form-filling room, the  call adds the link of the room at the end. If no file has this id, the call returns 404. If `count` is outside  its allowed range, the call returns 400. To change or revoke a link, use `PUT api/2.0/files/file/{id}/links`  with its id.
     * @summary Get file external links
     * @param {FilesFilesApiGetFileLinksRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFileLinks(requestParameters: FilesApiGetFileLinksRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFileLinks(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the primary external link of a file, and creates it on the first call if the file has none. The new link  has read rights, no password, and no expiration date. For a PDF form in a form-filling room, the call returns  the link of the room. Requires the right to share the file, which its author and a room manager have. Other  callers get 403. In a private room, only the room owner and room managers get the link. There the call never  creates one. If the file has no link, it returns 403. An anonymous caller gets 401. The call changes data only  on the first call, and later calls return the same link. If the primary link was revoked, the call returns 404  and does not create it again. The address is in `sharedTo.shareLink`. If `count` is outside its allowed range,  the call returns 400. To list all links of the file, use `GET api/2.0/files/file/{id}/links`.
     * @summary Get the file primary external link
     * @param {FilesFilesApiGetFilePrimaryExternalLinkRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFilePrimaryExternalLink(requestParameters: FilesApiGetFilePrimaryExternalLinkRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFilePrimaryExternalLink(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns every stored version of a file, newest first, each in the shape of a file. Unlike the list of  `GET api/2.0/files/file/{fileId}/edit/history`, this list includes the autosaves of editing sessions. Requires  the right to read the file history. Other callers get 403, including a DocSpace admin with only read access  and an anonymous caller. In a room, a room manager and a content creator have this right. In a personal  section, editing access is enough. The call is read-only. If no file has this id, the call also returns 403.  If `fileId` is neither a number nor the id of a third-party file, the call returns 404. To restore a version,  use `POST api/2.0/files/file/{fileId}/restoreversion`. To close or reopen a revision group, use  `PUT api/2.0/files/file/{fileId}/history`.  An encrypted file of a private room returns 403 for every caller.
     * @summary Get file versions
     * @param {FilesFilesApiGetFileVersionInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFileVersionInfo(requestParameters: FilesApiGetFileVersionInfoRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Get file versions (third-party storage)
     * @param {FilesFilesApiGetFileVersionInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFileVersionInfo(requestParameters: FilesApiGetFileVersionInfoRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileArrayWrapper>;
    public getFileVersionInfo(requestParameters: FilesApiGetFileVersionInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper | ThirdPartyFileArrayWrapper>;
    public getFileVersionInfo(requestParameters: FilesApiGetFileVersionInfoRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFileVersionInfo(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the result of a completed form-filling session. It holds the filled copy, the original form, and the  submission number in the room. It also holds the room and the account that started the filling. Anyone can  call it without signing in. The session id in `fillingSessionId` is the only secret. The call is read-only.  The portal keeps the result only for a limited time after the filling ends. So request it soon after the  document service reports the session id. The call returns 404 for a session that never completed, has expired,  or has a wrong format. If `fillingSessionId` is missing, the call returns 400. To read the filled copy, use  `GET api/2.0/files/file/{fileId}`.
     * @summary Get form-filling result
     * @param {FilesFilesApiGetFillResultRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFillResult(requestParameters: FilesApiGetFillResultRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFillResult(requestParameters.fillingSessionId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns all submissions of a PDF form. The field `metadata` describes the form fields in layout order, and  `submissions` has one record per completed copy. The call returns only the submissions of the version that is  being filled now. The spreadsheet report of `POST api/2.0/files/file/{fileId}/xlsx` covers every version, one  sheet per group of versions with the same fields. Requires read access to the form. Other callers get 403.  The call is read-only. The call also returns 403 if the file does not exist or is not a PDF form. It returns  403 if the filling never started, the file is a filled copy, or the form left its room. To read the roles and  whose turn it is, use `GET api/2.0/files/file/{fileId}/formroles`.
     * @summary Get form submission results
     * @param {FilesFilesApiGetFormSubmissionsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getFormSubmissions(requestParameters: FilesApiGetFormSubmissionsRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getFormSubmissions(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a direct download URL of the current file content and a signature token for the document service. The  portal rewrites the URL to the host that the document service can reach. So a browser may not reach this URL.  The response also has the file extension, with the leading dot. Requires read access to the file. Other  callers get 403. The call is read-only. Each call creates a new URL and token. Request them again after a  token expires. If the file does not exist, the call returns 404. To get a link for a person, use  `GET api/2.0/files/file/{fileId}/presigneduri`.
     * @summary Get a signed download address
     * @param {FilesFilesApiGetPresignedFileUriRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getPresignedFileUri(requestParameters: FilesApiGetPresignedFileUriRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getPresignedFileUri(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a download address for the current version of a file as a plain string. The address carries a  time-limited key, so an app that cannot sign in can download the file. Requires read access to the file. Other  callers get 403. The call is read-only, but each call creates a new key. The address stops working when its  key expires. It keeps the version that was current when the call built it. To download the content, follow the  address. If no file has this id, the call returns 404. For a caller who may only fill forms, a form whose  filling has not started returns 400. For an address that the document service signs, use  `GET api/2.0/files/file/{fileId}/presigned`.
     * @summary Get file download link
     * @param {FilesFilesApiGetPresignedUriRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getPresignedUri(requestParameters: FilesApiGetPresignedUriRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getPresignedUri(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the users the file is shared with, to pick who can still edit a protected document. The list comes  from the whole access list of the file, including access from the room. Groups expand into their members. The  list excludes explicit denials, the caller, and deleted accounts. It is sorted by display name. For a file in  the legacy project storage, the list is empty. Any signed-in user can call it, except a guest. A guest  gets 403. An anonymous caller gets an empty response. The call is read-only. If the file does not exist, the  call also returns 403. To get the readers to mention in the editor, use  `GET api/2.0/files/file/{fileId}/sharedusers`.
     * @summary Get users for document protection
     * @param {FilesFilesApiGetProtectedFileUsersRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getProtectedFileUsers(requestParameters: FilesApiGetProtectedFileUsersRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getProtectedFileUsers(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Resolves a reference from a formula in one spreadsheet to another document. It returns the data that the  document service needs to read that document. The data has the title, download URL, file type, document key,  editor link, and signature token. First, the call looks up `fileKey` as a file id in the portal that  `instanceId` names. Then, it looks for `path` among the files in the folder of `sourceFileId`. Then, it reads  the file id from `link`, including short links. The first match wins. The call does not resolve a link outside  this portal and returns it as the URL. Requires read access to the referenced file. Other callers get 403. For a  `path` lookup, the call also checks read access to the source file and its folder. It also returns 403  for an encrypted file or a file in a private room. The call is read-only. If nothing resolves, the call  returns 200 with `error` set and the other fields empty. So read `error` before you use other fields. The call  returns 400 if the body has no `fileKey` or `instanceId`.
     * @summary Resolve a spreadsheet reference
     * @param {FilesFilesApiGetReferenceDataRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getReferenceData(requestParameters: FilesApiGetReferenceDataRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getReferenceData(requestParameters.getReferenceDataDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the catalog page of the template gallery answers the server with a success status. Call it when  the gallery opens. If it returns `false`, show the gallery as  unavailable and do not offer its templates. The check does not ask for the template files. They can be on  another host. Any signed-in user can call it. Other callers get 401. The  call is read-only. The server keeps a `true` for 10 minutes for all portals of the installation. A failed check  keeps a known `true` for a day after the gallery last answered, however many checks fail. Without a shared  cache, each server process keeps its own answers, and a restart forgets them. With nothing known, a failed check  returns `false`. The server process that checked keeps that `false` for up to 1 minute. After 200 ms of waiting  for a refresh, the call can return an expired answer of the last day. A process may then return its own `false`  while another process got `true` more than 10 minutes ago. The request to the gallery times out after 4 seconds.  Without a configured gallery, the call returns `false` without asking. The same holds without a trusted address  for the gallery\'s files. The answer is not a promise that a template can be created. The server counts  download requests per host of the template files over 30 seconds. A request fails if it times out  or fails before a valid answer. The server stops asking that host for 30 seconds after a failed request. This happens when  at least half of 5 or more requests failed. Meanwhile, `POST api/2.0/files/{folderId}/file` with a `formUrl`  fails, while this call can still return `true`.
     * @summary Check the template gallery
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getTemplateGalleryAvailable(options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getTemplateGalleryAvailable(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the form answers spreadsheet that `POST api/2.0/files/file/{fileId}/xlsx` queued. Pass  the id of the original form, not of the spreadsheet. The portal keeps one run per portal, caller, and form. So  the call returns only the own run of the caller. The response has the completion flag, the progress, and the  error text of a failed run. Once the file exists, it also has its id, name, and URL. If no run exists for this  caller and form, the response is empty. This is normal before the first run. Any signed-in user can call it.  The portal checks access when it queues the run, not here. The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true.
     * @summary Get form report generation status
     * @param {FilesFilesApiGetXlsxRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public getXlsx(requestParameters: FilesApiGetXlsxRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).getXlsx(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns `true` if a file is a PDF form made in the editors, and `false` otherwise. Requires read access to the  file. Other callers get 403. The call is read-only. The call reads the start of the file and looks for the  mark that the editors write into their forms. So an ordinary PDF and a PDF form from other software return  `false`. A file without the PDF extension returns `false` without a read. Form filling can start only for a  file that returns `true`. To read the state of the filling, use `GET api/2.0/files/file/{fileId}/formroles`.  If no file has this id, the call returns 404.
     * @summary Check the PDF file
     * @param {FilesFilesApiIsFormPDFRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public isFormPDF(requestParameters: FilesApiIsFormPDFRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).isFormPDF(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Locks a file so that only its owner and room managers can change it, or removes the lock. It returns the file  with its lock state. With `lockFile=true`, the call removes all other users from the editing session of the  file. The lock then blocks editing, renaming, and deleting for everyone except its owner and room managers. With  `lockFile=false`, the call adds a note about the unlock to the comment of the current version. A file in a  third-party storage gets no note. Requires the right to lock the file, which a room manager and a content  creator have. Other callers get 403. A file in the trash also returns 403. Only a room manager can remove a lock  that another user set. The call changes data. You can repeat it with the same body. A repeated call changes  nothing and returns the file again. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook on every call, even one that changes nothing, and twice for an unlock in portal storage.
     * @summary Lock a file
     * @param {FilesFilesApiLockFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public lockFile(requestParameters: FilesApiLockFileRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Lock a file (third-party storage)
     * @param {FilesFilesApiLockFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public lockFile(requestParameters: FilesApiLockFileRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public lockFile(requestParameters: FilesApiLockFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public lockFile(requestParameters: FilesApiLockFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).lockFile(requestParameters.fileId, requestParameters.lockFileRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the filling state of a PDF form as `action` sets. In a form-filling room, `Start` (2) opens the form  for filling to members who may only fill forms. If the form version differs from the one that `Edit`  remembered, `Start` also deletes the drafts of the previous round. The action `Stop` (0) stops the filling.  In a virtual data room, it records who stopped it and at which role. It also notifies the users of the other  roles. In a form-filling room, `Stop` closes the form for filling. The action `Resume` (1) continues a stopped  filling and clears that record. The action `Edit` (3) returns the form to editing, closes it for filling, and  remembers the version.  The call reads the form id only from `formId` in the body. Send the same value in the route. The form must be  a PDF in a room. The action `Start` requires the right to start the filling, which a room manager and a  content creator have. Other callers get 403. Only a room manager can stop a filling that another user started.  A content creator gets 403 there. In a form-filling room, `Edit` requires editing access to the form. The call  changes data. You can repeat `Resume` and `Edit` with the same body. A repeated `Stop` returns 403 in a  virtual data room and changes nothing in a form-filling room. Do not repeat `Start` in a form-filling room. A  repeat can delete the drafts that users started after the first call. In a virtual data room the action waits  for the active fill. If the lock wait expires (30 seconds by default), the call returns 503 and can be retried. If the body has no `formId`, the call  returns 400. If `action` is not a known value, the call returns 403. To read the resulting state, use  `GET api/2.0/files/file/{fileId}/formroles`.  Raises the `form.stopped` webhook for every `Stop`, even a repeated one, and for `Edit` that ends a started filling.
     * @summary Perform form filling action
     * @param {FilesFilesApiManageFormFillingRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public manageFormFilling(requestParameters: FilesApiManageFormFillingRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).manageFormFilling(requestParameters.fileId, requestParameters.manageFormFillingDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the editor configuration of the file. It holds the document data, the editor mode, the caller\'s  permissions, the callback URL, and the signature token. To open a past version, pass `version`. Without access  to the file history, the call then returns 403. For a PDF form, the room type sets the mode and can overrule  the request. A form from the templates folder opens read-only. Outside the mobile layout, it also opens  embedded. In a form-filling room, `edit` true stops the filling of the form for a caller who can edit it. If a  storage quota is exceeded, the configuration is read-only and names the exceeded scope. In a private room, the  configuration includes the encryption keys of the caller. Requires read access to the file through an  account or an external link. Other callers get 403. The call works without payment. The call is read-only,  except when it stops form filling. The call also returns 403 if the file is in Trash. If the file or version does  not exist, it returns 404. If the editors cannot open the format, it returns 415.  Raises the `form.stopped` webhook when `edit` true stops the filling of a form in a form-filling room.
     * @summary Get the editor configuration
     * @param {FilesFilesApiOpenEditFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public openEditFile(requestParameters: FilesApiOpenEditFileRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<ConfigurationWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Get the editor configuration (third-party storage)
     * @param {FilesFilesApiOpenEditFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public openEditFile(requestParameters: FilesApiOpenEditFileRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyConfigurationWrapper>;
    public openEditFile(requestParameters: FilesApiOpenEditFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<ConfigurationWrapper | ThirdPartyConfigurationWrapper>;
    public openEditFile(requestParameters: FilesApiOpenEditFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).openEditFile(requestParameters.fileId, requestParameters.version, requestParameters.view, requestParameters.editorType, requestParameters.edit, requestParameters.fill, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Restores an earlier version of a file and returns the editing revisions after the restore. The call stores the  content of the version again as a new version, with a comment that names it. The versions in between stay.  With `url`, the call takes the content from that address instead. The document service uses it to return a  document with some changes rolled back. Requires the right to change the version history. Other callers  get 403, including an anonymous caller. With `url`, the call also requires editing access. The call changes  data. Do not repeat it. Each call adds another version. The call deletes the links to drafts of the file. It  marks the file as new for the other users who can read it. If `version` is missing or is the current version,  the call returns 400. Without `url`, a `version` above the current one copies the current version. If the file  or the version does not exist, the call returns 404. If the content exceeds  the storage quota, the call returns 402. A file that another user locked also returns 403. Without `url`, the  call does not work for an encrypted file or a file that someone is editing. It also does not work for a file in  the trash or on a third-party storage.  Raises the `file.updated` webhook.
     * @summary Restore a file version
     * @param {FilesFilesApiRestoreFileVersionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public restoreFileVersion(requestParameters: FilesApiRestoreFileVersionRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).restoreFileVersion(requestParameters.fileId, requestParameters.version, requestParameters.url, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the content of a file with an edited copy and returns the file. Send the content as the `File` part  of a `multipart/form-data` body. Without that part, the call saves the raw request body. An empty body then  empties the file. The call does not download content from `downloadUri`. It reads only the extension from it,  when `fileExtension` is empty. If `fileExtension` differs from the stored format, the portal converts the  content. If a third-party storage cannot convert it, the portal saves a renamed copy. Requires editing access  to the file. Other callers get 403. The call changes data. Do not repeat it. Each call adds a version. If the  last save of the file was an autosave, the call replaces that version instead. With `forcesave` true, the call  saves an autosave and keeps the editing session open. Without it, the call closes a session opened with  `editingAlone` true. The call returns 403 if the file is locked by another user, is in Trash, or is encrypted.  It also returns 403 for a file in a private room. Without `forcesave`, it also returns 403 while the file is  open for co-editing. If the file does not exist, the call returns 404. If a string `fileId` points to a storage  account that is not connected, the call returns 400. If the content exceeds the storage quota, it returns 402.  For large content, use `POST api/2.0/files/file/{fileId}/edit_session`.  If the file is in a full connected storage other than SharePoint, the call returns 400.  The user has to free up space there first.  Raises the `file.updated` webhook for the saved file, also for a renamed copy in third-party storage, never `file.created`.
     * @summary Save edited file content
     * @param {FilesFilesApiSaveEditingFileFromFormRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public saveEditingFileFromForm(requestParameters: FilesApiSaveEditingFileFromFormRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Save edited file content (third-party storage)
     * @param {FilesFilesApiSaveEditingFileFromFormRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public saveEditingFileFromForm(requestParameters: FilesApiSaveEditingFileFromFormRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public saveEditingFileFromForm(requestParameters: FilesApiSaveEditingFileFromFormRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public saveEditingFileFromForm(requestParameters: FilesApiSaveEditingFileFromFormRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).saveEditingFileFromForm(requestParameters.fileId, requestParameters.downloadUri, requestParameters.fileExtension, requestParameters.file, requestParameters.forcesave, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Converts a file to PDF and saves the PDF as a new file in the folder from the body. It returns the created  file, and the source stays as it is. The call adds `.pdf` to `title`. An empty `title` uses the name of the  source. The document service converts the file within the request, so the call takes as long as the  conversion. Requires read access to the source file and the right to create files in the destination folder.  Other callers get 403. The call changes data. Do not repeat it. Each call adds another PDF with the same  title. In a third-party storage, each PDF gets a unique title instead. The call marks the result as new in the  room. It saves the result as a PDF form if the portal recognizes the source as a form. If the body has no  `folderId` or `title`, the call returns 400. A source with a password, a too large source, or a format without  PDF conversion also returns 400. If the file or the folder does not exist, the call returns 404. If the PDF  exceeds the storage quota, the call returns 402. To convert the file itself, use `PUT  api/2.0/files/file/{fileId}/checkconversion`. If the destination folder is in a full connected storage other  than SharePoint, the call returns 400. The user has to free up space there first. If the document service does  not answer or fails, the call returns 502 and creates no PDF.  Raises the `file.created` webhook.
     * @summary Save a file as PDF
     * @param {FilesFilesApiSaveFileAsPdfRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public saveFileAsPdf(requestParameters: FilesApiSaveFileAsPdfRequest & { id: number; saveAsPdfRequest: SaveAsPdfRequest }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Save a file as PDF (third-party storage)
     * @param {FilesFilesApiSaveFileAsPdfRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public saveFileAsPdf(requestParameters: FilesApiSaveFileAsPdfRequest & { id: string; saveAsPdfRequest: ThirdPartySaveAsPdfRequest }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public saveFileAsPdf(requestParameters: FilesApiSaveFileAsPdfRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public saveFileAsPdf(requestParameters: FilesApiSaveFileAsPdfRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).saveFileAsPdf(requestParameters.id, requestParameters.saveAsPdfRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Assigns the roles of a PDF form to users and starts the filling. The call marks the form as being filled and  records the caller as the user who started it. It notifies the users in the roles, except the caller. Members  who may only fill forms can then see the form. Each role has a name, an account, and a sequence number that  sets the turn. Roles with the same number are filled in parallel, and different numbers make a queue. The call  replaces the whole set of roles. In a virtual data room, an empty role list resets a stopped filling and  deletes the assignment. Elsewhere, or before a stop, an empty list returns 403. The call  reads the form id only from `formId` in the body. Send the same value in the route. The form must be a PDF in  a room. Requires the right to start or reset the filling, which a room manager and a content creator have.  Other callers get 403. The call changes data. Do not repeat it. In a virtual data room, a repeated call  returns 403. In a form-filling room, each call notifies the users in the roles again. If `roles` is missing,  the call returns 400. If the form does not exist, the call returns 403. To read the stored roles, use  `GET api/2.0/files/file/{fileId}/formroles`.
     * @summary Save form role mapping
     * @param {FilesFilesApiSaveFormRoleMappingRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public saveFormRoleMapping(requestParameters: FilesApiSaveFormRoleMappingRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).saveFormRoleMapping(requestParameters.fileId, requestParameters.saveFormRoleMappingDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns the Custom Filter mode of a spreadsheet on or off and returns the file. In this mode, the sorting and  filters of one user are visible only to that user. With the mode off, all users share the filters again.  Turning it on removes other users from the editing session. Requires the right to use the mode, which a room  manager has. Other callers get 403, including read-only access. Only the user who turned the mode on, a room  manager, or a DocSpace admin can turn it off. Other users get 403. The call  changes data, and you can repeat it with the same body. If the format does not support the mode, the call  returns 400. If no file has this id, the call returns 404.  An encrypted file of a private room returns 403 for every caller.
     * @summary Set the Custom Filter editing mode
     * @param {FilesFilesApiSetCustomFilterTagRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setCustomFilterTag(requestParameters: FilesApiSetCustomFilterTagRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Set the Custom Filter editing mode (third-party storage)
     * @param {FilesFilesApiSetCustomFilterTagRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setCustomFilterTag(requestParameters: FilesApiSetCustomFilterTagRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public setCustomFilterTag(requestParameters: FilesApiSetCustomFilterTagRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public setCustomFilterTag(requestParameters: FilesApiSetCustomFilterTagRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).setCustomFilterTag(requestParameters.fileId, requestParameters.customFilterRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stores the file keys that let the named users open a file of an end-to-end encrypted private room. Each entry  names the account, the public key, and the key encrypted with it. So the portal never gets the plain key. Before  the call, encrypt the key for each recipient with the public key from `GET  api/2.0/files/file/{fileId}/publickeys`. The call replaces the keys of the named accounts and keeps all other  keys. Requires read access to the file and the right to create content in the room. Other callers get 403. The  call changes data. You can repeat it with the same body. A missing file or one outside a private room also  returns 403. If `fileId` is neither a number nor the id of a third-party file, the call returns 404. A recipient  may also be a working external link that covers the file. Take its id and public key from the `isLink` entries  of `GET api/2.0/privacyroom/{roomId}/access`. The call skips other recipients without read access to the file,  and links of other items or revoked links. It returns them in `skippedUserIds`. To read the keys, use `GET  api/2.0/files/{fileId}/access`.
     * @summary Set file encryption information
     * @param {FilesFilesApiSetEncryptionInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setEncryptionInfo(requestParameters: FilesApiSetEncryptionInfoRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).setEncryptionInfo(requestParameters.fileId, requestParameters.accessRequestKeyDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates an external link of a file, or changes or revokes one, and returns the link. The value of `linkId`  decides the action. An unused id, including the empty one, creates a link. The id of an existing link changes  that link. The call applies every field each time, so a field that you leave out goes back to its default. An  `access` of `None` revokes the link, and the call returns an empty body. A later read does not create a revoked  primary link again. With `primary=true`, the link becomes the primary link of the file. For a PDF form in a  form-filling room, `FillForms` and `None` change the link of the room. Requires the right to share the file,  except in a private room. Other callers get 403. The call changes data. Do not repeat a call with an empty  `linkId`. Each such call creates another link. With any other `linkId`, you can repeat it with the same body.  The call returns 403 if links to this file cannot have this access level, or the link limit is reached. It also  returns 403 if the portal settings for external links forbid the change. It returns 400 if the password does not  meet the password policy or `expirationDate` is over 10 years ahead. A past `expirationDate` leaves the date of  the link as it is. If no file has this id, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. A  change of a link may leave them out. It may send only `linkSecretWraps`, to add a manager\'s wrap of the link\'s  secret. A new password sends a new `linkPrivateKeyEnc` and `linkProofHash` with the same `linkPublicKey`. Such a  link reads only and takes `passwordRequired` instead of `password`. A new link without `passwordRequired` asks  for a password. A changed link keeps its value, and only new key fields may change it. Only a file link with  `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`,  `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST  api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers set and revoke  links. Other callers get 403. A new such link without key fields also returns 403. One with other access or with  `denyDownload` also returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such  links are closed while the portal setting for them or the encrypted rooms app is off. An archived room and a  Virtual Data Room that restricts downloading also close them. Then setting a link returns 403. Revoking returns  403 too in an archived room and while the app is off. It returns 400 if `linkPublicKey` or `linkProofHash` is  not base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also  returns 400. A wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400. A  new `linkId` that belongs to a user, a group, or another link also returns 400. A changed link with another  `linkPublicKey` also returns 400. A changed `passwordRequired` without new key fields also returns 400. A change  that meets a revocation of the link under way returns 404. A change sent after the revocation sets a new link  under that id.
     * @summary Set a file external link
     * @param {FilesFilesApiSetFileExternalLinkRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setFileExternalLink(requestParameters: FilesApiSetFileExternalLinkRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).setFileExternalLink(requestParameters.id, requestParameters.fileLinkRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Moves a file to a position in its folder and returns the file with its new `order`. Positions start at 1. The  call shifts the file at that position and all files after it, so the folder has no gaps. A position past the  end puts the file last. In a dotted path such as `1.2.3`, the call reads only the last part. The order matters  only in rooms with indexed contents. Elsewhere, the call stores it, but nothing uses it. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. If  no file has this id, the call returns 404. If `order` is below 1 or is not a number, the call returns 400. To  move several items, use `PUT api/2.0/files/order`.  Raises the `file.updated` webhook when the order changes.
     * @summary Set file order
     * @param {FilesFilesApiSetFileOrderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setFileOrder(requestParameters: FilesApiSetFileOrderRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Set file order (third-party storage)
     * @param {FilesFilesApiSetFileOrderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setFileOrder(requestParameters: FilesApiSetFileOrderRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public setFileOrder(requestParameters: FilesApiSetFileOrderRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public setFileOrder(requestParameters: FilesApiSetFileOrderRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).setFileOrder(requestParameters.fileId, requestParameters.orderRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Moves several files and folders to new positions and returns the moved entries with their positions. Each item  of `items` names an entry, its type, and its position from 1. In a dotted path such as `1.2.3`, the call reads  only the last part. The call applies the items one by one in the sent order, and each item shifts its  neighbors. So the result depends on the order of `items`. Requires the right to manage the room of every  entry, which a room manager has. Other callers get 403. An entry outside a room also returns 403. The call  changes data, and you can repeat it with the same body. The request is not one transaction. If an item fails,  the items before it stay moved. The order matters only in rooms with indexed contents. If an entry does not  exist or has the wrong `entryType`, the call returns 404. If an `order` is below 1 or is not a number, the  call returns 400. For one file, use `PUT api/2.0/files/{fileId}/order`.  Raises the `folder.updated` webhook for every folder in the list whose order changes. Raises the `file.updated` webhook for every file in the list whose order changes.
     * @summary Set order of files
     * @param {FilesFilesApiSetFilesOrderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setFilesOrder(requestParameters: FilesApiSetFilesOrderRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).setFilesOrder(requestParameters.ordersRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Reports which fields of the original PDF form of a form-filling room the user renamed in the editor since it opened  `version`, told apart by the field ids the editor keeps. The editor sends it while editing, only when  `GET api/2.0/files/file/{fileId}/openedit` returns `trackFormFieldChanges` true. The caller  needs the right to edit the form; once its filling is started, a content creator keeps it only for a form they  created or started. A report replaces the previous one of the same `sessionId`, even after a forcesave, and one  whose `sequence` is not above the last of that session is dropped, so a repeated or late call is harmless; give  every editor tab its own `sessionId`. A field left out of `renames` kept its key. When the editor saves the  version, a renamed field keeps its earlier answers under its new name in the forms database and the spreadsheet  report. Ignored, still with 200: a `version` the form does not have yet, a compared one older than the last  earlier version with responses, a new session past 20 of one user on one version, a report past the renames the  form can keep. With Document Server Community Edition the call is refused with 403.
     * @summary Report renamed form fields
     * @param {FilesFilesApiSetFormFieldChangesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public setFormFieldChanges(requestParameters: FilesApiSetFormFieldChangesRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).setFormFieldChanges(requestParameters.fileId, requestParameters.setFormFieldChangesRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Opens an editing session on the file and returns its document key. An editor app passes this key to the document  service to join co-editing of this revision. While the session lasts, nobody can delete or move the file. With  `editingAlone` false, the portal asks the document service to track the document. The caller then needs the  right to edit, review, comment, fill forms, or edit filters. With `editingAlone` true, the caller claims the  file alone. If anybody already edits the file, the call returns 403. Requires editing access to the file. Other  callers get 403. With `editingAlone` true, an anonymous caller without editing access gets 401. The call changes  data, but not the document. While the session lasts, a repeated call with `editingAlone` true returns 403. That  call also deletes the portal\'s record of every editing session of the file. With `editingAlone` false, each call  returns the same key until the file gets a new version. A version from an autosave keeps the key. The call also  returns 403 if the file is locked or in Trash, or if the document service rejects tracking. If the file does not  exist, it returns 404. With `editingAlone` false, a format that the editors cannot open returns 415. To keep the  session alive, call `GET api/2.0/files/file/{fileId}/trackeditfile`. To end it, call that operation with  `isFinish` true.
     * @summary Open an editing session
     * @param {FilesFilesApiStartEditFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public startEditFile(requestParameters: FilesApiStartEditFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).startEditFile(requestParameters.fileId, requestParameters.startEditRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts filling of a PDF form in a form-filling room and returns the form. The portal saves the room, the  title, the starting account, and the original form id on the file. The portal then collects later submissions  for this form. For any other file, the call changes nothing and returns the file. A caller who cannot read the  file gets 403, whatever the file is. Requires a role in the room other than `FillForms`, or the right to edit  the room. Other callers get 403. The call changes data, and you can repeat it. A repeated call makes the caller  the starting account and takes the title from the current file name. The call also returns 403 for an encrypted  file. If the file does not exist, the call returns 404. To build a spreadsheet of the submitted answers, use  `POST api/2.0/files/file/{fileId}/xlsx`.
     * @summary Start filling a form
     * @param {FilesFilesApiStartFillingFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public startFillingFile(requestParameters: FilesApiStartFillingFileRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Start filling a form (third-party storage)
     * @param {FilesFilesApiStartFillingFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public startFillingFile(requestParameters: FilesApiStartFillingFileRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public startFillingFile(requestParameters: FilesApiStartFillingFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public startFillingFile(requestParameters: FilesApiStartFillingFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).startFillingFile(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Adds one file to the favorites of the calling account, or deletes it from them. If `favorite` is `true`, the  call adds the mark. If it is `false` or missing, the call deletes the mark. Other users do not see the mark,  and the file stays where it is. Any signed-in user can call it. Although this is a GET, the call changes data.  You can repeat it with the same value. The call skips an unknown file and a file without read access. It never  marks an encrypted file of a private room. It returns the value of `favorite` even when it changes nothing. To  see the result, use `GET api/2.0/files/@favorites`. A marked file in the trash is not listed there until it is  restored. To change the marks of several files and folders, use `POST api/2.0/files/favorites` or  `DELETE api/2.0/files/favorites`. If a string id points to a storage account that is not connected, the call  returns 400. It also returns 400 if `favorite` is not a boolean. If a string id names an unknown storage type,  the call returns 404.
     * @summary Set the file favorite status
     * @param {FilesFilesApiToggleFileFavoriteRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public toggleFileFavorite(requestParameters: FilesApiToggleFileFavoriteRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).toggleFileFavorite(requestParameters.fileId, requestParameters.favorite, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Keeps an editing session on the file alive, or ends it. An editor app calls it repeatedly while a document is  open. Pass in `docKeyForTrack` the key that `POST api/2.0/files/file/{fileId}/startedit` returned. If the key  matches neither the current revision nor the edited one, the call returns 403. The call tracks each `tabId`  separately, so several tabs and users can edit one file. With `isFinish` false, the call refreshes the entry,  and the file stays marked as edited. With `isFinish` true, the call deletes the entry of this tab. A refresh  requires the right to edit, review, comment, fill forms, or edit filters. Other callers get 403. An  anonymous caller needs an external link. Without a link, it gets 401. A refresh through a link that does not  allow editing also returns 401. The call changes data of the session, not the document. You can repeat it. On  success, `key` is true and `value` is empty. A failure returns an error code, not a false `key`. If the file  does not exist, the call returns 404. A refresh of a file that another user locked returns 403.
     * @summary Track an editing session
     * @param {FilesFilesApiTrackEditFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public trackEditFile(requestParameters: FilesApiTrackEditFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).trackEditFile(requestParameters.fileId, requestParameters.tabId, requestParameters.docKeyForTrack, requestParameters.isFinish, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Renames a file, restores one of its versions, or both, and returns the file. A non-empty `title` renames the  file but keeps the stored extension. So a rename cannot change the format. An empty `title` keeps the name. A  `lastVersion` above 0 restores that version as `POST api/2.0/files/file/{fileId}/restoreversion` does. With  both fields empty, the call only reads the file. Requires editing access to the file. Other callers get 403,  including a DocSpace admin who is not a room member. Renaming the file of another user also requires the room  manager role. A content creator can rename their own files. An anonymous caller without an external link  gets 401. The call changes data. You can repeat a rename with the same body, but each restore adds a version.  In Dropbox, SharePoint, and WebDAV storages, a rename changes the file id. A repeat then needs the new id from  the response. A rename marks the file as new for the other users who can read it. If `lastVersion` is the  current version, the call returns 400. A `lastVersion` above the current one copies the current version. If  the file or `lastVersion` does not exist, the call returns 404. For  a caller who may only fill forms, a form whose filling has not started also returns 404. If the restore  exceeds the room or user storage quota, the call returns 402. A file that another user locked also returns 403.  If the file is in a full connected storage other than SharePoint, the call can return 400. The user has to free  up space there first.  An encrypted file of a private room returns 403 for every caller.  Raises the `file.updated` webhook for a rename that takes effect, and again for a switch to `lastVersion`.
     * @summary Update a file
     * @param {FilesFilesApiUpdateFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public updateFile(requestParameters: FilesApiUpdateFileRequest & { fileId: number }, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Update a file (third-party storage)
     * @param {FilesFilesApiUpdateFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesApi
     */
    public updateFile(requestParameters: FilesApiUpdateFileRequest & { fileId: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFileWrapper>;
    public updateFile(requestParameters: FilesApiUpdateFileRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper | ThirdPartyFileWrapper>;
    public updateFile(requestParameters: FilesApiUpdateFileRequest, options?: RawAxiosRequestConfig) {
        return FilesApiFp(this.configuration).updateFile(requestParameters.fileId, requestParameters.updateFileRequest, options).then((request) => request(this.axios, this.basePath));
    }
}

