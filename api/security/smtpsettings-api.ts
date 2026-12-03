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
import type { SmtpOperationStatusWrapper } from '../../models';
// @ts-ignore
import type { SmtpSettingsDto } from '../../models';
// @ts-ignore
import type { SmtpSettingsWrapper } from '../../models';
/**
 * SMTPSettingsApi - axios parameter creator
 * @export
 */
export const SMTPSettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the state of the SMTP test email that `GET api/2.0/smtpsettings/smtp/test` started for the portal.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. This is the call to  poll. Repeat it until `completed` is true. The call changes data only once. The first answer with `completed`  true deletes the finished job. So keep `error` from that answer. If `error` is empty, the mail server accepted the email. An empty answer  means that no test was started, or its result was already returned.
         * @summary Get SMTP test status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSmtpOperationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-operation-status/
         */
        getSmtpOperationStatus: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/smtpsettings/smtp/test/status`;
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
         * Returns the SMTP settings that the portal sends its mail through. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned  off for the portal, the call returns 402. The call is read-only. If `isDefaultSettings` is true, the portal has  no settings of its own and uses those of the installation. A standalone installation then returns its values,  and a cloud portal returns empty fields. The password in `credentialsUserPassword` is always empty. So ask the  user for it before you save the settings again. To check that the mail server accepts mail, use  `GET api/2.0/smtpsettings/smtp/test`.
         * @summary Get SMTP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-settings/
         */
        getSmtpSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/smtpsettings/smtp`;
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
         * Deletes the SMTP settings of the portal. After this call, the portal uses the mail settings of the  installation. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The  call cannot be undone. To use the deleted settings again, save them with `POST api/2.0/smtpsettings/smtp`.  You can repeat the call. If the portal has no settings of its own, it changes nothing. The call returns the  settings now in use, with `isDefaultSettings` true. A standalone installation returns its values, and a cloud  portal returns empty fields. The password is always empty.
         * @summary Reset SMTP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-smtp-settings/
         */
        resetSmtpSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/smtpsettings/smtp`;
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
         * Saves the SMTP settings of the portal and replaces the saved ones or the settings of the installation.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The call changes  data. You can repeat it with the same body. The portal uses the new settings for its next email. The call does not  connect to `host` or check the settings. To check them, use `GET api/2.0/smtpsettings/smtp/test` after this  call. If `port` is omitted, the portal saves `25`. The call does not save `useNtlm`, so the portal never signs  in with NTLM. It returns the saved settings with an empty password. The call returns 400 if `host` or  `senderAddress` is empty, or `senderDisplayName` is missing. It also returns 400 if `enableAuth` is true and  `credentialsUserName` or `credentialsUserPassword` is empty. It also returns 400 if a text field is too long or  `port` is out of range. Nothing is saved after a 400. To return to the settings of the installation, use  `DELETE api/2.0/smtpsettings/smtp`.
         * @summary Save SMTP settings
         * @param {SmtpSettingsDto} [smtpSettingsDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-smtp-settings/
         */
        saveSmtpSettings: async (smtpSettingsDto?: SmtpSettingsDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/smtpsettings/smtp`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(smtpSettingsDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that sends a test email through the saved SMTP settings of the portal. The portal sends it to the  email address of the caller. First, save the settings with `POST api/2.0/smtpsettings/smtp`. Without them, the  job uses the settings of the installation. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned off for the portal, the  call returns 402. The call queues work and sends an email. While a test runs, a repeated call returns the same  job. After the test ends, each call sends another email. The call returns before the email is sent. Repeat  `GET api/2.0/smtpsettings/smtp/test/status` until `completed` is true. Then an empty `error` means that the  mail server accepted the email. Otherwise, `error` holds the reason. A failed test does not make the request  fail. By default, the limit is 5 calls in 15 minutes per user. More calls return 429.
         * @summary Test SMTP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for testSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/test-smtp-settings/
         */
        testSmtpSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/smtpsettings/smtp/test`;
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
 * SMTPSettingsApi - functional programming interface
 * @export
 */
export const SMTPSettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = SMTPSettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the state of the SMTP test email that `GET api/2.0/smtpsettings/smtp/test` started for the portal.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. This is the call to  poll. Repeat it until `completed` is true. The call changes data only once. The first answer with `completed`  true deletes the finished job. So keep `error` from that answer. If `error` is empty, the mail server accepted the email. An empty answer  means that no test was started, or its result was already returned.
         * @summary Get SMTP test status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSmtpOperationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-operation-status/
         */
        async getSmtpOperationStatus(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SmtpOperationStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSmtpOperationStatus(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SMTPSettingsApi.getSmtpOperationStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the SMTP settings that the portal sends its mail through. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned  off for the portal, the call returns 402. The call is read-only. If `isDefaultSettings` is true, the portal has  no settings of its own and uses those of the installation. A standalone installation then returns its values,  and a cloud portal returns empty fields. The password in `credentialsUserPassword` is always empty. So ask the  user for it before you save the settings again. To check that the mail server accepts mail, use  `GET api/2.0/smtpsettings/smtp/test`.
         * @summary Get SMTP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-settings/
         */
        async getSmtpSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SmtpSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSmtpSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SMTPSettingsApi.getSmtpSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the SMTP settings of the portal. After this call, the portal uses the mail settings of the  installation. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The  call cannot be undone. To use the deleted settings again, save them with `POST api/2.0/smtpsettings/smtp`.  You can repeat the call. If the portal has no settings of its own, it changes nothing. The call returns the  settings now in use, with `isDefaultSettings` true. A standalone installation returns its values, and a cloud  portal returns empty fields. The password is always empty.
         * @summary Reset SMTP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resetSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-smtp-settings/
         */
        async resetSmtpSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SmtpSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resetSmtpSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SMTPSettingsApi.resetSmtpSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Saves the SMTP settings of the portal and replaces the saved ones or the settings of the installation.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The call changes  data. You can repeat it with the same body. The portal uses the new settings for its next email. The call does not  connect to `host` or check the settings. To check them, use `GET api/2.0/smtpsettings/smtp/test` after this  call. If `port` is omitted, the portal saves `25`. The call does not save `useNtlm`, so the portal never signs  in with NTLM. It returns the saved settings with an empty password. The call returns 400 if `host` or  `senderAddress` is empty, or `senderDisplayName` is missing. It also returns 400 if `enableAuth` is true and  `credentialsUserName` or `credentialsUserPassword` is empty. It also returns 400 if a text field is too long or  `port` is out of range. Nothing is saved after a 400. To return to the settings of the installation, use  `DELETE api/2.0/smtpsettings/smtp`.
         * @summary Save SMTP settings
         * @param {SmtpSettingsDto} [smtpSettingsDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-smtp-settings/
         */
        async saveSmtpSettings(smtpSettingsDto?: SmtpSettingsDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SmtpSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveSmtpSettings(smtpSettingsDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SMTPSettingsApi.saveSmtpSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that sends a test email through the saved SMTP settings of the portal. The portal sends it to the  email address of the caller. First, save the settings with `POST api/2.0/smtpsettings/smtp`. Without them, the  job uses the settings of the installation. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned off for the portal, the  call returns 402. The call queues work and sends an email. While a test runs, a repeated call returns the same  job. After the test ends, each call sends another email. The call returns before the email is sent. Repeat  `GET api/2.0/smtpsettings/smtp/test/status` until `completed` is true. Then an empty `error` means that the  mail server accepted the email. Otherwise, `error` holds the reason. A failed test does not make the request  fail. By default, the limit is 5 calls in 15 minutes per user. More calls return 429.
         * @summary Test SMTP settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for testSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/test-smtp-settings/
         */
        async testSmtpSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SmtpOperationStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.testSmtpSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SMTPSettingsApi.testSmtpSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * SMTPSettingsApi - factory interface
 * @export
 */
export const SMTPSettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = SMTPSettingsApiFp(configuration)
    return {
        /**
         * Returns the state of the SMTP test email that `GET api/2.0/smtpsettings/smtp/test` started for the portal.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. This is the call to  poll. Repeat it until `completed` is true. The call changes data only once. The first answer with `completed`  true deletes the finished job. So keep `error` from that answer. If `error` is empty, the mail server accepted the email. An empty answer  means that no test was started, or its result was already returned.
         * @summary Get SMTP test status
         * @param {*} [options] Override http request option.
         * REST API Reference for getSmtpOperationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-operation-status/
         * @throws {RequiredError}
         */
        getSmtpOperationStatus(options?: RawAxiosRequestConfig): AxiosPromise<SmtpOperationStatusWrapper> {
            return localVarFp.getSmtpOperationStatus(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the SMTP settings that the portal sends its mail through. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned  off for the portal, the call returns 402. The call is read-only. If `isDefaultSettings` is true, the portal has  no settings of its own and uses those of the installation. A standalone installation then returns its values,  and a cloud portal returns empty fields. The password in `credentialsUserPassword` is always empty. So ask the  user for it before you save the settings again. To check that the mail server accepts mail, use  `GET api/2.0/smtpsettings/smtp/test`.
         * @summary Get SMTP settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-smtp-settings/
         * @throws {RequiredError}
         */
        getSmtpSettings(options?: RawAxiosRequestConfig): AxiosPromise<SmtpSettingsWrapper> {
            return localVarFp.getSmtpSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the SMTP settings of the portal. After this call, the portal uses the mail settings of the  installation. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The  call cannot be undone. To use the deleted settings again, save them with `POST api/2.0/smtpsettings/smtp`.  You can repeat the call. If the portal has no settings of its own, it changes nothing. The call returns the  settings now in use, with `isDefaultSettings` true. A standalone installation returns its values, and a cloud  portal returns empty fields. The password is always empty.
         * @summary Reset SMTP settings
         * @param {*} [options] Override http request option.
         * REST API Reference for resetSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reset-smtp-settings/
         * @throws {RequiredError}
         */
        resetSmtpSettings(options?: RawAxiosRequestConfig): AxiosPromise<SmtpSettingsWrapper> {
            return localVarFp.resetSmtpSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Saves the SMTP settings of the portal and replaces the saved ones or the settings of the installation.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The call changes  data. You can repeat it with the same body. The portal uses the new settings for its next email. The call does not  connect to `host` or check the settings. To check them, use `GET api/2.0/smtpsettings/smtp/test` after this  call. If `port` is omitted, the portal saves `25`. The call does not save `useNtlm`, so the portal never signs  in with NTLM. It returns the saved settings with an empty password. The call returns 400 if `host` or  `senderAddress` is empty, or `senderDisplayName` is missing. It also returns 400 if `enableAuth` is true and  `credentialsUserName` or `credentialsUserPassword` is empty. It also returns 400 if a text field is too long or  `port` is out of range. Nothing is saved after a 400. To return to the settings of the installation, use  `DELETE api/2.0/smtpsettings/smtp`.
         * @summary Save SMTP settings
         * @param {SMTPSettingsApiSaveSmtpSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-smtp-settings/
         * @throws {RequiredError}
         */
        saveSmtpSettings(requestParameters: SMTPSettingsApiSaveSmtpSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<SmtpSettingsWrapper> {
            return localVarFp.saveSmtpSettings(requestParameters.smtpSettingsDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that sends a test email through the saved SMTP settings of the portal. The portal sends it to the  email address of the caller. First, save the settings with `POST api/2.0/smtpsettings/smtp`. Without them, the  job uses the settings of the installation. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned off for the portal, the  call returns 402. The call queues work and sends an email. While a test runs, a repeated call returns the same  job. After the test ends, each call sends another email. The call returns before the email is sent. Repeat  `GET api/2.0/smtpsettings/smtp/test/status` until `completed` is true. Then an empty `error` means that the  mail server accepted the email. Otherwise, `error` holds the reason. A failed test does not make the request  fail. By default, the limit is 5 calls in 15 minutes per user. More calls return 429.
         * @summary Test SMTP settings
         * @param {*} [options] Override http request option.
         * REST API Reference for testSmtpSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/test-smtp-settings/
         * @throws {RequiredError}
         */
        testSmtpSettings(options?: RawAxiosRequestConfig): AxiosPromise<SmtpOperationStatusWrapper> {
            return localVarFp.testSmtpSettings(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for saveSmtpSettings operation in SMTPSettingsApi.
 * @export
 * @interface SMTPSettingsApiSaveSmtpSettingsRequest
 */
export interface SMTPSettingsApiSaveSmtpSettingsRequest {
    /**
     * 
     * @type {SmtpSettingsDto}
     * @memberof SMTPSettingsApiSaveSmtpSettings
     */
    readonly smtpSettingsDto?: SmtpSettingsDto
}

/**
 * SMTPSettingsApi - object-oriented interface
 * @export
 * @class SMTPSettingsApi
 * @extends {BaseAPI}
 */
export class SMTPSettingsApi extends BaseAPI {
    /**
     * Returns the state of the SMTP test email that `GET api/2.0/smtpsettings/smtp/test` started for the portal.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. This is the call to  poll. Repeat it until `completed` is true. The call changes data only once. The first answer with `completed`  true deletes the finished job. So keep `error` from that answer. If `error` is empty, the mail server accepted the email. An empty answer  means that no test was started, or its result was already returned.
     * @summary Get SMTP test status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMTPSettingsApi
     */
    public getSmtpOperationStatus(options?: RawAxiosRequestConfig) {
        return SMTPSettingsApiFp(this.configuration).getSmtpOperationStatus(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the SMTP settings that the portal sends its mail through. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned  off for the portal, the call returns 402. The call is read-only. If `isDefaultSettings` is true, the portal has  no settings of its own and uses those of the installation. A standalone installation then returns its values,  and a cloud portal returns empty fields. The password in `credentialsUserPassword` is always empty. So ask the  user for it before you save the settings again. To check that the mail server accepts mail, use  `GET api/2.0/smtpsettings/smtp/test`.
     * @summary Get SMTP settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMTPSettingsApi
     */
    public getSmtpSettings(options?: RawAxiosRequestConfig) {
        return SMTPSettingsApiFp(this.configuration).getSmtpSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the SMTP settings of the portal. After this call, the portal uses the mail settings of the  installation. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The  call cannot be undone. To use the deleted settings again, save them with `POST api/2.0/smtpsettings/smtp`.  You can repeat the call. If the portal has no settings of its own, it changes nothing. The call returns the  settings now in use, with `isDefaultSettings` true. A standalone installation returns its values, and a cloud  portal returns empty fields. The password is always empty.
     * @summary Reset SMTP settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMTPSettingsApi
     */
    public resetSmtpSettings(options?: RawAxiosRequestConfig) {
        return SMTPSettingsApiFp(this.configuration).resetSmtpSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Saves the SMTP settings of the portal and replaces the saved ones or the settings of the installation.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. If the SMTP settings section is turned off for the portal, the call returns 402. The call changes  data. You can repeat it with the same body. The portal uses the new settings for its next email. The call does not  connect to `host` or check the settings. To check them, use `GET api/2.0/smtpsettings/smtp/test` after this  call. If `port` is omitted, the portal saves `25`. The call does not save `useNtlm`, so the portal never signs  in with NTLM. It returns the saved settings with an empty password. The call returns 400 if `host` or  `senderAddress` is empty, or `senderDisplayName` is missing. It also returns 400 if `enableAuth` is true and  `credentialsUserName` or `credentialsUserPassword` is empty. It also returns 400 if a text field is too long or  `port` is out of range. Nothing is saved after a 400. To return to the settings of the installation, use  `DELETE api/2.0/smtpsettings/smtp`.
     * @summary Save SMTP settings
     * @param {SecuritySMTPSettingsApiSaveSmtpSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMTPSettingsApi
     */
    public saveSmtpSettings(requestParameters: SMTPSettingsApiSaveSmtpSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return SMTPSettingsApiFp(this.configuration).saveSmtpSettings(requestParameters.smtpSettingsDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that sends a test email through the saved SMTP settings of the portal. The portal sends it to the  email address of the caller. First, save the settings with `POST api/2.0/smtpsettings/smtp`. Without them, the  job uses the settings of the installation. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. If the SMTP settings section is turned off for the portal, the  call returns 402. The call queues work and sends an email. While a test runs, a repeated call returns the same  job. After the test ends, each call sends another email. The call returns before the email is sent. Repeat  `GET api/2.0/smtpsettings/smtp/test/status` until `completed` is true. Then an empty `error` means that the  mail server accepted the email. Otherwise, `error` holds the reason. A failed test does not make the request  fail. By default, the limit is 5 calls in 15 minutes per user. More calls return 429.
     * @summary Test SMTP settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMTPSettingsApi
     */
    public testSmtpSettings(options?: RawAxiosRequestConfig) {
        return SMTPSettingsApiFp(this.configuration).testSmtpSettings(options).then((request) => request(this.axios, this.basePath));
    }
}

