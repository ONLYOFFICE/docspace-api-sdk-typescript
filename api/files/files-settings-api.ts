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
import type { AutoCleanUpDataWrapper } from '../../models';
// @ts-ignore
import type { AutoCleanupRequestDto } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { CheckDocServiceUrlRequestDto } from '../../models';
// @ts-ignore
import type { DeepLinkHandlingModeWrapper } from '../../models';
// @ts-ignore
import type { DefaultTemplateSettingsRequestDto } from '../../models';
// @ts-ignore
import type { DefaultTemplateSettingsResetRequestDto } from '../../models';
// @ts-ignore
import type { DefaultTemplateSettingsWrapper } from '../../models';
// @ts-ignore
import type { DisplayRequestDto } from '../../models';
// @ts-ignore
import type { DocServiceUrlWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { ExternalSharingSettingsRequestDto } from '../../models';
// @ts-ignore
import type { ExternalSharingSettingsWrapper } from '../../models';
// @ts-ignore
import type { FileShareResponseArrayWrapper } from '../../models';
// @ts-ignore
import type { FilesSettingsWrapper } from '../../models';
// @ts-ignore
import type { HideConfirmConvertRequestDto } from '../../models';
// @ts-ignore
import type { ICompressWrapper } from '../../models';
// @ts-ignore
import type { ModuleWrapper } from '../../models';
// @ts-ignore
import type { SetDeepLinkHandlingModeRequestDto } from '../../models';
// @ts-ignore
import type { SettingsRequestDto } from '../../models';
/**
 * FilesSettingsApi - axios parameter creator
 * @export
 */
export const FilesSettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Turns the connection of third-party storages on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with  the same body. While the setting is off, `POST api/2.0/files/thirdparty` returns 403. Reading a folder of a  connected storage also returns 403, but the connections stay. After the setting is turned on again, they work  again. To list the storages the portal offers, use `GET api/2.0/files/thirdparty/capabilities`.
         * @summary Change the third-party settings access
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeAccessToThirdparty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-access-to-thirdparty/
         */
        changeAccessToThirdparty: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the trash auto-clearing setting of the calling account. It returns the setting that is now stored. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. The call writes  `set` and `gap` together. If you omit `gap`, the call stores 0, which is not a valid interval. So send `gap`  even when `set` is false. While clearing is on, the portal deletes an item after it stays in the trash longer  than `gap`. This deletion cannot be undone. Turning clearing off keeps the items in the trash.
         * @summary Update the trash bin auto-clearing setting
         * @param {AutoCleanupRequestDto} [autoCleanupRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeAutomaticallyCleanUp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-automatically-clean-up/
         */
        changeAutomaticallyCleanUp: async (autoCleanupRequestDto?: AutoCleanupRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/autocleanup`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(autoCleanupRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the access rights that the sharing dialog offers the calling account by default. The body is an array  of access rights, not an object. Any signed-in user can call it. The call changes data, and you can repeat it  with the same body. The portal keeps `FillForms`, `CustomFilter`, and `Review` from the array. Then it adds  `ReadWrite` or `Comment`, the first one the array has. If the array has neither, it adds `Read`. So the  response can be shorter than the request and have another order. An empty array clears the setting, and the  call then returns `Read` alone. If a value is not an access right, the call returns 400. Existing shares do  not change.
         * @summary Change the default access rights
         * @param {Array<number>} [defaultAccessRightsRequestDto] The access rights the sharing dialog should offer by default. The array is the whole request body rather than  a field of an object, and the portal stores a normalised subset of it instead of the array as sent, so read  the answer to learn what was kept. An empty array clears the setting, after which the portal reports read  access alone. A value outside the published list is rejected as an invalid request.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeDefaultAccessRights operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-default-access-rights/
         */
        changeDefaultAccessRights: async (defaultAccessRightsRequestDto?: Array<number>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/dafaultaccessrights`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(defaultAccessRightsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes whether the calling account is asked to confirm a deletion of files and folders. It returns the value  that is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The delete operations under `api/2.0/files/fileops` ignore it. To read  the value, use the `confirmDelete` field of `GET api/2.0/files/settings`.
         * @summary Ask for delete confirmation
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeDeleteConfirm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-delete-confirm/
         */
        changeDeleteConfirm: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/changedeleteconfrim`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the archive format of multi-item downloads for the calling account. If `set` is true, the portal packs  them as `.tar.gz`. If it is false, the portal uses `.zip`. Any signed-in user can call it. The call changes  data, and you can repeat it with the same body. The format applies to the archives that  `PUT api/2.0/files/fileops/bulkdownload` builds after this call. The response is an object without fields. To  read the format, use the `downloadTarGz` field of `GET api/2.0/files/settings`.
         * @summary Change the download archive format
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeDownloadZip operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-download-zip/
         */
        changeDownloadZip: async (displayRequestDto?: DisplayRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/downloadtargz`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(displayRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the whole external sharing policy of the portal. It returns the policy that is now in force. Requires  a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call writes every field, so an omitted field becomes false. Send the whole policy, not only the changed field.  If `externalShare` is false, the portal sets `defaultShareLinkInternal` to true. It also turns off sharing on  social networks. The `blockExistingLinksOnRestrict` field decides if existing links keep working while  external sharing is off.
         * @summary Configure external sharing
         * @param {ExternalSharingSettingsRequestDto} [externalSharingSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeExternalSharingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-external-sharing-settings/
         */
        changeExternalSharingSettings: async (externalSharingSettingsRequestDto?: ExternalSharingSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/externalsharingsettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(externalSharingSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the ONLYOFFICE Docs connection settings of the portal and checks them on the running Document Server.  An empty address deletes the portal\'s own value, and the deployment default applies again. The portal adds  `http://` to an address without a scheme. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call changes data. You can repeat it with the same  body. The check calls the editor api script, the healthcheck, the converter, the command service, and the  document builder. If one fails, the portal restores all previous settings. The call then returns 502. On success,  it returns what `GET api/2.0/files/docservice` returns without `version`. The call returns 400 if an address  cannot be parsed or is an absolute address with a query string. It also returns 400 for a secret without a  header. It also returns 400 for an `http` public address on a portal served over `https`.
         * @summary Set the document service address
         * @param {CheckDocServiceUrlRequestDto} [checkDocServiceUrlRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkDocServiceUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-doc-service-url/
         */
        checkDocServiceUrl: async (checkDocServiceUrlRequestDto?: CheckDocServiceUrlRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/docservice`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(checkDocServiceUrlRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes whether the calling account sees file names with their extension. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. File titles in the API always include the extension. So send the full title when  you rename or search. To read the value, use the `displayFileExtension` field of `GET api/2.0/files/settings`.
         * @summary Display a file extension
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for displayFileExtension operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/display-file-extension/
         */
        displayFileExtension: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/displayfileextension`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Shows or hides the Recent section for the calling account. It returns `true` if the section is shown. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. A hidden section  no longer appears in `GET api/2.0/files/@root` and in the document editor. The portal still records recent  files, and `GET api/2.0/files/recent` still returns them. To read the value, use the `recentSection` field of  `GET api/2.0/files/settings`.
         * @summary Show the Recent section
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for displayRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/display-recent/
         */
        displayRecent: async (displayRequestDto?: DisplayRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/displayrecent`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(displayRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns external links on or off for the whole portal. It returns the value that is now stored. Requires a  DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body.  Turning external links off also turns off sharing on social networks. The call does not delete existing links.  The `blockExistingLinksOnRestrict` field decides if they keep working. To set it and the rest of the sharing  policy, use `PUT api/2.0/files/settings/externalsharingsettings`.
         * @summary Change the external sharing ability
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for externalShare operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/external-share/
         */
        externalShare: async (displayRequestDto?: DisplayRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/external`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(displayRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns sharing on social networks on or off for the whole portal. It returns the value that is now in force. It  needs external links turned on with `PUT api/2.0/files/settings/external`. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. While external links are  off, the call stores false and returns false. If external links are turned off later, this setting is turned  off too. The setting does not create or delete links.
         * @summary Change the external sharing ability on social networks
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for externalShareSocialMedia operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/external-share-social-media/
         */
        externalShareSocialMedia: async (displayRequestDto?: DisplayRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/externalsocialmedia`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(displayRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes nothing and always returns `true`. Forcesaving is on in every portal, and the API cannot turn it off.  With forcesaving, the editor saves a document to storage while it is still open. The call is kept for  compatibility and takes no body. Any signed-in user can call it. You can repeat it. The `forcesave` field of  `GET api/2.0/files/settings` returns the same value.
         * @summary Change the forcesaving ability
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for forcesave operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/forcesave/
         */
        forcesave: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/forcesave`;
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
         * Returns the trash auto-clearing setting of the calling account. Any signed-in user can call it. If the account  has no setting yet, the call stores the default and returns it. The default turns clearing on with an interval  of thirty days. After this, the call is read-only. Each entry in the trash shows in its `autoDelete` field  when the portal deletes it. To change the setting, use `PUT api/2.0/files/settings/autocleanup`.
         * @summary Get the trash bin auto-clearing setting
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAutomaticallyCleanUp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-automatically-clean-up/
         */
        getAutomaticallyCleanUp: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/autocleanup`;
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
         * Returns the blank documents that the portal uses for new files, one entry per extension. The list has every  extension of the built-in template set. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. If `selectedFile` is null, the portal uses  its built-in blank. The other file fields are filled only for a custom blank. The list starts with `.docx`,  `.xlsx`, `.pptx`, and `.pdf`, and the rest follow by extension. To set a portal file as a blank, use  `PUT api/2.0/files/settings/defaulttemplate`. To upload one, use  `POST api/2.0/files/settings/defaulttemplate`.
         * @summary Get the default template setting
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDefaultTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-default-templates/
         */
        getDefaultTemplates: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/defaulttemplate`;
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
         * Returns the ONLYOFFICE Docs connection settings of the portal and the editor script URLs. Anyone can call it  without signing in, and every caller gets the same values. The call is read-only. With `version` true, the  portal asks the Document Server for its editor version. Otherwise, `version` is empty and the call does not  contact the Document Server. If the Document Server does not answer, `version` holds a fallback value instead  of an error. So a version does not prove that the Document Server works. To change the settings, use  `PUT api/2.0/files/docservice`.
         * @summary Get the document service address
         * @param {boolean} [version] Whether the running Document Server is asked for its editor version so that `version` can report it. Left off,  the portal answers from its own settings without contacting the Document Server and `version` comes back  empty.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDocServiceUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-doc-service-url/
         */
        getDocServiceUrl: async (version?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/docservice`;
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
         * Returns the descriptor of the Documents module of the portal. Any signed-in user can call it. The call is  read-only. The title and the description come in the language of the caller. The response is the same for  every user of the portal. For the format tables, the editor URLs, and the upload limits, use  `GET api/2.0/files/settings`.
         * @summary Get the Documents module information
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFilesModule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-files-module/
         */
        getFilesModule: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/info`;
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
         * Returns the Files settings of the caller and the portal in one object. The object has the caller\'s  preferences, the portal switches, the format tables, the editor URLs, and the upload limits. Any signed-in  user can call it. A visitor with an external link can also call it without signing in. Other callers get 401.  The call is read-only. Most setting calls of this section return only the value they changed. Read the other  values here.
         * @summary Get file settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFilesSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-files-settings/
         */
        getFilesSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings`;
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
         * Hides or shows the confirmation that the app asks before it cancels a running file operation. The setting is  for the calling account. If `set` is true, the app hides the confirmation. If it is false, the app shows it  again. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. It  returns the value that is now stored. The setting does not change how the API cancels operations. To read it,  use the `hideConfirmCancelOperation` field of `GET api/2.0/files/settings`.
         * @summary Hide confirmation dialog when canceling operations
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hideConfirmCancelOperation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-cancel-operation/
         */
        hideConfirmCancelOperation: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/hideconfirmcanceloperation`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Hides one of two conversion prompts for the calling account. If `save` is true, the call hides the prompt to  keep a copy in the original format. If `save` is false, it hides the prompt to open the converted file. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. No call of the  API shows a hidden prompt again. The call always returns `true`. To read both flags, use  `hideConfirmConvertSave` and `hideConfirmConvertOpen` of `GET api/2.0/files/settings`.
         * @summary Hide the confirmation dialog when converting
         * @param {HideConfirmConvertRequestDto} [hideConfirmConvertRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hideConfirmConvert operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-convert/
         */
        hideConfirmConvert: async (hideConfirmConvertRequestDto?: HideConfirmConvertRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/hideconfirmconvert`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(hideConfirmConvertRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Hides or shows the warning that the app shows before it changes the lifetime of a room. The setting is for the  calling account. If `set` is true, the app hides the warning. If it is false, the app shows it again. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. It returns the  value that is now stored. The setting does not change room lifetimes or `PUT api/2.0/files/rooms/{id}`. To  read it, use the `hideConfirmRoomLifetime` field of `GET api/2.0/files/settings`.
         * @summary Hide confirmation dialog when changing room lifetime settings
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hideConfirmRoomLifetime operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-room-lifetime/
         */
        hideConfirmRoomLifetime: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/hideconfirmroomlifetime`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes whether new documents get the default name without asking the user. The setting is for the calling  account and only guides the app. It returns the value that is now stored. Any signed-in user can call it. The  call changes data, and you can repeat it with the same body. Calls that create files, such as `POST  api/2.0/files/{folderId}/file`, never pick a default name, but may change the extension. To read the value, use  the `keepNewFileName` field of `GET api/2.0/files/settings`.
         * @summary Keep the default file name
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for keepNewFileName operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/keep-new-file-name/
         */
        keepNewFileName: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/keepnewfilename`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns external links of items in private rooms on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the  same body. This setting turns off only these links. While it is off, setting such a link returns 403 and a  stored one opens as an invalid link. The call deletes no link, so turning it on again serves the stored links as  before. To read the value, use the `privateRoomLinks` field of `GET api/2.0/files/settings`.
         * @summary Change the private room links setting
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for privateRoomLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/private-room-links/
         */
        privateRoomLinks: async (displayRequestDto?: DisplayRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/external/encrypted`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(displayRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes the custom blank of one extension. New files of that extension then start from the built-in blank. It  returns all blanks after the reset. The extension comes in the request body. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data. It  deletes the stored copy of the blank, but not the file it was copied from. Files already created from the  blank do not change. You can repeat it. Without a custom blank, the call changes nothing. It also changes  nothing for an extension outside the built-in template set. If the body has no `fileExtension`, the call  returns 400.
         * @summary Reset the default template setting
         * @param {DefaultTemplateSettingsResetRequestDto} [defaultTemplateSettingsResetRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-default-template/
         */
        resetDefaultTemplate: async (defaultTemplateSettingsResetRequestDto?: DefaultTemplateSettingsResetRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/defaulttemplate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(defaultTemplateSettingsResetRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes how the calling account opens documents in a mobile browser. Any signed-in user can call it. The call  changes data, and you can repeat it with the same body. An account that never set the value is asked each  time. The portal stores the value as sent and does not compare it with the portal mode. The app applies it only  while the portal mode of `GET api/2.0/settings/deeplink` is `ProvideChoice`. The call returns the stored mode.  To read it later, use the `deepLinkHandlingMode` field of `GET api/2.0/files/settings`. If `handlingMode` is  missing or not a defined value, the call returns 400 and saves nothing. If the settings store refuses the save,  the call returns 500. The settings then still report the old mode. A repeated call tries the save again.
         * @summary Set the deep link handling mode
         * @param {SetDeepLinkHandlingModeRequestDto} [setDeepLinkHandlingModeRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setDeepLinkHandlingMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-deep-link-handling-mode/
         */
        setDeepLinkHandlingMode: async (setDeepLinkHandlingModeRequestDto?: SetDeepLinkHandlingModeRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/deeplinkhandlingmode`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(setDeepLinkHandlingModeRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Makes a copy of an existing file the blank for new files of one extension. It returns all blanks after the  change. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call changes data. Later edits of the original file do not change the blank. The call  deletes the previous custom blank of that extension. So a repeated call makes a new copy and deletes the  previous one. If the extension is not in the built-in template set, the call changes nothing. If the caller  cannot copy the file, the call returns 403. The call returns 400 if `selectedFile` is neither a number nor a  string. It also returns 400 for a number that is not a 32-bit integer. It also returns 400 if the file  extension is not exactly `fileExtension`, including case. If the file does not exist, the call returns 404.
         * @summary Change the default template setting
         * @param {DefaultTemplateSettingsRequestDto} [defaultTemplateSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-template/
         */
        setDefaultTemplate: async (defaultTemplateSettingsRequestDto?: DefaultTemplateSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/defaulttemplate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(defaultTemplateSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes whether documents open in the current browser tab for the calling account. It returns the value that  is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The editor URLs that the API returns are the same either way. To read  the value, use the `openEditorInSameTab` field of `GET api/2.0/files/settings`.
         * @summary Open document in the same browser tab
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setOpenEditorInSameTab operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-open-editor-in-same-tab/
         */
        setOpenEditorInSameTab: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/openeditorinsametab`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes whether the calling account sees rooms arranged by room groups. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. The room groups under `api/2.0/files/group` and the list of  `GET api/2.0/files/rooms` stay the same either way. To read the value, use the `organizeRoomsGrouping` field  of `GET api/2.0/files/settings`.
         * @summary Organize rooms grouping
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setOrganizeRoomsGrouping operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-organize-rooms-grouping/
         */
        setOrganizeRoomsGrouping: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/settings/organizegrouping`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns the quick action buttons next to file names on or off for the calling account. Any signed-in user can  call it. The call changes data, and you can repeat it with the same body. An account that never set the value  has the buttons on. The response repeats the sent value and does not read the stored one. To read the stored  value, use the `showQuickActions` field of `GET api/2.0/files/settings`.
         * @summary Display quick actions
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for showQuickActions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/show-quick-actions/
         */
        showQuickActions: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/showquickactions`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes nothing and always returns `false`. The value means that the portal does not keep forcesaved states as  separate file versions. The call is kept for compatibility and takes no body. Any signed-in user can call it.  You can repeat it. The `storeForcesave` field of `GET api/2.0/files/settings` returns the same value.
         * @summary Change the ability to store the forcesaved files
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for storeForcesave operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/store-forcesave/
         */
        storeForcesave: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/storeforcesave`;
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
         * Changes whether a conversion on upload keeps the original file for the calling account. It returns the value  that is now stored. If `set` is true, the portal saves the converted file next to the original. If it is  false, the converted file replaces the upload as its new version. This happens only when the caller can edit  the file. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting also applies to `PUT api/2.0/files/file/{fileId}/checkconversion`. To read it, use the  `storeOriginalFiles` field of `GET api/2.0/files/settings`.
         * @summary Change the ability to upload original formats
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for storeOriginal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/store-original/
         */
        storeOriginal: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/storeoriginal`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes nothing and always returns `false`. The call is kept for compatibility and ignores the body. Any  signed-in user can call it. You can repeat it. The call does not make an upload update a file with the same  name. The parameters of the upload call decide what happens on a name clash. To add a version to a file, use  the update calls under `api/2.0/files/file/{fileId}`.
         * @summary Update a file version if it exists
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFileIfExist operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-if-exist/
         */
        updateFileIfExist: async (settingsRequestDto?: SettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/updateifexist`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Uploads a file and makes it the blank for new files of one extension. It returns all blanks after the upload.  Send the file as multipart form data and the extension in the `fileExtension` query parameter. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call changes data and deletes the previous custom blank of that extension. So a repeated call stores a new  copy and deletes the previous one. If the extension is not in the built-in template set, the call changes  nothing. The call returns 400 if the file is missing, is larger than 100 MB, or has another extension. The  extension comparison is case-sensitive. If a PDF is not a fillable form, the call returns 403. To use a file  that is already in the portal, use `PUT api/2.0/files/settings/defaulttemplate`.
         * @summary Upload a file as the default template setting
         * @param {string} fileExtension The extension the uploaded blank is set for, written in lower case with the leading dot, and travelling in the  query string rather than in the form. It must match the extension of the uploaded file name. Only the  extensions the portal\'s built-in template set covers are accepted, and  `GET api/2.0/files/settings/defaulttemplate` returns exactly that list; an extension outside it leaves the  settings unchanged instead of failing.
         * @param {File} file The template document itself. Its file name must end with the extension named above, a PDF must be a fillable  form, and the body is capped at 100 MB - a larger one is refused while it is still streaming in.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-default-template/
         */
        uploadDefaultTemplate: async (fileExtension: string, file: File, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileExtension' is not null or undefined
            assertParamExists('uploadDefaultTemplate', 'fileExtension', fileExtension)
            // verify required parameter 'file' is not null or undefined
            assertParamExists('uploadDefaultTemplate', 'file', file)

            const localVarPath = `/api/2.0/files/settings/defaulttemplate`;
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

            if (fileExtension !== undefined) {
                localVarQueryParameter['fileExtension'] = fileExtension;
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
    }
};

/**
 * FilesSettingsApi - functional programming interface
 * @export
 */
export const FilesSettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = FilesSettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Turns the connection of third-party storages on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with  the same body. While the setting is off, `POST api/2.0/files/thirdparty` returns 403. Reading a folder of a  connected storage also returns 403, but the connections stay. After the setting is turned on again, they work  again. To list the storages the portal offers, use `GET api/2.0/files/thirdparty/capabilities`.
         * @summary Change the third-party settings access
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeAccessToThirdparty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-access-to-thirdparty/
         */
        async changeAccessToThirdparty(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeAccessToThirdparty(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.changeAccessToThirdparty']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the trash auto-clearing setting of the calling account. It returns the setting that is now stored. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. The call writes  `set` and `gap` together. If you omit `gap`, the call stores 0, which is not a valid interval. So send `gap`  even when `set` is false. While clearing is on, the portal deletes an item after it stays in the trash longer  than `gap`. This deletion cannot be undone. Turning clearing off keeps the items in the trash.
         * @summary Update the trash bin auto-clearing setting
         * @param {AutoCleanupRequestDto} [autoCleanupRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeAutomaticallyCleanUp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-automatically-clean-up/
         */
        async changeAutomaticallyCleanUp(autoCleanupRequestDto?: AutoCleanupRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AutoCleanUpDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeAutomaticallyCleanUp(autoCleanupRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.changeAutomaticallyCleanUp']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the access rights that the sharing dialog offers the calling account by default. The body is an array  of access rights, not an object. Any signed-in user can call it. The call changes data, and you can repeat it  with the same body. The portal keeps `FillForms`, `CustomFilter`, and `Review` from the array. Then it adds  `ReadWrite` or `Comment`, the first one the array has. If the array has neither, it adds `Read`. So the  response can be shorter than the request and have another order. An empty array clears the setting, and the  call then returns `Read` alone. If a value is not an access right, the call returns 400. Existing shares do  not change.
         * @summary Change the default access rights
         * @param {Array<number>} [defaultAccessRightsRequestDto] The access rights the sharing dialog should offer by default. The array is the whole request body rather than  a field of an object, and the portal stores a normalised subset of it instead of the array as sent, so read  the answer to learn what was kept. An empty array clears the setting, after which the portal reports read  access alone. A value outside the published list is rejected as an invalid request.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeDefaultAccessRights operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-default-access-rights/
         */
        async changeDefaultAccessRights(defaultAccessRightsRequestDto?: Array<number>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareResponseArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeDefaultAccessRights(defaultAccessRightsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.changeDefaultAccessRights']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether the calling account is asked to confirm a deletion of files and folders. It returns the value  that is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The delete operations under `api/2.0/files/fileops` ignore it. To read  the value, use the `confirmDelete` field of `GET api/2.0/files/settings`.
         * @summary Ask for delete confirmation
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeDeleteConfirm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-delete-confirm/
         */
        async changeDeleteConfirm(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeDeleteConfirm(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.changeDeleteConfirm']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the archive format of multi-item downloads for the calling account. If `set` is true, the portal packs  them as `.tar.gz`. If it is false, the portal uses `.zip`. Any signed-in user can call it. The call changes  data, and you can repeat it with the same body. The format applies to the archives that  `PUT api/2.0/files/fileops/bulkdownload` builds after this call. The response is an object without fields. To  read the format, use the `downloadTarGz` field of `GET api/2.0/files/settings`.
         * @summary Change the download archive format
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeDownloadZip operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-download-zip/
         */
        async changeDownloadZip(displayRequestDto?: DisplayRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ICompressWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeDownloadZip(displayRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.changeDownloadZip']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the whole external sharing policy of the portal. It returns the policy that is now in force. Requires  a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call writes every field, so an omitted field becomes false. Send the whole policy, not only the changed field.  If `externalShare` is false, the portal sets `defaultShareLinkInternal` to true. It also turns off sharing on  social networks. The `blockExistingLinksOnRestrict` field decides if existing links keep working while  external sharing is off.
         * @summary Configure external sharing
         * @param {ExternalSharingSettingsRequestDto} [externalSharingSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeExternalSharingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-external-sharing-settings/
         */
        async changeExternalSharingSettings(externalSharingSettingsRequestDto?: ExternalSharingSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ExternalSharingSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeExternalSharingSettings(externalSharingSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.changeExternalSharingSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the ONLYOFFICE Docs connection settings of the portal and checks them on the running Document Server.  An empty address deletes the portal\'s own value, and the deployment default applies again. The portal adds  `http://` to an address without a scheme. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call changes data. You can repeat it with the same  body. The check calls the editor api script, the healthcheck, the converter, the command service, and the  document builder. If one fails, the portal restores all previous settings. The call then returns 502. On success,  it returns what `GET api/2.0/files/docservice` returns without `version`. The call returns 400 if an address  cannot be parsed or is an absolute address with a query string. It also returns 400 for a secret without a  header. It also returns 400 for an `http` public address on a portal served over `https`.
         * @summary Set the document service address
         * @param {CheckDocServiceUrlRequestDto} [checkDocServiceUrlRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkDocServiceUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-doc-service-url/
         */
        async checkDocServiceUrl(checkDocServiceUrlRequestDto?: CheckDocServiceUrlRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocServiceUrlWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkDocServiceUrl(checkDocServiceUrlRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.checkDocServiceUrl']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether the calling account sees file names with their extension. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. File titles in the API always include the extension. So send the full title when  you rename or search. To read the value, use the `displayFileExtension` field of `GET api/2.0/files/settings`.
         * @summary Display a file extension
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for displayFileExtension operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/display-file-extension/
         */
        async displayFileExtension(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.displayFileExtension(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.displayFileExtension']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Shows or hides the Recent section for the calling account. It returns `true` if the section is shown. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. A hidden section  no longer appears in `GET api/2.0/files/@root` and in the document editor. The portal still records recent  files, and `GET api/2.0/files/recent` still returns them. To read the value, use the `recentSection` field of  `GET api/2.0/files/settings`.
         * @summary Show the Recent section
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for displayRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/display-recent/
         */
        async displayRecent(displayRequestDto?: DisplayRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.displayRecent(displayRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.displayRecent']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns external links on or off for the whole portal. It returns the value that is now stored. Requires a  DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body.  Turning external links off also turns off sharing on social networks. The call does not delete existing links.  The `blockExistingLinksOnRestrict` field decides if they keep working. To set it and the rest of the sharing  policy, use `PUT api/2.0/files/settings/externalsharingsettings`.
         * @summary Change the external sharing ability
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for externalShare operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/external-share/
         */
        async externalShare(displayRequestDto?: DisplayRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.externalShare(displayRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.externalShare']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns sharing on social networks on or off for the whole portal. It returns the value that is now in force. It  needs external links turned on with `PUT api/2.0/files/settings/external`. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. While external links are  off, the call stores false and returns false. If external links are turned off later, this setting is turned  off too. The setting does not create or delete links.
         * @summary Change the external sharing ability on social networks
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for externalShareSocialMedia operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/external-share-social-media/
         */
        async externalShareSocialMedia(displayRequestDto?: DisplayRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.externalShareSocialMedia(displayRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.externalShareSocialMedia']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes nothing and always returns `true`. Forcesaving is on in every portal, and the API cannot turn it off.  With forcesaving, the editor saves a document to storage while it is still open. The call is kept for  compatibility and takes no body. Any signed-in user can call it. You can repeat it. The `forcesave` field of  `GET api/2.0/files/settings` returns the same value.
         * @summary Change the forcesaving ability
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for forcesave operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/forcesave/
         */
        async forcesave(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.forcesave(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.forcesave']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the trash auto-clearing setting of the calling account. Any signed-in user can call it. If the account  has no setting yet, the call stores the default and returns it. The default turns clearing on with an interval  of thirty days. After this, the call is read-only. Each entry in the trash shows in its `autoDelete` field  when the portal deletes it. To change the setting, use `PUT api/2.0/files/settings/autocleanup`.
         * @summary Get the trash bin auto-clearing setting
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAutomaticallyCleanUp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-automatically-clean-up/
         */
        async getAutomaticallyCleanUp(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AutoCleanUpDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAutomaticallyCleanUp(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.getAutomaticallyCleanUp']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the blank documents that the portal uses for new files, one entry per extension. The list has every  extension of the built-in template set. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. If `selectedFile` is null, the portal uses  its built-in blank. The other file fields are filled only for a custom blank. The list starts with `.docx`,  `.xlsx`, `.pptx`, and `.pdf`, and the rest follow by extension. To set a portal file as a blank, use  `PUT api/2.0/files/settings/defaulttemplate`. To upload one, use  `POST api/2.0/files/settings/defaulttemplate`.
         * @summary Get the default template setting
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDefaultTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-default-templates/
         */
        async getDefaultTemplates(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DefaultTemplateSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getDefaultTemplates(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.getDefaultTemplates']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the ONLYOFFICE Docs connection settings of the portal and the editor script URLs. Anyone can call it  without signing in, and every caller gets the same values. The call is read-only. With `version` true, the  portal asks the Document Server for its editor version. Otherwise, `version` is empty and the call does not  contact the Document Server. If the Document Server does not answer, `version` holds a fallback value instead  of an error. So a version does not prove that the Document Server works. To change the settings, use  `PUT api/2.0/files/docservice`.
         * @summary Get the document service address
         * @param {boolean} [version] Whether the running Document Server is asked for its editor version so that `version` can report it. Left off,  the portal answers from its own settings without contacting the Document Server and `version` comes back  empty.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDocServiceUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-doc-service-url/
         */
        async getDocServiceUrl(version?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocServiceUrlWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getDocServiceUrl(version, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.getDocServiceUrl']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the descriptor of the Documents module of the portal. Any signed-in user can call it. The call is  read-only. The title and the description come in the language of the caller. The response is the same for  every user of the portal. For the format tables, the editor URLs, and the upload limits, use  `GET api/2.0/files/settings`.
         * @summary Get the Documents module information
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFilesModule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-files-module/
         */
        async getFilesModule(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ModuleWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFilesModule(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.getFilesModule']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the Files settings of the caller and the portal in one object. The object has the caller\'s  preferences, the portal switches, the format tables, the editor URLs, and the upload limits. Any signed-in  user can call it. A visitor with an external link can also call it without signing in. Other callers get 401.  The call is read-only. Most setting calls of this section return only the value they changed. Read the other  values here.
         * @summary Get file settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFilesSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-files-settings/
         */
        async getFilesSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FilesSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFilesSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.getFilesSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Hides or shows the confirmation that the app asks before it cancels a running file operation. The setting is  for the calling account. If `set` is true, the app hides the confirmation. If it is false, the app shows it  again. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. It  returns the value that is now stored. The setting does not change how the API cancels operations. To read it,  use the `hideConfirmCancelOperation` field of `GET api/2.0/files/settings`.
         * @summary Hide confirmation dialog when canceling operations
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hideConfirmCancelOperation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-cancel-operation/
         */
        async hideConfirmCancelOperation(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.hideConfirmCancelOperation(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.hideConfirmCancelOperation']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Hides one of two conversion prompts for the calling account. If `save` is true, the call hides the prompt to  keep a copy in the original format. If `save` is false, it hides the prompt to open the converted file. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. No call of the  API shows a hidden prompt again. The call always returns `true`. To read both flags, use  `hideConfirmConvertSave` and `hideConfirmConvertOpen` of `GET api/2.0/files/settings`.
         * @summary Hide the confirmation dialog when converting
         * @param {HideConfirmConvertRequestDto} [hideConfirmConvertRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hideConfirmConvert operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-convert/
         */
        async hideConfirmConvert(hideConfirmConvertRequestDto?: HideConfirmConvertRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.hideConfirmConvert(hideConfirmConvertRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.hideConfirmConvert']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Hides or shows the warning that the app shows before it changes the lifetime of a room. The setting is for the  calling account. If `set` is true, the app hides the warning. If it is false, the app shows it again. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. It returns the  value that is now stored. The setting does not change room lifetimes or `PUT api/2.0/files/rooms/{id}`. To  read it, use the `hideConfirmRoomLifetime` field of `GET api/2.0/files/settings`.
         * @summary Hide confirmation dialog when changing room lifetime settings
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hideConfirmRoomLifetime operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-room-lifetime/
         */
        async hideConfirmRoomLifetime(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.hideConfirmRoomLifetime(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.hideConfirmRoomLifetime']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether new documents get the default name without asking the user. The setting is for the calling  account and only guides the app. It returns the value that is now stored. Any signed-in user can call it. The  call changes data, and you can repeat it with the same body. Calls that create files, such as `POST  api/2.0/files/{folderId}/file`, never pick a default name, but may change the extension. To read the value, use  the `keepNewFileName` field of `GET api/2.0/files/settings`.
         * @summary Keep the default file name
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for keepNewFileName operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/keep-new-file-name/
         */
        async keepNewFileName(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.keepNewFileName(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.keepNewFileName']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns external links of items in private rooms on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the  same body. This setting turns off only these links. While it is off, setting such a link returns 403 and a  stored one opens as an invalid link. The call deletes no link, so turning it on again serves the stored links as  before. To read the value, use the `privateRoomLinks` field of `GET api/2.0/files/settings`.
         * @summary Change the private room links setting
         * @param {DisplayRequestDto} [displayRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for privateRoomLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/private-room-links/
         */
        async privateRoomLinks(displayRequestDto?: DisplayRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.privateRoomLinks(displayRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.privateRoomLinks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the custom blank of one extension. New files of that extension then start from the built-in blank. It  returns all blanks after the reset. The extension comes in the request body. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data. It  deletes the stored copy of the blank, but not the file it was copied from. Files already created from the  blank do not change. You can repeat it. Without a custom blank, the call changes nothing. It also changes  nothing for an extension outside the built-in template set. If the body has no `fileExtension`, the call  returns 400.
         * @summary Reset the default template setting
         * @param {DefaultTemplateSettingsResetRequestDto} [defaultTemplateSettingsResetRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-default-template/
         */
        async resetDefaultTemplate(defaultTemplateSettingsResetRequestDto?: DefaultTemplateSettingsResetRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DefaultTemplateSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resetDefaultTemplate(defaultTemplateSettingsResetRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.resetDefaultTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes how the calling account opens documents in a mobile browser. Any signed-in user can call it. The call  changes data, and you can repeat it with the same body. An account that never set the value is asked each  time. The portal stores the value as sent and does not compare it with the portal mode. The app applies it only  while the portal mode of `GET api/2.0/settings/deeplink` is `ProvideChoice`. The call returns the stored mode.  To read it later, use the `deepLinkHandlingMode` field of `GET api/2.0/files/settings`. If `handlingMode` is  missing or not a defined value, the call returns 400 and saves nothing. If the settings store refuses the save,  the call returns 500. The settings then still report the old mode. A repeated call tries the save again.
         * @summary Set the deep link handling mode
         * @param {SetDeepLinkHandlingModeRequestDto} [setDeepLinkHandlingModeRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setDeepLinkHandlingMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-deep-link-handling-mode/
         */
        async setDeepLinkHandlingMode(setDeepLinkHandlingModeRequestDto?: SetDeepLinkHandlingModeRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DeepLinkHandlingModeWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setDeepLinkHandlingMode(setDeepLinkHandlingModeRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.setDeepLinkHandlingMode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Makes a copy of an existing file the blank for new files of one extension. It returns all blanks after the  change. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call changes data. Later edits of the original file do not change the blank. The call  deletes the previous custom blank of that extension. So a repeated call makes a new copy and deletes the  previous one. If the extension is not in the built-in template set, the call changes nothing. If the caller  cannot copy the file, the call returns 403. The call returns 400 if `selectedFile` is neither a number nor a  string. It also returns 400 for a number that is not a 32-bit integer. It also returns 400 if the file  extension is not exactly `fileExtension`, including case. If the file does not exist, the call returns 404.
         * @summary Change the default template setting
         * @param {DefaultTemplateSettingsRequestDto} [defaultTemplateSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-template/
         */
        async setDefaultTemplate(defaultTemplateSettingsRequestDto?: DefaultTemplateSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DefaultTemplateSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setDefaultTemplate(defaultTemplateSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.setDefaultTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether documents open in the current browser tab for the calling account. It returns the value that  is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The editor URLs that the API returns are the same either way. To read  the value, use the `openEditorInSameTab` field of `GET api/2.0/files/settings`.
         * @summary Open document in the same browser tab
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setOpenEditorInSameTab operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-open-editor-in-same-tab/
         */
        async setOpenEditorInSameTab(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setOpenEditorInSameTab(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.setOpenEditorInSameTab']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether the calling account sees rooms arranged by room groups. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. The room groups under `api/2.0/files/group` and the list of  `GET api/2.0/files/rooms` stay the same either way. To read the value, use the `organizeRoomsGrouping` field  of `GET api/2.0/files/settings`.
         * @summary Organize rooms grouping
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setOrganizeRoomsGrouping operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-organize-rooms-grouping/
         */
        async setOrganizeRoomsGrouping(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setOrganizeRoomsGrouping(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.setOrganizeRoomsGrouping']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns the quick action buttons next to file names on or off for the calling account. Any signed-in user can  call it. The call changes data, and you can repeat it with the same body. An account that never set the value  has the buttons on. The response repeats the sent value and does not read the stored one. To read the stored  value, use the `showQuickActions` field of `GET api/2.0/files/settings`.
         * @summary Display quick actions
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for showQuickActions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/show-quick-actions/
         */
        async showQuickActions(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.showQuickActions(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.showQuickActions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes nothing and always returns `false`. The value means that the portal does not keep forcesaved states as  separate file versions. The call is kept for compatibility and takes no body. Any signed-in user can call it.  You can repeat it. The `storeForcesave` field of `GET api/2.0/files/settings` returns the same value.
         * @summary Change the ability to store the forcesaved files
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for storeForcesave operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/store-forcesave/
         */
        async storeForcesave(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.storeForcesave(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.storeForcesave']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether a conversion on upload keeps the original file for the calling account. It returns the value  that is now stored. If `set` is true, the portal saves the converted file next to the original. If it is  false, the converted file replaces the upload as its new version. This happens only when the caller can edit  the file. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting also applies to `PUT api/2.0/files/file/{fileId}/checkconversion`. To read it, use the  `storeOriginalFiles` field of `GET api/2.0/files/settings`.
         * @summary Change the ability to upload original formats
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for storeOriginal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/store-original/
         */
        async storeOriginal(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.storeOriginal(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.storeOriginal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes nothing and always returns `false`. The call is kept for compatibility and ignores the body. Any  signed-in user can call it. You can repeat it. The call does not make an upload update a file with the same  name. The parameters of the upload call decide what happens on a name clash. To add a version to a file, use  the update calls under `api/2.0/files/file/{fileId}`.
         * @summary Update a file version if it exists
         * @param {SettingsRequestDto} [settingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateFileIfExist operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-if-exist/
         */
        async updateFileIfExist(settingsRequestDto?: SettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateFileIfExist(settingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.updateFileIfExist']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Uploads a file and makes it the blank for new files of one extension. It returns all blanks after the upload.  Send the file as multipart form data and the extension in the `fileExtension` query parameter. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call changes data and deletes the previous custom blank of that extension. So a repeated call stores a new  copy and deletes the previous one. If the extension is not in the built-in template set, the call changes  nothing. The call returns 400 if the file is missing, is larger than 100 MB, or has another extension. The  extension comparison is case-sensitive. If a PDF is not a fillable form, the call returns 403. To use a file  that is already in the portal, use `PUT api/2.0/files/settings/defaulttemplate`.
         * @summary Upload a file as the default template setting
         * @param {string} fileExtension The extension the uploaded blank is set for, written in lower case with the leading dot, and travelling in the  query string rather than in the form. It must match the extension of the uploaded file name. Only the  extensions the portal\'s built-in template set covers are accepted, and  `GET api/2.0/files/settings/defaulttemplate` returns exactly that list; an extension outside it leaves the  settings unchanged instead of failing.
         * @param {File} file The template document itself. Its file name must end with the extension named above, a PDF must be a fillable  form, and the body is capped at 100 MB - a larger one is refused while it is still streaming in.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-default-template/
         */
        async uploadDefaultTemplate(fileExtension: string, file: File, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DefaultTemplateSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.uploadDefaultTemplate(fileExtension, file, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FilesSettingsApi.uploadDefaultTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * FilesSettingsApi - factory interface
 * @export
 */
export const FilesSettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = FilesSettingsApiFp(configuration)
    return {
        /**
         * Turns the connection of third-party storages on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with  the same body. While the setting is off, `POST api/2.0/files/thirdparty` returns 403. Reading a folder of a  connected storage also returns 403, but the connections stay. After the setting is turned on again, they work  again. To list the storages the portal offers, use `GET api/2.0/files/thirdparty/capabilities`.
         * @summary Change the third-party settings access
         * @param {FilesSettingsApiChangeAccessToThirdpartyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeAccessToThirdparty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-access-to-thirdparty/
         * @throws {RequiredError}
         */
        changeAccessToThirdparty(requestParameters: FilesSettingsApiChangeAccessToThirdpartyRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.changeAccessToThirdparty(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the trash auto-clearing setting of the calling account. It returns the setting that is now stored. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. The call writes  `set` and `gap` together. If you omit `gap`, the call stores 0, which is not a valid interval. So send `gap`  even when `set` is false. While clearing is on, the portal deletes an item after it stays in the trash longer  than `gap`. This deletion cannot be undone. Turning clearing off keeps the items in the trash.
         * @summary Update the trash bin auto-clearing setting
         * @param {FilesSettingsApiChangeAutomaticallyCleanUpRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeAutomaticallyCleanUp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-automatically-clean-up/
         * @throws {RequiredError}
         */
        changeAutomaticallyCleanUp(requestParameters: FilesSettingsApiChangeAutomaticallyCleanUpRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<AutoCleanUpDataWrapper> {
            return localVarFp.changeAutomaticallyCleanUp(requestParameters.autoCleanupRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the access rights that the sharing dialog offers the calling account by default. The body is an array  of access rights, not an object. Any signed-in user can call it. The call changes data, and you can repeat it  with the same body. The portal keeps `FillForms`, `CustomFilter`, and `Review` from the array. Then it adds  `ReadWrite` or `Comment`, the first one the array has. If the array has neither, it adds `Read`. So the  response can be shorter than the request and have another order. An empty array clears the setting, and the  call then returns `Read` alone. If a value is not an access right, the call returns 400. Existing shares do  not change.
         * @summary Change the default access rights
         * @param {FilesSettingsApiChangeDefaultAccessRightsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeDefaultAccessRights operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-default-access-rights/
         * @throws {RequiredError}
         */
        changeDefaultAccessRights(requestParameters: FilesSettingsApiChangeDefaultAccessRightsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileShareResponseArrayWrapper> {
            return localVarFp.changeDefaultAccessRights(requestParameters.defaultAccessRightsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether the calling account is asked to confirm a deletion of files and folders. It returns the value  that is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The delete operations under `api/2.0/files/fileops` ignore it. To read  the value, use the `confirmDelete` field of `GET api/2.0/files/settings`.
         * @summary Ask for delete confirmation
         * @param {FilesSettingsApiChangeDeleteConfirmRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeDeleteConfirm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-delete-confirm/
         * @throws {RequiredError}
         */
        changeDeleteConfirm(requestParameters: FilesSettingsApiChangeDeleteConfirmRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.changeDeleteConfirm(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the archive format of multi-item downloads for the calling account. If `set` is true, the portal packs  them as `.tar.gz`. If it is false, the portal uses `.zip`. Any signed-in user can call it. The call changes  data, and you can repeat it with the same body. The format applies to the archives that  `PUT api/2.0/files/fileops/bulkdownload` builds after this call. The response is an object without fields. To  read the format, use the `downloadTarGz` field of `GET api/2.0/files/settings`.
         * @summary Change the download archive format
         * @param {FilesSettingsApiChangeDownloadZipRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeDownloadZip operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-download-zip/
         * @throws {RequiredError}
         */
        changeDownloadZip(requestParameters: FilesSettingsApiChangeDownloadZipRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ICompressWrapper> {
            return localVarFp.changeDownloadZip(requestParameters.displayRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the whole external sharing policy of the portal. It returns the policy that is now in force. Requires  a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call writes every field, so an omitted field becomes false. Send the whole policy, not only the changed field.  If `externalShare` is false, the portal sets `defaultShareLinkInternal` to true. It also turns off sharing on  social networks. The `blockExistingLinksOnRestrict` field decides if existing links keep working while  external sharing is off.
         * @summary Configure external sharing
         * @param {FilesSettingsApiChangeExternalSharingSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeExternalSharingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-external-sharing-settings/
         * @throws {RequiredError}
         */
        changeExternalSharingSettings(requestParameters: FilesSettingsApiChangeExternalSharingSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ExternalSharingSettingsWrapper> {
            return localVarFp.changeExternalSharingSettings(requestParameters.externalSharingSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the ONLYOFFICE Docs connection settings of the portal and checks them on the running Document Server.  An empty address deletes the portal\'s own value, and the deployment default applies again. The portal adds  `http://` to an address without a scheme. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call changes data. You can repeat it with the same  body. The check calls the editor api script, the healthcheck, the converter, the command service, and the  document builder. If one fails, the portal restores all previous settings. The call then returns 502. On success,  it returns what `GET api/2.0/files/docservice` returns without `version`. The call returns 400 if an address  cannot be parsed or is an absolute address with a query string. It also returns 400 for a secret without a  header. It also returns 400 for an `http` public address on a portal served over `https`.
         * @summary Set the document service address
         * @param {FilesSettingsApiCheckDocServiceUrlRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkDocServiceUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-doc-service-url/
         * @throws {RequiredError}
         */
        checkDocServiceUrl(requestParameters: FilesSettingsApiCheckDocServiceUrlRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocServiceUrlWrapper> {
            return localVarFp.checkDocServiceUrl(requestParameters.checkDocServiceUrlRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether the calling account sees file names with their extension. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. File titles in the API always include the extension. So send the full title when  you rename or search. To read the value, use the `displayFileExtension` field of `GET api/2.0/files/settings`.
         * @summary Display a file extension
         * @param {FilesSettingsApiDisplayFileExtensionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for displayFileExtension operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/display-file-extension/
         * @throws {RequiredError}
         */
        displayFileExtension(requestParameters: FilesSettingsApiDisplayFileExtensionRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.displayFileExtension(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Shows or hides the Recent section for the calling account. It returns `true` if the section is shown. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. A hidden section  no longer appears in `GET api/2.0/files/@root` and in the document editor. The portal still records recent  files, and `GET api/2.0/files/recent` still returns them. To read the value, use the `recentSection` field of  `GET api/2.0/files/settings`.
         * @summary Show the Recent section
         * @param {FilesSettingsApiDisplayRecentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for displayRecent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/display-recent/
         * @throws {RequiredError}
         */
        displayRecent(requestParameters: FilesSettingsApiDisplayRecentRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.displayRecent(requestParameters.displayRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns external links on or off for the whole portal. It returns the value that is now stored. Requires a  DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body.  Turning external links off also turns off sharing on social networks. The call does not delete existing links.  The `blockExistingLinksOnRestrict` field decides if they keep working. To set it and the rest of the sharing  policy, use `PUT api/2.0/files/settings/externalsharingsettings`.
         * @summary Change the external sharing ability
         * @param {FilesSettingsApiExternalShareRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for externalShare operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/external-share/
         * @throws {RequiredError}
         */
        externalShare(requestParameters: FilesSettingsApiExternalShareRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.externalShare(requestParameters.displayRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns sharing on social networks on or off for the whole portal. It returns the value that is now in force. It  needs external links turned on with `PUT api/2.0/files/settings/external`. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. While external links are  off, the call stores false and returns false. If external links are turned off later, this setting is turned  off too. The setting does not create or delete links.
         * @summary Change the external sharing ability on social networks
         * @param {FilesSettingsApiExternalShareSocialMediaRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for externalShareSocialMedia operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/external-share-social-media/
         * @throws {RequiredError}
         */
        externalShareSocialMedia(requestParameters: FilesSettingsApiExternalShareSocialMediaRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.externalShareSocialMedia(requestParameters.displayRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes nothing and always returns `true`. Forcesaving is on in every portal, and the API cannot turn it off.  With forcesaving, the editor saves a document to storage while it is still open. The call is kept for  compatibility and takes no body. Any signed-in user can call it. You can repeat it. The `forcesave` field of  `GET api/2.0/files/settings` returns the same value.
         * @summary Change the forcesaving ability
         * @param {*} [options] Override http request option.
         * REST API Reference for forcesave operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/forcesave/
         * @throws {RequiredError}
         */
        forcesave(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.forcesave(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the trash auto-clearing setting of the calling account. Any signed-in user can call it. If the account  has no setting yet, the call stores the default and returns it. The default turns clearing on with an interval  of thirty days. After this, the call is read-only. Each entry in the trash shows in its `autoDelete` field  when the portal deletes it. To change the setting, use `PUT api/2.0/files/settings/autocleanup`.
         * @summary Get the trash bin auto-clearing setting
         * @param {*} [options] Override http request option.
         * REST API Reference for getAutomaticallyCleanUp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-automatically-clean-up/
         * @throws {RequiredError}
         */
        getAutomaticallyCleanUp(options?: RawAxiosRequestConfig): AxiosPromise<AutoCleanUpDataWrapper> {
            return localVarFp.getAutomaticallyCleanUp(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the blank documents that the portal uses for new files, one entry per extension. The list has every  extension of the built-in template set. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. If `selectedFile` is null, the portal uses  its built-in blank. The other file fields are filled only for a custom blank. The list starts with `.docx`,  `.xlsx`, `.pptx`, and `.pdf`, and the rest follow by extension. To set a portal file as a blank, use  `PUT api/2.0/files/settings/defaulttemplate`. To upload one, use  `POST api/2.0/files/settings/defaulttemplate`.
         * @summary Get the default template setting
         * @param {*} [options] Override http request option.
         * REST API Reference for getDefaultTemplates operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-default-templates/
         * @throws {RequiredError}
         */
        getDefaultTemplates(options?: RawAxiosRequestConfig): AxiosPromise<DefaultTemplateSettingsWrapper> {
            return localVarFp.getDefaultTemplates(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the ONLYOFFICE Docs connection settings of the portal and the editor script URLs. Anyone can call it  without signing in, and every caller gets the same values. The call is read-only. With `version` true, the  portal asks the Document Server for its editor version. Otherwise, `version` is empty and the call does not  contact the Document Server. If the Document Server does not answer, `version` holds a fallback value instead  of an error. So a version does not prove that the Document Server works. To change the settings, use  `PUT api/2.0/files/docservice`.
         * @summary Get the document service address
         * @param {FilesSettingsApiGetDocServiceUrlRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getDocServiceUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-doc-service-url/
         * @throws {RequiredError}
         */
        getDocServiceUrl(requestParameters: FilesSettingsApiGetDocServiceUrlRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocServiceUrlWrapper> {
            return localVarFp.getDocServiceUrl(requestParameters.version, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the descriptor of the Documents module of the portal. Any signed-in user can call it. The call is  read-only. The title and the description come in the language of the caller. The response is the same for  every user of the portal. For the format tables, the editor URLs, and the upload limits, use  `GET api/2.0/files/settings`.
         * @summary Get the Documents module information
         * @param {*} [options] Override http request option.
         * REST API Reference for getFilesModule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-files-module/
         * @throws {RequiredError}
         */
        getFilesModule(options?: RawAxiosRequestConfig): AxiosPromise<ModuleWrapper> {
            return localVarFp.getFilesModule(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the Files settings of the caller and the portal in one object. The object has the caller\'s  preferences, the portal switches, the format tables, the editor URLs, and the upload limits. Any signed-in  user can call it. A visitor with an external link can also call it without signing in. Other callers get 401.  The call is read-only. Most setting calls of this section return only the value they changed. Read the other  values here.
         * @summary Get file settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getFilesSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-files-settings/
         * @throws {RequiredError}
         */
        getFilesSettings(options?: RawAxiosRequestConfig): AxiosPromise<FilesSettingsWrapper> {
            return localVarFp.getFilesSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Hides or shows the confirmation that the app asks before it cancels a running file operation. The setting is  for the calling account. If `set` is true, the app hides the confirmation. If it is false, the app shows it  again. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. It  returns the value that is now stored. The setting does not change how the API cancels operations. To read it,  use the `hideConfirmCancelOperation` field of `GET api/2.0/files/settings`.
         * @summary Hide confirmation dialog when canceling operations
         * @param {FilesSettingsApiHideConfirmCancelOperationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for hideConfirmCancelOperation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-cancel-operation/
         * @throws {RequiredError}
         */
        hideConfirmCancelOperation(requestParameters: FilesSettingsApiHideConfirmCancelOperationRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.hideConfirmCancelOperation(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Hides one of two conversion prompts for the calling account. If `save` is true, the call hides the prompt to  keep a copy in the original format. If `save` is false, it hides the prompt to open the converted file. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. No call of the  API shows a hidden prompt again. The call always returns `true`. To read both flags, use  `hideConfirmConvertSave` and `hideConfirmConvertOpen` of `GET api/2.0/files/settings`.
         * @summary Hide the confirmation dialog when converting
         * @param {FilesSettingsApiHideConfirmConvertRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for hideConfirmConvert operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-convert/
         * @throws {RequiredError}
         */
        hideConfirmConvert(requestParameters: FilesSettingsApiHideConfirmConvertRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.hideConfirmConvert(requestParameters.hideConfirmConvertRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Hides or shows the warning that the app shows before it changes the lifetime of a room. The setting is for the  calling account. If `set` is true, the app hides the warning. If it is false, the app shows it again. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. It returns the  value that is now stored. The setting does not change room lifetimes or `PUT api/2.0/files/rooms/{id}`. To  read it, use the `hideConfirmRoomLifetime` field of `GET api/2.0/files/settings`.
         * @summary Hide confirmation dialog when changing room lifetime settings
         * @param {FilesSettingsApiHideConfirmRoomLifetimeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for hideConfirmRoomLifetime operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/hide-confirm-room-lifetime/
         * @throws {RequiredError}
         */
        hideConfirmRoomLifetime(requestParameters: FilesSettingsApiHideConfirmRoomLifetimeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.hideConfirmRoomLifetime(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether new documents get the default name without asking the user. The setting is for the calling  account and only guides the app. It returns the value that is now stored. Any signed-in user can call it. The  call changes data, and you can repeat it with the same body. Calls that create files, such as `POST  api/2.0/files/{folderId}/file`, never pick a default name, but may change the extension. To read the value, use  the `keepNewFileName` field of `GET api/2.0/files/settings`.
         * @summary Keep the default file name
         * @param {FilesSettingsApiKeepNewFileNameRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for keepNewFileName operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/keep-new-file-name/
         * @throws {RequiredError}
         */
        keepNewFileName(requestParameters: FilesSettingsApiKeepNewFileNameRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.keepNewFileName(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns external links of items in private rooms on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the  same body. This setting turns off only these links. While it is off, setting such a link returns 403 and a  stored one opens as an invalid link. The call deletes no link, so turning it on again serves the stored links as  before. To read the value, use the `privateRoomLinks` field of `GET api/2.0/files/settings`.
         * @summary Change the private room links setting
         * @param {FilesSettingsApiPrivateRoomLinksRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for privateRoomLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/private-room-links/
         * @throws {RequiredError}
         */
        privateRoomLinks(requestParameters: FilesSettingsApiPrivateRoomLinksRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.privateRoomLinks(requestParameters.displayRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the custom blank of one extension. New files of that extension then start from the built-in blank. It  returns all blanks after the reset. The extension comes in the request body. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data. It  deletes the stored copy of the blank, but not the file it was copied from. Files already created from the  blank do not change. You can repeat it. Without a custom blank, the call changes nothing. It also changes  nothing for an extension outside the built-in template set. If the body has no `fileExtension`, the call  returns 400.
         * @summary Reset the default template setting
         * @param {FilesSettingsApiResetDefaultTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for resetDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-default-template/
         * @throws {RequiredError}
         */
        resetDefaultTemplate(requestParameters: FilesSettingsApiResetDefaultTemplateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DefaultTemplateSettingsWrapper> {
            return localVarFp.resetDefaultTemplate(requestParameters.defaultTemplateSettingsResetRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes how the calling account opens documents in a mobile browser. Any signed-in user can call it. The call  changes data, and you can repeat it with the same body. An account that never set the value is asked each  time. The portal stores the value as sent and does not compare it with the portal mode. The app applies it only  while the portal mode of `GET api/2.0/settings/deeplink` is `ProvideChoice`. The call returns the stored mode.  To read it later, use the `deepLinkHandlingMode` field of `GET api/2.0/files/settings`. If `handlingMode` is  missing or not a defined value, the call returns 400 and saves nothing. If the settings store refuses the save,  the call returns 500. The settings then still report the old mode. A repeated call tries the save again.
         * @summary Set the deep link handling mode
         * @param {FilesSettingsApiSetDeepLinkHandlingModeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setDeepLinkHandlingMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-deep-link-handling-mode/
         * @throws {RequiredError}
         */
        setDeepLinkHandlingMode(requestParameters: FilesSettingsApiSetDeepLinkHandlingModeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DeepLinkHandlingModeWrapper> {
            return localVarFp.setDeepLinkHandlingMode(requestParameters.setDeepLinkHandlingModeRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Makes a copy of an existing file the blank for new files of one extension. It returns all blanks after the  change. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call changes data. Later edits of the original file do not change the blank. The call  deletes the previous custom blank of that extension. So a repeated call makes a new copy and deletes the  previous one. If the extension is not in the built-in template set, the call changes nothing. If the caller  cannot copy the file, the call returns 403. The call returns 400 if `selectedFile` is neither a number nor a  string. It also returns 400 for a number that is not a 32-bit integer. It also returns 400 if the file  extension is not exactly `fileExtension`, including case. If the file does not exist, the call returns 404.
         * @summary Change the default template setting
         * @param {FilesSettingsApiSetDefaultTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-template/
         * @throws {RequiredError}
         */
        setDefaultTemplate(requestParameters: FilesSettingsApiSetDefaultTemplateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DefaultTemplateSettingsWrapper> {
            return localVarFp.setDefaultTemplate(requestParameters.defaultTemplateSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether documents open in the current browser tab for the calling account. It returns the value that  is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The editor URLs that the API returns are the same either way. To read  the value, use the `openEditorInSameTab` field of `GET api/2.0/files/settings`.
         * @summary Open document in the same browser tab
         * @param {FilesSettingsApiSetOpenEditorInSameTabRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setOpenEditorInSameTab operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-open-editor-in-same-tab/
         * @throws {RequiredError}
         */
        setOpenEditorInSameTab(requestParameters: FilesSettingsApiSetOpenEditorInSameTabRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.setOpenEditorInSameTab(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether the calling account sees rooms arranged by room groups. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. The room groups under `api/2.0/files/group` and the list of  `GET api/2.0/files/rooms` stay the same either way. To read the value, use the `organizeRoomsGrouping` field  of `GET api/2.0/files/settings`.
         * @summary Organize rooms grouping
         * @param {FilesSettingsApiSetOrganizeRoomsGroupingRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setOrganizeRoomsGrouping operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-organize-rooms-grouping/
         * @throws {RequiredError}
         */
        setOrganizeRoomsGrouping(requestParameters: FilesSettingsApiSetOrganizeRoomsGroupingRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.setOrganizeRoomsGrouping(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns the quick action buttons next to file names on or off for the calling account. Any signed-in user can  call it. The call changes data, and you can repeat it with the same body. An account that never set the value  has the buttons on. The response repeats the sent value and does not read the stored one. To read the stored  value, use the `showQuickActions` field of `GET api/2.0/files/settings`.
         * @summary Display quick actions
         * @param {FilesSettingsApiShowQuickActionsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for showQuickActions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/show-quick-actions/
         * @throws {RequiredError}
         */
        showQuickActions(requestParameters: FilesSettingsApiShowQuickActionsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.showQuickActions(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes nothing and always returns `false`. The value means that the portal does not keep forcesaved states as  separate file versions. The call is kept for compatibility and takes no body. Any signed-in user can call it.  You can repeat it. The `storeForcesave` field of `GET api/2.0/files/settings` returns the same value.
         * @summary Change the ability to store the forcesaved files
         * @param {*} [options] Override http request option.
         * REST API Reference for storeForcesave operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/store-forcesave/
         * @throws {RequiredError}
         */
        storeForcesave(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.storeForcesave(options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether a conversion on upload keeps the original file for the calling account. It returns the value  that is now stored. If `set` is true, the portal saves the converted file next to the original. If it is  false, the converted file replaces the upload as its new version. This happens only when the caller can edit  the file. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting also applies to `PUT api/2.0/files/file/{fileId}/checkconversion`. To read it, use the  `storeOriginalFiles` field of `GET api/2.0/files/settings`.
         * @summary Change the ability to upload original formats
         * @param {FilesSettingsApiStoreOriginalRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for storeOriginal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/store-original/
         * @throws {RequiredError}
         */
        storeOriginal(requestParameters: FilesSettingsApiStoreOriginalRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.storeOriginal(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes nothing and always returns `false`. The call is kept for compatibility and ignores the body. Any  signed-in user can call it. You can repeat it. The call does not make an upload update a file with the same  name. The parameters of the upload call decide what happens on a name clash. To add a version to a file, use  the update calls under `api/2.0/files/file/{fileId}`.
         * @summary Update a file version if it exists
         * @param {FilesSettingsApiUpdateFileIfExistRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateFileIfExist operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-file-if-exist/
         * @throws {RequiredError}
         */
        updateFileIfExist(requestParameters: FilesSettingsApiUpdateFileIfExistRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.updateFileIfExist(requestParameters.settingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Uploads a file and makes it the blank for new files of one extension. It returns all blanks after the upload.  Send the file as multipart form data and the extension in the `fileExtension` query parameter. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call changes data and deletes the previous custom blank of that extension. So a repeated call stores a new  copy and deletes the previous one. If the extension is not in the built-in template set, the call changes  nothing. The call returns 400 if the file is missing, is larger than 100 MB, or has another extension. The  extension comparison is case-sensitive. If a PDF is not a fillable form, the call returns 403. To use a file  that is already in the portal, use `PUT api/2.0/files/settings/defaulttemplate`.
         * @summary Upload a file as the default template setting
         * @param {FilesSettingsApiUploadDefaultTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for uploadDefaultTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-default-template/
         * @throws {RequiredError}
         */
        uploadDefaultTemplate(requestParameters: FilesSettingsApiUploadDefaultTemplateRequest, options?: RawAxiosRequestConfig): AxiosPromise<DefaultTemplateSettingsWrapper> {
            return localVarFp.uploadDefaultTemplate(requestParameters.fileExtension, requestParameters.file, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for changeAccessToThirdparty operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiChangeAccessToThirdpartyRequest
 */
export interface FilesSettingsApiChangeAccessToThirdpartyRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiChangeAccessToThirdparty
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for changeAutomaticallyCleanUp operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiChangeAutomaticallyCleanUpRequest
 */
export interface FilesSettingsApiChangeAutomaticallyCleanUpRequest {
    /**
     * 
     * @type {AutoCleanupRequestDto}
     * @memberof FilesSettingsApiChangeAutomaticallyCleanUp
     */
    readonly autoCleanupRequestDto?: AutoCleanupRequestDto
}

/**
 * Request parameters for changeDefaultAccessRights operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiChangeDefaultAccessRightsRequest
 */
export interface FilesSettingsApiChangeDefaultAccessRightsRequest {
    /**
     * The access rights the sharing dialog should offer by default. The array is the whole request body rather than  a field of an object, and the portal stores a normalised subset of it instead of the array as sent, so read  the answer to learn what was kept. An empty array clears the setting, after which the portal reports read  access alone. A value outside the published list is rejected as an invalid request.
     * @type {Array<number>}
     * @memberof FilesSettingsApiChangeDefaultAccessRights
     */
    readonly defaultAccessRightsRequestDto?: Array<number>
}

/**
 * Request parameters for changeDeleteConfirm operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiChangeDeleteConfirmRequest
 */
export interface FilesSettingsApiChangeDeleteConfirmRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiChangeDeleteConfirm
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for changeDownloadZip operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiChangeDownloadZipRequest
 */
export interface FilesSettingsApiChangeDownloadZipRequest {
    /**
     * 
     * @type {DisplayRequestDto}
     * @memberof FilesSettingsApiChangeDownloadZip
     */
    readonly displayRequestDto?: DisplayRequestDto
}

/**
 * Request parameters for changeExternalSharingSettings operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiChangeExternalSharingSettingsRequest
 */
export interface FilesSettingsApiChangeExternalSharingSettingsRequest {
    /**
     * 
     * @type {ExternalSharingSettingsRequestDto}
     * @memberof FilesSettingsApiChangeExternalSharingSettings
     */
    readonly externalSharingSettingsRequestDto?: ExternalSharingSettingsRequestDto
}

/**
 * Request parameters for checkDocServiceUrl operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiCheckDocServiceUrlRequest
 */
export interface FilesSettingsApiCheckDocServiceUrlRequest {
    /**
     * 
     * @type {CheckDocServiceUrlRequestDto}
     * @memberof FilesSettingsApiCheckDocServiceUrl
     */
    readonly checkDocServiceUrlRequestDto?: CheckDocServiceUrlRequestDto
}

/**
 * Request parameters for displayFileExtension operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiDisplayFileExtensionRequest
 */
export interface FilesSettingsApiDisplayFileExtensionRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiDisplayFileExtension
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for displayRecent operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiDisplayRecentRequest
 */
export interface FilesSettingsApiDisplayRecentRequest {
    /**
     * 
     * @type {DisplayRequestDto}
     * @memberof FilesSettingsApiDisplayRecent
     */
    readonly displayRequestDto?: DisplayRequestDto
}

/**
 * Request parameters for externalShare operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiExternalShareRequest
 */
export interface FilesSettingsApiExternalShareRequest {
    /**
     * 
     * @type {DisplayRequestDto}
     * @memberof FilesSettingsApiExternalShare
     */
    readonly displayRequestDto?: DisplayRequestDto
}

/**
 * Request parameters for externalShareSocialMedia operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiExternalShareSocialMediaRequest
 */
export interface FilesSettingsApiExternalShareSocialMediaRequest {
    /**
     * 
     * @type {DisplayRequestDto}
     * @memberof FilesSettingsApiExternalShareSocialMedia
     */
    readonly displayRequestDto?: DisplayRequestDto
}

/**
 * Request parameters for getDocServiceUrl operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiGetDocServiceUrlRequest
 */
export interface FilesSettingsApiGetDocServiceUrlRequest {
    /**
     * Whether the running Document Server is asked for its editor version so that `version` can report it. Left off,  the portal answers from its own settings without contacting the Document Server and `version` comes back  empty.
     * @type {boolean}
     * @memberof FilesSettingsApiGetDocServiceUrl
     */
    readonly version?: boolean
}

/**
 * Request parameters for hideConfirmCancelOperation operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiHideConfirmCancelOperationRequest
 */
export interface FilesSettingsApiHideConfirmCancelOperationRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiHideConfirmCancelOperation
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for hideConfirmConvert operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiHideConfirmConvertRequest
 */
export interface FilesSettingsApiHideConfirmConvertRequest {
    /**
     * 
     * @type {HideConfirmConvertRequestDto}
     * @memberof FilesSettingsApiHideConfirmConvert
     */
    readonly hideConfirmConvertRequestDto?: HideConfirmConvertRequestDto
}

/**
 * Request parameters for hideConfirmRoomLifetime operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiHideConfirmRoomLifetimeRequest
 */
export interface FilesSettingsApiHideConfirmRoomLifetimeRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiHideConfirmRoomLifetime
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for keepNewFileName operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiKeepNewFileNameRequest
 */
export interface FilesSettingsApiKeepNewFileNameRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiKeepNewFileName
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for privateRoomLinks operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiPrivateRoomLinksRequest
 */
export interface FilesSettingsApiPrivateRoomLinksRequest {
    /**
     * 
     * @type {DisplayRequestDto}
     * @memberof FilesSettingsApiPrivateRoomLinks
     */
    readonly displayRequestDto?: DisplayRequestDto
}

/**
 * Request parameters for resetDefaultTemplate operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiResetDefaultTemplateRequest
 */
export interface FilesSettingsApiResetDefaultTemplateRequest {
    /**
     * 
     * @type {DefaultTemplateSettingsResetRequestDto}
     * @memberof FilesSettingsApiResetDefaultTemplate
     */
    readonly defaultTemplateSettingsResetRequestDto?: DefaultTemplateSettingsResetRequestDto
}

/**
 * Request parameters for setDeepLinkHandlingMode operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiSetDeepLinkHandlingModeRequest
 */
export interface FilesSettingsApiSetDeepLinkHandlingModeRequest {
    /**
     * 
     * @type {SetDeepLinkHandlingModeRequestDto}
     * @memberof FilesSettingsApiSetDeepLinkHandlingMode
     */
    readonly setDeepLinkHandlingModeRequestDto?: SetDeepLinkHandlingModeRequestDto
}

/**
 * Request parameters for setDefaultTemplate operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiSetDefaultTemplateRequest
 */
export interface FilesSettingsApiSetDefaultTemplateRequest {
    /**
     * 
     * @type {DefaultTemplateSettingsRequestDto}
     * @memberof FilesSettingsApiSetDefaultTemplate
     */
    readonly defaultTemplateSettingsRequestDto?: DefaultTemplateSettingsRequestDto
}

/**
 * Request parameters for setOpenEditorInSameTab operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiSetOpenEditorInSameTabRequest
 */
export interface FilesSettingsApiSetOpenEditorInSameTabRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiSetOpenEditorInSameTab
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for setOrganizeRoomsGrouping operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiSetOrganizeRoomsGroupingRequest
 */
export interface FilesSettingsApiSetOrganizeRoomsGroupingRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiSetOrganizeRoomsGrouping
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for showQuickActions operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiShowQuickActionsRequest
 */
export interface FilesSettingsApiShowQuickActionsRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiShowQuickActions
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for storeOriginal operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiStoreOriginalRequest
 */
export interface FilesSettingsApiStoreOriginalRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiStoreOriginal
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for updateFileIfExist operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiUpdateFileIfExistRequest
 */
export interface FilesSettingsApiUpdateFileIfExistRequest {
    /**
     * 
     * @type {SettingsRequestDto}
     * @memberof FilesSettingsApiUpdateFileIfExist
     */
    readonly settingsRequestDto?: SettingsRequestDto
}

/**
 * Request parameters for uploadDefaultTemplate operation in FilesSettingsApi.
 * @export
 * @interface FilesSettingsApiUploadDefaultTemplateRequest
 */
export interface FilesSettingsApiUploadDefaultTemplateRequest {
    /**
     * The extension the uploaded blank is set for, written in lower case with the leading dot, and travelling in the  query string rather than in the form. It must match the extension of the uploaded file name. Only the  extensions the portal\'s built-in template set covers are accepted, and  `GET api/2.0/files/settings/defaulttemplate` returns exactly that list; an extension outside it leaves the  settings unchanged instead of failing.
     * @type {string}
     * @memberof FilesSettingsApiUploadDefaultTemplate
     */
    readonly fileExtension: string

    /**
     * The template document itself. Its file name must end with the extension named above, a PDF must be a fillable  form, and the body is capped at 100 MB - a larger one is refused while it is still streaming in.
     * @type {File}
     * @memberof FilesSettingsApiUploadDefaultTemplate
     */
    readonly file: File
}

/**
 * FilesSettingsApi - object-oriented interface
 * @export
 * @class FilesSettingsApi
 * @extends {BaseAPI}
 */
export class FilesSettingsApi extends BaseAPI {
    /**
     * Turns the connection of third-party storages on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with  the same body. While the setting is off, `POST api/2.0/files/thirdparty` returns 403. Reading a folder of a  connected storage also returns 403, but the connections stay. After the setting is turned on again, they work  again. To list the storages the portal offers, use `GET api/2.0/files/thirdparty/capabilities`.
     * @summary Change the third-party settings access
     * @param {FilesSettingsApiChangeAccessToThirdpartyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public changeAccessToThirdparty(requestParameters: FilesSettingsApiChangeAccessToThirdpartyRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).changeAccessToThirdparty(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the trash auto-clearing setting of the calling account. It returns the setting that is now stored. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. The call writes  `set` and `gap` together. If you omit `gap`, the call stores 0, which is not a valid interval. So send `gap`  even when `set` is false. While clearing is on, the portal deletes an item after it stays in the trash longer  than `gap`. This deletion cannot be undone. Turning clearing off keeps the items in the trash.
     * @summary Update the trash bin auto-clearing setting
     * @param {FilesSettingsApiChangeAutomaticallyCleanUpRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public changeAutomaticallyCleanUp(requestParameters: FilesSettingsApiChangeAutomaticallyCleanUpRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).changeAutomaticallyCleanUp(requestParameters.autoCleanupRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the access rights that the sharing dialog offers the calling account by default. The body is an array  of access rights, not an object. Any signed-in user can call it. The call changes data, and you can repeat it  with the same body. The portal keeps `FillForms`, `CustomFilter`, and `Review` from the array. Then it adds  `ReadWrite` or `Comment`, the first one the array has. If the array has neither, it adds `Read`. So the  response can be shorter than the request and have another order. An empty array clears the setting, and the  call then returns `Read` alone. If a value is not an access right, the call returns 400. Existing shares do  not change.
     * @summary Change the default access rights
     * @param {FilesSettingsApiChangeDefaultAccessRightsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public changeDefaultAccessRights(requestParameters: FilesSettingsApiChangeDefaultAccessRightsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).changeDefaultAccessRights(requestParameters.defaultAccessRightsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether the calling account is asked to confirm a deletion of files and folders. It returns the value  that is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The delete operations under `api/2.0/files/fileops` ignore it. To read  the value, use the `confirmDelete` field of `GET api/2.0/files/settings`.
     * @summary Ask for delete confirmation
     * @param {FilesSettingsApiChangeDeleteConfirmRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public changeDeleteConfirm(requestParameters: FilesSettingsApiChangeDeleteConfirmRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).changeDeleteConfirm(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the archive format of multi-item downloads for the calling account. If `set` is true, the portal packs  them as `.tar.gz`. If it is false, the portal uses `.zip`. Any signed-in user can call it. The call changes  data, and you can repeat it with the same body. The format applies to the archives that  `PUT api/2.0/files/fileops/bulkdownload` builds after this call. The response is an object without fields. To  read the format, use the `downloadTarGz` field of `GET api/2.0/files/settings`.
     * @summary Change the download archive format
     * @param {FilesSettingsApiChangeDownloadZipRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public changeDownloadZip(requestParameters: FilesSettingsApiChangeDownloadZipRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).changeDownloadZip(requestParameters.displayRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the whole external sharing policy of the portal. It returns the policy that is now in force. Requires  a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body. The  call writes every field, so an omitted field becomes false. Send the whole policy, not only the changed field.  If `externalShare` is false, the portal sets `defaultShareLinkInternal` to true. It also turns off sharing on  social networks. The `blockExistingLinksOnRestrict` field decides if existing links keep working while  external sharing is off.
     * @summary Configure external sharing
     * @param {FilesSettingsApiChangeExternalSharingSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public changeExternalSharingSettings(requestParameters: FilesSettingsApiChangeExternalSharingSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).changeExternalSharingSettings(requestParameters.externalSharingSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the ONLYOFFICE Docs connection settings of the portal and checks them on the running Document Server.  An empty address deletes the portal\'s own value, and the deployment default applies again. The portal adds  `http://` to an address without a scheme. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call changes data. You can repeat it with the same  body. The check calls the editor api script, the healthcheck, the converter, the command service, and the  document builder. If one fails, the portal restores all previous settings. The call then returns 502. On success,  it returns what `GET api/2.0/files/docservice` returns without `version`. The call returns 400 if an address  cannot be parsed or is an absolute address with a query string. It also returns 400 for a secret without a  header. It also returns 400 for an `http` public address on a portal served over `https`.
     * @summary Set the document service address
     * @param {FilesSettingsApiCheckDocServiceUrlRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public checkDocServiceUrl(requestParameters: FilesSettingsApiCheckDocServiceUrlRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).checkDocServiceUrl(requestParameters.checkDocServiceUrlRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether the calling account sees file names with their extension. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. File titles in the API always include the extension. So send the full title when  you rename or search. To read the value, use the `displayFileExtension` field of `GET api/2.0/files/settings`.
     * @summary Display a file extension
     * @param {FilesSettingsApiDisplayFileExtensionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public displayFileExtension(requestParameters: FilesSettingsApiDisplayFileExtensionRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).displayFileExtension(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Shows or hides the Recent section for the calling account. It returns `true` if the section is shown. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. A hidden section  no longer appears in `GET api/2.0/files/@root` and in the document editor. The portal still records recent  files, and `GET api/2.0/files/recent` still returns them. To read the value, use the `recentSection` field of  `GET api/2.0/files/settings`.
     * @summary Show the Recent section
     * @param {FilesSettingsApiDisplayRecentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public displayRecent(requestParameters: FilesSettingsApiDisplayRecentRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).displayRecent(requestParameters.displayRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns external links on or off for the whole portal. It returns the value that is now stored. Requires a  DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the same body.  Turning external links off also turns off sharing on social networks. The call does not delete existing links.  The `blockExistingLinksOnRestrict` field decides if they keep working. To set it and the rest of the sharing  policy, use `PUT api/2.0/files/settings/externalsharingsettings`.
     * @summary Change the external sharing ability
     * @param {FilesSettingsApiExternalShareRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public externalShare(requestParameters: FilesSettingsApiExternalShareRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).externalShare(requestParameters.displayRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns sharing on social networks on or off for the whole portal. It returns the value that is now in force. It  needs external links turned on with `PUT api/2.0/files/settings/external`. Requires a DocSpace admin. Other  callers get 403. The call changes data, and you can repeat it with the same body. While external links are  off, the call stores false and returns false. If external links are turned off later, this setting is turned  off too. The setting does not create or delete links.
     * @summary Change the external sharing ability on social networks
     * @param {FilesSettingsApiExternalShareSocialMediaRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public externalShareSocialMedia(requestParameters: FilesSettingsApiExternalShareSocialMediaRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).externalShareSocialMedia(requestParameters.displayRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes nothing and always returns `true`. Forcesaving is on in every portal, and the API cannot turn it off.  With forcesaving, the editor saves a document to storage while it is still open. The call is kept for  compatibility and takes no body. Any signed-in user can call it. You can repeat it. The `forcesave` field of  `GET api/2.0/files/settings` returns the same value.
     * @summary Change the forcesaving ability
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public forcesave(options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).forcesave(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the trash auto-clearing setting of the calling account. Any signed-in user can call it. If the account  has no setting yet, the call stores the default and returns it. The default turns clearing on with an interval  of thirty days. After this, the call is read-only. Each entry in the trash shows in its `autoDelete` field  when the portal deletes it. To change the setting, use `PUT api/2.0/files/settings/autocleanup`.
     * @summary Get the trash bin auto-clearing setting
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public getAutomaticallyCleanUp(options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).getAutomaticallyCleanUp(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the blank documents that the portal uses for new files, one entry per extension. The list has every  extension of the built-in template set. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. If `selectedFile` is null, the portal uses  its built-in blank. The other file fields are filled only for a custom blank. The list starts with `.docx`,  `.xlsx`, `.pptx`, and `.pdf`, and the rest follow by extension. To set a portal file as a blank, use  `PUT api/2.0/files/settings/defaulttemplate`. To upload one, use  `POST api/2.0/files/settings/defaulttemplate`.
     * @summary Get the default template setting
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public getDefaultTemplates(options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).getDefaultTemplates(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the ONLYOFFICE Docs connection settings of the portal and the editor script URLs. Anyone can call it  without signing in, and every caller gets the same values. The call is read-only. With `version` true, the  portal asks the Document Server for its editor version. Otherwise, `version` is empty and the call does not  contact the Document Server. If the Document Server does not answer, `version` holds a fallback value instead  of an error. So a version does not prove that the Document Server works. To change the settings, use  `PUT api/2.0/files/docservice`.
     * @summary Get the document service address
     * @param {FilesSettingsApiGetDocServiceUrlRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public getDocServiceUrl(requestParameters: FilesSettingsApiGetDocServiceUrlRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).getDocServiceUrl(requestParameters.version, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the descriptor of the Documents module of the portal. Any signed-in user can call it. The call is  read-only. The title and the description come in the language of the caller. The response is the same for  every user of the portal. For the format tables, the editor URLs, and the upload limits, use  `GET api/2.0/files/settings`.
     * @summary Get the Documents module information
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public getFilesModule(options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).getFilesModule(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the Files settings of the caller and the portal in one object. The object has the caller\'s  preferences, the portal switches, the format tables, the editor URLs, and the upload limits. Any signed-in  user can call it. A visitor with an external link can also call it without signing in. Other callers get 401.  The call is read-only. Most setting calls of this section return only the value they changed. Read the other  values here.
     * @summary Get file settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public getFilesSettings(options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).getFilesSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Hides or shows the confirmation that the app asks before it cancels a running file operation. The setting is  for the calling account. If `set` is true, the app hides the confirmation. If it is false, the app shows it  again. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. It  returns the value that is now stored. The setting does not change how the API cancels operations. To read it,  use the `hideConfirmCancelOperation` field of `GET api/2.0/files/settings`.
     * @summary Hide confirmation dialog when canceling operations
     * @param {FilesSettingsApiHideConfirmCancelOperationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public hideConfirmCancelOperation(requestParameters: FilesSettingsApiHideConfirmCancelOperationRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).hideConfirmCancelOperation(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Hides one of two conversion prompts for the calling account. If `save` is true, the call hides the prompt to  keep a copy in the original format. If `save` is false, it hides the prompt to open the converted file. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. No call of the  API shows a hidden prompt again. The call always returns `true`. To read both flags, use  `hideConfirmConvertSave` and `hideConfirmConvertOpen` of `GET api/2.0/files/settings`.
     * @summary Hide the confirmation dialog when converting
     * @param {FilesSettingsApiHideConfirmConvertRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public hideConfirmConvert(requestParameters: FilesSettingsApiHideConfirmConvertRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).hideConfirmConvert(requestParameters.hideConfirmConvertRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Hides or shows the warning that the app shows before it changes the lifetime of a room. The setting is for the  calling account. If `set` is true, the app hides the warning. If it is false, the app shows it again. Any  signed-in user can call it. The call changes data, and you can repeat it with the same body. It returns the  value that is now stored. The setting does not change room lifetimes or `PUT api/2.0/files/rooms/{id}`. To  read it, use the `hideConfirmRoomLifetime` field of `GET api/2.0/files/settings`.
     * @summary Hide confirmation dialog when changing room lifetime settings
     * @param {FilesSettingsApiHideConfirmRoomLifetimeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public hideConfirmRoomLifetime(requestParameters: FilesSettingsApiHideConfirmRoomLifetimeRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).hideConfirmRoomLifetime(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether new documents get the default name without asking the user. The setting is for the calling  account and only guides the app. It returns the value that is now stored. Any signed-in user can call it. The  call changes data, and you can repeat it with the same body. Calls that create files, such as `POST  api/2.0/files/{folderId}/file`, never pick a default name, but may change the extension. To read the value, use  the `keepNewFileName` field of `GET api/2.0/files/settings`.
     * @summary Keep the default file name
     * @param {FilesSettingsApiKeepNewFileNameRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public keepNewFileName(requestParameters: FilesSettingsApiKeepNewFileNameRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).keepNewFileName(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns external links of items in private rooms on or off for the whole portal. It returns the value that is now  stored. Requires a DocSpace admin. Other callers get 403. The call changes data, and you can repeat it with the  same body. This setting turns off only these links. While it is off, setting such a link returns 403 and a  stored one opens as an invalid link. The call deletes no link, so turning it on again serves the stored links as  before. To read the value, use the `privateRoomLinks` field of `GET api/2.0/files/settings`.
     * @summary Change the private room links setting
     * @param {FilesSettingsApiPrivateRoomLinksRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public privateRoomLinks(requestParameters: FilesSettingsApiPrivateRoomLinksRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).privateRoomLinks(requestParameters.displayRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the custom blank of one extension. New files of that extension then start from the built-in blank. It  returns all blanks after the reset. The extension comes in the request body. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data. It  deletes the stored copy of the blank, but not the file it was copied from. Files already created from the  blank do not change. You can repeat it. Without a custom blank, the call changes nothing. It also changes  nothing for an extension outside the built-in template set. If the body has no `fileExtension`, the call  returns 400.
     * @summary Reset the default template setting
     * @param {FilesSettingsApiResetDefaultTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public resetDefaultTemplate(requestParameters: FilesSettingsApiResetDefaultTemplateRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).resetDefaultTemplate(requestParameters.defaultTemplateSettingsResetRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes how the calling account opens documents in a mobile browser. Any signed-in user can call it. The call  changes data, and you can repeat it with the same body. An account that never set the value is asked each  time. The portal stores the value as sent and does not compare it with the portal mode. The app applies it only  while the portal mode of `GET api/2.0/settings/deeplink` is `ProvideChoice`. The call returns the stored mode.  To read it later, use the `deepLinkHandlingMode` field of `GET api/2.0/files/settings`. If `handlingMode` is  missing or not a defined value, the call returns 400 and saves nothing. If the settings store refuses the save,  the call returns 500. The settings then still report the old mode. A repeated call tries the save again.
     * @summary Set the deep link handling mode
     * @param {FilesSettingsApiSetDeepLinkHandlingModeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public setDeepLinkHandlingMode(requestParameters: FilesSettingsApiSetDeepLinkHandlingModeRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).setDeepLinkHandlingMode(requestParameters.setDeepLinkHandlingModeRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Makes a copy of an existing file the blank for new files of one extension. It returns all blanks after the  change. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call changes data. Later edits of the original file do not change the blank. The call  deletes the previous custom blank of that extension. So a repeated call makes a new copy and deletes the  previous one. If the extension is not in the built-in template set, the call changes nothing. If the caller  cannot copy the file, the call returns 403. The call returns 400 if `selectedFile` is neither a number nor a  string. It also returns 400 for a number that is not a 32-bit integer. It also returns 400 if the file  extension is not exactly `fileExtension`, including case. If the file does not exist, the call returns 404.
     * @summary Change the default template setting
     * @param {FilesSettingsApiSetDefaultTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public setDefaultTemplate(requestParameters: FilesSettingsApiSetDefaultTemplateRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).setDefaultTemplate(requestParameters.defaultTemplateSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether documents open in the current browser tab for the calling account. It returns the value that  is now stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same  body. The setting only guides the app. The editor URLs that the API returns are the same either way. To read  the value, use the `openEditorInSameTab` field of `GET api/2.0/files/settings`.
     * @summary Open document in the same browser tab
     * @param {FilesSettingsApiSetOpenEditorInSameTabRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public setOpenEditorInSameTab(requestParameters: FilesSettingsApiSetOpenEditorInSameTabRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).setOpenEditorInSameTab(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether the calling account sees rooms arranged by room groups. It returns the value that is now  stored. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting only guides the app. The room groups under `api/2.0/files/group` and the list of  `GET api/2.0/files/rooms` stay the same either way. To read the value, use the `organizeRoomsGrouping` field  of `GET api/2.0/files/settings`.
     * @summary Organize rooms grouping
     * @param {FilesSettingsApiSetOrganizeRoomsGroupingRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public setOrganizeRoomsGrouping(requestParameters: FilesSettingsApiSetOrganizeRoomsGroupingRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).setOrganizeRoomsGrouping(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns the quick action buttons next to file names on or off for the calling account. Any signed-in user can  call it. The call changes data, and you can repeat it with the same body. An account that never set the value  has the buttons on. The response repeats the sent value and does not read the stored one. To read the stored  value, use the `showQuickActions` field of `GET api/2.0/files/settings`.
     * @summary Display quick actions
     * @param {FilesSettingsApiShowQuickActionsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public showQuickActions(requestParameters: FilesSettingsApiShowQuickActionsRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).showQuickActions(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes nothing and always returns `false`. The value means that the portal does not keep forcesaved states as  separate file versions. The call is kept for compatibility and takes no body. Any signed-in user can call it.  You can repeat it. The `storeForcesave` field of `GET api/2.0/files/settings` returns the same value.
     * @summary Change the ability to store the forcesaved files
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public storeForcesave(options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).storeForcesave(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether a conversion on upload keeps the original file for the calling account. It returns the value  that is now stored. If `set` is true, the portal saves the converted file next to the original. If it is  false, the converted file replaces the upload as its new version. This happens only when the caller can edit  the file. Any signed-in user can call it. The call changes data, and you can repeat it with the same body. The  setting also applies to `PUT api/2.0/files/file/{fileId}/checkconversion`. To read it, use the  `storeOriginalFiles` field of `GET api/2.0/files/settings`.
     * @summary Change the ability to upload original formats
     * @param {FilesSettingsApiStoreOriginalRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public storeOriginal(requestParameters: FilesSettingsApiStoreOriginalRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).storeOriginal(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes nothing and always returns `false`. The call is kept for compatibility and ignores the body. Any  signed-in user can call it. You can repeat it. The call does not make an upload update a file with the same  name. The parameters of the upload call decide what happens on a name clash. To add a version to a file, use  the update calls under `api/2.0/files/file/{fileId}`.
     * @summary Update a file version if it exists
     * @param {FilesSettingsApiUpdateFileIfExistRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public updateFileIfExist(requestParameters: FilesSettingsApiUpdateFileIfExistRequest = {}, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).updateFileIfExist(requestParameters.settingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Uploads a file and makes it the blank for new files of one extension. It returns all blanks after the upload.  Send the file as multipart form data and the extension in the `fileExtension` query parameter. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call changes data and deletes the previous custom blank of that extension. So a repeated call stores a new  copy and deletes the previous one. If the extension is not in the built-in template set, the call changes  nothing. The call returns 400 if the file is missing, is larger than 100 MB, or has another extension. The  extension comparison is case-sensitive. If a PDF is not a fillable form, the call returns 403. To use a file  that is already in the portal, use `PUT api/2.0/files/settings/defaulttemplate`.
     * @summary Upload a file as the default template setting
     * @param {FilesSettingsApiUploadDefaultTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FilesSettingsApi
     */
    public uploadDefaultTemplate(requestParameters: FilesSettingsApiUploadDefaultTemplateRequest, options?: RawAxiosRequestConfig) {
        return FilesSettingsApiFp(this.configuration).uploadDefaultTemplate(requestParameters.fileExtension, requestParameters.file, options).then((request) => request(this.axios, this.basePath));
    }
}

