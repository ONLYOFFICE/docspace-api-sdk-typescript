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
import type { CookieSettingsRequestDto } from '../../models';
// @ts-ignore
import type { CookieSettingsWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
/**
 * CookiesApi - axios parameter creator
 * @export
 */
export const CookiesApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns how long a sign-in session of the portal stays valid. The answer has `lifeTime` in minutes and the  `enabled` flag that turns this limit on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The pair is for the whole portal, not for  the calling user. A portal that nobody has configured returns `lifeTime` 1440, one day, with `enabled` false.  Read the two fields together. While `enabled` is false, the portal ignores the number and a session lasts a  year. If `lifeTime` is 0 and `enabled` is true, sessions never expire on their own. If the installation hides  the cookie section, the call returns the default pair instead of the stored one. The `cookieSettingsEnabled`  field of `GET api/2.0/settings` has the same flag without the number. To change the pair, use  `PUT api/2.0/settings/cookiesettings`.
         * @summary Get the cookie lifetime settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCookieSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-cookie-settings/
         */
        getCookieSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/cookiesettings`;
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
         * Changes how long a sign-in session of the portal stays valid. Send the limit in minutes as `lifeTime`, and turn  it on with `enabled`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the installation hides the cookie section, the call saves nothing and  returns 402. The call changes a `lifeTime` over 9999 to 9999. A value of 0 or less clears the number. With  `enabled` true, sessions then never expire on their own. Any positive `lifeTime` ends every session issued  before the call. If `enabled` is also true, the portal closes their connections. The call signs the caller in  again and returns a new session cookie. Use that cookie for later calls. The call changes data. Each repeat  with a positive `lifeTime` ends all sessions again, and a repeat with 0 or less ends no session. It returns a  localized confirmation message. To read the stored pair, use `GET api/2.0/settings/cookiesettings`.
         * @summary Update the cookie lifetime settings
         * @param {CookieSettingsRequestDto} [cookieSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateCookieSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-cookie-settings/
         */
        updateCookieSettings: async (cookieSettingsRequestDto?: CookieSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/cookiesettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(cookieSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * CookiesApi - functional programming interface
 * @export
 */
export const CookiesApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = CookiesApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns how long a sign-in session of the portal stays valid. The answer has `lifeTime` in minutes and the  `enabled` flag that turns this limit on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The pair is for the whole portal, not for  the calling user. A portal that nobody has configured returns `lifeTime` 1440, one day, with `enabled` false.  Read the two fields together. While `enabled` is false, the portal ignores the number and a session lasts a  year. If `lifeTime` is 0 and `enabled` is true, sessions never expire on their own. If the installation hides  the cookie section, the call returns the default pair instead of the stored one. The `cookieSettingsEnabled`  field of `GET api/2.0/settings` has the same flag without the number. To change the pair, use  `PUT api/2.0/settings/cookiesettings`.
         * @summary Get the cookie lifetime settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCookieSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-cookie-settings/
         */
        async getCookieSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CookieSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCookieSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CookiesApi.getCookieSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes how long a sign-in session of the portal stays valid. Send the limit in minutes as `lifeTime`, and turn  it on with `enabled`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the installation hides the cookie section, the call saves nothing and  returns 402. The call changes a `lifeTime` over 9999 to 9999. A value of 0 or less clears the number. With  `enabled` true, sessions then never expire on their own. Any positive `lifeTime` ends every session issued  before the call. If `enabled` is also true, the portal closes their connections. The call signs the caller in  again and returns a new session cookie. Use that cookie for later calls. The call changes data. Each repeat  with a positive `lifeTime` ends all sessions again, and a repeat with 0 or less ends no session. It returns a  localized confirmation message. To read the stored pair, use `GET api/2.0/settings/cookiesettings`.
         * @summary Update the cookie lifetime settings
         * @param {CookieSettingsRequestDto} [cookieSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateCookieSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-cookie-settings/
         */
        async updateCookieSettings(cookieSettingsRequestDto?: CookieSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateCookieSettings(cookieSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CookiesApi.updateCookieSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * CookiesApi - factory interface
 * @export
 */
export const CookiesApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = CookiesApiFp(configuration)
    return {
        /**
         * Returns how long a sign-in session of the portal stays valid. The answer has `lifeTime` in minutes and the  `enabled` flag that turns this limit on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The pair is for the whole portal, not for  the calling user. A portal that nobody has configured returns `lifeTime` 1440, one day, with `enabled` false.  Read the two fields together. While `enabled` is false, the portal ignores the number and a session lasts a  year. If `lifeTime` is 0 and `enabled` is true, sessions never expire on their own. If the installation hides  the cookie section, the call returns the default pair instead of the stored one. The `cookieSettingsEnabled`  field of `GET api/2.0/settings` has the same flag without the number. To change the pair, use  `PUT api/2.0/settings/cookiesettings`.
         * @summary Get the cookie lifetime settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getCookieSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-cookie-settings/
         * @throws {RequiredError}
         */
        getCookieSettings(options?: RawAxiosRequestConfig): AxiosPromise<CookieSettingsWrapper> {
            return localVarFp.getCookieSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Changes how long a sign-in session of the portal stays valid. Send the limit in minutes as `lifeTime`, and turn  it on with `enabled`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the installation hides the cookie section, the call saves nothing and  returns 402. The call changes a `lifeTime` over 9999 to 9999. A value of 0 or less clears the number. With  `enabled` true, sessions then never expire on their own. Any positive `lifeTime` ends every session issued  before the call. If `enabled` is also true, the portal closes their connections. The call signs the caller in  again and returns a new session cookie. Use that cookie for later calls. The call changes data. Each repeat  with a positive `lifeTime` ends all sessions again, and a repeat with 0 or less ends no session. It returns a  localized confirmation message. To read the stored pair, use `GET api/2.0/settings/cookiesettings`.
         * @summary Update the cookie lifetime settings
         * @param {CookiesApiUpdateCookieSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateCookieSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-cookie-settings/
         * @throws {RequiredError}
         */
        updateCookieSettings(requestParameters: CookiesApiUpdateCookieSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.updateCookieSettings(requestParameters.cookieSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for updateCookieSettings operation in CookiesApi.
 * @export
 * @interface CookiesApiUpdateCookieSettingsRequest
 */
export interface CookiesApiUpdateCookieSettingsRequest {
    /**
     * 
     * @type {CookieSettingsRequestDto}
     * @memberof CookiesApiUpdateCookieSettings
     */
    readonly cookieSettingsRequestDto?: CookieSettingsRequestDto
}

/**
 * CookiesApi - object-oriented interface
 * @export
 * @class CookiesApi
 * @extends {BaseAPI}
 */
export class CookiesApi extends BaseAPI {
    /**
     * Returns how long a sign-in session of the portal stays valid. The answer has `lifeTime` in minutes and the  `enabled` flag that turns this limit on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The pair is for the whole portal, not for  the calling user. A portal that nobody has configured returns `lifeTime` 1440, one day, with `enabled` false.  Read the two fields together. While `enabled` is false, the portal ignores the number and a session lasts a  year. If `lifeTime` is 0 and `enabled` is true, sessions never expire on their own. If the installation hides  the cookie section, the call returns the default pair instead of the stored one. The `cookieSettingsEnabled`  field of `GET api/2.0/settings` has the same flag without the number. To change the pair, use  `PUT api/2.0/settings/cookiesettings`.
     * @summary Get the cookie lifetime settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof CookiesApi
     */
    public getCookieSettings(options?: RawAxiosRequestConfig) {
        return CookiesApiFp(this.configuration).getCookieSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes how long a sign-in session of the portal stays valid. Send the limit in minutes as `lifeTime`, and turn  it on with `enabled`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the installation hides the cookie section, the call saves nothing and  returns 402. The call changes a `lifeTime` over 9999 to 9999. A value of 0 or less clears the number. With  `enabled` true, sessions then never expire on their own. Any positive `lifeTime` ends every session issued  before the call. If `enabled` is also true, the portal closes their connections. The call signs the caller in  again and returns a new session cookie. Use that cookie for later calls. The call changes data. Each repeat  with a positive `lifeTime` ends all sessions again, and a repeat with 0 or less ends no session. It returns a  localized confirmation message. To read the stored pair, use `GET api/2.0/settings/cookiesettings`.
     * @summary Update the cookie lifetime settings
     * @param {SettingsCookiesApiUpdateCookieSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof CookiesApi
     */
    public updateCookieSettings(requestParameters: CookiesApiUpdateCookieSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return CookiesApiFp(this.configuration).updateCookieSettings(requestParameters.cookieSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

