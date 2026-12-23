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
import type { ConvertFileRequestDto } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { FileOperationWrapper } from '../../models';
// @ts-ignore
import type { FileWrapper } from '../../models';
// @ts-ignore
import type { FillFormRequestDto } from '../../models';
// @ts-ignore
import type { FormFieldsWrapper } from '../../models';
// @ts-ignore
import type { RunBuilderScriptRequestDto } from '../../models';
/**
 * DocsApi - axios parameter creator
 * @export
 */
export const DocsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Converts a portal file to another format and saves the result as a new file. Requires read access to a file that  allows copying and the right to create files in the folder. Other callers get 403. It also returns 403 if the  file or folder is in a private room or a room with a watermark. Without `folderId`, the portal saves the result  in the My documents section of the caller. A guest has no such section, so a guest without `folderId` gets 400.  A plain conversion needs only `outputtype`. The call passes the other fields to the document service. The call  changes data, keeps the source, and returns the new file. Each repeated call adds another file with a free name.  In a room, the portal notifies the room members about each new file. The call returns only after the conversion  ends. So a large file keeps the request open. The call accepts only files stored in the portal itself. To convert  a file while you copy it to another folder, including a third-party one, use  `POST api/2.0/files/file/{fileId}/copyas`. To convert a file to the editable format of the portal next to the  source, use `PUT api/2.0/files/file/{fileId}/checkconversion`. The call returns 400 for a missing or unsupported  `outputtype`. It also returns 400 for a wrong or missing `password`, or a file too large to convert. Repeating  such a request does not help. The call returns 404 for an unknown file or folder. It returns 403 and 404 before  the conversion starts. The call returns 402 if the result exceeds the storage quota of the portal, the room, or  the caller. If the document service fails the conversion, the call returns 502. The service may be down, or the  file may be damaged. A retry helps only in the first case.  Raises the `file.created` webhook.
         * @summary Convert a file
         * @param {ConvertFileRequestDto} [convertFileRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for convertFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/convert-file/
         */
        convertFile: async (convertFileRequestDto?: ConvertFileRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/docs/converter`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(convertFileRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Queues the fill of a PDF form with field values. The fill saves a new version or submits the form. The form can  lie in My documents, a form filling room or a virtual data room. Requires the right to fill the form, or  ownership of a form in My documents. Other callers get 403. Only the fields in `fields` change. Without  `submit`, the portal saves the values as a new version. Required fields may then stay empty. With `submit`, the  portal then submits the form as the Submit button of the editor does. The document service signs the completed  PDF. In a form filling room, the portal fills your draft of the form. It creates the draft in In progress when  you have none. Name the form or your draft. A submission adds a completed form to the room. The portal then  deletes the draft when it is not open in the editor. In a virtual data room with roles, only the role whose turn  it is can fill. It fills only its own fields. The submission of the last role completes the form. A submission  of a form with roles needs document service 10.0.5 or later. With an earlier version, `error` reports error -3.  A submission that completes the form also needs a signing key store in the document service. Without one,  `error` reports error -3 too.  A caller runs one fill or builder script at a time. Poll `GET api/2.0/files/fileops` with the returned `id` until `finished`  is true. Then `files` holds the filled form, or `error` gives the reason. The fill fails for an unknown key, a  field of another role, or a value that does not fit. A value for a button or a read-only field also fails it.  The fill also fails if the form is moved, saved or renamed, or opens in the editor meanwhile. A change of the turn of  the roles meanwhile also fails it. Do not repeat a submission that succeeded. A PDF from another editor has no  roles, and its keys are the full names of its fields. Text field length limits count UTF-16 code units. Only a form stored in the portal can be filled. A form in  a connected third-party storage has a text id, which `fileId` does not take. The call returns 400 for empty or  too long `fields`, more than 1000 values, or a blank key. It also returns 400 for a file that is not a PDF. A  submitted form in Done or a filled-out form also returns 400. A submission in My documents also returns 400.  The call returns 403 if filling has not started or was stopped. It also returns 403 when another role has the  turn. A form in the trash, in a private room or outside the three places above also returns 403. A locked or  edited form, an obsolete draft or a draft not yours also returns 403. Another fill or script of yours still  running also returns 403. It returns 404 for an unknown file.  Raises the `file.updated` webhook when the queued fill saves the values without `submit`, or before a submission in a virtual data room that does not complete the form. Raises the `form.submit` webhook when the queued fill submits the form with `submit`. Raises the `form.filled.out` webhook when the last role of a form in a virtual data room submits it with `submit`.
         * @summary Fill a form
         * @param {FillFormRequestDto} [fillFormRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for fillForm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/fill-form/
         */
        fillForm: async (fillFormRequestDto?: FillFormRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/docs/fillform`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(fillFormRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the fields of a PDF form, described the way `POST api/2.0/docs/fillForm` takes their values. Call it  before a fill to learn the keys. With `mine`, the call returns only the fields you are to fill. In a virtual  data room whose role of yours has the turn, these are the fields of that role. With no turn of yours, they are  the fields of all your roles. Elsewhere, every field is yours. The `canFill` field says whether a save without  `submit` would be accepted now. Requires read access to the form. Other callers get 403. Without the right to  copy the file, every `value` is null. A form in a room with a watermark also returns no values. The call is  read-only, and you can repeat it. The document service gets at most 2 minutes to read the form while the call  waits. Of your calls that read a form, one runs at a time. Another such call waits, and returns 429 if the wait  runs out. Another listing of the same form makes the call wait. The wait lasts up to 3 minutes. If that  listing read the same version, the call returns its fields. In a form filling room, name your draft to see  your own values. Only a form stored in the  portal is listed. A form in a connected third-party storage has a text id, which `fileId` does not take. A PDF  from another editor has no ONLYOFFICE form layer. A form signed on its final submission loses it too. Such a PDF  lists its fields by their full names, with no roles and no date format. The call returns 400 for a file that is  not a PDF or that the document service cannot open. It returns 403 for a form in a private room. It returns 404  for an unknown file. If the document service fails or answers too late, the call returns 502.
         * @summary Get form fields
         * @param {number} fileId The id of the form, as reported by a listing of its folder such as `GET api/2.0/files/{folderId}`.
         * @param {boolean} [mine] True lists only the fields the caller is to fill; false lists every field of the form.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFormFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-form-fields/
         */
        getFormFields: async (fileId: number, mine?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getFormFields', 'fileId', fileId)

            const localVarPath = `/api/2.0/docs/formfields/{fileId}`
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

            if (mine !== undefined) {
                localVarQueryParameter['mine'] = mine;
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
         * Queues a document builder script to run in the background. The script can open only portal files, by id. Requires  edit and copy access to every file the script opens. Other callers get 403. Each file `outputs` replaces needs  edit access. Each target folder needs the right to create files. Without these rights, the call also returns 403.  It also returns 403 if a replaced file is locked, open in an editor, or in the trash. A file or folder in a  private room or a room with a watermark also returns 403. The call queues work and returns the started operation.  Do not repeat it. A caller can run one script at a time. A new call while an earlier script is queued or running  returns 403. After a run ends, each call runs the script again. It saves new files under free names. In a room,  the portal notifies the room members about each new file. It adds a new version to each replaced file. To track  the run, poll `GET api/2.0/files/fileops` with the returned `id` until `finished` is true. Then `files` lists the  saved files, including those saved before a failure. A replaced file appears with its new version. On a failure,  `error` gives the reason. The portal stops a build after 10 minutes and reports it as failed. The portal saves  files missing from `outputs` in `folderId` or the folder of the opened file. A script can call SaveFile in a loop  and build the name in code. Such a file cannot be listed in `outputs`. Give each file a name of its own, or only  one file keeps it. A loop cannot create or close a document. So create one before the loop and clear it with  `Api.GetDocument().RemoveAllElements()`. A run that saves more than 20 files fails and stores none. To only change  the format of a file, use `POST api/2.0/docs/converter`. The call returns 400 if the script has more than 20  OpenFile or SaveFile calls. It also returns 400 for an `outputs` key that the script never saves. It also returns 400 if an `outputs`  entry has both `fileId` and `folderId`, or neither. A replaced file keeps its title, so an entry with `fileId`  and `title` returns 400. It also returns 400 if the saved name has another extension than the file at `fileId`. A  malformed script or argument also returns 400, and so does a saved file with nowhere to go. The call returns 404  if an opened or replaced file, or a target folder, does not exist. The call returns these codes before it queues  the script.  Raises the `file.created` webhook for each new file the queued script saves. Raises the `file.updated` webhook for each existing file the queued script replaces.
         * @summary Run a document builder script
         * @param {RunBuilderScriptRequestDto} [runBuilderScriptRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for runBuilderScript operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/run-builder-script/
         */
        runBuilderScript: async (runBuilderScriptRequestDto?: RunBuilderScriptRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/docs/builder`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(runBuilderScriptRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * DocsApi - functional programming interface
 * @export
 */
export const DocsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = DocsApiAxiosParamCreator(configuration)
    return {
        /**
         * Converts a portal file to another format and saves the result as a new file. Requires read access to a file that  allows copying and the right to create files in the folder. Other callers get 403. It also returns 403 if the  file or folder is in a private room or a room with a watermark. Without `folderId`, the portal saves the result  in the My documents section of the caller. A guest has no such section, so a guest without `folderId` gets 400.  A plain conversion needs only `outputtype`. The call passes the other fields to the document service. The call  changes data, keeps the source, and returns the new file. Each repeated call adds another file with a free name.  In a room, the portal notifies the room members about each new file. The call returns only after the conversion  ends. So a large file keeps the request open. The call accepts only files stored in the portal itself. To convert  a file while you copy it to another folder, including a third-party one, use  `POST api/2.0/files/file/{fileId}/copyas`. To convert a file to the editable format of the portal next to the  source, use `PUT api/2.0/files/file/{fileId}/checkconversion`. The call returns 400 for a missing or unsupported  `outputtype`. It also returns 400 for a wrong or missing `password`, or a file too large to convert. Repeating  such a request does not help. The call returns 404 for an unknown file or folder. It returns 403 and 404 before  the conversion starts. The call returns 402 if the result exceeds the storage quota of the portal, the room, or  the caller. If the document service fails the conversion, the call returns 502. The service may be down, or the  file may be damaged. A retry helps only in the first case.  Raises the `file.created` webhook.
         * @summary Convert a file
         * @param {ConvertFileRequestDto} [convertFileRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for convertFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/convert-file/
         */
        async convertFile(convertFileRequestDto?: ConvertFileRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.convertFile(convertFileRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsApi.convertFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Queues the fill of a PDF form with field values. The fill saves a new version or submits the form. The form can  lie in My documents, a form filling room or a virtual data room. Requires the right to fill the form, or  ownership of a form in My documents. Other callers get 403. Only the fields in `fields` change. Without  `submit`, the portal saves the values as a new version. Required fields may then stay empty. With `submit`, the  portal then submits the form as the Submit button of the editor does. The document service signs the completed  PDF. In a form filling room, the portal fills your draft of the form. It creates the draft in In progress when  you have none. Name the form or your draft. A submission adds a completed form to the room. The portal then  deletes the draft when it is not open in the editor. In a virtual data room with roles, only the role whose turn  it is can fill. It fills only its own fields. The submission of the last role completes the form. A submission  of a form with roles needs document service 10.0.5 or later. With an earlier version, `error` reports error -3.  A submission that completes the form also needs a signing key store in the document service. Without one,  `error` reports error -3 too.  A caller runs one fill or builder script at a time. Poll `GET api/2.0/files/fileops` with the returned `id` until `finished`  is true. Then `files` holds the filled form, or `error` gives the reason. The fill fails for an unknown key, a  field of another role, or a value that does not fit. A value for a button or a read-only field also fails it.  The fill also fails if the form is moved, saved or renamed, or opens in the editor meanwhile. A change of the turn of  the roles meanwhile also fails it. Do not repeat a submission that succeeded. A PDF from another editor has no  roles, and its keys are the full names of its fields. Text field length limits count UTF-16 code units. Only a form stored in the portal can be filled. A form in  a connected third-party storage has a text id, which `fileId` does not take. The call returns 400 for empty or  too long `fields`, more than 1000 values, or a blank key. It also returns 400 for a file that is not a PDF. A  submitted form in Done or a filled-out form also returns 400. A submission in My documents also returns 400.  The call returns 403 if filling has not started or was stopped. It also returns 403 when another role has the  turn. A form in the trash, in a private room or outside the three places above also returns 403. A locked or  edited form, an obsolete draft or a draft not yours also returns 403. Another fill or script of yours still  running also returns 403. It returns 404 for an unknown file.  Raises the `file.updated` webhook when the queued fill saves the values without `submit`, or before a submission in a virtual data room that does not complete the form. Raises the `form.submit` webhook when the queued fill submits the form with `submit`. Raises the `form.filled.out` webhook when the last role of a form in a virtual data room submits it with `submit`.
         * @summary Fill a form
         * @param {FillFormRequestDto} [fillFormRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for fillForm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/fill-form/
         */
        async fillForm(fillFormRequestDto?: FillFormRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.fillForm(fillFormRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsApi.fillForm']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the fields of a PDF form, described the way `POST api/2.0/docs/fillForm` takes their values. Call it  before a fill to learn the keys. With `mine`, the call returns only the fields you are to fill. In a virtual  data room whose role of yours has the turn, these are the fields of that role. With no turn of yours, they are  the fields of all your roles. Elsewhere, every field is yours. The `canFill` field says whether a save without  `submit` would be accepted now. Requires read access to the form. Other callers get 403. Without the right to  copy the file, every `value` is null. A form in a room with a watermark also returns no values. The call is  read-only, and you can repeat it. The document service gets at most 2 minutes to read the form while the call  waits. Of your calls that read a form, one runs at a time. Another such call waits, and returns 429 if the wait  runs out. Another listing of the same form makes the call wait. The wait lasts up to 3 minutes. If that  listing read the same version, the call returns its fields. In a form filling room, name your draft to see  your own values. Only a form stored in the  portal is listed. A form in a connected third-party storage has a text id, which `fileId` does not take. A PDF  from another editor has no ONLYOFFICE form layer. A form signed on its final submission loses it too. Such a PDF  lists its fields by their full names, with no roles and no date format. The call returns 400 for a file that is  not a PDF or that the document service cannot open. It returns 403 for a form in a private room. It returns 404  for an unknown file. If the document service fails or answers too late, the call returns 502.
         * @summary Get form fields
         * @param {number} fileId The id of the form, as reported by a listing of its folder such as `GET api/2.0/files/{folderId}`.
         * @param {boolean} [mine] True lists only the fields the caller is to fill; false lists every field of the form.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFormFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-form-fields/
         */
        async getFormFields(fileId: number, mine?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FormFieldsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFormFields(fileId, mine, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsApi.getFormFields']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Queues a document builder script to run in the background. The script can open only portal files, by id. Requires  edit and copy access to every file the script opens. Other callers get 403. Each file `outputs` replaces needs  edit access. Each target folder needs the right to create files. Without these rights, the call also returns 403.  It also returns 403 if a replaced file is locked, open in an editor, or in the trash. A file or folder in a  private room or a room with a watermark also returns 403. The call queues work and returns the started operation.  Do not repeat it. A caller can run one script at a time. A new call while an earlier script is queued or running  returns 403. After a run ends, each call runs the script again. It saves new files under free names. In a room,  the portal notifies the room members about each new file. It adds a new version to each replaced file. To track  the run, poll `GET api/2.0/files/fileops` with the returned `id` until `finished` is true. Then `files` lists the  saved files, including those saved before a failure. A replaced file appears with its new version. On a failure,  `error` gives the reason. The portal stops a build after 10 minutes and reports it as failed. The portal saves  files missing from `outputs` in `folderId` or the folder of the opened file. A script can call SaveFile in a loop  and build the name in code. Such a file cannot be listed in `outputs`. Give each file a name of its own, or only  one file keeps it. A loop cannot create or close a document. So create one before the loop and clear it with  `Api.GetDocument().RemoveAllElements()`. A run that saves more than 20 files fails and stores none. To only change  the format of a file, use `POST api/2.0/docs/converter`. The call returns 400 if the script has more than 20  OpenFile or SaveFile calls. It also returns 400 for an `outputs` key that the script never saves. It also returns 400 if an `outputs`  entry has both `fileId` and `folderId`, or neither. A replaced file keeps its title, so an entry with `fileId`  and `title` returns 400. It also returns 400 if the saved name has another extension than the file at `fileId`. A  malformed script or argument also returns 400, and so does a saved file with nowhere to go. The call returns 404  if an opened or replaced file, or a target folder, does not exist. The call returns these codes before it queues  the script.  Raises the `file.created` webhook for each new file the queued script saves. Raises the `file.updated` webhook for each existing file the queued script replaces.
         * @summary Run a document builder script
         * @param {RunBuilderScriptRequestDto} [runBuilderScriptRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for runBuilderScript operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/run-builder-script/
         */
        async runBuilderScript(runBuilderScriptRequestDto?: RunBuilderScriptRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.runBuilderScript(runBuilderScriptRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsApi.runBuilderScript']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * DocsApi - factory interface
 * @export
 */
export const DocsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = DocsApiFp(configuration)
    return {
        /**
         * Converts a portal file to another format and saves the result as a new file. Requires read access to a file that  allows copying and the right to create files in the folder. Other callers get 403. It also returns 403 if the  file or folder is in a private room or a room with a watermark. Without `folderId`, the portal saves the result  in the My documents section of the caller. A guest has no such section, so a guest without `folderId` gets 400.  A plain conversion needs only `outputtype`. The call passes the other fields to the document service. The call  changes data, keeps the source, and returns the new file. Each repeated call adds another file with a free name.  In a room, the portal notifies the room members about each new file. The call returns only after the conversion  ends. So a large file keeps the request open. The call accepts only files stored in the portal itself. To convert  a file while you copy it to another folder, including a third-party one, use  `POST api/2.0/files/file/{fileId}/copyas`. To convert a file to the editable format of the portal next to the  source, use `PUT api/2.0/files/file/{fileId}/checkconversion`. The call returns 400 for a missing or unsupported  `outputtype`. It also returns 400 for a wrong or missing `password`, or a file too large to convert. Repeating  such a request does not help. The call returns 404 for an unknown file or folder. It returns 403 and 404 before  the conversion starts. The call returns 402 if the result exceeds the storage quota of the portal, the room, or  the caller. If the document service fails the conversion, the call returns 502. The service may be down, or the  file may be damaged. A retry helps only in the first case.  Raises the `file.created` webhook.
         * @summary Convert a file
         * @param {DocsApiConvertFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for convertFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/convert-file/
         * @throws {RequiredError}
         */
        convertFile(requestParameters: DocsApiConvertFileRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileWrapper> {
            return localVarFp.convertFile(requestParameters.convertFileRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Queues the fill of a PDF form with field values. The fill saves a new version or submits the form. The form can  lie in My documents, a form filling room or a virtual data room. Requires the right to fill the form, or  ownership of a form in My documents. Other callers get 403. Only the fields in `fields` change. Without  `submit`, the portal saves the values as a new version. Required fields may then stay empty. With `submit`, the  portal then submits the form as the Submit button of the editor does. The document service signs the completed  PDF. In a form filling room, the portal fills your draft of the form. It creates the draft in In progress when  you have none. Name the form or your draft. A submission adds a completed form to the room. The portal then  deletes the draft when it is not open in the editor. In a virtual data room with roles, only the role whose turn  it is can fill. It fills only its own fields. The submission of the last role completes the form. A submission  of a form with roles needs document service 10.0.5 or later. With an earlier version, `error` reports error -3.  A submission that completes the form also needs a signing key store in the document service. Without one,  `error` reports error -3 too.  A caller runs one fill or builder script at a time. Poll `GET api/2.0/files/fileops` with the returned `id` until `finished`  is true. Then `files` holds the filled form, or `error` gives the reason. The fill fails for an unknown key, a  field of another role, or a value that does not fit. A value for a button or a read-only field also fails it.  The fill also fails if the form is moved, saved or renamed, or opens in the editor meanwhile. A change of the turn of  the roles meanwhile also fails it. Do not repeat a submission that succeeded. A PDF from another editor has no  roles, and its keys are the full names of its fields. Text field length limits count UTF-16 code units. Only a form stored in the portal can be filled. A form in  a connected third-party storage has a text id, which `fileId` does not take. The call returns 400 for empty or  too long `fields`, more than 1000 values, or a blank key. It also returns 400 for a file that is not a PDF. A  submitted form in Done or a filled-out form also returns 400. A submission in My documents also returns 400.  The call returns 403 if filling has not started or was stopped. It also returns 403 when another role has the  turn. A form in the trash, in a private room or outside the three places above also returns 403. A locked or  edited form, an obsolete draft or a draft not yours also returns 403. Another fill or script of yours still  running also returns 403. It returns 404 for an unknown file.  Raises the `file.updated` webhook when the queued fill saves the values without `submit`, or before a submission in a virtual data room that does not complete the form. Raises the `form.submit` webhook when the queued fill submits the form with `submit`. Raises the `form.filled.out` webhook when the last role of a form in a virtual data room submits it with `submit`.
         * @summary Fill a form
         * @param {DocsApiFillFormRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for fillForm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/fill-form/
         * @throws {RequiredError}
         */
        fillForm(requestParameters: DocsApiFillFormRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationWrapper> {
            return localVarFp.fillForm(requestParameters.fillFormRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the fields of a PDF form, described the way `POST api/2.0/docs/fillForm` takes their values. Call it  before a fill to learn the keys. With `mine`, the call returns only the fields you are to fill. In a virtual  data room whose role of yours has the turn, these are the fields of that role. With no turn of yours, they are  the fields of all your roles. Elsewhere, every field is yours. The `canFill` field says whether a save without  `submit` would be accepted now. Requires read access to the form. Other callers get 403. Without the right to  copy the file, every `value` is null. A form in a room with a watermark also returns no values. The call is  read-only, and you can repeat it. The document service gets at most 2 minutes to read the form while the call  waits. Of your calls that read a form, one runs at a time. Another such call waits, and returns 429 if the wait  runs out. Another listing of the same form makes the call wait. The wait lasts up to 3 minutes. If that  listing read the same version, the call returns its fields. In a form filling room, name your draft to see  your own values. Only a form stored in the  portal is listed. A form in a connected third-party storage has a text id, which `fileId` does not take. A PDF  from another editor has no ONLYOFFICE form layer. A form signed on its final submission loses it too. Such a PDF  lists its fields by their full names, with no roles and no date format. The call returns 400 for a file that is  not a PDF or that the document service cannot open. It returns 403 for a form in a private room. It returns 404  for an unknown file. If the document service fails or answers too late, the call returns 502.
         * @summary Get form fields
         * @param {DocsApiGetFormFieldsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFormFields operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-form-fields/
         * @throws {RequiredError}
         */
        getFormFields(requestParameters: DocsApiGetFormFieldsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FormFieldsWrapper> {
            return localVarFp.getFormFields(requestParameters.fileId, requestParameters.mine, options).then((request) => request(axios, basePath));
        },
        /**
         * Queues a document builder script to run in the background. The script can open only portal files, by id. Requires  edit and copy access to every file the script opens. Other callers get 403. Each file `outputs` replaces needs  edit access. Each target folder needs the right to create files. Without these rights, the call also returns 403.  It also returns 403 if a replaced file is locked, open in an editor, or in the trash. A file or folder in a  private room or a room with a watermark also returns 403. The call queues work and returns the started operation.  Do not repeat it. A caller can run one script at a time. A new call while an earlier script is queued or running  returns 403. After a run ends, each call runs the script again. It saves new files under free names. In a room,  the portal notifies the room members about each new file. It adds a new version to each replaced file. To track  the run, poll `GET api/2.0/files/fileops` with the returned `id` until `finished` is true. Then `files` lists the  saved files, including those saved before a failure. A replaced file appears with its new version. On a failure,  `error` gives the reason. The portal stops a build after 10 minutes and reports it as failed. The portal saves  files missing from `outputs` in `folderId` or the folder of the opened file. A script can call SaveFile in a loop  and build the name in code. Such a file cannot be listed in `outputs`. Give each file a name of its own, or only  one file keeps it. A loop cannot create or close a document. So create one before the loop and clear it with  `Api.GetDocument().RemoveAllElements()`. A run that saves more than 20 files fails and stores none. To only change  the format of a file, use `POST api/2.0/docs/converter`. The call returns 400 if the script has more than 20  OpenFile or SaveFile calls. It also returns 400 for an `outputs` key that the script never saves. It also returns 400 if an `outputs`  entry has both `fileId` and `folderId`, or neither. A replaced file keeps its title, so an entry with `fileId`  and `title` returns 400. It also returns 400 if the saved name has another extension than the file at `fileId`. A  malformed script or argument also returns 400, and so does a saved file with nowhere to go. The call returns 404  if an opened or replaced file, or a target folder, does not exist. The call returns these codes before it queues  the script.  Raises the `file.created` webhook for each new file the queued script saves. Raises the `file.updated` webhook for each existing file the queued script replaces.
         * @summary Run a document builder script
         * @param {DocsApiRunBuilderScriptRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for runBuilderScript operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/run-builder-script/
         * @throws {RequiredError}
         */
        runBuilderScript(requestParameters: DocsApiRunBuilderScriptRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationWrapper> {
            return localVarFp.runBuilderScript(requestParameters.runBuilderScriptRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for convertFile operation in DocsApi.
 * @export
 * @interface DocsApiConvertFileRequest
 */
export interface DocsApiConvertFileRequest {
    /**
     * 
     * @type {ConvertFileRequestDto}
     * @memberof DocsApiConvertFile
     */
    readonly convertFileRequestDto?: ConvertFileRequestDto
}

/**
 * Request parameters for fillForm operation in DocsApi.
 * @export
 * @interface DocsApiFillFormRequest
 */
export interface DocsApiFillFormRequest {
    /**
     * 
     * @type {FillFormRequestDto}
     * @memberof DocsApiFillForm
     */
    readonly fillFormRequestDto?: FillFormRequestDto
}

/**
 * Request parameters for getFormFields operation in DocsApi.
 * @export
 * @interface DocsApiGetFormFieldsRequest
 */
export interface DocsApiGetFormFieldsRequest {
    /**
     * The id of the form, as reported by a listing of its folder such as `GET api/2.0/files/{folderId}`.
     * @type {number}
     * @memberof DocsApiGetFormFields
     */
    readonly fileId: number

    /**
     * True lists only the fields the caller is to fill; false lists every field of the form.
     * @type {boolean}
     * @memberof DocsApiGetFormFields
     */
    readonly mine?: boolean
}

/**
 * Request parameters for runBuilderScript operation in DocsApi.
 * @export
 * @interface DocsApiRunBuilderScriptRequest
 */
export interface DocsApiRunBuilderScriptRequest {
    /**
     * 
     * @type {RunBuilderScriptRequestDto}
     * @memberof DocsApiRunBuilderScript
     */
    readonly runBuilderScriptRequestDto?: RunBuilderScriptRequestDto
}

/**
 * DocsApi - object-oriented interface
 * @export
 * @class DocsApi
 * @extends {BaseAPI}
 */
export class DocsApi extends BaseAPI {
    /**
     * Converts a portal file to another format and saves the result as a new file. Requires read access to a file that  allows copying and the right to create files in the folder. Other callers get 403. It also returns 403 if the  file or folder is in a private room or a room with a watermark. Without `folderId`, the portal saves the result  in the My documents section of the caller. A guest has no such section, so a guest without `folderId` gets 400.  A plain conversion needs only `outputtype`. The call passes the other fields to the document service. The call  changes data, keeps the source, and returns the new file. Each repeated call adds another file with a free name.  In a room, the portal notifies the room members about each new file. The call returns only after the conversion  ends. So a large file keeps the request open. The call accepts only files stored in the portal itself. To convert  a file while you copy it to another folder, including a third-party one, use  `POST api/2.0/files/file/{fileId}/copyas`. To convert a file to the editable format of the portal next to the  source, use `PUT api/2.0/files/file/{fileId}/checkconversion`. The call returns 400 for a missing or unsupported  `outputtype`. It also returns 400 for a wrong or missing `password`, or a file too large to convert. Repeating  such a request does not help. The call returns 404 for an unknown file or folder. It returns 403 and 404 before  the conversion starts. The call returns 402 if the result exceeds the storage quota of the portal, the room, or  the caller. If the document service fails the conversion, the call returns 502. The service may be down, or the  file may be damaged. A retry helps only in the first case.  Raises the `file.created` webhook.
     * @summary Convert a file
     * @param {DocsApiConvertFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsApi
     */
    public convertFile(requestParameters: DocsApiConvertFileRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsApiFp(this.configuration).convertFile(requestParameters.convertFileRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Queues the fill of a PDF form with field values. The fill saves a new version or submits the form. The form can  lie in My documents, a form filling room or a virtual data room. Requires the right to fill the form, or  ownership of a form in My documents. Other callers get 403. Only the fields in `fields` change. Without  `submit`, the portal saves the values as a new version. Required fields may then stay empty. With `submit`, the  portal then submits the form as the Submit button of the editor does. The document service signs the completed  PDF. In a form filling room, the portal fills your draft of the form. It creates the draft in In progress when  you have none. Name the form or your draft. A submission adds a completed form to the room. The portal then  deletes the draft when it is not open in the editor. In a virtual data room with roles, only the role whose turn  it is can fill. It fills only its own fields. The submission of the last role completes the form. A submission  of a form with roles needs document service 10.0.5 or later. With an earlier version, `error` reports error -3.  A submission that completes the form also needs a signing key store in the document service. Without one,  `error` reports error -3 too.  A caller runs one fill or builder script at a time. Poll `GET api/2.0/files/fileops` with the returned `id` until `finished`  is true. Then `files` holds the filled form, or `error` gives the reason. The fill fails for an unknown key, a  field of another role, or a value that does not fit. A value for a button or a read-only field also fails it.  The fill also fails if the form is moved, saved or renamed, or opens in the editor meanwhile. A change of the turn of  the roles meanwhile also fails it. Do not repeat a submission that succeeded. A PDF from another editor has no  roles, and its keys are the full names of its fields. Text field length limits count UTF-16 code units. Only a form stored in the portal can be filled. A form in  a connected third-party storage has a text id, which `fileId` does not take. The call returns 400 for empty or  too long `fields`, more than 1000 values, or a blank key. It also returns 400 for a file that is not a PDF. A  submitted form in Done or a filled-out form also returns 400. A submission in My documents also returns 400.  The call returns 403 if filling has not started or was stopped. It also returns 403 when another role has the  turn. A form in the trash, in a private room or outside the three places above also returns 403. A locked or  edited form, an obsolete draft or a draft not yours also returns 403. Another fill or script of yours still  running also returns 403. It returns 404 for an unknown file.  Raises the `file.updated` webhook when the queued fill saves the values without `submit`, or before a submission in a virtual data room that does not complete the form. Raises the `form.submit` webhook when the queued fill submits the form with `submit`. Raises the `form.filled.out` webhook when the last role of a form in a virtual data room submits it with `submit`.
     * @summary Fill a form
     * @param {DocsApiFillFormRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsApi
     */
    public fillForm(requestParameters: DocsApiFillFormRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsApiFp(this.configuration).fillForm(requestParameters.fillFormRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the fields of a PDF form, described the way `POST api/2.0/docs/fillForm` takes their values. Call it  before a fill to learn the keys. With `mine`, the call returns only the fields you are to fill. In a virtual  data room whose role of yours has the turn, these are the fields of that role. With no turn of yours, they are  the fields of all your roles. Elsewhere, every field is yours. The `canFill` field says whether a save without  `submit` would be accepted now. Requires read access to the form. Other callers get 403. Without the right to  copy the file, every `value` is null. A form in a room with a watermark also returns no values. The call is  read-only, and you can repeat it. The document service gets at most 2 minutes to read the form while the call  waits. Of your calls that read a form, one runs at a time. Another such call waits, and returns 429 if the wait  runs out. Another listing of the same form makes the call wait. The wait lasts up to 3 minutes. If that  listing read the same version, the call returns its fields. In a form filling room, name your draft to see  your own values. Only a form stored in the  portal is listed. A form in a connected third-party storage has a text id, which `fileId` does not take. A PDF  from another editor has no ONLYOFFICE form layer. A form signed on its final submission loses it too. Such a PDF  lists its fields by their full names, with no roles and no date format. The call returns 400 for a file that is  not a PDF or that the document service cannot open. It returns 403 for a form in a private room. It returns 404  for an unknown file. If the document service fails or answers too late, the call returns 502.
     * @summary Get form fields
     * @param {DocsApiGetFormFieldsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsApi
     */
    public getFormFields(requestParameters: DocsApiGetFormFieldsRequest, options?: RawAxiosRequestConfig) {
        return DocsApiFp(this.configuration).getFormFields(requestParameters.fileId, requestParameters.mine, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Queues a document builder script to run in the background. The script can open only portal files, by id. Requires  edit and copy access to every file the script opens. Other callers get 403. Each file `outputs` replaces needs  edit access. Each target folder needs the right to create files. Without these rights, the call also returns 403.  It also returns 403 if a replaced file is locked, open in an editor, or in the trash. A file or folder in a  private room or a room with a watermark also returns 403. The call queues work and returns the started operation.  Do not repeat it. A caller can run one script at a time. A new call while an earlier script is queued or running  returns 403. After a run ends, each call runs the script again. It saves new files under free names. In a room,  the portal notifies the room members about each new file. It adds a new version to each replaced file. To track  the run, poll `GET api/2.0/files/fileops` with the returned `id` until `finished` is true. Then `files` lists the  saved files, including those saved before a failure. A replaced file appears with its new version. On a failure,  `error` gives the reason. The portal stops a build after 10 minutes and reports it as failed. The portal saves  files missing from `outputs` in `folderId` or the folder of the opened file. A script can call SaveFile in a loop  and build the name in code. Such a file cannot be listed in `outputs`. Give each file a name of its own, or only  one file keeps it. A loop cannot create or close a document. So create one before the loop and clear it with  `Api.GetDocument().RemoveAllElements()`. A run that saves more than 20 files fails and stores none. To only change  the format of a file, use `POST api/2.0/docs/converter`. The call returns 400 if the script has more than 20  OpenFile or SaveFile calls. It also returns 400 for an `outputs` key that the script never saves. It also returns 400 if an `outputs`  entry has both `fileId` and `folderId`, or neither. A replaced file keeps its title, so an entry with `fileId`  and `title` returns 400. It also returns 400 if the saved name has another extension than the file at `fileId`. A  malformed script or argument also returns 400, and so does a saved file with nowhere to go. The call returns 404  if an opened or replaced file, or a target folder, does not exist. The call returns these codes before it queues  the script.  Raises the `file.created` webhook for each new file the queued script saves. Raises the `file.updated` webhook for each existing file the queued script replaces.
     * @summary Run a document builder script
     * @param {DocsApiRunBuilderScriptRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsApi
     */
    public runBuilderScript(requestParameters: DocsApiRunBuilderScriptRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsApiFp(this.configuration).runBuilderScript(requestParameters.runBuilderScriptRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

