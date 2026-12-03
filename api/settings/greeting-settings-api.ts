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
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { GreetingSettingsRequestDto } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
/**
 * GreetingSettingsApi - axios parameter creator
 * @export
 */
export const GreetingSettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the greeting title of the current portal as a plain string. The portal shows it as the welcome heading  on the sign-in page and keeps it as the portal name. Any signed-in user can call it, including a guest. The  call is read-only. The answer is never empty. If the portal has no title, the call returns the built-in  default caption in the language of the caller. So the answer cannot tell a saved title from the  default one. To check that, use `GET api/2.0/settings/greetingsettings/isdefault`. The `greetingSettings`  field of `GET api/2.0/settings` has the same string. The title is not the portal address or the white-label  logo text. To read the logo text, use `GET api/2.0/settings/whitelabel/logotext`.
         * @summary Get greeting settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-greeting-settings/
         */
        getGreetingSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/greetingsettings`;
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
         * Returns whether the current portal shows the built-in greeting caption instead of a title of its own. Any  signed-in user can call it, including a guest. The call is read-only. It returns `true` while the portal  stores no title, and `false` after a non-empty title is saved. The portal stores no title after an empty  `title` is saved. It also stores none after `POST api/2.0/settings/greetingsettings/restore` if the  installation configures no portal name. For a missing title, `GET api/2.0/settings/greetingsettings` returns  the default caption. So only this call tells the default greeting from a custom title with the same words.  The answer covers only the greeting title. To check the white-label logos and logo text, use  `GET api/2.0/settings/whitelabel/logos/isdefault` and `GET api/2.0/settings/whitelabel/logotext/isdefault`.
         * @summary Check the default greeting settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIsDefaultGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-default-greeting-settings/
         */
        getIsDefaultGreetingSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/greetingsettings/isdefault`;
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
         * Resets the greeting title of the current portal to the portal name configured for the installation. If the  installation configures no name, the stored title becomes empty. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the change  applies immediately to every user of the portal. You can repeat it, and a second call changes nothing. It  returns the title in force after the reset. For an empty title, it returns the localized default caption.  Then `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. The call does not reset the portal  logos or the white-label logo text. To reset them, use `PUT api/2.0/settings/whitelabel/logos/restore` and  `PUT api/2.0/settings/whitelabel/logotext/restore`. To set a custom title, use  `POST api/2.0/settings/greetingsettings`.
         * @summary Restore the greeting settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for restoreGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/restore-greeting-settings/
         */
        restoreGreetingSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/greetingsettings/restore`;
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
         * Replaces the greeting title of the current portal with `title` and stores it as the portal name. An empty  `title` clears the title. Then the portal shows the built-in default caption, and  `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the new  title applies immediately to every user of the portal. You can repeat it with the same body. On a free or  trial cloud plan, the call checks the title against the character rule of the installation. A paid cloud plan  and a server installation skip this check. The call returns a localized confirmation message, not the stored  title. To read the title, use `GET api/2.0/settings/greetingsettings`. The call returns 400 if `title` is  missing, too long, or breaks the character rule.
         * @summary Save the greeting settings
         * @param {GreetingSettingsRequestDto} [greetingSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-greeting-settings/
         */
        saveGreetingSettings: async (greetingSettingsRequestDto?: GreetingSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/greetingsettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(greetingSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * GreetingSettingsApi - functional programming interface
 * @export
 */
export const GreetingSettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = GreetingSettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the greeting title of the current portal as a plain string. The portal shows it as the welcome heading  on the sign-in page and keeps it as the portal name. Any signed-in user can call it, including a guest. The  call is read-only. The answer is never empty. If the portal has no title, the call returns the built-in  default caption in the language of the caller. So the answer cannot tell a saved title from the  default one. To check that, use `GET api/2.0/settings/greetingsettings/isdefault`. The `greetingSettings`  field of `GET api/2.0/settings` has the same string. The title is not the portal address or the white-label  logo text. To read the logo text, use `GET api/2.0/settings/whitelabel/logotext`.
         * @summary Get greeting settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-greeting-settings/
         */
        async getGreetingSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getGreetingSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['GreetingSettingsApi.getGreetingSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the current portal shows the built-in greeting caption instead of a title of its own. Any  signed-in user can call it, including a guest. The call is read-only. It returns `true` while the portal  stores no title, and `false` after a non-empty title is saved. The portal stores no title after an empty  `title` is saved. It also stores none after `POST api/2.0/settings/greetingsettings/restore` if the  installation configures no portal name. For a missing title, `GET api/2.0/settings/greetingsettings` returns  the default caption. So only this call tells the default greeting from a custom title with the same words.  The answer covers only the greeting title. To check the white-label logos and logo text, use  `GET api/2.0/settings/whitelabel/logos/isdefault` and `GET api/2.0/settings/whitelabel/logotext/isdefault`.
         * @summary Check the default greeting settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIsDefaultGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-default-greeting-settings/
         */
        async getIsDefaultGreetingSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getIsDefaultGreetingSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['GreetingSettingsApi.getIsDefaultGreetingSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Resets the greeting title of the current portal to the portal name configured for the installation. If the  installation configures no name, the stored title becomes empty. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the change  applies immediately to every user of the portal. You can repeat it, and a second call changes nothing. It  returns the title in force after the reset. For an empty title, it returns the localized default caption.  Then `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. The call does not reset the portal  logos or the white-label logo text. To reset them, use `PUT api/2.0/settings/whitelabel/logos/restore` and  `PUT api/2.0/settings/whitelabel/logotext/restore`. To set a custom title, use  `POST api/2.0/settings/greetingsettings`.
         * @summary Restore the greeting settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for restoreGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/restore-greeting-settings/
         */
        async restoreGreetingSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.restoreGreetingSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['GreetingSettingsApi.restoreGreetingSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the greeting title of the current portal with `title` and stores it as the portal name. An empty  `title` clears the title. Then the portal shows the built-in default caption, and  `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the new  title applies immediately to every user of the portal. You can repeat it with the same body. On a free or  trial cloud plan, the call checks the title against the character rule of the installation. A paid cloud plan  and a server installation skip this check. The call returns a localized confirmation message, not the stored  title. To read the title, use `GET api/2.0/settings/greetingsettings`. The call returns 400 if `title` is  missing, too long, or breaks the character rule.
         * @summary Save the greeting settings
         * @param {GreetingSettingsRequestDto} [greetingSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-greeting-settings/
         */
        async saveGreetingSettings(greetingSettingsRequestDto?: GreetingSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveGreetingSettings(greetingSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['GreetingSettingsApi.saveGreetingSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * GreetingSettingsApi - factory interface
 * @export
 */
export const GreetingSettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = GreetingSettingsApiFp(configuration)
    return {
        /**
         * Returns the greeting title of the current portal as a plain string. The portal shows it as the welcome heading  on the sign-in page and keeps it as the portal name. Any signed-in user can call it, including a guest. The  call is read-only. The answer is never empty. If the portal has no title, the call returns the built-in  default caption in the language of the caller. So the answer cannot tell a saved title from the  default one. To check that, use `GET api/2.0/settings/greetingsettings/isdefault`. The `greetingSettings`  field of `GET api/2.0/settings` has the same string. The title is not the portal address or the white-label  logo text. To read the logo text, use `GET api/2.0/settings/whitelabel/logotext`.
         * @summary Get greeting settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-greeting-settings/
         * @throws {RequiredError}
         */
        getGreetingSettings(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getGreetingSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the current portal shows the built-in greeting caption instead of a title of its own. Any  signed-in user can call it, including a guest. The call is read-only. It returns `true` while the portal  stores no title, and `false` after a non-empty title is saved. The portal stores no title after an empty  `title` is saved. It also stores none after `POST api/2.0/settings/greetingsettings/restore` if the  installation configures no portal name. For a missing title, `GET api/2.0/settings/greetingsettings` returns  the default caption. So only this call tells the default greeting from a custom title with the same words.  The answer covers only the greeting title. To check the white-label logos and logo text, use  `GET api/2.0/settings/whitelabel/logos/isdefault` and `GET api/2.0/settings/whitelabel/logotext/isdefault`.
         * @summary Check the default greeting settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getIsDefaultGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-default-greeting-settings/
         * @throws {RequiredError}
         */
        getIsDefaultGreetingSettings(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.getIsDefaultGreetingSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Resets the greeting title of the current portal to the portal name configured for the installation. If the  installation configures no name, the stored title becomes empty. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the change  applies immediately to every user of the portal. You can repeat it, and a second call changes nothing. It  returns the title in force after the reset. For an empty title, it returns the localized default caption.  Then `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. The call does not reset the portal  logos or the white-label logo text. To reset them, use `PUT api/2.0/settings/whitelabel/logos/restore` and  `PUT api/2.0/settings/whitelabel/logotext/restore`. To set a custom title, use  `POST api/2.0/settings/greetingsettings`.
         * @summary Restore the greeting settings
         * @param {*} [options] Override http request option.
         * REST API Reference for restoreGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/restore-greeting-settings/
         * @throws {RequiredError}
         */
        restoreGreetingSettings(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.restoreGreetingSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the greeting title of the current portal with `title` and stores it as the portal name. An empty  `title` clears the title. Then the portal shows the built-in default caption, and  `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the new  title applies immediately to every user of the portal. You can repeat it with the same body. On a free or  trial cloud plan, the call checks the title against the character rule of the installation. A paid cloud plan  and a server installation skip this check. The call returns a localized confirmation message, not the stored  title. To read the title, use `GET api/2.0/settings/greetingsettings`. The call returns 400 if `title` is  missing, too long, or breaks the character rule.
         * @summary Save the greeting settings
         * @param {GreetingSettingsApiSaveGreetingSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveGreetingSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-greeting-settings/
         * @throws {RequiredError}
         */
        saveGreetingSettings(requestParameters: GreetingSettingsApiSaveGreetingSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.saveGreetingSettings(requestParameters.greetingSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for saveGreetingSettings operation in GreetingSettingsApi.
 * @export
 * @interface GreetingSettingsApiSaveGreetingSettingsRequest
 */
export interface GreetingSettingsApiSaveGreetingSettingsRequest {
    /**
     * 
     * @type {GreetingSettingsRequestDto}
     * @memberof GreetingSettingsApiSaveGreetingSettings
     */
    readonly greetingSettingsRequestDto?: GreetingSettingsRequestDto
}

/**
 * GreetingSettingsApi - object-oriented interface
 * @export
 * @class GreetingSettingsApi
 * @extends {BaseAPI}
 */
export class GreetingSettingsApi extends BaseAPI {
    /**
     * Returns the greeting title of the current portal as a plain string. The portal shows it as the welcome heading  on the sign-in page and keeps it as the portal name. Any signed-in user can call it, including a guest. The  call is read-only. The answer is never empty. If the portal has no title, the call returns the built-in  default caption in the language of the caller. So the answer cannot tell a saved title from the  default one. To check that, use `GET api/2.0/settings/greetingsettings/isdefault`. The `greetingSettings`  field of `GET api/2.0/settings` has the same string. The title is not the portal address or the white-label  logo text. To read the logo text, use `GET api/2.0/settings/whitelabel/logotext`.
     * @summary Get greeting settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof GreetingSettingsApi
     */
    public getGreetingSettings(options?: RawAxiosRequestConfig) {
        return GreetingSettingsApiFp(this.configuration).getGreetingSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the current portal shows the built-in greeting caption instead of a title of its own. Any  signed-in user can call it, including a guest. The call is read-only. It returns `true` while the portal  stores no title, and `false` after a non-empty title is saved. The portal stores no title after an empty  `title` is saved. It also stores none after `POST api/2.0/settings/greetingsettings/restore` if the  installation configures no portal name. For a missing title, `GET api/2.0/settings/greetingsettings` returns  the default caption. So only this call tells the default greeting from a custom title with the same words.  The answer covers only the greeting title. To check the white-label logos and logo text, use  `GET api/2.0/settings/whitelabel/logos/isdefault` and `GET api/2.0/settings/whitelabel/logotext/isdefault`.
     * @summary Check the default greeting settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof GreetingSettingsApi
     */
    public getIsDefaultGreetingSettings(options?: RawAxiosRequestConfig) {
        return GreetingSettingsApiFp(this.configuration).getIsDefaultGreetingSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Resets the greeting title of the current portal to the portal name configured for the installation. If the  installation configures no name, the stored title becomes empty. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the change  applies immediately to every user of the portal. You can repeat it, and a second call changes nothing. It  returns the title in force after the reset. For an empty title, it returns the localized default caption.  Then `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. The call does not reset the portal  logos or the white-label logo text. To reset them, use `PUT api/2.0/settings/whitelabel/logos/restore` and  `PUT api/2.0/settings/whitelabel/logotext/restore`. To set a custom title, use  `POST api/2.0/settings/greetingsettings`.
     * @summary Restore the greeting settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof GreetingSettingsApi
     */
    public restoreGreetingSettings(options?: RawAxiosRequestConfig) {
        return GreetingSettingsApiFp(this.configuration).restoreGreetingSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the greeting title of the current portal with `title` and stores it as the portal name. An empty  `title` clears the title. Then the portal shows the built-in default caption, and  `GET api/2.0/settings/greetingsettings/isdefault` returns `true`. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and the new  title applies immediately to every user of the portal. You can repeat it with the same body. On a free or  trial cloud plan, the call checks the title against the character rule of the installation. A paid cloud plan  and a server installation skip this check. The call returns a localized confirmation message, not the stored  title. To read the title, use `GET api/2.0/settings/greetingsettings`. The call returns 400 if `title` is  missing, too long, or breaks the character rule.
     * @summary Save the greeting settings
     * @param {SettingsGreetingSettingsApiSaveGreetingSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof GreetingSettingsApi
     */
    public saveGreetingSettings(requestParameters: GreetingSettingsApiSaveGreetingSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return GreetingSettingsApiFp(this.configuration).saveGreetingSettings(requestParameters.greetingSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

