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
import type { CspRequestDto } from '../../models';
// @ts-ignore
import type { CspWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
/**
 * CSPApi - axios parameter creator
 * @export
 */
export const CSPApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Replaces the list of external domains that the Content Security Policy of the portal trusts. It returns the  stored list and the policy header of the portal. It also returns the value for the page of a private item\'s  link. Send the complete list in `domains`. An empty or omitted list restores the built-in policy of the portal.  Every domain becomes an allowed source for scripts, styles, images, fonts, frames, media, and connections.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data for the whole portal, and you can repeat it with the same body. The call returns 400  for an unreadable body, an invalid address, or an entry with non-ASCII characters. It then saves nothing. It  also returns 403 if the built header is larger than the installation allows, 15 KB by default. To read the  current policy, use `GET api/2.0/security/csp`.
         * @summary Configure CSP settings
         * @param {CspRequestDto} [cspRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for configureCsp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/configure-csp/
         */
        configureCsp: async (cspRequestDto?: CspRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/security/csp`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(cspRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the Content Security Policy of the portal, with the allowed external domains and the full header  value. It also returns `privateLinkHeader`. That narrower value is for the page of a private item\'s link.  Anyone can call it without signing in, from any origin. The call is read-only. To skip an unchanged  policy, send the `Last-Modified` value of an earlier answer in `If-Modified-Since`. Send the value exactly  as you got it. If the policy has not changed since then, the call returns 304 with an empty body. With the  `asc_personal_csp` cookie, a signed-in member\'s header also allows their enabled personal plugins\' domains.  A personal plugin that a portal or installation-wide plugin shadows adds no domains. A header that would  grow too large keeps the portal\'s domains only. A member with the cookie and personal domains never gets  304. Newly loaded pages may get a member\'s earlier header for up to a day. A re-cached portal header over  the size limit returns 403. The `domains` field and `privateLinkHeader` stay the portal\'s. The list call  `GET api/2.0/settings/webplugins` without `personal` sets or clears the cookie. Calls with `personal` to  `POST api/2.0/settings/webplugins` and to `PUT` or `DELETE api/2.0/settings/webplugins/{name}` do the same.  To change the allowed domains, use `POST api/2.0/security/csp`, which requires the EditPortalSettings  permission.
         * @summary Get CSP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCspSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-csp-settings/
         */
        getCspSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/security/csp`;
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
 * CSPApi - functional programming interface
 * @export
 */
export const CSPApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = CSPApiAxiosParamCreator(configuration)
    return {
        /**
         * Replaces the list of external domains that the Content Security Policy of the portal trusts. It returns the  stored list and the policy header of the portal. It also returns the value for the page of a private item\'s  link. Send the complete list in `domains`. An empty or omitted list restores the built-in policy of the portal.  Every domain becomes an allowed source for scripts, styles, images, fonts, frames, media, and connections.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data for the whole portal, and you can repeat it with the same body. The call returns 400  for an unreadable body, an invalid address, or an entry with non-ASCII characters. It then saves nothing. It  also returns 403 if the built header is larger than the installation allows, 15 KB by default. To read the  current policy, use `GET api/2.0/security/csp`.
         * @summary Configure CSP settings
         * @param {CspRequestDto} [cspRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for configureCsp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/configure-csp/
         */
        async configureCsp(cspRequestDto?: CspRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CspWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.configureCsp(cspRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CSPApi.configureCsp']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the Content Security Policy of the portal, with the allowed external domains and the full header  value. It also returns `privateLinkHeader`. That narrower value is for the page of a private item\'s link.  Anyone can call it without signing in, from any origin. The call is read-only. To skip an unchanged  policy, send the `Last-Modified` value of an earlier answer in `If-Modified-Since`. Send the value exactly  as you got it. If the policy has not changed since then, the call returns 304 with an empty body. With the  `asc_personal_csp` cookie, a signed-in member\'s header also allows their enabled personal plugins\' domains.  A personal plugin that a portal or installation-wide plugin shadows adds no domains. A header that would  grow too large keeps the portal\'s domains only. A member with the cookie and personal domains never gets  304. Newly loaded pages may get a member\'s earlier header for up to a day. A re-cached portal header over  the size limit returns 403. The `domains` field and `privateLinkHeader` stay the portal\'s. The list call  `GET api/2.0/settings/webplugins` without `personal` sets or clears the cookie. Calls with `personal` to  `POST api/2.0/settings/webplugins` and to `PUT` or `DELETE api/2.0/settings/webplugins/{name}` do the same.  To change the allowed domains, use `POST api/2.0/security/csp`, which requires the EditPortalSettings  permission.
         * @summary Get CSP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCspSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-csp-settings/
         */
        async getCspSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CspWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCspSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CSPApi.getCspSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * CSPApi - factory interface
 * @export
 */
export const CSPApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = CSPApiFp(configuration)
    return {
        /**
         * Replaces the list of external domains that the Content Security Policy of the portal trusts. It returns the  stored list and the policy header of the portal. It also returns the value for the page of a private item\'s  link. Send the complete list in `domains`. An empty or omitted list restores the built-in policy of the portal.  Every domain becomes an allowed source for scripts, styles, images, fonts, frames, media, and connections.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data for the whole portal, and you can repeat it with the same body. The call returns 400  for an unreadable body, an invalid address, or an entry with non-ASCII characters. It then saves nothing. It  also returns 403 if the built header is larger than the installation allows, 15 KB by default. To read the  current policy, use `GET api/2.0/security/csp`.
         * @summary Configure CSP settings
         * @param {CSPApiConfigureCspRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for configureCsp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/configure-csp/
         * @throws {RequiredError}
         */
        configureCsp(requestParameters: CSPApiConfigureCspRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<CspWrapper> {
            return localVarFp.configureCsp(requestParameters.cspRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the Content Security Policy of the portal, with the allowed external domains and the full header  value. It also returns `privateLinkHeader`. That narrower value is for the page of a private item\'s link.  Anyone can call it without signing in, from any origin. The call is read-only. To skip an unchanged  policy, send the `Last-Modified` value of an earlier answer in `If-Modified-Since`. Send the value exactly  as you got it. If the policy has not changed since then, the call returns 304 with an empty body. With the  `asc_personal_csp` cookie, a signed-in member\'s header also allows their enabled personal plugins\' domains.  A personal plugin that a portal or installation-wide plugin shadows adds no domains. A header that would  grow too large keeps the portal\'s domains only. A member with the cookie and personal domains never gets  304. Newly loaded pages may get a member\'s earlier header for up to a day. A re-cached portal header over  the size limit returns 403. The `domains` field and `privateLinkHeader` stay the portal\'s. The list call  `GET api/2.0/settings/webplugins` without `personal` sets or clears the cookie. Calls with `personal` to  `POST api/2.0/settings/webplugins` and to `PUT` or `DELETE api/2.0/settings/webplugins/{name}` do the same.  To change the allowed domains, use `POST api/2.0/security/csp`, which requires the EditPortalSettings  permission.
         * @summary Get CSP settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getCspSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-csp-settings/
         * @throws {RequiredError}
         */
        getCspSettings(options?: RawAxiosRequestConfig): AxiosPromise<CspWrapper> {
            return localVarFp.getCspSettings(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for configureCsp operation in CSPApi.
 * @export
 * @interface CSPApiConfigureCspRequest
 */
export interface CSPApiConfigureCspRequest {
    /**
     * 
     * @type {CspRequestDto}
     * @memberof CSPApiConfigureCsp
     */
    readonly cspRequestDto?: CspRequestDto
}

/**
 * CSPApi - object-oriented interface
 * @export
 * @class CSPApi
 * @extends {BaseAPI}
 */
export class CSPApi extends BaseAPI {
    /**
     * Replaces the list of external domains that the Content Security Policy of the portal trusts. It returns the  stored list and the policy header of the portal. It also returns the value for the page of a private item\'s  link. Send the complete list in `domains`. An empty or omitted list restores the built-in policy of the portal.  Every domain becomes an allowed source for scripts, styles, images, fonts, frames, media, and connections.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. The call changes data for the whole portal, and you can repeat it with the same body. The call returns 400  for an unreadable body, an invalid address, or an entry with non-ASCII characters. It then saves nothing. It  also returns 403 if the built header is larger than the installation allows, 15 KB by default. To read the  current policy, use `GET api/2.0/security/csp`.
     * @summary Configure CSP settings
     * @param {SecurityCSPApiConfigureCspRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof CSPApi
     */
    public configureCsp(requestParameters: CSPApiConfigureCspRequest = {}, options?: RawAxiosRequestConfig) {
        return CSPApiFp(this.configuration).configureCsp(requestParameters.cspRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the Content Security Policy of the portal, with the allowed external domains and the full header  value. It also returns `privateLinkHeader`. That narrower value is for the page of a private item\'s link.  Anyone can call it without signing in, from any origin. The call is read-only. To skip an unchanged  policy, send the `Last-Modified` value of an earlier answer in `If-Modified-Since`. Send the value exactly  as you got it. If the policy has not changed since then, the call returns 304 with an empty body. With the  `asc_personal_csp` cookie, a signed-in member\'s header also allows their enabled personal plugins\' domains.  A personal plugin that a portal or installation-wide plugin shadows adds no domains. A header that would  grow too large keeps the portal\'s domains only. A member with the cookie and personal domains never gets  304. Newly loaded pages may get a member\'s earlier header for up to a day. A re-cached portal header over  the size limit returns 403. The `domains` field and `privateLinkHeader` stay the portal\'s. The list call  `GET api/2.0/settings/webplugins` without `personal` sets or clears the cookie. Calls with `personal` to  `POST api/2.0/settings/webplugins` and to `PUT` or `DELETE api/2.0/settings/webplugins/{name}` do the same.  To change the allowed domains, use `POST api/2.0/security/csp`, which requires the EditPortalSettings  permission.
     * @summary Get CSP settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof CSPApi
     */
    public getCspSettings(options?: RawAxiosRequestConfig) {
        return CSPApiFp(this.configuration).getCspSettings(options).then((request) => request(this.axios, this.basePath));
    }
}

