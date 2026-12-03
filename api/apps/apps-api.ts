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
import type { AppArrayWrapper } from '../../models';
// @ts-ignore
import type { AppWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { JsonValueWrapper } from '../../models';
// @ts-ignore
import type { SetAppEnabledRequest } from '../../models';
// @ts-ignore
import type { SetAppSettingsRequest } from '../../models';
/**
 * AppsApi - axios parameter creator
 * @export
 */
export const AppsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns one portal application with its state on the current portal. An application is a feature module that  the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Any signed-in user can call it. The call is read-only. The `settings`  field is empty until the portal saves settings for the application. To read only the settings, use  `GET api/2.0/apps/{id}/settings`. If the installation has no application with this identifier, the call  returns 404.
         * @summary Get an app
         * @param {string} id The application to read, by the identifier `GET api/2.0/apps` reports - one of the feature modules the portal  can turn on, such as `ai-room` or `docs-cloud`. An identifier not declared in the installation configuration  answers 404, which is also how a caller learns that an application does not exist here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for get operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get/
         */
        get: async (id: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('get', 'id', id)

            const localVarPath = `/api/2.0/apps/{id}`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
         * Returns all portal applications of the installation, each with its state on the current portal. An application  is a feature module that the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. The  installation configuration sets the list and the default state of each application. The API cannot add or  remove applications. Any signed-in user can call it. The call is read-only. The list follows the order of the  configuration, without paging or a total. The `settings` field is empty until the portal saves settings for  the application. An empty list means that the installation has no applications, not that all are turned off. To  read one application, use `GET api/2.0/apps/{id}`. To change the state or the settings, use  `PUT api/2.0/apps/{id}/enabled` or `PUT api/2.0/apps/{id}/settings`.
         * @summary Get all apps
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAll operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all/
         */
        getAll: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/apps`;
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
         * Returns only the settings of one portal application on the current portal. The answer is the saved JSON value  itself, not an application object. Take the identifier from `GET api/2.0/apps`. It is case-sensitive. Any  signed-in user can call it. The call is read-only. The portal returns the value as it was saved and never checks  its shape. An empty result means that the portal has no saved settings for the application. Then the application  uses its own defaults. To read the enabled state, use `GET api/2.0/apps/{id}`. If the installation has no  application with this identifier, the call returns 404.
         * @summary Get app settings
         * @param {string} id The application to read, by the identifier `GET api/2.0/apps` reports - one of the feature modules the portal  can turn on, such as `ai-room` or `docs-cloud`. An identifier not declared in the installation configuration  answers 404, which is also how a caller learns that an application does not exist here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-settings/
         */
        getSettings: async (id: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getSettings', 'id', id)

            const localVarPath = `/api/2.0/apps/{id}/settings`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
         * Turns one portal application on or off for the current portal. Take the identifier from `GET api/2.0/apps`. It  is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call changes data. It saves the flag for this portal instead of the default from the  configuration. You can repeat it with the same body. Turning an application off keeps its saved settings. They  apply again when you turn it on. The call returns the application in its new state, with its settings. To  change the settings, use `PUT api/2.0/apps/{id}/settings`. The call returns 400 if the body is not valid JSON or  has no `enabled` field. If the installation has no application with this identifier, the call returns 404.
         * @summary Enable or disable an app
         * @param {string} id The application to switch, by the identifier `GET api/2.0/apps` reports. It has to be an application declared  in the installation configuration; an unknown identifier answers 404 rather than creating anything.
         * @param {SetAppEnabledRequest} setAppEnabledRequest The new state of the application. Only the enabled flag travels here; the settings document is changed  through `PUT api/2.0/apps/{id}/settings`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setEnabled operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-enabled/
         */
        setEnabled: async (id: string, setAppEnabledRequest: SetAppEnabledRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setEnabled', 'id', id)
            // verify required parameter 'setAppEnabledRequest' is not null or undefined
            assertParamExists('setEnabled', 'setAppEnabledRequest', setAppEnabledRequest)

            const localVarPath = `/api/2.0/apps/{id}/enabled`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(setAppEnabledRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Saves the settings of one portal application for the current portal. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and you can repeat it with the same body. It  replaces the whole saved value and does not merge into it. So first read the current value with  `GET api/2.0/apps/{id}/settings`, change it, and send it complete. The portal accepts any JSON value and never  checks its shape. If `settings` is `null` or missing, the call deletes the saved value. Then the application  uses its own defaults. The call returns the application in its new state, with the saved settings. It does not  change the enabled state. To turn the application on or off, use `PUT api/2.0/apps/{id}/enabled`. The call  returns 400 if the body is not valid JSON. If the installation has no application with this identifier, the  call returns 404.
         * @summary Save app settings
         * @param {string} id The application whose configuration is stored, by the identifier `GET api/2.0/apps` reports. An identifier  not declared in the installation configuration answers 404.
         * @param {SetAppSettingsRequest} setAppSettingsRequest The configuration to store for this portal, replacing whatever was stored before.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-settings/
         */
        setSettings: async (id: string, setAppSettingsRequest: SetAppSettingsRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setSettings', 'id', id)
            // verify required parameter 'setAppSettingsRequest' is not null or undefined
            assertParamExists('setSettings', 'setAppSettingsRequest', setAppSettingsRequest)

            const localVarPath = `/api/2.0/apps/{id}/settings`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(setAppSettingsRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * AppsApi - functional programming interface
 * @export
 */
export const AppsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = AppsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns one portal application with its state on the current portal. An application is a feature module that  the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Any signed-in user can call it. The call is read-only. The `settings`  field is empty until the portal saves settings for the application. To read only the settings, use  `GET api/2.0/apps/{id}/settings`. If the installation has no application with this identifier, the call  returns 404.
         * @summary Get an app
         * @param {string} id The application to read, by the identifier `GET api/2.0/apps` reports - one of the feature modules the portal  can turn on, such as `ai-room` or `docs-cloud`. An identifier not declared in the installation configuration  answers 404, which is also how a caller learns that an application does not exist here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for get operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get/
         */
        async get(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AppWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.get(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AppsApi.get']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns all portal applications of the installation, each with its state on the current portal. An application  is a feature module that the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. The  installation configuration sets the list and the default state of each application. The API cannot add or  remove applications. Any signed-in user can call it. The call is read-only. The list follows the order of the  configuration, without paging or a total. The `settings` field is empty until the portal saves settings for  the application. An empty list means that the installation has no applications, not that all are turned off. To  read one application, use `GET api/2.0/apps/{id}`. To change the state or the settings, use  `PUT api/2.0/apps/{id}/enabled` or `PUT api/2.0/apps/{id}/settings`.
         * @summary Get all apps
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAll operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all/
         */
        async getAll(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AppArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAll(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AppsApi.getAll']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns only the settings of one portal application on the current portal. The answer is the saved JSON value  itself, not an application object. Take the identifier from `GET api/2.0/apps`. It is case-sensitive. Any  signed-in user can call it. The call is read-only. The portal returns the value as it was saved and never checks  its shape. An empty result means that the portal has no saved settings for the application. Then the application  uses its own defaults. To read the enabled state, use `GET api/2.0/apps/{id}`. If the installation has no  application with this identifier, the call returns 404.
         * @summary Get app settings
         * @param {string} id The application to read, by the identifier `GET api/2.0/apps` reports - one of the feature modules the portal  can turn on, such as `ai-room` or `docs-cloud`. An identifier not declared in the installation configuration  answers 404, which is also how a caller learns that an application does not exist here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-settings/
         */
        async getSettings(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<JsonValueWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSettings(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AppsApi.getSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns one portal application on or off for the current portal. Take the identifier from `GET api/2.0/apps`. It  is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call changes data. It saves the flag for this portal instead of the default from the  configuration. You can repeat it with the same body. Turning an application off keeps its saved settings. They  apply again when you turn it on. The call returns the application in its new state, with its settings. To  change the settings, use `PUT api/2.0/apps/{id}/settings`. The call returns 400 if the body is not valid JSON or  has no `enabled` field. If the installation has no application with this identifier, the call returns 404.
         * @summary Enable or disable an app
         * @param {string} id The application to switch, by the identifier `GET api/2.0/apps` reports. It has to be an application declared  in the installation configuration; an unknown identifier answers 404 rather than creating anything.
         * @param {SetAppEnabledRequest} setAppEnabledRequest The new state of the application. Only the enabled flag travels here; the settings document is changed  through `PUT api/2.0/apps/{id}/settings`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setEnabled operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-enabled/
         */
        async setEnabled(id: string, setAppEnabledRequest: SetAppEnabledRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AppWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setEnabled(id, setAppEnabledRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AppsApi.setEnabled']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Saves the settings of one portal application for the current portal. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and you can repeat it with the same body. It  replaces the whole saved value and does not merge into it. So first read the current value with  `GET api/2.0/apps/{id}/settings`, change it, and send it complete. The portal accepts any JSON value and never  checks its shape. If `settings` is `null` or missing, the call deletes the saved value. Then the application  uses its own defaults. The call returns the application in its new state, with the saved settings. It does not  change the enabled state. To turn the application on or off, use `PUT api/2.0/apps/{id}/enabled`. The call  returns 400 if the body is not valid JSON. If the installation has no application with this identifier, the  call returns 404.
         * @summary Save app settings
         * @param {string} id The application whose configuration is stored, by the identifier `GET api/2.0/apps` reports. An identifier  not declared in the installation configuration answers 404.
         * @param {SetAppSettingsRequest} setAppSettingsRequest The configuration to store for this portal, replacing whatever was stored before.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-settings/
         */
        async setSettings(id: string, setAppSettingsRequest: SetAppSettingsRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AppWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setSettings(id, setAppSettingsRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AppsApi.setSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * AppsApi - factory interface
 * @export
 */
export const AppsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = AppsApiFp(configuration)
    return {
        /**
         * Returns one portal application with its state on the current portal. An application is a feature module that  the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Any signed-in user can call it. The call is read-only. The `settings`  field is empty until the portal saves settings for the application. To read only the settings, use  `GET api/2.0/apps/{id}/settings`. If the installation has no application with this identifier, the call  returns 404.
         * @summary Get an app
         * @param {AppsApiGetRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for get operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get/
         * @throws {RequiredError}
         */
        get(requestParameters: AppsApiGetRequest, options?: RawAxiosRequestConfig): AxiosPromise<AppWrapper> {
            return localVarFp.get(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns all portal applications of the installation, each with its state on the current portal. An application  is a feature module that the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. The  installation configuration sets the list and the default state of each application. The API cannot add or  remove applications. Any signed-in user can call it. The call is read-only. The list follows the order of the  configuration, without paging or a total. The `settings` field is empty until the portal saves settings for  the application. An empty list means that the installation has no applications, not that all are turned off. To  read one application, use `GET api/2.0/apps/{id}`. To change the state or the settings, use  `PUT api/2.0/apps/{id}/enabled` or `PUT api/2.0/apps/{id}/settings`.
         * @summary Get all apps
         * @param {*} [options] Override http request option.
         * REST API Reference for getAll operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all/
         * @throws {RequiredError}
         */
        getAll(options?: RawAxiosRequestConfig): AxiosPromise<AppArrayWrapper> {
            return localVarFp.getAll(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns only the settings of one portal application on the current portal. The answer is the saved JSON value  itself, not an application object. Take the identifier from `GET api/2.0/apps`. It is case-sensitive. Any  signed-in user can call it. The call is read-only. The portal returns the value as it was saved and never checks  its shape. An empty result means that the portal has no saved settings for the application. Then the application  uses its own defaults. To read the enabled state, use `GET api/2.0/apps/{id}`. If the installation has no  application with this identifier, the call returns 404.
         * @summary Get app settings
         * @param {AppsApiGetSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-settings/
         * @throws {RequiredError}
         */
        getSettings(requestParameters: AppsApiGetSettingsRequest, options?: RawAxiosRequestConfig): AxiosPromise<JsonValueWrapper> {
            return localVarFp.getSettings(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns one portal application on or off for the current portal. Take the identifier from `GET api/2.0/apps`. It  is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call changes data. It saves the flag for this portal instead of the default from the  configuration. You can repeat it with the same body. Turning an application off keeps its saved settings. They  apply again when you turn it on. The call returns the application in its new state, with its settings. To  change the settings, use `PUT api/2.0/apps/{id}/settings`. The call returns 400 if the body is not valid JSON or  has no `enabled` field. If the installation has no application with this identifier, the call returns 404.
         * @summary Enable or disable an app
         * @param {AppsApiSetEnabledRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setEnabled operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-enabled/
         * @throws {RequiredError}
         */
        setEnabled(requestParameters: AppsApiSetEnabledRequest, options?: RawAxiosRequestConfig): AxiosPromise<AppWrapper> {
            return localVarFp.setEnabled(requestParameters.id, requestParameters.setAppEnabledRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Saves the settings of one portal application for the current portal. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and you can repeat it with the same body. It  replaces the whole saved value and does not merge into it. So first read the current value with  `GET api/2.0/apps/{id}/settings`, change it, and send it complete. The portal accepts any JSON value and never  checks its shape. If `settings` is `null` or missing, the call deletes the saved value. Then the application  uses its own defaults. The call returns the application in its new state, with the saved settings. It does not  change the enabled state. To turn the application on or off, use `PUT api/2.0/apps/{id}/enabled`. The call  returns 400 if the body is not valid JSON. If the installation has no application with this identifier, the  call returns 404.
         * @summary Save app settings
         * @param {AppsApiSetSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-settings/
         * @throws {RequiredError}
         */
        setSettings(requestParameters: AppsApiSetSettingsRequest, options?: RawAxiosRequestConfig): AxiosPromise<AppWrapper> {
            return localVarFp.setSettings(requestParameters.id, requestParameters.setAppSettingsRequest, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for get operation in AppsApi.
 * @export
 * @interface AppsApiGetRequest
 */
export interface AppsApiGetRequest {
    /**
     * The application to read, by the identifier `GET api/2.0/apps` reports - one of the feature modules the portal  can turn on, such as `ai-room` or `docs-cloud`. An identifier not declared in the installation configuration  answers 404, which is also how a caller learns that an application does not exist here.
     * @type {string}
     * @memberof AppsApiGet
     */
    readonly id: string
}

/**
 * Request parameters for getSettings operation in AppsApi.
 * @export
 * @interface AppsApiGetSettingsRequest
 */
export interface AppsApiGetSettingsRequest {
    /**
     * The application to read, by the identifier `GET api/2.0/apps` reports - one of the feature modules the portal  can turn on, such as `ai-room` or `docs-cloud`. An identifier not declared in the installation configuration  answers 404, which is also how a caller learns that an application does not exist here.
     * @type {string}
     * @memberof AppsApiGetSettings
     */
    readonly id: string
}

/**
 * Request parameters for setEnabled operation in AppsApi.
 * @export
 * @interface AppsApiSetEnabledRequest
 */
export interface AppsApiSetEnabledRequest {
    /**
     * The application to switch, by the identifier `GET api/2.0/apps` reports. It has to be an application declared  in the installation configuration; an unknown identifier answers 404 rather than creating anything.
     * @type {string}
     * @memberof AppsApiSetEnabled
     */
    readonly id: string

    /**
     * The new state of the application. Only the enabled flag travels here; the settings document is changed  through `PUT api/2.0/apps/{id}/settings`.
     * @type {SetAppEnabledRequest}
     * @memberof AppsApiSetEnabled
     */
    readonly setAppEnabledRequest: SetAppEnabledRequest
}

/**
 * Request parameters for setSettings operation in AppsApi.
 * @export
 * @interface AppsApiSetSettingsRequest
 */
export interface AppsApiSetSettingsRequest {
    /**
     * The application whose configuration is stored, by the identifier `GET api/2.0/apps` reports. An identifier  not declared in the installation configuration answers 404.
     * @type {string}
     * @memberof AppsApiSetSettings
     */
    readonly id: string

    /**
     * The configuration to store for this portal, replacing whatever was stored before.
     * @type {SetAppSettingsRequest}
     * @memberof AppsApiSetSettings
     */
    readonly setAppSettingsRequest: SetAppSettingsRequest
}

/**
 * AppsApi - object-oriented interface
 * @export
 * @class AppsApi
 * @extends {BaseAPI}
 */
export class AppsApi extends BaseAPI {
    /**
     * Returns one portal application with its state on the current portal. An application is a feature module that  the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Any signed-in user can call it. The call is read-only. The `settings`  field is empty until the portal saves settings for the application. To read only the settings, use  `GET api/2.0/apps/{id}/settings`. If the installation has no application with this identifier, the call  returns 404.
     * @summary Get an app
     * @param {AppsApiGetRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AppsApi
     */
    public get(requestParameters: AppsApiGetRequest, options?: RawAxiosRequestConfig) {
        return AppsApiFp(this.configuration).get(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns all portal applications of the installation, each with its state on the current portal. An application  is a feature module that the portal can turn on and configure, such as `ai-rooms` or `docs-cloud`. The  installation configuration sets the list and the default state of each application. The API cannot add or  remove applications. Any signed-in user can call it. The call is read-only. The list follows the order of the  configuration, without paging or a total. The `settings` field is empty until the portal saves settings for  the application. An empty list means that the installation has no applications, not that all are turned off. To  read one application, use `GET api/2.0/apps/{id}`. To change the state or the settings, use  `PUT api/2.0/apps/{id}/enabled` or `PUT api/2.0/apps/{id}/settings`.
     * @summary Get all apps
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AppsApi
     */
    public getAll(options?: RawAxiosRequestConfig) {
        return AppsApiFp(this.configuration).getAll(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns only the settings of one portal application on the current portal. The answer is the saved JSON value  itself, not an application object. Take the identifier from `GET api/2.0/apps`. It is case-sensitive. Any  signed-in user can call it. The call is read-only. The portal returns the value as it was saved and never checks  its shape. An empty result means that the portal has no saved settings for the application. Then the application  uses its own defaults. To read the enabled state, use `GET api/2.0/apps/{id}`. If the installation has no  application with this identifier, the call returns 404.
     * @summary Get app settings
     * @param {AppsApiGetSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AppsApi
     */
    public getSettings(requestParameters: AppsApiGetSettingsRequest, options?: RawAxiosRequestConfig) {
        return AppsApiFp(this.configuration).getSettings(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns one portal application on or off for the current portal. Take the identifier from `GET api/2.0/apps`. It  is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call changes data. It saves the flag for this portal instead of the default from the  configuration. You can repeat it with the same body. Turning an application off keeps its saved settings. They  apply again when you turn it on. The call returns the application in its new state, with its settings. To  change the settings, use `PUT api/2.0/apps/{id}/settings`. The call returns 400 if the body is not valid JSON or  has no `enabled` field. If the installation has no application with this identifier, the call returns 404.
     * @summary Enable or disable an app
     * @param {AppsApiSetEnabledRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AppsApi
     */
    public setEnabled(requestParameters: AppsApiSetEnabledRequest, options?: RawAxiosRequestConfig) {
        return AppsApiFp(this.configuration).setEnabled(requestParameters.id, requestParameters.setAppEnabledRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Saves the settings of one portal application for the current portal. Take the identifier from  `GET api/2.0/apps`. It is case-sensitive. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and you can repeat it with the same body. It  replaces the whole saved value and does not merge into it. So first read the current value with  `GET api/2.0/apps/{id}/settings`, change it, and send it complete. The portal accepts any JSON value and never  checks its shape. If `settings` is `null` or missing, the call deletes the saved value. Then the application  uses its own defaults. The call returns the application in its new state, with the saved settings. It does not  change the enabled state. To turn the application on or off, use `PUT api/2.0/apps/{id}/enabled`. The call  returns 400 if the body is not valid JSON. If the installation has no application with this identifier, the  call returns 404.
     * @summary Save app settings
     * @param {AppsApiSetSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AppsApi
     */
    public setSettings(requestParameters: AppsApiSetSettingsRequest, options?: RawAxiosRequestConfig) {
        return AppsApiFp(this.configuration).setSettings(requestParameters.id, requestParameters.setAppSettingsRequest, options).then((request) => request(this.axios, this.basePath));
    }
}

