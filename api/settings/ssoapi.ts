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
import type { SsoSettingsConstantsWrapper } from '../../models';
// @ts-ignore
import type { SsoSettingsRequestDto } from '../../models';
// @ts-ignore
import type { SsoSettingsWrapper } from '../../models';
/**
 * SSOApi - axios parameter creator
 * @export
 */
export const SSOApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the built-in SSO configuration that a portal starts from. It has empty identity provider fields,  the usual SAML values, and SSO turned off. The values are the same for every portal and do not depend on the  saved configuration. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the plan of a cloud portal does not include SSO or SSO settings are hidden,  the call returns 402. The call is read-only. To create a configuration, fill in the identity provider entity  ID, sign-in URL, and certificates of the result. Then send it to `POST api/2.0/settings/ssov2`. To reset the  saved configuration to these values, use `DELETE api/2.0/settings/ssov2`.
         * @summary Get the default SSO settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDefaultSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-default-sso-settings-v2/
         */
        getDefaultSsoSettingsV2: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/ssov2/default`;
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
         * Returns the SAML single sign-on (SSO) configuration of the portal. Anyone can call it without signing in.  An anonymous caller gets only `hideAuthPage`, and every other field is empty. This flag says if the sign-in  page hides the built-in login form. It is false if a cloud plan lacks SSO or SSO settings are hidden. A  signed-in caller gets the full configuration and needs the EditPortalSettings permission. The portal owner  and DocSpace admins have it. Other signed-in callers get 403. If a cloud plan lacks SSO or SSO settings are  hidden, the call returns 402 to a signed-in caller. The call is read-only. An empty  login label comes back as `Single Sign-on`. A null `enableSso` means that SSO is off. For a blank  configuration, use `GET api/2.0/settings/ssov2/default`. For the values that the SAML fields accept, use  `GET api/2.0/settings/ssov2/constants`.
         * @summary Get the SSO settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-sso-settings-v2/
         */
        getSsoSettingsV2: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/ssov2`;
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
         * Returns every value that the SAML fields of the SSO configuration accept, grouped by field. The groups are  name ID formats, bindings, signing and encryption algorithms, and certificate uses. Any signed-in user can  call it. The call is read-only. The values are SAML URNs and algorithm URIs, so copy them into the  configuration as they are. The save call `POST api/2.0/settings/ssov2` stores these fields without checks.  So a misspelled value fails only later, at sign-in. The list is the same for every portal and changes only  with a new release, so you can cache it. For a configuration with the usual values, use  `GET api/2.0/settings/ssov2/default`.
         * @summary Get the SSO settings constants
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSsoSettingsV2Constants operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-sso-settings-v2-constants/
         */
        getSsoSettingsV2Constants: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/ssov2/constants`;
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
         * Deletes the SAML SSO configuration of the portal and saves the built-in default one instead. It returns the  saved configuration, which matches `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the plan of a cloud  portal does not include SSO or SSO settings are hidden, the call returns 402. The call cannot be undone, and  you can repeat it. It turns SSO off and deletes the identity provider addresses, certificates, attribute  mapping, and login label. It also unlinks every SSO account from the identity provider. These accounts  become ordinary portal accounts and keep their data and contacts. To keep a copy, first save the result of  `GET api/2.0/settings/ssov2`. To turn SSO off and keep the configuration, set `enableSso` to false in  `POST api/2.0/settings/ssov2`.
         * @summary Reset the SSO settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-sso-settings-v2/
         */
        resetSsoSettingsV2: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/ssov2`;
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
         * Replaces the SAML SSO configuration of the portal with the JSON object in `serializeSettings`. It returns the  saved configuration. The object is a full configuration, not a patch. Left-out fields become empty. Start from  `GET api/2.0/settings/ssov2` or `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If a cloud plan lacks SSO  or SSO settings are hidden, the call returns 402. The call changes data, and you can repeat it with the same  body. It changes a `usersType` other than room admin (1), DocSpace admin (3), or user (4) to 4. It saves an  empty login label as `Single Sign-on` and cuts a longer one to 100 characters. If `enableSso` is false or  missing, the call unlinks every SSO account from the identity provider. These accounts become ordinary portal  accounts. Turning SSO back on does not link them again. The call returns 400 if `serializeSettings` is empty,  the JSON `null`, or not valid JSON. A value of the wrong type also returns 400. It also returns 400 if the  JSON lacks `idpSettings` or `fieldMapping`. An empty entity ID, sign-in URL, first name, last name, or email  mapping also returns 400. A sign-in or sign-out URL that is not an absolute http or https address also returns  400. Then the call saves nothing. For the values of the SAML fields, use  `GET api/2.0/settings/ssov2/constants`.
         * @summary Save the SSO settings
         * @param {SsoSettingsRequestDto} [ssoSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-sso-settings-v2/
         */
        saveSsoSettingsV2: async (ssoSettingsRequestDto?: SsoSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/ssov2`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(ssoSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * SSOApi - functional programming interface
 * @export
 */
export const SSOApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = SSOApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the built-in SSO configuration that a portal starts from. It has empty identity provider fields,  the usual SAML values, and SSO turned off. The values are the same for every portal and do not depend on the  saved configuration. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the plan of a cloud portal does not include SSO or SSO settings are hidden,  the call returns 402. The call is read-only. To create a configuration, fill in the identity provider entity  ID, sign-in URL, and certificates of the result. Then send it to `POST api/2.0/settings/ssov2`. To reset the  saved configuration to these values, use `DELETE api/2.0/settings/ssov2`.
         * @summary Get the default SSO settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDefaultSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-default-sso-settings-v2/
         */
        async getDefaultSsoSettingsV2(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SsoSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getDefaultSsoSettingsV2(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SSOApi.getDefaultSsoSettingsV2']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the SAML single sign-on (SSO) configuration of the portal. Anyone can call it without signing in.  An anonymous caller gets only `hideAuthPage`, and every other field is empty. This flag says if the sign-in  page hides the built-in login form. It is false if a cloud plan lacks SSO or SSO settings are hidden. A  signed-in caller gets the full configuration and needs the EditPortalSettings permission. The portal owner  and DocSpace admins have it. Other signed-in callers get 403. If a cloud plan lacks SSO or SSO settings are  hidden, the call returns 402 to a signed-in caller. The call is read-only. An empty  login label comes back as `Single Sign-on`. A null `enableSso` means that SSO is off. For a blank  configuration, use `GET api/2.0/settings/ssov2/default`. For the values that the SAML fields accept, use  `GET api/2.0/settings/ssov2/constants`.
         * @summary Get the SSO settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-sso-settings-v2/
         */
        async getSsoSettingsV2(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SsoSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSsoSettingsV2(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SSOApi.getSsoSettingsV2']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns every value that the SAML fields of the SSO configuration accept, grouped by field. The groups are  name ID formats, bindings, signing and encryption algorithms, and certificate uses. Any signed-in user can  call it. The call is read-only. The values are SAML URNs and algorithm URIs, so copy them into the  configuration as they are. The save call `POST api/2.0/settings/ssov2` stores these fields without checks.  So a misspelled value fails only later, at sign-in. The list is the same for every portal and changes only  with a new release, so you can cache it. For a configuration with the usual values, use  `GET api/2.0/settings/ssov2/default`.
         * @summary Get the SSO settings constants
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSsoSettingsV2Constants operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-sso-settings-v2-constants/
         */
        async getSsoSettingsV2Constants(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SsoSettingsConstantsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSsoSettingsV2Constants(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SSOApi.getSsoSettingsV2Constants']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the SAML SSO configuration of the portal and saves the built-in default one instead. It returns the  saved configuration, which matches `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the plan of a cloud  portal does not include SSO or SSO settings are hidden, the call returns 402. The call cannot be undone, and  you can repeat it. It turns SSO off and deletes the identity provider addresses, certificates, attribute  mapping, and login label. It also unlinks every SSO account from the identity provider. These accounts  become ordinary portal accounts and keep their data and contacts. To keep a copy, first save the result of  `GET api/2.0/settings/ssov2`. To turn SSO off and keep the configuration, set `enableSso` to false in  `POST api/2.0/settings/ssov2`.
         * @summary Reset the SSO settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-sso-settings-v2/
         */
        async resetSsoSettingsV2(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SsoSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resetSsoSettingsV2(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SSOApi.resetSsoSettingsV2']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the SAML SSO configuration of the portal with the JSON object in `serializeSettings`. It returns the  saved configuration. The object is a full configuration, not a patch. Left-out fields become empty. Start from  `GET api/2.0/settings/ssov2` or `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If a cloud plan lacks SSO  or SSO settings are hidden, the call returns 402. The call changes data, and you can repeat it with the same  body. It changes a `usersType` other than room admin (1), DocSpace admin (3), or user (4) to 4. It saves an  empty login label as `Single Sign-on` and cuts a longer one to 100 characters. If `enableSso` is false or  missing, the call unlinks every SSO account from the identity provider. These accounts become ordinary portal  accounts. Turning SSO back on does not link them again. The call returns 400 if `serializeSettings` is empty,  the JSON `null`, or not valid JSON. A value of the wrong type also returns 400. It also returns 400 if the  JSON lacks `idpSettings` or `fieldMapping`. An empty entity ID, sign-in URL, first name, last name, or email  mapping also returns 400. A sign-in or sign-out URL that is not an absolute http or https address also returns  400. Then the call saves nothing. For the values of the SAML fields, use  `GET api/2.0/settings/ssov2/constants`.
         * @summary Save the SSO settings
         * @param {SsoSettingsRequestDto} [ssoSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-sso-settings-v2/
         */
        async saveSsoSettingsV2(ssoSettingsRequestDto?: SsoSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SsoSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveSsoSettingsV2(ssoSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SSOApi.saveSsoSettingsV2']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * SSOApi - factory interface
 * @export
 */
export const SSOApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = SSOApiFp(configuration)
    return {
        /**
         * Returns the built-in SSO configuration that a portal starts from. It has empty identity provider fields,  the usual SAML values, and SSO turned off. The values are the same for every portal and do not depend on the  saved configuration. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the plan of a cloud portal does not include SSO or SSO settings are hidden,  the call returns 402. The call is read-only. To create a configuration, fill in the identity provider entity  ID, sign-in URL, and certificates of the result. Then send it to `POST api/2.0/settings/ssov2`. To reset the  saved configuration to these values, use `DELETE api/2.0/settings/ssov2`.
         * @summary Get the default SSO settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getDefaultSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-default-sso-settings-v2/
         * @throws {RequiredError}
         */
        getDefaultSsoSettingsV2(options?: RawAxiosRequestConfig): AxiosPromise<SsoSettingsWrapper> {
            return localVarFp.getDefaultSsoSettingsV2(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the SAML single sign-on (SSO) configuration of the portal. Anyone can call it without signing in.  An anonymous caller gets only `hideAuthPage`, and every other field is empty. This flag says if the sign-in  page hides the built-in login form. It is false if a cloud plan lacks SSO or SSO settings are hidden. A  signed-in caller gets the full configuration and needs the EditPortalSettings permission. The portal owner  and DocSpace admins have it. Other signed-in callers get 403. If a cloud plan lacks SSO or SSO settings are  hidden, the call returns 402 to a signed-in caller. The call is read-only. An empty  login label comes back as `Single Sign-on`. A null `enableSso` means that SSO is off. For a blank  configuration, use `GET api/2.0/settings/ssov2/default`. For the values that the SAML fields accept, use  `GET api/2.0/settings/ssov2/constants`.
         * @summary Get the SSO settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-sso-settings-v2/
         * @throws {RequiredError}
         */
        getSsoSettingsV2(options?: RawAxiosRequestConfig): AxiosPromise<SsoSettingsWrapper> {
            return localVarFp.getSsoSettingsV2(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns every value that the SAML fields of the SSO configuration accept, grouped by field. The groups are  name ID formats, bindings, signing and encryption algorithms, and certificate uses. Any signed-in user can  call it. The call is read-only. The values are SAML URNs and algorithm URIs, so copy them into the  configuration as they are. The save call `POST api/2.0/settings/ssov2` stores these fields without checks.  So a misspelled value fails only later, at sign-in. The list is the same for every portal and changes only  with a new release, so you can cache it. For a configuration with the usual values, use  `GET api/2.0/settings/ssov2/default`.
         * @summary Get the SSO settings constants
         * @param {*} [options] Override http request option.
         * REST API Reference for getSsoSettingsV2Constants operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-sso-settings-v2-constants/
         * @throws {RequiredError}
         */
        getSsoSettingsV2Constants(options?: RawAxiosRequestConfig): AxiosPromise<SsoSettingsConstantsWrapper> {
            return localVarFp.getSsoSettingsV2Constants(options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the SAML SSO configuration of the portal and saves the built-in default one instead. It returns the  saved configuration, which matches `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the plan of a cloud  portal does not include SSO or SSO settings are hidden, the call returns 402. The call cannot be undone, and  you can repeat it. It turns SSO off and deletes the identity provider addresses, certificates, attribute  mapping, and login label. It also unlinks every SSO account from the identity provider. These accounts  become ordinary portal accounts and keep their data and contacts. To keep a copy, first save the result of  `GET api/2.0/settings/ssov2`. To turn SSO off and keep the configuration, set `enableSso` to false in  `POST api/2.0/settings/ssov2`.
         * @summary Reset the SSO settings
         * @param {*} [options] Override http request option.
         * REST API Reference for resetSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-sso-settings-v2/
         * @throws {RequiredError}
         */
        resetSsoSettingsV2(options?: RawAxiosRequestConfig): AxiosPromise<SsoSettingsWrapper> {
            return localVarFp.resetSsoSettingsV2(options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the SAML SSO configuration of the portal with the JSON object in `serializeSettings`. It returns the  saved configuration. The object is a full configuration, not a patch. Left-out fields become empty. Start from  `GET api/2.0/settings/ssov2` or `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If a cloud plan lacks SSO  or SSO settings are hidden, the call returns 402. The call changes data, and you can repeat it with the same  body. It changes a `usersType` other than room admin (1), DocSpace admin (3), or user (4) to 4. It saves an  empty login label as `Single Sign-on` and cuts a longer one to 100 characters. If `enableSso` is false or  missing, the call unlinks every SSO account from the identity provider. These accounts become ordinary portal  accounts. Turning SSO back on does not link them again. The call returns 400 if `serializeSettings` is empty,  the JSON `null`, or not valid JSON. A value of the wrong type also returns 400. It also returns 400 if the  JSON lacks `idpSettings` or `fieldMapping`. An empty entity ID, sign-in URL, first name, last name, or email  mapping also returns 400. A sign-in or sign-out URL that is not an absolute http or https address also returns  400. Then the call saves nothing. For the values of the SAML fields, use  `GET api/2.0/settings/ssov2/constants`.
         * @summary Save the SSO settings
         * @param {SSOApiSaveSsoSettingsV2Request} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveSsoSettingsV2 operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-sso-settings-v2/
         * @throws {RequiredError}
         */
        saveSsoSettingsV2(requestParameters: SSOApiSaveSsoSettingsV2Request = {}, options?: RawAxiosRequestConfig): AxiosPromise<SsoSettingsWrapper> {
            return localVarFp.saveSsoSettingsV2(requestParameters.ssoSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for saveSsoSettingsV2 operation in SSOApi.
 * @export
 * @interface SSOApiSaveSsoSettingsV2Request
 */
export interface SSOApiSaveSsoSettingsV2Request {
    /**
     * 
     * @type {SsoSettingsRequestDto}
     * @memberof SSOApiSaveSsoSettingsV2
     */
    readonly ssoSettingsRequestDto?: SsoSettingsRequestDto
}

/**
 * SSOApi - object-oriented interface
 * @export
 * @class SSOApi
 * @extends {BaseAPI}
 */
export class SSOApi extends BaseAPI {
    /**
     * Returns the built-in SSO configuration that a portal starts from. It has empty identity provider fields,  the usual SAML values, and SSO turned off. The values are the same for every portal and do not depend on the  saved configuration. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins  have. Other callers get 403. If the plan of a cloud portal does not include SSO or SSO settings are hidden,  the call returns 402. The call is read-only. To create a configuration, fill in the identity provider entity  ID, sign-in URL, and certificates of the result. Then send it to `POST api/2.0/settings/ssov2`. To reset the  saved configuration to these values, use `DELETE api/2.0/settings/ssov2`.
     * @summary Get the default SSO settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SSOApi
     */
    public getDefaultSsoSettingsV2(options?: RawAxiosRequestConfig) {
        return SSOApiFp(this.configuration).getDefaultSsoSettingsV2(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the SAML single sign-on (SSO) configuration of the portal. Anyone can call it without signing in.  An anonymous caller gets only `hideAuthPage`, and every other field is empty. This flag says if the sign-in  page hides the built-in login form. It is false if a cloud plan lacks SSO or SSO settings are hidden. A  signed-in caller gets the full configuration and needs the EditPortalSettings permission. The portal owner  and DocSpace admins have it. Other signed-in callers get 403. If a cloud plan lacks SSO or SSO settings are  hidden, the call returns 402 to a signed-in caller. The call is read-only. An empty  login label comes back as `Single Sign-on`. A null `enableSso` means that SSO is off. For a blank  configuration, use `GET api/2.0/settings/ssov2/default`. For the values that the SAML fields accept, use  `GET api/2.0/settings/ssov2/constants`.
     * @summary Get the SSO settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SSOApi
     */
    public getSsoSettingsV2(options?: RawAxiosRequestConfig) {
        return SSOApiFp(this.configuration).getSsoSettingsV2(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns every value that the SAML fields of the SSO configuration accept, grouped by field. The groups are  name ID formats, bindings, signing and encryption algorithms, and certificate uses. Any signed-in user can  call it. The call is read-only. The values are SAML URNs and algorithm URIs, so copy them into the  configuration as they are. The save call `POST api/2.0/settings/ssov2` stores these fields without checks.  So a misspelled value fails only later, at sign-in. The list is the same for every portal and changes only  with a new release, so you can cache it. For a configuration with the usual values, use  `GET api/2.0/settings/ssov2/default`.
     * @summary Get the SSO settings constants
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SSOApi
     */
    public getSsoSettingsV2Constants(options?: RawAxiosRequestConfig) {
        return SSOApiFp(this.configuration).getSsoSettingsV2Constants(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the SAML SSO configuration of the portal and saves the built-in default one instead. It returns the  saved configuration, which matches `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the plan of a cloud  portal does not include SSO or SSO settings are hidden, the call returns 402. The call cannot be undone, and  you can repeat it. It turns SSO off and deletes the identity provider addresses, certificates, attribute  mapping, and login label. It also unlinks every SSO account from the identity provider. These accounts  become ordinary portal accounts and keep their data and contacts. To keep a copy, first save the result of  `GET api/2.0/settings/ssov2`. To turn SSO off and keep the configuration, set `enableSso` to false in  `POST api/2.0/settings/ssov2`.
     * @summary Reset the SSO settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SSOApi
     */
    public resetSsoSettingsV2(options?: RawAxiosRequestConfig) {
        return SSOApiFp(this.configuration).resetSsoSettingsV2(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the SAML SSO configuration of the portal with the JSON object in `serializeSettings`. It returns the  saved configuration. The object is a full configuration, not a patch. Left-out fields become empty. Start from  `GET api/2.0/settings/ssov2` or `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If a cloud plan lacks SSO  or SSO settings are hidden, the call returns 402. The call changes data, and you can repeat it with the same  body. It changes a `usersType` other than room admin (1), DocSpace admin (3), or user (4) to 4. It saves an  empty login label as `Single Sign-on` and cuts a longer one to 100 characters. If `enableSso` is false or  missing, the call unlinks every SSO account from the identity provider. These accounts become ordinary portal  accounts. Turning SSO back on does not link them again. The call returns 400 if `serializeSettings` is empty,  the JSON `null`, or not valid JSON. A value of the wrong type also returns 400. It also returns 400 if the  JSON lacks `idpSettings` or `fieldMapping`. An empty entity ID, sign-in URL, first name, last name, or email  mapping also returns 400. A sign-in or sign-out URL that is not an absolute http or https address also returns  400. Then the call saves nothing. For the values of the SAML fields, use  `GET api/2.0/settings/ssov2/constants`.
     * @summary Save the SSO settings
     * @param {SettingsSSOApiSaveSsoSettingsV2Request} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SSOApi
     */
    public saveSsoSettingsV2(requestParameters: SSOApiSaveSsoSettingsV2Request = {}, options?: RawAxiosRequestConfig) {
        return SSOApiFp(this.configuration).saveSsoSettingsV2(requestParameters.ssoSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

