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
import type { AssignMetadataTemplates } from '../../models';
// @ts-ignore
import type { CreateMetadataTemplateRequestDto } from '../../models';
// @ts-ignore
import type { CustomFieldValueArrayWrapper } from '../../models';
// @ts-ignore
import type { EntryMetadataWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { MetadataFieldRequest } from '../../models';
// @ts-ignore
import type { MetadataFieldWrapper } from '../../models';
// @ts-ignore
import type { MetadataOperationWrapper } from '../../models';
// @ts-ignore
import type { MetadataTemplateArrayWrapper } from '../../models';
// @ts-ignore
import type { MetadataTemplateWrapper } from '../../models';
// @ts-ignore
import type { SetCustomFields } from '../../models';
// @ts-ignore
import type { SetMetadataValues } from '../../models';
// @ts-ignore
import type { UpdateFolderMetadataTemplateRequest } from '../../models';
// @ts-ignore
import type { UpdateMetadataFieldRequest } from '../../models';
// @ts-ignore
import type { UpdateMetadataTemplate } from '../../models';
/**
 * FilesMetadataApi - axios parameter creator
 * @export
 */
export const FilesMetadataApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Assigns metadata templates to a file. After this call, fill their fields with  `PUT api/2.0/files/metadata/file/{fileId}/values`. Requires editing access to the file. Other callers get 403. The  call changes data but writes no values. You can repeat it with the same body. The call skips templates that the  file already has, and an empty list changes nothing. If the file or any template does not exist, the call returns  404 and assigns nothing. The call returns 400 if the body has no `templateIds`. To remove a template, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}`.
         * @summary Assign templates to a file
         * @param {number} fileId The file ID.
         * @param {AssignMetadataTemplates} assignMetadataTemplates The parameters for assigning templates.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for assignFileTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/assign-file-templates/
         */
        assignFileTemplates: async (fileId: number, assignMetadataTemplates: AssignMetadataTemplates, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('assignFileTemplates', 'fileId', fileId)
            // verify required parameter 'assignMetadataTemplates' is not null or undefined
            assertParamExists('assignFileTemplates', 'assignMetadataTemplates', assignMetadataTemplates)

            const localVarPath = `/api/2.0/files/metadata/file/{fileId}/templates`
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
            localVarRequestOptions.data = serializeDataIfNeeded(assignMetadataTemplates, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Assigns metadata templates to a folder or a room. With `cascade` true, it also passes them down to the content.  Requires the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data but writes no values.  With `cascade` false, the assignment ends in the request. The response is then a completed operation without an  ID. With `cascade` true, the call also queues a pass over all folders and files below. The pass assigns the  templates and copies the values of the folder. The response is that pass with the `templateIds` it passes down.  Repeat `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. A failed  pass reports its `error` there. The `conflictResolveType` value `Skip` keeps an existing value below, and  `Overwrite` replaces it with the folder value. A folder below that cascades the same template keeps its own values for its  content. A template that already cascades keeps cascading. To turn a cascade off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. You can repeat the call. With `cascade`  true, each call queues a new pass. It runs after the earlier passes in the same room or section. If a pass with  the same templates and `conflictResolveType` has not started yet, the call returns it instead. An empty list  changes nothing. If the folder or any template does not exist, the call returns 404. The call returns 400 if the  body has no `templateIds`.
         * @summary Assign templates to a folder
         * @param {number} folderId The folder ID.
         * @param {AssignMetadataTemplates} assignMetadataTemplates The parameters for assigning templates.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for assignFolderTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/assign-folder-templates/
         */
        assignFolderTemplates: async (folderId: number, assignMetadataTemplates: AssignMetadataTemplates, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('assignFolderTemplates', 'folderId', folderId)
            // verify required parameter 'assignMetadataTemplates' is not null or undefined
            assertParamExists('assignFolderTemplates', 'assignMetadataTemplates', assignMetadataTemplates)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}/templates`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(assignMetadataTemplates, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Adds a field to a metadata template. Requires a DocSpace admin. Other callers get 403. The call changes data. A  repeated call returns 400, since the field name is then taken. A field without `order` goes after the last field  of the template. Entries with the template get the field without a value. The response is the created field with  the generated option IDs. If no template has this ID, the call returns 404. The call returns 400 if the name is  empty, over 255 characters, or taken in any case. It also returns 400 for an unknown type or wrong options. A  choice field needs at least one option, and its options must be unique. Other field types take no options.
         * @summary Add a metadata field
         * @param {number} templateId The template ID.
         * @param {MetadataFieldRequest} metadataFieldRequest The parameters of the field.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-field/
         */
        createField: async (templateId: number, metadataFieldRequest: MetadataFieldRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('createField', 'templateId', templateId)
            // verify required parameter 'metadataFieldRequest' is not null or undefined
            assertParamExists('createField', 'metadataFieldRequest', metadataFieldRequest)

            const localVarPath = `/api/2.0/files/metadata/templates/{templateId}/fields`
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(metadataFieldRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a metadata template of the portal together with its fields. Requires a DocSpace admin. Other callers  get 403. The call changes data. A repeated call returns 400, since the name is then taken. A field without `order` goes  after the fields with one, in the order of the request. The response is the created template with the generated  option IDs. The values of `PUT api/2.0/files/metadata/file/{fileId}/values` refer to these IDs. To add fields  later, use `POST api/2.0/files/metadata/templates/{templateId}/fields`. The call compares names regardless of case.  It returns 400 if `fields` is empty, or the name is empty, `System`, or taken. It also returns 400 for a name  over 255 characters, repeated field names, an unknown field type, or wrong options. A choice field needs at least  one option, and its options must be unique. Other field types take no options. If any field is invalid, the call  creates nothing.
         * @summary Create a metadata template
         * @param {CreateMetadataTemplateRequestDto} [createMetadataTemplateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-template/
         */
        createTemplate: async (createMetadataTemplateRequestDto?: CreateMetadataTemplateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/metadata/templates`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createMetadataTemplateRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes a metadata field with its values on all files, folders, and rooms. Requires a DocSpace admin. Other callers  get 403. The deletion cannot be undone. The template and its other fields stay. A template always keeps at least  one field. If this is the last field, the call returns 400 and deletes nothing. To delete the whole template, use  `DELETE api/2.0/files/metadata/templates/{templateId}`. If the template has no field with this ID, the call  returns 404. So a repeated call also returns 404.
         * @summary Delete a metadata field
         * @param {number} templateId The template ID.
         * @param {number} fieldId The field ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-field/
         */
        deleteField: async (templateId: number, fieldId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('deleteField', 'templateId', templateId)
            // verify required parameter 'fieldId' is not null or undefined
            assertParamExists('deleteField', 'fieldId', fieldId)

            const localVarPath = `/api/2.0/files/metadata/templates/{templateId}/fields/{fieldId}`
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)))
                .replace(`{${"fieldId"}}`, encodeURIComponent(String(fieldId)));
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
         * Deletes a metadata template with its fields, assignments, and the values of its fields on all files, folders,  and rooms. Requires a DocSpace admin. Other callers get 403. The deletion cannot be undone, and the call asks for  no confirmation. All entries lose the template immediately. The call returns 404 for an unknown ID, so a repeated  call also returns 404. To remove the template from one entry only, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` or  `DELETE api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.
         * @summary Delete a metadata template
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-template/
         */
        deleteTemplate: async (templateId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('deleteTemplate', 'templateId', templateId)

            const localVarPath = `/api/2.0/files/metadata/templates/{templateId}`
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
         * Returns the running cascade pass of a folder, or the most recent one if none is running. A pass starts with  `PUT api/2.0/files/metadata/folder/{folderId}/templates` or  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. Requires read access to the folder. Other  callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. The  `templateIds` field names the templates of the pass. The `progress` field is the share of the subtree done. A  failed pass has an `error`. A completed pass without an error has written all its templates and values. If the  folder has no pass to report, the response is a completed operation with empty `templateIds`. If no folder or room  has this ID, the call returns 404.
         * @summary Get cascade progress
         * @param {number} folderId The folder the operation acts on. Take the identifier from a listing such as `GET api/2.0/files/@root` or  `GET api/2.0/files/{folderId}`: a folder stored in the portal is numbered, while a folder in a connected  third-party account is named by an opaque string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCascadeProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-cascade-progress/
         */
        getCascadeProgress: async (folderId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('getCascadeProgress', 'folderId', folderId)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}/templates/progress`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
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
         * Returns the metadata templates of a file with their fields and values, and the custom text fields of the file. A  template can be assigned directly or inherited from a cascading folder above. The response does not tell these  apart. Requires read access to the file. Other callers get 403. An anonymous caller can use an external link to  the file or to a folder above it. Pass the link key in the `Request-Token` header or the `share` query parameter.  Without a session or a link key, the call returns 401. The call is read-only. A field without a value on the file  has no `value`. For a file, `cascade` is always false, and `conflictResolveType` is absent. The custom fields are  name and value pairs outside any template. A file without metadata returns empty lists. The `hasMetadataFields`  flag is true if a visible template has a field or the file has a custom field. After a write,  `PUT api/2.0/files/metadata/file/{fileId}/values` returns the same object. If no file has this ID, the call  returns 404.
         * @summary Get file metadata
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileMetadata operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-metadata/
         */
        getFileMetadata: async (fileId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getFileMetadata', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/metadata/file/{fileId}`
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
         * Returns the metadata templates of a folder or a room with their fields and values, and its custom text fields. A  template can be assigned directly or inherited from a cascading folder above. Requires read access to the folder.  Other callers get 403. An anonymous caller can use an external link to the folder or to a folder above it. Pass  the link key in the `Request-Token` header or the `share` query parameter. Without a session or a link key, the  call returns 401. The call is read-only. A field without a value on the folder has no `value`. A template has  `cascade` true if this folder passes it down to its content. Then `conflictResolveType` gives the rule for  existing values. Otherwise, `conflictResolveType` is absent. The custom fields are name and value pairs outside any  template. A folder without metadata returns empty lists. The `hasMetadataFields` flag is true if a visible  template has a field or the folder has a custom field. To turn a cascade on or off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. If no folder or room has this ID, the call  returns 404.
         * @summary Get folder metadata
         * @param {number} folderId The folder the operation acts on. Take the identifier from a listing such as `GET api/2.0/files/@root` or  `GET api/2.0/files/{folderId}`: a folder stored in the portal is numbered, while a folder in a connected  third-party account is named by an opaque string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFolderMetadata operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-folder-metadata/
         */
        getFolderMetadata: async (folderId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('getFolderMetadata', 'folderId', folderId)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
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
         * Returns one metadata template with its fields and the options of its choice fields. The fields come in display  order. Any signed-in user can call it. The call is read-only. Use it to get the names and fields of the IDs  in `assignedMetadataTemplates` of a file or a folder. If no template has this ID, the call returns 404.
         * @summary Get a metadata template
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-template/
         */
        getTemplate: async (templateId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('getTemplate', 'templateId', templateId)

            const localVarPath = `/api/2.0/files/metadata/templates/{templateId}`
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
         * Returns the metadata templates of the portal with their fields. A template is a set of fields that describes a file,  a folder, or a room. Any signed-in user can call it. The call is read-only. Every caller gets the same list. The  templates come in the order of their creation. Their fields come in display order, with the options of choice  fields. Without `visible`, the call returns both shown and hidden templates. The author and the last editor of a  template come as user objects. An empty list means the portal has no templates. The custom text fields of entries  are not templates, and the call does not return them. To read them, use `GET api/2.0/files/metadata/file/{fileId}`  or `GET api/2.0/files/metadata/folder/{folderId}`.
         * @summary Get metadata templates
         * @param {boolean} [visible] Filters the templates by their visibility.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-templates/
         */
        getTemplates: async (visible?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/metadata/templates`;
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

            if (visible !== undefined) {
                localVarQueryParameter['visible'] = visible;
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
         * Sets the custom text fields of a file. These are name and value pairs that need no template. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call matches names regardless of case. A listed name gets the value, and a null or empty value removes the field.  The call leaves the names that are not listed unchanged. A new name creates the field for the whole portal. When no  entry has a value for a name, the portal deletes that field. The text search and the `metadataFilters` of listings  find the values. The response is the custom fields of the file after the write. The call returns 400 for an empty  list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value over 8000. It  also returns 400 if the file would have more than 50 custom fields. If no file has this ID, the call returns 404.
         * @summary Set file custom fields
         * @param {number} fileId The file ID.
         * @param {SetCustomFields} setCustomFields The custom fields to set.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileCustomFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-custom-fields/
         */
        setFileCustomFields: async (fileId: number, setCustomFields: SetCustomFields, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('setFileCustomFields', 'fileId', fileId)
            // verify required parameter 'setCustomFields' is not null or undefined
            assertParamExists('setFileCustomFields', 'setCustomFields', setCustomFields)

            const localVarPath = `/api/2.0/files/metadata/file/{fileId}/customfields`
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
            localVarRequestOptions.data = serializeDataIfNeeded(setCustomFields, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Writes the values of metadata fields on a file. Requires editing access to the file. Other callers get 403. An  anonymous caller can use an external link that grants editing. Pass the link key in the `Request-Token` header or  the `share` query parameter. A link for viewing, commenting, reviewing, or form filling gets 403. Without a session  or a link key, the call returns 401. The call changes data, and you can repeat it with the same body. Each field  must belong to a template of the file, assigned with `PUT api/2.0/files/metadata/file/{fileId}/templates` or  inherited. Fill only the member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A  text value has at most 8000 characters. A single-choice field takes one option. An empty value clears the field.  The metadata filters of listings find the new values immediately. To set the custom text fields, use  `PUT api/2.0/files/metadata/file/{fileId}/customFields`. The response is the whole metadata of the file, as  `GET api/2.0/files/metadata/file/{fileId}` returns it. The call returns 400 if a value does not fit the field type  or limits. It also returns 400 for a field listed twice, a custom field, or a field of another template. If any  value is invalid, the call writes nothing. If the file or a field does not exist, the call returns 404.
         * @summary Set file metadata values
         * @param {number} fileId The file ID.
         * @param {SetMetadataValues} setMetadataValues The parameters for setting values.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileValues operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-values/
         */
        setFileValues: async (fileId: number, setMetadataValues: SetMetadataValues, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('setFileValues', 'fileId', fileId)
            // verify required parameter 'setMetadataValues' is not null or undefined
            assertParamExists('setFileValues', 'setMetadataValues', setMetadataValues)

            const localVarPath = `/api/2.0/files/metadata/file/{fileId}/values`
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
            localVarRequestOptions.data = serializeDataIfNeeded(setMetadataValues, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets the custom text fields of a folder or a room. These are name and value pairs that need no template. Requires  the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data, and you can repeat it with the same  body. The call matches names regardless of case. A listed name gets the value, and a null or empty value removes  the field. The call leaves the names that are not listed unchanged. A new name creates the field for the whole  portal. When no entry has a value for a name, the portal deletes that field. The custom fields never cascade to the  content of the folder. The response is the custom fields of the folder after the write. The call returns 400 for  an empty list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value  over 8000. It also returns 400 if the folder would have more than 50 custom fields. If no folder or room has this ID,  the call returns 404.
         * @summary Set folder custom fields
         * @param {number} folderId The folder ID.
         * @param {SetCustomFields} setCustomFields The custom fields to set.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFolderCustomFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-custom-fields/
         */
        setFolderCustomFields: async (folderId: number, setCustomFields: SetCustomFields, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('setFolderCustomFields', 'folderId', folderId)
            // verify required parameter 'setCustomFields' is not null or undefined
            assertParamExists('setFolderCustomFields', 'setCustomFields', setCustomFields)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}/customfields`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(setCustomFields, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Writes the values of metadata fields on a folder or a room. Requires the right to create content in the folder,  or a room manager for a room itself. Other callers get 403. The root folders of sections also  return 403. The call changes data, and you can repeat it with the same body. Each field must belong to a template  of the folder, assigned with `PUT api/2.0/files/metadata/folder/{folderId}/templates` or inherited. Fill only the  member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A text value has at most  8000 characters. A single-choice field takes one option. An empty value clears the field. The call writes on the  folder only. To pass the new values down, run the cascade again with `Overwrite`. To set the custom text fields,  use `PUT api/2.0/files/metadata/folder/{folderId}/customFields`. The response is the whole metadata of the folder.  The call returns 400 if a value does not fit the field type or limits. It also returns 400 for a field listed  twice, a custom field, or a field of another template. If any value is invalid, the call writes nothing. If the  folder or a field does not exist, the call returns 404.
         * @summary Set folder metadata values
         * @param {number} folderId The folder ID.
         * @param {SetMetadataValues} setMetadataValues The parameters for setting values.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFolderValues operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-values/
         */
        setFolderValues: async (folderId: number, setMetadataValues: SetMetadataValues, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('setFolderValues', 'folderId', folderId)
            // verify required parameter 'setMetadataValues' is not null or undefined
            assertParamExists('setFolderValues', 'setMetadataValues', setMetadataValues)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}/values`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(setMetadataValues, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Removes a metadata template from a file, together with the values of its fields. Requires editing access to the  file. Other callers get 403. The deletion of the values cannot be undone. The template stays on the portal and on other  entries. The call also removes a template inherited from a cascading folder. A later cascade from that folder  assigns it again. A repeated call changes nothing. If the file or the template does not exist, the call  returns 404.
         * @summary Unassign a template from a file
         * @param {number} fileId The file ID.
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unassignFileTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unassign-file-template/
         */
        unassignFileTemplate: async (fileId: number, templateId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('unassignFileTemplate', 'fileId', fileId)
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('unassignFileTemplate', 'templateId', templateId)

            const localVarPath = `/api/2.0/files/metadata/file/{fileId}/templates/{templateId}`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)))
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
         * Removes a metadata template from a folder or a room, together with the values of its fields. Requires the right to  create content in the folder, or a room manager for a room itself. Other callers get 403. The root folders  of sections also return 403. The deletion of the values cannot be undone. If this folder cascaded the  template, the cascade stops here. A running pass also stops for this template. The folders and files below keep  the template and their values as direct assignments. To remove it from them, call this operation or  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` on each entry. To stop the cascade but keep  the template and values on the folder, use `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.  Set `cascade` to false there. A repeated call changes nothing. If the folder or the template does not exist, the  call returns 404.
         * @summary Unassign a template from a folder
         * @param {number} folderId The folder ID.
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unassignFolderTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unassign-folder-template/
         */
        unassignFolderTemplate: async (folderId: number, templateId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('unassignFolderTemplate', 'folderId', folderId)
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('unassignFolderTemplate', 'templateId', templateId)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)))
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
         * Changes the name, the type, the options, or the display order of a metadata field. Requires a DocSpace admin.  Other callers get 403. The call changes data. A property left out keeps its value. The `options` list replaces  all options of the field. Send a new option without an ID. The response gives it a new ID. So a repeat replaces  the options of the first call with new options and new IDs. If an entry has selected one of them by then, the  repeat returns 400. To repeat safely, send the options with the IDs from the response. The values already written  stay as they are. The call returns 400 if another field of the template has the new name in any case. It also  returns 400 if you change the type of a field with values. It also returns 400 if you remove an option that an  entry has selected, or if the field is invalid. If the template has no field with this ID, the call returns 404.  A field of another template also returns 404.
         * @summary Update a metadata field
         * @param {number} templateId The template ID.
         * @param {number} fieldId The field ID.
         * @param {UpdateMetadataFieldRequest} updateMetadataFieldRequest The parameters of the field update.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-field/
         */
        updateField: async (templateId: number, fieldId: number, updateMetadataFieldRequest: UpdateMetadataFieldRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('updateField', 'templateId', templateId)
            // verify required parameter 'fieldId' is not null or undefined
            assertParamExists('updateField', 'fieldId', fieldId)
            // verify required parameter 'updateMetadataFieldRequest' is not null or undefined
            assertParamExists('updateField', 'updateMetadataFieldRequest', updateMetadataFieldRequest)

            const localVarPath = `/api/2.0/files/metadata/templates/{templateId}/fields/{fieldId}`
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)))
                .replace(`{${"fieldId"}}`, encodeURIComponent(String(fieldId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMetadataFieldRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns the cascade of a metadata template on a folder or a room on or off. The template stays on the folder. First,  assign the template with `PUT api/2.0/files/metadata/folder/{folderId}/templates`, or inherit it from a folder  above. Requires the right to create content in the folder, or a room manager for a room itself. Other  callers get 403. The root folders of sections also return 403. The call changes data. With `cascade` true, the  template cascades with the given `conflictResolveType`. An inherited assignment becomes the folder\'s own. The call  queues a pass, even if the cascade was already on. The response is that pass. Repeat  `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. With `cascade`  false or left out, the call turns the cascade off. The folder then keeps the template and its values. The entries  below keep them as their own assignments. New entries no longer inherit the template from this folder. A running  pass stops at its next batch. The response is then a completed operation without an ID, and the call ignores  `conflictResolveType`. You can repeat the call. With `cascade` true, each call queues a new pass. It runs after  the earlier passes in the same room or section. If a pass of this template with the same `conflictResolveType`  has not started yet, the call returns it instead. The call returns 404 if the folder or template does not exist,  or the template is not on the folder. If the body cannot be read, the call returns 400.
         * @summary Update a template assignment on a folder
         * @param {number} folderId The folder ID.
         * @param {number} templateId The ID of a template the folder already carries.
         * @param {UpdateFolderMetadataTemplateRequest} updateFolderMetadataTemplateRequest The new state of the assignment.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFolderTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-folder-template/
         */
        updateFolderTemplate: async (folderId: number, templateId: number, updateFolderMetadataTemplateRequest: UpdateFolderMetadataTemplateRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('updateFolderTemplate', 'folderId', folderId)
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('updateFolderTemplate', 'templateId', templateId)
            // verify required parameter 'updateFolderMetadataTemplateRequest' is not null or undefined
            assertParamExists('updateFolderTemplate', 'updateFolderMetadataTemplateRequest', updateFolderMetadataTemplateRequest)

            const localVarPath = `/api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)))
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateFolderMetadataTemplateRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Renames a metadata template or changes whether it is shown in the pickers. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. A property left out keeps its  value. This call does not change the fields. To change a field, use  `PUT api/2.0/files/metadata/templates/{templateId}/fields/{fieldId}`. With `visible` false, the template keeps its  assignments and values. Its fields leave the pickers, the filling, and the default text search. An entry with the  template then has `hasMetadataFields` false if no other visible template or custom field gives it fields. With  `visible` true, the call reverses this. The response is the whole template with its fields. If no template has  this ID, the call returns 404. The call returns 400 if another template has the new name in any case. It also  returns 400 for a name over 255 characters.
         * @summary Update a metadata template
         * @param {number} templateId The template ID.
         * @param {UpdateMetadataTemplate} updateMetadataTemplate The parameters for updating the template.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-template/
         */
        updateTemplate: async (templateId: number, updateMetadataTemplate: UpdateMetadataTemplate, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'templateId' is not null or undefined
            assertParamExists('updateTemplate', 'templateId', templateId)
            // verify required parameter 'updateMetadataTemplate' is not null or undefined
            assertParamExists('updateTemplate', 'updateMetadataTemplate', updateMetadataTemplate)

            const localVarPath = `/api/2.0/files/metadata/templates/{templateId}`
                .replace(`{${"templateId"}}`, encodeURIComponent(String(templateId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMetadataTemplate, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * FilesMetadataApi - functional programming interface
 * @export
 */
export const FilesMetadataApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = FilesMetadataApiAxiosParamCreator(configuration)
    return {
        /**
         * Assigns metadata templates to a file. After this call, fill their fields with  `PUT api/2.0/files/metadata/file/{fileId}/values`. Requires editing access to the file. Other callers get 403. The  call changes data but writes no values. You can repeat it with the same body. The call skips templates that the  file already has, and an empty list changes nothing. If the file or any template does not exist, the call returns  404 and assigns nothing. The call returns 400 if the body has no `templateIds`. To remove a template, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}`.
         * @summary Assign templates to a file
         * @param {number} fileId The file ID.
         * @param {AssignMetadataTemplates} assignMetadataTemplates The parameters for assigning templates.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for assignFileTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/assign-file-templates/
         */
        async assignFileTemplates(fileId: number, assignMetadataTemplates: AssignMetadataTemplates, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.assignFileTemplates(fileId, assignMetadataTemplates, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.assignFileTemplates']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Assigns metadata templates to a folder or a room. With `cascade` true, it also passes them down to the content.  Requires the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data but writes no values.  With `cascade` false, the assignment ends in the request. The response is then a completed operation without an  ID. With `cascade` true, the call also queues a pass over all folders and files below. The pass assigns the  templates and copies the values of the folder. The response is that pass with the `templateIds` it passes down.  Repeat `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. A failed  pass reports its `error` there. The `conflictResolveType` value `Skip` keeps an existing value below, and  `Overwrite` replaces it with the folder value. A folder below that cascades the same template keeps its own values for its  content. A template that already cascades keeps cascading. To turn a cascade off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. You can repeat the call. With `cascade`  true, each call queues a new pass. It runs after the earlier passes in the same room or section. If a pass with  the same templates and `conflictResolveType` has not started yet, the call returns it instead. An empty list  changes nothing. If the folder or any template does not exist, the call returns 404. The call returns 400 if the  body has no `templateIds`.
         * @summary Assign templates to a folder
         * @param {number} folderId The folder ID.
         * @param {AssignMetadataTemplates} assignMetadataTemplates The parameters for assigning templates.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for assignFolderTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/assign-folder-templates/
         */
        async assignFolderTemplates(folderId: number, assignMetadataTemplates: AssignMetadataTemplates, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.assignFolderTemplates(folderId, assignMetadataTemplates, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.assignFolderTemplates']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Adds a field to a metadata template. Requires a DocSpace admin. Other callers get 403. The call changes data. A  repeated call returns 400, since the field name is then taken. A field without `order` goes after the last field  of the template. Entries with the template get the field without a value. The response is the created field with  the generated option IDs. If no template has this ID, the call returns 404. The call returns 400 if the name is  empty, over 255 characters, or taken in any case. It also returns 400 for an unknown type or wrong options. A  choice field needs at least one option, and its options must be unique. Other field types take no options.
         * @summary Add a metadata field
         * @param {number} templateId The template ID.
         * @param {MetadataFieldRequest} metadataFieldRequest The parameters of the field.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-field/
         */
        async createField(templateId: number, metadataFieldRequest: MetadataFieldRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataFieldWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createField(templateId, metadataFieldRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.createField']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a metadata template of the portal together with its fields. Requires a DocSpace admin. Other callers  get 403. The call changes data. A repeated call returns 400, since the name is then taken. A field without `order` goes  after the fields with one, in the order of the request. The response is the created template with the generated  option IDs. The values of `PUT api/2.0/files/metadata/file/{fileId}/values` refer to these IDs. To add fields  later, use `POST api/2.0/files/metadata/templates/{templateId}/fields`. The call compares names regardless of case.  It returns 400 if `fields` is empty, or the name is empty, `System`, or taken. It also returns 400 for a name  over 255 characters, repeated field names, an unknown field type, or wrong options. A choice field needs at least  one option, and its options must be unique. Other field types take no options. If any field is invalid, the call  creates nothing.
         * @summary Create a metadata template
         * @param {CreateMetadataTemplateRequestDto} [createMetadataTemplateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-template/
         */
        async createTemplate(createMetadataTemplateRequestDto?: CreateMetadataTemplateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataTemplateWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createTemplate(createMetadataTemplateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.createTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a metadata field with its values on all files, folders, and rooms. Requires a DocSpace admin. Other callers  get 403. The deletion cannot be undone. The template and its other fields stay. A template always keeps at least  one field. If this is the last field, the call returns 400 and deletes nothing. To delete the whole template, use  `DELETE api/2.0/files/metadata/templates/{templateId}`. If the template has no field with this ID, the call  returns 404. So a repeated call also returns 404.
         * @summary Delete a metadata field
         * @param {number} templateId The template ID.
         * @param {number} fieldId The field ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-field/
         */
        async deleteField(templateId: number, fieldId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteField(templateId, fieldId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.deleteField']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a metadata template with its fields, assignments, and the values of its fields on all files, folders,  and rooms. Requires a DocSpace admin. Other callers get 403. The deletion cannot be undone, and the call asks for  no confirmation. All entries lose the template immediately. The call returns 404 for an unknown ID, so a repeated  call also returns 404. To remove the template from one entry only, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` or  `DELETE api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.
         * @summary Delete a metadata template
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-template/
         */
        async deleteTemplate(templateId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteTemplate(templateId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.deleteTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the running cascade pass of a folder, or the most recent one if none is running. A pass starts with  `PUT api/2.0/files/metadata/folder/{folderId}/templates` or  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. Requires read access to the folder. Other  callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. The  `templateIds` field names the templates of the pass. The `progress` field is the share of the subtree done. A  failed pass has an `error`. A completed pass without an error has written all its templates and values. If the  folder has no pass to report, the response is a completed operation with empty `templateIds`. If no folder or room  has this ID, the call returns 404.
         * @summary Get cascade progress
         * @param {number} folderId The folder the operation acts on. Take the identifier from a listing such as `GET api/2.0/files/@root` or  `GET api/2.0/files/{folderId}`: a folder stored in the portal is numbered, while a folder in a connected  third-party account is named by an opaque string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCascadeProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-cascade-progress/
         */
        async getCascadeProgress(folderId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCascadeProgress(folderId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.getCascadeProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the metadata templates of a file with their fields and values, and the custom text fields of the file. A  template can be assigned directly or inherited from a cascading folder above. The response does not tell these  apart. Requires read access to the file. Other callers get 403. An anonymous caller can use an external link to  the file or to a folder above it. Pass the link key in the `Request-Token` header or the `share` query parameter.  Without a session or a link key, the call returns 401. The call is read-only. A field without a value on the file  has no `value`. For a file, `cascade` is always false, and `conflictResolveType` is absent. The custom fields are  name and value pairs outside any template. A file without metadata returns empty lists. The `hasMetadataFields`  flag is true if a visible template has a field or the file has a custom field. After a write,  `PUT api/2.0/files/metadata/file/{fileId}/values` returns the same object. If no file has this ID, the call  returns 404.
         * @summary Get file metadata
         * @param {number} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileMetadata operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-metadata/
         */
        async getFileMetadata(fileId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntryMetadataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFileMetadata(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.getFileMetadata']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the metadata templates of a folder or a room with their fields and values, and its custom text fields. A  template can be assigned directly or inherited from a cascading folder above. Requires read access to the folder.  Other callers get 403. An anonymous caller can use an external link to the folder or to a folder above it. Pass  the link key in the `Request-Token` header or the `share` query parameter. Without a session or a link key, the  call returns 401. The call is read-only. A field without a value on the folder has no `value`. A template has  `cascade` true if this folder passes it down to its content. Then `conflictResolveType` gives the rule for  existing values. Otherwise, `conflictResolveType` is absent. The custom fields are name and value pairs outside any  template. A folder without metadata returns empty lists. The `hasMetadataFields` flag is true if a visible  template has a field or the folder has a custom field. To turn a cascade on or off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. If no folder or room has this ID, the call  returns 404.
         * @summary Get folder metadata
         * @param {number} folderId The folder the operation acts on. Take the identifier from a listing such as `GET api/2.0/files/@root` or  `GET api/2.0/files/{folderId}`: a folder stored in the portal is numbered, while a folder in a connected  third-party account is named by an opaque string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFolderMetadata operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-folder-metadata/
         */
        async getFolderMetadata(folderId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntryMetadataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFolderMetadata(folderId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.getFolderMetadata']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one metadata template with its fields and the options of its choice fields. The fields come in display  order. Any signed-in user can call it. The call is read-only. Use it to get the names and fields of the IDs  in `assignedMetadataTemplates` of a file or a folder. If no template has this ID, the call returns 404.
         * @summary Get a metadata template
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-template/
         */
        async getTemplate(templateId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataTemplateWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTemplate(templateId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.getTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the metadata templates of the portal with their fields. A template is a set of fields that describes a file,  a folder, or a room. Any signed-in user can call it. The call is read-only. Every caller gets the same list. The  templates come in the order of their creation. Their fields come in display order, with the options of choice  fields. Without `visible`, the call returns both shown and hidden templates. The author and the last editor of a  template come as user objects. An empty list means the portal has no templates. The custom text fields of entries  are not templates, and the call does not return them. To read them, use `GET api/2.0/files/metadata/file/{fileId}`  or `GET api/2.0/files/metadata/folder/{folderId}`.
         * @summary Get metadata templates
         * @param {boolean} [visible] Filters the templates by their visibility.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-templates/
         */
        async getTemplates(visible?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataTemplateArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTemplates(visible, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.getTemplates']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the custom text fields of a file. These are name and value pairs that need no template. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call matches names regardless of case. A listed name gets the value, and a null or empty value removes the field.  The call leaves the names that are not listed unchanged. A new name creates the field for the whole portal. When no  entry has a value for a name, the portal deletes that field. The text search and the `metadataFilters` of listings  find the values. The response is the custom fields of the file after the write. The call returns 400 for an empty  list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value over 8000. It  also returns 400 if the file would have more than 50 custom fields. If no file has this ID, the call returns 404.
         * @summary Set file custom fields
         * @param {number} fileId The file ID.
         * @param {SetCustomFields} setCustomFields The custom fields to set.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileCustomFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-custom-fields/
         */
        async setFileCustomFields(fileId: number, setCustomFields: SetCustomFields, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CustomFieldValueArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFileCustomFields(fileId, setCustomFields, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.setFileCustomFields']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Writes the values of metadata fields on a file. Requires editing access to the file. Other callers get 403. An  anonymous caller can use an external link that grants editing. Pass the link key in the `Request-Token` header or  the `share` query parameter. A link for viewing, commenting, reviewing, or form filling gets 403. Without a session  or a link key, the call returns 401. The call changes data, and you can repeat it with the same body. Each field  must belong to a template of the file, assigned with `PUT api/2.0/files/metadata/file/{fileId}/templates` or  inherited. Fill only the member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A  text value has at most 8000 characters. A single-choice field takes one option. An empty value clears the field.  The metadata filters of listings find the new values immediately. To set the custom text fields, use  `PUT api/2.0/files/metadata/file/{fileId}/customFields`. The response is the whole metadata of the file, as  `GET api/2.0/files/metadata/file/{fileId}` returns it. The call returns 400 if a value does not fit the field type  or limits. It also returns 400 for a field listed twice, a custom field, or a field of another template. If any  value is invalid, the call writes nothing. If the file or a field does not exist, the call returns 404.
         * @summary Set file metadata values
         * @param {number} fileId The file ID.
         * @param {SetMetadataValues} setMetadataValues The parameters for setting values.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileValues operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-values/
         */
        async setFileValues(fileId: number, setMetadataValues: SetMetadataValues, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntryMetadataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFileValues(fileId, setMetadataValues, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.setFileValues']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the custom text fields of a folder or a room. These are name and value pairs that need no template. Requires  the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data, and you can repeat it with the same  body. The call matches names regardless of case. A listed name gets the value, and a null or empty value removes  the field. The call leaves the names that are not listed unchanged. A new name creates the field for the whole  portal. When no entry has a value for a name, the portal deletes that field. The custom fields never cascade to the  content of the folder. The response is the custom fields of the folder after the write. The call returns 400 for  an empty list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value  over 8000. It also returns 400 if the folder would have more than 50 custom fields. If no folder or room has this ID,  the call returns 404.
         * @summary Set folder custom fields
         * @param {number} folderId The folder ID.
         * @param {SetCustomFields} setCustomFields The custom fields to set.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFolderCustomFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-custom-fields/
         */
        async setFolderCustomFields(folderId: number, setCustomFields: SetCustomFields, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CustomFieldValueArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFolderCustomFields(folderId, setCustomFields, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.setFolderCustomFields']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Writes the values of metadata fields on a folder or a room. Requires the right to create content in the folder,  or a room manager for a room itself. Other callers get 403. The root folders of sections also  return 403. The call changes data, and you can repeat it with the same body. Each field must belong to a template  of the folder, assigned with `PUT api/2.0/files/metadata/folder/{folderId}/templates` or inherited. Fill only the  member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A text value has at most  8000 characters. A single-choice field takes one option. An empty value clears the field. The call writes on the  folder only. To pass the new values down, run the cascade again with `Overwrite`. To set the custom text fields,  use `PUT api/2.0/files/metadata/folder/{folderId}/customFields`. The response is the whole metadata of the folder.  The call returns 400 if a value does not fit the field type or limits. It also returns 400 for a field listed  twice, a custom field, or a field of another template. If any value is invalid, the call writes nothing. If the  folder or a field does not exist, the call returns 404.
         * @summary Set folder metadata values
         * @param {number} folderId The folder ID.
         * @param {SetMetadataValues} setMetadataValues The parameters for setting values.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFolderValues operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-values/
         */
        async setFolderValues(folderId: number, setMetadataValues: SetMetadataValues, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntryMetadataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFolderValues(folderId, setMetadataValues, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.setFolderValues']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Removes a metadata template from a file, together with the values of its fields. Requires editing access to the  file. Other callers get 403. The deletion of the values cannot be undone. The template stays on the portal and on other  entries. The call also removes a template inherited from a cascading folder. A later cascade from that folder  assigns it again. A repeated call changes nothing. If the file or the template does not exist, the call  returns 404.
         * @summary Unassign a template from a file
         * @param {number} fileId The file ID.
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unassignFileTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unassign-file-template/
         */
        async unassignFileTemplate(fileId: number, templateId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unassignFileTemplate(fileId, templateId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.unassignFileTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Removes a metadata template from a folder or a room, together with the values of its fields. Requires the right to  create content in the folder, or a room manager for a room itself. Other callers get 403. The root folders  of sections also return 403. The deletion of the values cannot be undone. If this folder cascaded the  template, the cascade stops here. A running pass also stops for this template. The folders and files below keep  the template and their values as direct assignments. To remove it from them, call this operation or  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` on each entry. To stop the cascade but keep  the template and values on the folder, use `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.  Set `cascade` to false there. A repeated call changes nothing. If the folder or the template does not exist, the  call returns 404.
         * @summary Unassign a template from a folder
         * @param {number} folderId The folder ID.
         * @param {number} templateId The template ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unassignFolderTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unassign-folder-template/
         */
        async unassignFolderTemplate(folderId: number, templateId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unassignFolderTemplate(folderId, templateId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.unassignFolderTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the name, the type, the options, or the display order of a metadata field. Requires a DocSpace admin.  Other callers get 403. The call changes data. A property left out keeps its value. The `options` list replaces  all options of the field. Send a new option without an ID. The response gives it a new ID. So a repeat replaces  the options of the first call with new options and new IDs. If an entry has selected one of them by then, the  repeat returns 400. To repeat safely, send the options with the IDs from the response. The values already written  stay as they are. The call returns 400 if another field of the template has the new name in any case. It also  returns 400 if you change the type of a field with values. It also returns 400 if you remove an option that an  entry has selected, or if the field is invalid. If the template has no field with this ID, the call returns 404.  A field of another template also returns 404.
         * @summary Update a metadata field
         * @param {number} templateId The template ID.
         * @param {number} fieldId The field ID.
         * @param {UpdateMetadataFieldRequest} updateMetadataFieldRequest The parameters of the field update.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-field/
         */
        async updateField(templateId: number, fieldId: number, updateMetadataFieldRequest: UpdateMetadataFieldRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataFieldWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateField(templateId, fieldId, updateMetadataFieldRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.updateField']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns the cascade of a metadata template on a folder or a room on or off. The template stays on the folder. First,  assign the template with `PUT api/2.0/files/metadata/folder/{folderId}/templates`, or inherit it from a folder  above. Requires the right to create content in the folder, or a room manager for a room itself. Other  callers get 403. The root folders of sections also return 403. The call changes data. With `cascade` true, the  template cascades with the given `conflictResolveType`. An inherited assignment becomes the folder\'s own. The call  queues a pass, even if the cascade was already on. The response is that pass. Repeat  `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. With `cascade`  false or left out, the call turns the cascade off. The folder then keeps the template and its values. The entries  below keep them as their own assignments. New entries no longer inherit the template from this folder. A running  pass stops at its next batch. The response is then a completed operation without an ID, and the call ignores  `conflictResolveType`. You can repeat the call. With `cascade` true, each call queues a new pass. It runs after  the earlier passes in the same room or section. If a pass of this template with the same `conflictResolveType`  has not started yet, the call returns it instead. The call returns 404 if the folder or template does not exist,  or the template is not on the folder. If the body cannot be read, the call returns 400.
         * @summary Update a template assignment on a folder
         * @param {number} folderId The folder ID.
         * @param {number} templateId The ID of a template the folder already carries.
         * @param {UpdateFolderMetadataTemplateRequest} updateFolderMetadataTemplateRequest The new state of the assignment.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFolderTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-folder-template/
         */
        async updateFolderTemplate(folderId: number, templateId: number, updateFolderMetadataTemplateRequest: UpdateFolderMetadataTemplateRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateFolderTemplate(folderId, templateId, updateFolderMetadataTemplateRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.updateFolderTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Renames a metadata template or changes whether it is shown in the pickers. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. A property left out keeps its  value. This call does not change the fields. To change a field, use  `PUT api/2.0/files/metadata/templates/{templateId}/fields/{fieldId}`. With `visible` false, the template keeps its  assignments and values. Its fields leave the pickers, the filling, and the default text search. An entry with the  template then has `hasMetadataFields` false if no other visible template or custom field gives it fields. With  `visible` true, the call reverses this. The response is the whole template with its fields. If no template has  this ID, the call returns 404. The call returns 400 if another template has the new name in any case. It also  returns 400 for a name over 255 characters.
         * @summary Update a metadata template
         * @param {number} templateId The template ID.
         * @param {UpdateMetadataTemplate} updateMetadataTemplate The parameters for updating the template.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-template/
         */
        async updateTemplate(templateId: number, updateMetadataTemplate: UpdateMetadataTemplate, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MetadataTemplateWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateTemplate(templateId, updateMetadataTemplate, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesMetadataApi.updateTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * FilesMetadataApi - factory interface
 * @export
 */
export const FilesMetadataApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = FilesMetadataApiFp(configuration)
    return {
        /**
         * Assigns metadata templates to a file. After this call, fill their fields with  `PUT api/2.0/files/metadata/file/{fileId}/values`. Requires editing access to the file. Other callers get 403. The  call changes data but writes no values. You can repeat it with the same body. The call skips templates that the  file already has, and an empty list changes nothing. If the file or any template does not exist, the call returns  404 and assigns nothing. The call returns 400 if the body has no `templateIds`. To remove a template, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}`.
         * @summary Assign templates to a file
         * @param {FilesMetadataApiAssignFileTemplatesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for assignFileTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/assign-file-templates/
         * @throws {RequiredError}
         */
        assignFileTemplates(requestParameters: FilesMetadataApiAssignFileTemplatesRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.assignFileTemplates(requestParameters.fileId, requestParameters.assignMetadataTemplates, options).then((request) => request(axios, basePath));
        },
        /**
         * Assigns metadata templates to a folder or a room. With `cascade` true, it also passes them down to the content.  Requires the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data but writes no values.  With `cascade` false, the assignment ends in the request. The response is then a completed operation without an  ID. With `cascade` true, the call also queues a pass over all folders and files below. The pass assigns the  templates and copies the values of the folder. The response is that pass with the `templateIds` it passes down.  Repeat `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. A failed  pass reports its `error` there. The `conflictResolveType` value `Skip` keeps an existing value below, and  `Overwrite` replaces it with the folder value. A folder below that cascades the same template keeps its own values for its  content. A template that already cascades keeps cascading. To turn a cascade off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. You can repeat the call. With `cascade`  true, each call queues a new pass. It runs after the earlier passes in the same room or section. If a pass with  the same templates and `conflictResolveType` has not started yet, the call returns it instead. An empty list  changes nothing. If the folder or any template does not exist, the call returns 404. The call returns 400 if the  body has no `templateIds`.
         * @summary Assign templates to a folder
         * @param {FilesMetadataApiAssignFolderTemplatesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for assignFolderTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/assign-folder-templates/
         * @throws {RequiredError}
         */
        assignFolderTemplates(requestParameters: FilesMetadataApiAssignFolderTemplatesRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataOperationWrapper> {
            return localVarFp.assignFolderTemplates(requestParameters.folderId, requestParameters.assignMetadataTemplates, options).then((request) => request(axios, basePath));
        },
        /**
         * Adds a field to a metadata template. Requires a DocSpace admin. Other callers get 403. The call changes data. A  repeated call returns 400, since the field name is then taken. A field without `order` goes after the last field  of the template. Entries with the template get the field without a value. The response is the created field with  the generated option IDs. If no template has this ID, the call returns 404. The call returns 400 if the name is  empty, over 255 characters, or taken in any case. It also returns 400 for an unknown type or wrong options. A  choice field needs at least one option, and its options must be unique. Other field types take no options.
         * @summary Add a metadata field
         * @param {FilesMetadataApiCreateFieldRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-field/
         * @throws {RequiredError}
         */
        createField(requestParameters: FilesMetadataApiCreateFieldRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataFieldWrapper> {
            return localVarFp.createField(requestParameters.templateId, requestParameters.metadataFieldRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a metadata template of the portal together with its fields. Requires a DocSpace admin. Other callers  get 403. The call changes data. A repeated call returns 400, since the name is then taken. A field without `order` goes  after the fields with one, in the order of the request. The response is the created template with the generated  option IDs. The values of `PUT api/2.0/files/metadata/file/{fileId}/values` refer to these IDs. To add fields  later, use `POST api/2.0/files/metadata/templates/{templateId}/fields`. The call compares names regardless of case.  It returns 400 if `fields` is empty, or the name is empty, `System`, or taken. It also returns 400 for a name  over 255 characters, repeated field names, an unknown field type, or wrong options. A choice field needs at least  one option, and its options must be unique. Other field types take no options. If any field is invalid, the call  creates nothing.
         * @summary Create a metadata template
         * @param {FilesMetadataApiCreateTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-template/
         * @throws {RequiredError}
         */
        createTemplate(requestParameters: FilesMetadataApiCreateTemplateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<MetadataTemplateWrapper> {
            return localVarFp.createTemplate(requestParameters.createMetadataTemplateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a metadata field with its values on all files, folders, and rooms. Requires a DocSpace admin. Other callers  get 403. The deletion cannot be undone. The template and its other fields stay. A template always keeps at least  one field. If this is the last field, the call returns 400 and deletes nothing. To delete the whole template, use  `DELETE api/2.0/files/metadata/templates/{templateId}`. If the template has no field with this ID, the call  returns 404. So a repeated call also returns 404.
         * @summary Delete a metadata field
         * @param {FilesMetadataApiDeleteFieldRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-field/
         * @throws {RequiredError}
         */
        deleteField(requestParameters: FilesMetadataApiDeleteFieldRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteField(requestParameters.templateId, requestParameters.fieldId, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a metadata template with its fields, assignments, and the values of its fields on all files, folders,  and rooms. Requires a DocSpace admin. Other callers get 403. The deletion cannot be undone, and the call asks for  no confirmation. All entries lose the template immediately. The call returns 404 for an unknown ID, so a repeated  call also returns 404. To remove the template from one entry only, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` or  `DELETE api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.
         * @summary Delete a metadata template
         * @param {FilesMetadataApiDeleteTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-template/
         * @throws {RequiredError}
         */
        deleteTemplate(requestParameters: FilesMetadataApiDeleteTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteTemplate(requestParameters.templateId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the running cascade pass of a folder, or the most recent one if none is running. A pass starts with  `PUT api/2.0/files/metadata/folder/{folderId}/templates` or  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. Requires read access to the folder. Other  callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. The  `templateIds` field names the templates of the pass. The `progress` field is the share of the subtree done. A  failed pass has an `error`. A completed pass without an error has written all its templates and values. If the  folder has no pass to report, the response is a completed operation with empty `templateIds`. If no folder or room  has this ID, the call returns 404.
         * @summary Get cascade progress
         * @param {FilesMetadataApiGetCascadeProgressRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCascadeProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-cascade-progress/
         * @throws {RequiredError}
         */
        getCascadeProgress(requestParameters: FilesMetadataApiGetCascadeProgressRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataOperationWrapper> {
            return localVarFp.getCascadeProgress(requestParameters.folderId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the metadata templates of a file with their fields and values, and the custom text fields of the file. A  template can be assigned directly or inherited from a cascading folder above. The response does not tell these  apart. Requires read access to the file. Other callers get 403. An anonymous caller can use an external link to  the file or to a folder above it. Pass the link key in the `Request-Token` header or the `share` query parameter.  Without a session or a link key, the call returns 401. The call is read-only. A field without a value on the file  has no `value`. For a file, `cascade` is always false, and `conflictResolveType` is absent. The custom fields are  name and value pairs outside any template. A file without metadata returns empty lists. The `hasMetadataFields`  flag is true if a visible template has a field or the file has a custom field. After a write,  `PUT api/2.0/files/metadata/file/{fileId}/values` returns the same object. If no file has this ID, the call  returns 404.
         * @summary Get file metadata
         * @param {FilesMetadataApiGetFileMetadataRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFileMetadata operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-metadata/
         * @throws {RequiredError}
         */
        getFileMetadata(requestParameters: FilesMetadataApiGetFileMetadataRequest, options?: RawAxiosRequestConfig): AxiosPromise<EntryMetadataWrapper> {
            return localVarFp.getFileMetadata(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the metadata templates of a folder or a room with their fields and values, and its custom text fields. A  template can be assigned directly or inherited from a cascading folder above. Requires read access to the folder.  Other callers get 403. An anonymous caller can use an external link to the folder or to a folder above it. Pass  the link key in the `Request-Token` header or the `share` query parameter. Without a session or a link key, the  call returns 401. The call is read-only. A field without a value on the folder has no `value`. A template has  `cascade` true if this folder passes it down to its content. Then `conflictResolveType` gives the rule for  existing values. Otherwise, `conflictResolveType` is absent. The custom fields are name and value pairs outside any  template. A folder without metadata returns empty lists. The `hasMetadataFields` flag is true if a visible  template has a field or the folder has a custom field. To turn a cascade on or off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. If no folder or room has this ID, the call  returns 404.
         * @summary Get folder metadata
         * @param {FilesMetadataApiGetFolderMetadataRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFolderMetadata operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-folder-metadata/
         * @throws {RequiredError}
         */
        getFolderMetadata(requestParameters: FilesMetadataApiGetFolderMetadataRequest, options?: RawAxiosRequestConfig): AxiosPromise<EntryMetadataWrapper> {
            return localVarFp.getFolderMetadata(requestParameters.folderId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one metadata template with its fields and the options of its choice fields. The fields come in display  order. Any signed-in user can call it. The call is read-only. Use it to get the names and fields of the IDs  in `assignedMetadataTemplates` of a file or a folder. If no template has this ID, the call returns 404.
         * @summary Get a metadata template
         * @param {FilesMetadataApiGetTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-template/
         * @throws {RequiredError}
         */
        getTemplate(requestParameters: FilesMetadataApiGetTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataTemplateWrapper> {
            return localVarFp.getTemplate(requestParameters.templateId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the metadata templates of the portal with their fields. A template is a set of fields that describes a file,  a folder, or a room. Any signed-in user can call it. The call is read-only. Every caller gets the same list. The  templates come in the order of their creation. Their fields come in display order, with the options of choice  fields. Without `visible`, the call returns both shown and hidden templates. The author and the last editor of a  template come as user objects. An empty list means the portal has no templates. The custom text fields of entries  are not templates, and the call does not return them. To read them, use `GET api/2.0/files/metadata/file/{fileId}`  or `GET api/2.0/files/metadata/folder/{folderId}`.
         * @summary Get metadata templates
         * @param {FilesMetadataApiGetTemplatesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-templates/
         * @throws {RequiredError}
         */
        getTemplates(requestParameters: FilesMetadataApiGetTemplatesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<MetadataTemplateArrayWrapper> {
            return localVarFp.getTemplates(requestParameters.visible, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the custom text fields of a file. These are name and value pairs that need no template. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call matches names regardless of case. A listed name gets the value, and a null or empty value removes the field.  The call leaves the names that are not listed unchanged. A new name creates the field for the whole portal. When no  entry has a value for a name, the portal deletes that field. The text search and the `metadataFilters` of listings  find the values. The response is the custom fields of the file after the write. The call returns 400 for an empty  list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value over 8000. It  also returns 400 if the file would have more than 50 custom fields. If no file has this ID, the call returns 404.
         * @summary Set file custom fields
         * @param {FilesMetadataApiSetFileCustomFieldsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFileCustomFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-custom-fields/
         * @throws {RequiredError}
         */
        setFileCustomFields(requestParameters: FilesMetadataApiSetFileCustomFieldsRequest, options?: RawAxiosRequestConfig): AxiosPromise<CustomFieldValueArrayWrapper> {
            return localVarFp.setFileCustomFields(requestParameters.fileId, requestParameters.setCustomFields, options).then((request) => request(axios, basePath));
        },
        /**
         * Writes the values of metadata fields on a file. Requires editing access to the file. Other callers get 403. An  anonymous caller can use an external link that grants editing. Pass the link key in the `Request-Token` header or  the `share` query parameter. A link for viewing, commenting, reviewing, or form filling gets 403. Without a session  or a link key, the call returns 401. The call changes data, and you can repeat it with the same body. Each field  must belong to a template of the file, assigned with `PUT api/2.0/files/metadata/file/{fileId}/templates` or  inherited. Fill only the member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A  text value has at most 8000 characters. A single-choice field takes one option. An empty value clears the field.  The metadata filters of listings find the new values immediately. To set the custom text fields, use  `PUT api/2.0/files/metadata/file/{fileId}/customFields`. The response is the whole metadata of the file, as  `GET api/2.0/files/metadata/file/{fileId}` returns it. The call returns 400 if a value does not fit the field type  or limits. It also returns 400 for a field listed twice, a custom field, or a field of another template. If any  value is invalid, the call writes nothing. If the file or a field does not exist, the call returns 404.
         * @summary Set file metadata values
         * @param {FilesMetadataApiSetFileValuesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFileValues operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-values/
         * @throws {RequiredError}
         */
        setFileValues(requestParameters: FilesMetadataApiSetFileValuesRequest, options?: RawAxiosRequestConfig): AxiosPromise<EntryMetadataWrapper> {
            return localVarFp.setFileValues(requestParameters.fileId, requestParameters.setMetadataValues, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the custom text fields of a folder or a room. These are name and value pairs that need no template. Requires  the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data, and you can repeat it with the same  body. The call matches names regardless of case. A listed name gets the value, and a null or empty value removes  the field. The call leaves the names that are not listed unchanged. A new name creates the field for the whole  portal. When no entry has a value for a name, the portal deletes that field. The custom fields never cascade to the  content of the folder. The response is the custom fields of the folder after the write. The call returns 400 for  an empty list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value  over 8000. It also returns 400 if the folder would have more than 50 custom fields. If no folder or room has this ID,  the call returns 404.
         * @summary Set folder custom fields
         * @param {FilesMetadataApiSetFolderCustomFieldsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFolderCustomFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-custom-fields/
         * @throws {RequiredError}
         */
        setFolderCustomFields(requestParameters: FilesMetadataApiSetFolderCustomFieldsRequest, options?: RawAxiosRequestConfig): AxiosPromise<CustomFieldValueArrayWrapper> {
            return localVarFp.setFolderCustomFields(requestParameters.folderId, requestParameters.setCustomFields, options).then((request) => request(axios, basePath));
        },
        /**
         * Writes the values of metadata fields on a folder or a room. Requires the right to create content in the folder,  or a room manager for a room itself. Other callers get 403. The root folders of sections also  return 403. The call changes data, and you can repeat it with the same body. Each field must belong to a template  of the folder, assigned with `PUT api/2.0/files/metadata/folder/{folderId}/templates` or inherited. Fill only the  member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A text value has at most  8000 characters. A single-choice field takes one option. An empty value clears the field. The call writes on the  folder only. To pass the new values down, run the cascade again with `Overwrite`. To set the custom text fields,  use `PUT api/2.0/files/metadata/folder/{folderId}/customFields`. The response is the whole metadata of the folder.  The call returns 400 if a value does not fit the field type or limits. It also returns 400 for a field listed  twice, a custom field, or a field of another template. If any value is invalid, the call writes nothing. If the  folder or a field does not exist, the call returns 404.
         * @summary Set folder metadata values
         * @param {FilesMetadataApiSetFolderValuesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFolderValues operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-values/
         * @throws {RequiredError}
         */
        setFolderValues(requestParameters: FilesMetadataApiSetFolderValuesRequest, options?: RawAxiosRequestConfig): AxiosPromise<EntryMetadataWrapper> {
            return localVarFp.setFolderValues(requestParameters.folderId, requestParameters.setMetadataValues, options).then((request) => request(axios, basePath));
        },
        /**
         * Removes a metadata template from a file, together with the values of its fields. Requires editing access to the  file. Other callers get 403. The deletion of the values cannot be undone. The template stays on the portal and on other  entries. The call also removes a template inherited from a cascading folder. A later cascade from that folder  assigns it again. A repeated call changes nothing. If the file or the template does not exist, the call  returns 404.
         * @summary Unassign a template from a file
         * @param {FilesMetadataApiUnassignFileTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unassignFileTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unassign-file-template/
         * @throws {RequiredError}
         */
        unassignFileTemplate(requestParameters: FilesMetadataApiUnassignFileTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.unassignFileTemplate(requestParameters.fileId, requestParameters.templateId, options).then((request) => request(axios, basePath));
        },
        /**
         * Removes a metadata template from a folder or a room, together with the values of its fields. Requires the right to  create content in the folder, or a room manager for a room itself. Other callers get 403. The root folders  of sections also return 403. The deletion of the values cannot be undone. If this folder cascaded the  template, the cascade stops here. A running pass also stops for this template. The folders and files below keep  the template and their values as direct assignments. To remove it from them, call this operation or  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` on each entry. To stop the cascade but keep  the template and values on the folder, use `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.  Set `cascade` to false there. A repeated call changes nothing. If the folder or the template does not exist, the  call returns 404.
         * @summary Unassign a template from a folder
         * @param {FilesMetadataApiUnassignFolderTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unassignFolderTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unassign-folder-template/
         * @throws {RequiredError}
         */
        unassignFolderTemplate(requestParameters: FilesMetadataApiUnassignFolderTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.unassignFolderTemplate(requestParameters.folderId, requestParameters.templateId, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the name, the type, the options, or the display order of a metadata field. Requires a DocSpace admin.  Other callers get 403. The call changes data. A property left out keeps its value. The `options` list replaces  all options of the field. Send a new option without an ID. The response gives it a new ID. So a repeat replaces  the options of the first call with new options and new IDs. If an entry has selected one of them by then, the  repeat returns 400. To repeat safely, send the options with the IDs from the response. The values already written  stay as they are. The call returns 400 if another field of the template has the new name in any case. It also  returns 400 if you change the type of a field with values. It also returns 400 if you remove an option that an  entry has selected, or if the field is invalid. If the template has no field with this ID, the call returns 404.  A field of another template also returns 404.
         * @summary Update a metadata field
         * @param {FilesMetadataApiUpdateFieldRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateField operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-field/
         * @throws {RequiredError}
         */
        updateField(requestParameters: FilesMetadataApiUpdateFieldRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataFieldWrapper> {
            return localVarFp.updateField(requestParameters.templateId, requestParameters.fieldId, requestParameters.updateMetadataFieldRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns the cascade of a metadata template on a folder or a room on or off. The template stays on the folder. First,  assign the template with `PUT api/2.0/files/metadata/folder/{folderId}/templates`, or inherit it from a folder  above. Requires the right to create content in the folder, or a room manager for a room itself. Other  callers get 403. The root folders of sections also return 403. The call changes data. With `cascade` true, the  template cascades with the given `conflictResolveType`. An inherited assignment becomes the folder\'s own. The call  queues a pass, even if the cascade was already on. The response is that pass. Repeat  `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. With `cascade`  false or left out, the call turns the cascade off. The folder then keeps the template and its values. The entries  below keep them as their own assignments. New entries no longer inherit the template from this folder. A running  pass stops at its next batch. The response is then a completed operation without an ID, and the call ignores  `conflictResolveType`. You can repeat the call. With `cascade` true, each call queues a new pass. It runs after  the earlier passes in the same room or section. If a pass of this template with the same `conflictResolveType`  has not started yet, the call returns it instead. The call returns 404 if the folder or template does not exist,  or the template is not on the folder. If the body cannot be read, the call returns 400.
         * @summary Update a template assignment on a folder
         * @param {FilesMetadataApiUpdateFolderTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateFolderTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-folder-template/
         * @throws {RequiredError}
         */
        updateFolderTemplate(requestParameters: FilesMetadataApiUpdateFolderTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataOperationWrapper> {
            return localVarFp.updateFolderTemplate(requestParameters.folderId, requestParameters.templateId, requestParameters.updateFolderMetadataTemplateRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Renames a metadata template or changes whether it is shown in the pickers. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. A property left out keeps its  value. This call does not change the fields. To change a field, use  `PUT api/2.0/files/metadata/templates/{templateId}/fields/{fieldId}`. With `visible` false, the template keeps its  assignments and values. Its fields leave the pickers, the filling, and the default text search. An entry with the  template then has `hasMetadataFields` false if no other visible template or custom field gives it fields. With  `visible` true, the call reverses this. The response is the whole template with its fields. If no template has  this ID, the call returns 404. The call returns 400 if another template has the new name in any case. It also  returns 400 for a name over 255 characters.
         * @summary Update a metadata template
         * @param {FilesMetadataApiUpdateTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-template/
         * @throws {RequiredError}
         */
        updateTemplate(requestParameters: FilesMetadataApiUpdateTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<MetadataTemplateWrapper> {
            return localVarFp.updateTemplate(requestParameters.templateId, requestParameters.updateMetadataTemplate, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for assignFileTemplates operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiAssignFileTemplatesRequest
 */
export interface FilesMetadataApiAssignFileTemplatesRequest {
    /**
     * The file ID.
     * @type {number}
     * @memberof FilesMetadataApiAssignFileTemplates
     */
    readonly fileId: number

    /**
     * The parameters for assigning templates.
     * @type {AssignMetadataTemplates}
     * @memberof FilesMetadataApiAssignFileTemplates
     */
    readonly assignMetadataTemplates: AssignMetadataTemplates
}

/**
 * Request parameters for assignFolderTemplates operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiAssignFolderTemplatesRequest
 */
export interface FilesMetadataApiAssignFolderTemplatesRequest {
    /**
     * The folder ID.
     * @type {number}
     * @memberof FilesMetadataApiAssignFolderTemplates
     */
    readonly folderId: number

    /**
     * The parameters for assigning templates.
     * @type {AssignMetadataTemplates}
     * @memberof FilesMetadataApiAssignFolderTemplates
     */
    readonly assignMetadataTemplates: AssignMetadataTemplates
}

/**
 * Request parameters for createField operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiCreateFieldRequest
 */
export interface FilesMetadataApiCreateFieldRequest {
    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiCreateField
     */
    readonly templateId: number

    /**
     * The parameters of the field.
     * @type {MetadataFieldRequest}
     * @memberof FilesMetadataApiCreateField
     */
    readonly metadataFieldRequest: MetadataFieldRequest
}

/**
 * Request parameters for createTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiCreateTemplateRequest
 */
export interface FilesMetadataApiCreateTemplateRequest {
    /**
     * 
     * @type {CreateMetadataTemplateRequestDto}
     * @memberof FilesMetadataApiCreateTemplate
     */
    readonly createMetadataTemplateRequestDto?: CreateMetadataTemplateRequestDto
}

/**
 * Request parameters for deleteField operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiDeleteFieldRequest
 */
export interface FilesMetadataApiDeleteFieldRequest {
    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiDeleteField
     */
    readonly templateId: number

    /**
     * The field ID.
     * @type {number}
     * @memberof FilesMetadataApiDeleteField
     */
    readonly fieldId: number
}

/**
 * Request parameters for deleteTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiDeleteTemplateRequest
 */
export interface FilesMetadataApiDeleteTemplateRequest {
    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiDeleteTemplate
     */
    readonly templateId: number
}

/**
 * Request parameters for getCascadeProgress operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiGetCascadeProgressRequest
 */
export interface FilesMetadataApiGetCascadeProgressRequest {
    /**
     * The folder the operation acts on. Take the identifier from a listing such as `GET api/2.0/files/@root` or  `GET api/2.0/files/{folderId}`: a folder stored in the portal is numbered, while a folder in a connected  third-party account is named by an opaque string.
     * @type {number}
     * @memberof FilesMetadataApiGetCascadeProgress
     */
    readonly folderId: number
}

/**
 * Request parameters for getFileMetadata operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiGetFileMetadataRequest
 */
export interface FilesMetadataApiGetFileMetadataRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number}
     * @memberof FilesMetadataApiGetFileMetadata
     */
    readonly fileId: number
}

/**
 * Request parameters for getFolderMetadata operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiGetFolderMetadataRequest
 */
export interface FilesMetadataApiGetFolderMetadataRequest {
    /**
     * The folder the operation acts on. Take the identifier from a listing such as `GET api/2.0/files/@root` or  `GET api/2.0/files/{folderId}`: a folder stored in the portal is numbered, while a folder in a connected  third-party account is named by an opaque string.
     * @type {number}
     * @memberof FilesMetadataApiGetFolderMetadata
     */
    readonly folderId: number
}

/**
 * Request parameters for getTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiGetTemplateRequest
 */
export interface FilesMetadataApiGetTemplateRequest {
    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiGetTemplate
     */
    readonly templateId: number
}

/**
 * Request parameters for getTemplates operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiGetTemplatesRequest
 */
export interface FilesMetadataApiGetTemplatesRequest {
    /**
     * Filters the templates by their visibility.
     * @type {boolean}
     * @memberof FilesMetadataApiGetTemplates
     */
    readonly visible?: boolean
}

/**
 * Request parameters for setFileCustomFields operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiSetFileCustomFieldsRequest
 */
export interface FilesMetadataApiSetFileCustomFieldsRequest {
    /**
     * The file ID.
     * @type {number}
     * @memberof FilesMetadataApiSetFileCustomFields
     */
    readonly fileId: number

    /**
     * The custom fields to set.
     * @type {SetCustomFields}
     * @memberof FilesMetadataApiSetFileCustomFields
     */
    readonly setCustomFields: SetCustomFields
}

/**
 * Request parameters for setFileValues operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiSetFileValuesRequest
 */
export interface FilesMetadataApiSetFileValuesRequest {
    /**
     * The file ID.
     * @type {number}
     * @memberof FilesMetadataApiSetFileValues
     */
    readonly fileId: number

    /**
     * The parameters for setting values.
     * @type {SetMetadataValues}
     * @memberof FilesMetadataApiSetFileValues
     */
    readonly setMetadataValues: SetMetadataValues
}

/**
 * Request parameters for setFolderCustomFields operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiSetFolderCustomFieldsRequest
 */
export interface FilesMetadataApiSetFolderCustomFieldsRequest {
    /**
     * The folder ID.
     * @type {number}
     * @memberof FilesMetadataApiSetFolderCustomFields
     */
    readonly folderId: number

    /**
     * The custom fields to set.
     * @type {SetCustomFields}
     * @memberof FilesMetadataApiSetFolderCustomFields
     */
    readonly setCustomFields: SetCustomFields
}

/**
 * Request parameters for setFolderValues operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiSetFolderValuesRequest
 */
export interface FilesMetadataApiSetFolderValuesRequest {
    /**
     * The folder ID.
     * @type {number}
     * @memberof FilesMetadataApiSetFolderValues
     */
    readonly folderId: number

    /**
     * The parameters for setting values.
     * @type {SetMetadataValues}
     * @memberof FilesMetadataApiSetFolderValues
     */
    readonly setMetadataValues: SetMetadataValues
}

/**
 * Request parameters for unassignFileTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiUnassignFileTemplateRequest
 */
export interface FilesMetadataApiUnassignFileTemplateRequest {
    /**
     * The file ID.
     * @type {number}
     * @memberof FilesMetadataApiUnassignFileTemplate
     */
    readonly fileId: number

    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiUnassignFileTemplate
     */
    readonly templateId: number
}

/**
 * Request parameters for unassignFolderTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiUnassignFolderTemplateRequest
 */
export interface FilesMetadataApiUnassignFolderTemplateRequest {
    /**
     * The folder ID.
     * @type {number}
     * @memberof FilesMetadataApiUnassignFolderTemplate
     */
    readonly folderId: number

    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiUnassignFolderTemplate
     */
    readonly templateId: number
}

/**
 * Request parameters for updateField operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiUpdateFieldRequest
 */
export interface FilesMetadataApiUpdateFieldRequest {
    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiUpdateField
     */
    readonly templateId: number

    /**
     * The field ID.
     * @type {number}
     * @memberof FilesMetadataApiUpdateField
     */
    readonly fieldId: number

    /**
     * The parameters of the field update.
     * @type {UpdateMetadataFieldRequest}
     * @memberof FilesMetadataApiUpdateField
     */
    readonly updateMetadataFieldRequest: UpdateMetadataFieldRequest
}

/**
 * Request parameters for updateFolderTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiUpdateFolderTemplateRequest
 */
export interface FilesMetadataApiUpdateFolderTemplateRequest {
    /**
     * The folder ID.
     * @type {number}
     * @memberof FilesMetadataApiUpdateFolderTemplate
     */
    readonly folderId: number

    /**
     * The ID of a template the folder already carries.
     * @type {number}
     * @memberof FilesMetadataApiUpdateFolderTemplate
     */
    readonly templateId: number

    /**
     * The new state of the assignment.
     * @type {UpdateFolderMetadataTemplateRequest}
     * @memberof FilesMetadataApiUpdateFolderTemplate
     */
    readonly updateFolderMetadataTemplateRequest: UpdateFolderMetadataTemplateRequest
}

/**
 * Request parameters for updateTemplate operation in FilesMetadataApi.
 * @export
 * @interface FilesMetadataApiUpdateTemplateRequest
 */
export interface FilesMetadataApiUpdateTemplateRequest {
    /**
     * The template ID.
     * @type {number}
     * @memberof FilesMetadataApiUpdateTemplate
     */
    readonly templateId: number

    /**
     * The parameters for updating the template.
     * @type {UpdateMetadataTemplate}
     * @memberof FilesMetadataApiUpdateTemplate
     */
    readonly updateMetadataTemplate: UpdateMetadataTemplate
}

/**
 * FilesMetadataApi - object-oriented interface
 * @export
 * @class FilesMetadataApi
 * @extends {BaseAPI}
 */
export class FilesMetadataApi extends BaseAPI {
    /**
     * Assigns metadata templates to a file. After this call, fill their fields with  `PUT api/2.0/files/metadata/file/{fileId}/values`. Requires editing access to the file. Other callers get 403. The  call changes data but writes no values. You can repeat it with the same body. The call skips templates that the  file already has, and an empty list changes nothing. If the file or any template does not exist, the call returns  404 and assigns nothing. The call returns 400 if the body has no `templateIds`. To remove a template, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}`.
     * @summary Assign templates to a file
     * @param {FilesMetadataApiAssignFileTemplatesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public assignFileTemplates(requestParameters: FilesMetadataApiAssignFileTemplatesRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).assignFileTemplates(requestParameters.fileId, requestParameters.assignMetadataTemplates, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Assigns metadata templates to a folder or a room. With `cascade` true, it also passes them down to the content.  Requires the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data but writes no values.  With `cascade` false, the assignment ends in the request. The response is then a completed operation without an  ID. With `cascade` true, the call also queues a pass over all folders and files below. The pass assigns the  templates and copies the values of the folder. The response is that pass with the `templateIds` it passes down.  Repeat `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. A failed  pass reports its `error` there. The `conflictResolveType` value `Skip` keeps an existing value below, and  `Overwrite` replaces it with the folder value. A folder below that cascades the same template keeps its own values for its  content. A template that already cascades keeps cascading. To turn a cascade off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. You can repeat the call. With `cascade`  true, each call queues a new pass. It runs after the earlier passes in the same room or section. If a pass with  the same templates and `conflictResolveType` has not started yet, the call returns it instead. An empty list  changes nothing. If the folder or any template does not exist, the call returns 404. The call returns 400 if the  body has no `templateIds`.
     * @summary Assign templates to a folder
     * @param {FilesMetadataApiAssignFolderTemplatesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public assignFolderTemplates(requestParameters: FilesMetadataApiAssignFolderTemplatesRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).assignFolderTemplates(requestParameters.folderId, requestParameters.assignMetadataTemplates, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Adds a field to a metadata template. Requires a DocSpace admin. Other callers get 403. The call changes data. A  repeated call returns 400, since the field name is then taken. A field without `order` goes after the last field  of the template. Entries with the template get the field without a value. The response is the created field with  the generated option IDs. If no template has this ID, the call returns 404. The call returns 400 if the name is  empty, over 255 characters, or taken in any case. It also returns 400 for an unknown type or wrong options. A  choice field needs at least one option, and its options must be unique. Other field types take no options.
     * @summary Add a metadata field
     * @param {FilesMetadataApiCreateFieldRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public createField(requestParameters: FilesMetadataApiCreateFieldRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).createField(requestParameters.templateId, requestParameters.metadataFieldRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a metadata template of the portal together with its fields. Requires a DocSpace admin. Other callers  get 403. The call changes data. A repeated call returns 400, since the name is then taken. A field without `order` goes  after the fields with one, in the order of the request. The response is the created template with the generated  option IDs. The values of `PUT api/2.0/files/metadata/file/{fileId}/values` refer to these IDs. To add fields  later, use `POST api/2.0/files/metadata/templates/{templateId}/fields`. The call compares names regardless of case.  It returns 400 if `fields` is empty, or the name is empty, `System`, or taken. It also returns 400 for a name  over 255 characters, repeated field names, an unknown field type, or wrong options. A choice field needs at least  one option, and its options must be unique. Other field types take no options. If any field is invalid, the call  creates nothing.
     * @summary Create a metadata template
     * @param {FilesMetadataApiCreateTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public createTemplate(requestParameters: FilesMetadataApiCreateTemplateRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).createTemplate(requestParameters.createMetadataTemplateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a metadata field with its values on all files, folders, and rooms. Requires a DocSpace admin. Other callers  get 403. The deletion cannot be undone. The template and its other fields stay. A template always keeps at least  one field. If this is the last field, the call returns 400 and deletes nothing. To delete the whole template, use  `DELETE api/2.0/files/metadata/templates/{templateId}`. If the template has no field with this ID, the call  returns 404. So a repeated call also returns 404.
     * @summary Delete a metadata field
     * @param {FilesMetadataApiDeleteFieldRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public deleteField(requestParameters: FilesMetadataApiDeleteFieldRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).deleteField(requestParameters.templateId, requestParameters.fieldId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a metadata template with its fields, assignments, and the values of its fields on all files, folders,  and rooms. Requires a DocSpace admin. Other callers get 403. The deletion cannot be undone, and the call asks for  no confirmation. All entries lose the template immediately. The call returns 404 for an unknown ID, so a repeated  call also returns 404. To remove the template from one entry only, use  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` or  `DELETE api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.
     * @summary Delete a metadata template
     * @param {FilesMetadataApiDeleteTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public deleteTemplate(requestParameters: FilesMetadataApiDeleteTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).deleteTemplate(requestParameters.templateId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the running cascade pass of a folder, or the most recent one if none is running. A pass starts with  `PUT api/2.0/files/metadata/folder/{folderId}/templates` or  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. Requires read access to the folder. Other  callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. The  `templateIds` field names the templates of the pass. The `progress` field is the share of the subtree done. A  failed pass has an `error`. A completed pass without an error has written all its templates and values. If the  folder has no pass to report, the response is a completed operation with empty `templateIds`. If no folder or room  has this ID, the call returns 404.
     * @summary Get cascade progress
     * @param {FilesMetadataApiGetCascadeProgressRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public getCascadeProgress(requestParameters: FilesMetadataApiGetCascadeProgressRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).getCascadeProgress(requestParameters.folderId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the metadata templates of a file with their fields and values, and the custom text fields of the file. A  template can be assigned directly or inherited from a cascading folder above. The response does not tell these  apart. Requires read access to the file. Other callers get 403. An anonymous caller can use an external link to  the file or to a folder above it. Pass the link key in the `Request-Token` header or the `share` query parameter.  Without a session or a link key, the call returns 401. The call is read-only. A field without a value on the file  has no `value`. For a file, `cascade` is always false, and `conflictResolveType` is absent. The custom fields are  name and value pairs outside any template. A file without metadata returns empty lists. The `hasMetadataFields`  flag is true if a visible template has a field or the file has a custom field. After a write,  `PUT api/2.0/files/metadata/file/{fileId}/values` returns the same object. If no file has this ID, the call  returns 404.
     * @summary Get file metadata
     * @param {FilesMetadataApiGetFileMetadataRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public getFileMetadata(requestParameters: FilesMetadataApiGetFileMetadataRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).getFileMetadata(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the metadata templates of a folder or a room with their fields and values, and its custom text fields. A  template can be assigned directly or inherited from a cascading folder above. Requires read access to the folder.  Other callers get 403. An anonymous caller can use an external link to the folder or to a folder above it. Pass  the link key in the `Request-Token` header or the `share` query parameter. Without a session or a link key, the  call returns 401. The call is read-only. A field without a value on the folder has no `value`. A template has  `cascade` true if this folder passes it down to its content. Then `conflictResolveType` gives the rule for  existing values. Otherwise, `conflictResolveType` is absent. The custom fields are name and value pairs outside any  template. A folder without metadata returns empty lists. The `hasMetadataFields` flag is true if a visible  template has a field or the folder has a custom field. To turn a cascade on or off, use  `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`. If no folder or room has this ID, the call  returns 404.
     * @summary Get folder metadata
     * @param {FilesMetadataApiGetFolderMetadataRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public getFolderMetadata(requestParameters: FilesMetadataApiGetFolderMetadataRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).getFolderMetadata(requestParameters.folderId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one metadata template with its fields and the options of its choice fields. The fields come in display  order. Any signed-in user can call it. The call is read-only. Use it to get the names and fields of the IDs  in `assignedMetadataTemplates` of a file or a folder. If no template has this ID, the call returns 404.
     * @summary Get a metadata template
     * @param {FilesMetadataApiGetTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public getTemplate(requestParameters: FilesMetadataApiGetTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).getTemplate(requestParameters.templateId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the metadata templates of the portal with their fields. A template is a set of fields that describes a file,  a folder, or a room. Any signed-in user can call it. The call is read-only. Every caller gets the same list. The  templates come in the order of their creation. Their fields come in display order, with the options of choice  fields. Without `visible`, the call returns both shown and hidden templates. The author and the last editor of a  template come as user objects. An empty list means the portal has no templates. The custom text fields of entries  are not templates, and the call does not return them. To read them, use `GET api/2.0/files/metadata/file/{fileId}`  or `GET api/2.0/files/metadata/folder/{folderId}`.
     * @summary Get metadata templates
     * @param {FilesMetadataApiGetTemplatesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public getTemplates(requestParameters: FilesMetadataApiGetTemplatesRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).getTemplates(requestParameters.visible, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the custom text fields of a file. These are name and value pairs that need no template. Requires editing  access to the file. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call matches names regardless of case. A listed name gets the value, and a null or empty value removes the field.  The call leaves the names that are not listed unchanged. A new name creates the field for the whole portal. When no  entry has a value for a name, the portal deletes that field. The text search and the `metadataFilters` of listings  find the values. The response is the custom fields of the file after the write. The call returns 400 for an empty  list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value over 8000. It  also returns 400 if the file would have more than 50 custom fields. If no file has this ID, the call returns 404.
     * @summary Set file custom fields
     * @param {FilesMetadataApiSetFileCustomFieldsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public setFileCustomFields(requestParameters: FilesMetadataApiSetFileCustomFieldsRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).setFileCustomFields(requestParameters.fileId, requestParameters.setCustomFields, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Writes the values of metadata fields on a file. Requires editing access to the file. Other callers get 403. An  anonymous caller can use an external link that grants editing. Pass the link key in the `Request-Token` header or  the `share` query parameter. A link for viewing, commenting, reviewing, or form filling gets 403. Without a session  or a link key, the call returns 401. The call changes data, and you can repeat it with the same body. Each field  must belong to a template of the file, assigned with `PUT api/2.0/files/metadata/file/{fileId}/templates` or  inherited. Fill only the member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A  text value has at most 8000 characters. A single-choice field takes one option. An empty value clears the field.  The metadata filters of listings find the new values immediately. To set the custom text fields, use  `PUT api/2.0/files/metadata/file/{fileId}/customFields`. The response is the whole metadata of the file, as  `GET api/2.0/files/metadata/file/{fileId}` returns it. The call returns 400 if a value does not fit the field type  or limits. It also returns 400 for a field listed twice, a custom field, or a field of another template. If any  value is invalid, the call writes nothing. If the file or a field does not exist, the call returns 404.
     * @summary Set file metadata values
     * @param {FilesMetadataApiSetFileValuesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public setFileValues(requestParameters: FilesMetadataApiSetFileValuesRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).setFileValues(requestParameters.fileId, requestParameters.setMetadataValues, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the custom text fields of a folder or a room. These are name and value pairs that need no template. Requires  the right to create content in the folder, or a room manager for a room itself. Other callers  get 403. The root folders of sections also return 403. The call changes data, and you can repeat it with the same  body. The call matches names regardless of case. A listed name gets the value, and a null or empty value removes  the field. The call leaves the names that are not listed unchanged. A new name creates the field for the whole  portal. When no entry has a value for a name, the portal deletes that field. The custom fields never cascade to the  content of the folder. The response is the custom fields of the folder after the write. The call returns 400 for  an empty list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value  over 8000. It also returns 400 if the folder would have more than 50 custom fields. If no folder or room has this ID,  the call returns 404.
     * @summary Set folder custom fields
     * @param {FilesMetadataApiSetFolderCustomFieldsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public setFolderCustomFields(requestParameters: FilesMetadataApiSetFolderCustomFieldsRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).setFolderCustomFields(requestParameters.folderId, requestParameters.setCustomFields, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Writes the values of metadata fields on a folder or a room. Requires the right to create content in the folder,  or a room manager for a room itself. Other callers get 403. The root folders of sections also  return 403. The call changes data, and you can repeat it with the same body. Each field must belong to a template  of the folder, assigned with `PUT api/2.0/files/metadata/folder/{folderId}/templates` or inherited. Fill only the  member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A text value has at most  8000 characters. A single-choice field takes one option. An empty value clears the field. The call writes on the  folder only. To pass the new values down, run the cascade again with `Overwrite`. To set the custom text fields,  use `PUT api/2.0/files/metadata/folder/{folderId}/customFields`. The response is the whole metadata of the folder.  The call returns 400 if a value does not fit the field type or limits. It also returns 400 for a field listed  twice, a custom field, or a field of another template. If any value is invalid, the call writes nothing. If the  folder or a field does not exist, the call returns 404.
     * @summary Set folder metadata values
     * @param {FilesMetadataApiSetFolderValuesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public setFolderValues(requestParameters: FilesMetadataApiSetFolderValuesRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).setFolderValues(requestParameters.folderId, requestParameters.setMetadataValues, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Removes a metadata template from a file, together with the values of its fields. Requires editing access to the  file. Other callers get 403. The deletion of the values cannot be undone. The template stays on the portal and on other  entries. The call also removes a template inherited from a cascading folder. A later cascade from that folder  assigns it again. A repeated call changes nothing. If the file or the template does not exist, the call  returns 404.
     * @summary Unassign a template from a file
     * @param {FilesMetadataApiUnassignFileTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public unassignFileTemplate(requestParameters: FilesMetadataApiUnassignFileTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).unassignFileTemplate(requestParameters.fileId, requestParameters.templateId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Removes a metadata template from a folder or a room, together with the values of its fields. Requires the right to  create content in the folder, or a room manager for a room itself. Other callers get 403. The root folders  of sections also return 403. The deletion of the values cannot be undone. If this folder cascaded the  template, the cascade stops here. A running pass also stops for this template. The folders and files below keep  the template and their values as direct assignments. To remove it from them, call this operation or  `DELETE api/2.0/files/metadata/file/{fileId}/templates/{templateId}` on each entry. To stop the cascade but keep  the template and values on the folder, use `PUT api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`.  Set `cascade` to false there. A repeated call changes nothing. If the folder or the template does not exist, the  call returns 404.
     * @summary Unassign a template from a folder
     * @param {FilesMetadataApiUnassignFolderTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public unassignFolderTemplate(requestParameters: FilesMetadataApiUnassignFolderTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).unassignFolderTemplate(requestParameters.folderId, requestParameters.templateId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the name, the type, the options, or the display order of a metadata field. Requires a DocSpace admin.  Other callers get 403. The call changes data. A property left out keeps its value. The `options` list replaces  all options of the field. Send a new option without an ID. The response gives it a new ID. So a repeat replaces  the options of the first call with new options and new IDs. If an entry has selected one of them by then, the  repeat returns 400. To repeat safely, send the options with the IDs from the response. The values already written  stay as they are. The call returns 400 if another field of the template has the new name in any case. It also  returns 400 if you change the type of a field with values. It also returns 400 if you remove an option that an  entry has selected, or if the field is invalid. If the template has no field with this ID, the call returns 404.  A field of another template also returns 404.
     * @summary Update a metadata field
     * @param {FilesMetadataApiUpdateFieldRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public updateField(requestParameters: FilesMetadataApiUpdateFieldRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).updateField(requestParameters.templateId, requestParameters.fieldId, requestParameters.updateMetadataFieldRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns the cascade of a metadata template on a folder or a room on or off. The template stays on the folder. First,  assign the template with `PUT api/2.0/files/metadata/folder/{folderId}/templates`, or inherit it from a folder  above. Requires the right to create content in the folder, or a room manager for a room itself. Other  callers get 403. The root folders of sections also return 403. The call changes data. With `cascade` true, the  template cascades with the given `conflictResolveType`. An inherited assignment becomes the folder\'s own. The call  queues a pass, even if the cascade was already on. The response is that pass. Repeat  `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. With `cascade`  false or left out, the call turns the cascade off. The folder then keeps the template and its values. The entries  below keep them as their own assignments. New entries no longer inherit the template from this folder. A running  pass stops at its next batch. The response is then a completed operation without an ID, and the call ignores  `conflictResolveType`. You can repeat the call. With `cascade` true, each call queues a new pass. It runs after  the earlier passes in the same room or section. If a pass of this template with the same `conflictResolveType`  has not started yet, the call returns it instead. The call returns 404 if the folder or template does not exist,  or the template is not on the folder. If the body cannot be read, the call returns 400.
     * @summary Update a template assignment on a folder
     * @param {FilesMetadataApiUpdateFolderTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public updateFolderTemplate(requestParameters: FilesMetadataApiUpdateFolderTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).updateFolderTemplate(requestParameters.folderId, requestParameters.templateId, requestParameters.updateFolderMetadataTemplateRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Renames a metadata template or changes whether it is shown in the pickers. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. A property left out keeps its  value. This call does not change the fields. To change a field, use  `PUT api/2.0/files/metadata/templates/{templateId}/fields/{fieldId}`. With `visible` false, the template keeps its  assignments and values. Its fields leave the pickers, the filling, and the default text search. An entry with the  template then has `hasMetadataFields` false if no other visible template or custom field gives it fields. With  `visible` true, the call reverses this. The response is the whole template with its fields. If no template has  this ID, the call returns 404. The call returns 400 if another template has the new name in any case. It also  returns 400 for a name over 255 characters.
     * @summary Update a metadata template
     * @param {FilesMetadataApiUpdateTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesMetadataApi
     */
    public updateTemplate(requestParameters: FilesMetadataApiUpdateTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesMetadataApiFp(this.configuration).updateTemplate(requestParameters.templateId, requestParameters.updateMetadataTemplate, options).then((request) => request(this.axios, this.basePath));
    }
}

