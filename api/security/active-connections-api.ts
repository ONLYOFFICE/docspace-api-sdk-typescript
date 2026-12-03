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
import type { ActiveConnectionsWrapper } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
/**
 * ActiveConnectionsApi - axios parameter creator
 * @export
 */
export const ActiveConnectionsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the active connections of the calling user on this portal. Each item is an active sign-in from the last  year, except one case without a cookie. Any signed-in user can call it, including a guest. The list never shows  other users\' connections, even to a DocSpace admin. The call is read-only. Items come newest first. If the  request has a portal cookie, its connection comes first. That item shows the browser, platform, IP address, and  location of this request. The `loginEvent` field holds the ID of that connection. Without the cookie, for  example with a token in the `Authorization` header, `loginEvent` is 0. Then, if the user has no active  connections, the list has one item for this request. To end one connection, pass its `id` to `PUT  api/2.0/security/activeconnections/logout/{loginEventId}`.
         * @summary Get active connections
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllActiveConnections operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-active-connections/
         */
        getAllActiveConnections: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/security/activeconnections`;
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
         * Ends one active connection of a user on this portal.  Its token and cookie stop working, and this cannot be undone.  Other connections stay open.  Take `loginEventId` from the `id` of an item of `GET api/2.0/security/activeconnections`.  The `loginEvent` field of that call shows your own connection, so you can avoid ending it.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end a connection of another user.  Other callers get 403.  The call returns `true` when it ended the connection.  It returns `false` if this portal has no such active connection or the call failed.  So a repeated call returns `false`.  To end all other connections in one call, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
         * @summary Log out one connection
         * @param {number} loginEventId The sign-in to act on, by login event ID. Take it from the `id` of an item of  `GET api/2.0/security/activeconnections`, which also marks the connection the caller is using, so a client  can avoid picking its own.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutActiveConnection operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-active-connection/
         */
        logOutActiveConnection: async (loginEventId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'loginEventId' is not null or undefined
            assertParamExists('logOutActiveConnection', 'loginEventId', loginEventId)

            const localVarPath = `/api/2.0/security/activeconnections/logout/{loginEventId}`
                .replace(`{${"loginEventId"}}`, encodeURIComponent(String(loginEventId)));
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
         * Ends all active connections of the calling user and returns a link to set a new password.  Use it after a suspicious sign-in.  Any signed-in user can call it for their own account, including a guest.  To end the connections of another user, use `PUT api/2.0/security/activeconnections/logoutall/{userId}`.  Every token and cookie issued to the user before the call stops working.  This cannot be undone.  The response sets a new auth cookie, so a cookie-based caller stays signed in.  The call does not change the password or email the link.  The link opens the page that sets the new password through `PUT api/2.0/people/{userId}/password`.  You can repeat the call, but each call makes the earlier link invalid.  Repeat it with the new cookie, not with the first token.  If the call fails, it still returns 200 with an empty result, so call it again.
         * @summary Log out and reset password
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutAllActiveConnectionsChangePassword operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-active-connections-change-password/
         */
        logOutAllActiveConnectionsChangePassword: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/security/activeconnections/logoutallchangepassword`;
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
         * Ends all active connections of one portal user.  Every token and cookie issued to that user before the call stops working.  This cannot be undone.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end the connections of another user.  Other callers get 403.  You can repeat the call.  A user with no connections, or an unknown ID, also returns 200.  The response has no body.  If callers end their own connections, the response sets a new auth cookie, so they stay signed in.  The account stays active, and the password stays valid.  To keep the current connection, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
         * @summary Log out a user everywhere
         * @param {string} userId The portal account the operation acts on, by user ID as `GET api/2.0/people` reports it. Acting on an account  other than the caller\'s own generally needs administrator rights.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutAllActiveConnectionsForUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-active-connections-for-user/
         */
        logOutAllActiveConnectionsForUser: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('logOutAllActiveConnectionsForUser', 'userId', userId)

            const localVarPath = `/api/2.0/security/activeconnections/logoutall/{userId}`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
         * Ends all active connections of the calling user except the connection of this request.  Any signed-in user can call it, including a guest.  The call keeps the connection in the portal cookie of the request.  Without the cookie, for example with a token in the `Authorization` header, it ends every connection.  To see which connection stays, first read `loginEvent` of `GET api/2.0/security/activeconnections`.  The tokens and cookies of the ended connections stop working.  This cannot be undone, but you can repeat the call.  It returns the display name of the calling user.  If the call fails, it still returns 200 with an empty result.  Then you cannot tell which connections it ended.
         * @summary Log out other connections
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutAllExceptThisConnection operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-except-this-connection/
         */
        logOutAllExceptThisConnection: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/security/activeconnections/logoutallexceptthis`;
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
 * ActiveConnectionsApi - functional programming interface
 * @export
 */
export const ActiveConnectionsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = ActiveConnectionsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the active connections of the calling user on this portal. Each item is an active sign-in from the last  year, except one case without a cookie. Any signed-in user can call it, including a guest. The list never shows  other users\' connections, even to a DocSpace admin. The call is read-only. Items come newest first. If the  request has a portal cookie, its connection comes first. That item shows the browser, platform, IP address, and  location of this request. The `loginEvent` field holds the ID of that connection. Without the cookie, for  example with a token in the `Authorization` header, `loginEvent` is 0. Then, if the user has no active  connections, the list has one item for this request. To end one connection, pass its `id` to `PUT  api/2.0/security/activeconnections/logout/{loginEventId}`.
         * @summary Get active connections
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllActiveConnections operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-active-connections/
         */
        async getAllActiveConnections(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ActiveConnectionsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllActiveConnections(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ActiveConnectionsApi.getAllActiveConnections']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Ends one active connection of a user on this portal.  Its token and cookie stop working, and this cannot be undone.  Other connections stay open.  Take `loginEventId` from the `id` of an item of `GET api/2.0/security/activeconnections`.  The `loginEvent` field of that call shows your own connection, so you can avoid ending it.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end a connection of another user.  Other callers get 403.  The call returns `true` when it ended the connection.  It returns `false` if this portal has no such active connection or the call failed.  So a repeated call returns `false`.  To end all other connections in one call, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
         * @summary Log out one connection
         * @param {number} loginEventId The sign-in to act on, by login event ID. Take it from the `id` of an item of  `GET api/2.0/security/activeconnections`, which also marks the connection the caller is using, so a client  can avoid picking its own.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutActiveConnection operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-active-connection/
         */
        async logOutActiveConnection(loginEventId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.logOutActiveConnection(loginEventId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ActiveConnectionsApi.logOutActiveConnection']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Ends all active connections of the calling user and returns a link to set a new password.  Use it after a suspicious sign-in.  Any signed-in user can call it for their own account, including a guest.  To end the connections of another user, use `PUT api/2.0/security/activeconnections/logoutall/{userId}`.  Every token and cookie issued to the user before the call stops working.  This cannot be undone.  The response sets a new auth cookie, so a cookie-based caller stays signed in.  The call does not change the password or email the link.  The link opens the page that sets the new password through `PUT api/2.0/people/{userId}/password`.  You can repeat the call, but each call makes the earlier link invalid.  Repeat it with the new cookie, not with the first token.  If the call fails, it still returns 200 with an empty result, so call it again.
         * @summary Log out and reset password
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutAllActiveConnectionsChangePassword operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-active-connections-change-password/
         */
        async logOutAllActiveConnectionsChangePassword(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.logOutAllActiveConnectionsChangePassword(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ActiveConnectionsApi.logOutAllActiveConnectionsChangePassword']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Ends all active connections of one portal user.  Every token and cookie issued to that user before the call stops working.  This cannot be undone.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end the connections of another user.  Other callers get 403.  You can repeat the call.  A user with no connections, or an unknown ID, also returns 200.  The response has no body.  If callers end their own connections, the response sets a new auth cookie, so they stay signed in.  The account stays active, and the password stays valid.  To keep the current connection, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
         * @summary Log out a user everywhere
         * @param {string} userId The portal account the operation acts on, by user ID as `GET api/2.0/people` reports it. Acting on an account  other than the caller\'s own generally needs administrator rights.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutAllActiveConnectionsForUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-active-connections-for-user/
         */
        async logOutAllActiveConnectionsForUser(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.logOutAllActiveConnectionsForUser(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ActiveConnectionsApi.logOutAllActiveConnectionsForUser']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Ends all active connections of the calling user except the connection of this request.  Any signed-in user can call it, including a guest.  The call keeps the connection in the portal cookie of the request.  Without the cookie, for example with a token in the `Authorization` header, it ends every connection.  To see which connection stays, first read `loginEvent` of `GET api/2.0/security/activeconnections`.  The tokens and cookies of the ended connections stop working.  This cannot be undone, but you can repeat the call.  It returns the display name of the calling user.  If the call fails, it still returns 200 with an empty result.  Then you cannot tell which connections it ended.
         * @summary Log out other connections
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logOutAllExceptThisConnection operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-except-this-connection/
         */
        async logOutAllExceptThisConnection(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.logOutAllExceptThisConnection(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ActiveConnectionsApi.logOutAllExceptThisConnection']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * ActiveConnectionsApi - factory interface
 * @export
 */
export const ActiveConnectionsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = ActiveConnectionsApiFp(configuration)
    return {
        /**
         * Returns the active connections of the calling user on this portal. Each item is an active sign-in from the last  year, except one case without a cookie. Any signed-in user can call it, including a guest. The list never shows  other users\' connections, even to a DocSpace admin. The call is read-only. Items come newest first. If the  request has a portal cookie, its connection comes first. That item shows the browser, platform, IP address, and  location of this request. The `loginEvent` field holds the ID of that connection. Without the cookie, for  example with a token in the `Authorization` header, `loginEvent` is 0. Then, if the user has no active  connections, the list has one item for this request. To end one connection, pass its `id` to `PUT  api/2.0/security/activeconnections/logout/{loginEventId}`.
         * @summary Get active connections
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllActiveConnections operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-active-connections/
         * @throws {RequiredError}
         */
        getAllActiveConnections(options?: RawAxiosRequestConfig): AxiosPromise<ActiveConnectionsWrapper> {
            return localVarFp.getAllActiveConnections(options).then((request) => request(axios, basePath));
        },
        /**
         * Ends one active connection of a user on this portal.  Its token and cookie stop working, and this cannot be undone.  Other connections stay open.  Take `loginEventId` from the `id` of an item of `GET api/2.0/security/activeconnections`.  The `loginEvent` field of that call shows your own connection, so you can avoid ending it.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end a connection of another user.  Other callers get 403.  The call returns `true` when it ended the connection.  It returns `false` if this portal has no such active connection or the call failed.  So a repeated call returns `false`.  To end all other connections in one call, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
         * @summary Log out one connection
         * @param {ActiveConnectionsApiLogOutActiveConnectionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for logOutActiveConnection operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-active-connection/
         * @throws {RequiredError}
         */
        logOutActiveConnection(requestParameters: ActiveConnectionsApiLogOutActiveConnectionRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.logOutActiveConnection(requestParameters.loginEventId, options).then((request) => request(axios, basePath));
        },
        /**
         * Ends all active connections of the calling user and returns a link to set a new password.  Use it after a suspicious sign-in.  Any signed-in user can call it for their own account, including a guest.  To end the connections of another user, use `PUT api/2.0/security/activeconnections/logoutall/{userId}`.  Every token and cookie issued to the user before the call stops working.  This cannot be undone.  The response sets a new auth cookie, so a cookie-based caller stays signed in.  The call does not change the password or email the link.  The link opens the page that sets the new password through `PUT api/2.0/people/{userId}/password`.  You can repeat the call, but each call makes the earlier link invalid.  Repeat it with the new cookie, not with the first token.  If the call fails, it still returns 200 with an empty result, so call it again.
         * @summary Log out and reset password
         * @param {*} [options] Override http request option.
         * REST API Reference for logOutAllActiveConnectionsChangePassword operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-active-connections-change-password/
         * @throws {RequiredError}
         */
        logOutAllActiveConnectionsChangePassword(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.logOutAllActiveConnectionsChangePassword(options).then((request) => request(axios, basePath));
        },
        /**
         * Ends all active connections of one portal user.  Every token and cookie issued to that user before the call stops working.  This cannot be undone.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end the connections of another user.  Other callers get 403.  You can repeat the call.  A user with no connections, or an unknown ID, also returns 200.  The response has no body.  If callers end their own connections, the response sets a new auth cookie, so they stay signed in.  The account stays active, and the password stays valid.  To keep the current connection, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
         * @summary Log out a user everywhere
         * @param {ActiveConnectionsApiLogOutAllActiveConnectionsForUserRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for logOutAllActiveConnectionsForUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-active-connections-for-user/
         * @throws {RequiredError}
         */
        logOutAllActiveConnectionsForUser(requestParameters: ActiveConnectionsApiLogOutAllActiveConnectionsForUserRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.logOutAllActiveConnectionsForUser(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Ends all active connections of the calling user except the connection of this request.  Any signed-in user can call it, including a guest.  The call keeps the connection in the portal cookie of the request.  Without the cookie, for example with a token in the `Authorization` header, it ends every connection.  To see which connection stays, first read `loginEvent` of `GET api/2.0/security/activeconnections`.  The tokens and cookies of the ended connections stop working.  This cannot be undone, but you can repeat the call.  It returns the display name of the calling user.  If the call fails, it still returns 200 with an empty result.  Then you cannot tell which connections it ended.
         * @summary Log out other connections
         * @param {*} [options] Override http request option.
         * REST API Reference for logOutAllExceptThisConnection operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/log-out-all-except-this-connection/
         * @throws {RequiredError}
         */
        logOutAllExceptThisConnection(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.logOutAllExceptThisConnection(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for logOutActiveConnection operation in ActiveConnectionsApi.
 * @export
 * @interface ActiveConnectionsApiLogOutActiveConnectionRequest
 */
export interface ActiveConnectionsApiLogOutActiveConnectionRequest {
    /**
     * The sign-in to act on, by login event ID. Take it from the `id` of an item of  `GET api/2.0/security/activeconnections`, which also marks the connection the caller is using, so a client  can avoid picking its own.
     * @type {number}
     * @memberof ActiveConnectionsApiLogOutActiveConnection
     */
    readonly loginEventId: number
}

/**
 * Request parameters for logOutAllActiveConnectionsForUser operation in ActiveConnectionsApi.
 * @export
 * @interface ActiveConnectionsApiLogOutAllActiveConnectionsForUserRequest
 */
export interface ActiveConnectionsApiLogOutAllActiveConnectionsForUserRequest {
    /**
     * The portal account the operation acts on, by user ID as `GET api/2.0/people` reports it. Acting on an account  other than the caller\'s own generally needs administrator rights.
     * @type {string}
     * @memberof ActiveConnectionsApiLogOutAllActiveConnectionsForUser
     */
    readonly userId: string
}

/**
 * ActiveConnectionsApi - object-oriented interface
 * @export
 * @class ActiveConnectionsApi
 * @extends {BaseAPI}
 */
export class ActiveConnectionsApi extends BaseAPI {
    /**
     * Returns the active connections of the calling user on this portal. Each item is an active sign-in from the last  year, except one case without a cookie. Any signed-in user can call it, including a guest. The list never shows  other users\' connections, even to a DocSpace admin. The call is read-only. Items come newest first. If the  request has a portal cookie, its connection comes first. That item shows the browser, platform, IP address, and  location of this request. The `loginEvent` field holds the ID of that connection. Without the cookie, for  example with a token in the `Authorization` header, `loginEvent` is 0. Then, if the user has no active  connections, the list has one item for this request. To end one connection, pass its `id` to `PUT  api/2.0/security/activeconnections/logout/{loginEventId}`.
     * @summary Get active connections
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ActiveConnectionsApi
     */
    public getAllActiveConnections(options?: RawAxiosRequestConfig) {
        return ActiveConnectionsApiFp(this.configuration).getAllActiveConnections(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Ends one active connection of a user on this portal.  Its token and cookie stop working, and this cannot be undone.  Other connections stay open.  Take `loginEventId` from the `id` of an item of `GET api/2.0/security/activeconnections`.  The `loginEvent` field of that call shows your own connection, so you can avoid ending it.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end a connection of another user.  Other callers get 403.  The call returns `true` when it ended the connection.  It returns `false` if this portal has no such active connection or the call failed.  So a repeated call returns `false`.  To end all other connections in one call, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
     * @summary Log out one connection
     * @param {SecurityActiveConnectionsApiLogOutActiveConnectionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ActiveConnectionsApi
     */
    public logOutActiveConnection(requestParameters: ActiveConnectionsApiLogOutActiveConnectionRequest, options?: RawAxiosRequestConfig) {
        return ActiveConnectionsApiFp(this.configuration).logOutActiveConnection(requestParameters.loginEventId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Ends all active connections of the calling user and returns a link to set a new password.  Use it after a suspicious sign-in.  Any signed-in user can call it for their own account, including a guest.  To end the connections of another user, use `PUT api/2.0/security/activeconnections/logoutall/{userId}`.  Every token and cookie issued to the user before the call stops working.  This cannot be undone.  The response sets a new auth cookie, so a cookie-based caller stays signed in.  The call does not change the password or email the link.  The link opens the page that sets the new password through `PUT api/2.0/people/{userId}/password`.  You can repeat the call, but each call makes the earlier link invalid.  Repeat it with the new cookie, not with the first token.  If the call fails, it still returns 200 with an empty result, so call it again.
     * @summary Log out and reset password
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ActiveConnectionsApi
     */
    public logOutAllActiveConnectionsChangePassword(options?: RawAxiosRequestConfig) {
        return ActiveConnectionsApiFp(this.configuration).logOutAllActiveConnectionsChangePassword(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Ends all active connections of one portal user.  Every token and cookie issued to that user before the call stops working.  This cannot be undone.  Any signed-in user can end their own connections, including a guest.  Only a DocSpace admin can end the connections of another user.  Other callers get 403.  You can repeat the call.  A user with no connections, or an unknown ID, also returns 200.  The response has no body.  If callers end their own connections, the response sets a new auth cookie, so they stay signed in.  The account stays active, and the password stays valid.  To keep the current connection, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.
     * @summary Log out a user everywhere
     * @param {SecurityActiveConnectionsApiLogOutAllActiveConnectionsForUserRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ActiveConnectionsApi
     */
    public logOutAllActiveConnectionsForUser(requestParameters: ActiveConnectionsApiLogOutAllActiveConnectionsForUserRequest, options?: RawAxiosRequestConfig) {
        return ActiveConnectionsApiFp(this.configuration).logOutAllActiveConnectionsForUser(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Ends all active connections of the calling user except the connection of this request.  Any signed-in user can call it, including a guest.  The call keeps the connection in the portal cookie of the request.  Without the cookie, for example with a token in the `Authorization` header, it ends every connection.  To see which connection stays, first read `loginEvent` of `GET api/2.0/security/activeconnections`.  The tokens and cookies of the ended connections stop working.  This cannot be undone, but you can repeat the call.  It returns the display name of the calling user.  If the call fails, it still returns 200 with an empty result.  Then you cannot tell which connections it ended.
     * @summary Log out other connections
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ActiveConnectionsApi
     */
    public logOutAllExceptThisConnection(options?: RawAxiosRequestConfig) {
        return ActiveConnectionsApiFp(this.configuration).logOutAllExceptThisConnection(options).then((request) => request(this.axios, this.basePath));
    }
}

