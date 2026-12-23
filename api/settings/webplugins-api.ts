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
import type { MemberWebPluginArrayWrapper } from '../../models';
// @ts-ignore
import type { MemberWebPluginWrapper } from '../../models';
// @ts-ignore
import type { SetMemberWebPluginRequest } from '../../models';
// @ts-ignore
import type { WebPluginArrayWrapper } from '../../models';
// @ts-ignore
import type { WebPluginRequest } from '../../models';
// @ts-ignore
import type { WebPluginWrapper } from '../../models';
/**
 * WebpluginsApi - axios parameter creator
 * @export
 */
export const WebpluginsApiAxiosParamCreator = function (configuration?: Configuration) {
    let fields: string | undefined;
    
    return {
        withFields: (f: string) => {
            fields = f;
        },
        /**
         * Installs a web plugin from an uploaded package and switches it on. Without `personal`, the plugin serves the  portal. With `personal` set to true, it serves the caller alone. Send a `.zip` archive with `config.json` and  `plugin.js` as `multipart/form-data`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. With `personal` set to true, any signed-in user can call it, except  a guest. A guest gets 403. The call also returns 403 while the installation turns off web plugins or their  upload. With `personal`, it also returns 403 while the installation turns off personal plugins. While the portal  limits developer tools to DocSpace admins, a personal upload by any other caller returns 403 too. The personal  plugins installed before keep working, and their owner can only switch them off or delete them. With `system` set to true, a  standalone installation installs an installation-wide plugin. Elsewhere `system` returns 403. An installation-wide  upload returns 400 while a portal plugin of any portal has its `name` or `pluginName`. A package that keeps  the `name` and `pluginName` of an installed installation-wide plugin is accepted. The check skips a portal whose  plugins cannot be read. It also misses a portal plugin uploaded at the same time. With both `system`  and `personal`, the call returns 400. The call changes data and can be repeated. A package with an installed  name replaces its files and keeps its settings. A portal plugin\'s domains go into the portal Content Security  Policy. A personal plugin\'s domains apply to the caller\'s pages only. Domains that would make the header too large  return 403. The call then changes nothing. A concurrent portal policy change can still give 403 after the  install. A personal upload still succeeds when the check fails or a concurrent change overtakes it. The  caller\'s pages then get the portal header. A personal  plugin whose `cspDomains` lists an invalid address or is too long returns 400. A bad package or manifest returns 400. A `pluginName` that another portal or installation-wide  plugin uses also returns 400. For a personal plugin, so does one that another personal plugin of the caller  uses. A personal plugin with the `name` of a portal plugin returns 400 too. A new plugin returns 400 at 100  portal plugins or 10 personal ones by default. A request that carries the session cookie or Basic credentials must come  from a portal page. Otherwise the call returns 403. A script uses a Bearer token or an API key without the  session cookie.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.  A failure after the upload started to store the package returns 500. The plugin may or may not be installed  then, and the call can be repeated.
         * @summary Add a web plugin
         * @param {boolean} [system] Whether the plugin is installed for every portal of the installation rather than only this one. An  installation-wide plugin hides a portal plugin that carries the same name.
         * @param {boolean} [personal] Whether the plugin is installed for the calling user alone rather than for the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addWebPluginFromFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-web-plugin-from-file/
         */
        addWebPluginFromFile: async (system?: boolean, personal?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webplugins`;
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

            if (system !== undefined) {
                localVarQueryParameter['system'] = system;
            }

            if (personal !== undefined) {
                localVarQueryParameter['personal'] = personal;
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
         * Deletes a personal web plugin of a member together with the files of its package. Take the member from  `createBy` and the name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. It works on the plugins of every member, the  owner included. It also works while the installation forbids deleting the portal\'s own plugins. The call ignores  the case of the name. The call cannot be undone. It also deletes the state and the settings the member stored for the plugin. The call returns 400 if  `userId` is not a valid GUID. It returns 404 if the member has no plugin with this name. A repeated call  returns 404 too.  The call returns 409 while another change of the member\'s personal plugins is still running.
         * @summary Delete a member\'s web plugin
         * @param {string} userId The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin.
         * @param {string} name The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteMemberWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-web-plugin/
         */
        deleteMemberWebPlugin: async (userId: string, name: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('deleteMemberWebPlugin', 'userId', userId)
            // verify required parameter 'name' is not null or undefined
            assertParamExists('deleteMemberWebPlugin', 'name', name)

            const localVarPath = `/api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)))
                .replace(`{${"name"}}`, encodeURIComponent(String(name)));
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
         * Deletes a web plugin together with the files of its package. Without `personal`, it deletes a portal plugin.  With `personal` set to true, it deletes one of the caller\'s personal plugins. A portal plugin of the same name  stays installed. Take the name, in any case, from the `name` field of `GET api/2.0/settings/webplugins`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. With `personal` set to true, any signed-in user can call it, except a guest. A guest gets 403. The call  also returns 403 while the installation turns off web plugins. With `personal`, it also returns 403 while the  installation turns off personal plugins. A portal plugin also needs plugin deletion on. A plugin with `system` set to true is installation-wide. Only a standalone installation can  delete it, from every portal. Elsewhere the call returns 403. The call cannot be undone. It deletes the stored  state and settings of the plugin. For a portal plugin, it also removes its domains from the portal Content  Security Policy. Uploading the package again with `POST api/2.0/settings/webplugins` restores the plugin without  its old settings. If no plugin has this name or its files are missing, the call returns 404. A repeated call  also returns 404.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
         * @summary Delete a web plugin
         * @param {string} name The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`.
         * @param {boolean} [personal] Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-web-plugin/
         */
        deleteWebPlugin: async (name: string, personal?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'name' is not null or undefined
            assertParamExists('deleteWebPlugin', 'name', name)

            const localVarPath = `/api/2.0/settings/webplugins/{name}`
                .replace(`{${"name"}}`, encodeURIComponent(String(name)));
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

            if (personal !== undefined) {
                localVarQueryParameter['personal'] = personal;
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
         * Returns the personal web plugins that the members of the portal installed for themselves. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. The call is read-only. The list includes  plugins hidden by a portal plugin, and the plugins kept while the installation turns off personal plugins. It  also includes the  plugins of deleted members. It is empty when the installation keeps no storage for personal plugins. The plugins  come without the `settings` field. The `enabled` field is the state stored for the member. A plugin hidden by a  portal plugin keeps that state but does not run. The list is ordered by `name`, then by the member\'s ID. The  call pages with `startIndex` and `count`, up to 100 plugins a page. The response gives the number of all the  members\' plugins in `total`. If `count` or `startIndex` is out of its range, the call returns 400. After a portal restore,  the list can miss the restored plugins for up to an hour. An upload of a new personal  plugin is refused once its member holds 10 by default. To switch a plugin off for its member, use  `PUT api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.
         * @summary List members\' web plugins
         * @param {number} [count] How many plugins one page may hold. The maximum is also the default.
         * @param {number} [startIndex] How many plugins to skip before the page begins, in the order of the list. Advance it by `count` to read the  next page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMembersWebPlugins operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-members-web-plugins/
         */
        getMembersWebPlugins: async (count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/personalwebplugins/plugins`;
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

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }


    
            if(fields !== undefined) {
                localVarHeaderParameter['fields'] = fields;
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
         * Returns one web plugin by its manifest name. Without `personal`, the call searches the portal plugins,  including the installation-wide ones. With `personal` set to true, it searches only the caller\'s personal  plugins. Take the name from the `name` field of `GET api/2.0/settings/webplugins`. The call ignores the case of  the name. Any signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets  403 while the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is  read-only, except that it switches off a plugin whose stored settings cannot be decrypted. The response  includes the `enabled` state and the `settings` stored for the plugin. If no  plugin has this name, the call returns 404. To change the state of the plugin, use  `PUT api/2.0/settings/webplugins/{name}`.
         * @summary Get a web plugin by name
         * @param {string} name The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`.
         * @param {boolean} [personal] Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugin/
         */
        getWebPlugin: async (name: string, personal?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'name' is not null or undefined
            assertParamExists('getWebPlugin', 'name', name)

            const localVarPath = `/api/2.0/settings/webplugins/{name}`
                .replace(`{${"name"}}`, encodeURIComponent(String(name)));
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

            if (personal !== undefined) {
                localVarQueryParameter['personal'] = personal;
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
         * Returns the web plugins available to the caller. The installation-wide plugins come first, then the portal  plugins, then the caller\'s personal plugins. The list leaves out a portal plugin with the name of an  installation-wide plugin. It also leaves out a personal plugin whose `name` or `pluginName` a plugin above uses.  With `personal` set to true, the call returns only the caller\'s personal plugins, the hidden ones included. Any  signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets 403 while  the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is read-only, except that it  switches off a plugin whose stored settings cannot be decrypted. Without `personal`, it refreshes the caller\'s  personal Content Security Policy. It also sets or clears the `asc_personal_csp` cookie that  `GET api/2.0/security/csp` reads. Each entry includes the `enabled` state and the `settings` stored for the  plugin. The `personal` field marks the caller\'s own. With `enabled` set, the call returns only the plugins in  that state. An empty list means that there are no plugins of this kind. The list has no paging. It holds at most 100  portal and installation-wide plugins by default. To get one plugin, use  `GET api/2.0/settings/webplugins/{name}`.
         * @summary Get web plugins
         * @param {boolean} [enabled] Which plugins are kept: `true` the ones switched on, `false` the ones switched off. Omitting it lists every  installed plugin whatever its state.
         * @param {boolean} [personal] Whether to list the calling user\'s personal plugins alone instead of every plugin available to the caller.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebPlugins operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugins/
         */
        getWebPlugins: async (enabled?: boolean, personal?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webplugins`;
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

            if (enabled !== undefined) {
                localVarQueryParameter['enabled'] = enabled;
            }

            if (personal !== undefined) {
                localVarQueryParameter['personal'] = personal;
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
         * Reloads a web plugin whose files someone replaced in storage without an upload. For example, a deployment can  put a new version of an installation-wide plugin in storage. Take the name from the `name` field of  `GET api/2.0/settings/webplugins`. The call ignores the case of the name. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the installation turns  off web plugins, the call also returns 403. The call compares the version it serves with the `version` of the  manifest in storage. The server reloads the plugin list if they differ or the plugin appeared or disappeared.  For an installation-wide plugin, it reloads the list of every portal. The call changes data only then, so you  can repeat it. It does not change the stored state, the settings, or the portal Content Security Policy. After a  reload, the members of this portal get their personal policy computed anew. The call does not check personal  plugins. The call returns the plugin as the portal serves it after the check. If no plugin  has this name after the check, the call returns 404. To install a new version, use  `POST api/2.0/settings/webplugins`.
         * @summary Refresh a web plugin
         * @param {string} name The plugin to check, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`. It is neither  the localized display name nor the JavaScript object name in `pluginName`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for refreshWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/refresh-web-plugin/
         */
        refreshWebPlugin: async (name: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'name' is not null or undefined
            assertParamExists('refreshWebPlugin', 'name', name)

            const localVarPath = `/api/2.0/settings/webplugins/{name}/refresh`
                .replace(`{${"name"}}`, encodeURIComponent(String(name)));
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
         * Switches a personal web plugin of a member on or off for that member. Take the member from `createBy` and the  name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403  while the installation turns off web plugins. It works on the plugins of every member, the owner included. The  call changes data, and you can repeat it with the same body. A call that keeps the state changes nothing.  The call ignores the case of the name. It keeps the settings the member saved. The member can switch the  plugin on again. A member who is not a DocSpace admin cannot while the portal limits developer tools to  administrators. Nor can a guest, or anyone while the installation turns off personal plugins. The call returns 400 if `userId` is not a valid GUID or the body  cannot be read. It returns 404 if the member has no plugin with this name. To remove the plugin, use  `DELETE api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.  The call returns 409 while another change of the member\'s personal plugins is still running.
         * @summary Switch a member\'s web plugin
         * @param {string} userId The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin.
         * @param {string} name The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`.
         * @param {SetMemberWebPluginRequest} setMemberWebPluginRequest The state the plugin is to have for the member.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setMemberWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-member-web-plugin/
         */
        setMemberWebPlugin: async (userId: string, name: string, setMemberWebPluginRequest: SetMemberWebPluginRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('setMemberWebPlugin', 'userId', userId)
            // verify required parameter 'name' is not null or undefined
            assertParamExists('setMemberWebPlugin', 'name', name)
            // verify required parameter 'setMemberWebPluginRequest' is not null or undefined
            assertParamExists('setMemberWebPlugin', 'setMemberWebPluginRequest', setMemberWebPluginRequest)

            const localVarPath = `/api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)))
                .replace(`{${"name"}}`, encodeURIComponent(String(name)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(setMemberWebPluginRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Switches an installed web plugin on or off and saves its settings string. Without `personal`, it changes a  portal plugin. With `personal` set to true, it changes one of the caller\'s personal plugins. Take the name, in  any case, from the `name` field of `GET api/2.0/settings/webplugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `personal` set to true,  any signed-in user can call it, except a guest. A guest gets 403. The call also returns 403 while the  installation turns off web plugins. With `personal`, it also returns 403 while the installation turns off  personal plugins. While the portal limits developer tools to DocSpace admins, other callers can only switch a  personal plugin off. A call with `enabled` true or with other settings returns 403.  The call changes data. The body replaces the stored state and settings, so you can repeat the  call with the same body. Switching a portal plugin on adds its manifest domains to the portal Content Security Policy. Switching it  off removes them. Switching a plugin on can add domains that make a policy header too large. Then the call  returns 403 and changes nothing. A concurrent portal policy change can still give 403 after the switch. A  personal switch-on still succeeds when the check fails or a concurrent change overtakes it. The caller\'s pages  then get the portal header. A personal plugin keeps its state for the caller alone. The call returns  400 if the body has no `settings` or `settings` is too long. If no plugin has this name, the call returns 404. To install a plugin, use  `POST api/2.0/settings/webplugins`.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
         * @summary Update a web plugin
         * @param {string} name The plugin to change, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`, so it cannot be read off the interface.
         * @param {WebPluginRequest} webPluginRequest The whole state the plugin is to have afterwards. It replaces what was stored instead of merging into it, so  both the enabled flag and the settings have to be sent every time.
         * @param {boolean} [personal] Whether the plugin to change is the calling user\'s personal plugin rather than a plugin of the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-web-plugin/
         */
        updateWebPlugin: async (name: string, webPluginRequest: WebPluginRequest, personal?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'name' is not null or undefined
            assertParamExists('updateWebPlugin', 'name', name)
            // verify required parameter 'webPluginRequest' is not null or undefined
            assertParamExists('updateWebPlugin', 'webPluginRequest', webPluginRequest)

            const localVarPath = `/api/2.0/settings/webplugins/{name}`
                .replace(`{${"name"}}`, encodeURIComponent(String(name)));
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

            if (personal !== undefined) {
                localVarQueryParameter['personal'] = personal;
            }


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(webPluginRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * WebpluginsApi - functional programming interface
 * @export
 */
export const WebpluginsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = WebpluginsApiAxiosParamCreator(configuration)
    return {
        /**
         * Installs a web plugin from an uploaded package and switches it on. Without `personal`, the plugin serves the  portal. With `personal` set to true, it serves the caller alone. Send a `.zip` archive with `config.json` and  `plugin.js` as `multipart/form-data`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. With `personal` set to true, any signed-in user can call it, except  a guest. A guest gets 403. The call also returns 403 while the installation turns off web plugins or their  upload. With `personal`, it also returns 403 while the installation turns off personal plugins. While the portal  limits developer tools to DocSpace admins, a personal upload by any other caller returns 403 too. The personal  plugins installed before keep working, and their owner can only switch them off or delete them. With `system` set to true, a  standalone installation installs an installation-wide plugin. Elsewhere `system` returns 403. An installation-wide  upload returns 400 while a portal plugin of any portal has its `name` or `pluginName`. A package that keeps  the `name` and `pluginName` of an installed installation-wide plugin is accepted. The check skips a portal whose  plugins cannot be read. It also misses a portal plugin uploaded at the same time. With both `system`  and `personal`, the call returns 400. The call changes data and can be repeated. A package with an installed  name replaces its files and keeps its settings. A portal plugin\'s domains go into the portal Content Security  Policy. A personal plugin\'s domains apply to the caller\'s pages only. Domains that would make the header too large  return 403. The call then changes nothing. A concurrent portal policy change can still give 403 after the  install. A personal upload still succeeds when the check fails or a concurrent change overtakes it. The  caller\'s pages then get the portal header. A personal  plugin whose `cspDomains` lists an invalid address or is too long returns 400. A bad package or manifest returns 400. A `pluginName` that another portal or installation-wide  plugin uses also returns 400. For a personal plugin, so does one that another personal plugin of the caller  uses. A personal plugin with the `name` of a portal plugin returns 400 too. A new plugin returns 400 at 100  portal plugins or 10 personal ones by default. A request that carries the session cookie or Basic credentials must come  from a portal page. Otherwise the call returns 403. A script uses a Bearer token or an API key without the  session cookie.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.  A failure after the upload started to store the package returns 500. The plugin may or may not be installed  then, and the call can be repeated.
         * @summary Add a web plugin
         * @param {boolean} [system] Whether the plugin is installed for every portal of the installation rather than only this one. An  installation-wide plugin hides a portal plugin that carries the same name.
         * @param {boolean} [personal] Whether the plugin is installed for the calling user alone rather than for the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addWebPluginFromFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-web-plugin-from-file/
         */
        async addWebPluginFromFile(system?: boolean, personal?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebPluginWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.addWebPluginFromFile(system, personal, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.addWebPluginFromFile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a personal web plugin of a member together with the files of its package. Take the member from  `createBy` and the name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. It works on the plugins of every member, the  owner included. It also works while the installation forbids deleting the portal\'s own plugins. The call ignores  the case of the name. The call cannot be undone. It also deletes the state and the settings the member stored for the plugin. The call returns 400 if  `userId` is not a valid GUID. It returns 404 if the member has no plugin with this name. A repeated call  returns 404 too.  The call returns 409 while another change of the member\'s personal plugins is still running.
         * @summary Delete a member\'s web plugin
         * @param {string} userId The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin.
         * @param {string} name The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteMemberWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-web-plugin/
         */
        async deleteMemberWebPlugin(userId: string, name: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteMemberWebPlugin(userId, name, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.deleteMemberWebPlugin']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a web plugin together with the files of its package. Without `personal`, it deletes a portal plugin.  With `personal` set to true, it deletes one of the caller\'s personal plugins. A portal plugin of the same name  stays installed. Take the name, in any case, from the `name` field of `GET api/2.0/settings/webplugins`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. With `personal` set to true, any signed-in user can call it, except a guest. A guest gets 403. The call  also returns 403 while the installation turns off web plugins. With `personal`, it also returns 403 while the  installation turns off personal plugins. A portal plugin also needs plugin deletion on. A plugin with `system` set to true is installation-wide. Only a standalone installation can  delete it, from every portal. Elsewhere the call returns 403. The call cannot be undone. It deletes the stored  state and settings of the plugin. For a portal plugin, it also removes its domains from the portal Content  Security Policy. Uploading the package again with `POST api/2.0/settings/webplugins` restores the plugin without  its old settings. If no plugin has this name or its files are missing, the call returns 404. A repeated call  also returns 404.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
         * @summary Delete a web plugin
         * @param {string} name The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`.
         * @param {boolean} [personal] Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-web-plugin/
         */
        async deleteWebPlugin(name: string, personal?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteWebPlugin(name, personal, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.deleteWebPlugin']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the personal web plugins that the members of the portal installed for themselves. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. The call is read-only. The list includes  plugins hidden by a portal plugin, and the plugins kept while the installation turns off personal plugins. It  also includes the  plugins of deleted members. It is empty when the installation keeps no storage for personal plugins. The plugins  come without the `settings` field. The `enabled` field is the state stored for the member. A plugin hidden by a  portal plugin keeps that state but does not run. The list is ordered by `name`, then by the member\'s ID. The  call pages with `startIndex` and `count`, up to 100 plugins a page. The response gives the number of all the  members\' plugins in `total`. If `count` or `startIndex` is out of its range, the call returns 400. After a portal restore,  the list can miss the restored plugins for up to an hour. An upload of a new personal  plugin is refused once its member holds 10 by default. To switch a plugin off for its member, use  `PUT api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.
         * @summary List members\' web plugins
         * @param {number} [count] How many plugins one page may hold. The maximum is also the default.
         * @param {number} [startIndex] How many plugins to skip before the page begins, in the order of the list. Advance it by `count` to read the  next page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMembersWebPlugins operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-members-web-plugins/
         */
        async getMembersWebPlugins(count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MemberWebPluginArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getMembersWebPlugins(count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.getMembersWebPlugins']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one web plugin by its manifest name. Without `personal`, the call searches the portal plugins,  including the installation-wide ones. With `personal` set to true, it searches only the caller\'s personal  plugins. Take the name from the `name` field of `GET api/2.0/settings/webplugins`. The call ignores the case of  the name. Any signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets  403 while the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is  read-only, except that it switches off a plugin whose stored settings cannot be decrypted. The response  includes the `enabled` state and the `settings` stored for the plugin. If no  plugin has this name, the call returns 404. To change the state of the plugin, use  `PUT api/2.0/settings/webplugins/{name}`.
         * @summary Get a web plugin by name
         * @param {string} name The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`.
         * @param {boolean} [personal] Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugin/
         */
        async getWebPlugin(name: string, personal?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebPluginWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWebPlugin(name, personal, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.getWebPlugin']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the web plugins available to the caller. The installation-wide plugins come first, then the portal  plugins, then the caller\'s personal plugins. The list leaves out a portal plugin with the name of an  installation-wide plugin. It also leaves out a personal plugin whose `name` or `pluginName` a plugin above uses.  With `personal` set to true, the call returns only the caller\'s personal plugins, the hidden ones included. Any  signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets 403 while  the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is read-only, except that it  switches off a plugin whose stored settings cannot be decrypted. Without `personal`, it refreshes the caller\'s  personal Content Security Policy. It also sets or clears the `asc_personal_csp` cookie that  `GET api/2.0/security/csp` reads. Each entry includes the `enabled` state and the `settings` stored for the  plugin. The `personal` field marks the caller\'s own. With `enabled` set, the call returns only the plugins in  that state. An empty list means that there are no plugins of this kind. The list has no paging. It holds at most 100  portal and installation-wide plugins by default. To get one plugin, use  `GET api/2.0/settings/webplugins/{name}`.
         * @summary Get web plugins
         * @param {boolean} [enabled] Which plugins are kept: `true` the ones switched on, `false` the ones switched off. Omitting it lists every  installed plugin whatever its state.
         * @param {boolean} [personal] Whether to list the calling user\'s personal plugins alone instead of every plugin available to the caller.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebPlugins operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugins/
         */
        async getWebPlugins(enabled?: boolean, personal?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebPluginArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWebPlugins(enabled, personal, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.getWebPlugins']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Reloads a web plugin whose files someone replaced in storage without an upload. For example, a deployment can  put a new version of an installation-wide plugin in storage. Take the name from the `name` field of  `GET api/2.0/settings/webplugins`. The call ignores the case of the name. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the installation turns  off web plugins, the call also returns 403. The call compares the version it serves with the `version` of the  manifest in storage. The server reloads the plugin list if they differ or the plugin appeared or disappeared.  For an installation-wide plugin, it reloads the list of every portal. The call changes data only then, so you  can repeat it. It does not change the stored state, the settings, or the portal Content Security Policy. After a  reload, the members of this portal get their personal policy computed anew. The call does not check personal  plugins. The call returns the plugin as the portal serves it after the check. If no plugin  has this name after the check, the call returns 404. To install a new version, use  `POST api/2.0/settings/webplugins`.
         * @summary Refresh a web plugin
         * @param {string} name The plugin to check, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`. It is neither  the localized display name nor the JavaScript object name in `pluginName`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for refreshWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/refresh-web-plugin/
         */
        async refreshWebPlugin(name: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebPluginWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.refreshWebPlugin(name, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.refreshWebPlugin']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Switches a personal web plugin of a member on or off for that member. Take the member from `createBy` and the  name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403  while the installation turns off web plugins. It works on the plugins of every member, the owner included. The  call changes data, and you can repeat it with the same body. A call that keeps the state changes nothing.  The call ignores the case of the name. It keeps the settings the member saved. The member can switch the  plugin on again. A member who is not a DocSpace admin cannot while the portal limits developer tools to  administrators. Nor can a guest, or anyone while the installation turns off personal plugins. The call returns 400 if `userId` is not a valid GUID or the body  cannot be read. It returns 404 if the member has no plugin with this name. To remove the plugin, use  `DELETE api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.  The call returns 409 while another change of the member\'s personal plugins is still running.
         * @summary Switch a member\'s web plugin
         * @param {string} userId The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin.
         * @param {string} name The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`.
         * @param {SetMemberWebPluginRequest} setMemberWebPluginRequest The state the plugin is to have for the member.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setMemberWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-member-web-plugin/
         */
        async setMemberWebPlugin(userId: string, name: string, setMemberWebPluginRequest: SetMemberWebPluginRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MemberWebPluginWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setMemberWebPlugin(userId, name, setMemberWebPluginRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.setMemberWebPlugin']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Switches an installed web plugin on or off and saves its settings string. Without `personal`, it changes a  portal plugin. With `personal` set to true, it changes one of the caller\'s personal plugins. Take the name, in  any case, from the `name` field of `GET api/2.0/settings/webplugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `personal` set to true,  any signed-in user can call it, except a guest. A guest gets 403. The call also returns 403 while the  installation turns off web plugins. With `personal`, it also returns 403 while the installation turns off  personal plugins. While the portal limits developer tools to DocSpace admins, other callers can only switch a  personal plugin off. A call with `enabled` true or with other settings returns 403.  The call changes data. The body replaces the stored state and settings, so you can repeat the  call with the same body. Switching a portal plugin on adds its manifest domains to the portal Content Security Policy. Switching it  off removes them. Switching a plugin on can add domains that make a policy header too large. Then the call  returns 403 and changes nothing. A concurrent portal policy change can still give 403 after the switch. A  personal switch-on still succeeds when the check fails or a concurrent change overtakes it. The caller\'s pages  then get the portal header. A personal plugin keeps its state for the caller alone. The call returns  400 if the body has no `settings` or `settings` is too long. If no plugin has this name, the call returns 404. To install a plugin, use  `POST api/2.0/settings/webplugins`.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
         * @summary Update a web plugin
         * @param {string} name The plugin to change, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`, so it cannot be read off the interface.
         * @param {WebPluginRequest} webPluginRequest The whole state the plugin is to have afterwards. It replaces what was stored instead of merging into it, so  both the enabled flag and the settings have to be sent every time.
         * @param {boolean} [personal] Whether the plugin to change is the calling user\'s personal plugin rather than a plugin of the portal.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-web-plugin/
         */
        async updateWebPlugin(name: string, webPluginRequest: WebPluginRequest, personal?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateWebPlugin(name, webPluginRequest, personal, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebpluginsApi.updateWebPlugin']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * WebpluginsApi - factory interface
 * @export
 */
export const WebpluginsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = WebpluginsApiFp(configuration)
    return {
        /**
         * Installs a web plugin from an uploaded package and switches it on. Without `personal`, the plugin serves the  portal. With `personal` set to true, it serves the caller alone. Send a `.zip` archive with `config.json` and  `plugin.js` as `multipart/form-data`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. With `personal` set to true, any signed-in user can call it, except  a guest. A guest gets 403. The call also returns 403 while the installation turns off web plugins or their  upload. With `personal`, it also returns 403 while the installation turns off personal plugins. While the portal  limits developer tools to DocSpace admins, a personal upload by any other caller returns 403 too. The personal  plugins installed before keep working, and their owner can only switch them off or delete them. With `system` set to true, a  standalone installation installs an installation-wide plugin. Elsewhere `system` returns 403. An installation-wide  upload returns 400 while a portal plugin of any portal has its `name` or `pluginName`. A package that keeps  the `name` and `pluginName` of an installed installation-wide plugin is accepted. The check skips a portal whose  plugins cannot be read. It also misses a portal plugin uploaded at the same time. With both `system`  and `personal`, the call returns 400. The call changes data and can be repeated. A package with an installed  name replaces its files and keeps its settings. A portal plugin\'s domains go into the portal Content Security  Policy. A personal plugin\'s domains apply to the caller\'s pages only. Domains that would make the header too large  return 403. The call then changes nothing. A concurrent portal policy change can still give 403 after the  install. A personal upload still succeeds when the check fails or a concurrent change overtakes it. The  caller\'s pages then get the portal header. A personal  plugin whose `cspDomains` lists an invalid address or is too long returns 400. A bad package or manifest returns 400. A `pluginName` that another portal or installation-wide  plugin uses also returns 400. For a personal plugin, so does one that another personal plugin of the caller  uses. A personal plugin with the `name` of a portal plugin returns 400 too. A new plugin returns 400 at 100  portal plugins or 10 personal ones by default. A request that carries the session cookie or Basic credentials must come  from a portal page. Otherwise the call returns 403. A script uses a Bearer token or an API key without the  session cookie.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.  A failure after the upload started to store the package returns 500. The plugin may or may not be installed  then, and the call can be repeated.
         * @summary Add a web plugin
         * @param {WebpluginsApiAddWebPluginFromFileRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for addWebPluginFromFile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-web-plugin-from-file/
         * @throws {RequiredError}
         */
        addWebPluginFromFile(requestParameters: WebpluginsApiAddWebPluginFromFileRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebPluginWrapper> {
            return localVarFp.addWebPluginFromFile(requestParameters.system, requestParameters.personal, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a personal web plugin of a member together with the files of its package. Take the member from  `createBy` and the name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. It works on the plugins of every member, the  owner included. It also works while the installation forbids deleting the portal\'s own plugins. The call ignores  the case of the name. The call cannot be undone. It also deletes the state and the settings the member stored for the plugin. The call returns 400 if  `userId` is not a valid GUID. It returns 404 if the member has no plugin with this name. A repeated call  returns 404 too.  The call returns 409 while another change of the member\'s personal plugins is still running.
         * @summary Delete a member\'s web plugin
         * @param {WebpluginsApiDeleteMemberWebPluginRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteMemberWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-web-plugin/
         * @throws {RequiredError}
         */
        deleteMemberWebPlugin(requestParameters: WebpluginsApiDeleteMemberWebPluginRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteMemberWebPlugin(requestParameters.userId, requestParameters.name, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a web plugin together with the files of its package. Without `personal`, it deletes a portal plugin.  With `personal` set to true, it deletes one of the caller\'s personal plugins. A portal plugin of the same name  stays installed. Take the name, in any case, from the `name` field of `GET api/2.0/settings/webplugins`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. With `personal` set to true, any signed-in user can call it, except a guest. A guest gets 403. The call  also returns 403 while the installation turns off web plugins. With `personal`, it also returns 403 while the  installation turns off personal plugins. A portal plugin also needs plugin deletion on. A plugin with `system` set to true is installation-wide. Only a standalone installation can  delete it, from every portal. Elsewhere the call returns 403. The call cannot be undone. It deletes the stored  state and settings of the plugin. For a portal plugin, it also removes its domains from the portal Content  Security Policy. Uploading the package again with `POST api/2.0/settings/webplugins` restores the plugin without  its old settings. If no plugin has this name or its files are missing, the call returns 404. A repeated call  also returns 404.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
         * @summary Delete a web plugin
         * @param {WebpluginsApiDeleteWebPluginRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-web-plugin/
         * @throws {RequiredError}
         */
        deleteWebPlugin(requestParameters: WebpluginsApiDeleteWebPluginRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteWebPlugin(requestParameters.name, requestParameters.personal, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the personal web plugins that the members of the portal installed for themselves. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. The call is read-only. The list includes  plugins hidden by a portal plugin, and the plugins kept while the installation turns off personal plugins. It  also includes the  plugins of deleted members. It is empty when the installation keeps no storage for personal plugins. The plugins  come without the `settings` field. The `enabled` field is the state stored for the member. A plugin hidden by a  portal plugin keeps that state but does not run. The list is ordered by `name`, then by the member\'s ID. The  call pages with `startIndex` and `count`, up to 100 plugins a page. The response gives the number of all the  members\' plugins in `total`. If `count` or `startIndex` is out of its range, the call returns 400. After a portal restore,  the list can miss the restored plugins for up to an hour. An upload of a new personal  plugin is refused once its member holds 10 by default. To switch a plugin off for its member, use  `PUT api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.
         * @summary List members\' web plugins
         * @param {WebpluginsApiGetMembersWebPluginsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getMembersWebPlugins operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-members-web-plugins/
         * @throws {RequiredError}
         */
        getMembersWebPlugins(requestParameters: WebpluginsApiGetMembersWebPluginsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<MemberWebPluginArrayWrapper> {
            return localVarFp.getMembersWebPlugins(requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one web plugin by its manifest name. Without `personal`, the call searches the portal plugins,  including the installation-wide ones. With `personal` set to true, it searches only the caller\'s personal  plugins. Take the name from the `name` field of `GET api/2.0/settings/webplugins`. The call ignores the case of  the name. Any signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets  403 while the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is  read-only, except that it switches off a plugin whose stored settings cannot be decrypted. The response  includes the `enabled` state and the `settings` stored for the plugin. If no  plugin has this name, the call returns 404. To change the state of the plugin, use  `PUT api/2.0/settings/webplugins/{name}`.
         * @summary Get a web plugin by name
         * @param {WebpluginsApiGetWebPluginRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugin/
         * @throws {RequiredError}
         */
        getWebPlugin(requestParameters: WebpluginsApiGetWebPluginRequest, options?: RawAxiosRequestConfig): AxiosPromise<WebPluginWrapper> {
            return localVarFp.getWebPlugin(requestParameters.name, requestParameters.personal, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the web plugins available to the caller. The installation-wide plugins come first, then the portal  plugins, then the caller\'s personal plugins. The list leaves out a portal plugin with the name of an  installation-wide plugin. It also leaves out a personal plugin whose `name` or `pluginName` a plugin above uses.  With `personal` set to true, the call returns only the caller\'s personal plugins, the hidden ones included. Any  signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets 403 while  the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is read-only, except that it  switches off a plugin whose stored settings cannot be decrypted. Without `personal`, it refreshes the caller\'s  personal Content Security Policy. It also sets or clears the `asc_personal_csp` cookie that  `GET api/2.0/security/csp` reads. Each entry includes the `enabled` state and the `settings` stored for the  plugin. The `personal` field marks the caller\'s own. With `enabled` set, the call returns only the plugins in  that state. An empty list means that there are no plugins of this kind. The list has no paging. It holds at most 100  portal and installation-wide plugins by default. To get one plugin, use  `GET api/2.0/settings/webplugins/{name}`.
         * @summary Get web plugins
         * @param {WebpluginsApiGetWebPluginsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getWebPlugins operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-web-plugins/
         * @throws {RequiredError}
         */
        getWebPlugins(requestParameters: WebpluginsApiGetWebPluginsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebPluginArrayWrapper> {
            return localVarFp.getWebPlugins(requestParameters.enabled, requestParameters.personal, options).then((request) => request(axios, basePath));
        },
        /**
         * Reloads a web plugin whose files someone replaced in storage without an upload. For example, a deployment can  put a new version of an installation-wide plugin in storage. Take the name from the `name` field of  `GET api/2.0/settings/webplugins`. The call ignores the case of the name. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the installation turns  off web plugins, the call also returns 403. The call compares the version it serves with the `version` of the  manifest in storage. The server reloads the plugin list if they differ or the plugin appeared or disappeared.  For an installation-wide plugin, it reloads the list of every portal. The call changes data only then, so you  can repeat it. It does not change the stored state, the settings, or the portal Content Security Policy. After a  reload, the members of this portal get their personal policy computed anew. The call does not check personal  plugins. The call returns the plugin as the portal serves it after the check. If no plugin  has this name after the check, the call returns 404. To install a new version, use  `POST api/2.0/settings/webplugins`.
         * @summary Refresh a web plugin
         * @param {WebpluginsApiRefreshWebPluginRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for refreshWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/refresh-web-plugin/
         * @throws {RequiredError}
         */
        refreshWebPlugin(requestParameters: WebpluginsApiRefreshWebPluginRequest, options?: RawAxiosRequestConfig): AxiosPromise<WebPluginWrapper> {
            return localVarFp.refreshWebPlugin(requestParameters.name, options).then((request) => request(axios, basePath));
        },
        /**
         * Switches a personal web plugin of a member on or off for that member. Take the member from `createBy` and the  name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403  while the installation turns off web plugins. It works on the plugins of every member, the owner included. The  call changes data, and you can repeat it with the same body. A call that keeps the state changes nothing.  The call ignores the case of the name. It keeps the settings the member saved. The member can switch the  plugin on again. A member who is not a DocSpace admin cannot while the portal limits developer tools to  administrators. Nor can a guest, or anyone while the installation turns off personal plugins. The call returns 400 if `userId` is not a valid GUID or the body  cannot be read. It returns 404 if the member has no plugin with this name. To remove the plugin, use  `DELETE api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.  The call returns 409 while another change of the member\'s personal plugins is still running.
         * @summary Switch a member\'s web plugin
         * @param {WebpluginsApiSetMemberWebPluginRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setMemberWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-member-web-plugin/
         * @throws {RequiredError}
         */
        setMemberWebPlugin(requestParameters: WebpluginsApiSetMemberWebPluginRequest, options?: RawAxiosRequestConfig): AxiosPromise<MemberWebPluginWrapper> {
            return localVarFp.setMemberWebPlugin(requestParameters.userId, requestParameters.name, requestParameters.setMemberWebPluginRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Switches an installed web plugin on or off and saves its settings string. Without `personal`, it changes a  portal plugin. With `personal` set to true, it changes one of the caller\'s personal plugins. Take the name, in  any case, from the `name` field of `GET api/2.0/settings/webplugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `personal` set to true,  any signed-in user can call it, except a guest. A guest gets 403. The call also returns 403 while the  installation turns off web plugins. With `personal`, it also returns 403 while the installation turns off  personal plugins. While the portal limits developer tools to DocSpace admins, other callers can only switch a  personal plugin off. A call with `enabled` true or with other settings returns 403.  The call changes data. The body replaces the stored state and settings, so you can repeat the  call with the same body. Switching a portal plugin on adds its manifest domains to the portal Content Security Policy. Switching it  off removes them. Switching a plugin on can add domains that make a policy header too large. Then the call  returns 403 and changes nothing. A concurrent portal policy change can still give 403 after the switch. A  personal switch-on still succeeds when the check fails or a concurrent change overtakes it. The caller\'s pages  then get the portal header. A personal plugin keeps its state for the caller alone. The call returns  400 if the body has no `settings` or `settings` is too long. If no plugin has this name, the call returns 404. To install a plugin, use  `POST api/2.0/settings/webplugins`.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
         * @summary Update a web plugin
         * @param {WebpluginsApiUpdateWebPluginRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateWebPlugin operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-web-plugin/
         * @throws {RequiredError}
         */
        updateWebPlugin(requestParameters: WebpluginsApiUpdateWebPluginRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.updateWebPlugin(requestParameters.name, requestParameters.webPluginRequest, requestParameters.personal, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for addWebPluginFromFile operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiAddWebPluginFromFileRequest
 */
export interface WebpluginsApiAddWebPluginFromFileRequest {
    /**
     * Whether the plugin is installed for every portal of the installation rather than only this one. An  installation-wide plugin hides a portal plugin that carries the same name.
     * @type {boolean}
     * @memberof WebpluginsApiAddWebPluginFromFile
     */
    readonly system?: boolean

    /**
     * Whether the plugin is installed for the calling user alone rather than for the portal.
     * @type {boolean}
     * @memberof WebpluginsApiAddWebPluginFromFile
     */
    readonly personal?: boolean
}

/**
 * Request parameters for deleteMemberWebPlugin operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiDeleteMemberWebPluginRequest
 */
export interface WebpluginsApiDeleteMemberWebPluginRequest {
    /**
     * The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin.
     * @type {string}
     * @memberof WebpluginsApiDeleteMemberWebPlugin
     */
    readonly userId: string

    /**
     * The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`.
     * @type {string}
     * @memberof WebpluginsApiDeleteMemberWebPlugin
     */
    readonly name: string
}

/**
 * Request parameters for deleteWebPlugin operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiDeleteWebPluginRequest
 */
export interface WebpluginsApiDeleteWebPluginRequest {
    /**
     * The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`.
     * @type {string}
     * @memberof WebpluginsApiDeleteWebPlugin
     */
    readonly name: string

    /**
     * Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal.
     * @type {boolean}
     * @memberof WebpluginsApiDeleteWebPlugin
     */
    readonly personal?: boolean
}

/**
 * Request parameters for getMembersWebPlugins operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiGetMembersWebPluginsRequest
 */
export interface WebpluginsApiGetMembersWebPluginsRequest {
    /**
     * How many plugins one page may hold. The maximum is also the default.
     * @type {number}
     * @memberof WebpluginsApiGetMembersWebPlugins
     */
    readonly count?: number

    /**
     * How many plugins to skip before the page begins, in the order of the list. Advance it by `count` to read the  next page.
     * @type {number}
     * @memberof WebpluginsApiGetMembersWebPlugins
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getWebPlugin operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiGetWebPluginRequest
 */
export interface WebpluginsApiGetWebPluginRequest {
    /**
     * The plugin to act on, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`.
     * @type {string}
     * @memberof WebpluginsApiGetWebPlugin
     */
    readonly name: string

    /**
     * Whether the plugin addressed is the calling user\'s personal plugin rather than a plugin of the portal.
     * @type {boolean}
     * @memberof WebpluginsApiGetWebPlugin
     */
    readonly personal?: boolean
}

/**
 * Request parameters for getWebPlugins operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiGetWebPluginsRequest
 */
export interface WebpluginsApiGetWebPluginsRequest {
    /**
     * Which plugins are kept: `true` the ones switched on, `false` the ones switched off. Omitting it lists every  installed plugin whatever its state.
     * @type {boolean}
     * @memberof WebpluginsApiGetWebPlugins
     */
    readonly enabled?: boolean

    /**
     * Whether to list the calling user\'s personal plugins alone instead of every plugin available to the caller.
     * @type {boolean}
     * @memberof WebpluginsApiGetWebPlugins
     */
    readonly personal?: boolean
}

/**
 * Request parameters for refreshWebPlugin operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiRefreshWebPluginRequest
 */
export interface WebpluginsApiRefreshWebPluginRequest {
    /**
     * The plugin to check, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`. It is neither  the localized display name nor the JavaScript object name in `pluginName`.
     * @type {string}
     * @memberof WebpluginsApiRefreshWebPlugin
     */
    readonly name: string
}

/**
 * Request parameters for setMemberWebPlugin operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiSetMemberWebPluginRequest
 */
export interface WebpluginsApiSetMemberWebPluginRequest {
    /**
     * The member who installed the plugin for themselves: the `id` of the `createBy` object that  `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin.
     * @type {string}
     * @memberof WebpluginsApiSetMemberWebPlugin
     */
    readonly userId: string

    /**
     * The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`.
     * @type {string}
     * @memberof WebpluginsApiSetMemberWebPlugin
     */
    readonly name: string

    /**
     * The state the plugin is to have for the member.
     * @type {SetMemberWebPluginRequest}
     * @memberof WebpluginsApiSetMemberWebPlugin
     */
    readonly setMemberWebPluginRequest: SetMemberWebPluginRequest
}

/**
 * Request parameters for updateWebPlugin operation in WebpluginsApi.
 * @export
 * @interface WebpluginsApiUpdateWebPluginRequest
 */
export interface WebpluginsApiUpdateWebPluginRequest {
    /**
     * The plugin to change, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched  without regard to case. It is neither the localized display name nor the JavaScript object name in  `pluginName`, so it cannot be read off the interface.
     * @type {string}
     * @memberof WebpluginsApiUpdateWebPlugin
     */
    readonly name: string

    /**
     * The whole state the plugin is to have afterwards. It replaces what was stored instead of merging into it, so  both the enabled flag and the settings have to be sent every time.
     * @type {WebPluginRequest}
     * @memberof WebpluginsApiUpdateWebPlugin
     */
    readonly webPluginRequest: WebPluginRequest

    /**
     * Whether the plugin to change is the calling user\'s personal plugin rather than a plugin of the portal.
     * @type {boolean}
     * @memberof WebpluginsApiUpdateWebPlugin
     */
    readonly personal?: boolean
}

/**
 * WebpluginsApi - object-oriented interface
 * @export
 * @class WebpluginsApi
 * @extends {BaseAPI}
 */
export class WebpluginsApi extends BaseAPI {
    /**
     * Installs a web plugin from an uploaded package and switches it on. Without `personal`, the plugin serves the  portal. With `personal` set to true, it serves the caller alone. Send a `.zip` archive with `config.json` and  `plugin.js` as `multipart/form-data`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. With `personal` set to true, any signed-in user can call it, except  a guest. A guest gets 403. The call also returns 403 while the installation turns off web plugins or their  upload. With `personal`, it also returns 403 while the installation turns off personal plugins. While the portal  limits developer tools to DocSpace admins, a personal upload by any other caller returns 403 too. The personal  plugins installed before keep working, and their owner can only switch them off or delete them. With `system` set to true, a  standalone installation installs an installation-wide plugin. Elsewhere `system` returns 403. An installation-wide  upload returns 400 while a portal plugin of any portal has its `name` or `pluginName`. A package that keeps  the `name` and `pluginName` of an installed installation-wide plugin is accepted. The check skips a portal whose  plugins cannot be read. It also misses a portal plugin uploaded at the same time. With both `system`  and `personal`, the call returns 400. The call changes data and can be repeated. A package with an installed  name replaces its files and keeps its settings. A portal plugin\'s domains go into the portal Content Security  Policy. A personal plugin\'s domains apply to the caller\'s pages only. Domains that would make the header too large  return 403. The call then changes nothing. A concurrent portal policy change can still give 403 after the  install. A personal upload still succeeds when the check fails or a concurrent change overtakes it. The  caller\'s pages then get the portal header. A personal  plugin whose `cspDomains` lists an invalid address or is too long returns 400. A bad package or manifest returns 400. A `pluginName` that another portal or installation-wide  plugin uses also returns 400. For a personal plugin, so does one that another personal plugin of the caller  uses. A personal plugin with the `name` of a portal plugin returns 400 too. A new plugin returns 400 at 100  portal plugins or 10 personal ones by default. A request that carries the session cookie or Basic credentials must come  from a portal page. Otherwise the call returns 403. A script uses a Bearer token or an API key without the  session cookie.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.  A failure after the upload started to store the package returns 500. The plugin may or may not be installed  then, and the call can be repeated.
     * @summary Add a web plugin
     * @param {SettingsWebpluginsApiAddWebPluginFromFileRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public addWebPluginFromFile(requestParameters: WebpluginsApiAddWebPluginFromFileRequest = {}, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).addWebPluginFromFile(requestParameters.system, requestParameters.personal, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a personal web plugin of a member together with the files of its package. Take the member from  `createBy` and the name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. It works on the plugins of every member, the  owner included. It also works while the installation forbids deleting the portal\'s own plugins. The call ignores  the case of the name. The call cannot be undone. It also deletes the state and the settings the member stored for the plugin. The call returns 400 if  `userId` is not a valid GUID. It returns 404 if the member has no plugin with this name. A repeated call  returns 404 too.  The call returns 409 while another change of the member\'s personal plugins is still running.
     * @summary Delete a member\'s web plugin
     * @param {SettingsWebpluginsApiDeleteMemberWebPluginRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public deleteMemberWebPlugin(requestParameters: WebpluginsApiDeleteMemberWebPluginRequest, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).deleteMemberWebPlugin(requestParameters.userId, requestParameters.name, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a web plugin together with the files of its package. Without `personal`, it deletes a portal plugin.  With `personal` set to true, it deletes one of the caller\'s personal plugins. A portal plugin of the same name  stays installed. Take the name, in any case, from the `name` field of `GET api/2.0/settings/webplugins`.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get  403. With `personal` set to true, any signed-in user can call it, except a guest. A guest gets 403. The call  also returns 403 while the installation turns off web plugins. With `personal`, it also returns 403 while the  installation turns off personal plugins. A portal plugin also needs plugin deletion on. A plugin with `system` set to true is installation-wide. Only a standalone installation can  delete it, from every portal. Elsewhere the call returns 403. The call cannot be undone. It deletes the stored  state and settings of the plugin. For a portal plugin, it also removes its domains from the portal Content  Security Policy. Uploading the package again with `POST api/2.0/settings/webplugins` restores the plugin without  its old settings. If no plugin has this name or its files are missing, the call returns 404. A repeated call  also returns 404.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
     * @summary Delete a web plugin
     * @param {SettingsWebpluginsApiDeleteWebPluginRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public deleteWebPlugin(requestParameters: WebpluginsApiDeleteWebPluginRequest, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).deleteWebPlugin(requestParameters.name, requestParameters.personal, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the personal web plugins that the members of the portal installed for themselves. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  also returns 403 while the installation turns off web plugins. The call is read-only. The list includes  plugins hidden by a portal plugin, and the plugins kept while the installation turns off personal plugins. It  also includes the  plugins of deleted members. It is empty when the installation keeps no storage for personal plugins. The plugins  come without the `settings` field. The `enabled` field is the state stored for the member. A plugin hidden by a  portal plugin keeps that state but does not run. The list is ordered by `name`, then by the member\'s ID. The  call pages with `startIndex` and `count`, up to 100 plugins a page. The response gives the number of all the  members\' plugins in `total`. If `count` or `startIndex` is out of its range, the call returns 400. After a portal restore,  the list can miss the restored plugins for up to an hour. An upload of a new personal  plugin is refused once its member holds 10 by default. To switch a plugin off for its member, use  `PUT api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.
     * @summary List members\' web plugins
     * @param {SettingsWebpluginsApiGetMembersWebPluginsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public getMembersWebPlugins(requestParameters: WebpluginsApiGetMembersWebPluginsRequest = {}, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).getMembersWebPlugins(requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one web plugin by its manifest name. Without `personal`, the call searches the portal plugins,  including the installation-wide ones. With `personal` set to true, it searches only the caller\'s personal  plugins. Take the name from the `name` field of `GET api/2.0/settings/webplugins`. The call ignores the case of  the name. Any signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets  403 while the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is  read-only, except that it switches off a plugin whose stored settings cannot be decrypted. The response  includes the `enabled` state and the `settings` stored for the plugin. If no  plugin has this name, the call returns 404. To change the state of the plugin, use  `PUT api/2.0/settings/webplugins/{name}`.
     * @summary Get a web plugin by name
     * @param {SettingsWebpluginsApiGetWebPluginRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public getWebPlugin(requestParameters: WebpluginsApiGetWebPluginRequest, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).getWebPlugin(requestParameters.name, requestParameters.personal, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the web plugins available to the caller. The installation-wide plugins come first, then the portal  plugins, then the caller\'s personal plugins. The list leaves out a portal plugin with the name of an  installation-wide plugin. It also leaves out a personal plugin whose `name` or `pluginName` a plugin above uses.  With `personal` set to true, the call returns only the caller\'s personal plugins, the hidden ones included. Any  signed-in user can call it. With `personal`, a guest gets 403. With `personal`, every caller also gets 403 while  the installation turns off personal plugins. If the installation turns off web plugins, the call returns 403. The call is read-only, except that it  switches off a plugin whose stored settings cannot be decrypted. Without `personal`, it refreshes the caller\'s  personal Content Security Policy. It also sets or clears the `asc_personal_csp` cookie that  `GET api/2.0/security/csp` reads. Each entry includes the `enabled` state and the `settings` stored for the  plugin. The `personal` field marks the caller\'s own. With `enabled` set, the call returns only the plugins in  that state. An empty list means that there are no plugins of this kind. The list has no paging. It holds at most 100  portal and installation-wide plugins by default. To get one plugin, use  `GET api/2.0/settings/webplugins/{name}`.
     * @summary Get web plugins
     * @param {SettingsWebpluginsApiGetWebPluginsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public getWebPlugins(requestParameters: WebpluginsApiGetWebPluginsRequest = {}, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).getWebPlugins(requestParameters.enabled, requestParameters.personal, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Reloads a web plugin whose files someone replaced in storage without an upload. For example, a deployment can  put a new version of an installation-wide plugin in storage. Take the name from the `name` field of  `GET api/2.0/settings/webplugins`. The call ignores the case of the name. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. If the installation turns  off web plugins, the call also returns 403. The call compares the version it serves with the `version` of the  manifest in storage. The server reloads the plugin list if they differ or the plugin appeared or disappeared.  For an installation-wide plugin, it reloads the list of every portal. The call changes data only then, so you  can repeat it. It does not change the stored state, the settings, or the portal Content Security Policy. After a  reload, the members of this portal get their personal policy computed anew. The call does not check personal  plugins. The call returns the plugin as the portal serves it after the check. If no plugin  has this name after the check, the call returns 404. To install a new version, use  `POST api/2.0/settings/webplugins`.
     * @summary Refresh a web plugin
     * @param {SettingsWebpluginsApiRefreshWebPluginRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public refreshWebPlugin(requestParameters: WebpluginsApiRefreshWebPluginRequest, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).refreshWebPlugin(requestParameters.name, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Switches a personal web plugin of a member on or off for that member. Take the member from `createBy` and the  name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403  while the installation turns off web plugins. It works on the plugins of every member, the owner included. The  call changes data, and you can repeat it with the same body. A call that keeps the state changes nothing.  The call ignores the case of the name. It keeps the settings the member saved. The member can switch the  plugin on again. A member who is not a DocSpace admin cannot while the portal limits developer tools to  administrators. Nor can a guest, or anyone while the installation turns off personal plugins. The call returns 400 if `userId` is not a valid GUID or the body  cannot be read. It returns 404 if the member has no plugin with this name. To remove the plugin, use  `DELETE api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`.  The call returns 409 while another change of the member\'s personal plugins is still running.
     * @summary Switch a member\'s web plugin
     * @param {SettingsWebpluginsApiSetMemberWebPluginRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public setMemberWebPlugin(requestParameters: WebpluginsApiSetMemberWebPluginRequest, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).setMemberWebPlugin(requestParameters.userId, requestParameters.name, requestParameters.setMemberWebPluginRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Switches an installed web plugin on or off and saves its settings string. Without `personal`, it changes a  portal plugin. With `personal` set to true, it changes one of the caller\'s personal plugins. Take the name, in  any case, from the `name` field of `GET api/2.0/settings/webplugins`. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `personal` set to true,  any signed-in user can call it, except a guest. A guest gets 403. The call also returns 403 while the  installation turns off web plugins. With `personal`, it also returns 403 while the installation turns off  personal plugins. While the portal limits developer tools to DocSpace admins, other callers can only switch a  personal plugin off. A call with `enabled` true or with other settings returns 403.  The call changes data. The body replaces the stored state and settings, so you can repeat the  call with the same body. Switching a portal plugin on adds its manifest domains to the portal Content Security Policy. Switching it  off removes them. Switching a plugin on can add domains that make a policy header too large. Then the call  returns 403 and changes nothing. A concurrent portal policy change can still give 403 after the switch. A  personal switch-on still succeeds when the check fails or a concurrent change overtakes it. The caller\'s pages  then get the portal header. A personal plugin keeps its state for the caller alone. The call returns  400 if the body has no `settings` or `settings` is too long. If no plugin has this name, the call returns 404. To install a plugin, use  `POST api/2.0/settings/webplugins`.  With `personal`, the call returns 409 while another change of the caller\'s personal plugins is still running.
     * @summary Update a web plugin
     * @param {SettingsWebpluginsApiUpdateWebPluginRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebpluginsApi
     */
    public updateWebPlugin(requestParameters: WebpluginsApiUpdateWebPluginRequest, options?: RawAxiosRequestConfig) {
        return WebpluginsApiFp(this.configuration).updateWebPlugin(requestParameters.name, requestParameters.webPluginRequest, requestParameters.personal, options).then((request) => request(this.axios, this.basePath));
    }
}

