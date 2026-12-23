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
import type { LicenseQuotaReportResponseDto } from '../../models';
// @ts-ignore
import type { LicenseQuotaResponseDto } from '../../models';
// @ts-ignore
import type { PortalListResponseDto } from '../../models';
// @ts-ignore
import type { PortalNameValidationResponseDto } from '../../models';
// @ts-ignore
import type { PortalRegistrationResponseDto } from '../../models';
// @ts-ignore
import type { PortalRemovalResponseDto } from '../../models';
// @ts-ignore
import type { PortalSignInResponseDto } from '../../models';
// @ts-ignore
import type { PortalStatusResponseDto } from '../../models';
// @ts-ignore
import type { ProvisionPortalRequestDto } from '../../models';
// @ts-ignore
import type { RecaptchaType } from '../../models';
// @ts-ignore
import type { TenantModel } from '../../models';
// @ts-ignore
import type { TenantStatus } from '../../models';
/**
 * PortalApi - axios parameter creator
 * @export
 */
export const PortalApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Changes a portal activation status with a value specified in the request.
         * @summary Change a portal status
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-status/
         */
        changeStatus: async (tenantModel?: TenantModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/status`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Checks if the specified name is available to create a portal.
         * @summary Validate the portal name
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkExistingNamePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-existing-name-portal/
         */
        checkExistingNamePortal: async (tenantModel?: TenantModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/validateportalname`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Generates the Document Server license quota report.  Raises the `file.created` webhook for the report file it saves into the caller\'s personal section, unless there is no license quota data to report.
         * @summary Generate the Document Server license quota report
         * @param {boolean} [useCache] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createDocumentServerLicenseQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-document-server-license-quota-report/
         */
        createDocumentServerLicenseQuotaReport: async (useCache?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/licensequota/report`;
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

            if (useCache !== undefined) {
                localVarQueryParameter['useCache'] = useCache;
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
         * Returns an Document Server license quota.
         * @summary Get an Document Server license quota
         * @param {boolean} [useCache] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDocumentServerLicenseQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-document-server-license-quota/
         */
        getDocumentServerLicenseQuota: async (useCache?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/licensequota`;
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

            if (useCache !== undefined) {
                localVarQueryParameter['useCache'] = useCache;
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
         * Returns a list of all the portals registered for the user with the email address specified in the request.
         * @summary Get portals
         * @param {string} [portalName] The portal name.
         * @param {number} [tenantId] The tenant ID.
         * @param {string} [affiliateId] The affiliate ID.
         * @param {string} [partnerId] The partner ID.
         * @param {string} [campaign] The portal campaign.
         * @param {string} [firstName] The first name of the portal owner.
         * @param {string} [email] The email address of the portal owner.
         * @param {number} [industry] The tenant industry.
         * @param {string} [language] The portal language.
         * @param {string} [lastName] The last name of the portal owner.
         * @param {string} [module] The name for the storage module to be configured.
         * @param {string} [password] The password of the portal owner.
         * @param {string} [passwordHash] The password hash.
         * @param {string} [phone] The phone numberr of the portal owner.
         * @param {string} [recaptchaResponse] The user\'s response to the CAPTCHA challenge.
         * @param {RecaptchaType} [recaptchaType] The type of CAPTCHA validation used.
         * @param {string} [region] The portal region.
         * @param {string} [awsRegion] The portal AWS region.
         * @param {TenantStatus} [status] The tenant status.
         * @param {boolean} [skipWelcome] Specifies whether to send the welcome email to the user or not.
         * @param {string} [timeZoneName] The portal time zone name.
         * @param {boolean} [spam] Specifies if the ONLYOFFICE newsletter is allowed or not.
         * @param {boolean} [calls] Specifies if the calls are available for the current tenant or not.
         * @param {string} [appKey] The application key.
         * @param {boolean} [limitedAccessSpace] Specifies whether the access to the space management is limited or not.
         * @param {string} [thirdPartyProfile] The serialized third party profile.
         * @param {string} [provider] The type of authentication provider (e.g., internal, Google, Azure).
         * @param {string} [accessToken] The access token used for authentication with external providers.
         * @param {string} [codeOAuth] The authorization code used for obtaining OAuth tokens.
         * @param {boolean} [statistics] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortals operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portals/
         */
        getPortals: async (portalName?: string, tenantId?: number, affiliateId?: string, partnerId?: string, campaign?: string, firstName?: string, email?: string, industry?: number, language?: string, lastName?: string, module?: string, password?: string, passwordHash?: string, phone?: string, recaptchaResponse?: string, recaptchaType?: RecaptchaType, region?: string, awsRegion?: string, status?: TenantStatus, skipWelcome?: boolean, timeZoneName?: string, spam?: boolean, calls?: boolean, appKey?: string, limitedAccessSpace?: boolean, thirdPartyProfile?: string, provider?: string, accessToken?: string, codeOAuth?: string, statistics?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/get`;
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

            if (portalName !== undefined) {
                localVarQueryParameter['portalName'] = portalName;
            }

            if (tenantId !== undefined) {
                localVarQueryParameter['tenantId'] = tenantId;
            }

            if (affiliateId !== undefined) {
                localVarQueryParameter['affiliateId'] = affiliateId;
            }

            if (partnerId !== undefined) {
                localVarQueryParameter['partnerId'] = partnerId;
            }

            if (campaign !== undefined) {
                localVarQueryParameter['campaign'] = campaign;
            }

            if (firstName !== undefined) {
                localVarQueryParameter['firstName'] = firstName;
            }

            if (email !== undefined) {
                localVarQueryParameter['email'] = email;
            }

            if (industry !== undefined) {
                localVarQueryParameter['industry'] = industry;
            }

            if (language !== undefined) {
                localVarQueryParameter['language'] = language;
            }

            if (lastName !== undefined) {
                localVarQueryParameter['lastName'] = lastName;
            }

            if (module !== undefined) {
                localVarQueryParameter['module'] = module;
            }

            if (password !== undefined) {
                localVarQueryParameter['password'] = password;
            }

            if (passwordHash !== undefined) {
                localVarQueryParameter['passwordHash'] = passwordHash;
            }

            if (phone !== undefined) {
                localVarQueryParameter['phone'] = phone;
            }

            if (recaptchaResponse !== undefined) {
                localVarQueryParameter['recaptchaResponse'] = recaptchaResponse;
            }

            if (recaptchaType !== undefined) {
                localVarQueryParameter['recaptchaType'] = recaptchaType;
            }

            if (region !== undefined) {
                localVarQueryParameter['region'] = region;
            }

            if (awsRegion !== undefined) {
                localVarQueryParameter['awsRegion'] = awsRegion;
            }

            if (status !== undefined) {
                localVarQueryParameter['status'] = status;
            }

            if (skipWelcome !== undefined) {
                localVarQueryParameter['skipWelcome'] = skipWelcome;
            }

            if (timeZoneName !== undefined) {
                localVarQueryParameter['timeZoneName'] = timeZoneName;
            }

            if (spam !== undefined) {
                localVarQueryParameter['spam'] = spam;
            }

            if (calls !== undefined) {
                localVarQueryParameter['calls'] = calls;
            }

            if (appKey !== undefined) {
                localVarQueryParameter['appKey'] = appKey;
            }

            if (limitedAccessSpace !== undefined) {
                localVarQueryParameter['limitedAccessSpace'] = limitedAccessSpace;
            }

            if (thirdPartyProfile !== undefined) {
                localVarQueryParameter['thirdPartyProfile'] = thirdPartyProfile;
            }

            if (provider !== undefined) {
                localVarQueryParameter['provider'] = provider;
            }

            if (accessToken !== undefined) {
                localVarQueryParameter['accessToken'] = accessToken;
            }

            if (codeOAuth !== undefined) {
                localVarQueryParameter['codeOAuth'] = codeOAuth;
            }

            if (statistics !== undefined) {
                localVarQueryParameter['statistics'] = statistics;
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
         * Registers a new portal and immediately configures the specified OAuth provider, so the owner can sign in  without a password. Supports any provider registered in the system.  Provider keys are matched to the consumer\'s managed keys by conventional suffix (clientId, clientSecret,  baseUrl, redirectUrl/redirectUri).
         * @summary Provision a portal with an OAuth provider
         * @param {ProvisionPortalRequestDto} [provisionPortalRequestDto] 
         * @param {*} [options] Override http request option.
         * @deprecated
         * @throws {RequiredError}
         * REST API Reference for provision operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/provision/
         */
        provision: async (provisionPortalRequestDto?: ProvisionPortalRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/provision`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(provisionPortalRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a portal with its owner account from the request body. The answer has a sign-in link for the owner in  `reference` and the new portal in `tenant`. The call changes data. Do not repeat it. A repeated call with the  same `portalName` returns 400. The call returns 400 if a field is invalid or too long. A password that breaks  the password policy also returns 400. It also returns 400 for a taken portal name or a wrong reCAPTCHA  response. Too many registrations from one network address also return 400. If the server fails while saving  the portal or after it, the call returns 500. A portal saved before that failure stays registered.
         * @summary Register a portal
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for register operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register/
         */
        register: async (tenantModel?: TenantModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/register`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Registers a new portal by email with the parameters specified in the request.
         * @summary Register a portal by email
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for registerByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-email/
         */
        registerByEmail: async (tenantModel?: TenantModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/registerbyemail`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Registers a new portal by OAuth with the parameters specified in the request.
         * @summary Register a portal by OAuth
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for registerByOAuth operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-oauth/
         */
        registerByOAuth: async (tenantModel?: TenantModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/registerbyoauth`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes a portal with a name specified in the request.
         * @summary Remove a portal
         * @param {string} [portalName] The portal name.
         * @param {number} [tenantId] The tenant ID.
         * @param {string} [affiliateId] The affiliate ID.
         * @param {string} [partnerId] The partner ID.
         * @param {string} [campaign] The portal campaign.
         * @param {string} [firstName] The first name of the portal owner.
         * @param {string} [email] The email address of the portal owner.
         * @param {number} [industry] The tenant industry.
         * @param {string} [language] The portal language.
         * @param {string} [lastName] The last name of the portal owner.
         * @param {string} [module] The name for the storage module to be configured.
         * @param {string} [password] The password of the portal owner.
         * @param {string} [passwordHash] The password hash.
         * @param {string} [phone] The phone numberr of the portal owner.
         * @param {string} [recaptchaResponse] The user\'s response to the CAPTCHA challenge.
         * @param {RecaptchaType} [recaptchaType] The type of CAPTCHA validation used.
         * @param {string} [region] The portal region.
         * @param {string} [awsRegion] The portal AWS region.
         * @param {TenantStatus} [status] The tenant status.
         * @param {boolean} [skipWelcome] Specifies whether to send the welcome email to the user or not.
         * @param {string} [timeZoneName] The portal time zone name.
         * @param {boolean} [spam] Specifies if the ONLYOFFICE newsletter is allowed or not.
         * @param {boolean} [calls] Specifies if the calls are available for the current tenant or not.
         * @param {string} [appKey] The application key.
         * @param {boolean} [limitedAccessSpace] Specifies whether the access to the space management is limited or not.
         * @param {string} [thirdPartyProfile] The serialized third party profile.
         * @param {string} [provider] The type of authentication provider (e.g., internal, Google, Azure).
         * @param {string} [accessToken] The access token used for authentication with external providers.
         * @param {string} [codeOAuth] The authorization code used for obtaining OAuth tokens.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for remove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove/
         */
        remove: async (portalName?: string, tenantId?: number, affiliateId?: string, partnerId?: string, campaign?: string, firstName?: string, email?: string, industry?: number, language?: string, lastName?: string, module?: string, password?: string, passwordHash?: string, phone?: string, recaptchaResponse?: string, recaptchaType?: RecaptchaType, region?: string, awsRegion?: string, status?: TenantStatus, skipWelcome?: boolean, timeZoneName?: string, spam?: boolean, calls?: boolean, appKey?: string, limitedAccessSpace?: boolean, thirdPartyProfile?: string, provider?: string, accessToken?: string, codeOAuth?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/remove`;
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

            if (portalName !== undefined) {
                localVarQueryParameter['portalName'] = portalName;
            }

            if (tenantId !== undefined) {
                localVarQueryParameter['tenantId'] = tenantId;
            }

            if (affiliateId !== undefined) {
                localVarQueryParameter['affiliateId'] = affiliateId;
            }

            if (partnerId !== undefined) {
                localVarQueryParameter['partnerId'] = partnerId;
            }

            if (campaign !== undefined) {
                localVarQueryParameter['campaign'] = campaign;
            }

            if (firstName !== undefined) {
                localVarQueryParameter['firstName'] = firstName;
            }

            if (email !== undefined) {
                localVarQueryParameter['email'] = email;
            }

            if (industry !== undefined) {
                localVarQueryParameter['industry'] = industry;
            }

            if (language !== undefined) {
                localVarQueryParameter['language'] = language;
            }

            if (lastName !== undefined) {
                localVarQueryParameter['lastName'] = lastName;
            }

            if (module !== undefined) {
                localVarQueryParameter['module'] = module;
            }

            if (password !== undefined) {
                localVarQueryParameter['password'] = password;
            }

            if (passwordHash !== undefined) {
                localVarQueryParameter['passwordHash'] = passwordHash;
            }

            if (phone !== undefined) {
                localVarQueryParameter['phone'] = phone;
            }

            if (recaptchaResponse !== undefined) {
                localVarQueryParameter['recaptchaResponse'] = recaptchaResponse;
            }

            if (recaptchaType !== undefined) {
                localVarQueryParameter['recaptchaType'] = recaptchaType;
            }

            if (region !== undefined) {
                localVarQueryParameter['region'] = region;
            }

            if (awsRegion !== undefined) {
                localVarQueryParameter['awsRegion'] = awsRegion;
            }

            if (status !== undefined) {
                localVarQueryParameter['status'] = status;
            }

            if (skipWelcome !== undefined) {
                localVarQueryParameter['skipWelcome'] = skipWelcome;
            }

            if (timeZoneName !== undefined) {
                localVarQueryParameter['timeZoneName'] = timeZoneName;
            }

            if (spam !== undefined) {
                localVarQueryParameter['spam'] = spam;
            }

            if (calls !== undefined) {
                localVarQueryParameter['calls'] = calls;
            }

            if (appKey !== undefined) {
                localVarQueryParameter['appKey'] = appKey;
            }

            if (limitedAccessSpace !== undefined) {
                localVarQueryParameter['limitedAccessSpace'] = limitedAccessSpace;
            }

            if (thirdPartyProfile !== undefined) {
                localVarQueryParameter['thirdPartyProfile'] = thirdPartyProfile;
            }

            if (provider !== undefined) {
                localVarQueryParameter['provider'] = provider;
            }

            if (accessToken !== undefined) {
                localVarQueryParameter['accessToken'] = accessToken;
            }

            if (codeOAuth !== undefined) {
                localVarQueryParameter['codeOAuth'] = codeOAuth;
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
         * Returns the portals of the installation where an account has the email address and password hash of the body.  Each item has a sign-in link for that portal. With a third-party profile in the body, the call lists the portals  of that profile instead. Anyone can call it without signing in. The call changes no data and does not sign the  caller in. It counts each call as an attempt of the network address. After too many attempts, the call needs a  reCAPTCHA response. Without  one, the call returns 403. With a wrong one, it returns 401. If no portal has an account with these  credentials, the call returns 401. If `email` or `passwordHash` is empty, the call returns 400.
         * @summary Sign in to the portal
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for signInToPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/sign-in-to-portal/
         */
        signInToPortal: async (tenantModel?: TenantModel, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/apisystem/portal/signin`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantModel, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * PortalApi - functional programming interface
 * @export
 */
export const PortalApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PortalApiAxiosParamCreator(configuration)
    return {
        /**
         * Changes a portal activation status with a value specified in the request.
         * @summary Change a portal status
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-status/
         */
        async changeStatus(tenantModel?: TenantModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalStatusResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeStatus(tenantModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.changeStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Checks if the specified name is available to create a portal.
         * @summary Validate the portal name
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkExistingNamePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-existing-name-portal/
         */
        async checkExistingNamePortal(tenantModel?: TenantModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalNameValidationResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkExistingNamePortal(tenantModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.checkExistingNamePortal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Generates the Document Server license quota report.  Raises the `file.created` webhook for the report file it saves into the caller\'s personal section, unless there is no license quota data to report.
         * @summary Generate the Document Server license quota report
         * @param {boolean} [useCache] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createDocumentServerLicenseQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-document-server-license-quota-report/
         */
        async createDocumentServerLicenseQuotaReport(useCache?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<LicenseQuotaReportResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createDocumentServerLicenseQuotaReport(useCache, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.createDocumentServerLicenseQuotaReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns an Document Server license quota.
         * @summary Get an Document Server license quota
         * @param {boolean} [useCache] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDocumentServerLicenseQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-document-server-license-quota/
         */
        async getDocumentServerLicenseQuota(useCache?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<LicenseQuotaResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getDocumentServerLicenseQuota(useCache, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.getDocumentServerLicenseQuota']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a list of all the portals registered for the user with the email address specified in the request.
         * @summary Get portals
         * @param {string} [portalName] The portal name.
         * @param {number} [tenantId] The tenant ID.
         * @param {string} [affiliateId] The affiliate ID.
         * @param {string} [partnerId] The partner ID.
         * @param {string} [campaign] The portal campaign.
         * @param {string} [firstName] The first name of the portal owner.
         * @param {string} [email] The email address of the portal owner.
         * @param {number} [industry] The tenant industry.
         * @param {string} [language] The portal language.
         * @param {string} [lastName] The last name of the portal owner.
         * @param {string} [module] The name for the storage module to be configured.
         * @param {string} [password] The password of the portal owner.
         * @param {string} [passwordHash] The password hash.
         * @param {string} [phone] The phone numberr of the portal owner.
         * @param {string} [recaptchaResponse] The user\'s response to the CAPTCHA challenge.
         * @param {RecaptchaType} [recaptchaType] The type of CAPTCHA validation used.
         * @param {string} [region] The portal region.
         * @param {string} [awsRegion] The portal AWS region.
         * @param {TenantStatus} [status] The tenant status.
         * @param {boolean} [skipWelcome] Specifies whether to send the welcome email to the user or not.
         * @param {string} [timeZoneName] The portal time zone name.
         * @param {boolean} [spam] Specifies if the ONLYOFFICE newsletter is allowed or not.
         * @param {boolean} [calls] Specifies if the calls are available for the current tenant or not.
         * @param {string} [appKey] The application key.
         * @param {boolean} [limitedAccessSpace] Specifies whether the access to the space management is limited or not.
         * @param {string} [thirdPartyProfile] The serialized third party profile.
         * @param {string} [provider] The type of authentication provider (e.g., internal, Google, Azure).
         * @param {string} [accessToken] The access token used for authentication with external providers.
         * @param {string} [codeOAuth] The authorization code used for obtaining OAuth tokens.
         * @param {boolean} [statistics] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortals operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portals/
         */
        async getPortals(portalName?: string, tenantId?: number, affiliateId?: string, partnerId?: string, campaign?: string, firstName?: string, email?: string, industry?: number, language?: string, lastName?: string, module?: string, password?: string, passwordHash?: string, phone?: string, recaptchaResponse?: string, recaptchaType?: RecaptchaType, region?: string, awsRegion?: string, status?: TenantStatus, skipWelcome?: boolean, timeZoneName?: string, spam?: boolean, calls?: boolean, appKey?: string, limitedAccessSpace?: boolean, thirdPartyProfile?: string, provider?: string, accessToken?: string, codeOAuth?: string, statistics?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalListResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortals(portalName, tenantId, affiliateId, partnerId, campaign, firstName, email, industry, language, lastName, module, password, passwordHash, phone, recaptchaResponse, recaptchaType, region, awsRegion, status, skipWelcome, timeZoneName, spam, calls, appKey, limitedAccessSpace, thirdPartyProfile, provider, accessToken, codeOAuth, statistics, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.getPortals']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Registers a new portal and immediately configures the specified OAuth provider, so the owner can sign in  without a password. Supports any provider registered in the system.  Provider keys are matched to the consumer\'s managed keys by conventional suffix (clientId, clientSecret,  baseUrl, redirectUrl/redirectUri).
         * @summary Provision a portal with an OAuth provider
         * @param {ProvisionPortalRequestDto} [provisionPortalRequestDto] 
         * @param {*} [options] Override http request option.
         * @deprecated
         * @throws {RequiredError}
         * REST API Reference for provision operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/provision/
         */
        async provision(provisionPortalRequestDto?: ProvisionPortalRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalRegistrationResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.provision(provisionPortalRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.provision']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a portal with its owner account from the request body. The answer has a sign-in link for the owner in  `reference` and the new portal in `tenant`. The call changes data. Do not repeat it. A repeated call with the  same `portalName` returns 400. The call returns 400 if a field is invalid or too long. A password that breaks  the password policy also returns 400. It also returns 400 for a taken portal name or a wrong reCAPTCHA  response. Too many registrations from one network address also return 400. If the server fails while saving  the portal or after it, the call returns 500. A portal saved before that failure stays registered.
         * @summary Register a portal
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for register operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register/
         */
        async register(tenantModel?: TenantModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalRegistrationResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.register(tenantModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.register']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Registers a new portal by email with the parameters specified in the request.
         * @summary Register a portal by email
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for registerByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-email/
         */
        async registerByEmail(tenantModel?: TenantModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalRegistrationResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.registerByEmail(tenantModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.registerByEmail']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Registers a new portal by OAuth with the parameters specified in the request.
         * @summary Register a portal by OAuth
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for registerByOAuth operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-oauth/
         */
        async registerByOAuth(tenantModel?: TenantModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalRegistrationResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.registerByOAuth(tenantModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.registerByOAuth']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a portal with a name specified in the request.
         * @summary Remove a portal
         * @param {string} [portalName] The portal name.
         * @param {number} [tenantId] The tenant ID.
         * @param {string} [affiliateId] The affiliate ID.
         * @param {string} [partnerId] The partner ID.
         * @param {string} [campaign] The portal campaign.
         * @param {string} [firstName] The first name of the portal owner.
         * @param {string} [email] The email address of the portal owner.
         * @param {number} [industry] The tenant industry.
         * @param {string} [language] The portal language.
         * @param {string} [lastName] The last name of the portal owner.
         * @param {string} [module] The name for the storage module to be configured.
         * @param {string} [password] The password of the portal owner.
         * @param {string} [passwordHash] The password hash.
         * @param {string} [phone] The phone numberr of the portal owner.
         * @param {string} [recaptchaResponse] The user\'s response to the CAPTCHA challenge.
         * @param {RecaptchaType} [recaptchaType] The type of CAPTCHA validation used.
         * @param {string} [region] The portal region.
         * @param {string} [awsRegion] The portal AWS region.
         * @param {TenantStatus} [status] The tenant status.
         * @param {boolean} [skipWelcome] Specifies whether to send the welcome email to the user or not.
         * @param {string} [timeZoneName] The portal time zone name.
         * @param {boolean} [spam] Specifies if the ONLYOFFICE newsletter is allowed or not.
         * @param {boolean} [calls] Specifies if the calls are available for the current tenant or not.
         * @param {string} [appKey] The application key.
         * @param {boolean} [limitedAccessSpace] Specifies whether the access to the space management is limited or not.
         * @param {string} [thirdPartyProfile] The serialized third party profile.
         * @param {string} [provider] The type of authentication provider (e.g., internal, Google, Azure).
         * @param {string} [accessToken] The access token used for authentication with external providers.
         * @param {string} [codeOAuth] The authorization code used for obtaining OAuth tokens.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for remove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove/
         */
        async remove(portalName?: string, tenantId?: number, affiliateId?: string, partnerId?: string, campaign?: string, firstName?: string, email?: string, industry?: number, language?: string, lastName?: string, module?: string, password?: string, passwordHash?: string, phone?: string, recaptchaResponse?: string, recaptchaType?: RecaptchaType, region?: string, awsRegion?: string, status?: TenantStatus, skipWelcome?: boolean, timeZoneName?: string, spam?: boolean, calls?: boolean, appKey?: string, limitedAccessSpace?: boolean, thirdPartyProfile?: string, provider?: string, accessToken?: string, codeOAuth?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalRemovalResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.remove(portalName, tenantId, affiliateId, partnerId, campaign, firstName, email, industry, language, lastName, module, password, passwordHash, phone, recaptchaResponse, recaptchaType, region, awsRegion, status, skipWelcome, timeZoneName, spam, calls, appKey, limitedAccessSpace, thirdPartyProfile, provider, accessToken, codeOAuth, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.remove']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portals of the installation where an account has the email address and password hash of the body.  Each item has a sign-in link for that portal. With a third-party profile in the body, the call lists the portals  of that profile instead. Anyone can call it without signing in. The call changes no data and does not sign the  caller in. It counts each call as an attempt of the network address. After too many attempts, the call needs a  reCAPTCHA response. Without  one, the call returns 403. With a wrong one, it returns 401. If no portal has an account with these  credentials, the call returns 401. If `email` or `passwordHash` is empty, the call returns 400.
         * @summary Sign in to the portal
         * @param {TenantModel} [tenantModel] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for signInToPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/sign-in-to-portal/
         */
        async signInToPortal(tenantModel?: TenantModel, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PortalSignInResponseDto>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.signInToPortal(tenantModel, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalApi.signInToPortal']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PortalApi - factory interface
 * @export
 */
export const PortalApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PortalApiFp(configuration)
    return {
        /**
         * Changes a portal activation status with a value specified in the request.
         * @summary Change a portal status
         * @param {PortalApiChangeStatusRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-status/
         * @throws {RequiredError}
         */
        changeStatus(requestParameters: PortalApiChangeStatusRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalStatusResponseDto> {
            return localVarFp.changeStatus(requestParameters.tenantModel, options).then((request) => request(axios, basePath));
        },
        /**
         * Checks if the specified name is available to create a portal.
         * @summary Validate the portal name
         * @param {PortalApiCheckExistingNamePortalRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkExistingNamePortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-existing-name-portal/
         * @throws {RequiredError}
         */
        checkExistingNamePortal(requestParameters: PortalApiCheckExistingNamePortalRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalNameValidationResponseDto> {
            return localVarFp.checkExistingNamePortal(requestParameters.tenantModel, options).then((request) => request(axios, basePath));
        },
        /**
         * Generates the Document Server license quota report.  Raises the `file.created` webhook for the report file it saves into the caller\'s personal section, unless there is no license quota data to report.
         * @summary Generate the Document Server license quota report
         * @param {PortalApiCreateDocumentServerLicenseQuotaReportRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createDocumentServerLicenseQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-document-server-license-quota-report/
         * @throws {RequiredError}
         */
        createDocumentServerLicenseQuotaReport(requestParameters: PortalApiCreateDocumentServerLicenseQuotaReportRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<LicenseQuotaReportResponseDto> {
            return localVarFp.createDocumentServerLicenseQuotaReport(requestParameters.useCache, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns an Document Server license quota.
         * @summary Get an Document Server license quota
         * @param {PortalApiGetDocumentServerLicenseQuotaRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getDocumentServerLicenseQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-document-server-license-quota/
         * @throws {RequiredError}
         */
        getDocumentServerLicenseQuota(requestParameters: PortalApiGetDocumentServerLicenseQuotaRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<LicenseQuotaResponseDto> {
            return localVarFp.getDocumentServerLicenseQuota(requestParameters.useCache, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a list of all the portals registered for the user with the email address specified in the request.
         * @summary Get portals
         * @param {PortalApiGetPortalsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortals operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portals/
         * @throws {RequiredError}
         */
        getPortals(requestParameters: PortalApiGetPortalsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalListResponseDto> {
            return localVarFp.getPortals(requestParameters.portalName, requestParameters.tenantId, requestParameters.affiliateId, requestParameters.partnerId, requestParameters.campaign, requestParameters.firstName, requestParameters.email, requestParameters.industry, requestParameters.language, requestParameters.lastName, requestParameters.module, requestParameters.password, requestParameters.passwordHash, requestParameters.phone, requestParameters.recaptchaResponse, requestParameters.recaptchaType, requestParameters.region, requestParameters.awsRegion, requestParameters.status, requestParameters.skipWelcome, requestParameters.timeZoneName, requestParameters.spam, requestParameters.calls, requestParameters.appKey, requestParameters.limitedAccessSpace, requestParameters.thirdPartyProfile, requestParameters.provider, requestParameters.accessToken, requestParameters.codeOAuth, requestParameters.statistics, options).then((request) => request(axios, basePath));
        },
        /**
         * Registers a new portal and immediately configures the specified OAuth provider, so the owner can sign in  without a password. Supports any provider registered in the system.  Provider keys are matched to the consumer\'s managed keys by conventional suffix (clientId, clientSecret,  baseUrl, redirectUrl/redirectUri).
         * @summary Provision a portal with an OAuth provider
         * @param {PortalApiProvisionRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * @deprecated
         * REST API Reference for provision operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/provision/
         * @throws {RequiredError}
         */
        provision(requestParameters: PortalApiProvisionRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalRegistrationResponseDto> {
            return localVarFp.provision(requestParameters.provisionPortalRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a portal with its owner account from the request body. The answer has a sign-in link for the owner in  `reference` and the new portal in `tenant`. The call changes data. Do not repeat it. A repeated call with the  same `portalName` returns 400. The call returns 400 if a field is invalid or too long. A password that breaks  the password policy also returns 400. It also returns 400 for a taken portal name or a wrong reCAPTCHA  response. Too many registrations from one network address also return 400. If the server fails while saving  the portal or after it, the call returns 500. A portal saved before that failure stays registered.
         * @summary Register a portal
         * @param {PortalApiRegisterRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for register operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register/
         * @throws {RequiredError}
         */
        register(requestParameters: PortalApiRegisterRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalRegistrationResponseDto> {
            return localVarFp.register(requestParameters.tenantModel, options).then((request) => request(axios, basePath));
        },
        /**
         * Registers a new portal by email with the parameters specified in the request.
         * @summary Register a portal by email
         * @param {PortalApiRegisterByEmailRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for registerByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-email/
         * @throws {RequiredError}
         */
        registerByEmail(requestParameters: PortalApiRegisterByEmailRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalRegistrationResponseDto> {
            return localVarFp.registerByEmail(requestParameters.tenantModel, options).then((request) => request(axios, basePath));
        },
        /**
         * Registers a new portal by OAuth with the parameters specified in the request.
         * @summary Register a portal by OAuth
         * @param {PortalApiRegisterByOAuthRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for registerByOAuth operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/register-by-oauth/
         * @throws {RequiredError}
         */
        registerByOAuth(requestParameters: PortalApiRegisterByOAuthRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalRegistrationResponseDto> {
            return localVarFp.registerByOAuth(requestParameters.tenantModel, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a portal with a name specified in the request.
         * @summary Remove a portal
         * @param {PortalApiRemoveRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for remove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove/
         * @throws {RequiredError}
         */
        remove(requestParameters: PortalApiRemoveRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalRemovalResponseDto> {
            return localVarFp.remove(requestParameters.portalName, requestParameters.tenantId, requestParameters.affiliateId, requestParameters.partnerId, requestParameters.campaign, requestParameters.firstName, requestParameters.email, requestParameters.industry, requestParameters.language, requestParameters.lastName, requestParameters.module, requestParameters.password, requestParameters.passwordHash, requestParameters.phone, requestParameters.recaptchaResponse, requestParameters.recaptchaType, requestParameters.region, requestParameters.awsRegion, requestParameters.status, requestParameters.skipWelcome, requestParameters.timeZoneName, requestParameters.spam, requestParameters.calls, requestParameters.appKey, requestParameters.limitedAccessSpace, requestParameters.thirdPartyProfile, requestParameters.provider, requestParameters.accessToken, requestParameters.codeOAuth, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portals of the installation where an account has the email address and password hash of the body.  Each item has a sign-in link for that portal. With a third-party profile in the body, the call lists the portals  of that profile instead. Anyone can call it without signing in. The call changes no data and does not sign the  caller in. It counts each call as an attempt of the network address. After too many attempts, the call needs a  reCAPTCHA response. Without  one, the call returns 403. With a wrong one, it returns 401. If no portal has an account with these  credentials, the call returns 401. If `email` or `passwordHash` is empty, the call returns 400.
         * @summary Sign in to the portal
         * @param {PortalApiSignInToPortalRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for signInToPortal operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/sign-in-to-portal/
         * @throws {RequiredError}
         */
        signInToPortal(requestParameters: PortalApiSignInToPortalRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PortalSignInResponseDto> {
            return localVarFp.signInToPortal(requestParameters.tenantModel, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for changeStatus operation in PortalApi.
 * @export
 * @interface PortalApiChangeStatusRequest
 */
export interface PortalApiChangeStatusRequest {
    /**
     * 
     * @type {TenantModel}
     * @memberof PortalApiChangeStatus
     */
    readonly tenantModel?: TenantModel
}

/**
 * Request parameters for checkExistingNamePortal operation in PortalApi.
 * @export
 * @interface PortalApiCheckExistingNamePortalRequest
 */
export interface PortalApiCheckExistingNamePortalRequest {
    /**
     * 
     * @type {TenantModel}
     * @memberof PortalApiCheckExistingNamePortal
     */
    readonly tenantModel?: TenantModel
}

/**
 * Request parameters for createDocumentServerLicenseQuotaReport operation in PortalApi.
 * @export
 * @interface PortalApiCreateDocumentServerLicenseQuotaReportRequest
 */
export interface PortalApiCreateDocumentServerLicenseQuotaReportRequest {
    /**
     * 
     * @type {boolean}
     * @memberof PortalApiCreateDocumentServerLicenseQuotaReport
     */
    readonly useCache?: boolean
}

/**
 * Request parameters for getDocumentServerLicenseQuota operation in PortalApi.
 * @export
 * @interface PortalApiGetDocumentServerLicenseQuotaRequest
 */
export interface PortalApiGetDocumentServerLicenseQuotaRequest {
    /**
     * 
     * @type {boolean}
     * @memberof PortalApiGetDocumentServerLicenseQuota
     */
    readonly useCache?: boolean
}

/**
 * Request parameters for getPortals operation in PortalApi.
 * @export
 * @interface PortalApiGetPortalsRequest
 */
export interface PortalApiGetPortalsRequest {
    /**
     * The portal name.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly portalName?: string

    /**
     * The tenant ID.
     * @type {number}
     * @memberof PortalApiGetPortals
     */
    readonly tenantId?: number

    /**
     * The affiliate ID.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly affiliateId?: string

    /**
     * The partner ID.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly partnerId?: string

    /**
     * The portal campaign.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly campaign?: string

    /**
     * The first name of the portal owner.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly firstName?: string

    /**
     * The email address of the portal owner.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly email?: string

    /**
     * The tenant industry.
     * @type {number}
     * @memberof PortalApiGetPortals
     */
    readonly industry?: number

    /**
     * The portal language.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly language?: string

    /**
     * The last name of the portal owner.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly lastName?: string

    /**
     * The name for the storage module to be configured.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly module?: string

    /**
     * The password of the portal owner.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly password?: string

    /**
     * The password hash.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly passwordHash?: string

    /**
     * The phone numberr of the portal owner.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly phone?: string

    /**
     * The user\'s response to the CAPTCHA challenge.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly recaptchaResponse?: string

    /**
     * The type of CAPTCHA validation used.
     * @type {RecaptchaType}
     * @memberof PortalApiGetPortals
     */
    readonly recaptchaType?: RecaptchaType

    /**
     * The portal region.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly region?: string

    /**
     * The portal AWS region.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly awsRegion?: string

    /**
     * The tenant status.
     * @type {TenantStatus}
     * @memberof PortalApiGetPortals
     */
    readonly status?: TenantStatus

    /**
     * Specifies whether to send the welcome email to the user or not.
     * @type {boolean}
     * @memberof PortalApiGetPortals
     */
    readonly skipWelcome?: boolean

    /**
     * The portal time zone name.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly timeZoneName?: string

    /**
     * Specifies if the ONLYOFFICE newsletter is allowed or not.
     * @type {boolean}
     * @memberof PortalApiGetPortals
     */
    readonly spam?: boolean

    /**
     * Specifies if the calls are available for the current tenant or not.
     * @type {boolean}
     * @memberof PortalApiGetPortals
     */
    readonly calls?: boolean

    /**
     * The application key.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly appKey?: string

    /**
     * Specifies whether the access to the space management is limited or not.
     * @type {boolean}
     * @memberof PortalApiGetPortals
     */
    readonly limitedAccessSpace?: boolean

    /**
     * The serialized third party profile.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly thirdPartyProfile?: string

    /**
     * The type of authentication provider (e.g., internal, Google, Azure).
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly provider?: string

    /**
     * The access token used for authentication with external providers.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly accessToken?: string

    /**
     * The authorization code used for obtaining OAuth tokens.
     * @type {string}
     * @memberof PortalApiGetPortals
     */
    readonly codeOAuth?: string

    /**
     * 
     * @type {boolean}
     * @memberof PortalApiGetPortals
     */
    readonly statistics?: boolean
}

/**
 * Request parameters for provision operation in PortalApi.
 * @export
 * @interface PortalApiProvisionRequest
 */
export interface PortalApiProvisionRequest {
    /**
     * 
     * @type {ProvisionPortalRequestDto}
     * @memberof PortalApiProvision
     */
    readonly provisionPortalRequestDto?: ProvisionPortalRequestDto
}

/**
 * Request parameters for register operation in PortalApi.
 * @export
 * @interface PortalApiRegisterRequest
 */
export interface PortalApiRegisterRequest {
    /**
     * 
     * @type {TenantModel}
     * @memberof PortalApiRegister
     */
    readonly tenantModel?: TenantModel
}

/**
 * Request parameters for registerByEmail operation in PortalApi.
 * @export
 * @interface PortalApiRegisterByEmailRequest
 */
export interface PortalApiRegisterByEmailRequest {
    /**
     * 
     * @type {TenantModel}
     * @memberof PortalApiRegisterByEmail
     */
    readonly tenantModel?: TenantModel
}

/**
 * Request parameters for registerByOAuth operation in PortalApi.
 * @export
 * @interface PortalApiRegisterByOAuthRequest
 */
export interface PortalApiRegisterByOAuthRequest {
    /**
     * 
     * @type {TenantModel}
     * @memberof PortalApiRegisterByOAuth
     */
    readonly tenantModel?: TenantModel
}

/**
 * Request parameters for remove operation in PortalApi.
 * @export
 * @interface PortalApiRemoveRequest
 */
export interface PortalApiRemoveRequest {
    /**
     * The portal name.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly portalName?: string

    /**
     * The tenant ID.
     * @type {number}
     * @memberof PortalApiRemove
     */
    readonly tenantId?: number

    /**
     * The affiliate ID.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly affiliateId?: string

    /**
     * The partner ID.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly partnerId?: string

    /**
     * The portal campaign.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly campaign?: string

    /**
     * The first name of the portal owner.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly firstName?: string

    /**
     * The email address of the portal owner.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly email?: string

    /**
     * The tenant industry.
     * @type {number}
     * @memberof PortalApiRemove
     */
    readonly industry?: number

    /**
     * The portal language.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly language?: string

    /**
     * The last name of the portal owner.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly lastName?: string

    /**
     * The name for the storage module to be configured.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly module?: string

    /**
     * The password of the portal owner.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly password?: string

    /**
     * The password hash.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly passwordHash?: string

    /**
     * The phone numberr of the portal owner.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly phone?: string

    /**
     * The user\'s response to the CAPTCHA challenge.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly recaptchaResponse?: string

    /**
     * The type of CAPTCHA validation used.
     * @type {RecaptchaType}
     * @memberof PortalApiRemove
     */
    readonly recaptchaType?: RecaptchaType

    /**
     * The portal region.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly region?: string

    /**
     * The portal AWS region.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly awsRegion?: string

    /**
     * The tenant status.
     * @type {TenantStatus}
     * @memberof PortalApiRemove
     */
    readonly status?: TenantStatus

    /**
     * Specifies whether to send the welcome email to the user or not.
     * @type {boolean}
     * @memberof PortalApiRemove
     */
    readonly skipWelcome?: boolean

    /**
     * The portal time zone name.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly timeZoneName?: string

    /**
     * Specifies if the ONLYOFFICE newsletter is allowed or not.
     * @type {boolean}
     * @memberof PortalApiRemove
     */
    readonly spam?: boolean

    /**
     * Specifies if the calls are available for the current tenant or not.
     * @type {boolean}
     * @memberof PortalApiRemove
     */
    readonly calls?: boolean

    /**
     * The application key.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly appKey?: string

    /**
     * Specifies whether the access to the space management is limited or not.
     * @type {boolean}
     * @memberof PortalApiRemove
     */
    readonly limitedAccessSpace?: boolean

    /**
     * The serialized third party profile.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly thirdPartyProfile?: string

    /**
     * The type of authentication provider (e.g., internal, Google, Azure).
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly provider?: string

    /**
     * The access token used for authentication with external providers.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly accessToken?: string

    /**
     * The authorization code used for obtaining OAuth tokens.
     * @type {string}
     * @memberof PortalApiRemove
     */
    readonly codeOAuth?: string
}

/**
 * Request parameters for signInToPortal operation in PortalApi.
 * @export
 * @interface PortalApiSignInToPortalRequest
 */
export interface PortalApiSignInToPortalRequest {
    /**
     * 
     * @type {TenantModel}
     * @memberof PortalApiSignInToPortal
     */
    readonly tenantModel?: TenantModel
}

/**
 * PortalApi - object-oriented interface
 * @export
 * @class PortalApi
 * @extends {BaseAPI}
 */
export class PortalApi extends BaseAPI {
    /**
     * Changes a portal activation status with a value specified in the request.
     * @summary Change a portal status
     * @param {APISystemPortalApiChangeStatusRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public changeStatus(requestParameters: PortalApiChangeStatusRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).changeStatus(requestParameters.tenantModel, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Checks if the specified name is available to create a portal.
     * @summary Validate the portal name
     * @param {APISystemPortalApiCheckExistingNamePortalRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public checkExistingNamePortal(requestParameters: PortalApiCheckExistingNamePortalRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).checkExistingNamePortal(requestParameters.tenantModel, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Generates the Document Server license quota report.  Raises the `file.created` webhook for the report file it saves into the caller\'s personal section, unless there is no license quota data to report.
     * @summary Generate the Document Server license quota report
     * @param {APISystemPortalApiCreateDocumentServerLicenseQuotaReportRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public createDocumentServerLicenseQuotaReport(requestParameters: PortalApiCreateDocumentServerLicenseQuotaReportRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).createDocumentServerLicenseQuotaReport(requestParameters.useCache, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns an Document Server license quota.
     * @summary Get an Document Server license quota
     * @param {APISystemPortalApiGetDocumentServerLicenseQuotaRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public getDocumentServerLicenseQuota(requestParameters: PortalApiGetDocumentServerLicenseQuotaRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).getDocumentServerLicenseQuota(requestParameters.useCache, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a list of all the portals registered for the user with the email address specified in the request.
     * @summary Get portals
     * @param {APISystemPortalApiGetPortalsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public getPortals(requestParameters: PortalApiGetPortalsRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).getPortals(requestParameters.portalName, requestParameters.tenantId, requestParameters.affiliateId, requestParameters.partnerId, requestParameters.campaign, requestParameters.firstName, requestParameters.email, requestParameters.industry, requestParameters.language, requestParameters.lastName, requestParameters.module, requestParameters.password, requestParameters.passwordHash, requestParameters.phone, requestParameters.recaptchaResponse, requestParameters.recaptchaType, requestParameters.region, requestParameters.awsRegion, requestParameters.status, requestParameters.skipWelcome, requestParameters.timeZoneName, requestParameters.spam, requestParameters.calls, requestParameters.appKey, requestParameters.limitedAccessSpace, requestParameters.thirdPartyProfile, requestParameters.provider, requestParameters.accessToken, requestParameters.codeOAuth, requestParameters.statistics, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Registers a new portal and immediately configures the specified OAuth provider, so the owner can sign in  without a password. Supports any provider registered in the system.  Provider keys are matched to the consumer\'s managed keys by conventional suffix (clientId, clientSecret,  baseUrl, redirectUrl/redirectUri).
     * @summary Provision a portal with an OAuth provider
     * @param {APISystemPortalApiProvisionRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @deprecated
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public provision(requestParameters: PortalApiProvisionRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).provision(requestParameters.provisionPortalRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a portal with its owner account from the request body. The answer has a sign-in link for the owner in  `reference` and the new portal in `tenant`. The call changes data. Do not repeat it. A repeated call with the  same `portalName` returns 400. The call returns 400 if a field is invalid or too long. A password that breaks  the password policy also returns 400. It also returns 400 for a taken portal name or a wrong reCAPTCHA  response. Too many registrations from one network address also return 400. If the server fails while saving  the portal or after it, the call returns 500. A portal saved before that failure stays registered.
     * @summary Register a portal
     * @param {APISystemPortalApiRegisterRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public register(requestParameters: PortalApiRegisterRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).register(requestParameters.tenantModel, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Registers a new portal by email with the parameters specified in the request.
     * @summary Register a portal by email
     * @param {APISystemPortalApiRegisterByEmailRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public registerByEmail(requestParameters: PortalApiRegisterByEmailRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).registerByEmail(requestParameters.tenantModel, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Registers a new portal by OAuth with the parameters specified in the request.
     * @summary Register a portal by OAuth
     * @param {APISystemPortalApiRegisterByOAuthRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public registerByOAuth(requestParameters: PortalApiRegisterByOAuthRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).registerByOAuth(requestParameters.tenantModel, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a portal with a name specified in the request.
     * @summary Remove a portal
     * @param {APISystemPortalApiRemoveRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public remove(requestParameters: PortalApiRemoveRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).remove(requestParameters.portalName, requestParameters.tenantId, requestParameters.affiliateId, requestParameters.partnerId, requestParameters.campaign, requestParameters.firstName, requestParameters.email, requestParameters.industry, requestParameters.language, requestParameters.lastName, requestParameters.module, requestParameters.password, requestParameters.passwordHash, requestParameters.phone, requestParameters.recaptchaResponse, requestParameters.recaptchaType, requestParameters.region, requestParameters.awsRegion, requestParameters.status, requestParameters.skipWelcome, requestParameters.timeZoneName, requestParameters.spam, requestParameters.calls, requestParameters.appKey, requestParameters.limitedAccessSpace, requestParameters.thirdPartyProfile, requestParameters.provider, requestParameters.accessToken, requestParameters.codeOAuth, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portals of the installation where an account has the email address and password hash of the body.  Each item has a sign-in link for that portal. With a third-party profile in the body, the call lists the portals  of that profile instead. Anyone can call it without signing in. The call changes no data and does not sign the  caller in. It counts each call as an attempt of the network address. After too many attempts, the call needs a  reCAPTCHA response. Without  one, the call returns 403. With a wrong one, it returns 401. If no portal has an account with these  credentials, the call returns 401. If `email` or `passwordHash` is empty, the call returns 400.
     * @summary Sign in to the portal
     * @param {APISystemPortalApiSignInToPortalRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalApi
     */
    public signInToPortal(requestParameters: PortalApiSignInToPortalRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalApiFp(this.configuration).signInToPortal(requestParameters.tenantModel, options).then((request) => request(this.axios, this.basePath));
    }
}

