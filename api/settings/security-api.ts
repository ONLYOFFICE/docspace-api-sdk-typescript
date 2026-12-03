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
import type { EmployeeArrayWrapper } from '../../models';
// @ts-ignore
import type { EnabledModuleArrayWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { PasswordSettingsRequestDto } from '../../models';
// @ts-ignore
import type { PasswordSettingsWrapper } from '../../models';
// @ts-ignore
import type { ProductAdministratorWrapper } from '../../models';
// @ts-ignore
import type { SecurityArrayWrapper } from '../../models';
// @ts-ignore
import type { SecurityRequestDto } from '../../models';
// @ts-ignore
import type { WebItemSecurityRequestDto } from '../../models';
// @ts-ignore
import type { WebItemsSecurityRequestDto } from '../../models';
/**
 * SecurityApi - axios parameter creator
 * @export
 */
export const SecurityApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the portal modules that the calling user can open now. Each entry has the product class name in `id` and  the display name in `title`. Both values are HTML-encoded. Any signed-in user can call it. The call is read-only  and takes no parameters. The list depends on the caller. It leaves out hidden modules, modules whose access rules  exclude the caller, and nested sub-modules. Entries follow the portal\'s own module order, not the alphabet. An  empty list means the installation registers no such modules. This is the normal case on DocSpace, not an error.  The `id` values are class names, not module GUIDs. Do not pass them to `GET api/2.0/settings/security/{id}`.
         * @summary Get enabled modules
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEnabledModules operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-enabled-modules/
         */
        getEnabledModules: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/modules`;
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
         * Returns whether one user administers one portal module. The answer repeats `productId` and `userId` and adds the  `administrator` flag. The all-zero `productId` asks about the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  flag is `true` if the user is in the DocSpace admin group or in the module group. So a DocSpace admin is an  administrator of every module. Unknown user or module IDs give `false`, not an error. So `false` does not prove  that the user exists. The flag comes only from group membership and does not show whether the module is available.  To check that, use `GET api/2.0/settings/security/{id}`. To list all administrators of a module, use  `GET api/2.0/settings/security/administrator/{productId}`. To change the role, use  `PUT api/2.0/settings/security/administrator`.
         * @summary Check product administrator
         * @param {string} productId The module being asked about, by module GUID. The all-zero GUID asks about the portal itself rather than a  single module.
         * @param {string} userId The account being asked about, by portal user ID. An ID that names no account is answered as a plain negative  rather than a failure, so a negative answer does not prove the account exists.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIsProductAdministrator operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-product-administrator/
         */
        getIsProductAdministrator: async (productId: string, userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'productId' is not null or undefined
            assertParamExists('getIsProductAdministrator', 'productId', productId)
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('getIsProductAdministrator', 'userId', userId)

            const localVarPath = `/api/2.0/settings/security/administrator`;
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

            if (productId !== undefined) {
                localVarQueryParameter['productId'] = productId;
            }

            if (userId !== undefined) {
                localVarQueryParameter['userId'] = userId;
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
         * Returns the password policy of the portal. It has the minimum length and the flags that require an uppercase  letter, a digit, and a special symbol. It also has regular expressions to check a password before sending it. Any  signed-in user can call it. A request signed with the confirmation token from an emailed link also works. So an  invited user or a user who resets a password can check the new password. The call works even if the portal payment  is overdue. The call is read-only. It supports `If-Modified-Since` with the `Last-Modified` value of an earlier  answer. If the policy has not changed since then, the call returns 304 with an empty body. A portal that nobody  configured requires 8 characters with all three flags off. The portal also refuses passwords over 30 characters,  and the answer does not show this limit. To change the policy, use `PUT api/2.0/settings/security/password`.
         * @summary Get password settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPasswordSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-password-settings/
         */
        getPasswordSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/password`;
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
         * Returns the users who administer the portal module with the GUID `productId`. The all-zero GUID means the whole  portal. Then the list covers the DocSpace admin group and every product group, and it includes the portal owner.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `productId` names no group, the call returns an empty list. Entries come in  group order, with the DocSpace admin group first. A user who is in several of these groups appears once per group.  The list has no paging and no filter. To check one user against one module, use  `GET api/2.0/settings/security/administrator`. To add or remove an administrator, use  `PUT api/2.0/settings/security/administrator`.
         * @summary Get product administrators
         * @param {string} productId The module the operation acts on, by module GUID. The all-zero GUID stands for the portal itself rather than  for a single module, and a GUID that names no module group is answered with an empty result instead of a  failure.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProductAdministrators operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-product-administrators/
         */
        getProductAdministrators: async (productId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'productId' is not null or undefined
            assertParamExists('getProductAdministrators', 'productId', productId)

            const localVarPath = `/api/2.0/settings/security/administrator/{productId}`
                .replace(`{${"productId"}}`, encodeURIComponent(String(productId)));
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
         * Returns whether the calling user can open the portal module with the GUID `id`. The answer is a single boolean.  Any signed-in user can call it. The call is read-only, and the answer depends on the caller. The value `true`  means the module is registered and visible, and the caller may read it. The value `false` covers all other cases:  an unknown module, a hidden module, or a caller outside the allow-list. So `false` does not tell these cases  apart, and an unknown `id` is not an error. A value that is not a GUID does not match the route. To read the  allow-list, use `GET api/2.0/settings/security`. To list the modules the caller can open, use  `GET api/2.0/settings/security/modules`. To change access, use `PUT api/2.0/settings/security`.
         * @summary Check module availability
         * @param {string} id The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebItemSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-item-security-info/
         */
        getWebItemSecurityInfo: async (id: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getWebItemSecurityInfo', 'id', id)

            const localVarPath = `/api/2.0/settings/security/{id}`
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
         * Returns the access rules of portal modules, one entry per GUID in `ids`. Entries follow the order of `ids`. Each  entry says whether the module is enabled and which groups and users may open it. Without `ids`, the call reports  every module the portal registers. DocSpace registers none, so the list is then empty. Any signed-in user can call  it. The call is read-only. If an `ids` value is not a GUID, the call returns 400. A module that nobody configured  has `enabled` set to `false`. The `users` list leaves out users the caller cannot see. So two callers can get  different lists for one module. The `isSubItem` flag is `true` for a module nested under another module. To change  the rules, use `PUT api/2.0/settings/security`.
         * @summary Get module access settings
         * @param {Array<string>} [ids] The modules to report on, each given as a GUID and sent as a repeated query value. An entry that is not a  GUID fails the whole request as invalid. Leaving the list out asks about every module registered in the  portal, which on a DocSpace installation is none, so the answer is then empty rather than complete.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebItemSettingsSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-item-settings-security-info/
         */
        getWebItemSettingsSecurityInfo: async (ids?: Array<string>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security`;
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

            if (ids) {
                localVarQueryParameter['ids'] = ids;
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
         * Turns several portal modules on or off in one call. Each `items` entry has a module GUID in `key` and the enabled  flag in `value`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes  data, and you can repeat it with the same body. If a module is listed twice, the call applies only its first  entry. The body has no list of users and groups. Turning a product module on restores its last list of users and  groups. In all other cases, the call allows or denies the module for everyone. To change that list, use  `PUT api/2.0/settings/security`. If the body cannot be read or a `key` is not a GUID, the call returns 400. It  returns the resulting rules of the listed modules in the shape of `GET api/2.0/settings/security`.
         * @summary Set access to modules in bulk
         * @param {WebItemsSecurityRequestDto} [webItemsSecurityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setAccessToWebItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-access-to-web-items/
         */
        setAccessToWebItems: async (webItemsSecurityRequestDto?: WebItemsSecurityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/access`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(webItemsSecurityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Adds a portal member to the administrators of one module, or removes the member, by the `administrator` flag.  The all-zero `productId` means the DocSpace admin role for the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. Only the portal owner can  grant the DocSpace admin role or take any role away from a DocSpace admin. Other callers get 403 for these  changes. On a free cloud plan, the call returns 402. Promoting a guest or a user takes a paid seat. If no paid  seat is left, the call returns 402. It also returns 402 for a promotion that takes a paid seat if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Removing the DocSpace admin role also removes  the member from every product group. The call changes data immediately, and you can repeat it with the same  body. It never creates a user, so invite the member first. If the body cannot be read or has no `productId` or  `userId`, the call returns 400. The call returns the identifiers and the flag as sent. To check membership, use  `GET api/2.0/settings/security/administrator`.
         * @summary Set product administrator
         * @param {SecurityRequestDto} [securityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setProductAdministrator operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-product-administrator/
         */
        setProductAdministrator: async (securityRequestDto?: SecurityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/administrator`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(securityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Replaces the access rule of one portal module. The rule says whether the module may be opened, and for which users  and groups. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes data,  and you can repeat it with the same body. It deletes the stored subjects instead of adding to them. So send the  full list of subjects every time. If `subjects` is left out, `enabled` applies to everyone. An empty `subjects`  array gives access to everyone, whatever `enabled` says. The call returns 400 if the body cannot be read, has no  `id`, or `id` is not a GUID. It returns the resulting rule as a list with one entry, in the shape of  `GET api/2.0/settings/security`. To switch several modules in one call, use  `PUT api/2.0/settings/security/access`.
         * @summary Set module access
         * @param {WebItemSecurityRequestDto} [webItemSecurityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setWebItemSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-web-item-security/
         */
        setWebItemSecurity: async (webItemSecurityRequestDto?: WebItemSecurityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(webItemSecurityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Updates the password policy of the portal with `minLength`, `upperCase`, `digits`, and `specSymbols`. The call  replaces all four values, and a flag left out of the body is stored as `false`. So first read the policy with  `GET api/2.0/settings/security/password`. Then send it back with your change. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and you  can repeat it with the same body. The new policy applies only to passwords set after this call. Existing passwords  keep working, and nobody is asked to change them. The call returns 400 if the body cannot be read, `minLength` is  missing, or `minLength` is out of range. It returns the stored policy with its regular expressions.
         * @summary Update password settings
         * @param {PasswordSettingsRequestDto} [passwordSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updatePasswordSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-password-settings/
         */
        updatePasswordSettings: async (passwordSettingsRequestDto?: PasswordSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/security/password`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(passwordSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * SecurityApi - functional programming interface
 * @export
 */
export const SecurityApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = SecurityApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the portal modules that the calling user can open now. Each entry has the product class name in `id` and  the display name in `title`. Both values are HTML-encoded. Any signed-in user can call it. The call is read-only  and takes no parameters. The list depends on the caller. It leaves out hidden modules, modules whose access rules  exclude the caller, and nested sub-modules. Entries follow the portal\'s own module order, not the alphabet. An  empty list means the installation registers no such modules. This is the normal case on DocSpace, not an error.  The `id` values are class names, not module GUIDs. Do not pass them to `GET api/2.0/settings/security/{id}`.
         * @summary Get enabled modules
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEnabledModules operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-enabled-modules/
         */
        async getEnabledModules(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EnabledModuleArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getEnabledModules(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.getEnabledModules']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether one user administers one portal module. The answer repeats `productId` and `userId` and adds the  `administrator` flag. The all-zero `productId` asks about the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  flag is `true` if the user is in the DocSpace admin group or in the module group. So a DocSpace admin is an  administrator of every module. Unknown user or module IDs give `false`, not an error. So `false` does not prove  that the user exists. The flag comes only from group membership and does not show whether the module is available.  To check that, use `GET api/2.0/settings/security/{id}`. To list all administrators of a module, use  `GET api/2.0/settings/security/administrator/{productId}`. To change the role, use  `PUT api/2.0/settings/security/administrator`.
         * @summary Check product administrator
         * @param {string} productId The module being asked about, by module GUID. The all-zero GUID asks about the portal itself rather than a  single module.
         * @param {string} userId The account being asked about, by portal user ID. An ID that names no account is answered as a plain negative  rather than a failure, so a negative answer does not prove the account exists.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getIsProductAdministrator operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-product-administrator/
         */
        async getIsProductAdministrator(productId: string, userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ProductAdministratorWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getIsProductAdministrator(productId, userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.getIsProductAdministrator']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the password policy of the portal. It has the minimum length and the flags that require an uppercase  letter, a digit, and a special symbol. It also has regular expressions to check a password before sending it. Any  signed-in user can call it. A request signed with the confirmation token from an emailed link also works. So an  invited user or a user who resets a password can check the new password. The call works even if the portal payment  is overdue. The call is read-only. It supports `If-Modified-Since` with the `Last-Modified` value of an earlier  answer. If the policy has not changed since then, the call returns 304 with an empty body. A portal that nobody  configured requires 8 characters with all three flags off. The portal also refuses passwords over 30 characters,  and the answer does not show this limit. To change the policy, use `PUT api/2.0/settings/security/password`.
         * @summary Get password settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPasswordSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-password-settings/
         */
        async getPasswordSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PasswordSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPasswordSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.getPasswordSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the users who administer the portal module with the GUID `productId`. The all-zero GUID means the whole  portal. Then the list covers the DocSpace admin group and every product group, and it includes the portal owner.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `productId` names no group, the call returns an empty list. Entries come in  group order, with the DocSpace admin group first. A user who is in several of these groups appears once per group.  The list has no paging and no filter. To check one user against one module, use  `GET api/2.0/settings/security/administrator`. To add or remove an administrator, use  `PUT api/2.0/settings/security/administrator`.
         * @summary Get product administrators
         * @param {string} productId The module the operation acts on, by module GUID. The all-zero GUID stands for the portal itself rather than  for a single module, and a GUID that names no module group is answered with an empty result instead of a  failure.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProductAdministrators operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-product-administrators/
         */
        async getProductAdministrators(productId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getProductAdministrators(productId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.getProductAdministrators']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the calling user can open the portal module with the GUID `id`. The answer is a single boolean.  Any signed-in user can call it. The call is read-only, and the answer depends on the caller. The value `true`  means the module is registered and visible, and the caller may read it. The value `false` covers all other cases:  an unknown module, a hidden module, or a caller outside the allow-list. So `false` does not tell these cases  apart, and an unknown `id` is not an error. A value that is not a GUID does not match the route. To read the  allow-list, use `GET api/2.0/settings/security`. To list the modules the caller can open, use  `GET api/2.0/settings/security/modules`. To change access, use `PUT api/2.0/settings/security`.
         * @summary Check module availability
         * @param {string} id The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebItemSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-item-security-info/
         */
        async getWebItemSecurityInfo(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWebItemSecurityInfo(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.getWebItemSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the access rules of portal modules, one entry per GUID in `ids`. Entries follow the order of `ids`. Each  entry says whether the module is enabled and which groups and users may open it. Without `ids`, the call reports  every module the portal registers. DocSpace registers none, so the list is then empty. Any signed-in user can call  it. The call is read-only. If an `ids` value is not a GUID, the call returns 400. A module that nobody configured  has `enabled` set to `false`. The `users` list leaves out users the caller cannot see. So two callers can get  different lists for one module. The `isSubItem` flag is `true` for a module nested under another module. To change  the rules, use `PUT api/2.0/settings/security`.
         * @summary Get module access settings
         * @param {Array<string>} [ids] The modules to report on, each given as a GUID and sent as a repeated query value. An entry that is not a  GUID fails the whole request as invalid. Leaving the list out asks about every module registered in the  portal, which on a DocSpace installation is none, so the answer is then empty rather than complete.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebItemSettingsSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-item-settings-security-info/
         */
        async getWebItemSettingsSecurityInfo(ids?: Array<string>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SecurityArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWebItemSettingsSecurityInfo(ids, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.getWebItemSettingsSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns several portal modules on or off in one call. Each `items` entry has a module GUID in `key` and the enabled  flag in `value`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes  data, and you can repeat it with the same body. If a module is listed twice, the call applies only its first  entry. The body has no list of users and groups. Turning a product module on restores its last list of users and  groups. In all other cases, the call allows or denies the module for everyone. To change that list, use  `PUT api/2.0/settings/security`. If the body cannot be read or a `key` is not a GUID, the call returns 400. It  returns the resulting rules of the listed modules in the shape of `GET api/2.0/settings/security`.
         * @summary Set access to modules in bulk
         * @param {WebItemsSecurityRequestDto} [webItemsSecurityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setAccessToWebItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-access-to-web-items/
         */
        async setAccessToWebItems(webItemsSecurityRequestDto?: WebItemsSecurityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SecurityArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setAccessToWebItems(webItemsSecurityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.setAccessToWebItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Adds a portal member to the administrators of one module, or removes the member, by the `administrator` flag.  The all-zero `productId` means the DocSpace admin role for the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. Only the portal owner can  grant the DocSpace admin role or take any role away from a DocSpace admin. Other callers get 403 for these  changes. On a free cloud plan, the call returns 402. Promoting a guest or a user takes a paid seat. If no paid  seat is left, the call returns 402. It also returns 402 for a promotion that takes a paid seat if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Removing the DocSpace admin role also removes  the member from every product group. The call changes data immediately, and you can repeat it with the same  body. It never creates a user, so invite the member first. If the body cannot be read or has no `productId` or  `userId`, the call returns 400. The call returns the identifiers and the flag as sent. To check membership, use  `GET api/2.0/settings/security/administrator`.
         * @summary Set product administrator
         * @param {SecurityRequestDto} [securityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setProductAdministrator operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-product-administrator/
         */
        async setProductAdministrator(securityRequestDto?: SecurityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ProductAdministratorWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setProductAdministrator(securityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.setProductAdministrator']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the access rule of one portal module. The rule says whether the module may be opened, and for which users  and groups. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes data,  and you can repeat it with the same body. It deletes the stored subjects instead of adding to them. So send the  full list of subjects every time. If `subjects` is left out, `enabled` applies to everyone. An empty `subjects`  array gives access to everyone, whatever `enabled` says. The call returns 400 if the body cannot be read, has no  `id`, or `id` is not a GUID. It returns the resulting rule as a list with one entry, in the shape of  `GET api/2.0/settings/security`. To switch several modules in one call, use  `PUT api/2.0/settings/security/access`.
         * @summary Set module access
         * @param {WebItemSecurityRequestDto} [webItemSecurityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setWebItemSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-web-item-security/
         */
        async setWebItemSecurity(webItemSecurityRequestDto?: WebItemSecurityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SecurityArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setWebItemSecurity(webItemSecurityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.setWebItemSecurity']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Updates the password policy of the portal with `minLength`, `upperCase`, `digits`, and `specSymbols`. The call  replaces all four values, and a flag left out of the body is stored as `false`. So first read the policy with  `GET api/2.0/settings/security/password`. Then send it back with your change. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and you  can repeat it with the same body. The new policy applies only to passwords set after this call. Existing passwords  keep working, and nobody is asked to change them. The call returns 400 if the body cannot be read, `minLength` is  missing, or `minLength` is out of range. It returns the stored policy with its regular expressions.
         * @summary Update password settings
         * @param {PasswordSettingsRequestDto} [passwordSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updatePasswordSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-password-settings/
         */
        async updatePasswordSettings(passwordSettingsRequestDto?: PasswordSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PasswordSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updatePasswordSettings(passwordSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SecurityApi.updatePasswordSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * SecurityApi - factory interface
 * @export
 */
export const SecurityApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = SecurityApiFp(configuration)
    return {
        /**
         * Returns the portal modules that the calling user can open now. Each entry has the product class name in `id` and  the display name in `title`. Both values are HTML-encoded. Any signed-in user can call it. The call is read-only  and takes no parameters. The list depends on the caller. It leaves out hidden modules, modules whose access rules  exclude the caller, and nested sub-modules. Entries follow the portal\'s own module order, not the alphabet. An  empty list means the installation registers no such modules. This is the normal case on DocSpace, not an error.  The `id` values are class names, not module GUIDs. Do not pass them to `GET api/2.0/settings/security/{id}`.
         * @summary Get enabled modules
         * @param {*} [options] Override http request option.
         * REST API Reference for getEnabledModules operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-enabled-modules/
         * @throws {RequiredError}
         */
        getEnabledModules(options?: RawAxiosRequestConfig): AxiosPromise<EnabledModuleArrayWrapper> {
            return localVarFp.getEnabledModules(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether one user administers one portal module. The answer repeats `productId` and `userId` and adds the  `administrator` flag. The all-zero `productId` asks about the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  flag is `true` if the user is in the DocSpace admin group or in the module group. So a DocSpace admin is an  administrator of every module. Unknown user or module IDs give `false`, not an error. So `false` does not prove  that the user exists. The flag comes only from group membership and does not show whether the module is available.  To check that, use `GET api/2.0/settings/security/{id}`. To list all administrators of a module, use  `GET api/2.0/settings/security/administrator/{productId}`. To change the role, use  `PUT api/2.0/settings/security/administrator`.
         * @summary Check product administrator
         * @param {SecurityApiGetIsProductAdministratorRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getIsProductAdministrator operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-is-product-administrator/
         * @throws {RequiredError}
         */
        getIsProductAdministrator(requestParameters: SecurityApiGetIsProductAdministratorRequest, options?: RawAxiosRequestConfig): AxiosPromise<ProductAdministratorWrapper> {
            return localVarFp.getIsProductAdministrator(requestParameters.productId, requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the password policy of the portal. It has the minimum length and the flags that require an uppercase  letter, a digit, and a special symbol. It also has regular expressions to check a password before sending it. Any  signed-in user can call it. A request signed with the confirmation token from an emailed link also works. So an  invited user or a user who resets a password can check the new password. The call works even if the portal payment  is overdue. The call is read-only. It supports `If-Modified-Since` with the `Last-Modified` value of an earlier  answer. If the policy has not changed since then, the call returns 304 with an empty body. A portal that nobody  configured requires 8 characters with all three flags off. The portal also refuses passwords over 30 characters,  and the answer does not show this limit. To change the policy, use `PUT api/2.0/settings/security/password`.
         * @summary Get password settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getPasswordSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-password-settings/
         * @throws {RequiredError}
         */
        getPasswordSettings(options?: RawAxiosRequestConfig): AxiosPromise<PasswordSettingsWrapper> {
            return localVarFp.getPasswordSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the users who administer the portal module with the GUID `productId`. The all-zero GUID means the whole  portal. Then the list covers the DocSpace admin group and every product group, and it includes the portal owner.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `productId` names no group, the call returns an empty list. Entries come in  group order, with the DocSpace admin group first. A user who is in several of these groups appears once per group.  The list has no paging and no filter. To check one user against one module, use  `GET api/2.0/settings/security/administrator`. To add or remove an administrator, use  `PUT api/2.0/settings/security/administrator`.
         * @summary Get product administrators
         * @param {SecurityApiGetProductAdministratorsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getProductAdministrators operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-product-administrators/
         * @throws {RequiredError}
         */
        getProductAdministrators(requestParameters: SecurityApiGetProductAdministratorsRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeArrayWrapper> {
            return localVarFp.getProductAdministrators(requestParameters.productId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the calling user can open the portal module with the GUID `id`. The answer is a single boolean.  Any signed-in user can call it. The call is read-only, and the answer depends on the caller. The value `true`  means the module is registered and visible, and the caller may read it. The value `false` covers all other cases:  an unknown module, a hidden module, or a caller outside the allow-list. So `false` does not tell these cases  apart, and an unknown `id` is not an error. A value that is not a GUID does not match the route. To read the  allow-list, use `GET api/2.0/settings/security`. To list the modules the caller can open, use  `GET api/2.0/settings/security/modules`. To change access, use `PUT api/2.0/settings/security`.
         * @summary Check module availability
         * @param {SecurityApiGetWebItemSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getWebItemSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-item-security-info/
         * @throws {RequiredError}
         */
        getWebItemSecurityInfo(requestParameters: SecurityApiGetWebItemSecurityInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.getWebItemSecurityInfo(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the access rules of portal modules, one entry per GUID in `ids`. Entries follow the order of `ids`. Each  entry says whether the module is enabled and which groups and users may open it. Without `ids`, the call reports  every module the portal registers. DocSpace registers none, so the list is then empty. Any signed-in user can call  it. The call is read-only. If an `ids` value is not a GUID, the call returns 400. A module that nobody configured  has `enabled` set to `false`. The `users` list leaves out users the caller cannot see. So two callers can get  different lists for one module. The `isSubItem` flag is `true` for a module nested under another module. To change  the rules, use `PUT api/2.0/settings/security`.
         * @summary Get module access settings
         * @param {SecurityApiGetWebItemSettingsSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getWebItemSettingsSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-item-settings-security-info/
         * @throws {RequiredError}
         */
        getWebItemSettingsSecurityInfo(requestParameters: SecurityApiGetWebItemSettingsSecurityInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<SecurityArrayWrapper> {
            return localVarFp.getWebItemSettingsSecurityInfo(requestParameters.ids, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns several portal modules on or off in one call. Each `items` entry has a module GUID in `key` and the enabled  flag in `value`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes  data, and you can repeat it with the same body. If a module is listed twice, the call applies only its first  entry. The body has no list of users and groups. Turning a product module on restores its last list of users and  groups. In all other cases, the call allows or denies the module for everyone. To change that list, use  `PUT api/2.0/settings/security`. If the body cannot be read or a `key` is not a GUID, the call returns 400. It  returns the resulting rules of the listed modules in the shape of `GET api/2.0/settings/security`.
         * @summary Set access to modules in bulk
         * @param {SecurityApiSetAccessToWebItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setAccessToWebItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-access-to-web-items/
         * @throws {RequiredError}
         */
        setAccessToWebItems(requestParameters: SecurityApiSetAccessToWebItemsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<SecurityArrayWrapper> {
            return localVarFp.setAccessToWebItems(requestParameters.webItemsSecurityRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Adds a portal member to the administrators of one module, or removes the member, by the `administrator` flag.  The all-zero `productId` means the DocSpace admin role for the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. Only the portal owner can  grant the DocSpace admin role or take any role away from a DocSpace admin. Other callers get 403 for these  changes. On a free cloud plan, the call returns 402. Promoting a guest or a user takes a paid seat. If no paid  seat is left, the call returns 402. It also returns 402 for a promotion that takes a paid seat if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Removing the DocSpace admin role also removes  the member from every product group. The call changes data immediately, and you can repeat it with the same  body. It never creates a user, so invite the member first. If the body cannot be read or has no `productId` or  `userId`, the call returns 400. The call returns the identifiers and the flag as sent. To check membership, use  `GET api/2.0/settings/security/administrator`.
         * @summary Set product administrator
         * @param {SecurityApiSetProductAdministratorRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setProductAdministrator operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-product-administrator/
         * @throws {RequiredError}
         */
        setProductAdministrator(requestParameters: SecurityApiSetProductAdministratorRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ProductAdministratorWrapper> {
            return localVarFp.setProductAdministrator(requestParameters.securityRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the access rule of one portal module. The rule says whether the module may be opened, and for which users  and groups. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes data,  and you can repeat it with the same body. It deletes the stored subjects instead of adding to them. So send the  full list of subjects every time. If `subjects` is left out, `enabled` applies to everyone. An empty `subjects`  array gives access to everyone, whatever `enabled` says. The call returns 400 if the body cannot be read, has no  `id`, or `id` is not a GUID. It returns the resulting rule as a list with one entry, in the shape of  `GET api/2.0/settings/security`. To switch several modules in one call, use  `PUT api/2.0/settings/security/access`.
         * @summary Set module access
         * @param {SecurityApiSetWebItemSecurityRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setWebItemSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-web-item-security/
         * @throws {RequiredError}
         */
        setWebItemSecurity(requestParameters: SecurityApiSetWebItemSecurityRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<SecurityArrayWrapper> {
            return localVarFp.setWebItemSecurity(requestParameters.webItemSecurityRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Updates the password policy of the portal with `minLength`, `upperCase`, `digits`, and `specSymbols`. The call  replaces all four values, and a flag left out of the body is stored as `false`. So first read the policy with  `GET api/2.0/settings/security/password`. Then send it back with your change. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and you  can repeat it with the same body. The new policy applies only to passwords set after this call. Existing passwords  keep working, and nobody is asked to change them. The call returns 400 if the body cannot be read, `minLength` is  missing, or `minLength` is out of range. It returns the stored policy with its regular expressions.
         * @summary Update password settings
         * @param {SecurityApiUpdatePasswordSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updatePasswordSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-password-settings/
         * @throws {RequiredError}
         */
        updatePasswordSettings(requestParameters: SecurityApiUpdatePasswordSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PasswordSettingsWrapper> {
            return localVarFp.updatePasswordSettings(requestParameters.passwordSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getIsProductAdministrator operation in SecurityApi.
 * @export
 * @interface SecurityApiGetIsProductAdministratorRequest
 */
export interface SecurityApiGetIsProductAdministratorRequest {
    /**
     * The module being asked about, by module GUID. The all-zero GUID asks about the portal itself rather than a  single module.
     * @type {string}
     * @memberof SecurityApiGetIsProductAdministrator
     */
    readonly productId: string

    /**
     * The account being asked about, by portal user ID. An ID that names no account is answered as a plain negative  rather than a failure, so a negative answer does not prove the account exists.
     * @type {string}
     * @memberof SecurityApiGetIsProductAdministrator
     */
    readonly userId: string
}

/**
 * Request parameters for getProductAdministrators operation in SecurityApi.
 * @export
 * @interface SecurityApiGetProductAdministratorsRequest
 */
export interface SecurityApiGetProductAdministratorsRequest {
    /**
     * The module the operation acts on, by module GUID. The all-zero GUID stands for the portal itself rather than  for a single module, and a GUID that names no module group is answered with an empty result instead of a  failure.
     * @type {string}
     * @memberof SecurityApiGetProductAdministrators
     */
    readonly productId: string
}

/**
 * Request parameters for getWebItemSecurityInfo operation in SecurityApi.
 * @export
 * @interface SecurityApiGetWebItemSecurityInfoRequest
 */
export interface SecurityApiGetWebItemSecurityInfoRequest {
    /**
     * The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
     * @type {string}
     * @memberof SecurityApiGetWebItemSecurityInfo
     */
    readonly id: string
}

/**
 * Request parameters for getWebItemSettingsSecurityInfo operation in SecurityApi.
 * @export
 * @interface SecurityApiGetWebItemSettingsSecurityInfoRequest
 */
export interface SecurityApiGetWebItemSettingsSecurityInfoRequest {
    /**
     * The modules to report on, each given as a GUID and sent as a repeated query value. An entry that is not a  GUID fails the whole request as invalid. Leaving the list out asks about every module registered in the  portal, which on a DocSpace installation is none, so the answer is then empty rather than complete.
     * @type {Array<string>}
     * @memberof SecurityApiGetWebItemSettingsSecurityInfo
     */
    readonly ids?: Array<string>
}

/**
 * Request parameters for setAccessToWebItems operation in SecurityApi.
 * @export
 * @interface SecurityApiSetAccessToWebItemsRequest
 */
export interface SecurityApiSetAccessToWebItemsRequest {
    /**
     * 
     * @type {WebItemsSecurityRequestDto}
     * @memberof SecurityApiSetAccessToWebItems
     */
    readonly webItemsSecurityRequestDto?: WebItemsSecurityRequestDto
}

/**
 * Request parameters for setProductAdministrator operation in SecurityApi.
 * @export
 * @interface SecurityApiSetProductAdministratorRequest
 */
export interface SecurityApiSetProductAdministratorRequest {
    /**
     * 
     * @type {SecurityRequestDto}
     * @memberof SecurityApiSetProductAdministrator
     */
    readonly securityRequestDto?: SecurityRequestDto
}

/**
 * Request parameters for setWebItemSecurity operation in SecurityApi.
 * @export
 * @interface SecurityApiSetWebItemSecurityRequest
 */
export interface SecurityApiSetWebItemSecurityRequest {
    /**
     * 
     * @type {WebItemSecurityRequestDto}
     * @memberof SecurityApiSetWebItemSecurity
     */
    readonly webItemSecurityRequestDto?: WebItemSecurityRequestDto
}

/**
 * Request parameters for updatePasswordSettings operation in SecurityApi.
 * @export
 * @interface SecurityApiUpdatePasswordSettingsRequest
 */
export interface SecurityApiUpdatePasswordSettingsRequest {
    /**
     * 
     * @type {PasswordSettingsRequestDto}
     * @memberof SecurityApiUpdatePasswordSettings
     */
    readonly passwordSettingsRequestDto?: PasswordSettingsRequestDto
}

/**
 * SecurityApi - object-oriented interface
 * @export
 * @class SecurityApi
 * @extends {BaseAPI}
 */
export class SecurityApi extends BaseAPI {
    /**
     * Returns the portal modules that the calling user can open now. Each entry has the product class name in `id` and  the display name in `title`. Both values are HTML-encoded. Any signed-in user can call it. The call is read-only  and takes no parameters. The list depends on the caller. It leaves out hidden modules, modules whose access rules  exclude the caller, and nested sub-modules. Entries follow the portal\'s own module order, not the alphabet. An  empty list means the installation registers no such modules. This is the normal case on DocSpace, not an error.  The `id` values are class names, not module GUIDs. Do not pass them to `GET api/2.0/settings/security/{id}`.
     * @summary Get enabled modules
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public getEnabledModules(options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).getEnabledModules(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether one user administers one portal module. The answer repeats `productId` and `userId` and adds the  `administrator` flag. The all-zero `productId` asks about the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  flag is `true` if the user is in the DocSpace admin group or in the module group. So a DocSpace admin is an  administrator of every module. Unknown user or module IDs give `false`, not an error. So `false` does not prove  that the user exists. The flag comes only from group membership and does not show whether the module is available.  To check that, use `GET api/2.0/settings/security/{id}`. To list all administrators of a module, use  `GET api/2.0/settings/security/administrator/{productId}`. To change the role, use  `PUT api/2.0/settings/security/administrator`.
     * @summary Check product administrator
     * @param {SettingsSecurityApiGetIsProductAdministratorRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public getIsProductAdministrator(requestParameters: SecurityApiGetIsProductAdministratorRequest, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).getIsProductAdministrator(requestParameters.productId, requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the password policy of the portal. It has the minimum length and the flags that require an uppercase  letter, a digit, and a special symbol. It also has regular expressions to check a password before sending it. Any  signed-in user can call it. A request signed with the confirmation token from an emailed link also works. So an  invited user or a user who resets a password can check the new password. The call works even if the portal payment  is overdue. The call is read-only. It supports `If-Modified-Since` with the `Last-Modified` value of an earlier  answer. If the policy has not changed since then, the call returns 304 with an empty body. A portal that nobody  configured requires 8 characters with all three flags off. The portal also refuses passwords over 30 characters,  and the answer does not show this limit. To change the policy, use `PUT api/2.0/settings/security/password`.
     * @summary Get password settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public getPasswordSettings(options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).getPasswordSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the users who administer the portal module with the GUID `productId`. The all-zero GUID means the whole  portal. Then the list covers the DocSpace admin group and every product group, and it includes the portal owner.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. If `productId` names no group, the call returns an empty list. Entries come in  group order, with the DocSpace admin group first. A user who is in several of these groups appears once per group.  The list has no paging and no filter. To check one user against one module, use  `GET api/2.0/settings/security/administrator`. To add or remove an administrator, use  `PUT api/2.0/settings/security/administrator`.
     * @summary Get product administrators
     * @param {SettingsSecurityApiGetProductAdministratorsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public getProductAdministrators(requestParameters: SecurityApiGetProductAdministratorsRequest, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).getProductAdministrators(requestParameters.productId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the calling user can open the portal module with the GUID `id`. The answer is a single boolean.  Any signed-in user can call it. The call is read-only, and the answer depends on the caller. The value `true`  means the module is registered and visible, and the caller may read it. The value `false` covers all other cases:  an unknown module, a hidden module, or a caller outside the allow-list. So `false` does not tell these cases  apart, and an unknown `id` is not an error. A value that is not a GUID does not match the route. To read the  allow-list, use `GET api/2.0/settings/security`. To list the modules the caller can open, use  `GET api/2.0/settings/security/modules`. To change access, use `PUT api/2.0/settings/security`.
     * @summary Check module availability
     * @param {SettingsSecurityApiGetWebItemSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public getWebItemSecurityInfo(requestParameters: SecurityApiGetWebItemSecurityInfoRequest, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).getWebItemSecurityInfo(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the access rules of portal modules, one entry per GUID in `ids`. Entries follow the order of `ids`. Each  entry says whether the module is enabled and which groups and users may open it. Without `ids`, the call reports  every module the portal registers. DocSpace registers none, so the list is then empty. Any signed-in user can call  it. The call is read-only. If an `ids` value is not a GUID, the call returns 400. A module that nobody configured  has `enabled` set to `false`. The `users` list leaves out users the caller cannot see. So two callers can get  different lists for one module. The `isSubItem` flag is `true` for a module nested under another module. To change  the rules, use `PUT api/2.0/settings/security`.
     * @summary Get module access settings
     * @param {SettingsSecurityApiGetWebItemSettingsSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public getWebItemSettingsSecurityInfo(requestParameters: SecurityApiGetWebItemSettingsSecurityInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).getWebItemSettingsSecurityInfo(requestParameters.ids, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns several portal modules on or off in one call. Each `items` entry has a module GUID in `key` and the enabled  flag in `value`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes  data, and you can repeat it with the same body. If a module is listed twice, the call applies only its first  entry. The body has no list of users and groups. Turning a product module on restores its last list of users and  groups. In all other cases, the call allows or denies the module for everyone. To change that list, use  `PUT api/2.0/settings/security`. If the body cannot be read or a `key` is not a GUID, the call returns 400. It  returns the resulting rules of the listed modules in the shape of `GET api/2.0/settings/security`.
     * @summary Set access to modules in bulk
     * @param {SettingsSecurityApiSetAccessToWebItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public setAccessToWebItems(requestParameters: SecurityApiSetAccessToWebItemsRequest = {}, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).setAccessToWebItems(requestParameters.webItemsSecurityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Adds a portal member to the administrators of one module, or removes the member, by the `administrator` flag.  The all-zero `productId` means the DocSpace admin role for the whole portal. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. Only the portal owner can  grant the DocSpace admin role or take any role away from a DocSpace admin. Other callers get 403 for these  changes. On a free cloud plan, the call returns 402. Promoting a guest or a user takes a paid seat. If no paid  seat is left, the call returns 402. It also returns 402 for a promotion that takes a paid seat if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Removing the DocSpace admin role also removes  the member from every product group. The call changes data immediately, and you can repeat it with the same  body. It never creates a user, so invite the member first. If the body cannot be read or has no `productId` or  `userId`, the call returns 400. The call returns the identifiers and the flag as sent. To check membership, use  `GET api/2.0/settings/security/administrator`.
     * @summary Set product administrator
     * @param {SettingsSecurityApiSetProductAdministratorRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public setProductAdministrator(requestParameters: SecurityApiSetProductAdministratorRequest = {}, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).setProductAdministrator(requestParameters.securityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the access rule of one portal module. The rule says whether the module may be opened, and for which users  and groups. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other  callers get 403. The call also returns 403 on an open portal, where everyone is admitted. The call changes data,  and you can repeat it with the same body. It deletes the stored subjects instead of adding to them. So send the  full list of subjects every time. If `subjects` is left out, `enabled` applies to everyone. An empty `subjects`  array gives access to everyone, whatever `enabled` says. The call returns 400 if the body cannot be read, has no  `id`, or `id` is not a GUID. It returns the resulting rule as a list with one entry, in the shape of  `GET api/2.0/settings/security`. To switch several modules in one call, use  `PUT api/2.0/settings/security/access`.
     * @summary Set module access
     * @param {SettingsSecurityApiSetWebItemSecurityRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public setWebItemSecurity(requestParameters: SecurityApiSetWebItemSecurityRequest = {}, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).setWebItemSecurity(requestParameters.webItemSecurityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Updates the password policy of the portal with `minLength`, `upperCase`, `digits`, and `specSymbols`. The call  replaces all four values, and a flag left out of the body is stored as `false`. So first read the policy with  `GET api/2.0/settings/security/password`. Then send it back with your change. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and you  can repeat it with the same body. The new policy applies only to passwords set after this call. Existing passwords  keep working, and nobody is asked to change them. The call returns 400 if the body cannot be read, `minLength` is  missing, or `minLength` is out of range. It returns the stored policy with its regular expressions.
     * @summary Update password settings
     * @param {SettingsSecurityApiUpdatePasswordSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SecurityApi
     */
    public updatePasswordSettings(requestParameters: SecurityApiUpdatePasswordSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return SecurityApiFp(this.configuration).updatePasswordSettings(requestParameters.passwordSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

