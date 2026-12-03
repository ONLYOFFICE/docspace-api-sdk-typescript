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
import type { AmazonS3RegionArrayWrapper } from '../../models';
// @ts-ignore
import type { DoubleWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StorageArrayWrapper } from '../../models';
// @ts-ignore
import type { StorageRequestDto } from '../../models';
// @ts-ignore
import type { StorageSettingsWrapper } from '../../models';
/**
 * StorageApi - axios parameter creator
 * @export
 */
export const StorageApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the storages that can keep portal backups. The storage of the saved backup schedule is `current`, with  its keys from the schedule. If no schedule exists or it uses no third-party storage, no entry is `current`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the installation is not self-hosted and offers no backup, the call also returns 403. The call is  read-only. It does not show where the portal keeps its data. To change that storage, use  `PUT api/2.0/settings/storage`.
         * @summary Get the backup storages
         * @param {boolean} [dump] Whether the schedule of the whole server is read instead of the one of the current portal. It only changes  which schedule marks an entry as `current`; the list of storages itself is the same either way, and the flag  makes sense only on a self-hosted installation.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllBackupStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-backup-storages/
         */
        getAllBackupStorages: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage/backup`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Returns the storages that can serve the static content of the portal through a CDN. The list has only the  providers of `GET api/2.0/settings/storage` that offer a CDN. Each entry shows its keys, whether the server has  them set (`isSet`), and whether the portal uses it (`current`). Keys of the current entry come from the saved  CDN settings. If no entry is `current`, the portal serves its static content itself. An empty list means that  the build has no CDN provider. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call is read-only. To select a CDN, use `PUT api/2.0/settings/storage/cdn`. To stop using  one, use `DELETE api/2.0/settings/storage/cdn`.
         * @summary Get the CDN storages
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllCdnStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-cdn-storages/
         */
        getAllCdnStorages: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage/cdn`;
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
         * Returns the third-party storages that can keep the portal data, such as Amazon S3 or Google Cloud Storage. The  built-in local storage is not in the list. If no entry is `current`, the portal keeps its data in the local  storage. Each entry shows its keys and whether the server has them set (`isSet`). Keys of the current storage  come from the saved settings. Keys of other storages come from the provider configuration and are empty if  nobody set them. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits the access  space. The call is read-only. To switch the storage, use `PUT api/2.0/settings/storage`. To return to the local  storage, use `DELETE api/2.0/settings/storage`. For the CDN and backup storages, use  `GET api/2.0/settings/storage/cdn` and `GET api/2.0/settings/storage/backup`.
         * @summary Get the portal storages
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-storages/
         */
        getAllStorages: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage`;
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
         * Returns the Amazon regions that the server knows, with their display names and partition details. The list is  built into the server, so it is the same for every portal. It changes only with a server update, so you can  cache it. Use the system name of an entry as the region in `props` of an Amazon S3 storage. This applies to  `PUT api/2.0/settings/storage`, `PUT api/2.0/settings/storage/cdn`, and a backup schedule. Pick the region from  this list. Any signed-in user can call it. The call is read-only. The list has no paging or filters.
         * @summary Get the Amazon S3 regions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAmazonS3Regions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-amazon-s3-regions/
         */
        getAmazonS3Regions: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage/s3/regions`;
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
         * Returns the progress of moving the portal data to another storage, as a percentage from 0 to 100. To start the  move, use `PUT api/2.0/settings/storage` or `DELETE api/2.0/settings/storage`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call works even if the  portal is not paid. The call is read-only. This is the call to poll. Repeat it until the value reaches 100. Then  the portal works from the new storage. If the server has no migration for the portal, the call fails with a  server error. On an installation that is not self-hosted, the call returns -1. The value does not show migration  errors. If it stops growing, check the portal state with `GET api/2.0/portal`.
         * @summary Get the storage migration progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getStorageProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-progress/
         */
        getStorageProgress: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage/progress`;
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
         * Clears the CDN settings of the portal, so the portal serves its static content itself again. The call does not  upload, move, or delete files. Files on the CDN stay there until you delete them in the provider console. After  the change reaches all services, the links that the portal builds no longer use the CDN. An open page may use  the CDN until you reload it. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call changes data and returns no body. You can repeat it. To see the current CDN, use `GET  api/2.0/settings/storage/cdn`. To select a CDN again, use `PUT api/2.0/settings/storage/cdn`. To reset the  document storage, use `DELETE api/2.0/settings/storage`.
         * @summary Reset the CDN storage settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetCdnToDefault operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-cdn-to-default/
         */
        resetCdnToDefault: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage/cdn`;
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
         * Clears the third-party storage of the portal and starts moving the portal data back to the local storage.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and returns no body. The portal stays unavailable until the move ends. Repeat  `GET api/2.0/settings/storage/progress` until it returns 100. You can repeat the call. During a move, a  repeated call starts no second move. The move copies the documents and does not delete them. The call deletes  the saved keys of the previous storage. To switch back, send them again with `PUT api/2.0/settings/storage`.  Before `POST api/2.0/settings/encryption/start`, reset the storage with this call.
         * @summary Reset the storage settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetStorageToDefault operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-storage-to-default/
         */
        resetStorageToDefault: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage`;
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
         * Selects the CDN that serves the static content of the portal and starts copying the content to it. Set `module`  to an entry of `GET api/2.0/settings/storage/cdn` and `props` to the keys of that provider. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 if the installation is not self-hosted or limits the access space. The call queues work. No  call shows its progress. The content appears on the CDN after the server copies it. You can repeat it. If  `module` is already the current CDN, the call changes nothing and returns the current settings. Otherwise, it  returns the requested CDN settings. If the provider of `module` is not set on the server (`isSet` is false), the  call returns 400. The call does not move documents. To move them, use `PUT api/2.0/settings/storage`.
         * @summary Update the CDN storage
         * @param {StorageRequestDto} [storageRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateCdnStorage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-cdn-storage/
         */
        updateCdnStorage: async (storageRequestDto?: StorageRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage/cdn`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(storageRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Switches the portal to another storage and starts moving the portal data to it. Set `module` to an entry of  `GET api/2.0/settings/storage` and `props` to the keys of that provider. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403 if  the installation is not self-hosted or limits the access space. The call queues work. The portal stays  unavailable until the move ends. Repeat `GET api/2.0/settings/storage/progress` until it returns 100. Do not  send another switch during a move. If `module` is already the current storage, the call changes nothing and  returns the current settings. Otherwise, it returns the requested settings, not the state of the move. If the  provider of `module` is not set on the server (`isSet` is false), the call returns 400. To return to the local  storage, use `DELETE api/2.0/settings/storage`. To select a CDN, use `PUT api/2.0/settings/storage/cdn`.
         * @summary Switch the portal storage
         * @param {StorageRequestDto} [storageRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateStorage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-storage/
         */
        updateStorage: async (storageRequestDto?: StorageRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/storage`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(storageRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * StorageApi - functional programming interface
 * @export
 */
export const StorageApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = StorageApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the storages that can keep portal backups. The storage of the saved backup schedule is `current`, with  its keys from the schedule. If no schedule exists or it uses no third-party storage, no entry is `current`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the installation is not self-hosted and offers no backup, the call also returns 403. The call is  read-only. It does not show where the portal keeps its data. To change that storage, use  `PUT api/2.0/settings/storage`.
         * @summary Get the backup storages
         * @param {boolean} [dump] Whether the schedule of the whole server is read instead of the one of the current portal. It only changes  which schedule marks an entry as `current`; the list of storages itself is the same either way, and the flag  makes sense only on a self-hosted installation.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllBackupStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-backup-storages/
         */
        async getAllBackupStorages(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StorageArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllBackupStorages(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.getAllBackupStorages']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the storages that can serve the static content of the portal through a CDN. The list has only the  providers of `GET api/2.0/settings/storage` that offer a CDN. Each entry shows its keys, whether the server has  them set (`isSet`), and whether the portal uses it (`current`). Keys of the current entry come from the saved  CDN settings. If no entry is `current`, the portal serves its static content itself. An empty list means that  the build has no CDN provider. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call is read-only. To select a CDN, use `PUT api/2.0/settings/storage/cdn`. To stop using  one, use `DELETE api/2.0/settings/storage/cdn`.
         * @summary Get the CDN storages
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllCdnStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-cdn-storages/
         */
        async getAllCdnStorages(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StorageArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllCdnStorages(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.getAllCdnStorages']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the third-party storages that can keep the portal data, such as Amazon S3 or Google Cloud Storage. The  built-in local storage is not in the list. If no entry is `current`, the portal keeps its data in the local  storage. Each entry shows its keys and whether the server has them set (`isSet`). Keys of the current storage  come from the saved settings. Keys of other storages come from the provider configuration and are empty if  nobody set them. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits the access  space. The call is read-only. To switch the storage, use `PUT api/2.0/settings/storage`. To return to the local  storage, use `DELETE api/2.0/settings/storage`. For the CDN and backup storages, use  `GET api/2.0/settings/storage/cdn` and `GET api/2.0/settings/storage/backup`.
         * @summary Get the portal storages
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-storages/
         */
        async getAllStorages(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StorageArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllStorages(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.getAllStorages']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the Amazon regions that the server knows, with their display names and partition details. The list is  built into the server, so it is the same for every portal. It changes only with a server update, so you can  cache it. Use the system name of an entry as the region in `props` of an Amazon S3 storage. This applies to  `PUT api/2.0/settings/storage`, `PUT api/2.0/settings/storage/cdn`, and a backup schedule. Pick the region from  this list. Any signed-in user can call it. The call is read-only. The list has no paging or filters.
         * @summary Get the Amazon S3 regions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAmazonS3Regions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-amazon-s3-regions/
         */
        async getAmazonS3Regions(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AmazonS3RegionArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAmazonS3Regions(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.getAmazonS3Regions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the progress of moving the portal data to another storage, as a percentage from 0 to 100. To start the  move, use `PUT api/2.0/settings/storage` or `DELETE api/2.0/settings/storage`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call works even if the  portal is not paid. The call is read-only. This is the call to poll. Repeat it until the value reaches 100. Then  the portal works from the new storage. If the server has no migration for the portal, the call fails with a  server error. On an installation that is not self-hosted, the call returns -1. The value does not show migration  errors. If it stops growing, check the portal state with `GET api/2.0/portal`.
         * @summary Get the storage migration progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getStorageProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-progress/
         */
        async getStorageProgress(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DoubleWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getStorageProgress(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.getStorageProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Clears the CDN settings of the portal, so the portal serves its static content itself again. The call does not  upload, move, or delete files. Files on the CDN stay there until you delete them in the provider console. After  the change reaches all services, the links that the portal builds no longer use the CDN. An open page may use  the CDN until you reload it. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call changes data and returns no body. You can repeat it. To see the current CDN, use `GET  api/2.0/settings/storage/cdn`. To select a CDN again, use `PUT api/2.0/settings/storage/cdn`. To reset the  document storage, use `DELETE api/2.0/settings/storage`.
         * @summary Reset the CDN storage settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetCdnToDefault operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-cdn-to-default/
         */
        async resetCdnToDefault(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resetCdnToDefault(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.resetCdnToDefault']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Clears the third-party storage of the portal and starts moving the portal data back to the local storage.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and returns no body. The portal stays unavailable until the move ends. Repeat  `GET api/2.0/settings/storage/progress` until it returns 100. You can repeat the call. During a move, a  repeated call starts no second move. The move copies the documents and does not delete them. The call deletes  the saved keys of the previous storage. To switch back, send them again with `PUT api/2.0/settings/storage`.  Before `POST api/2.0/settings/encryption/start`, reset the storage with this call.
         * @summary Reset the storage settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetStorageToDefault operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-storage-to-default/
         */
        async resetStorageToDefault(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resetStorageToDefault(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.resetStorageToDefault']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Selects the CDN that serves the static content of the portal and starts copying the content to it. Set `module`  to an entry of `GET api/2.0/settings/storage/cdn` and `props` to the keys of that provider. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 if the installation is not self-hosted or limits the access space. The call queues work. No  call shows its progress. The content appears on the CDN after the server copies it. You can repeat it. If  `module` is already the current CDN, the call changes nothing and returns the current settings. Otherwise, it  returns the requested CDN settings. If the provider of `module` is not set on the server (`isSet` is false), the  call returns 400. The call does not move documents. To move them, use `PUT api/2.0/settings/storage`.
         * @summary Update the CDN storage
         * @param {StorageRequestDto} [storageRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateCdnStorage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-cdn-storage/
         */
        async updateCdnStorage(storageRequestDto?: StorageRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StorageSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateCdnStorage(storageRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.updateCdnStorage']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Switches the portal to another storage and starts moving the portal data to it. Set `module` to an entry of  `GET api/2.0/settings/storage` and `props` to the keys of that provider. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403 if  the installation is not self-hosted or limits the access space. The call queues work. The portal stays  unavailable until the move ends. Repeat `GET api/2.0/settings/storage/progress` until it returns 100. Do not  send another switch during a move. If `module` is already the current storage, the call changes nothing and  returns the current settings. Otherwise, it returns the requested settings, not the state of the move. If the  provider of `module` is not set on the server (`isSet` is false), the call returns 400. To return to the local  storage, use `DELETE api/2.0/settings/storage`. To select a CDN, use `PUT api/2.0/settings/storage/cdn`.
         * @summary Switch the portal storage
         * @param {StorageRequestDto} [storageRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateStorage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-storage/
         */
        async updateStorage(storageRequestDto?: StorageRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StorageSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateStorage(storageRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.updateStorage']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * StorageApi - factory interface
 * @export
 */
export const StorageApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = StorageApiFp(configuration)
    return {
        /**
         * Returns the storages that can keep portal backups. The storage of the saved backup schedule is `current`, with  its keys from the schedule. If no schedule exists or it uses no third-party storage, no entry is `current`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the installation is not self-hosted and offers no backup, the call also returns 403. The call is  read-only. It does not show where the portal keeps its data. To change that storage, use  `PUT api/2.0/settings/storage`.
         * @summary Get the backup storages
         * @param {StorageApiGetAllBackupStoragesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllBackupStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-backup-storages/
         * @throws {RequiredError}
         */
        getAllBackupStorages(requestParameters: StorageApiGetAllBackupStoragesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StorageArrayWrapper> {
            return localVarFp.getAllBackupStorages(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the storages that can serve the static content of the portal through a CDN. The list has only the  providers of `GET api/2.0/settings/storage` that offer a CDN. Each entry shows its keys, whether the server has  them set (`isSet`), and whether the portal uses it (`current`). Keys of the current entry come from the saved  CDN settings. If no entry is `current`, the portal serves its static content itself. An empty list means that  the build has no CDN provider. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call is read-only. To select a CDN, use `PUT api/2.0/settings/storage/cdn`. To stop using  one, use `DELETE api/2.0/settings/storage/cdn`.
         * @summary Get the CDN storages
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllCdnStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-cdn-storages/
         * @throws {RequiredError}
         */
        getAllCdnStorages(options?: RawAxiosRequestConfig): AxiosPromise<StorageArrayWrapper> {
            return localVarFp.getAllCdnStorages(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the third-party storages that can keep the portal data, such as Amazon S3 or Google Cloud Storage. The  built-in local storage is not in the list. If no entry is `current`, the portal keeps its data in the local  storage. Each entry shows its keys and whether the server has them set (`isSet`). Keys of the current storage  come from the saved settings. Keys of other storages come from the provider configuration and are empty if  nobody set them. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits the access  space. The call is read-only. To switch the storage, use `PUT api/2.0/settings/storage`. To return to the local  storage, use `DELETE api/2.0/settings/storage`. For the CDN and backup storages, use  `GET api/2.0/settings/storage/cdn` and `GET api/2.0/settings/storage/backup`.
         * @summary Get the portal storages
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllStorages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-storages/
         * @throws {RequiredError}
         */
        getAllStorages(options?: RawAxiosRequestConfig): AxiosPromise<StorageArrayWrapper> {
            return localVarFp.getAllStorages(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the Amazon regions that the server knows, with their display names and partition details. The list is  built into the server, so it is the same for every portal. It changes only with a server update, so you can  cache it. Use the system name of an entry as the region in `props` of an Amazon S3 storage. This applies to  `PUT api/2.0/settings/storage`, `PUT api/2.0/settings/storage/cdn`, and a backup schedule. Pick the region from  this list. Any signed-in user can call it. The call is read-only. The list has no paging or filters.
         * @summary Get the Amazon S3 regions
         * @param {*} [options] Override http request option.
         * REST API Reference for getAmazonS3Regions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-amazon-s3-regions/
         * @throws {RequiredError}
         */
        getAmazonS3Regions(options?: RawAxiosRequestConfig): AxiosPromise<AmazonS3RegionArrayWrapper> {
            return localVarFp.getAmazonS3Regions(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the progress of moving the portal data to another storage, as a percentage from 0 to 100. To start the  move, use `PUT api/2.0/settings/storage` or `DELETE api/2.0/settings/storage`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call works even if the  portal is not paid. The call is read-only. This is the call to poll. Repeat it until the value reaches 100. Then  the portal works from the new storage. If the server has no migration for the portal, the call fails with a  server error. On an installation that is not self-hosted, the call returns -1. The value does not show migration  errors. If it stops growing, check the portal state with `GET api/2.0/portal`.
         * @summary Get the storage migration progress
         * @param {*} [options] Override http request option.
         * REST API Reference for getStorageProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-progress/
         * @throws {RequiredError}
         */
        getStorageProgress(options?: RawAxiosRequestConfig): AxiosPromise<DoubleWrapper> {
            return localVarFp.getStorageProgress(options).then((request) => request(axios, basePath));
        },
        /**
         * Clears the CDN settings of the portal, so the portal serves its static content itself again. The call does not  upload, move, or delete files. Files on the CDN stay there until you delete them in the provider console. After  the change reaches all services, the links that the portal builds no longer use the CDN. An open page may use  the CDN until you reload it. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call changes data and returns no body. You can repeat it. To see the current CDN, use `GET  api/2.0/settings/storage/cdn`. To select a CDN again, use `PUT api/2.0/settings/storage/cdn`. To reset the  document storage, use `DELETE api/2.0/settings/storage`.
         * @summary Reset the CDN storage settings
         * @param {*} [options] Override http request option.
         * REST API Reference for resetCdnToDefault operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-cdn-to-default/
         * @throws {RequiredError}
         */
        resetCdnToDefault(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.resetCdnToDefault(options).then((request) => request(axios, basePath));
        },
        /**
         * Clears the third-party storage of the portal and starts moving the portal data back to the local storage.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and returns no body. The portal stays unavailable until the move ends. Repeat  `GET api/2.0/settings/storage/progress` until it returns 100. You can repeat the call. During a move, a  repeated call starts no second move. The move copies the documents and does not delete them. The call deletes  the saved keys of the previous storage. To switch back, send them again with `PUT api/2.0/settings/storage`.  Before `POST api/2.0/settings/encryption/start`, reset the storage with this call.
         * @summary Reset the storage settings
         * @param {*} [options] Override http request option.
         * REST API Reference for resetStorageToDefault operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-storage-to-default/
         * @throws {RequiredError}
         */
        resetStorageToDefault(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.resetStorageToDefault(options).then((request) => request(axios, basePath));
        },
        /**
         * Selects the CDN that serves the static content of the portal and starts copying the content to it. Set `module`  to an entry of `GET api/2.0/settings/storage/cdn` and `props` to the keys of that provider. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 if the installation is not self-hosted or limits the access space. The call queues work. No  call shows its progress. The content appears on the CDN after the server copies it. You can repeat it. If  `module` is already the current CDN, the call changes nothing and returns the current settings. Otherwise, it  returns the requested CDN settings. If the provider of `module` is not set on the server (`isSet` is false), the  call returns 400. The call does not move documents. To move them, use `PUT api/2.0/settings/storage`.
         * @summary Update the CDN storage
         * @param {StorageApiUpdateCdnStorageRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateCdnStorage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-cdn-storage/
         * @throws {RequiredError}
         */
        updateCdnStorage(requestParameters: StorageApiUpdateCdnStorageRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StorageSettingsWrapper> {
            return localVarFp.updateCdnStorage(requestParameters.storageRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Switches the portal to another storage and starts moving the portal data to it. Set `module` to an entry of  `GET api/2.0/settings/storage` and `props` to the keys of that provider. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403 if  the installation is not self-hosted or limits the access space. The call queues work. The portal stays  unavailable until the move ends. Repeat `GET api/2.0/settings/storage/progress` until it returns 100. Do not  send another switch during a move. If `module` is already the current storage, the call changes nothing and  returns the current settings. Otherwise, it returns the requested settings, not the state of the move. If the  provider of `module` is not set on the server (`isSet` is false), the call returns 400. To return to the local  storage, use `DELETE api/2.0/settings/storage`. To select a CDN, use `PUT api/2.0/settings/storage/cdn`.
         * @summary Switch the portal storage
         * @param {StorageApiUpdateStorageRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateStorage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-storage/
         * @throws {RequiredError}
         */
        updateStorage(requestParameters: StorageApiUpdateStorageRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StorageSettingsWrapper> {
            return localVarFp.updateStorage(requestParameters.storageRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getAllBackupStorages operation in StorageApi.
 * @export
 * @interface StorageApiGetAllBackupStoragesRequest
 */
export interface StorageApiGetAllBackupStoragesRequest {
    /**
     * Whether the schedule of the whole server is read instead of the one of the current portal. It only changes  which schedule marks an entry as `current`; the list of storages itself is the same either way, and the flag  makes sense only on a self-hosted installation.
     * @type {boolean}
     * @memberof StorageApiGetAllBackupStorages
     */
    readonly dump?: boolean
}

/**
 * Request parameters for updateCdnStorage operation in StorageApi.
 * @export
 * @interface StorageApiUpdateCdnStorageRequest
 */
export interface StorageApiUpdateCdnStorageRequest {
    /**
     * 
     * @type {StorageRequestDto}
     * @memberof StorageApiUpdateCdnStorage
     */
    readonly storageRequestDto?: StorageRequestDto
}

/**
 * Request parameters for updateStorage operation in StorageApi.
 * @export
 * @interface StorageApiUpdateStorageRequest
 */
export interface StorageApiUpdateStorageRequest {
    /**
     * 
     * @type {StorageRequestDto}
     * @memberof StorageApiUpdateStorage
     */
    readonly storageRequestDto?: StorageRequestDto
}

/**
 * StorageApi - object-oriented interface
 * @export
 * @class StorageApi
 * @extends {BaseAPI}
 */
export class StorageApi extends BaseAPI {
    /**
     * Returns the storages that can keep portal backups. The storage of the saved backup schedule is `current`, with  its keys from the schedule. If no schedule exists or it uses no third-party storage, no entry is `current`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the installation is not self-hosted and offers no backup, the call also returns 403. The call is  read-only. It does not show where the portal keeps its data. To change that storage, use  `PUT api/2.0/settings/storage`.
     * @summary Get the backup storages
     * @param {SettingsStorageApiGetAllBackupStoragesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public getAllBackupStorages(requestParameters: StorageApiGetAllBackupStoragesRequest = {}, options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).getAllBackupStorages(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the storages that can serve the static content of the portal through a CDN. The list has only the  providers of `GET api/2.0/settings/storage` that offer a CDN. Each entry shows its keys, whether the server has  them set (`isSet`), and whether the portal uses it (`current`). Keys of the current entry come from the saved  CDN settings. If no entry is `current`, the portal serves its static content itself. An empty list means that  the build has no CDN provider. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call is read-only. To select a CDN, use `PUT api/2.0/settings/storage/cdn`. To stop using  one, use `DELETE api/2.0/settings/storage/cdn`.
     * @summary Get the CDN storages
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public getAllCdnStorages(options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).getAllCdnStorages(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the third-party storages that can keep the portal data, such as Amazon S3 or Google Cloud Storage. The  built-in local storage is not in the list. If no entry is `current`, the portal keeps its data in the local  storage. Each entry shows its keys and whether the server has them set (`isSet`). Keys of the current storage  come from the saved settings. Keys of other storages come from the provider configuration and are empty if  nobody set them. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits the access  space. The call is read-only. To switch the storage, use `PUT api/2.0/settings/storage`. To return to the local  storage, use `DELETE api/2.0/settings/storage`. For the CDN and backup storages, use  `GET api/2.0/settings/storage/cdn` and `GET api/2.0/settings/storage/backup`.
     * @summary Get the portal storages
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public getAllStorages(options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).getAllStorages(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the Amazon regions that the server knows, with their display names and partition details. The list is  built into the server, so it is the same for every portal. It changes only with a server update, so you can  cache it. Use the system name of an entry as the region in `props` of an Amazon S3 storage. This applies to  `PUT api/2.0/settings/storage`, `PUT api/2.0/settings/storage/cdn`, and a backup schedule. Pick the region from  this list. Any signed-in user can call it. The call is read-only. The list has no paging or filters.
     * @summary Get the Amazon S3 regions
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public getAmazonS3Regions(options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).getAmazonS3Regions(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the progress of moving the portal data to another storage, as a percentage from 0 to 100. To start the  move, use `PUT api/2.0/settings/storage` or `DELETE api/2.0/settings/storage`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call works even if the  portal is not paid. The call is read-only. This is the call to poll. Repeat it until the value reaches 100. Then  the portal works from the new storage. If the server has no migration for the portal, the call fails with a  server error. On an installation that is not self-hosted, the call returns -1. The value does not show migration  errors. If it stops growing, check the portal state with `GET api/2.0/portal`.
     * @summary Get the storage migration progress
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public getStorageProgress(options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).getStorageProgress(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Clears the CDN settings of the portal, so the portal serves its static content itself again. The call does not  upload, move, or delete files. Files on the CDN stay there until you delete them in the provider console. After  the change reaches all services, the links that the portal builds no longer use the CDN. An open page may use  the CDN until you reload it. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call also returns 403 if the installation is not self-hosted or limits  the access space. The call changes data and returns no body. You can repeat it. To see the current CDN, use `GET  api/2.0/settings/storage/cdn`. To select a CDN again, use `PUT api/2.0/settings/storage/cdn`. To reset the  document storage, use `DELETE api/2.0/settings/storage`.
     * @summary Reset the CDN storage settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public resetCdnToDefault(options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).resetCdnToDefault(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Clears the third-party storage of the portal and starts moving the portal data back to the local storage.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and returns no body. The portal stays unavailable until the move ends. Repeat  `GET api/2.0/settings/storage/progress` until it returns 100. You can repeat the call. During a move, a  repeated call starts no second move. The move copies the documents and does not delete them. The call deletes  the saved keys of the previous storage. To switch back, send them again with `PUT api/2.0/settings/storage`.  Before `POST api/2.0/settings/encryption/start`, reset the storage with this call.
     * @summary Reset the storage settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public resetStorageToDefault(options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).resetStorageToDefault(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Selects the CDN that serves the static content of the portal and starts copying the content to it. Set `module`  to an entry of `GET api/2.0/settings/storage/cdn` and `props` to the keys of that provider. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 if the installation is not self-hosted or limits the access space. The call queues work. No  call shows its progress. The content appears on the CDN after the server copies it. You can repeat it. If  `module` is already the current CDN, the call changes nothing and returns the current settings. Otherwise, it  returns the requested CDN settings. If the provider of `module` is not set on the server (`isSet` is false), the  call returns 400. The call does not move documents. To move them, use `PUT api/2.0/settings/storage`.
     * @summary Update the CDN storage
     * @param {SettingsStorageApiUpdateCdnStorageRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public updateCdnStorage(requestParameters: StorageApiUpdateCdnStorageRequest = {}, options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).updateCdnStorage(requestParameters.storageRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Switches the portal to another storage and starts moving the portal data to it. Set `module` to an entry of  `GET api/2.0/settings/storage` and `props` to the keys of that provider. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403 if  the installation is not self-hosted or limits the access space. The call queues work. The portal stays  unavailable until the move ends. Repeat `GET api/2.0/settings/storage/progress` until it returns 100. Do not  send another switch during a move. If `module` is already the current storage, the call changes nothing and  returns the current settings. Otherwise, it returns the requested settings, not the state of the move. If the  provider of `module` is not set on the server (`isSet` is false), the call returns 400. To return to the local  storage, use `DELETE api/2.0/settings/storage`. To select a CDN, use `PUT api/2.0/settings/storage/cdn`.
     * @summary Switch the portal storage
     * @param {SettingsStorageApiUpdateStorageRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof StorageApi
     */
    public updateStorage(requestParameters: StorageApiUpdateStorageRequest = {}, options?: RawAxiosRequestConfig) {
        return StorageApiFp(this.configuration).updateStorage(requestParameters.storageRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

