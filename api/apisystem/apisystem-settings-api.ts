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
import type { DomainCheckResponseDto } from '../../models';
// @ts-ignore
import type { DomainModel } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { PortalSettingResponseDto } from '../../models';
// @ts-ignore
import type { SettingsModel } from '../../models';
/**
 * APISystemSettingsApi - axios parameter creator
 * @export
 */
export const APISystemSettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Checks whether a host name points to this server.  The call resolves `hostName` through DNS and compares the addresses with the addresses of the server.  It returns `value` as true if any address matches. If a lookup fails, `value` is false.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The call is read-only. The call returns 400 if the body cannot be read.  It also returns 400 if `hostName` is empty, too long, or not a DNS host name.
         * @summary Check the domain name
         * @param {DomainModel} [domainModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkApiSystemDomain operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-api-system-domain/
         */
        checkApiSystemDomain: async (domainModel?: DomainModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/settings/checkdomain`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(domainModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the stored value of one portal setting by its `key`. Name the portal by `portalName` or `tenantId`.  A `tenantId` of -1 means the whole installation. Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call is read-only. If the setting is not stored, the answer has no `settings` field.  The call returns 400 if `portalName` or `key` is too long, or no portal is named or found.  It also returns 400 if `key` is empty.
         * @summary Get settings
         * @param {string} [portalName] The portal name.
         * @param {number} [tenantId] The tenant ID.
         * @param {string} [key] The settings parameter key.
         * @param {string} [value] The settings parameter value.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getApiSystemSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-api-system-settings/
         */
        getApiSystemSettings: async (portalName?: string, tenantId?: number, key?: string, value?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/settings/get`;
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

            if (portalName !== undefined) {
                localVarQueryParameter['portalName'] = portalName;
            }

            if (tenantId !== undefined) {
                localVarQueryParameter['tenantId'] = tenantId;
            }

            if (key !== undefined) {
                localVarQueryParameter['key'] = key;
            }

            if (value !== undefined) {
                localVarQueryParameter['value'] = value;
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
         * Saves the value of one portal setting by its `key` and returns the saved value.  Name the portal by `portalName` or `tenantId`. A `tenantId` of -1 means the whole installation.  Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call replaces the stored value, and you can repeat it with the same body.  The call returns 400 if the body cannot be read, or `portalName` or `key` is too long.  It also returns 400 if no portal is named or found, or `key` or `value` is empty.  It also returns 400 if `key` is `BaseDomain` and `value` is not a DNS host name.
         * @summary Save settings
         * @param {SettingsModel} [settingsModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveApiSystemSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-api-system-settings/
         */
        saveApiSystemSettings: async (settingsModel?: SettingsModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/settings/save`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(settingsModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * APISystemSettingsApi - functional programming interface
 * @export
 */
export const APISystemSettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = APISystemSettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Checks whether a host name points to this server.  The call resolves `hostName` through DNS and compares the addresses with the addresses of the server.  It returns `value` as true if any address matches. If a lookup fails, `value` is false.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The call is read-only. The call returns 400 if the body cannot be read.  It also returns 400 if `hostName` is empty, too long, or not a DNS host name.
         * @summary Check the domain name
         * @param {DomainModel} [domainModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkApiSystemDomain operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-api-system-domain/
         */
        async checkApiSystemDomain(domainModel?: DomainModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DomainCheckResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkApiSystemDomain(domainModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['APISystemSettingsApi.checkApiSystemDomain']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the stored value of one portal setting by its `key`. Name the portal by `portalName` or `tenantId`.  A `tenantId` of -1 means the whole installation. Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call is read-only. If the setting is not stored, the answer has no `settings` field.  The call returns 400 if `portalName` or `key` is too long, or no portal is named or found.  It also returns 400 if `key` is empty.
         * @summary Get settings
         * @param {string} [portalName] The portal name.
         * @param {number} [tenantId] The tenant ID.
         * @param {string} [key] The settings parameter key.
         * @param {string} [value] The settings parameter value.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getApiSystemSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-api-system-settings/
         */
        async getApiSystemSettings(portalName?: string, tenantId?: number, key?: string, value?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalSettingResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getApiSystemSettings(portalName, tenantId, key, value, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['APISystemSettingsApi.getApiSystemSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Saves the value of one portal setting by its `key` and returns the saved value.  Name the portal by `portalName` or `tenantId`. A `tenantId` of -1 means the whole installation.  Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call replaces the stored value, and you can repeat it with the same body.  The call returns 400 if the body cannot be read, or `portalName` or `key` is too long.  It also returns 400 if no portal is named or found, or `key` or `value` is empty.  It also returns 400 if `key` is `BaseDomain` and `value` is not a DNS host name.
         * @summary Save settings
         * @param {SettingsModel} [settingsModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveApiSystemSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-api-system-settings/
         */
        async saveApiSystemSettings(settingsModel?: SettingsModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalSettingResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveApiSystemSettings(settingsModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['APISystemSettingsApi.saveApiSystemSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * APISystemSettingsApi - factory interface
 * @export
 */
export const APISystemSettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = APISystemSettingsApiFp(configuration)
    return {
        /**
         * Checks whether a host name points to this server.  The call resolves `hostName` through DNS and compares the addresses with the addresses of the server.  It returns `value` as true if any address matches. If a lookup fails, `value` is false.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The call is read-only. The call returns 400 if the body cannot be read.  It also returns 400 if `hostName` is empty, too long, or not a DNS host name.
         * @summary Check the domain name
         * @param {APISystemSettingsApiCheckApiSystemDomainRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkApiSystemDomain operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-api-system-domain/
         * @throws {RequiredError}
         */
        checkApiSystemDomain(requestParameters: APISystemSettingsApiCheckApiSystemDomainRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DomainCheckResponseDto> {
            return localVarFp.checkApiSystemDomain(requestParameters.domainModel, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the stored value of one portal setting by its `key`. Name the portal by `portalName` or `tenantId`.  A `tenantId` of -1 means the whole installation. Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call is read-only. If the setting is not stored, the answer has no `settings` field.  The call returns 400 if `portalName` or `key` is too long, or no portal is named or found.  It also returns 400 if `key` is empty.
         * @summary Get settings
         * @param {APISystemSettingsApiGetApiSystemSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getApiSystemSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-api-system-settings/
         * @throws {RequiredError}
         */
        getApiSystemSettings(requestParameters: APISystemSettingsApiGetApiSystemSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalSettingResponseDto> {
            return localVarFp.getApiSystemSettings(requestParameters.portalName, requestParameters.tenantId, requestParameters.key, requestParameters.value, options).then((request) => request(axios, basePath));
        },
        /**
         * Saves the value of one portal setting by its `key` and returns the saved value.  Name the portal by `portalName` or `tenantId`. A `tenantId` of -1 means the whole installation.  Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call replaces the stored value, and you can repeat it with the same body.  The call returns 400 if the body cannot be read, or `portalName` or `key` is too long.  It also returns 400 if no portal is named or found, or `key` or `value` is empty.  It also returns 400 if `key` is `BaseDomain` and `value` is not a DNS host name.
         * @summary Save settings
         * @param {APISystemSettingsApiSaveApiSystemSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveApiSystemSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-api-system-settings/
         * @throws {RequiredError}
         */
        saveApiSystemSettings(requestParameters: APISystemSettingsApiSaveApiSystemSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalSettingResponseDto> {
            return localVarFp.saveApiSystemSettings(requestParameters.settingsModel, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for checkApiSystemDomain operation in APISystemSettingsApi.
 * @export
 * @interface APISystemSettingsApiCheckApiSystemDomainRequest
 */
export interface APISystemSettingsApiCheckApiSystemDomainRequest {
    /**
     * 
     * @type {DomainModel}
     * @memberof APISystemSettingsApiCheckApiSystemDomain
     */
    readonly domainModel?: DomainModel
}

/**
 * Request parameters for getApiSystemSettings operation in APISystemSettingsApi.
 * @export
 * @interface APISystemSettingsApiGetApiSystemSettingsRequest
 */
export interface APISystemSettingsApiGetApiSystemSettingsRequest {
    /**
     * The portal name.
     * @type {string}
     * @memberof APISystemSettingsApiGetApiSystemSettings
     */
    readonly portalName?: string

    /**
     * The tenant ID.
     * @type {number}
     * @memberof APISystemSettingsApiGetApiSystemSettings
     */
    readonly tenantId?: number

    /**
     * The settings parameter key.
     * @type {string}
     * @memberof APISystemSettingsApiGetApiSystemSettings
     */
    readonly key?: string

    /**
     * The settings parameter value.
     * @type {string}
     * @memberof APISystemSettingsApiGetApiSystemSettings
     */
    readonly value?: string
}

/**
 * Request parameters for saveApiSystemSettings operation in APISystemSettingsApi.
 * @export
 * @interface APISystemSettingsApiSaveApiSystemSettingsRequest
 */
export interface APISystemSettingsApiSaveApiSystemSettingsRequest {
    /**
     * 
     * @type {SettingsModel}
     * @memberof APISystemSettingsApiSaveApiSystemSettings
     */
    readonly settingsModel?: SettingsModel
}

/**
 * APISystemSettingsApi - object-oriented interface
 * @export
 * @class APISystemSettingsApi
 * @extends {BaseAPI}
 */
export class APISystemSettingsApi extends BaseAPI {
    /**
     * Checks whether a host name points to this server.  The call resolves `hostName` through DNS and compares the addresses with the addresses of the server.  It returns `value` as true if any address matches. If a lookup fails, `value` is false.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The call is read-only. The call returns 400 if the body cannot be read.  It also returns 400 if `hostName` is empty, too long, or not a DNS host name.
     * @summary Check the domain name
     * @param {APISystemSettingsApiCheckApiSystemDomainRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof APISystemSettingsApi
     */
    public checkApiSystemDomain(requestParameters: APISystemSettingsApiCheckApiSystemDomainRequest = {}, options?: RawAxiosRequestConfig) {
        return APISystemSettingsApiFp(this.configuration).checkApiSystemDomain(requestParameters.domainModel, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the stored value of one portal setting by its `key`. Name the portal by `portalName` or `tenantId`.  A `tenantId` of -1 means the whole installation. Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call is read-only. If the setting is not stored, the answer has no `settings` field.  The call returns 400 if `portalName` or `key` is too long, or no portal is named or found.  It also returns 400 if `key` is empty.
     * @summary Get settings
     * @param {APISystemSettingsApiGetApiSystemSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof APISystemSettingsApi
     */
    public getApiSystemSettings(requestParameters: APISystemSettingsApiGetApiSystemSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return APISystemSettingsApiFp(this.configuration).getApiSystemSettings(requestParameters.portalName, requestParameters.tenantId, requestParameters.key, requestParameters.value, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Saves the value of one portal setting by its `key` and returns the saved value.  Name the portal by `portalName` or `tenantId`. A `tenantId` of -1 means the whole installation.  Otherwise, `portalName` wins over `tenantId`.  The call works on a server installation only. On other installations it returns 403.  Requires a DocSpace admin of the portal at the request address, or a request signed with the machine key.  Other callers get 401. The portal you name can be a different one.  The call replaces the stored value, and you can repeat it with the same body.  The call returns 400 if the body cannot be read, or `portalName` or `key` is too long.  It also returns 400 if no portal is named or found, or `key` or `value` is empty.  It also returns 400 if `key` is `BaseDomain` and `value` is not a DNS host name.
     * @summary Save settings
     * @param {APISystemSettingsApiSaveApiSystemSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof APISystemSettingsApi
     */
    public saveApiSystemSettings(requestParameters: APISystemSettingsApiSaveApiSystemSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return APISystemSettingsApiFp(this.configuration).saveApiSystemSettings(requestParameters.settingsModel, options).then((request) => request(this.axios, this.basePath));
    }
}

