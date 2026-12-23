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
import type { ArrayArrayWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { ProviderArrayWrapper } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyAccountArrayWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyBackupRequestDto } from '../../models';
// @ts-ignore
import type { ThirdPartyFolderArrayWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyFolderWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyRequestDto } from '../../models';
/**
 * ThirdPartyIntegrationApi - axios parameter creator
 * @export
 */
export const ThirdPartyIntegrationApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Disconnects a third-party storage account from the portal and returns the ID of its folder. The ID has the  `provider-accountId` form of third-party entries, not the numeric `providerId`. Requires the right to delete the  account folder, which the user who connected the account has. Other callers get 403. The call changes data and  cannot be undone. It deletes nothing at the storage service, and the files stay there. The portal deletes its  link to them, the stored credentials, and the sharing records and tags of its entries. If the account is the  backup storage of `POST api/2.0/files/thirdparty/backup`, the call also deletes the backup schedule. If a room  stands on the account, the call returns 403. To disconnect such an account, delete the room. If no account has  this `providerId`, the call returns 404. So a repeated call also returns 404.
         * @summary Remove a third-party account
         * @param {number} providerId The ID of the connected third-party storage account, as `providerId` of `GET api/2.0/files/thirdparty`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-third-party/
         */
        deleteThirdParty: async (providerId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'providerId' is not null or undefined
            assertParamExists('deleteThirdParty', 'providerId', providerId)

            const localVarPath = `/api/2.0/files/thirdparty/{providerId}`
                .replace(`{${"providerId"}}`, encodeURIComponent(String(providerId)));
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
         * Returns the third-party storage services that the portal configuration lists, with the data of a connection form.  With `excludewebdav=true`, the list has only the OAuth services. Any signed-in user can call it. A guest gets an  empty array instead of an error. The call is read-only. The array is also empty while third-party storage is turned off for  the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. The list also has OAuth services whose app is not  set up, with `connected` false. To list the accounts of the caller, use `GET api/2.0/files/thirdparty`.
         * @summary Get all third-party providers
         * @param {boolean} [excludewebdav] Set to true to leave out the whole WebDAV family, the kDrive and Yandex presets included, and keep only the  services that authenticate through OAuth 2.0; false lists all of them.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllProviders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-providers/
         */
        getAllProviders: async (excludewebdav?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty/providers`;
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

            if (excludewebdav !== undefined) {
                localVarQueryParameter['excludewebdav'] = excludewebdav;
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
         * Returns the root folder of the third-party storage account where the portal saves scheduled and manual backups.  A portal has at most one such account. A DocSpace admin connects it with `POST api/2.0/files/thirdparty/backup`.  Any signed-in user can call it. The call is read-only. The body is `null` with status 200 if no backup account is  connected or the caller cannot read its folder. The answer does not tell these cases apart. The folder operations  accept the returned `id`. The `title` is the title of the account. The list of `GET api/2.0/files/thirdparty`  does not have this account. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`.
         * @summary Get the third-party backup folder
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-third-party-account/
         */
        getBackupThirdPartyAccount: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty/backup`;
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
         * Returns the third-party storage services that the portal can connect, in a short form. Each element is an array.  Its first item is the value to send as `providerKey` to `POST api/2.0/files/thirdparty`. The OAuth services are  `Box`, `DropboxV2`, `GoogleDrive`, and `OneDrive`. Their second and third items are the OAuth client ID and redirect  URL. With them, you can build the address of the consent screen. A service that uses a login and password  (`SharePoint`, `WebDav`, `kDrive`, or `Yandex`) has a one-item array. The list has only the services turned on in  the portal configuration. It also skips an OAuth service whose app is not set up. Any signed-in user can call it.  A guest gets an empty array instead of an error. The call is read-only. The array is also empty while third-party storage is  turned off for the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. For display names, WebDAV presets,  and the flags of a connection form, use `GET api/2.0/files/thirdparty/providers`.
         * @summary Get third-party provider capabilities
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCapabilities operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-capabilities/
         */
        getCapabilities: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty/capabilities`;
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
         * Returns the third-party storage accounts of the legacy Common section, as folder entries. Each entry stands for  one account, and the folder operations can browse it. Any signed-in user can call it. The call skips accounts  whose folder the caller cannot read, so the list differs between users. The call is read-only. It returns a  plain array without paging. In most portals the array is empty, and that is not an error. The reason is that  `POST api/2.0/files/thirdparty` attaches accounts to the Rooms section, not to Common. So only accounts from an  older portal appear here. The array is also empty if third-party storage is turned off or no storage service is  set up. For the caller\'s own accounts in any section, use `GET api/2.0/files/thirdparty`.
         * @summary Get common third-party folders
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCommonThirdPartyFolders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-common-third-party-folders/
         */
        getCommonThirdPartyFolders: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty/common`;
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
         * Returns the third-party storage accounts that the caller connected, one element per account. Any signed-in user  can call it. The list skips the accounts of other users. It also skips the backup account of  `GET api/2.0/files/thirdparty/backup`, even for a DocSpace admin. The call is read-only. It returns a plain array  without paging and in no fixed order. An empty array means that the caller connected nothing. The response has  no credentials. To browse an account, take its folder ID from `GET api/2.0/files/@root`. The answer of  `POST api/2.0/files/thirdparty` also has it.
         * @summary Get the third-party accounts
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThirdPartyAccounts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-accounts/
         */
        getThirdPartyAccounts: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty`;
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
         * Connects a third-party storage account as room storage, or re-authenticates the caller\'s account with  `providerId`. It returns the root folder of the account. Third-party storage must be turned on with  `PUT api/2.0/files/thirdparty`. Requires the right to create rooms. Other callers get 403. The call changes data.  It checks the credentials at the service before it saves anything. Without `providerId`, each call adds a new  account, so do not repeat it. You can repeat a re-authentication with the same body if it has no `token`. A  `token` is a one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the  same `token`. A re-authenticated room account keeps its server address. The call returns 400 if `customerTitle`  or `providerKey` is missing, or `providerKey` names no known service. For a new account, it also returns 400 if a  needed `token`, `password`, or `url` is missing. The call returns 403 if third-party storage is turned off or the  service rejects the credentials. It also returns 403 if `providerId` names the account of another user. For a new  account, a title that is empty after the call removes invalid characters also returns 403. If no account has the  `providerId`, the call returns 404. To create a room on the account, use  `POST api/2.0/files/rooms/thirdparty/{id}`. To connect backup storage, use  `POST api/2.0/files/thirdparty/backup`. If the service does not answer the check of the credentials, the call  returns 502 and saves nothing.
         * @summary Connect a third-party account
         * @param {ThirdPartyRequestDto} [thirdPartyRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party/
         */
        saveThirdParty: async (thirdPartyRequestDto?: ThirdPartyRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(thirdPartyRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Connects the third-party storage account where the portal saves backups, and returns its root folder. Third-party  storage must be turned on with `PUT api/2.0/files/thirdparty`. Requires a DocSpace admin. Other callers get 403.  The call changes data. A portal has one backup account. A second call re-authenticates and renames that account  instead of adding one. So you can repeat the call with the same body if it has no `token`. A `token` is a  one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the same `token`.  The credentials follow the rules of `POST api/2.0/files/thirdparty`. The call checks them at the service before  it saves anything. So wrong credentials leave the current account unchanged. The call returns 400 if  `providerKey` names no known service or a needed `url` is missing. While no backup account exists, a missing  `token` or `password` also returns 400. The call returns 403 if third-party storage is turned off or the service  rejects the credentials. While no backup account exists, a title that is empty after the call removes invalid  characters also returns 403. The list of `GET api/2.0/files/thirdparty` does not have this account. To read it,  use `GET api/2.0/files/thirdparty/backup`. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`. If  the service does not answer the check of the credentials, the call returns 502 and saves nothing.
         * @summary Connect the third-party backup storage
         * @param {ThirdPartyBackupRequestDto} [thirdPartyBackupRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveThirdPartyBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party-backup/
         */
        saveThirdPartyBackup: async (thirdPartyBackupRequestDto?: ThirdPartyBackupRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/thirdparty/backup`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(thirdPartyBackupRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * ThirdPartyIntegrationApi - functional programming interface
 * @export
 */
export const ThirdPartyIntegrationApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = ThirdPartyIntegrationApiAxiosParamCreator(configuration)
    return {
        /**
         * Disconnects a third-party storage account from the portal and returns the ID of its folder. The ID has the  `provider-accountId` form of third-party entries, not the numeric `providerId`. Requires the right to delete the  account folder, which the user who connected the account has. Other callers get 403. The call changes data and  cannot be undone. It deletes nothing at the storage service, and the files stay there. The portal deletes its  link to them, the stored credentials, and the sharing records and tags of its entries. If the account is the  backup storage of `POST api/2.0/files/thirdparty/backup`, the call also deletes the backup schedule. If a room  stands on the account, the call returns 403. To disconnect such an account, delete the room. If no account has  this `providerId`, the call returns 404. So a repeated call also returns 404.
         * @summary Remove a third-party account
         * @param {number} providerId The ID of the connected third-party storage account, as `providerId` of `GET api/2.0/files/thirdparty`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-third-party/
         */
        async deleteThirdParty(providerId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteThirdParty(providerId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.deleteThirdParty']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the third-party storage services that the portal configuration lists, with the data of a connection form.  With `excludewebdav=true`, the list has only the OAuth services. Any signed-in user can call it. A guest gets an  empty array instead of an error. The call is read-only. The array is also empty while third-party storage is turned off for  the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. The list also has OAuth services whose app is not  set up, with `connected` false. To list the accounts of the caller, use `GET api/2.0/files/thirdparty`.
         * @summary Get all third-party providers
         * @param {boolean} [excludewebdav] Set to true to leave out the whole WebDAV family, the kDrive and Yandex presets included, and keep only the  services that authenticate through OAuth 2.0; false lists all of them.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllProviders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-providers/
         */
        async getAllProviders(excludewebdav?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ProviderArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllProviders(excludewebdav, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.getAllProviders']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the root folder of the third-party storage account where the portal saves scheduled and manual backups.  A portal has at most one such account. A DocSpace admin connects it with `POST api/2.0/files/thirdparty/backup`.  Any signed-in user can call it. The call is read-only. The body is `null` with status 200 if no backup account is  connected or the caller cannot read its folder. The answer does not tell these cases apart. The folder operations  accept the returned `id`. The `title` is the title of the account. The list of `GET api/2.0/files/thirdparty`  does not have this account. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`.
         * @summary Get the third-party backup folder
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-third-party-account/
         */
        async getBackupThirdPartyAccount(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupThirdPartyAccount(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.getBackupThirdPartyAccount']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the third-party storage services that the portal can connect, in a short form. Each element is an array.  Its first item is the value to send as `providerKey` to `POST api/2.0/files/thirdparty`. The OAuth services are  `Box`, `DropboxV2`, `GoogleDrive`, and `OneDrive`. Their second and third items are the OAuth client ID and redirect  URL. With them, you can build the address of the consent screen. A service that uses a login and password  (`SharePoint`, `WebDav`, `kDrive`, or `Yandex`) has a one-item array. The list has only the services turned on in  the portal configuration. It also skips an OAuth service whose app is not set up. Any signed-in user can call it.  A guest gets an empty array instead of an error. The call is read-only. The array is also empty while third-party storage is  turned off for the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. For display names, WebDAV presets,  and the flags of a connection form, use `GET api/2.0/files/thirdparty/providers`.
         * @summary Get third-party provider capabilities
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCapabilities operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-capabilities/
         */
        async getCapabilities(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ArrayArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCapabilities(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.getCapabilities']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the third-party storage accounts of the legacy Common section, as folder entries. Each entry stands for  one account, and the folder operations can browse it. Any signed-in user can call it. The call skips accounts  whose folder the caller cannot read, so the list differs between users. The call is read-only. It returns a  plain array without paging. In most portals the array is empty, and that is not an error. The reason is that  `POST api/2.0/files/thirdparty` attaches accounts to the Rooms section, not to Common. So only accounts from an  older portal appear here. The array is also empty if third-party storage is turned off or no storage service is  set up. For the caller\'s own accounts in any section, use `GET api/2.0/files/thirdparty`.
         * @summary Get common third-party folders
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCommonThirdPartyFolders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-common-third-party-folders/
         */
        async getCommonThirdPartyFolders(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThirdPartyFolderArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCommonThirdPartyFolders(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.getCommonThirdPartyFolders']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the third-party storage accounts that the caller connected, one element per account. Any signed-in user  can call it. The list skips the accounts of other users. It also skips the backup account of  `GET api/2.0/files/thirdparty/backup`, even for a DocSpace admin. The call is read-only. It returns a plain array  without paging and in no fixed order. An empty array means that the caller connected nothing. The response has  no credentials. To browse an account, take its folder ID from `GET api/2.0/files/@root`. The answer of  `POST api/2.0/files/thirdparty` also has it.
         * @summary Get the third-party accounts
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThirdPartyAccounts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-accounts/
         */
        async getThirdPartyAccounts(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThirdPartyAccountArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getThirdPartyAccounts(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.getThirdPartyAccounts']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Connects a third-party storage account as room storage, or re-authenticates the caller\'s account with  `providerId`. It returns the root folder of the account. Third-party storage must be turned on with  `PUT api/2.0/files/thirdparty`. Requires the right to create rooms. Other callers get 403. The call changes data.  It checks the credentials at the service before it saves anything. Without `providerId`, each call adds a new  account, so do not repeat it. You can repeat a re-authentication with the same body if it has no `token`. A  `token` is a one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the  same `token`. A re-authenticated room account keeps its server address. The call returns 400 if `customerTitle`  or `providerKey` is missing, or `providerKey` names no known service. For a new account, it also returns 400 if a  needed `token`, `password`, or `url` is missing. The call returns 403 if third-party storage is turned off or the  service rejects the credentials. It also returns 403 if `providerId` names the account of another user. For a new  account, a title that is empty after the call removes invalid characters also returns 403. If no account has the  `providerId`, the call returns 404. To create a room on the account, use  `POST api/2.0/files/rooms/thirdparty/{id}`. To connect backup storage, use  `POST api/2.0/files/thirdparty/backup`. If the service does not answer the check of the credentials, the call  returns 502 and saves nothing.
         * @summary Connect a third-party account
         * @param {ThirdPartyRequestDto} [thirdPartyRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party/
         */
        async saveThirdParty(thirdPartyRequestDto?: ThirdPartyRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveThirdParty(thirdPartyRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.saveThirdParty']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Connects the third-party storage account where the portal saves backups, and returns its root folder. Third-party  storage must be turned on with `PUT api/2.0/files/thirdparty`. Requires a DocSpace admin. Other callers get 403.  The call changes data. A portal has one backup account. A second call re-authenticates and renames that account  instead of adding one. So you can repeat the call with the same body if it has no `token`. A `token` is a  one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the same `token`.  The credentials follow the rules of `POST api/2.0/files/thirdparty`. The call checks them at the service before  it saves anything. So wrong credentials leave the current account unchanged. The call returns 400 if  `providerKey` names no known service or a needed `url` is missing. While no backup account exists, a missing  `token` or `password` also returns 400. The call returns 403 if third-party storage is turned off or the service  rejects the credentials. While no backup account exists, a title that is empty after the call removes invalid  characters also returns 403. The list of `GET api/2.0/files/thirdparty` does not have this account. To read it,  use `GET api/2.0/files/thirdparty/backup`. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`. If  the service does not answer the check of the credentials, the call returns 502 and saves nothing.
         * @summary Connect the third-party backup storage
         * @param {ThirdPartyBackupRequestDto} [thirdPartyBackupRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveThirdPartyBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party-backup/
         */
        async saveThirdPartyBackup(thirdPartyBackupRequestDto?: ThirdPartyBackupRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveThirdPartyBackup(thirdPartyBackupRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyIntegrationApi.saveThirdPartyBackup']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * ThirdPartyIntegrationApi - factory interface
 * @export
 */
export const ThirdPartyIntegrationApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = ThirdPartyIntegrationApiFp(configuration)
    return {
        /**
         * Disconnects a third-party storage account from the portal and returns the ID of its folder. The ID has the  `provider-accountId` form of third-party entries, not the numeric `providerId`. Requires the right to delete the  account folder, which the user who connected the account has. Other callers get 403. The call changes data and  cannot be undone. It deletes nothing at the storage service, and the files stay there. The portal deletes its  link to them, the stored credentials, and the sharing records and tags of its entries. If the account is the  backup storage of `POST api/2.0/files/thirdparty/backup`, the call also deletes the backup schedule. If a room  stands on the account, the call returns 403. To disconnect such an account, delete the room. If no account has  this `providerId`, the call returns 404. So a repeated call also returns 404.
         * @summary Remove a third-party account
         * @param {ThirdPartyIntegrationApiDeleteThirdPartyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-third-party/
         * @throws {RequiredError}
         */
        deleteThirdParty(requestParameters: ThirdPartyIntegrationApiDeleteThirdPartyRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.deleteThirdParty(requestParameters.providerId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the third-party storage services that the portal configuration lists, with the data of a connection form.  With `excludewebdav=true`, the list has only the OAuth services. Any signed-in user can call it. A guest gets an  empty array instead of an error. The call is read-only. The array is also empty while third-party storage is turned off for  the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. The list also has OAuth services whose app is not  set up, with `connected` false. To list the accounts of the caller, use `GET api/2.0/files/thirdparty`.
         * @summary Get all third-party providers
         * @param {ThirdPartyIntegrationApiGetAllProvidersRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllProviders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-providers/
         * @throws {RequiredError}
         */
        getAllProviders(requestParameters: ThirdPartyIntegrationApiGetAllProvidersRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ProviderArrayWrapper> {
            return localVarFp.getAllProviders(requestParameters.excludewebdav, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the root folder of the third-party storage account where the portal saves scheduled and manual backups.  A portal has at most one such account. A DocSpace admin connects it with `POST api/2.0/files/thirdparty/backup`.  Any signed-in user can call it. The call is read-only. The body is `null` with status 200 if no backup account is  connected or the caller cannot read its folder. The answer does not tell these cases apart. The folder operations  accept the returned `id`. The `title` is the title of the account. The list of `GET api/2.0/files/thirdparty`  does not have this account. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`.
         * @summary Get the third-party backup folder
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-third-party-account/
         * @throws {RequiredError}
         */
        getBackupThirdPartyAccount(options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper> {
            return localVarFp.getBackupThirdPartyAccount(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the third-party storage services that the portal can connect, in a short form. Each element is an array.  Its first item is the value to send as `providerKey` to `POST api/2.0/files/thirdparty`. The OAuth services are  `Box`, `DropboxV2`, `GoogleDrive`, and `OneDrive`. Their second and third items are the OAuth client ID and redirect  URL. With them, you can build the address of the consent screen. A service that uses a login and password  (`SharePoint`, `WebDav`, `kDrive`, or `Yandex`) has a one-item array. The list has only the services turned on in  the portal configuration. It also skips an OAuth service whose app is not set up. Any signed-in user can call it.  A guest gets an empty array instead of an error. The call is read-only. The array is also empty while third-party storage is  turned off for the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. For display names, WebDAV presets,  and the flags of a connection form, use `GET api/2.0/files/thirdparty/providers`.
         * @summary Get third-party provider capabilities
         * @param {*} [options] Override http request option.
         * REST API Reference for getCapabilities operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-capabilities/
         * @throws {RequiredError}
         */
        getCapabilities(options?: RawAxiosRequestConfig): AxiosPromise<ArrayArrayWrapper> {
            return localVarFp.getCapabilities(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the third-party storage accounts of the legacy Common section, as folder entries. Each entry stands for  one account, and the folder operations can browse it. Any signed-in user can call it. The call skips accounts  whose folder the caller cannot read, so the list differs between users. The call is read-only. It returns a  plain array without paging. In most portals the array is empty, and that is not an error. The reason is that  `POST api/2.0/files/thirdparty` attaches accounts to the Rooms section, not to Common. So only accounts from an  older portal appear here. The array is also empty if third-party storage is turned off or no storage service is  set up. For the caller\'s own accounts in any section, use `GET api/2.0/files/thirdparty`.
         * @summary Get common third-party folders
         * @param {*} [options] Override http request option.
         * REST API Reference for getCommonThirdPartyFolders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-common-third-party-folders/
         * @throws {RequiredError}
         */
        getCommonThirdPartyFolders(options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderArrayWrapper> {
            return localVarFp.getCommonThirdPartyFolders(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the third-party storage accounts that the caller connected, one element per account. Any signed-in user  can call it. The list skips the accounts of other users. It also skips the backup account of  `GET api/2.0/files/thirdparty/backup`, even for a DocSpace admin. The call is read-only. It returns a plain array  without paging and in no fixed order. An empty array means that the caller connected nothing. The response has  no credentials. To browse an account, take its folder ID from `GET api/2.0/files/@root`. The answer of  `POST api/2.0/files/thirdparty` also has it.
         * @summary Get the third-party accounts
         * @param {*} [options] Override http request option.
         * REST API Reference for getThirdPartyAccounts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-accounts/
         * @throws {RequiredError}
         */
        getThirdPartyAccounts(options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyAccountArrayWrapper> {
            return localVarFp.getThirdPartyAccounts(options).then((request) => request(axios, basePath));
        },
        /**
         * Connects a third-party storage account as room storage, or re-authenticates the caller\'s account with  `providerId`. It returns the root folder of the account. Third-party storage must be turned on with  `PUT api/2.0/files/thirdparty`. Requires the right to create rooms. Other callers get 403. The call changes data.  It checks the credentials at the service before it saves anything. Without `providerId`, each call adds a new  account, so do not repeat it. You can repeat a re-authentication with the same body if it has no `token`. A  `token` is a one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the  same `token`. A re-authenticated room account keeps its server address. The call returns 400 if `customerTitle`  or `providerKey` is missing, or `providerKey` names no known service. For a new account, it also returns 400 if a  needed `token`, `password`, or `url` is missing. The call returns 403 if third-party storage is turned off or the  service rejects the credentials. It also returns 403 if `providerId` names the account of another user. For a new  account, a title that is empty after the call removes invalid characters also returns 403. If no account has the  `providerId`, the call returns 404. To create a room on the account, use  `POST api/2.0/files/rooms/thirdparty/{id}`. To connect backup storage, use  `POST api/2.0/files/thirdparty/backup`. If the service does not answer the check of the credentials, the call  returns 502 and saves nothing.
         * @summary Connect a third-party account
         * @param {ThirdPartyIntegrationApiSaveThirdPartyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party/
         * @throws {RequiredError}
         */
        saveThirdParty(requestParameters: ThirdPartyIntegrationApiSaveThirdPartyRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper> {
            return localVarFp.saveThirdParty(requestParameters.thirdPartyRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Connects the third-party storage account where the portal saves backups, and returns its root folder. Third-party  storage must be turned on with `PUT api/2.0/files/thirdparty`. Requires a DocSpace admin. Other callers get 403.  The call changes data. A portal has one backup account. A second call re-authenticates and renames that account  instead of adding one. So you can repeat the call with the same body if it has no `token`. A `token` is a  one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the same `token`.  The credentials follow the rules of `POST api/2.0/files/thirdparty`. The call checks them at the service before  it saves anything. So wrong credentials leave the current account unchanged. The call returns 400 if  `providerKey` names no known service or a needed `url` is missing. While no backup account exists, a missing  `token` or `password` also returns 400. The call returns 403 if third-party storage is turned off or the service  rejects the credentials. While no backup account exists, a title that is empty after the call removes invalid  characters also returns 403. The list of `GET api/2.0/files/thirdparty` does not have this account. To read it,  use `GET api/2.0/files/thirdparty/backup`. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`. If  the service does not answer the check of the credentials, the call returns 502 and saves nothing.
         * @summary Connect the third-party backup storage
         * @param {ThirdPartyIntegrationApiSaveThirdPartyBackupRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveThirdPartyBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-third-party-backup/
         * @throws {RequiredError}
         */
        saveThirdPartyBackup(requestParameters: ThirdPartyIntegrationApiSaveThirdPartyBackupRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper> {
            return localVarFp.saveThirdPartyBackup(requestParameters.thirdPartyBackupRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for deleteThirdParty operation in ThirdPartyIntegrationApi.
 * @export
 * @interface ThirdPartyIntegrationApiDeleteThirdPartyRequest
 */
export interface ThirdPartyIntegrationApiDeleteThirdPartyRequest {
    /**
     * The ID of the connected third-party storage account, as `providerId` of `GET api/2.0/files/thirdparty`.
     * @type {number}
     * @memberof ThirdPartyIntegrationApiDeleteThirdParty
     */
    readonly providerId: number
}

/**
 * Request parameters for getAllProviders operation in ThirdPartyIntegrationApi.
 * @export
 * @interface ThirdPartyIntegrationApiGetAllProvidersRequest
 */
export interface ThirdPartyIntegrationApiGetAllProvidersRequest {
    /**
     * Set to true to leave out the whole WebDAV family, the kDrive and Yandex presets included, and keep only the  services that authenticate through OAuth 2.0; false lists all of them.
     * @type {boolean}
     * @memberof ThirdPartyIntegrationApiGetAllProviders
     */
    readonly excludewebdav?: boolean
}

/**
 * Request parameters for saveThirdParty operation in ThirdPartyIntegrationApi.
 * @export
 * @interface ThirdPartyIntegrationApiSaveThirdPartyRequest
 */
export interface ThirdPartyIntegrationApiSaveThirdPartyRequest {
    /**
     * 
     * @type {ThirdPartyRequestDto}
     * @memberof ThirdPartyIntegrationApiSaveThirdParty
     */
    readonly thirdPartyRequestDto?: ThirdPartyRequestDto
}

/**
 * Request parameters for saveThirdPartyBackup operation in ThirdPartyIntegrationApi.
 * @export
 * @interface ThirdPartyIntegrationApiSaveThirdPartyBackupRequest
 */
export interface ThirdPartyIntegrationApiSaveThirdPartyBackupRequest {
    /**
     * 
     * @type {ThirdPartyBackupRequestDto}
     * @memberof ThirdPartyIntegrationApiSaveThirdPartyBackup
     */
    readonly thirdPartyBackupRequestDto?: ThirdPartyBackupRequestDto
}

/**
 * ThirdPartyIntegrationApi - object-oriented interface
 * @export
 * @class ThirdPartyIntegrationApi
 * @extends {BaseAPI}
 */
export class ThirdPartyIntegrationApi extends BaseAPI {
    /**
     * Disconnects a third-party storage account from the portal and returns the ID of its folder. The ID has the  `provider-accountId` form of third-party entries, not the numeric `providerId`. Requires the right to delete the  account folder, which the user who connected the account has. Other callers get 403. The call changes data and  cannot be undone. It deletes nothing at the storage service, and the files stay there. The portal deletes its  link to them, the stored credentials, and the sharing records and tags of its entries. If the account is the  backup storage of `POST api/2.0/files/thirdparty/backup`, the call also deletes the backup schedule. If a room  stands on the account, the call returns 403. To disconnect such an account, delete the room. If no account has  this `providerId`, the call returns 404. So a repeated call also returns 404.
     * @summary Remove a third-party account
     * @param {FilesThirdPartyIntegrationApiDeleteThirdPartyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public deleteThirdParty(requestParameters: ThirdPartyIntegrationApiDeleteThirdPartyRequest, options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).deleteThirdParty(requestParameters.providerId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the third-party storage services that the portal configuration lists, with the data of a connection form.  With `excludewebdav=true`, the list has only the OAuth services. Any signed-in user can call it. A guest gets an  empty array instead of an error. The call is read-only. The array is also empty while third-party storage is turned off for  the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. The list also has OAuth services whose app is not  set up, with `connected` false. To list the accounts of the caller, use `GET api/2.0/files/thirdparty`.
     * @summary Get all third-party providers
     * @param {FilesThirdPartyIntegrationApiGetAllProvidersRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public getAllProviders(requestParameters: ThirdPartyIntegrationApiGetAllProvidersRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).getAllProviders(requestParameters.excludewebdav, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the root folder of the third-party storage account where the portal saves scheduled and manual backups.  A portal has at most one such account. A DocSpace admin connects it with `POST api/2.0/files/thirdparty/backup`.  Any signed-in user can call it. The call is read-only. The body is `null` with status 200 if no backup account is  connected or the caller cannot read its folder. The answer does not tell these cases apart. The folder operations  accept the returned `id`. The `title` is the title of the account. The list of `GET api/2.0/files/thirdparty`  does not have this account. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`.
     * @summary Get the third-party backup folder
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public getBackupThirdPartyAccount(options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).getBackupThirdPartyAccount(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the third-party storage services that the portal can connect, in a short form. Each element is an array.  Its first item is the value to send as `providerKey` to `POST api/2.0/files/thirdparty`. The OAuth services are  `Box`, `DropboxV2`, `GoogleDrive`, and `OneDrive`. Their second and third items are the OAuth client ID and redirect  URL. With them, you can build the address of the consent screen. A service that uses a login and password  (`SharePoint`, `WebDav`, `kDrive`, or `Yandex`) has a one-item array. The list has only the services turned on in  the portal configuration. It also skips an OAuth service whose app is not set up. Any signed-in user can call it.  A guest gets an empty array instead of an error. The call is read-only. The array is also empty while third-party storage is  turned off for the portal. To turn it on, use `PUT api/2.0/files/thirdparty`. For display names, WebDAV presets,  and the flags of a connection form, use `GET api/2.0/files/thirdparty/providers`.
     * @summary Get third-party provider capabilities
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public getCapabilities(options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).getCapabilities(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the third-party storage accounts of the legacy Common section, as folder entries. Each entry stands for  one account, and the folder operations can browse it. Any signed-in user can call it. The call skips accounts  whose folder the caller cannot read, so the list differs between users. The call is read-only. It returns a  plain array without paging. In most portals the array is empty, and that is not an error. The reason is that  `POST api/2.0/files/thirdparty` attaches accounts to the Rooms section, not to Common. So only accounts from an  older portal appear here. The array is also empty if third-party storage is turned off or no storage service is  set up. For the caller\'s own accounts in any section, use `GET api/2.0/files/thirdparty`.
     * @summary Get common third-party folders
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public getCommonThirdPartyFolders(options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).getCommonThirdPartyFolders(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the third-party storage accounts that the caller connected, one element per account. Any signed-in user  can call it. The list skips the accounts of other users. It also skips the backup account of  `GET api/2.0/files/thirdparty/backup`, even for a DocSpace admin. The call is read-only. It returns a plain array  without paging and in no fixed order. An empty array means that the caller connected nothing. The response has  no credentials. To browse an account, take its folder ID from `GET api/2.0/files/@root`. The answer of  `POST api/2.0/files/thirdparty` also has it.
     * @summary Get the third-party accounts
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public getThirdPartyAccounts(options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).getThirdPartyAccounts(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Connects a third-party storage account as room storage, or re-authenticates the caller\'s account with  `providerId`. It returns the root folder of the account. Third-party storage must be turned on with  `PUT api/2.0/files/thirdparty`. Requires the right to create rooms. Other callers get 403. The call changes data.  It checks the credentials at the service before it saves anything. Without `providerId`, each call adds a new  account, so do not repeat it. You can repeat a re-authentication with the same body if it has no `token`. A  `token` is a one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the  same `token`. A re-authenticated room account keeps its server address. The call returns 400 if `customerTitle`  or `providerKey` is missing, or `providerKey` names no known service. For a new account, it also returns 400 if a  needed `token`, `password`, or `url` is missing. The call returns 403 if third-party storage is turned off or the  service rejects the credentials. It also returns 403 if `providerId` names the account of another user. For a new  account, a title that is empty after the call removes invalid characters also returns 403. If no account has the  `providerId`, the call returns 404. To create a room on the account, use  `POST api/2.0/files/rooms/thirdparty/{id}`. To connect backup storage, use  `POST api/2.0/files/thirdparty/backup`. If the service does not answer the check of the credentials, the call  returns 502 and saves nothing.
     * @summary Connect a third-party account
     * @param {FilesThirdPartyIntegrationApiSaveThirdPartyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public saveThirdParty(requestParameters: ThirdPartyIntegrationApiSaveThirdPartyRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).saveThirdParty(requestParameters.thirdPartyRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Connects the third-party storage account where the portal saves backups, and returns its root folder. Third-party  storage must be turned on with `PUT api/2.0/files/thirdparty`. Requires a DocSpace admin. Other callers get 403.  The call changes data. A portal has one backup account. A second call re-authenticates and renames that account  instead of adding one. So you can repeat the call with the same body if it has no `token`. A `token` is a  one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the same `token`.  The credentials follow the rules of `POST api/2.0/files/thirdparty`. The call checks them at the service before  it saves anything. So wrong credentials leave the current account unchanged. The call returns 400 if  `providerKey` names no known service or a needed `url` is missing. While no backup account exists, a missing  `token` or `password` also returns 400. The call returns 403 if third-party storage is turned off or the service  rejects the credentials. While no backup account exists, a title that is empty after the call removes invalid  characters also returns 403. The list of `GET api/2.0/files/thirdparty` does not have this account. To read it,  use `GET api/2.0/files/thirdparty/backup`. To remove it, use `DELETE api/2.0/files/thirdparty/{providerId}`. If  the service does not answer the check of the credentials, the call returns 502 and saves nothing.
     * @summary Connect the third-party backup storage
     * @param {FilesThirdPartyIntegrationApiSaveThirdPartyBackupRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyIntegrationApi
     */
    public saveThirdPartyBackup(requestParameters: ThirdPartyIntegrationApiSaveThirdPartyBackupRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyIntegrationApiFp(this.configuration).saveThirdPartyBackup(requestParameters.thirdPartyBackupRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

