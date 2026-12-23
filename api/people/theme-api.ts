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
import type { DarkThemeSettingsRequestDto } from '../../models';
// @ts-ignore
import type { DarkThemeSettingsWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
/**
 * ThemeApi - axios parameter creator
 * @export
 */
export const ThemeApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Changes the interface theme of the caller to `Base`, `Dark`, or `System`. The optional `pluginTheme` sets the  plugin theme drawn over it. A body without `pluginTheme`, or with a blank one, clears the stored plugin theme.  The portal does not check the format of `pluginTheme` or its plugin. The theme belongs to the account, not to  the portal. Any signed-in user can call it, including a guest. The call changes data. You can repeat it with  the same body. It returns the saved theme. The call returns 400 if `theme` is missing or `pluginTheme` is too  long, even a blank one. The `theme` and `pluginTheme` fields of `GET api/2.0/people/@self` have the same values.
         * @summary Change the portal theme
         * @param {DarkThemeSettingsRequestDto} [darkThemeSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changePortalTheme operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-portal-theme/
         */
        changePortalTheme: async (darkThemeSettingsRequestDto?: DarkThemeSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/theme`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(darkThemeSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the interface theme of the caller, which is `Base`, `Dark`, or `System`. The theme belongs to the  account, not to the portal. Any signed-in user can call it, including a guest. The call is read-only. If the  caller has never chosen a theme, the call returns `System` with no `pluginTheme`. The `theme` and `pluginTheme`  fields of `GET api/2.0/people/@self` have the same values.
         * @summary Get the portal theme
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalTheme operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-theme/
         */
        getPortalTheme: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/theme`;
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
    }
};

/**
 * ThemeApi - functional programming interface
 * @export
 */
export const ThemeApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = ThemeApiAxiosParamCreator(configuration)
    return {
        /**
         * Changes the interface theme of the caller to `Base`, `Dark`, or `System`. The optional `pluginTheme` sets the  plugin theme drawn over it. A body without `pluginTheme`, or with a blank one, clears the stored plugin theme.  The portal does not check the format of `pluginTheme` or its plugin. The theme belongs to the account, not to  the portal. Any signed-in user can call it, including a guest. The call changes data. You can repeat it with  the same body. It returns the saved theme. The call returns 400 if `theme` is missing or `pluginTheme` is too  long, even a blank one. The `theme` and `pluginTheme` fields of `GET api/2.0/people/@self` have the same values.
         * @summary Change the portal theme
         * @param {DarkThemeSettingsRequestDto} [darkThemeSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changePortalTheme operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-portal-theme/
         */
        async changePortalTheme(darkThemeSettingsRequestDto?: DarkThemeSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DarkThemeSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changePortalTheme(darkThemeSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThemeApi.changePortalTheme']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the interface theme of the caller, which is `Base`, `Dark`, or `System`. The theme belongs to the  account, not to the portal. Any signed-in user can call it, including a guest. The call is read-only. If the  caller has never chosen a theme, the call returns `System` with no `pluginTheme`. The `theme` and `pluginTheme`  fields of `GET api/2.0/people/@self` have the same values.
         * @summary Get the portal theme
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalTheme operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-theme/
         */
        async getPortalTheme(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DarkThemeSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalTheme(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThemeApi.getPortalTheme']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * ThemeApi - factory interface
 * @export
 */
export const ThemeApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = ThemeApiFp(configuration)
    return {
        /**
         * Changes the interface theme of the caller to `Base`, `Dark`, or `System`. The optional `pluginTheme` sets the  plugin theme drawn over it. A body without `pluginTheme`, or with a blank one, clears the stored plugin theme.  The portal does not check the format of `pluginTheme` or its plugin. The theme belongs to the account, not to  the portal. Any signed-in user can call it, including a guest. The call changes data. You can repeat it with  the same body. It returns the saved theme. The call returns 400 if `theme` is missing or `pluginTheme` is too  long, even a blank one. The `theme` and `pluginTheme` fields of `GET api/2.0/people/@self` have the same values.
         * @summary Change the portal theme
         * @param {ThemeApiChangePortalThemeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changePortalTheme operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-portal-theme/
         * @throws {RequiredError}
         */
        changePortalTheme(requestParameters: ThemeApiChangePortalThemeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DarkThemeSettingsWrapper> {
            return localVarFp.changePortalTheme(requestParameters.darkThemeSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the interface theme of the caller, which is `Base`, `Dark`, or `System`. The theme belongs to the  account, not to the portal. Any signed-in user can call it, including a guest. The call is read-only. If the  caller has never chosen a theme, the call returns `System` with no `pluginTheme`. The `theme` and `pluginTheme`  fields of `GET api/2.0/people/@self` have the same values.
         * @summary Get the portal theme
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalTheme operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-theme/
         * @throws {RequiredError}
         */
        getPortalTheme(options?: RawAxiosRequestConfig): AxiosPromise<DarkThemeSettingsWrapper> {
            return localVarFp.getPortalTheme(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for changePortalTheme operation in ThemeApi.
 * @export
 * @interface ThemeApiChangePortalThemeRequest
 */
export interface ThemeApiChangePortalThemeRequest {
    /**
     * 
     * @type {DarkThemeSettingsRequestDto}
     * @memberof ThemeApiChangePortalTheme
     */
    readonly darkThemeSettingsRequestDto?: DarkThemeSettingsRequestDto
}

/**
 * ThemeApi - object-oriented interface
 * @export
 * @class ThemeApi
 * @extends {BaseAPI}
 */
export class ThemeApi extends BaseAPI {
    /**
     * Changes the interface theme of the caller to `Base`, `Dark`, or `System`. The optional `pluginTheme` sets the  plugin theme drawn over it. A body without `pluginTheme`, or with a blank one, clears the stored plugin theme.  The portal does not check the format of `pluginTheme` or its plugin. The theme belongs to the account, not to  the portal. Any signed-in user can call it, including a guest. The call changes data. You can repeat it with  the same body. It returns the saved theme. The call returns 400 if `theme` is missing or `pluginTheme` is too  long, even a blank one. The `theme` and `pluginTheme` fields of `GET api/2.0/people/@self` have the same values.
     * @summary Change the portal theme
     * @param {PeopleThemeApiChangePortalThemeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThemeApi
     */
    public changePortalTheme(requestParameters: ThemeApiChangePortalThemeRequest = {}, options?: RawAxiosRequestConfig) {
        return ThemeApiFp(this.configuration).changePortalTheme(requestParameters.darkThemeSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the interface theme of the caller, which is `Base`, `Dark`, or `System`. The theme belongs to the  account, not to the portal. Any signed-in user can call it, including a guest. The call is read-only. If the  caller has never chosen a theme, the call returns `System` with no `pluginTheme`. The `theme` and `pluginTheme`  fields of `GET api/2.0/people/@self` have the same values.
     * @summary Get the portal theme
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThemeApi
     */
    public getPortalTheme(options?: RawAxiosRequestConfig) {
        return ThemeApiFp(this.configuration).getPortalTheme(options).then((request) => request(this.axios, this.basePath));
    }
}

