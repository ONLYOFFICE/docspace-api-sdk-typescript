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
import type { AccountInfoArrayWrapper } from '../../models';
// @ts-ignore
import type { EmployeeWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { LinkAccountRequestDto } from '../../models';
// @ts-ignore
import type { SignupAccountRequestDto } from '../../models';
/**
 * ThirdPartyAccountsApi - axios parameter creator
 * @export
 */
export const ThirdPartyAccountsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the third-party identity providers that the portal has turned on. Each item has the URL that starts  sign-in with that provider. Anyone can call it without signing in. The call is read-only. An empty list means  that the portal has no provider turned on. The `linked` field shows if the provider is linked to the account  of the caller. For an anonymous caller, `linked` is always false. The portal sets the order, but a caller in  China gets `weixin` first. If `fromOnly` is set, the call keeps only that provider. The value `openid`  selects `google`. With `inviteView`, the call leaves out the providers that cannot accept an invitation. With  `settingsView` or `inviteView`, the URLs always open in a popup. Otherwise, a URL redirects only for a mobile  browser or the desktop app. To link a provider to your account, use  `PUT api/2.0/people/thirdparty/linkaccount`. To create an account through a provider, use  `POST api/2.0/people/thirdparty/signup`.
         * @summary Get third-party providers
         * @param {boolean} [inviteView] Set it to true when the list is rendered on an invitation page: the providers that cannot be used to accept an  invitation, `twitter` and `appleid`, are then left out. It defaults to false, which returns every enabled  provider.
         * @param {boolean} [settingsView] Set it to true when the list is rendered on a settings page, to get login URLs that open in a popup window.  With the default false the URL still opens in a popup for a desktop browser, and switches to a redirect only  for a mobile browser or for the DocSpace desktop application.
         * @param {string} [clientCallback] The name of the client-side function the popup calls back when the provider authorization finishes. It is  placed into the returned URLs as they are, and it is only used by the popup mode.
         * @param {string} [fromOnly] Keeps only the named provider, compared case-insensitively against the lowercase provider names such as  `google` or `microsoft`; the special value `openid` selects `google`. Omit it to get every enabled provider.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThirdPartyAuthProviders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-auth-providers/
         */
        getThirdPartyAuthProviders: async (inviteView?: boolean, settingsView?: boolean, clientCallback?: string, fromOnly?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/thirdparty/providers`;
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

            if (inviteView !== undefined) {
                localVarQueryParameter['inviteView'] = inviteView;
            }

            if (settingsView !== undefined) {
                localVarQueryParameter['settingsView'] = settingsView;
            }

            if (clientCallback !== undefined) {
                localVarQueryParameter['clientCallback'] = clientCallback;
            }

            if (fromOnly !== undefined) {
                localVarQueryParameter['fromOnly'] = fromOnly;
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
         * Links a third-party identity to the account of the caller. After this call, the account can sign in through  that provider. First, complete the sign-in that a URL of `GET api/2.0/people/thirdparty/providers` starts.  Then pass the `serializedProfile` that this sign-in returns. Any signed-in user can call it. If the portal  tariff does not include third-party sign-in, the call returns 403. A standalone installation always includes  it. The call changes data and returns no body. The call returns 400 if `serializedProfile` is empty, comes  from another portal, or is already linked to an account. It also returns 400 if the sign-in at the provider  ended with an error. So a repeated call returns 400. If the user  cancelled the sign-in at the provider, the call returns 200 and links nothing. To check the link, read  `linked` in `GET api/2.0/people/thirdparty/providers`. To delete a link, use  `DELETE api/2.0/people/thirdparty/unlinkaccount`.
         * @summary Link a third-party account
         * @param {LinkAccountRequestDto} [linkAccountRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for linkThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/link-third-party-account/
         */
        linkThirdPartyAccount: async (linkAccountRequestDto?: LinkAccountRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/thirdparty/linkaccount`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(linkAccountRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates an account from a third-party identity and accepts the invitation of `key`. So a person can join by  signing in with a provider instead of a password. Pass the `serializedProfile` that the provider sign-in  returns. Anyone can call it without signing in. Instead, the call needs the key of a valid invitation link. If  the link is invalid or expired, the call returns 403. The invitation link sets the user type of the new  account. The value of `employeeType` only selects the kind of link to check. The call changes data. If an  account already has this identity or its email, the call links the provider to that account. It then returns  that account. It creates no second one. So a repeated call with a valid key returns the same profile and sends no  emails. If that account is not activated yet, the call returns 403. For a room invitation link, the call also  adds the account to the room. A repeat gives the account the room role of the link again. Each call with a room  link counts as one use of the link. So after the last allowed use of the link, a repeat returns 403. The call  returns 200 with an empty body if the user cancelled the sign-in. The body is also empty if the portal fails to  create the account. So check the body, not only the status. A `weixin` or `nextcloud` identity has no email. For  it, the portal generates an email. The account then stays in the `AutoGenerated` activation state. The call  returns 400 if `key` or `serializedProfile` is missing. A `serializedProfile` from another portal also returns 400. It also  returns 400 if the sign-in at the provider ended with an error. An identity without an email the portal can use  also returns 400. If the room of the invitation link has as many members as the plan allows, the call returns 402.  Raises the `user.created` webhook only when the call creates a new account.
         * @summary Sign up with a provider
         * @param {SignupAccountRequestDto} [signupAccountRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for signupThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/signup-third-party-account/
         */
        signupThirdPartyAccount: async (signupAccountRequestDto?: SignupAccountRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/thirdparty/signup`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(signupAccountRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes the link between the account of the caller and a third-party provider. A later sign-in through that  provider links the account again if the provider returns its email. The account itself stays, with its password.  Any signed-in user can call it. The call changes data and returns no body. If the provider is not linked, the  call changes nothing and returns 200. So you can repeat it. To link the provider again, use `PUT  api/2.0/people/thirdparty/linkaccount`.
         * @summary Unlink a third-party account
         * @param {string} [provider] The name of the provider to unlink, in the lowercase form `GET api/2.0/people/thirdparty/providers` returns,  such as `google` or `microsoft`. A name that is not linked to the calling profile is accepted and changes  nothing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unlinkThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-third-party-account/
         */
        unlinkThirdPartyAccount: async (provider?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/thirdparty/unlinkaccount`;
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

            if (provider !== undefined) {
                localVarQueryParameter['provider'] = provider;
            }


    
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
 * ThirdPartyAccountsApi - functional programming interface
 * @export
 */
export const ThirdPartyAccountsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = ThirdPartyAccountsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the third-party identity providers that the portal has turned on. Each item has the URL that starts  sign-in with that provider. Anyone can call it without signing in. The call is read-only. An empty list means  that the portal has no provider turned on. The `linked` field shows if the provider is linked to the account  of the caller. For an anonymous caller, `linked` is always false. The portal sets the order, but a caller in  China gets `weixin` first. If `fromOnly` is set, the call keeps only that provider. The value `openid`  selects `google`. With `inviteView`, the call leaves out the providers that cannot accept an invitation. With  `settingsView` or `inviteView`, the URLs always open in a popup. Otherwise, a URL redirects only for a mobile  browser or the desktop app. To link a provider to your account, use  `PUT api/2.0/people/thirdparty/linkaccount`. To create an account through a provider, use  `POST api/2.0/people/thirdparty/signup`.
         * @summary Get third-party providers
         * @param {boolean} [inviteView] Set it to true when the list is rendered on an invitation page: the providers that cannot be used to accept an  invitation, `twitter` and `appleid`, are then left out. It defaults to false, which returns every enabled  provider.
         * @param {boolean} [settingsView] Set it to true when the list is rendered on a settings page, to get login URLs that open in a popup window.  With the default false the URL still opens in a popup for a desktop browser, and switches to a redirect only  for a mobile browser or for the DocSpace desktop application.
         * @param {string} [clientCallback] The name of the client-side function the popup calls back when the provider authorization finishes. It is  placed into the returned URLs as they are, and it is only used by the popup mode.
         * @param {string} [fromOnly] Keeps only the named provider, compared case-insensitively against the lowercase provider names such as  `google` or `microsoft`; the special value `openid` selects `google`. Omit it to get every enabled provider.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThirdPartyAuthProviders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-auth-providers/
         */
        async getThirdPartyAuthProviders(inviteView?: boolean, settingsView?: boolean, clientCallback?: string, fromOnly?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AccountInfoArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getThirdPartyAuthProviders(inviteView, settingsView, clientCallback, fromOnly, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyAccountsApi.getThirdPartyAuthProviders']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Links a third-party identity to the account of the caller. After this call, the account can sign in through  that provider. First, complete the sign-in that a URL of `GET api/2.0/people/thirdparty/providers` starts.  Then pass the `serializedProfile` that this sign-in returns. Any signed-in user can call it. If the portal  tariff does not include third-party sign-in, the call returns 403. A standalone installation always includes  it. The call changes data and returns no body. The call returns 400 if `serializedProfile` is empty, comes  from another portal, or is already linked to an account. It also returns 400 if the sign-in at the provider  ended with an error. So a repeated call returns 400. If the user  cancelled the sign-in at the provider, the call returns 200 and links nothing. To check the link, read  `linked` in `GET api/2.0/people/thirdparty/providers`. To delete a link, use  `DELETE api/2.0/people/thirdparty/unlinkaccount`.
         * @summary Link a third-party account
         * @param {LinkAccountRequestDto} [linkAccountRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for linkThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/link-third-party-account/
         */
        async linkThirdPartyAccount(linkAccountRequestDto?: LinkAccountRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.linkThirdPartyAccount(linkAccountRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyAccountsApi.linkThirdPartyAccount']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates an account from a third-party identity and accepts the invitation of `key`. So a person can join by  signing in with a provider instead of a password. Pass the `serializedProfile` that the provider sign-in  returns. Anyone can call it without signing in. Instead, the call needs the key of a valid invitation link. If  the link is invalid or expired, the call returns 403. The invitation link sets the user type of the new  account. The value of `employeeType` only selects the kind of link to check. The call changes data. If an  account already has this identity or its email, the call links the provider to that account. It then returns  that account. It creates no second one. So a repeated call with a valid key returns the same profile and sends no  emails. If that account is not activated yet, the call returns 403. For a room invitation link, the call also  adds the account to the room. A repeat gives the account the room role of the link again. Each call with a room  link counts as one use of the link. So after the last allowed use of the link, a repeat returns 403. The call  returns 200 with an empty body if the user cancelled the sign-in. The body is also empty if the portal fails to  create the account. So check the body, not only the status. A `weixin` or `nextcloud` identity has no email. For  it, the portal generates an email. The account then stays in the `AutoGenerated` activation state. The call  returns 400 if `key` or `serializedProfile` is missing. A `serializedProfile` from another portal also returns 400. It also  returns 400 if the sign-in at the provider ended with an error. An identity without an email the portal can use  also returns 400. If the room of the invitation link has as many members as the plan allows, the call returns 402.  Raises the `user.created` webhook only when the call creates a new account.
         * @summary Sign up with a provider
         * @param {SignupAccountRequestDto} [signupAccountRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for signupThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/signup-third-party-account/
         */
        async signupThirdPartyAccount(signupAccountRequestDto?: SignupAccountRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.signupThirdPartyAccount(signupAccountRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyAccountsApi.signupThirdPartyAccount']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the link between the account of the caller and a third-party provider. A later sign-in through that  provider links the account again if the provider returns its email. The account itself stays, with its password.  Any signed-in user can call it. The call changes data and returns no body. If the provider is not linked, the  call changes nothing and returns 200. So you can repeat it. To link the provider again, use `PUT  api/2.0/people/thirdparty/linkaccount`.
         * @summary Unlink a third-party account
         * @param {string} [provider] The name of the provider to unlink, in the lowercase form `GET api/2.0/people/thirdparty/providers` returns,  such as `google` or `microsoft`. A name that is not linked to the calling profile is accepted and changes  nothing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unlinkThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-third-party-account/
         */
        async unlinkThirdPartyAccount(provider?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unlinkThirdPartyAccount(provider, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ThirdPartyAccountsApi.unlinkThirdPartyAccount']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * ThirdPartyAccountsApi - factory interface
 * @export
 */
export const ThirdPartyAccountsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = ThirdPartyAccountsApiFp(configuration)
    return {
        /**
         * Returns the third-party identity providers that the portal has turned on. Each item has the URL that starts  sign-in with that provider. Anyone can call it without signing in. The call is read-only. An empty list means  that the portal has no provider turned on. The `linked` field shows if the provider is linked to the account  of the caller. For an anonymous caller, `linked` is always false. The portal sets the order, but a caller in  China gets `weixin` first. If `fromOnly` is set, the call keeps only that provider. The value `openid`  selects `google`. With `inviteView`, the call leaves out the providers that cannot accept an invitation. With  `settingsView` or `inviteView`, the URLs always open in a popup. Otherwise, a URL redirects only for a mobile  browser or the desktop app. To link a provider to your account, use  `PUT api/2.0/people/thirdparty/linkaccount`. To create an account through a provider, use  `POST api/2.0/people/thirdparty/signup`.
         * @summary Get third-party providers
         * @param {ThirdPartyAccountsApiGetThirdPartyAuthProvidersRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getThirdPartyAuthProviders operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-third-party-auth-providers/
         * @throws {RequiredError}
         */
        getThirdPartyAuthProviders(requestParameters: ThirdPartyAccountsApiGetThirdPartyAuthProvidersRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<AccountInfoArrayWrapper> {
            return localVarFp.getThirdPartyAuthProviders(requestParameters.inviteView, requestParameters.settingsView, requestParameters.clientCallback, requestParameters.fromOnly, options).then((request) => request(axios, basePath));
        },
        /**
         * Links a third-party identity to the account of the caller. After this call, the account can sign in through  that provider. First, complete the sign-in that a URL of `GET api/2.0/people/thirdparty/providers` starts.  Then pass the `serializedProfile` that this sign-in returns. Any signed-in user can call it. If the portal  tariff does not include third-party sign-in, the call returns 403. A standalone installation always includes  it. The call changes data and returns no body. The call returns 400 if `serializedProfile` is empty, comes  from another portal, or is already linked to an account. It also returns 400 if the sign-in at the provider  ended with an error. So a repeated call returns 400. If the user  cancelled the sign-in at the provider, the call returns 200 and links nothing. To check the link, read  `linked` in `GET api/2.0/people/thirdparty/providers`. To delete a link, use  `DELETE api/2.0/people/thirdparty/unlinkaccount`.
         * @summary Link a third-party account
         * @param {ThirdPartyAccountsApiLinkThirdPartyAccountRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for linkThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/link-third-party-account/
         * @throws {RequiredError}
         */
        linkThirdPartyAccount(requestParameters: ThirdPartyAccountsApiLinkThirdPartyAccountRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.linkThirdPartyAccount(requestParameters.linkAccountRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates an account from a third-party identity and accepts the invitation of `key`. So a person can join by  signing in with a provider instead of a password. Pass the `serializedProfile` that the provider sign-in  returns. Anyone can call it without signing in. Instead, the call needs the key of a valid invitation link. If  the link is invalid or expired, the call returns 403. The invitation link sets the user type of the new  account. The value of `employeeType` only selects the kind of link to check. The call changes data. If an  account already has this identity or its email, the call links the provider to that account. It then returns  that account. It creates no second one. So a repeated call with a valid key returns the same profile and sends no  emails. If that account is not activated yet, the call returns 403. For a room invitation link, the call also  adds the account to the room. A repeat gives the account the room role of the link again. Each call with a room  link counts as one use of the link. So after the last allowed use of the link, a repeat returns 403. The call  returns 200 with an empty body if the user cancelled the sign-in. The body is also empty if the portal fails to  create the account. So check the body, not only the status. A `weixin` or `nextcloud` identity has no email. For  it, the portal generates an email. The account then stays in the `AutoGenerated` activation state. The call  returns 400 if `key` or `serializedProfile` is missing. A `serializedProfile` from another portal also returns 400. It also  returns 400 if the sign-in at the provider ended with an error. An identity without an email the portal can use  also returns 400. If the room of the invitation link has as many members as the plan allows, the call returns 402.  Raises the `user.created` webhook only when the call creates a new account.
         * @summary Sign up with a provider
         * @param {ThirdPartyAccountsApiSignupThirdPartyAccountRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for signupThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/signup-third-party-account/
         * @throws {RequiredError}
         */
        signupThirdPartyAccount(requestParameters: ThirdPartyAccountsApiSignupThirdPartyAccountRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeWrapper> {
            return localVarFp.signupThirdPartyAccount(requestParameters.signupAccountRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the link between the account of the caller and a third-party provider. A later sign-in through that  provider links the account again if the provider returns its email. The account itself stays, with its password.  Any signed-in user can call it. The call changes data and returns no body. If the provider is not linked, the  call changes nothing and returns 200. So you can repeat it. To link the provider again, use `PUT  api/2.0/people/thirdparty/linkaccount`.
         * @summary Unlink a third-party account
         * @param {ThirdPartyAccountsApiUnlinkThirdPartyAccountRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unlinkThirdPartyAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-third-party-account/
         * @throws {RequiredError}
         */
        unlinkThirdPartyAccount(requestParameters: ThirdPartyAccountsApiUnlinkThirdPartyAccountRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.unlinkThirdPartyAccount(requestParameters.provider, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getThirdPartyAuthProviders operation in ThirdPartyAccountsApi.
 * @export
 * @interface ThirdPartyAccountsApiGetThirdPartyAuthProvidersRequest
 */
export interface ThirdPartyAccountsApiGetThirdPartyAuthProvidersRequest {
    /**
     * Set it to true when the list is rendered on an invitation page: the providers that cannot be used to accept an  invitation, `twitter` and `appleid`, are then left out. It defaults to false, which returns every enabled  provider.
     * @type {boolean}
     * @memberof ThirdPartyAccountsApiGetThirdPartyAuthProviders
     */
    readonly inviteView?: boolean

    /**
     * Set it to true when the list is rendered on a settings page, to get login URLs that open in a popup window.  With the default false the URL still opens in a popup for a desktop browser, and switches to a redirect only  for a mobile browser or for the DocSpace desktop application.
     * @type {boolean}
     * @memberof ThirdPartyAccountsApiGetThirdPartyAuthProviders
     */
    readonly settingsView?: boolean

    /**
     * The name of the client-side function the popup calls back when the provider authorization finishes. It is  placed into the returned URLs as they are, and it is only used by the popup mode.
     * @type {string}
     * @memberof ThirdPartyAccountsApiGetThirdPartyAuthProviders
     */
    readonly clientCallback?: string

    /**
     * Keeps only the named provider, compared case-insensitively against the lowercase provider names such as  `google` or `microsoft`; the special value `openid` selects `google`. Omit it to get every enabled provider.
     * @type {string}
     * @memberof ThirdPartyAccountsApiGetThirdPartyAuthProviders
     */
    readonly fromOnly?: string
}

/**
 * Request parameters for linkThirdPartyAccount operation in ThirdPartyAccountsApi.
 * @export
 * @interface ThirdPartyAccountsApiLinkThirdPartyAccountRequest
 */
export interface ThirdPartyAccountsApiLinkThirdPartyAccountRequest {
    /**
     * 
     * @type {LinkAccountRequestDto}
     * @memberof ThirdPartyAccountsApiLinkThirdPartyAccount
     */
    readonly linkAccountRequestDto?: LinkAccountRequestDto
}

/**
 * Request parameters for signupThirdPartyAccount operation in ThirdPartyAccountsApi.
 * @export
 * @interface ThirdPartyAccountsApiSignupThirdPartyAccountRequest
 */
export interface ThirdPartyAccountsApiSignupThirdPartyAccountRequest {
    /**
     * 
     * @type {SignupAccountRequestDto}
     * @memberof ThirdPartyAccountsApiSignupThirdPartyAccount
     */
    readonly signupAccountRequestDto?: SignupAccountRequestDto
}

/**
 * Request parameters for unlinkThirdPartyAccount operation in ThirdPartyAccountsApi.
 * @export
 * @interface ThirdPartyAccountsApiUnlinkThirdPartyAccountRequest
 */
export interface ThirdPartyAccountsApiUnlinkThirdPartyAccountRequest {
    /**
     * The name of the provider to unlink, in the lowercase form `GET api/2.0/people/thirdparty/providers` returns,  such as `google` or `microsoft`. A name that is not linked to the calling profile is accepted and changes  nothing.
     * @type {string}
     * @memberof ThirdPartyAccountsApiUnlinkThirdPartyAccount
     */
    readonly provider?: string
}

/**
 * ThirdPartyAccountsApi - object-oriented interface
 * @export
 * @class ThirdPartyAccountsApi
 * @extends {BaseAPI}
 */
export class ThirdPartyAccountsApi extends BaseAPI {
    /**
     * Returns the third-party identity providers that the portal has turned on. Each item has the URL that starts  sign-in with that provider. Anyone can call it without signing in. The call is read-only. An empty list means  that the portal has no provider turned on. The `linked` field shows if the provider is linked to the account  of the caller. For an anonymous caller, `linked` is always false. The portal sets the order, but a caller in  China gets `weixin` first. If `fromOnly` is set, the call keeps only that provider. The value `openid`  selects `google`. With `inviteView`, the call leaves out the providers that cannot accept an invitation. With  `settingsView` or `inviteView`, the URLs always open in a popup. Otherwise, a URL redirects only for a mobile  browser or the desktop app. To link a provider to your account, use  `PUT api/2.0/people/thirdparty/linkaccount`. To create an account through a provider, use  `POST api/2.0/people/thirdparty/signup`.
     * @summary Get third-party providers
     * @param {PeopleThirdPartyAccountsApiGetThirdPartyAuthProvidersRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyAccountsApi
     */
    public getThirdPartyAuthProviders(requestParameters: ThirdPartyAccountsApiGetThirdPartyAuthProvidersRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyAccountsApiFp(this.configuration).getThirdPartyAuthProviders(requestParameters.inviteView, requestParameters.settingsView, requestParameters.clientCallback, requestParameters.fromOnly, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Links a third-party identity to the account of the caller. After this call, the account can sign in through  that provider. First, complete the sign-in that a URL of `GET api/2.0/people/thirdparty/providers` starts.  Then pass the `serializedProfile` that this sign-in returns. Any signed-in user can call it. If the portal  tariff does not include third-party sign-in, the call returns 403. A standalone installation always includes  it. The call changes data and returns no body. The call returns 400 if `serializedProfile` is empty, comes  from another portal, or is already linked to an account. It also returns 400 if the sign-in at the provider  ended with an error. So a repeated call returns 400. If the user  cancelled the sign-in at the provider, the call returns 200 and links nothing. To check the link, read  `linked` in `GET api/2.0/people/thirdparty/providers`. To delete a link, use  `DELETE api/2.0/people/thirdparty/unlinkaccount`.
     * @summary Link a third-party account
     * @param {PeopleThirdPartyAccountsApiLinkThirdPartyAccountRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyAccountsApi
     */
    public linkThirdPartyAccount(requestParameters: ThirdPartyAccountsApiLinkThirdPartyAccountRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyAccountsApiFp(this.configuration).linkThirdPartyAccount(requestParameters.linkAccountRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates an account from a third-party identity and accepts the invitation of `key`. So a person can join by  signing in with a provider instead of a password. Pass the `serializedProfile` that the provider sign-in  returns. Anyone can call it without signing in. Instead, the call needs the key of a valid invitation link. If  the link is invalid or expired, the call returns 403. The invitation link sets the user type of the new  account. The value of `employeeType` only selects the kind of link to check. The call changes data. If an  account already has this identity or its email, the call links the provider to that account. It then returns  that account. It creates no second one. So a repeated call with a valid key returns the same profile and sends no  emails. If that account is not activated yet, the call returns 403. For a room invitation link, the call also  adds the account to the room. A repeat gives the account the room role of the link again. Each call with a room  link counts as one use of the link. So after the last allowed use of the link, a repeat returns 403. The call  returns 200 with an empty body if the user cancelled the sign-in. The body is also empty if the portal fails to  create the account. So check the body, not only the status. A `weixin` or `nextcloud` identity has no email. For  it, the portal generates an email. The account then stays in the `AutoGenerated` activation state. The call  returns 400 if `key` or `serializedProfile` is missing. A `serializedProfile` from another portal also returns 400. It also  returns 400 if the sign-in at the provider ended with an error. An identity without an email the portal can use  also returns 400. If the room of the invitation link has as many members as the plan allows, the call returns 402.  Raises the `user.created` webhook only when the call creates a new account.
     * @summary Sign up with a provider
     * @param {PeopleThirdPartyAccountsApiSignupThirdPartyAccountRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyAccountsApi
     */
    public signupThirdPartyAccount(requestParameters: ThirdPartyAccountsApiSignupThirdPartyAccountRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyAccountsApiFp(this.configuration).signupThirdPartyAccount(requestParameters.signupAccountRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the link between the account of the caller and a third-party provider. A later sign-in through that  provider links the account again if the provider returns its email. The account itself stays, with its password.  Any signed-in user can call it. The call changes data and returns no body. If the provider is not linked, the  call changes nothing and returns 200. So you can repeat it. To link the provider again, use `PUT  api/2.0/people/thirdparty/linkaccount`.
     * @summary Unlink a third-party account
     * @param {PeopleThirdPartyAccountsApiUnlinkThirdPartyAccountRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof ThirdPartyAccountsApi
     */
    public unlinkThirdPartyAccount(requestParameters: ThirdPartyAccountsApiUnlinkThirdPartyAccountRequest = {}, options?: RawAxiosRequestConfig) {
        return ThirdPartyAccountsApiFp(this.configuration).unlinkThirdPartyAccount(requestParameters.provider, options).then((request) => request(this.axios, this.basePath));
    }
}

