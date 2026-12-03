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
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { IpRestrictionArrayWrapper } from '../../models';
// @ts-ignore
import type { IpRestrictionsDto } from '../../models';
// @ts-ignore
import type { IpRestrictionsSettingsWrapper } from '../../models';
// @ts-ignore
import type { IpRestrictionsWrapper } from '../../models';
/**
 * IPRestrictionsApi - axios parameter creator
 * @export
 */
export const IPRestrictionsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the IP restriction list of the current portal, the addresses allowed to reach it. Each entry has its `id`  and the `forAdmin` flag. An entry with `forAdmin` admits only DocSpace admins. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and  honours `If-None-Match`. The list has no defined order. On a portal without restrictions, the list is empty, and  an empty list blocks nobody. The portal owner and the installation\'s own networks are never blocked. If it holds  the `ETag` of an earlier answer, unchanged addresses return 304 with an empty body. The `ETag` covers only the  addresses, so a change of `forAdmin` alone also returns 304. To check whether the restrictions are enforced, use  `GET api/2.0/settings/iprestrictions/settings`. To replace the whole list, use  `PUT api/2.0/settings/iprestrictions`. It takes addresses, not the IDs returned here. You cannot add or delete a  single entry.
         * @summary Get IP restrictions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIpRestrictions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ip-restrictions/
         */
        getIpRestrictions: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/iprestrictions`;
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
         * Returns whether the IP restrictions of the current portal are enforced, and when the setting last changed.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and honours `If-Modified-Since`. If it holds the `Last-Modified` of an earlier  answer, an unchanged setting returns 304 with an empty body. On a portal nobody has configured, `enable` is  `false`. A `true` flag blocks nothing while the address list is empty. To read the addresses, use  `GET api/2.0/settings/iprestrictions`. The installation configuration can also turn enforcement off for all its  portals. The portal owner and the installation\'s own networks are never blocked. To change the flag, use  `PUT api/2.0/settings/iprestrictions/settings`. It also replaces the address list, so resend the addresses in  force.
         * @summary Get IP restriction settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for readIpRestrictionsSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/read-ip-restrictions-settings/
         */
        readIpRestrictionsSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/iprestrictions/settings`;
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
         * Replaces the whole IP restriction list of the current portal and stores the enforcement flag. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. It deletes every stored entry that the body does not  repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with addresses and  off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true` with an empty  list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks also  return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who leaves  out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an omitted  `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
         * @summary Save IP restrictions
         * @param {IpRestrictionsDto} [ipRestrictionsDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveIpRestrictions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ip-restrictions/
         */
        saveIpRestrictions: async (ipRestrictionsDto?: IpRestrictionsDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/iprestrictions`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(ipRestrictionsDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Stores the enforcement flag of the IP restrictions of the current portal, together with the whole address list. It  works exactly like `PUT api/2.0/settings/iprestrictions`. So to change only the flag, resend the addresses in  force. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call changes data, and you can repeat it with the same body. It deletes every stored entry that the  body does not repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with  addresses and off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true`  with an empty list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks  also return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who  leaves out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an  omitted `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
         * @summary Update IP restriction settings
         * @param {IpRestrictionsDto} [ipRestrictionsDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateIpRestrictionsSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-ip-restrictions-settings/
         */
        updateIpRestrictionsSettings: async (ipRestrictionsDto?: IpRestrictionsDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/iprestrictions/settings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(ipRestrictionsDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * IPRestrictionsApi - functional programming interface
 * @export
 */
export const IPRestrictionsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = IPRestrictionsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the IP restriction list of the current portal, the addresses allowed to reach it. Each entry has its `id`  and the `forAdmin` flag. An entry with `forAdmin` admits only DocSpace admins. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and  honours `If-None-Match`. The list has no defined order. On a portal without restrictions, the list is empty, and  an empty list blocks nobody. The portal owner and the installation\'s own networks are never blocked. If it holds  the `ETag` of an earlier answer, unchanged addresses return 304 with an empty body. The `ETag` covers only the  addresses, so a change of `forAdmin` alone also returns 304. To check whether the restrictions are enforced, use  `GET api/2.0/settings/iprestrictions/settings`. To replace the whole list, use  `PUT api/2.0/settings/iprestrictions`. It takes addresses, not the IDs returned here. You cannot add or delete a  single entry.
         * @summary Get IP restrictions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIpRestrictions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ip-restrictions/
         */
        async getIpRestrictions(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<IpRestrictionArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getIpRestrictions(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['IPRestrictionsApi.getIpRestrictions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the IP restrictions of the current portal are enforced, and when the setting last changed.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and honours `If-Modified-Since`. If it holds the `Last-Modified` of an earlier  answer, an unchanged setting returns 304 with an empty body. On a portal nobody has configured, `enable` is  `false`. A `true` flag blocks nothing while the address list is empty. To read the addresses, use  `GET api/2.0/settings/iprestrictions`. The installation configuration can also turn enforcement off for all its  portals. The portal owner and the installation\'s own networks are never blocked. To change the flag, use  `PUT api/2.0/settings/iprestrictions/settings`. It also replaces the address list, so resend the addresses in  force.
         * @summary Get IP restriction settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for readIpRestrictionsSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/read-ip-restrictions-settings/
         */
        async readIpRestrictionsSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<IpRestrictionsSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.readIpRestrictionsSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['IPRestrictionsApi.readIpRestrictionsSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the whole IP restriction list of the current portal and stores the enforcement flag. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. It deletes every stored entry that the body does not  repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with addresses and  off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true` with an empty  list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks also  return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who leaves  out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an omitted  `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
         * @summary Save IP restrictions
         * @param {IpRestrictionsDto} [ipRestrictionsDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveIpRestrictions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ip-restrictions/
         */
        async saveIpRestrictions(ipRestrictionsDto?: IpRestrictionsDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<IpRestrictionsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveIpRestrictions(ipRestrictionsDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['IPRestrictionsApi.saveIpRestrictions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stores the enforcement flag of the IP restrictions of the current portal, together with the whole address list. It  works exactly like `PUT api/2.0/settings/iprestrictions`. So to change only the flag, resend the addresses in  force. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call changes data, and you can repeat it with the same body. It deletes every stored entry that the  body does not repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with  addresses and off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true`  with an empty list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks  also return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who  leaves out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an  omitted `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
         * @summary Update IP restriction settings
         * @param {IpRestrictionsDto} [ipRestrictionsDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateIpRestrictionsSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-ip-restrictions-settings/
         */
        async updateIpRestrictionsSettings(ipRestrictionsDto?: IpRestrictionsDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<IpRestrictionsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateIpRestrictionsSettings(ipRestrictionsDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['IPRestrictionsApi.updateIpRestrictionsSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * IPRestrictionsApi - factory interface
 * @export
 */
export const IPRestrictionsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = IPRestrictionsApiFp(configuration)
    return {
        /**
         * Returns the IP restriction list of the current portal, the addresses allowed to reach it. Each entry has its `id`  and the `forAdmin` flag. An entry with `forAdmin` admits only DocSpace admins. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and  honours `If-None-Match`. The list has no defined order. On a portal without restrictions, the list is empty, and  an empty list blocks nobody. The portal owner and the installation\'s own networks are never blocked. If it holds  the `ETag` of an earlier answer, unchanged addresses return 304 with an empty body. The `ETag` covers only the  addresses, so a change of `forAdmin` alone also returns 304. To check whether the restrictions are enforced, use  `GET api/2.0/settings/iprestrictions/settings`. To replace the whole list, use  `PUT api/2.0/settings/iprestrictions`. It takes addresses, not the IDs returned here. You cannot add or delete a  single entry.
         * @summary Get IP restrictions
         * @param {*} [options] Override http request option.
         * REST API Reference for getIpRestrictions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ip-restrictions/
         * @throws {RequiredError}
         */
        getIpRestrictions(options?: RawAxiosRequestConfig): AxiosPromise<IpRestrictionArrayWrapper> {
            return localVarFp.getIpRestrictions(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the IP restrictions of the current portal are enforced, and when the setting last changed.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and honours `If-Modified-Since`. If it holds the `Last-Modified` of an earlier  answer, an unchanged setting returns 304 with an empty body. On a portal nobody has configured, `enable` is  `false`. A `true` flag blocks nothing while the address list is empty. To read the addresses, use  `GET api/2.0/settings/iprestrictions`. The installation configuration can also turn enforcement off for all its  portals. The portal owner and the installation\'s own networks are never blocked. To change the flag, use  `PUT api/2.0/settings/iprestrictions/settings`. It also replaces the address list, so resend the addresses in  force.
         * @summary Get IP restriction settings
         * @param {*} [options] Override http request option.
         * REST API Reference for readIpRestrictionsSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/read-ip-restrictions-settings/
         * @throws {RequiredError}
         */
        readIpRestrictionsSettings(options?: RawAxiosRequestConfig): AxiosPromise<IpRestrictionsSettingsWrapper> {
            return localVarFp.readIpRestrictionsSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the whole IP restriction list of the current portal and stores the enforcement flag. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. It deletes every stored entry that the body does not  repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with addresses and  off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true` with an empty  list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks also  return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who leaves  out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an omitted  `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
         * @summary Save IP restrictions
         * @param {IPRestrictionsApiSaveIpRestrictionsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveIpRestrictions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-ip-restrictions/
         * @throws {RequiredError}
         */
        saveIpRestrictions(requestParameters: IPRestrictionsApiSaveIpRestrictionsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<IpRestrictionsWrapper> {
            return localVarFp.saveIpRestrictions(requestParameters.ipRestrictionsDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Stores the enforcement flag of the IP restrictions of the current portal, together with the whole address list. It  works exactly like `PUT api/2.0/settings/iprestrictions`. So to change only the flag, resend the addresses in  force. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call changes data, and you can repeat it with the same body. It deletes every stored entry that the  body does not repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with  addresses and off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true`  with an empty list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks  also return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who  leaves out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an  omitted `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
         * @summary Update IP restriction settings
         * @param {IPRestrictionsApiUpdateIpRestrictionsSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateIpRestrictionsSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-ip-restrictions-settings/
         * @throws {RequiredError}
         */
        updateIpRestrictionsSettings(requestParameters: IPRestrictionsApiUpdateIpRestrictionsSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<IpRestrictionsWrapper> {
            return localVarFp.updateIpRestrictionsSettings(requestParameters.ipRestrictionsDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for saveIpRestrictions operation in IPRestrictionsApi.
 * @export
 * @interface IPRestrictionsApiSaveIpRestrictionsRequest
 */
export interface IPRestrictionsApiSaveIpRestrictionsRequest {
    /**
     * 
     * @type {IpRestrictionsDto}
     * @memberof IPRestrictionsApiSaveIpRestrictions
     */
    readonly ipRestrictionsDto?: IpRestrictionsDto
}

/**
 * Request parameters for updateIpRestrictionsSettings operation in IPRestrictionsApi.
 * @export
 * @interface IPRestrictionsApiUpdateIpRestrictionsSettingsRequest
 */
export interface IPRestrictionsApiUpdateIpRestrictionsSettingsRequest {
    /**
     * 
     * @type {IpRestrictionsDto}
     * @memberof IPRestrictionsApiUpdateIpRestrictionsSettings
     */
    readonly ipRestrictionsDto?: IpRestrictionsDto
}

/**
 * IPRestrictionsApi - object-oriented interface
 * @export
 * @class IPRestrictionsApi
 * @extends {BaseAPI}
 */
export class IPRestrictionsApi extends BaseAPI {
    /**
     * Returns the IP restriction list of the current portal, the addresses allowed to reach it. Each entry has its `id`  and the `forAdmin` flag. An entry with `forAdmin` admits only DocSpace admins. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and  honours `If-None-Match`. The list has no defined order. On a portal without restrictions, the list is empty, and  an empty list blocks nobody. The portal owner and the installation\'s own networks are never blocked. If it holds  the `ETag` of an earlier answer, unchanged addresses return 304 with an empty body. The `ETag` covers only the  addresses, so a change of `forAdmin` alone also returns 304. To check whether the restrictions are enforced, use  `GET api/2.0/settings/iprestrictions/settings`. To replace the whole list, use  `PUT api/2.0/settings/iprestrictions`. It takes addresses, not the IDs returned here. You cannot add or delete a  single entry.
     * @summary Get IP restrictions
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof IPRestrictionsApi
     */
    public getIpRestrictions(options?: RawAxiosRequestConfig) {
        return IPRestrictionsApiFp(this.configuration).getIpRestrictions(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the IP restrictions of the current portal are enforced, and when the setting last changed.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and honours `If-Modified-Since`. If it holds the `Last-Modified` of an earlier  answer, an unchanged setting returns 304 with an empty body. On a portal nobody has configured, `enable` is  `false`. A `true` flag blocks nothing while the address list is empty. To read the addresses, use  `GET api/2.0/settings/iprestrictions`. The installation configuration can also turn enforcement off for all its  portals. The portal owner and the installation\'s own networks are never blocked. To change the flag, use  `PUT api/2.0/settings/iprestrictions/settings`. It also replaces the address list, so resend the addresses in  force.
     * @summary Get IP restriction settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof IPRestrictionsApi
     */
    public readIpRestrictionsSettings(options?: RawAxiosRequestConfig) {
        return IPRestrictionsApiFp(this.configuration).readIpRestrictionsSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the whole IP restriction list of the current portal and stores the enforcement flag. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. It deletes every stored entry that the body does not  repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with addresses and  off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true` with an empty  list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks also  return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who leaves  out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an omitted  `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
     * @summary Save IP restrictions
     * @param {SettingsIPRestrictionsApiSaveIpRestrictionsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof IPRestrictionsApi
     */
    public saveIpRestrictions(requestParameters: IPRestrictionsApiSaveIpRestrictionsRequest = {}, options?: RawAxiosRequestConfig) {
        return IPRestrictionsApiFp(this.configuration).saveIpRestrictions(requestParameters.ipRestrictionsDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stores the enforcement flag of the IP restrictions of the current portal, together with the whole address list. It  works exactly like `PUT api/2.0/settings/iprestrictions`. So to change only the flag, resend the addresses in  force. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call changes data, and you can repeat it with the same body. It deletes every stored entry that the  body does not repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with  addresses and off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true`  with an empty list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks  also return 400. The portal owner and the installation\'s own networks are never blocked. So a DocSpace admin who  leaves out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an  omitted `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.
     * @summary Update IP restriction settings
     * @param {SettingsIPRestrictionsApiUpdateIpRestrictionsSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof IPRestrictionsApi
     */
    public updateIpRestrictionsSettings(requestParameters: IPRestrictionsApiUpdateIpRestrictionsSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return IPRestrictionsApiFp(this.configuration).updateIpRestrictionsSettings(requestParameters.ipRestrictionsDto, options).then((request) => request(this.axios, this.basePath));
    }
}

