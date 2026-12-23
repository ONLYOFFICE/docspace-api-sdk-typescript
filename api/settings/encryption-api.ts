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
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { DoubleNullableWrapper } from '../../models';
// @ts-ignore
import type { EncryptionSettingsWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StorageEncryptionRequestDto } from '../../models';
/**
 * EncryptionApi - axios parameter creator
 * @export
 */
export const EncryptionApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the progress of the encryption or decryption run of the installation storage, as a percentage from 0  to 100. To start a run, use `POST api/2.0/settings/encryption/start`. To see its direction, use  `GET api/2.0/settings/encryption/settings`. Any signed-in user can call it. The call is read-only. This is the  call to poll. Repeat it until the value reaches 100. The server keeps the final value for one minute after the  run ends. After that, and when no run exists, the response is empty. So poll at least once a minute. In a custom  build, the call returns -1. The call returns 415 if the installation does not offer encryption or is not  self-hosted.
         * @summary Get the storage encryption progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getStorageEncryptionProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-encryption-progress/
         */
        getStorageEncryptionProgress: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/encryption/progress`;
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
         * Returns the encryption state of the installation storage and whether users get an email when a run starts. The  response never includes the encryption password. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get an empty body, not an error. The call also returns an empty  body if the installation is not self-hosted. The same happens if it has no encryption or limits the access  space. It returns an empty body on any other error too. So an empty body does not mean that encryption is off.  The call is read-only. To follow a run, use `GET api/2.0/settings/encryption/progress`. To start one, use  `POST api/2.0/settings/encryption/start`.
         * @summary Get the storage encryption settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getStorageEncryptionSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-encryption-settings/
         */
        getStorageEncryptionSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/encryption/settings`;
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
         * Starts encryption of the local storage of the installation, or decryption if the data is already encrypted. The  saved encryption state sets the direction. The run covers all portals of the installation. First, reset a  third-party storage with `DELETE api/2.0/settings/storage` and a CDN with `DELETE api/2.0/settings/storage/cdn`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and deletes the backup schedules of all portals. Every portal stays unavailable until the run ends.  Repeat `GET api/2.0/settings/encryption/progress` until it returns 100. During a run, a repeated call returns  403. After the run, a repeated call starts the opposite run. The server generates the password and never  returns it. To email every user before the portals go down, set `notifyUsers` to true. The call returns `true`  when the run is queued. In a custom build, it returns `false` and starts nothing. The call returns 415 if the  installation does not offer encryption. It also returns 415 if the current portal uses a third-party storage  or CDN. If a backup of any portal is running, the call returns 409. If the portal is not paid, the call returns  402.
         * @summary Start the storage encryption
         * @param {StorageEncryptionRequestDto} [storageEncryptionRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startStorageEncryption operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-storage-encryption/
         */
        startStorageEncryption: async (storageEncryptionRequestDto?: StorageEncryptionRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/encryption/start`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(storageEncryptionRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * EncryptionApi - functional programming interface
 * @export
 */
export const EncryptionApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = EncryptionApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the progress of the encryption or decryption run of the installation storage, as a percentage from 0  to 100. To start a run, use `POST api/2.0/settings/encryption/start`. To see its direction, use  `GET api/2.0/settings/encryption/settings`. Any signed-in user can call it. The call is read-only. This is the  call to poll. Repeat it until the value reaches 100. The server keeps the final value for one minute after the  run ends. After that, and when no run exists, the response is empty. So poll at least once a minute. In a custom  build, the call returns -1. The call returns 415 if the installation does not offer encryption or is not  self-hosted.
         * @summary Get the storage encryption progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getStorageEncryptionProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-encryption-progress/
         */
        async getStorageEncryptionProgress(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DoubleNullableWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getStorageEncryptionProgress(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EncryptionApi.getStorageEncryptionProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the encryption state of the installation storage and whether users get an email when a run starts. The  response never includes the encryption password. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get an empty body, not an error. The call also returns an empty  body if the installation is not self-hosted. The same happens if it has no encryption or limits the access  space. It returns an empty body on any other error too. So an empty body does not mean that encryption is off.  The call is read-only. To follow a run, use `GET api/2.0/settings/encryption/progress`. To start one, use  `POST api/2.0/settings/encryption/start`.
         * @summary Get the storage encryption settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getStorageEncryptionSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-encryption-settings/
         */
        async getStorageEncryptionSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getStorageEncryptionSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EncryptionApi.getStorageEncryptionSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts encryption of the local storage of the installation, or decryption if the data is already encrypted. The  saved encryption state sets the direction. The run covers all portals of the installation. First, reset a  third-party storage with `DELETE api/2.0/settings/storage` and a CDN with `DELETE api/2.0/settings/storage/cdn`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and deletes the backup schedules of all portals. Every portal stays unavailable until the run ends.  Repeat `GET api/2.0/settings/encryption/progress` until it returns 100. During a run, a repeated call returns  403. After the run, a repeated call starts the opposite run. The server generates the password and never  returns it. To email every user before the portals go down, set `notifyUsers` to true. The call returns `true`  when the run is queued. In a custom build, it returns `false` and starts nothing. The call returns 415 if the  installation does not offer encryption. It also returns 415 if the current portal uses a third-party storage  or CDN. If a backup of any portal is running, the call returns 409. If the portal is not paid, the call returns  402.
         * @summary Start the storage encryption
         * @param {StorageEncryptionRequestDto} [storageEncryptionRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startStorageEncryption operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-storage-encryption/
         */
        async startStorageEncryption(storageEncryptionRequestDto?: StorageEncryptionRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startStorageEncryption(storageEncryptionRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EncryptionApi.startStorageEncryption']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * EncryptionApi - factory interface
 * @export
 */
export const EncryptionApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = EncryptionApiFp(configuration)
    return {
        /**
         * Returns the progress of the encryption or decryption run of the installation storage, as a percentage from 0  to 100. To start a run, use `POST api/2.0/settings/encryption/start`. To see its direction, use  `GET api/2.0/settings/encryption/settings`. Any signed-in user can call it. The call is read-only. This is the  call to poll. Repeat it until the value reaches 100. The server keeps the final value for one minute after the  run ends. After that, and when no run exists, the response is empty. So poll at least once a minute. In a custom  build, the call returns -1. The call returns 415 if the installation does not offer encryption or is not  self-hosted.
         * @summary Get the storage encryption progress
         * @param {*} [options] Override http request option.
         * REST API Reference for getStorageEncryptionProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-encryption-progress/
         * @throws {RequiredError}
         */
        getStorageEncryptionProgress(options?: RawAxiosRequestConfig): AxiosPromise<DoubleNullableWrapper> {
            return localVarFp.getStorageEncryptionProgress(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the encryption state of the installation storage and whether users get an email when a run starts. The  response never includes the encryption password. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get an empty body, not an error. The call also returns an empty  body if the installation is not self-hosted. The same happens if it has no encryption or limits the access  space. It returns an empty body on any other error too. So an empty body does not mean that encryption is off.  The call is read-only. To follow a run, use `GET api/2.0/settings/encryption/progress`. To start one, use  `POST api/2.0/settings/encryption/start`.
         * @summary Get the storage encryption settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getStorageEncryptionSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-storage-encryption-settings/
         * @throws {RequiredError}
         */
        getStorageEncryptionSettings(options?: RawAxiosRequestConfig): AxiosPromise<EncryptionSettingsWrapper> {
            return localVarFp.getStorageEncryptionSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Starts encryption of the local storage of the installation, or decryption if the data is already encrypted. The  saved encryption state sets the direction. The run covers all portals of the installation. First, reset a  third-party storage with `DELETE api/2.0/settings/storage` and a CDN with `DELETE api/2.0/settings/storage/cdn`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and deletes the backup schedules of all portals. Every portal stays unavailable until the run ends.  Repeat `GET api/2.0/settings/encryption/progress` until it returns 100. During a run, a repeated call returns  403. After the run, a repeated call starts the opposite run. The server generates the password and never  returns it. To email every user before the portals go down, set `notifyUsers` to true. The call returns `true`  when the run is queued. In a custom build, it returns `false` and starts nothing. The call returns 415 if the  installation does not offer encryption. It also returns 415 if the current portal uses a third-party storage  or CDN. If a backup of any portal is running, the call returns 409. If the portal is not paid, the call returns  402.
         * @summary Start the storage encryption
         * @param {EncryptionApiStartStorageEncryptionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startStorageEncryption operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-storage-encryption/
         * @throws {RequiredError}
         */
        startStorageEncryption(requestParameters: EncryptionApiStartStorageEncryptionRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.startStorageEncryption(requestParameters.storageEncryptionRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for startStorageEncryption operation in EncryptionApi.
 * @export
 * @interface EncryptionApiStartStorageEncryptionRequest
 */
export interface EncryptionApiStartStorageEncryptionRequest {
    /**
     * 
     * @type {StorageEncryptionRequestDto}
     * @memberof EncryptionApiStartStorageEncryption
     */
    readonly storageEncryptionRequestDto?: StorageEncryptionRequestDto
}

/**
 * EncryptionApi - object-oriented interface
 * @export
 * @class EncryptionApi
 * @extends {BaseAPI}
 */
export class EncryptionApi extends BaseAPI {
    /**
     * Returns the progress of the encryption or decryption run of the installation storage, as a percentage from 0  to 100. To start a run, use `POST api/2.0/settings/encryption/start`. To see its direction, use  `GET api/2.0/settings/encryption/settings`. Any signed-in user can call it. The call is read-only. This is the  call to poll. Repeat it until the value reaches 100. The server keeps the final value for one minute after the  run ends. After that, and when no run exists, the response is empty. So poll at least once a minute. In a custom  build, the call returns -1. The call returns 415 if the installation does not offer encryption or is not  self-hosted.
     * @summary Get the storage encryption progress
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof EncryptionApi
     */
    public getStorageEncryptionProgress(options?: RawAxiosRequestConfig) {
        return EncryptionApiFp(this.configuration).getStorageEncryptionProgress(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the encryption state of the installation storage and whether users get an email when a run starts. The  response never includes the encryption password. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get an empty body, not an error. The call also returns an empty  body if the installation is not self-hosted. The same happens if it has no encryption or limits the access  space. It returns an empty body on any other error too. So an empty body does not mean that encryption is off.  The call is read-only. To follow a run, use `GET api/2.0/settings/encryption/progress`. To start one, use  `POST api/2.0/settings/encryption/start`.
     * @summary Get the storage encryption settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof EncryptionApi
     */
    public getStorageEncryptionSettings(options?: RawAxiosRequestConfig) {
        return EncryptionApiFp(this.configuration).getStorageEncryptionSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts encryption of the local storage of the installation, or decryption if the data is already encrypted. The  saved encryption state sets the direction. The run covers all portals of the installation. First, reset a  third-party storage with `DELETE api/2.0/settings/storage` and a CDN with `DELETE api/2.0/settings/storage/cdn`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call also returns 403 if the installation is not self-hosted or limits the access space. The call  queues work and deletes the backup schedules of all portals. Every portal stays unavailable until the run ends.  Repeat `GET api/2.0/settings/encryption/progress` until it returns 100. During a run, a repeated call returns  403. After the run, a repeated call starts the opposite run. The server generates the password and never  returns it. To email every user before the portals go down, set `notifyUsers` to true. The call returns `true`  when the run is queued. In a custom build, it returns `false` and starts nothing. The call returns 415 if the  installation does not offer encryption. It also returns 415 if the current portal uses a third-party storage  or CDN. If a backup of any portal is running, the call returns 409. If the portal is not paid, the call returns  402.
     * @summary Start the storage encryption
     * @param {SettingsEncryptionApiStartStorageEncryptionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof EncryptionApi
     */
    public startStorageEncryption(requestParameters: EncryptionApiStartStorageEncryptionRequest = {}, options?: RawAxiosRequestConfig) {
        return EncryptionApiFp(this.configuration).startStorageEncryption(requestParameters.storageEncryptionRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

