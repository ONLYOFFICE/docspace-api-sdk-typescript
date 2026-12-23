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
import type { AuthRequestDto } from '../../models';
// @ts-ignore
import type { AuthWithCodeRequestDto } from '../../models';
// @ts-ignore
import type { AuthenticationTokenWrapper } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { CheckConfirmRequestDto } from '../../models';
// @ts-ignore
import type { ConfirmWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { MobileRequestDto } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
/**
 * AuthenticationApi - axios parameter creator
 * @export
 */
export const AuthenticationApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Signs a user in to the current portal and returns an authentication token. If the user has a second factor, the  call returns what that factor needs instead. Send `userName` with `password` or `passwordHash`, a confirmation  link in `confirmData`, or a third-party account. Anyone can call it without signing in. The call changes data.  Each successful call opens a new session. You can repeat it with the same password or third-party account. After  a sign-in with a `confirmData` link, a repeated call with this link returns 404. A new `culture` also becomes  the user\'s language. With SMS codes on, the answer has `sms` and no `token`. Without an activated phone number,  `confirmUrl` holds a phone activation link for `POST api/2.0/authentication/setphone`. Otherwise the call sends  an SMS code. It sends none while an earlier code is still valid. After too many codes for the number, the call  returns 403. With an authenticator app on, the answer has  `tfa` and no `token`. Before the app is connected, the answer also has its setup key in `tfaKey`. To finish such  a sign-in, send the code to `POST api/2.0/authentication/{code}`. The call returns 401 for a wrong password, an  unknown user, or a rejected third-party account. It also returns 401 if the portal does not allow third-party  sign-in. A rejected `confirmData` key or its unknown user returns 404. The call returns 403 for a disabled user,  a wrong CAPTCHA, or too many failed attempts. Failed attempts count per user name and IP address. During a  block, a solved CAPTCHA in `recaptchaResponse` lets the call through. The portal\'s login settings set the  attempt limit and the block time. If `confirmData.email` is not an email address, the call returns 400.
         * @summary Authenticate a user
         * @param {AuthRequestDto} [authRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for authenticateMe operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/authenticate-me/
         */
        authenticateMe: async (authRequestDto?: AuthRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/authentication`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(authRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Finishes a two-factor sign-in with a one-time code and returns the authentication token. Call it after `POST  api/2.0/authentication` returns `sms` or `tfa`. Send the same credentials again, with the code in `code`. With  SMS codes on, the call checks an SMS code. Otherwise it checks an authenticator app code or a backup code.  Anyone can call it without signing in. The call changes data. An SMS code or a backup code works only once, so a  repeated call returns 401. An app code is accepted again for up to 5 minutes, and each call opens a new session.  An accepted SMS code cancels the other codes and activates the phone number. The first accepted app code  connects the app and creates backup codes. A new `culture` also becomes the user\'s language. The answer has  `token`, and `sms` or `tfa` shows the checked factor. To get a new SMS code, use `POST  api/2.0/authentication/sendsms`. The call returns 401 for a wrong, empty, or expired code. It also returns 401  if the user has no second factor. After too many wrong SMS codes, even a right one returns 401, by default for  up to 10 minutes. More app code attempts than the portal\'s login attempt limit return 401 until one minute  passes without attempts. A wrong password or an unknown user also returns 401. The call returns 403 for a  disabled user or too many failed password attempts. A rejected key in `confirmData` returns 404. If  `confirmData.email` is not an email address, the call returns 400.
         * @summary Authenticate a user by code
         * @param {string} code The two-factor authentication code. Send the same value as the `code` of the request body, which is the one the handler reads.
         * @param {AuthWithCodeRequestDto} [authWithCodeRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for authenticateMeFromBodyWithCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/authenticate-me-from-body-with-code/
         */
        authenticateMeFromBodyWithCode: async (code: string, authWithCodeRequestDto?: AuthWithCodeRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'code' is not null or undefined
            assertParamExists('authenticateMeFromBodyWithCode', 'code', code)

            const localVarPath = `/api/2.0/authentication/{code}`
                .replace(`{${"code"}}`, encodeURIComponent(String(code)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(authWithCodeRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Checks the key of a confirmation link and returns whether the link can still be used. Links include  invitations, phone activation, password changes, and portal deletion. Take `key`, `type`, and the other values  from the query string of the link. If `key` is empty, the call uses the confirmation cookie of this `type`.  Anyone can call it without signing in, even on an unpaid, suspended, or blocked portal. For a signed-out  caller, the call is read-only. It does not accept an invitation or sign anyone in. A signed-in caller with a  room\'s shared invitation link joins that room with the link\'s role. The call also counts one use of that link.  A repeated call changes nothing. For a signed-in caller, a valid invitation link returns `UserExisted` instead  of `Ok`. Follow only an `Ok` result with the action of the link. For an invitation, use `POST api/2.0/people`  with `fromInviteLink`. For a sign-in link, use `POST api/2.0/authentication` with `confirmData`. If the  portal\'s IP restrictions block the caller, an invitation link returns 403. The call returns 400 if `email` is  not a valid email address.
         * @summary Check a confirmation link
         * @param {CheckConfirmRequestDto} [checkConfirmRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkConfirm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-confirm/
         */
        checkConfirm: async (checkConfirmRequestDto?: CheckConfirmRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/authentication/confirm`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(checkConfirmRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns whether the request carries a valid sign-in to the current portal. The call checks the authentication  cookie or the token in the `Authorization` header. Anyone can call it without signing in. It is read-only and  also works while the portal is unpaid. It returns `true` for a signed-in user and `false` in every other case.  A `false` result gives no reason. The token may be missing, malformed, expired, or revoked. To sign in again,  use `POST api/2.0/authentication`. To learn who the caller is, use `GET api/2.0/people/@self`.
         * @summary Check authentication
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIsAuthentificated operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-authentificated/
         */
        getIsAuthentificated: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/authentication`;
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
         * Ends the session of the authentication cookie that comes with the request. The token of that session stops  working, and the call clears the portal cookies. A token sent only in the `Authorization` header stays valid.  To end such a session, use `PUT api/2.0/security/activeconnections/logout/{loginEventId}`. Anyone can call it  without signing in. Without a session cookie, the call ends nothing. You can repeat it. Other sessions of the  user stay open. To end them, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`. For a user who  signed in through SSO, the call can return a single logout URL. It does so when SSO is on and has an SLO  address. Open this URL to end the session at the identity provider too. For other users, the result is empty.
         * @summary Log out
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logout operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/logout/
         */
        logout: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/authentication/logout`;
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
         * Saves the phone number of a user and sends an SMS code to it. Use it when `POST api/2.0/authentication`  returns `sms` with a phone activation link in `confirmUrl`. Sign the request with the confirmation token from  that link. An anonymous call or an invalid or expired link returns 401. An authentication token alone returns  403. The call changes data. It saves the number as not activated. The number becomes activated when  `POST api/2.0/authentication/{code}` accepts a code sent to it. If a code sent to this number is still valid,  the call sends no new SMS. You can repeat it to change a number that is not activated yet. The answer has no  token. To send another code, use `POST api/2.0/authentication/sendsms`. If the number of the account is already  activated, the call returns 409 and changes nothing. A number without digits returns 400. If SMS codes are on  for the user but the portal cannot send them, the call returns 405. It still saves the number but sends no  SMS.
         * @summary Set a mobile phone
         * @param {MobileRequestDto} [mobileRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveMobilePhone operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-mobile-phone/
         */
        saveMobilePhone: async (mobileRequestDto?: MobileRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/authentication/setphone`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(mobileRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sends a new SMS code to the stored phone number of a user. Use it to resend the code after `POST  api/2.0/authentication` returns `sms`. The call checks the credentials in the body as `POST  api/2.0/authentication` does. Anyone can call it without signing in. Each call sends another SMS and counts  toward the SMS usage of the portal. Earlier codes stay valid until they expire, by default after 10 minutes. The  first accepted code cancels every code of the number. By default, a number gets at most 6 codes until its newest  code expires or a code is accepted. You can repeat the call up to this limit. After it, wait until the newest  code expires. The answer has no token. To finish the sign-in, send the code to `POST  api/2.0/authentication/{code}`. The call returns 401 for a wrong password or an unknown user. It returns 403 for  a disabled user or after too many failed attempts. A rejected key in `confirmData` returns 404. If the user has  no stored phone number, the call returns 400. If SMS codes are off on the portal or for the user, it returns  405.
         * @summary Send SMS code
         * @param {AuthRequestDto} [authRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendSmsCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-sms-code/
         */
        sendSmsCode: async (authRequestDto?: AuthRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/authentication/sendsms`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(authRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * AuthenticationApi - functional programming interface
 * @export
 */
export const AuthenticationApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = AuthenticationApiAxiosParamCreator(configuration)
    return {
        /**
         * Signs a user in to the current portal and returns an authentication token. If the user has a second factor, the  call returns what that factor needs instead. Send `userName` with `password` or `passwordHash`, a confirmation  link in `confirmData`, or a third-party account. Anyone can call it without signing in. The call changes data.  Each successful call opens a new session. You can repeat it with the same password or third-party account. After  a sign-in with a `confirmData` link, a repeated call with this link returns 404. A new `culture` also becomes  the user\'s language. With SMS codes on, the answer has `sms` and no `token`. Without an activated phone number,  `confirmUrl` holds a phone activation link for `POST api/2.0/authentication/setphone`. Otherwise the call sends  an SMS code. It sends none while an earlier code is still valid. After too many codes for the number, the call  returns 403. With an authenticator app on, the answer has  `tfa` and no `token`. Before the app is connected, the answer also has its setup key in `tfaKey`. To finish such  a sign-in, send the code to `POST api/2.0/authentication/{code}`. The call returns 401 for a wrong password, an  unknown user, or a rejected third-party account. It also returns 401 if the portal does not allow third-party  sign-in. A rejected `confirmData` key or its unknown user returns 404. The call returns 403 for a disabled user,  a wrong CAPTCHA, or too many failed attempts. Failed attempts count per user name and IP address. During a  block, a solved CAPTCHA in `recaptchaResponse` lets the call through. The portal\'s login settings set the  attempt limit and the block time. If `confirmData.email` is not an email address, the call returns 400.
         * @summary Authenticate a user
         * @param {AuthRequestDto} [authRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for authenticateMe operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/authenticate-me/
         */
        async authenticateMe(authRequestDto?: AuthRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthenticationTokenWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.authenticateMe(authRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.authenticateMe']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Finishes a two-factor sign-in with a one-time code and returns the authentication token. Call it after `POST  api/2.0/authentication` returns `sms` or `tfa`. Send the same credentials again, with the code in `code`. With  SMS codes on, the call checks an SMS code. Otherwise it checks an authenticator app code or a backup code.  Anyone can call it without signing in. The call changes data. An SMS code or a backup code works only once, so a  repeated call returns 401. An app code is accepted again for up to 5 minutes, and each call opens a new session.  An accepted SMS code cancels the other codes and activates the phone number. The first accepted app code  connects the app and creates backup codes. A new `culture` also becomes the user\'s language. The answer has  `token`, and `sms` or `tfa` shows the checked factor. To get a new SMS code, use `POST  api/2.0/authentication/sendsms`. The call returns 401 for a wrong, empty, or expired code. It also returns 401  if the user has no second factor. After too many wrong SMS codes, even a right one returns 401, by default for  up to 10 minutes. More app code attempts than the portal\'s login attempt limit return 401 until one minute  passes without attempts. A wrong password or an unknown user also returns 401. The call returns 403 for a  disabled user or too many failed password attempts. A rejected key in `confirmData` returns 404. If  `confirmData.email` is not an email address, the call returns 400.
         * @summary Authenticate a user by code
         * @param {string} code The two-factor authentication code. Send the same value as the `code` of the request body, which is the one the handler reads.
         * @param {AuthWithCodeRequestDto} [authWithCodeRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for authenticateMeFromBodyWithCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/authenticate-me-from-body-with-code/
         */
        async authenticateMeFromBodyWithCode(code: string, authWithCodeRequestDto?: AuthWithCodeRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthenticationTokenWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.authenticateMeFromBodyWithCode(code, authWithCodeRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.authenticateMeFromBodyWithCode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Checks the key of a confirmation link and returns whether the link can still be used. Links include  invitations, phone activation, password changes, and portal deletion. Take `key`, `type`, and the other values  from the query string of the link. If `key` is empty, the call uses the confirmation cookie of this `type`.  Anyone can call it without signing in, even on an unpaid, suspended, or blocked portal. For a signed-out  caller, the call is read-only. It does not accept an invitation or sign anyone in. A signed-in caller with a  room\'s shared invitation link joins that room with the link\'s role. The call also counts one use of that link.  A repeated call changes nothing. For a signed-in caller, a valid invitation link returns `UserExisted` instead  of `Ok`. Follow only an `Ok` result with the action of the link. For an invitation, use `POST api/2.0/people`  with `fromInviteLink`. For a sign-in link, use `POST api/2.0/authentication` with `confirmData`. If the  portal\'s IP restrictions block the caller, an invitation link returns 403. The call returns 400 if `email` is  not a valid email address.
         * @summary Check a confirmation link
         * @param {CheckConfirmRequestDto} [checkConfirmRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkConfirm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-confirm/
         */
        async checkConfirm(checkConfirmRequestDto?: CheckConfirmRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ConfirmWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkConfirm(checkConfirmRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.checkConfirm']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the request carries a valid sign-in to the current portal. The call checks the authentication  cookie or the token in the `Authorization` header. Anyone can call it without signing in. It is read-only and  also works while the portal is unpaid. It returns `true` for a signed-in user and `false` in every other case.  A `false` result gives no reason. The token may be missing, malformed, expired, or revoked. To sign in again,  use `POST api/2.0/authentication`. To learn who the caller is, use `GET api/2.0/people/@self`.
         * @summary Check authentication
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIsAuthentificated operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-authentificated/
         */
        async getIsAuthentificated(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getIsAuthentificated(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.getIsAuthentificated']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Ends the session of the authentication cookie that comes with the request. The token of that session stops  working, and the call clears the portal cookies. A token sent only in the `Authorization` header stays valid.  To end such a session, use `PUT api/2.0/security/activeconnections/logout/{loginEventId}`. Anyone can call it  without signing in. Without a session cookie, the call ends nothing. You can repeat it. Other sessions of the  user stay open. To end them, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`. For a user who  signed in through SSO, the call can return a single logout URL. It does so when SSO is on and has an SLO  address. Open this URL to end the session at the identity provider too. For other users, the result is empty.
         * @summary Log out
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for logout operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/logout/
         */
        async logout(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.logout(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.logout']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Saves the phone number of a user and sends an SMS code to it. Use it when `POST api/2.0/authentication`  returns `sms` with a phone activation link in `confirmUrl`. Sign the request with the confirmation token from  that link. An anonymous call or an invalid or expired link returns 401. An authentication token alone returns  403. The call changes data. It saves the number as not activated. The number becomes activated when  `POST api/2.0/authentication/{code}` accepts a code sent to it. If a code sent to this number is still valid,  the call sends no new SMS. You can repeat it to change a number that is not activated yet. The answer has no  token. To send another code, use `POST api/2.0/authentication/sendsms`. If the number of the account is already  activated, the call returns 409 and changes nothing. A number without digits returns 400. If SMS codes are on  for the user but the portal cannot send them, the call returns 405. It still saves the number but sends no  SMS.
         * @summary Set a mobile phone
         * @param {MobileRequestDto} [mobileRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for saveMobilePhone operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-mobile-phone/
         */
        async saveMobilePhone(mobileRequestDto?: MobileRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthenticationTokenWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.saveMobilePhone(mobileRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.saveMobilePhone']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends a new SMS code to the stored phone number of a user. Use it to resend the code after `POST  api/2.0/authentication` returns `sms`. The call checks the credentials in the body as `POST  api/2.0/authentication` does. Anyone can call it without signing in. Each call sends another SMS and counts  toward the SMS usage of the portal. Earlier codes stay valid until they expire, by default after 10 minutes. The  first accepted code cancels every code of the number. By default, a number gets at most 6 codes until its newest  code expires or a code is accepted. You can repeat the call up to this limit. After it, wait until the newest  code expires. The answer has no token. To finish the sign-in, send the code to `POST  api/2.0/authentication/{code}`. The call returns 401 for a wrong password or an unknown user. It returns 403 for  a disabled user or after too many failed attempts. A rejected key in `confirmData` returns 404. If the user has  no stored phone number, the call returns 400. If SMS codes are off on the portal or for the user, it returns  405.
         * @summary Send SMS code
         * @param {AuthRequestDto} [authRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendSmsCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-sms-code/
         */
        async sendSmsCode(authRequestDto?: AuthRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthenticationTokenWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendSmsCode(authRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AuthenticationApi.sendSmsCode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * AuthenticationApi - factory interface
 * @export
 */
export const AuthenticationApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = AuthenticationApiFp(configuration)
    return {
        /**
         * Signs a user in to the current portal and returns an authentication token. If the user has a second factor, the  call returns what that factor needs instead. Send `userName` with `password` or `passwordHash`, a confirmation  link in `confirmData`, or a third-party account. Anyone can call it without signing in. The call changes data.  Each successful call opens a new session. You can repeat it with the same password or third-party account. After  a sign-in with a `confirmData` link, a repeated call with this link returns 404. A new `culture` also becomes  the user\'s language. With SMS codes on, the answer has `sms` and no `token`. Without an activated phone number,  `confirmUrl` holds a phone activation link for `POST api/2.0/authentication/setphone`. Otherwise the call sends  an SMS code. It sends none while an earlier code is still valid. After too many codes for the number, the call  returns 403. With an authenticator app on, the answer has  `tfa` and no `token`. Before the app is connected, the answer also has its setup key in `tfaKey`. To finish such  a sign-in, send the code to `POST api/2.0/authentication/{code}`. The call returns 401 for a wrong password, an  unknown user, or a rejected third-party account. It also returns 401 if the portal does not allow third-party  sign-in. A rejected `confirmData` key or its unknown user returns 404. The call returns 403 for a disabled user,  a wrong CAPTCHA, or too many failed attempts. Failed attempts count per user name and IP address. During a  block, a solved CAPTCHA in `recaptchaResponse` lets the call through. The portal\'s login settings set the  attempt limit and the block time. If `confirmData.email` is not an email address, the call returns 400.
         * @summary Authenticate a user
         * @param {AuthenticationApiAuthenticateMeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for authenticateMe operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/authenticate-me/
         * @throws {RequiredError}
         */
        authenticateMe(requestParameters: AuthenticationApiAuthenticateMeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<AuthenticationTokenWrapper> {
            return localVarFp.authenticateMe(requestParameters.authRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Finishes a two-factor sign-in with a one-time code and returns the authentication token. Call it after `POST  api/2.0/authentication` returns `sms` or `tfa`. Send the same credentials again, with the code in `code`. With  SMS codes on, the call checks an SMS code. Otherwise it checks an authenticator app code or a backup code.  Anyone can call it without signing in. The call changes data. An SMS code or a backup code works only once, so a  repeated call returns 401. An app code is accepted again for up to 5 minutes, and each call opens a new session.  An accepted SMS code cancels the other codes and activates the phone number. The first accepted app code  connects the app and creates backup codes. A new `culture` also becomes the user\'s language. The answer has  `token`, and `sms` or `tfa` shows the checked factor. To get a new SMS code, use `POST  api/2.0/authentication/sendsms`. The call returns 401 for a wrong, empty, or expired code. It also returns 401  if the user has no second factor. After too many wrong SMS codes, even a right one returns 401, by default for  up to 10 minutes. More app code attempts than the portal\'s login attempt limit return 401 until one minute  passes without attempts. A wrong password or an unknown user also returns 401. The call returns 403 for a  disabled user or too many failed password attempts. A rejected key in `confirmData` returns 404. If  `confirmData.email` is not an email address, the call returns 400.
         * @summary Authenticate a user by code
         * @param {AuthenticationApiAuthenticateMeFromBodyWithCodeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for authenticateMeFromBodyWithCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/authenticate-me-from-body-with-code/
         * @throws {RequiredError}
         */
        authenticateMeFromBodyWithCode(requestParameters: AuthenticationApiAuthenticateMeFromBodyWithCodeRequest, options?: RawAxiosRequestConfig): AxiosPromise<AuthenticationTokenWrapper> {
            return localVarFp.authenticateMeFromBodyWithCode(requestParameters.code, requestParameters.authWithCodeRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Checks the key of a confirmation link and returns whether the link can still be used. Links include  invitations, phone activation, password changes, and portal deletion. Take `key`, `type`, and the other values  from the query string of the link. If `key` is empty, the call uses the confirmation cookie of this `type`.  Anyone can call it without signing in, even on an unpaid, suspended, or blocked portal. For a signed-out  caller, the call is read-only. It does not accept an invitation or sign anyone in. A signed-in caller with a  room\'s shared invitation link joins that room with the link\'s role. The call also counts one use of that link.  A repeated call changes nothing. For a signed-in caller, a valid invitation link returns `UserExisted` instead  of `Ok`. Follow only an `Ok` result with the action of the link. For an invitation, use `POST api/2.0/people`  with `fromInviteLink`. For a sign-in link, use `POST api/2.0/authentication` with `confirmData`. If the  portal\'s IP restrictions block the caller, an invitation link returns 403. The call returns 400 if `email` is  not a valid email address.
         * @summary Check a confirmation link
         * @param {AuthenticationApiCheckConfirmRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkConfirm operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-confirm/
         * @throws {RequiredError}
         */
        checkConfirm(requestParameters: AuthenticationApiCheckConfirmRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ConfirmWrapper> {
            return localVarFp.checkConfirm(requestParameters.checkConfirmRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the request carries a valid sign-in to the current portal. The call checks the authentication  cookie or the token in the `Authorization` header. Anyone can call it without signing in. It is read-only and  also works while the portal is unpaid. It returns `true` for a signed-in user and `false` in every other case.  A `false` result gives no reason. The token may be missing, malformed, expired, or revoked. To sign in again,  use `POST api/2.0/authentication`. To learn who the caller is, use `GET api/2.0/people/@self`.
         * @summary Check authentication
         * @param {*} [options] Override http request option.
         * REST API Reference for getIsAuthentificated operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-authentificated/
         * @throws {RequiredError}
         */
        getIsAuthentificated(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.getIsAuthentificated(options).then((request) => request(axios, basePath));
        },
        /**
         * Ends the session of the authentication cookie that comes with the request. The token of that session stops  working, and the call clears the portal cookies. A token sent only in the `Authorization` header stays valid.  To end such a session, use `PUT api/2.0/security/activeconnections/logout/{loginEventId}`. Anyone can call it  without signing in. Without a session cookie, the call ends nothing. You can repeat it. Other sessions of the  user stay open. To end them, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`. For a user who  signed in through SSO, the call can return a single logout URL. It does so when SSO is on and has an SLO  address. Open this URL to end the session at the identity provider too. For other users, the result is empty.
         * @summary Log out
         * @param {*} [options] Override http request option.
         * REST API Reference for logout operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/logout/
         * @throws {RequiredError}
         */
        logout(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.logout(options).then((request) => request(axios, basePath));
        },
        /**
         * Saves the phone number of a user and sends an SMS code to it. Use it when `POST api/2.0/authentication`  returns `sms` with a phone activation link in `confirmUrl`. Sign the request with the confirmation token from  that link. An anonymous call or an invalid or expired link returns 401. An authentication token alone returns  403. The call changes data. It saves the number as not activated. The number becomes activated when  `POST api/2.0/authentication/{code}` accepts a code sent to it. If a code sent to this number is still valid,  the call sends no new SMS. You can repeat it to change a number that is not activated yet. The answer has no  token. To send another code, use `POST api/2.0/authentication/sendsms`. If the number of the account is already  activated, the call returns 409 and changes nothing. A number without digits returns 400. If SMS codes are on  for the user but the portal cannot send them, the call returns 405. It still saves the number but sends no  SMS.
         * @summary Set a mobile phone
         * @param {AuthenticationApiSaveMobilePhoneRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for saveMobilePhone operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/save-mobile-phone/
         * @throws {RequiredError}
         */
        saveMobilePhone(requestParameters: AuthenticationApiSaveMobilePhoneRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<AuthenticationTokenWrapper> {
            return localVarFp.saveMobilePhone(requestParameters.mobileRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends a new SMS code to the stored phone number of a user. Use it to resend the code after `POST  api/2.0/authentication` returns `sms`. The call checks the credentials in the body as `POST  api/2.0/authentication` does. Anyone can call it without signing in. Each call sends another SMS and counts  toward the SMS usage of the portal. Earlier codes stay valid until they expire, by default after 10 minutes. The  first accepted code cancels every code of the number. By default, a number gets at most 6 codes until its newest  code expires or a code is accepted. You can repeat the call up to this limit. After it, wait until the newest  code expires. The answer has no token. To finish the sign-in, send the code to `POST  api/2.0/authentication/{code}`. The call returns 401 for a wrong password or an unknown user. It returns 403 for  a disabled user or after too many failed attempts. A rejected key in `confirmData` returns 404. If the user has  no stored phone number, the call returns 400. If SMS codes are off on the portal or for the user, it returns  405.
         * @summary Send SMS code
         * @param {AuthenticationApiSendSmsCodeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for sendSmsCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-sms-code/
         * @throws {RequiredError}
         */
        sendSmsCode(requestParameters: AuthenticationApiSendSmsCodeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<AuthenticationTokenWrapper> {
            return localVarFp.sendSmsCode(requestParameters.authRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for authenticateMe operation in AuthenticationApi.
 * @export
 * @interface AuthenticationApiAuthenticateMeRequest
 */
export interface AuthenticationApiAuthenticateMeRequest {
    /**
     * 
     * @type {AuthRequestDto}
     * @memberof AuthenticationApiAuthenticateMe
     */
    readonly authRequestDto?: AuthRequestDto
}

/**
 * Request parameters for authenticateMeFromBodyWithCode operation in AuthenticationApi.
 * @export
 * @interface AuthenticationApiAuthenticateMeFromBodyWithCodeRequest
 */
export interface AuthenticationApiAuthenticateMeFromBodyWithCodeRequest {
    /**
     * The two-factor authentication code. Send the same value as the `code` of the request body, which is the one the handler reads.
     * @type {string}
     * @memberof AuthenticationApiAuthenticateMeFromBodyWithCode
     */
    readonly code: string

    /**
     * 
     * @type {AuthWithCodeRequestDto}
     * @memberof AuthenticationApiAuthenticateMeFromBodyWithCode
     */
    readonly authWithCodeRequestDto?: AuthWithCodeRequestDto
}

/**
 * Request parameters for checkConfirm operation in AuthenticationApi.
 * @export
 * @interface AuthenticationApiCheckConfirmRequest
 */
export interface AuthenticationApiCheckConfirmRequest {
    /**
     * 
     * @type {CheckConfirmRequestDto}
     * @memberof AuthenticationApiCheckConfirm
     */
    readonly checkConfirmRequestDto?: CheckConfirmRequestDto
}

/**
 * Request parameters for saveMobilePhone operation in AuthenticationApi.
 * @export
 * @interface AuthenticationApiSaveMobilePhoneRequest
 */
export interface AuthenticationApiSaveMobilePhoneRequest {
    /**
     * 
     * @type {MobileRequestDto}
     * @memberof AuthenticationApiSaveMobilePhone
     */
    readonly mobileRequestDto?: MobileRequestDto
}

/**
 * Request parameters for sendSmsCode operation in AuthenticationApi.
 * @export
 * @interface AuthenticationApiSendSmsCodeRequest
 */
export interface AuthenticationApiSendSmsCodeRequest {
    /**
     * 
     * @type {AuthRequestDto}
     * @memberof AuthenticationApiSendSmsCode
     */
    readonly authRequestDto?: AuthRequestDto
}

/**
 * AuthenticationApi - object-oriented interface
 * @export
 * @class AuthenticationApi
 * @extends {BaseAPI}
 */
export class AuthenticationApi extends BaseAPI {
    /**
     * Signs a user in to the current portal and returns an authentication token. If the user has a second factor, the  call returns what that factor needs instead. Send `userName` with `password` or `passwordHash`, a confirmation  link in `confirmData`, or a third-party account. Anyone can call it without signing in. The call changes data.  Each successful call opens a new session. You can repeat it with the same password or third-party account. After  a sign-in with a `confirmData` link, a repeated call with this link returns 404. A new `culture` also becomes  the user\'s language. With SMS codes on, the answer has `sms` and no `token`. Without an activated phone number,  `confirmUrl` holds a phone activation link for `POST api/2.0/authentication/setphone`. Otherwise the call sends  an SMS code. It sends none while an earlier code is still valid. After too many codes for the number, the call  returns 403. With an authenticator app on, the answer has  `tfa` and no `token`. Before the app is connected, the answer also has its setup key in `tfaKey`. To finish such  a sign-in, send the code to `POST api/2.0/authentication/{code}`. The call returns 401 for a wrong password, an  unknown user, or a rejected third-party account. It also returns 401 if the portal does not allow third-party  sign-in. A rejected `confirmData` key or its unknown user returns 404. The call returns 403 for a disabled user,  a wrong CAPTCHA, or too many failed attempts. Failed attempts count per user name and IP address. During a  block, a solved CAPTCHA in `recaptchaResponse` lets the call through. The portal\'s login settings set the  attempt limit and the block time. If `confirmData.email` is not an email address, the call returns 400.
     * @summary Authenticate a user
     * @param {AuthenticationApiAuthenticateMeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public authenticateMe(requestParameters: AuthenticationApiAuthenticateMeRequest = {}, options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).authenticateMe(requestParameters.authRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Finishes a two-factor sign-in with a one-time code and returns the authentication token. Call it after `POST  api/2.0/authentication` returns `sms` or `tfa`. Send the same credentials again, with the code in `code`. With  SMS codes on, the call checks an SMS code. Otherwise it checks an authenticator app code or a backup code.  Anyone can call it without signing in. The call changes data. An SMS code or a backup code works only once, so a  repeated call returns 401. An app code is accepted again for up to 5 minutes, and each call opens a new session.  An accepted SMS code cancels the other codes and activates the phone number. The first accepted app code  connects the app and creates backup codes. A new `culture` also becomes the user\'s language. The answer has  `token`, and `sms` or `tfa` shows the checked factor. To get a new SMS code, use `POST  api/2.0/authentication/sendsms`. The call returns 401 for a wrong, empty, or expired code. It also returns 401  if the user has no second factor. After too many wrong SMS codes, even a right one returns 401, by default for  up to 10 minutes. More app code attempts than the portal\'s login attempt limit return 401 until one minute  passes without attempts. A wrong password or an unknown user also returns 401. The call returns 403 for a  disabled user or too many failed password attempts. A rejected key in `confirmData` returns 404. If  `confirmData.email` is not an email address, the call returns 400.
     * @summary Authenticate a user by code
     * @param {AuthenticationApiAuthenticateMeFromBodyWithCodeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public authenticateMeFromBodyWithCode(requestParameters: AuthenticationApiAuthenticateMeFromBodyWithCodeRequest, options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).authenticateMeFromBodyWithCode(requestParameters.code, requestParameters.authWithCodeRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Checks the key of a confirmation link and returns whether the link can still be used. Links include  invitations, phone activation, password changes, and portal deletion. Take `key`, `type`, and the other values  from the query string of the link. If `key` is empty, the call uses the confirmation cookie of this `type`.  Anyone can call it without signing in, even on an unpaid, suspended, or blocked portal. For a signed-out  caller, the call is read-only. It does not accept an invitation or sign anyone in. A signed-in caller with a  room\'s shared invitation link joins that room with the link\'s role. The call also counts one use of that link.  A repeated call changes nothing. For a signed-in caller, a valid invitation link returns `UserExisted` instead  of `Ok`. Follow only an `Ok` result with the action of the link. For an invitation, use `POST api/2.0/people`  with `fromInviteLink`. For a sign-in link, use `POST api/2.0/authentication` with `confirmData`. If the  portal\'s IP restrictions block the caller, an invitation link returns 403. The call returns 400 if `email` is  not a valid email address.
     * @summary Check a confirmation link
     * @param {AuthenticationApiCheckConfirmRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public checkConfirm(requestParameters: AuthenticationApiCheckConfirmRequest = {}, options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).checkConfirm(requestParameters.checkConfirmRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the request carries a valid sign-in to the current portal. The call checks the authentication  cookie or the token in the `Authorization` header. Anyone can call it without signing in. It is read-only and  also works while the portal is unpaid. It returns `true` for a signed-in user and `false` in every other case.  A `false` result gives no reason. The token may be missing, malformed, expired, or revoked. To sign in again,  use `POST api/2.0/authentication`. To learn who the caller is, use `GET api/2.0/people/@self`.
     * @summary Check authentication
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public getIsAuthentificated(options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).getIsAuthentificated(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Ends the session of the authentication cookie that comes with the request. The token of that session stops  working, and the call clears the portal cookies. A token sent only in the `Authorization` header stays valid.  To end such a session, use `PUT api/2.0/security/activeconnections/logout/{loginEventId}`. Anyone can call it  without signing in. Without a session cookie, the call ends nothing. You can repeat it. Other sessions of the  user stay open. To end them, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`. For a user who  signed in through SSO, the call can return a single logout URL. It does so when SSO is on and has an SLO  address. Open this URL to end the session at the identity provider too. For other users, the result is empty.
     * @summary Log out
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public logout(options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).logout(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Saves the phone number of a user and sends an SMS code to it. Use it when `POST api/2.0/authentication`  returns `sms` with a phone activation link in `confirmUrl`. Sign the request with the confirmation token from  that link. An anonymous call or an invalid or expired link returns 401. An authentication token alone returns  403. The call changes data. It saves the number as not activated. The number becomes activated when  `POST api/2.0/authentication/{code}` accepts a code sent to it. If a code sent to this number is still valid,  the call sends no new SMS. You can repeat it to change a number that is not activated yet. The answer has no  token. To send another code, use `POST api/2.0/authentication/sendsms`. If the number of the account is already  activated, the call returns 409 and changes nothing. A number without digits returns 400. If SMS codes are on  for the user but the portal cannot send them, the call returns 405. It still saves the number but sends no  SMS.
     * @summary Set a mobile phone
     * @param {AuthenticationApiSaveMobilePhoneRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public saveMobilePhone(requestParameters: AuthenticationApiSaveMobilePhoneRequest = {}, options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).saveMobilePhone(requestParameters.mobileRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends a new SMS code to the stored phone number of a user. Use it to resend the code after `POST  api/2.0/authentication` returns `sms`. The call checks the credentials in the body as `POST  api/2.0/authentication` does. Anyone can call it without signing in. Each call sends another SMS and counts  toward the SMS usage of the portal. Earlier codes stay valid until they expire, by default after 10 minutes. The  first accepted code cancels every code of the number. By default, a number gets at most 6 codes until its newest  code expires or a code is accepted. You can repeat the call up to this limit. After it, wait until the newest  code expires. The answer has no token. To finish the sign-in, send the code to `POST  api/2.0/authentication/{code}`. The call returns 401 for a wrong password or an unknown user. It returns 403 for  a disabled user or after too many failed attempts. A rejected key in `confirmData` returns 404. If the user has  no stored phone number, the call returns 400. If SMS codes are off on the portal or for the user, it returns  405.
     * @summary Send SMS code
     * @param {AuthenticationApiSendSmsCodeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AuthenticationApi
     */
    public sendSmsCode(requestParameters: AuthenticationApiSendSmsCodeRequest = {}, options?: RawAxiosRequestConfig) {
        return AuthenticationApiFp(this.configuration).sendSmsCode(requestParameters.authRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

