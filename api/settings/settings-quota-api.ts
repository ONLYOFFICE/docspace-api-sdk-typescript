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
import type { EntityQuotaSettingsWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { QuotaSettingsRequestDto } from '../../models';
// @ts-ignore
import type { TenantQuotaSettingsRequestDto } from '../../models';
// @ts-ignore
import type { TenantQuotaSettingsWrapper } from '../../models';
/**
 * SettingsQuotaApi - axios parameter creator
 * @export
 */
export const SettingsQuotaApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the default storage quota for each user of the portal: whether it is on, and its size in bytes.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `enableQuota` is false, the portal does not apply the default size. It supports  `If-Modified-Since` with the `Last-Modified` value of the last answer. If nothing changed, it returns 304 with  an empty body.
         * @summary Get the user quota settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-quota-settings/
         */
        getUserQuotaSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/userquotasettings`;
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
         * Sets the default storage quota of the AI rooms section. It limits each AI agent, knowledge base and skill set  without a limit of its own. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. If the plan of a SaaS portal lacks the statistics feature, the call  returns 402. The call changes data. You can repeat it with the same body. If `enableQuota` is false, the  portal does not limit these rooms. A zero or negative size saves 0. It returns the saved settings, not the  usage of the rooms. The call returns 400 if `defaultQuota` is not a JSON number. A number that is not a  whole 64-bit number also returns 400. A size over the storage quota of the portal also returns 400.
         * @summary Save the AI Agent quota settings
         * @param {QuotaSettingsRequestDto} [quotaSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveAiAgentQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ai-agent-quota-settings/
         */
        saveAiAgentQuotaSettings: async (quotaSettingsRequestDto?: QuotaSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/aiagentquotasettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(quotaSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets the default storage quota for rooms of the portal, the starting limit of each new room. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. If the  plan of a SaaS portal lacks the statistics feature, the call returns 402. The call changes data. You can  repeat it with the same body. If `enableQuota` is false, the portal does not apply the size to new rooms. A  zero or negative size saves 0. It returns the saved settings, not the usage of rooms. The call returns 400 if  `defaultQuota` is not a JSON number. A number that is not a whole 64-bit number also returns 400. A size over  the storage quota of the portal also returns 400.
         * @summary Save the room quota settings
         * @param {QuotaSettingsRequestDto} [quotaSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveRoomQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-room-quota-settings/
         */
        saveRoomQuotaSettings: async (quotaSettingsRequestDto?: QuotaSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/roomquotasettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(quotaSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets or removes the storage quota of a portal on a Standalone installation. A `quota` of 0 or more turns the  limit on with that size in bytes. A negative `quota` removes the limit. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On SaaS, the call returns  402 if the plan lacks the statistics feature, and 415 otherwise. The call changes data. You can repeat it with  the same body. It returns the saved quota settings of that portal, not its usage. If the body has no  `tenantId`, the call returns 400.
         * @summary Save the tenant quota settings
         * @param {TenantQuotaSettingsRequestDto} [tenantQuotaSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setTenantQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-quota-settings/
         */
        setTenantQuotaSettings: async (tenantQuotaSettingsRequestDto?: TenantQuotaSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tenantquotasettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantQuotaSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * SettingsQuotaApi - functional programming interface
 * @export
 */
export const SettingsQuotaApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = SettingsQuotaApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the default storage quota for each user of the portal: whether it is on, and its size in bytes.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `enableQuota` is false, the portal does not apply the default size. It supports  `If-Modified-Since` with the `Last-Modified` value of the last answer. If nothing changed, it returns 304 with  an empty body.
         * @summary Get the user quota settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-quota-settings/
         */
        async getUserQuotaSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntityQuotaSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUserQuotaSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsQuotaApi.getUserQuotaSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the default storage quota of the AI rooms section. It limits each AI agent, knowledge base and skill set  without a limit of its own. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. If the plan of a SaaS portal lacks the statistics feature, the call  returns 402. The call changes data. You can repeat it with the same body. If `enableQuota` is false, the  portal does not limit these rooms. A zero or negative size saves 0. It returns the saved settings, not the  usage of the rooms. The call returns 400 if `defaultQuota` is not a JSON number. A number that is not a  whole 64-bit number also returns 400. A size over the storage quota of the portal also returns 400.
         * @summary Save the AI Agent quota settings
         * @param {QuotaSettingsRequestDto} [quotaSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveAiAgentQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ai-agent-quota-settings/
         */
        async saveAiAgentQuotaSettings(quotaSettingsRequestDto?: QuotaSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntityQuotaSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveAiAgentQuotaSettings(quotaSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsQuotaApi.saveAiAgentQuotaSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the default storage quota for rooms of the portal, the starting limit of each new room. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. If the  plan of a SaaS portal lacks the statistics feature, the call returns 402. The call changes data. You can  repeat it with the same body. If `enableQuota` is false, the portal does not apply the size to new rooms. A  zero or negative size saves 0. It returns the saved settings, not the usage of rooms. The call returns 400 if  `defaultQuota` is not a JSON number. A number that is not a whole 64-bit number also returns 400. A size over  the storage quota of the portal also returns 400.
         * @summary Save the room quota settings
         * @param {QuotaSettingsRequestDto} [quotaSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveRoomQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-room-quota-settings/
         */
        async saveRoomQuotaSettings(quotaSettingsRequestDto?: QuotaSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EntityQuotaSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveRoomQuotaSettings(quotaSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsQuotaApi.saveRoomQuotaSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets or removes the storage quota of a portal on a Standalone installation. A `quota` of 0 or more turns the  limit on with that size in bytes. A negative `quota` removes the limit. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On SaaS, the call returns  402 if the plan lacks the statistics feature, and 415 otherwise. The call changes data. You can repeat it with  the same body. It returns the saved quota settings of that portal, not its usage. If the body has no  `tenantId`, the call returns 400.
         * @summary Save the tenant quota settings
         * @param {TenantQuotaSettingsRequestDto} [tenantQuotaSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setTenantQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-quota-settings/
         */
        async setTenantQuotaSettings(tenantQuotaSettingsRequestDto?: TenantQuotaSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantQuotaSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setTenantQuotaSettings(tenantQuotaSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsQuotaApi.setTenantQuotaSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * SettingsQuotaApi - factory interface
 * @export
 */
export const SettingsQuotaApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = SettingsQuotaApiFp(configuration)
    return {
        /**
         * Returns the default storage quota for each user of the portal: whether it is on, and its size in bytes.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `enableQuota` is false, the portal does not apply the default size. It supports  `If-Modified-Since` with the `Last-Modified` value of the last answer. If nothing changed, it returns 304 with  an empty body.
         * @summary Get the user quota settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getUserQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-quota-settings/
         * @throws {RequiredError}
         */
        getUserQuotaSettings(options?: RawAxiosRequestConfig): AxiosPromise<EntityQuotaSettingsWrapper> {
            return localVarFp.getUserQuotaSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the default storage quota of the AI rooms section. It limits each AI agent, knowledge base and skill set  without a limit of its own. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. If the plan of a SaaS portal lacks the statistics feature, the call  returns 402. The call changes data. You can repeat it with the same body. If `enableQuota` is false, the  portal does not limit these rooms. A zero or negative size saves 0. It returns the saved settings, not the  usage of the rooms. The call returns 400 if `defaultQuota` is not a JSON number. A number that is not a  whole 64-bit number also returns 400. A size over the storage quota of the portal also returns 400.
         * @summary Save the AI Agent quota settings
         * @param {SettingsQuotaApiSaveAiAgentQuotaSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveAiAgentQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ai-agent-quota-settings/
         * @throws {RequiredError}
         */
        saveAiAgentQuotaSettings(requestParameters: SettingsQuotaApiSaveAiAgentQuotaSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EntityQuotaSettingsWrapper> {
            return localVarFp.saveAiAgentQuotaSettings(requestParameters.quotaSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the default storage quota for rooms of the portal, the starting limit of each new room. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. If the  plan of a SaaS portal lacks the statistics feature, the call returns 402. The call changes data. You can  repeat it with the same body. If `enableQuota` is false, the portal does not apply the size to new rooms. A  zero or negative size saves 0. It returns the saved settings, not the usage of rooms. The call returns 400 if  `defaultQuota` is not a JSON number. A number that is not a whole 64-bit number also returns 400. A size over  the storage quota of the portal also returns 400.
         * @summary Save the room quota settings
         * @param {SettingsQuotaApiSaveRoomQuotaSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveRoomQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-room-quota-settings/
         * @throws {RequiredError}
         */
        saveRoomQuotaSettings(requestParameters: SettingsQuotaApiSaveRoomQuotaSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EntityQuotaSettingsWrapper> {
            return localVarFp.saveRoomQuotaSettings(requestParameters.quotaSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets or removes the storage quota of a portal on a Standalone installation. A `quota` of 0 or more turns the  limit on with that size in bytes. A negative `quota` removes the limit. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On SaaS, the call returns  402 if the plan lacks the statistics feature, and 415 otherwise. The call changes data. You can repeat it with  the same body. It returns the saved quota settings of that portal, not its usage. If the body has no  `tenantId`, the call returns 400.
         * @summary Save the tenant quota settings
         * @param {SettingsQuotaApiSetTenantQuotaSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setTenantQuotaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-quota-settings/
         * @throws {RequiredError}
         */
        setTenantQuotaSettings(requestParameters: SettingsQuotaApiSetTenantQuotaSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TenantQuotaSettingsWrapper> {
            return localVarFp.setTenantQuotaSettings(requestParameters.tenantQuotaSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for saveAiAgentQuotaSettings operation in SettingsQuotaApi.
 * @export
 * @interface SettingsQuotaApiSaveAiAgentQuotaSettingsRequest
 */
export interface SettingsQuotaApiSaveAiAgentQuotaSettingsRequest {
    /**
     * 
     * @type {QuotaSettingsRequestDto}
     * @memberof SettingsQuotaApiSaveAiAgentQuotaSettings
     */
    readonly quotaSettingsRequestDto?: QuotaSettingsRequestDto
}

/**
 * Request parameters for saveRoomQuotaSettings operation in SettingsQuotaApi.
 * @export
 * @interface SettingsQuotaApiSaveRoomQuotaSettingsRequest
 */
export interface SettingsQuotaApiSaveRoomQuotaSettingsRequest {
    /**
     * 
     * @type {QuotaSettingsRequestDto}
     * @memberof SettingsQuotaApiSaveRoomQuotaSettings
     */
    readonly quotaSettingsRequestDto?: QuotaSettingsRequestDto
}

/**
 * Request parameters for setTenantQuotaSettings operation in SettingsQuotaApi.
 * @export
 * @interface SettingsQuotaApiSetTenantQuotaSettingsRequest
 */
export interface SettingsQuotaApiSetTenantQuotaSettingsRequest {
    /**
     * 
     * @type {TenantQuotaSettingsRequestDto}
     * @memberof SettingsQuotaApiSetTenantQuotaSettings
     */
    readonly tenantQuotaSettingsRequestDto?: TenantQuotaSettingsRequestDto
}

/**
 * SettingsQuotaApi - object-oriented interface
 * @export
 * @class SettingsQuotaApi
 * @extends {BaseAPI}
 */
export class SettingsQuotaApi extends BaseAPI {
    /**
     * Returns the default storage quota for each user of the portal: whether it is on, and its size in bytes.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `enableQuota` is false, the portal does not apply the default size. It supports  `If-Modified-Since` with the `Last-Modified` value of the last answer. If nothing changed, it returns 304 with  an empty body.
     * @summary Get the user quota settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsQuotaApi
     */
    public getUserQuotaSettings(options?: RawAxiosRequestConfig) {
        return SettingsQuotaApiFp(this.configuration).getUserQuotaSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the default storage quota of the AI rooms section. It limits each AI agent, knowledge base and skill set  without a limit of its own. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. If the plan of a SaaS portal lacks the statistics feature, the call  returns 402. The call changes data. You can repeat it with the same body. If `enableQuota` is false, the  portal does not limit these rooms. A zero or negative size saves 0. It returns the saved settings, not the  usage of the rooms. The call returns 400 if `defaultQuota` is not a JSON number. A number that is not a  whole 64-bit number also returns 400. A size over the storage quota of the portal also returns 400.
     * @summary Save the AI Agent quota settings
     * @param {SettingsQuotaApiSaveAiAgentQuotaSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsQuotaApi
     */
    public saveAiAgentQuotaSettings(requestParameters: SettingsQuotaApiSaveAiAgentQuotaSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return SettingsQuotaApiFp(this.configuration).saveAiAgentQuotaSettings(requestParameters.quotaSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the default storage quota for rooms of the portal, the starting limit of each new room. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. If the  plan of a SaaS portal lacks the statistics feature, the call returns 402. The call changes data. You can  repeat it with the same body. If `enableQuota` is false, the portal does not apply the size to new rooms. A  zero or negative size saves 0. It returns the saved settings, not the usage of rooms. The call returns 400 if  `defaultQuota` is not a JSON number. A number that is not a whole 64-bit number also returns 400. A size over  the storage quota of the portal also returns 400.
     * @summary Save the room quota settings
     * @param {SettingsQuotaApiSaveRoomQuotaSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsQuotaApi
     */
    public saveRoomQuotaSettings(requestParameters: SettingsQuotaApiSaveRoomQuotaSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return SettingsQuotaApiFp(this.configuration).saveRoomQuotaSettings(requestParameters.quotaSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets or removes the storage quota of a portal on a Standalone installation. A `quota` of 0 or more turns the  limit on with that size in bytes. A negative `quota` removes the limit. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On SaaS, the call returns  402 if the plan lacks the statistics feature, and 415 otherwise. The call changes data. You can repeat it with  the same body. It returns the saved quota settings of that portal, not its usage. If the body has no  `tenantId`, the call returns 400.
     * @summary Save the tenant quota settings
     * @param {SettingsQuotaApiSetTenantQuotaSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsQuotaApi
     */
    public setTenantQuotaSettings(requestParameters: SettingsQuotaApiSetTenantQuotaSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return SettingsQuotaApiFp(this.configuration).setTenantQuotaSettings(requestParameters.tenantQuotaSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

