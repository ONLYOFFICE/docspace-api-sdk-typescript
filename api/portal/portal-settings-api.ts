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
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { TenantWrapper } from '../../models';
/**
 * PortalSettingsApi - axios parameter creator
 * @export
 */
export const PortalSettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Makes a deactivated portal active again, so its users can sign in. Sign the request with the confirmation  token from the second link of the email that `POST api/2.0/portal/suspend` sends. An ordinary sign-in token  does not work here. The call changes data, and you can repeat it. An active portal stays active. The call  returns no data. To check the result, read `status` from `GET api/2.0/portal`. The call cannot bring back a  deleted portal.
         * @summary Restore a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for continuePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/continue-portal/
         */
        continuePortal: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/continue`;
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
         * Deletes the portal with its rooms, files, accounts, settings, and OAuth apps. Its domain then stops serving  the portal. Sign the request with the confirmation token from the email that `POST api/2.0/portal/delete`  sends. The call also checks that the token belongs to the portal owner. Other callers get 403, including an  ordinary sign-in token. The call cannot be undone, and no operation restores the portal. To keep the content,  first start a backup with `POST api/2.0/backup/startbackup`. The call also works while the portal is unpaid.  Do not repeat it. The portal emails the owner a confirmation. The call returns the absolute URL of a feedback  form to send the owner to. To deactivate the portal instead, use `POST api/2.0/portal/suspend`. On a server  installation, you cannot delete the last space. Spaces with limited access do not count. For the last space,  the call returns 400. If the OAuth service refuses to delete the OAuth apps of the portal, the call returns 403.  If it fails, the call returns 502. In both cases the call keeps the portal.
         * @summary Delete a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deletePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-portal/
         */
        deletePortal: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/delete`;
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
         * Returns the record of the current portal, with its name, alias, owner, language, time zone, status, and dates.  Any signed-in user can call it, including a guest. A caller with the EditPortalSettings permission, which the  portal owner and DocSpace admins have, gets the full record. Other callers get an object with only `tenantId`  filled. So check `tenantAlias` for null first. The call is read-only and also works while the portal is  unpaid. To read the portal settings, use `GET api/2.0/settings`. To read the tariff and the quota, use  `GET api/2.0/portal/tariff` and `GET api/2.0/portal/quota`.
         * @summary Get portal information
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalInformation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-information/
         */
        getPortalInformation: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal`;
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
         * Returns the absolute URL of a path on the portal, with the scheme, the current domain, and the virtual root.  Any signed-in user can call it, including a guest. The call is read-only. It does not check the path or the  access of the caller to it. An empty `virtualPath` returns the portal root. The call adds a path that starts  with `/` to the root and resolves `~/` against the virtual root. It returns a value that starts with  `http://`, `https://`, or `mailto:` unchanged. The answer is a JSON string. It has the current domain, so  after a rename the call returns the new domain.
         * @summary Get a path to the portal
         * @param {string} [virtualPath] The path to resolve. It is taken as it is: an omitted or empty value yields the portal root, a value starting  with `/` is appended to that root, a value starting with `~/` is resolved against the virtual root, and one  that already begins with `http://`, `https://` or `mailto:` is handed back unchanged. Nothing checks that the  path exists or that the caller may open it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalPath operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-path/
         */
        getPortalPath: async (virtualPath?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/path`;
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

            if (virtualPath !== undefined) {
                localVarQueryParameter['virtualPath'] = virtualPath;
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
         * Sends the portal owner an email with the link that deletes the portal. This call does not change the portal.  Only the portal owner can call it. Other callers get 403, including a DocSpace admin. The call also works while  the portal is unpaid. By default, a repeated call within 10 minutes of the email sends nothing and returns 200.  A later call sends a new email, and the links of earlier emails keep working for 7 days by default. If the  portal has payments and is not on trial, the email also warns that the subscription stops renewing. The link  signs `DELETE api/2.0/portal/delete`, which deletes the portal and cannot be undone. To deactivate the portal  instead, use `POST api/2.0/portal/suspend`. On a server installation, you cannot delete the last space. Spaces  with limited access do not count. For the last space, the call returns 400.
         * @summary Send removal instructions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendDeleteInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-delete-instructions/
         */
        sendDeleteInstructions: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/delete`;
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sends the portal owner an email with the links that deactivate the portal and make it active again. This call  does not change the portal. Only the portal owner can call it. Other callers get 403, including a DocSpace  admin. The call also works while the portal is unpaid. By default, a repeated call within 10 minutes of the  email sends nothing and returns 200. A later call sends a new email, and the links of earlier emails keep  working. The first link signs `PUT api/2.0/portal/suspend`, and the second signs `PUT api/2.0/portal/continue`.  By default, the first link works for 7 days, and the second never expires. To delete the portal instead, use  `POST api/2.0/portal/delete`. On a server installation, you cannot deactivate the last space. Spaces with  limited access do not count. For the last space, the call returns 400.
         * @summary Send suspension instructions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendSuspendInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-suspend-instructions/
         */
        sendSuspendInstructions: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/suspend`;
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deactivates the portal. Its users can no longer work in it, and its rooms, files, and accounts stay. Sign the  request with the confirmation token from the first link of the email that `POST api/2.0/portal/suspend` sends.  The call also checks that the token belongs to the portal owner. Other callers get 403, including an ordinary  sign-in token. The call changes data. After it, the portal returns 404 for most calls, and a repeated call also  returns 404. To make the portal active again, use `PUT api/2.0/portal/continue` with the second link of the  email. To delete the portal for good, use `DELETE api/2.0/portal/delete`. On a server installation, you cannot  deactivate the last space. Spaces with limited access do not count. For the last space, the call returns 400.
         * @summary Deactivate a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for suspendPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/suspend-portal/
         */
        suspendPortal: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/suspend`;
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
         * Unblocks the portal after the retention policy blocked it for a long time without use. Its users can then sign  in again. Sign the request with the confirmation token from the unblocking link in the retention email to the  owner. An ordinary sign-in token gets 403. The call changes data and makes the portal active. It also restarts  the retention count. A repeated call returns 401. It also returns 401 for an invalid link, an earlier block\'s  link, or a portal that is not blocked. The call returns no data. To check the status, read `tenantStatus` from  `GET api/2.0/settings`, which a blocked portal still answers. A lapsed paid tariff stays unpaid, so renew it  next. The emails of a free portal have no such link, and support unblocks it. The call does not bring back a  deleted portal or one that its owner deactivated. To make a deactivated portal active, use  `PUT api/2.0/portal/continue`.
         * @summary Unblock a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unblockPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unblock-portal/
         */
        unblockPortal: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/unblock`;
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
    }
};

/**
 * PortalSettingsApi - functional programming interface
 * @export
 */
export const PortalSettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PortalSettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Makes a deactivated portal active again, so its users can sign in. Sign the request with the confirmation  token from the second link of the email that `POST api/2.0/portal/suspend` sends. An ordinary sign-in token  does not work here. The call changes data, and you can repeat it. An active portal stays active. The call  returns no data. To check the result, read `status` from `GET api/2.0/portal`. The call cannot bring back a  deleted portal.
         * @summary Restore a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for continuePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/continue-portal/
         */
        async continuePortal(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.continuePortal(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.continuePortal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the portal with its rooms, files, accounts, settings, and OAuth apps. Its domain then stops serving  the portal. Sign the request with the confirmation token from the email that `POST api/2.0/portal/delete`  sends. The call also checks that the token belongs to the portal owner. Other callers get 403, including an  ordinary sign-in token. The call cannot be undone, and no operation restores the portal. To keep the content,  first start a backup with `POST api/2.0/backup/startbackup`. The call also works while the portal is unpaid.  Do not repeat it. The portal emails the owner a confirmation. The call returns the absolute URL of a feedback  form to send the owner to. To deactivate the portal instead, use `POST api/2.0/portal/suspend`. On a server  installation, you cannot delete the last space. Spaces with limited access do not count. For the last space,  the call returns 400. If the OAuth service refuses to delete the OAuth apps of the portal, the call returns 403.  If it fails, the call returns 502. In both cases the call keeps the portal.
         * @summary Delete a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deletePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-portal/
         */
        async deletePortal(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deletePortal(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.deletePortal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the record of the current portal, with its name, alias, owner, language, time zone, status, and dates.  Any signed-in user can call it, including a guest. A caller with the EditPortalSettings permission, which the  portal owner and DocSpace admins have, gets the full record. Other callers get an object with only `tenantId`  filled. So check `tenantAlias` for null first. The call is read-only and also works while the portal is  unpaid. To read the portal settings, use `GET api/2.0/settings`. To read the tariff and the quota, use  `GET api/2.0/portal/tariff` and `GET api/2.0/portal/quota`.
         * @summary Get portal information
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalInformation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-information/
         */
        async getPortalInformation(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalInformation(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.getPortalInformation']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the absolute URL of a path on the portal, with the scheme, the current domain, and the virtual root.  Any signed-in user can call it, including a guest. The call is read-only. It does not check the path or the  access of the caller to it. An empty `virtualPath` returns the portal root. The call adds a path that starts  with `/` to the root and resolves `~/` against the virtual root. It returns a value that starts with  `http://`, `https://`, or `mailto:` unchanged. The answer is a JSON string. It has the current domain, so  after a rename the call returns the new domain.
         * @summary Get a path to the portal
         * @param {string} [virtualPath] The path to resolve. It is taken as it is: an omitted or empty value yields the portal root, a value starting  with `/` is appended to that root, a value starting with `~/` is resolved against the virtual root, and one  that already begins with `http://`, `https://` or `mailto:` is handed back unchanged. Nothing checks that the  path exists or that the caller may open it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalPath operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-path/
         */
        async getPortalPath(virtualPath?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalPath(virtualPath, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.getPortalPath']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends the portal owner an email with the link that deletes the portal. This call does not change the portal.  Only the portal owner can call it. Other callers get 403, including a DocSpace admin. The call also works while  the portal is unpaid. By default, a repeated call within 10 minutes of the email sends nothing and returns 200.  A later call sends a new email, and the links of earlier emails keep working for 7 days by default. If the  portal has payments and is not on trial, the email also warns that the subscription stops renewing. The link  signs `DELETE api/2.0/portal/delete`, which deletes the portal and cannot be undone. To deactivate the portal  instead, use `POST api/2.0/portal/suspend`. On a server installation, you cannot delete the last space. Spaces  with limited access do not count. For the last space, the call returns 400.
         * @summary Send removal instructions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendDeleteInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-delete-instructions/
         */
        async sendDeleteInstructions(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendDeleteInstructions(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.sendDeleteInstructions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends the portal owner an email with the links that deactivate the portal and make it active again. This call  does not change the portal. Only the portal owner can call it. Other callers get 403, including a DocSpace  admin. The call also works while the portal is unpaid. By default, a repeated call within 10 minutes of the  email sends nothing and returns 200. A later call sends a new email, and the links of earlier emails keep  working. The first link signs `PUT api/2.0/portal/suspend`, and the second signs `PUT api/2.0/portal/continue`.  By default, the first link works for 7 days, and the second never expires. To delete the portal instead, use  `POST api/2.0/portal/delete`. On a server installation, you cannot deactivate the last space. Spaces with  limited access do not count. For the last space, the call returns 400.
         * @summary Send suspension instructions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendSuspendInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-suspend-instructions/
         */
        async sendSuspendInstructions(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendSuspendInstructions(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.sendSuspendInstructions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deactivates the portal. Its users can no longer work in it, and its rooms, files, and accounts stay. Sign the  request with the confirmation token from the first link of the email that `POST api/2.0/portal/suspend` sends.  The call also checks that the token belongs to the portal owner. Other callers get 403, including an ordinary  sign-in token. The call changes data. After it, the portal returns 404 for most calls, and a repeated call also  returns 404. To make the portal active again, use `PUT api/2.0/portal/continue` with the second link of the  email. To delete the portal for good, use `DELETE api/2.0/portal/delete`. On a server installation, you cannot  deactivate the last space. Spaces with limited access do not count. For the last space, the call returns 400.
         * @summary Deactivate a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for suspendPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/suspend-portal/
         */
        async suspendPortal(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.suspendPortal(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.suspendPortal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Unblocks the portal after the retention policy blocked it for a long time without use. Its users can then sign  in again. Sign the request with the confirmation token from the unblocking link in the retention email to the  owner. An ordinary sign-in token gets 403. The call changes data and makes the portal active. It also restarts  the retention count. A repeated call returns 401. It also returns 401 for an invalid link, an earlier block\'s  link, or a portal that is not blocked. The call returns no data. To check the status, read `tenantStatus` from  `GET api/2.0/settings`, which a blocked portal still answers. A lapsed paid tariff stays unpaid, so renew it  next. The emails of a free portal have no such link, and support unblocks it. The call does not bring back a  deleted portal or one that its owner deactivated. To make a deactivated portal active, use  `PUT api/2.0/portal/continue`.
         * @summary Unblock a portal
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unblockPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unblock-portal/
         */
        async unblockPortal(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unblockPortal(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalSettingsApi.unblockPortal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PortalSettingsApi - factory interface
 * @export
 */
export const PortalSettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PortalSettingsApiFp(configuration)
    return {
        /**
         * Makes a deactivated portal active again, so its users can sign in. Sign the request with the confirmation  token from the second link of the email that `POST api/2.0/portal/suspend` sends. An ordinary sign-in token  does not work here. The call changes data, and you can repeat it. An active portal stays active. The call  returns no data. To check the result, read `status` from `GET api/2.0/portal`. The call cannot bring back a  deleted portal.
         * @summary Restore a portal
         * @param {*} [options] Override http request option.
         * REST API Reference for continuePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/continue-portal/
         * @throws {RequiredError}
         */
        continuePortal(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.continuePortal(options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the portal with its rooms, files, accounts, settings, and OAuth apps. Its domain then stops serving  the portal. Sign the request with the confirmation token from the email that `POST api/2.0/portal/delete`  sends. The call also checks that the token belongs to the portal owner. Other callers get 403, including an  ordinary sign-in token. The call cannot be undone, and no operation restores the portal. To keep the content,  first start a backup with `POST api/2.0/backup/startbackup`. The call also works while the portal is unpaid.  Do not repeat it. The portal emails the owner a confirmation. The call returns the absolute URL of a feedback  form to send the owner to. To deactivate the portal instead, use `POST api/2.0/portal/suspend`. On a server  installation, you cannot delete the last space. Spaces with limited access do not count. For the last space,  the call returns 400. If the OAuth service refuses to delete the OAuth apps of the portal, the call returns 403.  If it fails, the call returns 502. In both cases the call keeps the portal.
         * @summary Delete a portal
         * @param {*} [options] Override http request option.
         * REST API Reference for deletePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-portal/
         * @throws {RequiredError}
         */
        deletePortal(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.deletePortal(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the record of the current portal, with its name, alias, owner, language, time zone, status, and dates.  Any signed-in user can call it, including a guest. A caller with the EditPortalSettings permission, which the  portal owner and DocSpace admins have, gets the full record. Other callers get an object with only `tenantId`  filled. So check `tenantAlias` for null first. The call is read-only and also works while the portal is  unpaid. To read the portal settings, use `GET api/2.0/settings`. To read the tariff and the quota, use  `GET api/2.0/portal/tariff` and `GET api/2.0/portal/quota`.
         * @summary Get portal information
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalInformation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-information/
         * @throws {RequiredError}
         */
        getPortalInformation(options?: RawAxiosRequestConfig): AxiosPromise<TenantWrapper> {
            return localVarFp.getPortalInformation(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the absolute URL of a path on the portal, with the scheme, the current domain, and the virtual root.  Any signed-in user can call it, including a guest. The call is read-only. It does not check the path or the  access of the caller to it. An empty `virtualPath` returns the portal root. The call adds a path that starts  with `/` to the root and resolves `~/` against the virtual root. It returns a value that starts with  `http://`, `https://`, or `mailto:` unchanged. The answer is a JSON string. It has the current domain, so  after a rename the call returns the new domain.
         * @summary Get a path to the portal
         * @param {PortalSettingsApiGetPortalPathRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalPath operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-path/
         * @throws {RequiredError}
         */
        getPortalPath(requestParameters: PortalSettingsApiGetPortalPathRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getPortalPath(requestParameters.virtualPath, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends the portal owner an email with the link that deletes the portal. This call does not change the portal.  Only the portal owner can call it. Other callers get 403, including a DocSpace admin. The call also works while  the portal is unpaid. By default, a repeated call within 10 minutes of the email sends nothing and returns 200.  A later call sends a new email, and the links of earlier emails keep working for 7 days by default. If the  portal has payments and is not on trial, the email also warns that the subscription stops renewing. The link  signs `DELETE api/2.0/portal/delete`, which deletes the portal and cannot be undone. To deactivate the portal  instead, use `POST api/2.0/portal/suspend`. On a server installation, you cannot delete the last space. Spaces  with limited access do not count. For the last space, the call returns 400.
         * @summary Send removal instructions
         * @param {*} [options] Override http request option.
         * REST API Reference for sendDeleteInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-delete-instructions/
         * @throws {RequiredError}
         */
        sendDeleteInstructions(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.sendDeleteInstructions(options).then((request) => request(axios, basePath));
        },
        /**
         * Sends the portal owner an email with the links that deactivate the portal and make it active again. This call  does not change the portal. Only the portal owner can call it. Other callers get 403, including a DocSpace  admin. The call also works while the portal is unpaid. By default, a repeated call within 10 minutes of the  email sends nothing and returns 200. A later call sends a new email, and the links of earlier emails keep  working. The first link signs `PUT api/2.0/portal/suspend`, and the second signs `PUT api/2.0/portal/continue`.  By default, the first link works for 7 days, and the second never expires. To delete the portal instead, use  `POST api/2.0/portal/delete`. On a server installation, you cannot deactivate the last space. Spaces with  limited access do not count. For the last space, the call returns 400.
         * @summary Send suspension instructions
         * @param {*} [options] Override http request option.
         * REST API Reference for sendSuspendInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-suspend-instructions/
         * @throws {RequiredError}
         */
        sendSuspendInstructions(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.sendSuspendInstructions(options).then((request) => request(axios, basePath));
        },
        /**
         * Deactivates the portal. Its users can no longer work in it, and its rooms, files, and accounts stay. Sign the  request with the confirmation token from the first link of the email that `POST api/2.0/portal/suspend` sends.  The call also checks that the token belongs to the portal owner. Other callers get 403, including an ordinary  sign-in token. The call changes data. After it, the portal returns 404 for most calls, and a repeated call also  returns 404. To make the portal active again, use `PUT api/2.0/portal/continue` with the second link of the  email. To delete the portal for good, use `DELETE api/2.0/portal/delete`. On a server installation, you cannot  deactivate the last space. Spaces with limited access do not count. For the last space, the call returns 400.
         * @summary Deactivate a portal
         * @param {*} [options] Override http request option.
         * REST API Reference for suspendPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/suspend-portal/
         * @throws {RequiredError}
         */
        suspendPortal(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.suspendPortal(options).then((request) => request(axios, basePath));
        },
        /**
         * Unblocks the portal after the retention policy blocked it for a long time without use. Its users can then sign  in again. Sign the request with the confirmation token from the unblocking link in the retention email to the  owner. An ordinary sign-in token gets 403. The call changes data and makes the portal active. It also restarts  the retention count. A repeated call returns 401. It also returns 401 for an invalid link, an earlier block\'s  link, or a portal that is not blocked. The call returns no data. To check the status, read `tenantStatus` from  `GET api/2.0/settings`, which a blocked portal still answers. A lapsed paid tariff stays unpaid, so renew it  next. The emails of a free portal have no such link, and support unblocks it. The call does not bring back a  deleted portal or one that its owner deactivated. To make a deactivated portal active, use  `PUT api/2.0/portal/continue`.
         * @summary Unblock a portal
         * @param {*} [options] Override http request option.
         * REST API Reference for unblockPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unblock-portal/
         * @throws {RequiredError}
         */
        unblockPortal(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.unblockPortal(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getPortalPath operation in PortalSettingsApi.
 * @export
 * @interface PortalSettingsApiGetPortalPathRequest
 */
export interface PortalSettingsApiGetPortalPathRequest {
    /**
     * The path to resolve. It is taken as it is: an omitted or empty value yields the portal root, a value starting  with `/` is appended to that root, a value starting with `~/` is resolved against the virtual root, and one  that already begins with `http://`, `https://` or `mailto:` is handed back unchanged. Nothing checks that the  path exists or that the caller may open it.
     * @type {string}
     * @memberof PortalSettingsApiGetPortalPath
     */
    readonly virtualPath?: string
}

/**
 * PortalSettingsApi - object-oriented interface
 * @export
 * @class PortalSettingsApi
 * @extends {BaseAPI}
 */
export class PortalSettingsApi extends BaseAPI {
    /**
     * Makes a deactivated portal active again, so its users can sign in. Sign the request with the confirmation  token from the second link of the email that `POST api/2.0/portal/suspend` sends. An ordinary sign-in token  does not work here. The call changes data, and you can repeat it. An active portal stays active. The call  returns no data. To check the result, read `status` from `GET api/2.0/portal`. The call cannot bring back a  deleted portal.
     * @summary Restore a portal
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public continuePortal(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).continuePortal(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the portal with its rooms, files, accounts, settings, and OAuth apps. Its domain then stops serving  the portal. Sign the request with the confirmation token from the email that `POST api/2.0/portal/delete`  sends. The call also checks that the token belongs to the portal owner. Other callers get 403, including an  ordinary sign-in token. The call cannot be undone, and no operation restores the portal. To keep the content,  first start a backup with `POST api/2.0/backup/startbackup`. The call also works while the portal is unpaid.  Do not repeat it. The portal emails the owner a confirmation. The call returns the absolute URL of a feedback  form to send the owner to. To deactivate the portal instead, use `POST api/2.0/portal/suspend`. On a server  installation, you cannot delete the last space. Spaces with limited access do not count. For the last space,  the call returns 400. If the OAuth service refuses to delete the OAuth apps of the portal, the call returns 403.  If it fails, the call returns 502. In both cases the call keeps the portal.
     * @summary Delete a portal
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public deletePortal(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).deletePortal(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the record of the current portal, with its name, alias, owner, language, time zone, status, and dates.  Any signed-in user can call it, including a guest. A caller with the EditPortalSettings permission, which the  portal owner and DocSpace admins have, gets the full record. Other callers get an object with only `tenantId`  filled. So check `tenantAlias` for null first. The call is read-only and also works while the portal is  unpaid. To read the portal settings, use `GET api/2.0/settings`. To read the tariff and the quota, use  `GET api/2.0/portal/tariff` and `GET api/2.0/portal/quota`.
     * @summary Get portal information
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public getPortalInformation(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).getPortalInformation(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the absolute URL of a path on the portal, with the scheme, the current domain, and the virtual root.  Any signed-in user can call it, including a guest. The call is read-only. It does not check the path or the  access of the caller to it. An empty `virtualPath` returns the portal root. The call adds a path that starts  with `/` to the root and resolves `~/` against the virtual root. It returns a value that starts with  `http://`, `https://`, or `mailto:` unchanged. The answer is a JSON string. It has the current domain, so  after a rename the call returns the new domain.
     * @summary Get a path to the portal
     * @param {PortalSettingsApiGetPortalPathRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public getPortalPath(requestParameters: PortalSettingsApiGetPortalPathRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).getPortalPath(requestParameters.virtualPath, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends the portal owner an email with the link that deletes the portal. This call does not change the portal.  Only the portal owner can call it. Other callers get 403, including a DocSpace admin. The call also works while  the portal is unpaid. By default, a repeated call within 10 minutes of the email sends nothing and returns 200.  A later call sends a new email, and the links of earlier emails keep working for 7 days by default. If the  portal has payments and is not on trial, the email also warns that the subscription stops renewing. The link  signs `DELETE api/2.0/portal/delete`, which deletes the portal and cannot be undone. To deactivate the portal  instead, use `POST api/2.0/portal/suspend`. On a server installation, you cannot delete the last space. Spaces  with limited access do not count. For the last space, the call returns 400.
     * @summary Send removal instructions
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public sendDeleteInstructions(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).sendDeleteInstructions(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends the portal owner an email with the links that deactivate the portal and make it active again. This call  does not change the portal. Only the portal owner can call it. Other callers get 403, including a DocSpace  admin. The call also works while the portal is unpaid. By default, a repeated call within 10 minutes of the  email sends nothing and returns 200. A later call sends a new email, and the links of earlier emails keep  working. The first link signs `PUT api/2.0/portal/suspend`, and the second signs `PUT api/2.0/portal/continue`.  By default, the first link works for 7 days, and the second never expires. To delete the portal instead, use  `POST api/2.0/portal/delete`. On a server installation, you cannot deactivate the last space. Spaces with  limited access do not count. For the last space, the call returns 400.
     * @summary Send suspension instructions
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public sendSuspendInstructions(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).sendSuspendInstructions(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deactivates the portal. Its users can no longer work in it, and its rooms, files, and accounts stay. Sign the  request with the confirmation token from the first link of the email that `POST api/2.0/portal/suspend` sends.  The call also checks that the token belongs to the portal owner. Other callers get 403, including an ordinary  sign-in token. The call changes data. After it, the portal returns 404 for most calls, and a repeated call also  returns 404. To make the portal active again, use `PUT api/2.0/portal/continue` with the second link of the  email. To delete the portal for good, use `DELETE api/2.0/portal/delete`. On a server installation, you cannot  deactivate the last space. Spaces with limited access do not count. For the last space, the call returns 400.
     * @summary Deactivate a portal
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public suspendPortal(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).suspendPortal(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Unblocks the portal after the retention policy blocked it for a long time without use. Its users can then sign  in again. Sign the request with the confirmation token from the unblocking link in the retention email to the  owner. An ordinary sign-in token gets 403. The call changes data and makes the portal active. It also restarts  the retention count. A repeated call returns 401. It also returns 401 for an invalid link, an earlier block\'s  link, or a portal that is not blocked. The call returns no data. To check the status, read `tenantStatus` from  `GET api/2.0/settings`, which a blocked portal still answers. A lapsed paid tariff stays unpaid, so renew it  next. The emails of a free portal have no such link, and support unblocks it. The call does not bring back a  deleted portal or one that its owner deactivated. To make a deactivated portal active, use  `PUT api/2.0/portal/continue`.
     * @summary Unblock a portal
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalSettingsApi
     */
    public unblockPortal(options?: RawAxiosRequestConfig) {
        return PortalSettingsApiFp(this.configuration).unblockPortal(options).then((request) => request(this.axios, this.basePath));
    }
}

