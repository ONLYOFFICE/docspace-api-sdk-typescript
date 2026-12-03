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
import type { LoginSettingsRequestDto } from '../../models';
// @ts-ignore
import type { LoginSettingsWrapper } from '../../models';
/**
 * LoginSettingsApi - axios parameter creator
 * @export
 */
export const LoginSettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the brute-force protection of the portal sign-in. It has the tolerated failed attempts, the counting  window, and the block time. The window and the block time are in seconds. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. It  supports `If-Modified-Since` with the `Last-Modified` value of an earlier answer. If the settings have not changed  since then, the call returns 304 with an empty body. A portal that nobody configured allows 5 failed attempts in  60 seconds and blocks for 60 seconds. Then `isDefault` is `true`, and it becomes `false` when any of the three  values differs. The answer does not show which accounts or addresses are blocked now. To read past lockouts in the  login history, use `GET api/2.0/security/audit/login/filter`. To change the values, use  `PUT api/2.0/settings/security/loginsettings`. To restore the defaults, use  `DELETE api/2.0/settings/security/loginsettings`.
         * @summary Get login settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-login-settings/
         */
        getLoginSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/loginsettings`;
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
         * Resets the brute-force protection of the portal sign-in to the defaults. The defaults are 5 failed attempts, a  window of 60 seconds, and a block of 60 seconds. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call changes data and takes no parameters. It  overwrites the current values without a confirmation. To keep them, first read them with  `GET api/2.0/settings/security/loginsettings`. You can repeat the call. The reset applies to attempts made after  this call. Sign-ins that are already blocked stay blocked until their block ends. Running attempt counters stay as  they are. The sign-in form asks for a captcha one attempt before the block. The call returns the restored settings  with `isDefault` set to `true`. To set your own values, use `PUT api/2.0/settings/security/loginsettings`.
         * @summary Reset login settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setDefaultLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-login-settings/
         */
        setDefaultLoginSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/loginsettings`;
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
         * Updates the brute-force protection of the portal sign-in. After `attemptCount` failed attempts within  `checkPeriod` seconds, the portal blocks the sign-in for `blockTime` seconds. The call replaces all three values  together. So to change one value, first read the others with `GET api/2.0/settings/security/loginsettings`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data, and you can repeat it with the same body. The new values apply to attempts made  after this call. Running counters and blocks stay as they are. The portal counts failed attempts per user name  and IP address. So one blocked member does not block the rest of the portal. A blocked pair cannot sign in even  with the correct password, unless it passes the CAPTCHA. The call returns 400 if the body cannot be read, or a  value is missing or out of range. It returns the stored settings and whether they match the defaults.
         * @summary Update login settings
         * @param {LoginSettingsRequestDto} [loginSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-login-settings/
         */
        updateLoginSettings: async (loginSettingsRequestDto?: LoginSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/loginsettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(loginSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * LoginSettingsApi - functional programming interface
 * @export
 */
export const LoginSettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = LoginSettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the brute-force protection of the portal sign-in. It has the tolerated failed attempts, the counting  window, and the block time. The window and the block time are in seconds. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. It  supports `If-Modified-Since` with the `Last-Modified` value of an earlier answer. If the settings have not changed  since then, the call returns 304 with an empty body. A portal that nobody configured allows 5 failed attempts in  60 seconds and blocks for 60 seconds. Then `isDefault` is `true`, and it becomes `false` when any of the three  values differs. The answer does not show which accounts or addresses are blocked now. To read past lockouts in the  login history, use `GET api/2.0/security/audit/login/filter`. To change the values, use  `PUT api/2.0/settings/security/loginsettings`. To restore the defaults, use  `DELETE api/2.0/settings/security/loginsettings`.
         * @summary Get login settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-login-settings/
         */
        async getLoginSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<LoginSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getLoginSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['LoginSettingsApi.getLoginSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Resets the brute-force protection of the portal sign-in to the defaults. The defaults are 5 failed attempts, a  window of 60 seconds, and a block of 60 seconds. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call changes data and takes no parameters. It  overwrites the current values without a confirmation. To keep them, first read them with  `GET api/2.0/settings/security/loginsettings`. You can repeat the call. The reset applies to attempts made after  this call. Sign-ins that are already blocked stay blocked until their block ends. Running attempt counters stay as  they are. The sign-in form asks for a captcha one attempt before the block. The call returns the restored settings  with `isDefault` set to `true`. To set your own values, use `PUT api/2.0/settings/security/loginsettings`.
         * @summary Reset login settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setDefaultLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-login-settings/
         */
        async setDefaultLoginSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<LoginSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setDefaultLoginSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['LoginSettingsApi.setDefaultLoginSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Updates the brute-force protection of the portal sign-in. After `attemptCount` failed attempts within  `checkPeriod` seconds, the portal blocks the sign-in for `blockTime` seconds. The call replaces all three values  together. So to change one value, first read the others with `GET api/2.0/settings/security/loginsettings`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data, and you can repeat it with the same body. The new values apply to attempts made  after this call. Running counters and blocks stay as they are. The portal counts failed attempts per user name  and IP address. So one blocked member does not block the rest of the portal. A blocked pair cannot sign in even  with the correct password, unless it passes the CAPTCHA. The call returns 400 if the body cannot be read, or a  value is missing or out of range. It returns the stored settings and whether they match the defaults.
         * @summary Update login settings
         * @param {LoginSettingsRequestDto} [loginSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-login-settings/
         */
        async updateLoginSettings(loginSettingsRequestDto?: LoginSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<LoginSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateLoginSettings(loginSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['LoginSettingsApi.updateLoginSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * LoginSettingsApi - factory interface
 * @export
 */
export const LoginSettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = LoginSettingsApiFp(configuration)
    return {
        /**
         * Returns the brute-force protection of the portal sign-in. It has the tolerated failed attempts, the counting  window, and the block time. The window and the block time are in seconds. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. It  supports `If-Modified-Since` with the `Last-Modified` value of an earlier answer. If the settings have not changed  since then, the call returns 304 with an empty body. A portal that nobody configured allows 5 failed attempts in  60 seconds and blocks for 60 seconds. Then `isDefault` is `true`, and it becomes `false` when any of the three  values differs. The answer does not show which accounts or addresses are blocked now. To read past lockouts in the  login history, use `GET api/2.0/security/audit/login/filter`. To change the values, use  `PUT api/2.0/settings/security/loginsettings`. To restore the defaults, use  `DELETE api/2.0/settings/security/loginsettings`.
         * @summary Get login settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-login-settings/
         * @throws {RequiredError}
         */
        getLoginSettings(options?: RawAxiosRequestConfig): AxiosPromise<LoginSettingsWrapper> {
            return localVarFp.getLoginSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Resets the brute-force protection of the portal sign-in to the defaults. The defaults are 5 failed attempts, a  window of 60 seconds, and a block of 60 seconds. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call changes data and takes no parameters. It  overwrites the current values without a confirmation. To keep them, first read them with  `GET api/2.0/settings/security/loginsettings`. You can repeat the call. The reset applies to attempts made after  this call. Sign-ins that are already blocked stay blocked until their block ends. Running attempt counters stay as  they are. The sign-in form asks for a captcha one attempt before the block. The call returns the restored settings  with `isDefault` set to `true`. To set your own values, use `PUT api/2.0/settings/security/loginsettings`.
         * @summary Reset login settings
         * @param {*} [options] Override http request option.
         * REST API Reference for setDefaultLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-default-login-settings/
         * @throws {RequiredError}
         */
        setDefaultLoginSettings(options?: RawAxiosRequestConfig): AxiosPromise<LoginSettingsWrapper> {
            return localVarFp.setDefaultLoginSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Updates the brute-force protection of the portal sign-in. After `attemptCount` failed attempts within  `checkPeriod` seconds, the portal blocks the sign-in for `blockTime` seconds. The call replaces all three values  together. So to change one value, first read the others with `GET api/2.0/settings/security/loginsettings`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data, and you can repeat it with the same body. The new values apply to attempts made  after this call. Running counters and blocks stay as they are. The portal counts failed attempts per user name  and IP address. So one blocked member does not block the rest of the portal. A blocked pair cannot sign in even  with the correct password, unless it passes the CAPTCHA. The call returns 400 if the body cannot be read, or a  value is missing or out of range. It returns the stored settings and whether they match the defaults.
         * @summary Update login settings
         * @param {LoginSettingsApiUpdateLoginSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateLoginSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-login-settings/
         * @throws {RequiredError}
         */
        updateLoginSettings(requestParameters: LoginSettingsApiUpdateLoginSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<LoginSettingsWrapper> {
            return localVarFp.updateLoginSettings(requestParameters.loginSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for updateLoginSettings operation in LoginSettingsApi.
 * @export
 * @interface LoginSettingsApiUpdateLoginSettingsRequest
 */
export interface LoginSettingsApiUpdateLoginSettingsRequest {
    /**
     * 
     * @type {LoginSettingsRequestDto}
     * @memberof LoginSettingsApiUpdateLoginSettings
     */
    readonly loginSettingsRequestDto?: LoginSettingsRequestDto
}

/**
 * LoginSettingsApi - object-oriented interface
 * @export
 * @class LoginSettingsApi
 * @extends {BaseAPI}
 */
export class LoginSettingsApi extends BaseAPI {
    /**
     * Returns the brute-force protection of the portal sign-in. It has the tolerated failed attempts, the counting  window, and the block time. The window and the block time are in seconds. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. It  supports `If-Modified-Since` with the `Last-Modified` value of an earlier answer. If the settings have not changed  since then, the call returns 304 with an empty body. A portal that nobody configured allows 5 failed attempts in  60 seconds and blocks for 60 seconds. Then `isDefault` is `true`, and it becomes `false` when any of the three  values differs. The answer does not show which accounts or addresses are blocked now. To read past lockouts in the  login history, use `GET api/2.0/security/audit/login/filter`. To change the values, use  `PUT api/2.0/settings/security/loginsettings`. To restore the defaults, use  `DELETE api/2.0/settings/security/loginsettings`.
     * @summary Get login settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof LoginSettingsApi
     */
    public getLoginSettings(options?: RawAxiosRequestConfig) {
        return LoginSettingsApiFp(this.configuration).getLoginSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Resets the brute-force protection of the portal sign-in to the defaults. The defaults are 5 failed attempts, a  window of 60 seconds, and a block of 60 seconds. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call changes data and takes no parameters. It  overwrites the current values without a confirmation. To keep them, first read them with  `GET api/2.0/settings/security/loginsettings`. You can repeat the call. The reset applies to attempts made after  this call. Sign-ins that are already blocked stay blocked until their block ends. Running attempt counters stay as  they are. The sign-in form asks for a captcha one attempt before the block. The call returns the restored settings  with `isDefault` set to `true`. To set your own values, use `PUT api/2.0/settings/security/loginsettings`.
     * @summary Reset login settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof LoginSettingsApi
     */
    public setDefaultLoginSettings(options?: RawAxiosRequestConfig) {
        return LoginSettingsApiFp(this.configuration).setDefaultLoginSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Updates the brute-force protection of the portal sign-in. After `attemptCount` failed attempts within  `checkPeriod` seconds, the portal blocks the sign-in for `blockTime` seconds. The call replaces all three values  together. So to change one value, first read the others with `GET api/2.0/settings/security/loginsettings`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data, and you can repeat it with the same body. The new values apply to attempts made  after this call. Running counters and blocks stay as they are. The portal counts failed attempts per user name  and IP address. So one blocked member does not block the rest of the portal. A blocked pair cannot sign in even  with the correct password, unless it passes the CAPTCHA. The call returns 400 if the body cannot be read, or a  value is missing or out of range. It returns the stored settings and whether they match the defaults.
     * @summary Update login settings
     * @param {SettingsLoginSettingsApiUpdateLoginSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof LoginSettingsApi
     */
    public updateLoginSettings(requestParameters: LoginSettingsApiUpdateLoginSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return LoginSettingsApiFp(this.configuration).updateLoginSettings(requestParameters.loginSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

