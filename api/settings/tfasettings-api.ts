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
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { TfaAppCodeArrayWrapper } from '../../models';
// @ts-ignore
import type { TfaConfirmDataWrapper } from '../../models';
// @ts-ignore
import type { TfaRequestDto } from '../../models';
// @ts-ignore
import type { TfaSettingsArrayWrapper } from '../../models';
// @ts-ignore
import type { TfaSetupCodeWrapper } from '../../models';
// @ts-ignore
import type { TfaValidateRequestDto } from '../../models';
/**
 * TFASettingsApi - axios parameter creator
 * @export
 */
export const TFASettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the backup codes of the current user\'s authenticator app, including the spent ones. At sign-in, each  backup code can replace a code from the app once. Any signed-in user can call it, always for their own account.  There is no way to read the codes of another account. If the authenticator method is unavailable or off on the  portal, or no app is linked, the call returns 405. To link an app, use `GET api/2.0/settings/tfaapp/confirm` and  then `POST api/2.0/settings/tfaapp/validate`. The call is read-only. The portal generates the codes when the app  is first linked. To replace the whole set, use `PUT api/2.0/settings/tfaappnewcodes`. By default, there are five  codes of six characters. The installation can set another number and length.
         * @summary Get the TFA backup codes
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTfaAppCodes operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-app-codes/
         */
        getTfaAppCodes: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaappcodes`;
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
         * Returns the confirmation link that the current user follows to pass the portal two-factor step. Any signed-in  user can call it, always for their own account. If the portal policy does not require TFA from the caller, the  response body is empty. With the SMS method, the call is read-only and fills only `url`. The link activates a  phone while the account has no activated number. After that, it authorizes the phone. With the authenticator  method, the call changes data. It issues a new confirmation key and sets it as a cookie. Earlier keys stay valid  for one hour by default. The link activates an app while none is linked. Once one is linked, it verifies a code.  If the portal last turned TFA off and the app was linked over a day ago, the call unlinks it. To send the code  from that flow, use `POST api/2.0/settings/tfaapp/validate`. To read the portal policy, use  `GET api/2.0/settings/tfaapp`.
         * @summary Get TFA confirmation data
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTfaConfirmData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-confirm-data/
         */
        getTfaConfirmData: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaapp/confirm`;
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
         * Returns the two-factor authentication methods the portal offers, with the portal-wide state of each. The list  has at most two entries, `sms` and `app`. Each entry appears only if the installation offers its method. Its  `available` field says if the portal can turn it on. An empty list means the portal offers neither method. Any  signed-in user can call it. The call is read-only. It returns the portal policy, not the caller\'s own linked  app. To change the policy, use `PUT api/2.0/settings/tfaapp`. To read your own backup codes, use `GET  api/2.0/settings/tfaappcodes`.
         * @summary Get the TFA settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTfaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-settings/
         */
        getTfaSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaapp`;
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
         * Returns the secret that the current user enters in an authenticator app, as a QR code and a key. Sign the  request with the confirmation token of a `TfaActivation` link. With an ordinary sign-in token, the call returns  403. The sign-in flow or `GET api/2.0/settings/tfaapp/confirm` issues that link. The  authenticator method must be the current portal policy, and the account must have no app linked. Otherwise, the  call returns 405. To replace a linked app, first unlink it with `PUT api/2.0/settings/tfaappnewapp`. The first  call changes data and creates the secret. Later calls return the same secret until the app is unlinked. To  finish the setup, send a code from the app to `POST api/2.0/settings/tfaapp/validate`. The call works even when  the portal payment is overdue.
         * @summary Generate the TFA setup code
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for tfaAppGenerateSetupCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/tfa-app-generate-setup-code/
         */
        tfaAppGenerateSetupCode: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaapp/setup`;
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
         * Checks a two-factor code for the account of the confirmation link. Then it completes the pending TFA step. Sign  the request with the confirmation token of a `TfaActivation` or `TfaAuth` link. The sign-in flow or  `GET api/2.0/settings/tfaapp/confirm` issues that link. With an ordinary sign-in token, the call returns 403. It  accepts a code from the app or an unused backup code, which it spends. The call changes data and signs the  account in. It clears the confirmation cookie, but the key stays valid for one hour by default. A repeat with  that key accepts the same app code for 5 minutes. It signs in again and returns `false`. For a `TfaAuth` link,  send the repeat without the new session cookie. A repeat with a spent backup code returns 400. On the first  activation, it also generates the backup codes. It returns `true` for the first activation, and `false` if an  app was already linked. If the authenticator method is off on the portal, the call checks no code and returns  `false`. If the code is wrong, the call returns 400. If the account exceeds the portal login attempt limit  within a minute, the call returns 403. The call works even when the portal payment is overdue.
         * @summary Validate the TFA code
         * @param {TfaValidateRequestDto} [tfaValidateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for tfaValidateAuthCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/tfa-validate-auth-code/
         */
        tfaValidateAuthCode: async (tfaValidateRequestDto?: TfaValidateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaapp/validate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tfaValidateRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Unlinks the authenticator app from an account. While the portal requires TFA, the account must link a new app at  its next sign-in. To reset your own app, pass your own ID in `id`. Only the portal owner can reset the app of  another account. Other callers get 403, including DocSpace admins. The call also returns 403 for a missing or  unknown `id`, the empty GUID, or a terminated account. If the authenticator method is unavailable on the portal  or the account has no app linked, the call returns 405. The call changes data and cannot be undone. It deletes  the app and the backup codes of the account. It also signs out all sessions of the account. For your own  account, it then sets a new session cookie. A repeated call returns 405. For your own account, the call returns  the activation link to follow next and sets its confirmation cookie. For another account, the call returns an  empty string and emails its user about the reset. The portal policy does not change. The account links a new app  through `GET api/2.0/settings/tfaapp/confirm`. To turn TFA off for everyone, use `PUT api/2.0/settings/tfaapp`.  The call returns 400 if a body field is unreadable, such as an `id` that is not a GUID.
         * @summary Unlink the TFA application
         * @param {TfaRequestDto} [tfaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unlinkTfaApp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-tfa-app/
         */
        unlinkTfaApp: async (tfaRequestDto?: TfaRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaappnewapp`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tfaRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Replaces the current user\'s backup codes with a new set and returns it. Use it after the old codes are spent or  may have leaked. Any signed-in user can call it, always for their own account. If the authenticator method is  unavailable on the portal or no app is linked, the call returns 405. The call changes data, and the old codes  stop working immediately. Store the new codes before you leave the response. Do not repeat it. Each call creates  another set and discards the previous one, so a retry returns different codes. The new codes are unused. By  default, there are five codes of six characters. The installation can set another number and length. The secret  of the linked app does not change, so the app keeps working. To read the current set without a change, use  `GET api/2.0/settings/tfaappcodes`.
         * @summary Regenerate the TFA backup codes
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTfaAppCodes operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-app-codes/
         */
        updateTfaAppCodes: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaappnewcodes`;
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets the portal-wide two-factor authentication policy. With `type` `1`, it switches on the SMS method, and with  `2`, the authenticator app. With `0`, it turns TFA off. Switching one method on switches the  other off. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. The call changes data and replaces the trusted and mandatory lists. Switching a method on signs out  every session on the portal, including the caller\'s. With `type` `1` or `2`, a repeated call saves the same  policy and signs everyone out again. You can repeat a call that turns TFA off. It returns `true` if it switched  a method on. It returns `false` if it turned TFA off. To also get the caller\'s own confirmation link, use  `PUT api/2.0/settings/tfaappwithlink`. If the method is unavailable on the portal or SMS has no provider, the  call returns 405. The call returns 400 for a missing, unreadable or unknown `type`, or a malformed ID. It also  returns 400 if a `trustedIps` entry is not an address, range, or CIDR block. Then the policy stays as it was. It  works even when the portal payment is overdue.
         * @summary Update the TFA settings
         * @param {TfaRequestDto} [tfaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTfaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-settings/
         */
        updateTfaSettings: async (tfaRequestDto?: TfaRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaapp`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tfaRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets the portal-wide two-factor policy as `PUT api/2.0/settings/tfaapp` does. It also returns the caller\'s own  confirmation link. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. With `type` `0`, the call turns TFA off. The call changes data. Switching a method on signs  out every session on the portal. With `type` `1` or `2`, a repeated call signs everyone out again and returns a  new link. You can repeat a call that turns TFA off. The call returns an empty string if it turned TFA off or the  caller is exempt. Usually, the caller is exempt through their own address in `trustedIps`. For the authenticator  method, the call sets the link\'s cookie but does not return its value. To get the value, use  `GET api/2.0/settings/tfaapp/confirm`, which issues a new link. If the method is unavailable on the portal or  SMS has no provider, the call returns 405. A missing, unreadable or unknown `type` returns 400. A malformed  ID returns 400 too. A `trustedIps` entry that is not an address, range, or CIDR block returns 400 as well.
         * @summary Update TFA settings with a link
         * @param {TfaRequestDto} [tfaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTfaSettingsLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-settings-link/
         */
        updateTfaSettingsLink: async (tfaRequestDto?: TfaRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/tfaappwithlink`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tfaRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * TFASettingsApi - functional programming interface
 * @export
 */
export const TFASettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = TFASettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the backup codes of the current user\'s authenticator app, including the spent ones. At sign-in, each  backup code can replace a code from the app once. Any signed-in user can call it, always for their own account.  There is no way to read the codes of another account. If the authenticator method is unavailable or off on the  portal, or no app is linked, the call returns 405. To link an app, use `GET api/2.0/settings/tfaapp/confirm` and  then `POST api/2.0/settings/tfaapp/validate`. The call is read-only. The portal generates the codes when the app  is first linked. To replace the whole set, use `PUT api/2.0/settings/tfaappnewcodes`. By default, there are five  codes of six characters. The installation can set another number and length.
         * @summary Get the TFA backup codes
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTfaAppCodes operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-app-codes/
         */
        async getTfaAppCodes(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TfaAppCodeArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTfaAppCodes(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.getTfaAppCodes']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the confirmation link that the current user follows to pass the portal two-factor step. Any signed-in  user can call it, always for their own account. If the portal policy does not require TFA from the caller, the  response body is empty. With the SMS method, the call is read-only and fills only `url`. The link activates a  phone while the account has no activated number. After that, it authorizes the phone. With the authenticator  method, the call changes data. It issues a new confirmation key and sets it as a cookie. Earlier keys stay valid  for one hour by default. The link activates an app while none is linked. Once one is linked, it verifies a code.  If the portal last turned TFA off and the app was linked over a day ago, the call unlinks it. To send the code  from that flow, use `POST api/2.0/settings/tfaapp/validate`. To read the portal policy, use  `GET api/2.0/settings/tfaapp`.
         * @summary Get TFA confirmation data
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTfaConfirmData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-confirm-data/
         */
        async getTfaConfirmData(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TfaConfirmDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTfaConfirmData(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.getTfaConfirmData']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the two-factor authentication methods the portal offers, with the portal-wide state of each. The list  has at most two entries, `sms` and `app`. Each entry appears only if the installation offers its method. Its  `available` field says if the portal can turn it on. An empty list means the portal offers neither method. Any  signed-in user can call it. The call is read-only. It returns the portal policy, not the caller\'s own linked  app. To change the policy, use `PUT api/2.0/settings/tfaapp`. To read your own backup codes, use `GET  api/2.0/settings/tfaappcodes`.
         * @summary Get the TFA settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTfaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-settings/
         */
        async getTfaSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TfaSettingsArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTfaSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.getTfaSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the secret that the current user enters in an authenticator app, as a QR code and a key. Sign the  request with the confirmation token of a `TfaActivation` link. With an ordinary sign-in token, the call returns  403. The sign-in flow or `GET api/2.0/settings/tfaapp/confirm` issues that link. The  authenticator method must be the current portal policy, and the account must have no app linked. Otherwise, the  call returns 405. To replace a linked app, first unlink it with `PUT api/2.0/settings/tfaappnewapp`. The first  call changes data and creates the secret. Later calls return the same secret until the app is unlinked. To  finish the setup, send a code from the app to `POST api/2.0/settings/tfaapp/validate`. The call works even when  the portal payment is overdue.
         * @summary Generate the TFA setup code
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for tfaAppGenerateSetupCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/tfa-app-generate-setup-code/
         */
        async tfaAppGenerateSetupCode(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TfaSetupCodeWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.tfaAppGenerateSetupCode(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.tfaAppGenerateSetupCode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Checks a two-factor code for the account of the confirmation link. Then it completes the pending TFA step. Sign  the request with the confirmation token of a `TfaActivation` or `TfaAuth` link. The sign-in flow or  `GET api/2.0/settings/tfaapp/confirm` issues that link. With an ordinary sign-in token, the call returns 403. It  accepts a code from the app or an unused backup code, which it spends. The call changes data and signs the  account in. It clears the confirmation cookie, but the key stays valid for one hour by default. A repeat with  that key accepts the same app code for 5 minutes. It signs in again and returns `false`. For a `TfaAuth` link,  send the repeat without the new session cookie. A repeat with a spent backup code returns 400. On the first  activation, it also generates the backup codes. It returns `true` for the first activation, and `false` if an  app was already linked. If the authenticator method is off on the portal, the call checks no code and returns  `false`. If the code is wrong, the call returns 400. If the account exceeds the portal login attempt limit  within a minute, the call returns 403. The call works even when the portal payment is overdue.
         * @summary Validate the TFA code
         * @param {TfaValidateRequestDto} [tfaValidateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for tfaValidateAuthCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/tfa-validate-auth-code/
         */
        async tfaValidateAuthCode(tfaValidateRequestDto?: TfaValidateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.tfaValidateAuthCode(tfaValidateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.tfaValidateAuthCode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Unlinks the authenticator app from an account. While the portal requires TFA, the account must link a new app at  its next sign-in. To reset your own app, pass your own ID in `id`. Only the portal owner can reset the app of  another account. Other callers get 403, including DocSpace admins. The call also returns 403 for a missing or  unknown `id`, the empty GUID, or a terminated account. If the authenticator method is unavailable on the portal  or the account has no app linked, the call returns 405. The call changes data and cannot be undone. It deletes  the app and the backup codes of the account. It also signs out all sessions of the account. For your own  account, it then sets a new session cookie. A repeated call returns 405. For your own account, the call returns  the activation link to follow next and sets its confirmation cookie. For another account, the call returns an  empty string and emails its user about the reset. The portal policy does not change. The account links a new app  through `GET api/2.0/settings/tfaapp/confirm`. To turn TFA off for everyone, use `PUT api/2.0/settings/tfaapp`.  The call returns 400 if a body field is unreadable, such as an `id` that is not a GUID.
         * @summary Unlink the TFA application
         * @param {TfaRequestDto} [tfaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unlinkTfaApp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-tfa-app/
         */
        async unlinkTfaApp(tfaRequestDto?: TfaRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unlinkTfaApp(tfaRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.unlinkTfaApp']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the current user\'s backup codes with a new set and returns it. Use it after the old codes are spent or  may have leaked. Any signed-in user can call it, always for their own account. If the authenticator method is  unavailable on the portal or no app is linked, the call returns 405. The call changes data, and the old codes  stop working immediately. Store the new codes before you leave the response. Do not repeat it. Each call creates  another set and discards the previous one, so a retry returns different codes. The new codes are unused. By  default, there are five codes of six characters. The installation can set another number and length. The secret  of the linked app does not change, so the app keeps working. To read the current set without a change, use  `GET api/2.0/settings/tfaappcodes`.
         * @summary Regenerate the TFA backup codes
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTfaAppCodes operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-app-codes/
         */
        async updateTfaAppCodes(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TfaAppCodeArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateTfaAppCodes(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.updateTfaAppCodes']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the portal-wide two-factor authentication policy. With `type` `1`, it switches on the SMS method, and with  `2`, the authenticator app. With `0`, it turns TFA off. Switching one method on switches the  other off. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. The call changes data and replaces the trusted and mandatory lists. Switching a method on signs out  every session on the portal, including the caller\'s. With `type` `1` or `2`, a repeated call saves the same  policy and signs everyone out again. You can repeat a call that turns TFA off. It returns `true` if it switched  a method on. It returns `false` if it turned TFA off. To also get the caller\'s own confirmation link, use  `PUT api/2.0/settings/tfaappwithlink`. If the method is unavailable on the portal or SMS has no provider, the  call returns 405. The call returns 400 for a missing, unreadable or unknown `type`, or a malformed ID. It also  returns 400 if a `trustedIps` entry is not an address, range, or CIDR block. Then the policy stays as it was. It  works even when the portal payment is overdue.
         * @summary Update the TFA settings
         * @param {TfaRequestDto} [tfaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTfaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-settings/
         */
        async updateTfaSettings(tfaRequestDto?: TfaRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateTfaSettings(tfaRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.updateTfaSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the portal-wide two-factor policy as `PUT api/2.0/settings/tfaapp` does. It also returns the caller\'s own  confirmation link. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. With `type` `0`, the call turns TFA off. The call changes data. Switching a method on signs  out every session on the portal. With `type` `1` or `2`, a repeated call signs everyone out again and returns a  new link. You can repeat a call that turns TFA off. The call returns an empty string if it turned TFA off or the  caller is exempt. Usually, the caller is exempt through their own address in `trustedIps`. For the authenticator  method, the call sets the link\'s cookie but does not return its value. To get the value, use  `GET api/2.0/settings/tfaapp/confirm`, which issues a new link. If the method is unavailable on the portal or  SMS has no provider, the call returns 405. A missing, unreadable or unknown `type` returns 400. A malformed  ID returns 400 too. A `trustedIps` entry that is not an address, range, or CIDR block returns 400 as well.
         * @summary Update TFA settings with a link
         * @param {TfaRequestDto} [tfaRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTfaSettingsLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-settings-link/
         */
        async updateTfaSettingsLink(tfaRequestDto?: TfaRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateTfaSettingsLink(tfaRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['TFASettingsApi.updateTfaSettingsLink']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * TFASettingsApi - factory interface
 * @export
 */
export const TFASettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = TFASettingsApiFp(configuration)
    return {
        /**
         * Returns the backup codes of the current user\'s authenticator app, including the spent ones. At sign-in, each  backup code can replace a code from the app once. Any signed-in user can call it, always for their own account.  There is no way to read the codes of another account. If the authenticator method is unavailable or off on the  portal, or no app is linked, the call returns 405. To link an app, use `GET api/2.0/settings/tfaapp/confirm` and  then `POST api/2.0/settings/tfaapp/validate`. The call is read-only. The portal generates the codes when the app  is first linked. To replace the whole set, use `PUT api/2.0/settings/tfaappnewcodes`. By default, there are five  codes of six characters. The installation can set another number and length.
         * @summary Get the TFA backup codes
         * @param {*} [options] Override http request option.
         * REST API Reference for getTfaAppCodes operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-app-codes/
         * @throws {RequiredError}
         */
        getTfaAppCodes(options?: RawAxiosRequestConfig): AxiosPromise<TfaAppCodeArrayWrapper> {
            return localVarFp.getTfaAppCodes(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the confirmation link that the current user follows to pass the portal two-factor step. Any signed-in  user can call it, always for their own account. If the portal policy does not require TFA from the caller, the  response body is empty. With the SMS method, the call is read-only and fills only `url`. The link activates a  phone while the account has no activated number. After that, it authorizes the phone. With the authenticator  method, the call changes data. It issues a new confirmation key and sets it as a cookie. Earlier keys stay valid  for one hour by default. The link activates an app while none is linked. Once one is linked, it verifies a code.  If the portal last turned TFA off and the app was linked over a day ago, the call unlinks it. To send the code  from that flow, use `POST api/2.0/settings/tfaapp/validate`. To read the portal policy, use  `GET api/2.0/settings/tfaapp`.
         * @summary Get TFA confirmation data
         * @param {*} [options] Override http request option.
         * REST API Reference for getTfaConfirmData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-confirm-data/
         * @throws {RequiredError}
         */
        getTfaConfirmData(options?: RawAxiosRequestConfig): AxiosPromise<TfaConfirmDataWrapper> {
            return localVarFp.getTfaConfirmData(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the two-factor authentication methods the portal offers, with the portal-wide state of each. The list  has at most two entries, `sms` and `app`. Each entry appears only if the installation offers its method. Its  `available` field says if the portal can turn it on. An empty list means the portal offers neither method. Any  signed-in user can call it. The call is read-only. It returns the portal policy, not the caller\'s own linked  app. To change the policy, use `PUT api/2.0/settings/tfaapp`. To read your own backup codes, use `GET  api/2.0/settings/tfaappcodes`.
         * @summary Get the TFA settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getTfaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tfa-settings/
         * @throws {RequiredError}
         */
        getTfaSettings(options?: RawAxiosRequestConfig): AxiosPromise<TfaSettingsArrayWrapper> {
            return localVarFp.getTfaSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the secret that the current user enters in an authenticator app, as a QR code and a key. Sign the  request with the confirmation token of a `TfaActivation` link. With an ordinary sign-in token, the call returns  403. The sign-in flow or `GET api/2.0/settings/tfaapp/confirm` issues that link. The  authenticator method must be the current portal policy, and the account must have no app linked. Otherwise, the  call returns 405. To replace a linked app, first unlink it with `PUT api/2.0/settings/tfaappnewapp`. The first  call changes data and creates the secret. Later calls return the same secret until the app is unlinked. To  finish the setup, send a code from the app to `POST api/2.0/settings/tfaapp/validate`. The call works even when  the portal payment is overdue.
         * @summary Generate the TFA setup code
         * @param {*} [options] Override http request option.
         * REST API Reference for tfaAppGenerateSetupCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/tfa-app-generate-setup-code/
         * @throws {RequiredError}
         */
        tfaAppGenerateSetupCode(options?: RawAxiosRequestConfig): AxiosPromise<TfaSetupCodeWrapper> {
            return localVarFp.tfaAppGenerateSetupCode(options).then((request) => request(axios, basePath));
        },
        /**
         * Checks a two-factor code for the account of the confirmation link. Then it completes the pending TFA step. Sign  the request with the confirmation token of a `TfaActivation` or `TfaAuth` link. The sign-in flow or  `GET api/2.0/settings/tfaapp/confirm` issues that link. With an ordinary sign-in token, the call returns 403. It  accepts a code from the app or an unused backup code, which it spends. The call changes data and signs the  account in. It clears the confirmation cookie, but the key stays valid for one hour by default. A repeat with  that key accepts the same app code for 5 minutes. It signs in again and returns `false`. For a `TfaAuth` link,  send the repeat without the new session cookie. A repeat with a spent backup code returns 400. On the first  activation, it also generates the backup codes. It returns `true` for the first activation, and `false` if an  app was already linked. If the authenticator method is off on the portal, the call checks no code and returns  `false`. If the code is wrong, the call returns 400. If the account exceeds the portal login attempt limit  within a minute, the call returns 403. The call works even when the portal payment is overdue.
         * @summary Validate the TFA code
         * @param {TFASettingsApiTfaValidateAuthCodeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for tfaValidateAuthCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/tfa-validate-auth-code/
         * @throws {RequiredError}
         */
        tfaValidateAuthCode(requestParameters: TFASettingsApiTfaValidateAuthCodeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.tfaValidateAuthCode(requestParameters.tfaValidateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Unlinks the authenticator app from an account. While the portal requires TFA, the account must link a new app at  its next sign-in. To reset your own app, pass your own ID in `id`. Only the portal owner can reset the app of  another account. Other callers get 403, including DocSpace admins. The call also returns 403 for a missing or  unknown `id`, the empty GUID, or a terminated account. If the authenticator method is unavailable on the portal  or the account has no app linked, the call returns 405. The call changes data and cannot be undone. It deletes  the app and the backup codes of the account. It also signs out all sessions of the account. For your own  account, it then sets a new session cookie. A repeated call returns 405. For your own account, the call returns  the activation link to follow next and sets its confirmation cookie. For another account, the call returns an  empty string and emails its user about the reset. The portal policy does not change. The account links a new app  through `GET api/2.0/settings/tfaapp/confirm`. To turn TFA off for everyone, use `PUT api/2.0/settings/tfaapp`.  The call returns 400 if a body field is unreadable, such as an `id` that is not a GUID.
         * @summary Unlink the TFA application
         * @param {TFASettingsApiUnlinkTfaAppRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unlinkTfaApp operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-tfa-app/
         * @throws {RequiredError}
         */
        unlinkTfaApp(requestParameters: TFASettingsApiUnlinkTfaAppRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.unlinkTfaApp(requestParameters.tfaRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the current user\'s backup codes with a new set and returns it. Use it after the old codes are spent or  may have leaked. Any signed-in user can call it, always for their own account. If the authenticator method is  unavailable on the portal or no app is linked, the call returns 405. The call changes data, and the old codes  stop working immediately. Store the new codes before you leave the response. Do not repeat it. Each call creates  another set and discards the previous one, so a retry returns different codes. The new codes are unused. By  default, there are five codes of six characters. The installation can set another number and length. The secret  of the linked app does not change, so the app keeps working. To read the current set without a change, use  `GET api/2.0/settings/tfaappcodes`.
         * @summary Regenerate the TFA backup codes
         * @param {*} [options] Override http request option.
         * REST API Reference for updateTfaAppCodes operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-app-codes/
         * @throws {RequiredError}
         */
        updateTfaAppCodes(options?: RawAxiosRequestConfig): AxiosPromise<TfaAppCodeArrayWrapper> {
            return localVarFp.updateTfaAppCodes(options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the portal-wide two-factor authentication policy. With `type` `1`, it switches on the SMS method, and with  `2`, the authenticator app. With `0`, it turns TFA off. Switching one method on switches the  other off. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. The call changes data and replaces the trusted and mandatory lists. Switching a method on signs out  every session on the portal, including the caller\'s. With `type` `1` or `2`, a repeated call saves the same  policy and signs everyone out again. You can repeat a call that turns TFA off. It returns `true` if it switched  a method on. It returns `false` if it turned TFA off. To also get the caller\'s own confirmation link, use  `PUT api/2.0/settings/tfaappwithlink`. If the method is unavailable on the portal or SMS has no provider, the  call returns 405. The call returns 400 for a missing, unreadable or unknown `type`, or a malformed ID. It also  returns 400 if a `trustedIps` entry is not an address, range, or CIDR block. Then the policy stays as it was. It  works even when the portal payment is overdue.
         * @summary Update the TFA settings
         * @param {TFASettingsApiUpdateTfaSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateTfaSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-settings/
         * @throws {RequiredError}
         */
        updateTfaSettings(requestParameters: TFASettingsApiUpdateTfaSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.updateTfaSettings(requestParameters.tfaRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the portal-wide two-factor policy as `PUT api/2.0/settings/tfaapp` does. It also returns the caller\'s own  confirmation link. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. With `type` `0`, the call turns TFA off. The call changes data. Switching a method on signs  out every session on the portal. With `type` `1` or `2`, a repeated call signs everyone out again and returns a  new link. You can repeat a call that turns TFA off. The call returns an empty string if it turned TFA off or the  caller is exempt. Usually, the caller is exempt through their own address in `trustedIps`. For the authenticator  method, the call sets the link\'s cookie but does not return its value. To get the value, use  `GET api/2.0/settings/tfaapp/confirm`, which issues a new link. If the method is unavailable on the portal or  SMS has no provider, the call returns 405. A missing, unreadable or unknown `type` returns 400. A malformed  ID returns 400 too. A `trustedIps` entry that is not an address, range, or CIDR block returns 400 as well.
         * @summary Update TFA settings with a link
         * @param {TFASettingsApiUpdateTfaSettingsLinkRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateTfaSettingsLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tfa-settings-link/
         * @throws {RequiredError}
         */
        updateTfaSettingsLink(requestParameters: TFASettingsApiUpdateTfaSettingsLinkRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.updateTfaSettingsLink(requestParameters.tfaRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for tfaValidateAuthCode operation in TFASettingsApi.
 * @export
 * @interface TFASettingsApiTfaValidateAuthCodeRequest
 */
export interface TFASettingsApiTfaValidateAuthCodeRequest {
    /**
     * 
     * @type {TfaValidateRequestDto}
     * @memberof TFASettingsApiTfaValidateAuthCode
     */
    readonly tfaValidateRequestDto?: TfaValidateRequestDto
}

/**
 * Request parameters for unlinkTfaApp operation in TFASettingsApi.
 * @export
 * @interface TFASettingsApiUnlinkTfaAppRequest
 */
export interface TFASettingsApiUnlinkTfaAppRequest {
    /**
     * 
     * @type {TfaRequestDto}
     * @memberof TFASettingsApiUnlinkTfaApp
     */
    readonly tfaRequestDto?: TfaRequestDto
}

/**
 * Request parameters for updateTfaSettings operation in TFASettingsApi.
 * @export
 * @interface TFASettingsApiUpdateTfaSettingsRequest
 */
export interface TFASettingsApiUpdateTfaSettingsRequest {
    /**
     * 
     * @type {TfaRequestDto}
     * @memberof TFASettingsApiUpdateTfaSettings
     */
    readonly tfaRequestDto?: TfaRequestDto
}

/**
 * Request parameters for updateTfaSettingsLink operation in TFASettingsApi.
 * @export
 * @interface TFASettingsApiUpdateTfaSettingsLinkRequest
 */
export interface TFASettingsApiUpdateTfaSettingsLinkRequest {
    /**
     * 
     * @type {TfaRequestDto}
     * @memberof TFASettingsApiUpdateTfaSettingsLink
     */
    readonly tfaRequestDto?: TfaRequestDto
}

/**
 * TFASettingsApi - object-oriented interface
 * @export
 * @class TFASettingsApi
 * @extends {BaseAPI}
 */
export class TFASettingsApi extends BaseAPI {
    /**
     * Returns the backup codes of the current user\'s authenticator app, including the spent ones. At sign-in, each  backup code can replace a code from the app once. Any signed-in user can call it, always for their own account.  There is no way to read the codes of another account. If the authenticator method is unavailable or off on the  portal, or no app is linked, the call returns 405. To link an app, use `GET api/2.0/settings/tfaapp/confirm` and  then `POST api/2.0/settings/tfaapp/validate`. The call is read-only. The portal generates the codes when the app  is first linked. To replace the whole set, use `PUT api/2.0/settings/tfaappnewcodes`. By default, there are five  codes of six characters. The installation can set another number and length.
     * @summary Get the TFA backup codes
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public getTfaAppCodes(options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).getTfaAppCodes(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the confirmation link that the current user follows to pass the portal two-factor step. Any signed-in  user can call it, always for their own account. If the portal policy does not require TFA from the caller, the  response body is empty. With the SMS method, the call is read-only and fills only `url`. The link activates a  phone while the account has no activated number. After that, it authorizes the phone. With the authenticator  method, the call changes data. It issues a new confirmation key and sets it as a cookie. Earlier keys stay valid  for one hour by default. The link activates an app while none is linked. Once one is linked, it verifies a code.  If the portal last turned TFA off and the app was linked over a day ago, the call unlinks it. To send the code  from that flow, use `POST api/2.0/settings/tfaapp/validate`. To read the portal policy, use  `GET api/2.0/settings/tfaapp`.
     * @summary Get TFA confirmation data
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public getTfaConfirmData(options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).getTfaConfirmData(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the two-factor authentication methods the portal offers, with the portal-wide state of each. The list  has at most two entries, `sms` and `app`. Each entry appears only if the installation offers its method. Its  `available` field says if the portal can turn it on. An empty list means the portal offers neither method. Any  signed-in user can call it. The call is read-only. It returns the portal policy, not the caller\'s own linked  app. To change the policy, use `PUT api/2.0/settings/tfaapp`. To read your own backup codes, use `GET  api/2.0/settings/tfaappcodes`.
     * @summary Get the TFA settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public getTfaSettings(options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).getTfaSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the secret that the current user enters in an authenticator app, as a QR code and a key. Sign the  request with the confirmation token of a `TfaActivation` link. With an ordinary sign-in token, the call returns  403. The sign-in flow or `GET api/2.0/settings/tfaapp/confirm` issues that link. The  authenticator method must be the current portal policy, and the account must have no app linked. Otherwise, the  call returns 405. To replace a linked app, first unlink it with `PUT api/2.0/settings/tfaappnewapp`. The first  call changes data and creates the secret. Later calls return the same secret until the app is unlinked. To  finish the setup, send a code from the app to `POST api/2.0/settings/tfaapp/validate`. The call works even when  the portal payment is overdue.
     * @summary Generate the TFA setup code
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public tfaAppGenerateSetupCode(options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).tfaAppGenerateSetupCode(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Checks a two-factor code for the account of the confirmation link. Then it completes the pending TFA step. Sign  the request with the confirmation token of a `TfaActivation` or `TfaAuth` link. The sign-in flow or  `GET api/2.0/settings/tfaapp/confirm` issues that link. With an ordinary sign-in token, the call returns 403. It  accepts a code from the app or an unused backup code, which it spends. The call changes data and signs the  account in. It clears the confirmation cookie, but the key stays valid for one hour by default. A repeat with  that key accepts the same app code for 5 minutes. It signs in again and returns `false`. For a `TfaAuth` link,  send the repeat without the new session cookie. A repeat with a spent backup code returns 400. On the first  activation, it also generates the backup codes. It returns `true` for the first activation, and `false` if an  app was already linked. If the authenticator method is off on the portal, the call checks no code and returns  `false`. If the code is wrong, the call returns 400. If the account exceeds the portal login attempt limit  within a minute, the call returns 403. The call works even when the portal payment is overdue.
     * @summary Validate the TFA code
     * @param {SettingsTFASettingsApiTfaValidateAuthCodeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public tfaValidateAuthCode(requestParameters: TFASettingsApiTfaValidateAuthCodeRequest = {}, options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).tfaValidateAuthCode(requestParameters.tfaValidateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Unlinks the authenticator app from an account. While the portal requires TFA, the account must link a new app at  its next sign-in. To reset your own app, pass your own ID in `id`. Only the portal owner can reset the app of  another account. Other callers get 403, including DocSpace admins. The call also returns 403 for a missing or  unknown `id`, the empty GUID, or a terminated account. If the authenticator method is unavailable on the portal  or the account has no app linked, the call returns 405. The call changes data and cannot be undone. It deletes  the app and the backup codes of the account. It also signs out all sessions of the account. For your own  account, it then sets a new session cookie. A repeated call returns 405. For your own account, the call returns  the activation link to follow next and sets its confirmation cookie. For another account, the call returns an  empty string and emails its user about the reset. The portal policy does not change. The account links a new app  through `GET api/2.0/settings/tfaapp/confirm`. To turn TFA off for everyone, use `PUT api/2.0/settings/tfaapp`.  The call returns 400 if a body field is unreadable, such as an `id` that is not a GUID.
     * @summary Unlink the TFA application
     * @param {SettingsTFASettingsApiUnlinkTfaAppRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public unlinkTfaApp(requestParameters: TFASettingsApiUnlinkTfaAppRequest = {}, options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).unlinkTfaApp(requestParameters.tfaRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the current user\'s backup codes with a new set and returns it. Use it after the old codes are spent or  may have leaked. Any signed-in user can call it, always for their own account. If the authenticator method is  unavailable on the portal or no app is linked, the call returns 405. The call changes data, and the old codes  stop working immediately. Store the new codes before you leave the response. Do not repeat it. Each call creates  another set and discards the previous one, so a retry returns different codes. The new codes are unused. By  default, there are five codes of six characters. The installation can set another number and length. The secret  of the linked app does not change, so the app keeps working. To read the current set without a change, use  `GET api/2.0/settings/tfaappcodes`.
     * @summary Regenerate the TFA backup codes
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public updateTfaAppCodes(options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).updateTfaAppCodes(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the portal-wide two-factor authentication policy. With `type` `1`, it switches on the SMS method, and with  `2`, the authenticator app. With `0`, it turns TFA off. Switching one method on switches the  other off. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. The call changes data and replaces the trusted and mandatory lists. Switching a method on signs out  every session on the portal, including the caller\'s. With `type` `1` or `2`, a repeated call saves the same  policy and signs everyone out again. You can repeat a call that turns TFA off. It returns `true` if it switched  a method on. It returns `false` if it turned TFA off. To also get the caller\'s own confirmation link, use  `PUT api/2.0/settings/tfaappwithlink`. If the method is unavailable on the portal or SMS has no provider, the  call returns 405. The call returns 400 for a missing, unreadable or unknown `type`, or a malformed ID. It also  returns 400 if a `trustedIps` entry is not an address, range, or CIDR block. Then the policy stays as it was. It  works even when the portal payment is overdue.
     * @summary Update the TFA settings
     * @param {SettingsTFASettingsApiUpdateTfaSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public updateTfaSettings(requestParameters: TFASettingsApiUpdateTfaSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).updateTfaSettings(requestParameters.tfaRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the portal-wide two-factor policy as `PUT api/2.0/settings/tfaapp` does. It also returns the caller\'s own  confirmation link. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. If `id` or `mandatoryUsers` names the portal owner while `id` is not the caller, the call  returns 403. With `type` `0`, the call turns TFA off. The call changes data. Switching a method on signs  out every session on the portal. With `type` `1` or `2`, a repeated call signs everyone out again and returns a  new link. You can repeat a call that turns TFA off. The call returns an empty string if it turned TFA off or the  caller is exempt. Usually, the caller is exempt through their own address in `trustedIps`. For the authenticator  method, the call sets the link\'s cookie but does not return its value. To get the value, use  `GET api/2.0/settings/tfaapp/confirm`, which issues a new link. If the method is unavailable on the portal or  SMS has no provider, the call returns 405. A missing, unreadable or unknown `type` returns 400. A malformed  ID returns 400 too. A `trustedIps` entry that is not an address, range, or CIDR block returns 400 as well.
     * @summary Update TFA settings with a link
     * @param {SettingsTFASettingsApiUpdateTfaSettingsLinkRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof TFASettingsApi
     */
    public updateTfaSettingsLink(requestParameters: TFASettingsApiUpdateTfaSettingsLinkRequest = {}, options?: RawAxiosRequestConfig) {
        return TFASettingsApiFp(this.configuration).updateTfaSettingsLink(requestParameters.tfaRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

