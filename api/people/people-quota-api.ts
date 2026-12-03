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
import type { EmployeeFullArrayWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { UpdateMembersQuotaRequestDto } from '../../models';
/**
 * PeopleQuotaApi - axios parameter creator
 * @export
 */
export const PeopleQuotaApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Resets the storage limit of the listed accounts to the portal default. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On a hosted portal, the  tariff must include storage statistics. Otherwise the call returns 402. The call reads only `userIds` from the  body. It skips system accounts without an error. The call changes data. You can repeat it with the same body. It  returns the accounts with the portal default as their limit. The call deletes nothing and frees no space. To set  a limit for an account, use `PUT api/2.0/people/userquota`.
         * @summary Reset a user quota limit
         * @param {UpdateMembersQuotaRequestDto} [updateMembersQuotaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetUsersQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-users-quota/
         */
        resetUsersQuota: async (updateMembersQuotaRequestDto?: UpdateMembersQuotaRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/resetquota`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMembersQuotaRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets a storage limit for each listed account, instead of the portal default. Pass `quota` as a whole number of  bytes. The value -1 means no limit, and -2 returns the account to the portal default. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  returns 400 if `quota` is not a whole number or is over the storage the tariff allows. On a standalone  installation, it also returns 400 for a value over the portal quota. The call changes data. You can repeat it  with the same body. It skips system accounts without an error. It returns the changed accounts. A limit deletes  nothing and frees no space. While user quotas are on, an account over its limit cannot add more files. To return  accounts to the portal default, use `PUT api/2.0/people/resetquota`.
         * @summary Change a user quota limit
         * @param {UpdateMembersQuotaRequestDto} [updateMembersQuotaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateUserQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-quota/
         */
        updateUserQuota: async (updateMembersQuotaRequestDto?: UpdateMembersQuotaRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/userquota`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMembersQuotaRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * PeopleQuotaApi - functional programming interface
 * @export
 */
export const PeopleQuotaApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PeopleQuotaApiAxiosParamCreator(configuration)
    return {
        /**
         * Resets the storage limit of the listed accounts to the portal default. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On a hosted portal, the  tariff must include storage statistics. Otherwise the call returns 402. The call reads only `userIds` from the  body. It skips system accounts without an error. The call changes data. You can repeat it with the same body. It  returns the accounts with the portal default as their limit. The call deletes nothing and frees no space. To set  a limit for an account, use `PUT api/2.0/people/userquota`.
         * @summary Reset a user quota limit
         * @param {UpdateMembersQuotaRequestDto} [updateMembersQuotaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetUsersQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-users-quota/
         */
        async resetUsersQuota(updateMembersQuotaRequestDto?: UpdateMembersQuotaRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resetUsersQuota(updateMembersQuotaRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleQuotaApi.resetUsersQuota']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets a storage limit for each listed account, instead of the portal default. Pass `quota` as a whole number of  bytes. The value -1 means no limit, and -2 returns the account to the portal default. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  returns 400 if `quota` is not a whole number or is over the storage the tariff allows. On a standalone  installation, it also returns 400 for a value over the portal quota. The call changes data. You can repeat it  with the same body. It skips system accounts without an error. It returns the changed accounts. A limit deletes  nothing and frees no space. While user quotas are on, an account over its limit cannot add more files. To return  accounts to the portal default, use `PUT api/2.0/people/resetquota`.
         * @summary Change a user quota limit
         * @param {UpdateMembersQuotaRequestDto} [updateMembersQuotaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateUserQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-quota/
         */
        async updateUserQuota(updateMembersQuotaRequestDto?: UpdateMembersQuotaRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateUserQuota(updateMembersQuotaRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleQuotaApi.updateUserQuota']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PeopleQuotaApi - factory interface
 * @export
 */
export const PeopleQuotaApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PeopleQuotaApiFp(configuration)
    return {
        /**
         * Resets the storage limit of the listed accounts to the portal default. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On a hosted portal, the  tariff must include storage statistics. Otherwise the call returns 402. The call reads only `userIds` from the  body. It skips system accounts without an error. The call changes data. You can repeat it with the same body. It  returns the accounts with the portal default as their limit. The call deletes nothing and frees no space. To set  a limit for an account, use `PUT api/2.0/people/userquota`.
         * @summary Reset a user quota limit
         * @param {PeopleQuotaApiResetUsersQuotaRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for resetUsersQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-users-quota/
         * @throws {RequiredError}
         */
        resetUsersQuota(requestParameters: PeopleQuotaApiResetUsersQuotaRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.resetUsersQuota(requestParameters.updateMembersQuotaRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets a storage limit for each listed account, instead of the portal default. Pass `quota` as a whole number of  bytes. The value -1 means no limit, and -2 returns the account to the portal default. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  returns 400 if `quota` is not a whole number or is over the storage the tariff allows. On a standalone  installation, it also returns 400 for a value over the portal quota. The call changes data. You can repeat it  with the same body. It skips system accounts without an error. It returns the changed accounts. A limit deletes  nothing and frees no space. While user quotas are on, an account over its limit cannot add more files. To return  accounts to the portal default, use `PUT api/2.0/people/resetquota`.
         * @summary Change a user quota limit
         * @param {PeopleQuotaApiUpdateUserQuotaRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateUserQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-quota/
         * @throws {RequiredError}
         */
        updateUserQuota(requestParameters: PeopleQuotaApiUpdateUserQuotaRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.updateUserQuota(requestParameters.updateMembersQuotaRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for resetUsersQuota operation in PeopleQuotaApi.
 * @export
 * @interface PeopleQuotaApiResetUsersQuotaRequest
 */
export interface PeopleQuotaApiResetUsersQuotaRequest {
    /**
     * 
     * @type {UpdateMembersQuotaRequestDto}
     * @memberof PeopleQuotaApiResetUsersQuota
     */
    readonly updateMembersQuotaRequestDto?: UpdateMembersQuotaRequestDto
}

/**
 * Request parameters for updateUserQuota operation in PeopleQuotaApi.
 * @export
 * @interface PeopleQuotaApiUpdateUserQuotaRequest
 */
export interface PeopleQuotaApiUpdateUserQuotaRequest {
    /**
     * 
     * @type {UpdateMembersQuotaRequestDto}
     * @memberof PeopleQuotaApiUpdateUserQuota
     */
    readonly updateMembersQuotaRequestDto?: UpdateMembersQuotaRequestDto
}

/**
 * PeopleQuotaApi - object-oriented interface
 * @export
 * @class PeopleQuotaApi
 * @extends {BaseAPI}
 */
export class PeopleQuotaApi extends BaseAPI {
    /**
     * Resets the storage limit of the listed accounts to the portal default. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. On a hosted portal, the  tariff must include storage statistics. Otherwise the call returns 402. The call reads only `userIds` from the  body. It skips system accounts without an error. The call changes data. You can repeat it with the same body. It  returns the accounts with the portal default as their limit. The call deletes nothing and frees no space. To set  a limit for an account, use `PUT api/2.0/people/userquota`.
     * @summary Reset a user quota limit
     * @param {PeopleQuotaApiResetUsersQuotaRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleQuotaApi
     */
    public resetUsersQuota(requestParameters: PeopleQuotaApiResetUsersQuotaRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleQuotaApiFp(this.configuration).resetUsersQuota(requestParameters.updateMembersQuotaRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets a storage limit for each listed account, instead of the portal default. Pass `quota` as a whole number of  bytes. The value -1 means no limit, and -2 returns the account to the portal default. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  returns 400 if `quota` is not a whole number or is over the storage the tariff allows. On a standalone  installation, it also returns 400 for a value over the portal quota. The call changes data. You can repeat it  with the same body. It skips system accounts without an error. It returns the changed accounts. A limit deletes  nothing and frees no space. While user quotas are on, an account over its limit cannot add more files. To return  accounts to the portal default, use `PUT api/2.0/people/resetquota`.
     * @summary Change a user quota limit
     * @param {PeopleQuotaApiUpdateUserQuotaRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleQuotaApi
     */
    public updateUserQuota(requestParameters: PeopleQuotaApiUpdateUserQuotaRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleQuotaApiFp(this.configuration).updateUserQuota(requestParameters.updateMembersQuotaRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

