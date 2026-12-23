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
import type { AiErrorResponse } from '../../models';
// @ts-ignore
import type { AiSettingsGetDocumentAgent200Response } from '../../models';
// @ts-ignore
import type { AiSettingsGetPluginAgent200Response } from '../../models';
// @ts-ignore
import type { AiSettingsSetDocumentAgent200Response } from '../../models';
// @ts-ignore
import type { AiSettingsWrapper } from '../../models';
// @ts-ignore
import type { AiToolPermissionModeWrapper } from '../../models';
// @ts-ignore
import type { AiUserSettingsWrapper } from '../../models';
// @ts-ignore
import type { AiVectorizationSettingsWrapper } from '../../models';
/**
 * SettingsApi - axios parameter creator
 * @export
 */
export const SettingsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Reports the portal\'s AI configuration and whether AI is usable at all, which is the first call a client makes before offering any AI feature. It takes no parameters and is proxied unchanged to the DocSpace AI service, so the answer is that service\'s settings payload. Among other things it says whether the portal runs on the central AI gateway, which decides whether provider profiles can be edited here at all. This is a read-only operation.
         * @summary Get AI settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGet operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get/
         */
        aiSettingsGet: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/ai/config`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the portal\'s document agent settings, as the Document Agent tab of the portal settings shows them: `enabled` (whether the `document_agent` tool is offered to the chat), `profileId` (the model profile its tasks run on, null for the chat\'s own model), `reasoning` (`default` for the model\'s own default, else `off`, `low`, `medium`, `high`, `max`), `maxToolCalls` and `maxFileBytes` (the limits of one task, at most the agent\'s own ceilings of 150 and 32 MiB), `taskLog` (whether every task leaves its full log as a file) and `taskLogFolderId` (where the logs go, null for next to the task\'s results). The settings are kept by the DocSpace AI service and proxied from it; a portal that never saved any gets the defaults, and a profile or a log folder that no longer exists comes back as null. Any member of the portal may read them, a guest may not.
         * @summary Get the document agent settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetDocumentAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-document-agent/
         */
        aiSettingsGetDocumentAgent: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/ai/document-agent/settings`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Reports whether the calling user can have a plugin built in the chat: `available` is true when the installation configures a plugin agent with its plugin skill and switches plugins and their upload on, and the caller is the portal owner or a DocSpace admin, who installs for the portal, or any other member but a Guest when the installation switches personal plugins on too and the portal does not limit the developer tools to admins, who installs for themselves alone. It is the same condition under which the chat offers the model its `plugin_agent` and `install_plugin` tools. No reason is given for a false: an installation without a plugin agent and a caller who may not use one answer alike. A client reads it before it offers to build a plugin.
         * @summary Get the availability of the plugin agent
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetPluginAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-plugin-agent/
         */
        aiSettingsGetPluginAgent: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/ai/plugin-agent`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the calling user\'s tool permission mode as the DocSpace AI service spells it - `{ mode }` with the service\'s `ToolPermissionMode` enum (`Ask`, `Auto`, `Allow`), inside the service\'s `response` envelope, proxied unchanged. The chat reads the same value in its own spelling through `GET api/2.0/ai/preferences/get-tool-permission-mode`. This is a read-only operation.
         * @summary Get the tool permission mode
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetToolMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-tool-mode/
         */
        aiSettingsGetToolMode: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/ai/config/tool-mode`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the AI settings of the calling user, as opposed to the portal-wide ones. It takes no parameters - the user is the authenticated caller, and there is no way to read somebody else\'s settings - and is proxied unchanged to the DocSpace AI service. Use `GET api/2.0/ai/config` for the portal-wide configuration. This is a read-only operation.
         * @summary Get user AI settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-user/
         */
        aiSettingsGetUser: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/ai/config/user`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the portal\'s vectorization settings - the embedding provider and the options used when portal content is indexed for retrieval. It takes no parameters and is proxied unchanged to the DocSpace AI service. Vectorization is a portal-wide setting, so there is no room-scoped form of it. Change it with `PUT api/2.0/ai/config/vectorization`.
         * @summary Get vectorization settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetVectorization operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-vectorization/
         */
        aiSettingsGetVectorization: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/ai/config/vectorization`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Replaces the portal\'s document agent settings and returns the stored result. The whole object is required, every field as `GET api/2.0/ai/document-agent/settings` returns it; a limit above the agent\'s ceiling, an unknown reasoning level or a missing field is rejected rather than coerced. The DocSpace AI service stores them and checks the rest: the profile has to exist, and the log folder has to be a portal folder (not a third-party one, not in the trash) the caller may create files in. Only a portal administrator may write.
         * @summary Set the document agent settings
         * @param {{ [key: string]: any | null; }} aiSettingsSetDocumentAgentRequest The portal\'s document agent settings, every field required. Read the current one with `GET api/2.0/ai/document-agent/settings` and send it back changed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetDocumentAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-document-agent/
         */
        aiSettingsSetDocumentAgent: async (aiSettingsSetDocumentAgentRequest: { [key: string]: any | null; }, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSettingsSetDocumentAgentRequest' is not null or undefined
            assertParamExists('aiSettingsSetDocumentAgent', 'aiSettingsSetDocumentAgentRequest', aiSettingsSetDocumentAgentRequest)

            const localVarPath = `/api/2.0/ai/document-agent/settings`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(aiSettingsSetDocumentAgentRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Stores the calling user\'s tool permission mode and returns the stored result. The body (`{ mode }`) is proxied unchanged to the DocSpace AI service, which rejects a value outside its `ToolPermissionMode` enum with 400; the answer is the stored mode inside the service\'s `response` envelope. The mode applies to every chat of the user in the portal.
         * @summary Set the tool permission mode
         * @param {{ [key: string]: any | null; }} aiSettingsSetToolModeRequest `{ mode }` with the AI service\'s `ToolPermissionMode` enum, proxied unchanged; the service rejects anything outside the enum.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetToolMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-tool-mode/
         */
        aiSettingsSetToolMode: async (aiSettingsSetToolModeRequest: { [key: string]: any | null; }, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSettingsSetToolModeRequest' is not null or undefined
            assertParamExists('aiSettingsSetToolMode', 'aiSettingsSetToolModeRequest', aiSettingsSetToolModeRequest)

            const localVarPath = `/api/2.0/ai/config/tool-mode`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(aiSettingsSetToolModeRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Replaces the AI settings of the calling user and returns the stored result. `chatRecommendedModelVisible` is required and has to be a real boolean - a body the JSON parser cannot read, such as one sent as text/plain, used to arrive empty and answer 200 having stored nothing. The body is then proxied to the DocSpace AI service, which validates the rest, so a rejected value comes back with that service\'s verdict. Only the caller\'s own settings can be written. Portal-wide configuration is not touched by this operation.
         * @summary Update user AI settings
         * @param {{ [key: string]: any | null; }} aiSettingsSetUserRequest The user\'s AI settings: `chatRecommendedModelVisible` as a boolean, required. Read the current one with `GET api/2.0/ai/config/user` and send it back changed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-user/
         */
        aiSettingsSetUser: async (aiSettingsSetUserRequest: { [key: string]: any | null; }, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSettingsSetUserRequest' is not null or undefined
            assertParamExists('aiSettingsSetUser', 'aiSettingsSetUserRequest', aiSettingsSetUserRequest)

            const localVarPath = `/api/2.0/ai/config/user`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(aiSettingsSetUserRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Replaces the portal\'s vectorization settings and returns the stored result. The body is proxied unchanged to the DocSpace AI service, which validates it, so a rejected value is reported with that service\'s own verdict rather than being checked here. Changing the embedding provider does not re-index anything already indexed - start that separately with `POST api/2.0/ai/vectorization/tasks`. This is a portal-wide setting and requires the permissions the AI service demands for it.
         * @summary Update vectorization settings
         * @param {{ [key: string]: any | null; }} aiSettingsSetVectorizationRequest The portal\'s vectorization settings, proxied unchanged to the DocSpace AI service, which owns and validates the shape. Read the current one with `GET api/2.0/ai/config/vectorization` and send it back changed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetVectorization operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-vectorization/
         */
        aiSettingsSetVectorization: async (aiSettingsSetVectorizationRequest: { [key: string]: any | null; }, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSettingsSetVectorizationRequest' is not null or undefined
            assertParamExists('aiSettingsSetVectorization', 'aiSettingsSetVectorizationRequest', aiSettingsSetVectorizationRequest)

            const localVarPath = `/api/2.0/ai/config/vectorization`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'PUT', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication cookieAuth required

            // authentication bearerAuth required
            // http bearer authentication required
            await setBearerAuthToObject(localVarHeaderParameter, configuration)


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(aiSettingsSetVectorizationRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * SettingsApi - functional programming interface
 * @export
 */
export const SettingsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = SettingsApiAxiosParamCreator(configuration)
    return {
        /**
         * Reports the portal\'s AI configuration and whether AI is usable at all, which is the first call a client makes before offering any AI feature. It takes no parameters and is proxied unchanged to the DocSpace AI service, so the answer is that service\'s settings payload. Among other things it says whether the portal runs on the central AI gateway, which decides whether provider profiles can be edited here at all. This is a read-only operation.
         * @summary Get AI settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGet operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get/
         */
        async aiSettingsGet(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsGet(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsGet']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portal\'s document agent settings, as the Document Agent tab of the portal settings shows them: `enabled` (whether the `document_agent` tool is offered to the chat), `profileId` (the model profile its tasks run on, null for the chat\'s own model), `reasoning` (`default` for the model\'s own default, else `off`, `low`, `medium`, `high`, `max`), `maxToolCalls` and `maxFileBytes` (the limits of one task, at most the agent\'s own ceilings of 150 and 32 MiB), `taskLog` (whether every task leaves its full log as a file) and `taskLogFolderId` (where the logs go, null for next to the task\'s results). The settings are kept by the DocSpace AI service and proxied from it; a portal that never saved any gets the defaults, and a profile or a log folder that no longer exists comes back as null. Any member of the portal may read them, a guest may not.
         * @summary Get the document agent settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetDocumentAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-document-agent/
         */
        async aiSettingsGetDocumentAgent(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSettingsGetDocumentAgent200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsGetDocumentAgent(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsGetDocumentAgent']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Reports whether the calling user can have a plugin built in the chat: `available` is true when the installation configures a plugin agent with its plugin skill and switches plugins and their upload on, and the caller is the portal owner or a DocSpace admin, who installs for the portal, or any other member but a Guest when the installation switches personal plugins on too and the portal does not limit the developer tools to admins, who installs for themselves alone. It is the same condition under which the chat offers the model its `plugin_agent` and `install_plugin` tools. No reason is given for a false: an installation without a plugin agent and a caller who may not use one answer alike. A client reads it before it offers to build a plugin.
         * @summary Get the availability of the plugin agent
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetPluginAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-plugin-agent/
         */
        async aiSettingsGetPluginAgent(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSettingsGetPluginAgent200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsGetPluginAgent(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsGetPluginAgent']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the calling user\'s tool permission mode as the DocSpace AI service spells it - `{ mode }` with the service\'s `ToolPermissionMode` enum (`Ask`, `Auto`, `Allow`), inside the service\'s `response` envelope, proxied unchanged. The chat reads the same value in its own spelling through `GET api/2.0/ai/preferences/get-tool-permission-mode`. This is a read-only operation.
         * @summary Get the tool permission mode
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetToolMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-tool-mode/
         */
        async aiSettingsGetToolMode(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiToolPermissionModeWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsGetToolMode(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsGetToolMode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the AI settings of the calling user, as opposed to the portal-wide ones. It takes no parameters - the user is the authenticated caller, and there is no way to read somebody else\'s settings - and is proxied unchanged to the DocSpace AI service. Use `GET api/2.0/ai/config` for the portal-wide configuration. This is a read-only operation.
         * @summary Get user AI settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-user/
         */
        async aiSettingsGetUser(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiUserSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsGetUser(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsGetUser']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portal\'s vectorization settings - the embedding provider and the options used when portal content is indexed for retrieval. It takes no parameters and is proxied unchanged to the DocSpace AI service. Vectorization is a portal-wide setting, so there is no room-scoped form of it. Change it with `PUT api/2.0/ai/config/vectorization`.
         * @summary Get vectorization settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsGetVectorization operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-vectorization/
         */
        async aiSettingsGetVectorization(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiVectorizationSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsGetVectorization(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsGetVectorization']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the portal\'s document agent settings and returns the stored result. The whole object is required, every field as `GET api/2.0/ai/document-agent/settings` returns it; a limit above the agent\'s ceiling, an unknown reasoning level or a missing field is rejected rather than coerced. The DocSpace AI service stores them and checks the rest: the profile has to exist, and the log folder has to be a portal folder (not a third-party one, not in the trash) the caller may create files in. Only a portal administrator may write.
         * @summary Set the document agent settings
         * @param {{ [key: string]: any | null; }} aiSettingsSetDocumentAgentRequest The portal\'s document agent settings, every field required. Read the current one with `GET api/2.0/ai/document-agent/settings` and send it back changed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetDocumentAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-document-agent/
         */
        async aiSettingsSetDocumentAgent(aiSettingsSetDocumentAgentRequest: { [key: string]: any | null; }, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSettingsSetDocumentAgent200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsSetDocumentAgent(aiSettingsSetDocumentAgentRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsSetDocumentAgent']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stores the calling user\'s tool permission mode and returns the stored result. The body (`{ mode }`) is proxied unchanged to the DocSpace AI service, which rejects a value outside its `ToolPermissionMode` enum with 400; the answer is the stored mode inside the service\'s `response` envelope. The mode applies to every chat of the user in the portal.
         * @summary Set the tool permission mode
         * @param {{ [key: string]: any | null; }} aiSettingsSetToolModeRequest `{ mode }` with the AI service\'s `ToolPermissionMode` enum, proxied unchanged; the service rejects anything outside the enum.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetToolMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-tool-mode/
         */
        async aiSettingsSetToolMode(aiSettingsSetToolModeRequest: { [key: string]: any | null; }, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiToolPermissionModeWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsSetToolMode(aiSettingsSetToolModeRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsSetToolMode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the AI settings of the calling user and returns the stored result. `chatRecommendedModelVisible` is required and has to be a real boolean - a body the JSON parser cannot read, such as one sent as text/plain, used to arrive empty and answer 200 having stored nothing. The body is then proxied to the DocSpace AI service, which validates the rest, so a rejected value comes back with that service\'s verdict. Only the caller\'s own settings can be written. Portal-wide configuration is not touched by this operation.
         * @summary Update user AI settings
         * @param {{ [key: string]: any | null; }} aiSettingsSetUserRequest The user\'s AI settings: `chatRecommendedModelVisible` as a boolean, required. Read the current one with `GET api/2.0/ai/config/user` and send it back changed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-user/
         */
        async aiSettingsSetUser(aiSettingsSetUserRequest: { [key: string]: any | null; }, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiUserSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsSetUser(aiSettingsSetUserRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsSetUser']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the portal\'s vectorization settings and returns the stored result. The body is proxied unchanged to the DocSpace AI service, which validates it, so a rejected value is reported with that service\'s own verdict rather than being checked here. Changing the embedding provider does not re-index anything already indexed - start that separately with `POST api/2.0/ai/vectorization/tasks`. This is a portal-wide setting and requires the permissions the AI service demands for it.
         * @summary Update vectorization settings
         * @param {{ [key: string]: any | null; }} aiSettingsSetVectorizationRequest The portal\'s vectorization settings, proxied unchanged to the DocSpace AI service, which owns and validates the shape. Read the current one with `GET api/2.0/ai/config/vectorization` and send it back changed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSettingsSetVectorization operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-vectorization/
         */
        async aiSettingsSetVectorization(aiSettingsSetVectorizationRequest: { [key: string]: any | null; }, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiVectorizationSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSettingsSetVectorization(aiSettingsSetVectorizationRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SettingsApi.aiSettingsSetVectorization']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * SettingsApi - factory interface
 * @export
 */
export const SettingsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = SettingsApiFp(configuration)
    return {
        /**
         * Reports the portal\'s AI configuration and whether AI is usable at all, which is the first call a client makes before offering any AI feature. It takes no parameters and is proxied unchanged to the DocSpace AI service, so the answer is that service\'s settings payload. Among other things it says whether the portal runs on the central AI gateway, which decides whether provider profiles can be edited here at all. This is a read-only operation.
         * @summary Get AI settings
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsGet operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get/
         * @throws {RequiredError}
         */
        aiSettingsGet(options?: RawAxiosRequestConfig): AxiosPromise<AiSettingsWrapper> {
            return localVarFp.aiSettingsGet(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portal\'s document agent settings, as the Document Agent tab of the portal settings shows them: `enabled` (whether the `document_agent` tool is offered to the chat), `profileId` (the model profile its tasks run on, null for the chat\'s own model), `reasoning` (`default` for the model\'s own default, else `off`, `low`, `medium`, `high`, `max`), `maxToolCalls` and `maxFileBytes` (the limits of one task, at most the agent\'s own ceilings of 150 and 32 MiB), `taskLog` (whether every task leaves its full log as a file) and `taskLogFolderId` (where the logs go, null for next to the task\'s results). The settings are kept by the DocSpace AI service and proxied from it; a portal that never saved any gets the defaults, and a profile or a log folder that no longer exists comes back as null. Any member of the portal may read them, a guest may not.
         * @summary Get the document agent settings
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsGetDocumentAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-document-agent/
         * @throws {RequiredError}
         */
        aiSettingsGetDocumentAgent(options?: RawAxiosRequestConfig): AxiosPromise<AiSettingsGetDocumentAgent200Response> {
            return localVarFp.aiSettingsGetDocumentAgent(options).then((request) => request(axios, basePath));
        },
        /**
         * Reports whether the calling user can have a plugin built in the chat: `available` is true when the installation configures a plugin agent with its plugin skill and switches plugins and their upload on, and the caller is the portal owner or a DocSpace admin, who installs for the portal, or any other member but a Guest when the installation switches personal plugins on too and the portal does not limit the developer tools to admins, who installs for themselves alone. It is the same condition under which the chat offers the model its `plugin_agent` and `install_plugin` tools. No reason is given for a false: an installation without a plugin agent and a caller who may not use one answer alike. A client reads it before it offers to build a plugin.
         * @summary Get the availability of the plugin agent
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsGetPluginAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-plugin-agent/
         * @throws {RequiredError}
         */
        aiSettingsGetPluginAgent(options?: RawAxiosRequestConfig): AxiosPromise<AiSettingsGetPluginAgent200Response> {
            return localVarFp.aiSettingsGetPluginAgent(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the calling user\'s tool permission mode as the DocSpace AI service spells it - `{ mode }` with the service\'s `ToolPermissionMode` enum (`Ask`, `Auto`, `Allow`), inside the service\'s `response` envelope, proxied unchanged. The chat reads the same value in its own spelling through `GET api/2.0/ai/preferences/get-tool-permission-mode`. This is a read-only operation.
         * @summary Get the tool permission mode
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsGetToolMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-tool-mode/
         * @throws {RequiredError}
         */
        aiSettingsGetToolMode(options?: RawAxiosRequestConfig): AxiosPromise<AiToolPermissionModeWrapper> {
            return localVarFp.aiSettingsGetToolMode(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the AI settings of the calling user, as opposed to the portal-wide ones. It takes no parameters - the user is the authenticated caller, and there is no way to read somebody else\'s settings - and is proxied unchanged to the DocSpace AI service. Use `GET api/2.0/ai/config` for the portal-wide configuration. This is a read-only operation.
         * @summary Get user AI settings
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsGetUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-user/
         * @throws {RequiredError}
         */
        aiSettingsGetUser(options?: RawAxiosRequestConfig): AxiosPromise<AiUserSettingsWrapper> {
            return localVarFp.aiSettingsGetUser(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portal\'s vectorization settings - the embedding provider and the options used when portal content is indexed for retrieval. It takes no parameters and is proxied unchanged to the DocSpace AI service. Vectorization is a portal-wide setting, so there is no room-scoped form of it. Change it with `PUT api/2.0/ai/config/vectorization`.
         * @summary Get vectorization settings
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsGetVectorization operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-get-vectorization/
         * @throws {RequiredError}
         */
        aiSettingsGetVectorization(options?: RawAxiosRequestConfig): AxiosPromise<AiVectorizationSettingsWrapper> {
            return localVarFp.aiSettingsGetVectorization(options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the portal\'s document agent settings and returns the stored result. The whole object is required, every field as `GET api/2.0/ai/document-agent/settings` returns it; a limit above the agent\'s ceiling, an unknown reasoning level or a missing field is rejected rather than coerced. The DocSpace AI service stores them and checks the rest: the profile has to exist, and the log folder has to be a portal folder (not a third-party one, not in the trash) the caller may create files in. Only a portal administrator may write.
         * @summary Set the document agent settings
         * @param {SettingsApiAiSettingsSetDocumentAgentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsSetDocumentAgent operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-document-agent/
         * @throws {RequiredError}
         */
        aiSettingsSetDocumentAgent(requestParameters: SettingsApiAiSettingsSetDocumentAgentRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiSettingsSetDocumentAgent200Response> {
            return localVarFp.aiSettingsSetDocumentAgent(requestParameters.aiSettingsSetDocumentAgentRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Stores the calling user\'s tool permission mode and returns the stored result. The body (`{ mode }`) is proxied unchanged to the DocSpace AI service, which rejects a value outside its `ToolPermissionMode` enum with 400; the answer is the stored mode inside the service\'s `response` envelope. The mode applies to every chat of the user in the portal.
         * @summary Set the tool permission mode
         * @param {SettingsApiAiSettingsSetToolModeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsSetToolMode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-tool-mode/
         * @throws {RequiredError}
         */
        aiSettingsSetToolMode(requestParameters: SettingsApiAiSettingsSetToolModeRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiToolPermissionModeWrapper> {
            return localVarFp.aiSettingsSetToolMode(requestParameters.aiSettingsSetToolModeRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the AI settings of the calling user and returns the stored result. `chatRecommendedModelVisible` is required and has to be a real boolean - a body the JSON parser cannot read, such as one sent as text/plain, used to arrive empty and answer 200 having stored nothing. The body is then proxied to the DocSpace AI service, which validates the rest, so a rejected value comes back with that service\'s verdict. Only the caller\'s own settings can be written. Portal-wide configuration is not touched by this operation.
         * @summary Update user AI settings
         * @param {SettingsApiAiSettingsSetUserRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsSetUser operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-user/
         * @throws {RequiredError}
         */
        aiSettingsSetUser(requestParameters: SettingsApiAiSettingsSetUserRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiUserSettingsWrapper> {
            return localVarFp.aiSettingsSetUser(requestParameters.aiSettingsSetUserRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the portal\'s vectorization settings and returns the stored result. The body is proxied unchanged to the DocSpace AI service, which validates it, so a rejected value is reported with that service\'s own verdict rather than being checked here. Changing the embedding provider does not re-index anything already indexed - start that separately with `POST api/2.0/ai/vectorization/tasks`. This is a portal-wide setting and requires the permissions the AI service demands for it.
         * @summary Update vectorization settings
         * @param {SettingsApiAiSettingsSetVectorizationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSettingsSetVectorization operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-settings-set-vectorization/
         * @throws {RequiredError}
         */
        aiSettingsSetVectorization(requestParameters: SettingsApiAiSettingsSetVectorizationRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiVectorizationSettingsWrapper> {
            return localVarFp.aiSettingsSetVectorization(requestParameters.aiSettingsSetVectorizationRequest, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for aiSettingsSetDocumentAgent operation in SettingsApi.
 * @export
 * @interface SettingsApiAiSettingsSetDocumentAgentRequest
 */
export interface SettingsApiAiSettingsSetDocumentAgentRequest {
    /**
     * The portal\'s document agent settings, every field required. Read the current one with `GET api/2.0/ai/document-agent/settings` and send it back changed.
     * @type {{ [key: string]: any | null; }}
     * @memberof SettingsApiAiSettingsSetDocumentAgent
     */
    readonly aiSettingsSetDocumentAgentRequest: { [key: string]: any | null; }
}

/**
 * Request parameters for aiSettingsSetToolMode operation in SettingsApi.
 * @export
 * @interface SettingsApiAiSettingsSetToolModeRequest
 */
export interface SettingsApiAiSettingsSetToolModeRequest {
    /**
     * `{ mode }` with the AI service\'s `ToolPermissionMode` enum, proxied unchanged; the service rejects anything outside the enum.
     * @type {{ [key: string]: any | null; }}
     * @memberof SettingsApiAiSettingsSetToolMode
     */
    readonly aiSettingsSetToolModeRequest: { [key: string]: any | null; }
}

/**
 * Request parameters for aiSettingsSetUser operation in SettingsApi.
 * @export
 * @interface SettingsApiAiSettingsSetUserRequest
 */
export interface SettingsApiAiSettingsSetUserRequest {
    /**
     * The user\'s AI settings: `chatRecommendedModelVisible` as a boolean, required. Read the current one with `GET api/2.0/ai/config/user` and send it back changed.
     * @type {{ [key: string]: any | null; }}
     * @memberof SettingsApiAiSettingsSetUser
     */
    readonly aiSettingsSetUserRequest: { [key: string]: any | null; }
}

/**
 * Request parameters for aiSettingsSetVectorization operation in SettingsApi.
 * @export
 * @interface SettingsApiAiSettingsSetVectorizationRequest
 */
export interface SettingsApiAiSettingsSetVectorizationRequest {
    /**
     * The portal\'s vectorization settings, proxied unchanged to the DocSpace AI service, which owns and validates the shape. Read the current one with `GET api/2.0/ai/config/vectorization` and send it back changed.
     * @type {{ [key: string]: any | null; }}
     * @memberof SettingsApiAiSettingsSetVectorization
     */
    readonly aiSettingsSetVectorizationRequest: { [key: string]: any | null; }
}

/**
 * SettingsApi - object-oriented interface
 * @export
 * @class SettingsApi
 * @extends {BaseAPI}
 */
export class SettingsApi extends BaseAPI {
    /**
     * Reports the portal\'s AI configuration and whether AI is usable at all, which is the first call a client makes before offering any AI feature. It takes no parameters and is proxied unchanged to the DocSpace AI service, so the answer is that service\'s settings payload. Among other things it says whether the portal runs on the central AI gateway, which decides whether provider profiles can be edited here at all. This is a read-only operation.
     * @summary Get AI settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsGet(options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsGet(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portal\'s document agent settings, as the Document Agent tab of the portal settings shows them: `enabled` (whether the `document_agent` tool is offered to the chat), `profileId` (the model profile its tasks run on, null for the chat\'s own model), `reasoning` (`default` for the model\'s own default, else `off`, `low`, `medium`, `high`, `max`), `maxToolCalls` and `maxFileBytes` (the limits of one task, at most the agent\'s own ceilings of 150 and 32 MiB), `taskLog` (whether every task leaves its full log as a file) and `taskLogFolderId` (where the logs go, null for next to the task\'s results). The settings are kept by the DocSpace AI service and proxied from it; a portal that never saved any gets the defaults, and a profile or a log folder that no longer exists comes back as null. Any member of the portal may read them, a guest may not.
     * @summary Get the document agent settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsGetDocumentAgent(options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsGetDocumentAgent(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Reports whether the calling user can have a plugin built in the chat: `available` is true when the installation configures a plugin agent with its plugin skill and switches plugins and their upload on, and the caller is the portal owner or a DocSpace admin, who installs for the portal, or any other member but a Guest when the installation switches personal plugins on too and the portal does not limit the developer tools to admins, who installs for themselves alone. It is the same condition under which the chat offers the model its `plugin_agent` and `install_plugin` tools. No reason is given for a false: an installation without a plugin agent and a caller who may not use one answer alike. A client reads it before it offers to build a plugin.
     * @summary Get the availability of the plugin agent
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsGetPluginAgent(options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsGetPluginAgent(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the calling user\'s tool permission mode as the DocSpace AI service spells it - `{ mode }` with the service\'s `ToolPermissionMode` enum (`Ask`, `Auto`, `Allow`), inside the service\'s `response` envelope, proxied unchanged. The chat reads the same value in its own spelling through `GET api/2.0/ai/preferences/get-tool-permission-mode`. This is a read-only operation.
     * @summary Get the tool permission mode
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsGetToolMode(options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsGetToolMode(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the AI settings of the calling user, as opposed to the portal-wide ones. It takes no parameters - the user is the authenticated caller, and there is no way to read somebody else\'s settings - and is proxied unchanged to the DocSpace AI service. Use `GET api/2.0/ai/config` for the portal-wide configuration. This is a read-only operation.
     * @summary Get user AI settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsGetUser(options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsGetUser(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portal\'s vectorization settings - the embedding provider and the options used when portal content is indexed for retrieval. It takes no parameters and is proxied unchanged to the DocSpace AI service. Vectorization is a portal-wide setting, so there is no room-scoped form of it. Change it with `PUT api/2.0/ai/config/vectorization`.
     * @summary Get vectorization settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsGetVectorization(options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsGetVectorization(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the portal\'s document agent settings and returns the stored result. The whole object is required, every field as `GET api/2.0/ai/document-agent/settings` returns it; a limit above the agent\'s ceiling, an unknown reasoning level or a missing field is rejected rather than coerced. The DocSpace AI service stores them and checks the rest: the profile has to exist, and the log folder has to be a portal folder (not a third-party one, not in the trash) the caller may create files in. Only a portal administrator may write.
     * @summary Set the document agent settings
     * @param {AISettingsApiAiSettingsSetDocumentAgentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsSetDocumentAgent(requestParameters: SettingsApiAiSettingsSetDocumentAgentRequest, options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsSetDocumentAgent(requestParameters.aiSettingsSetDocumentAgentRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stores the calling user\'s tool permission mode and returns the stored result. The body (`{ mode }`) is proxied unchanged to the DocSpace AI service, which rejects a value outside its `ToolPermissionMode` enum with 400; the answer is the stored mode inside the service\'s `response` envelope. The mode applies to every chat of the user in the portal.
     * @summary Set the tool permission mode
     * @param {AISettingsApiAiSettingsSetToolModeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsSetToolMode(requestParameters: SettingsApiAiSettingsSetToolModeRequest, options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsSetToolMode(requestParameters.aiSettingsSetToolModeRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the AI settings of the calling user and returns the stored result. `chatRecommendedModelVisible` is required and has to be a real boolean - a body the JSON parser cannot read, such as one sent as text/plain, used to arrive empty and answer 200 having stored nothing. The body is then proxied to the DocSpace AI service, which validates the rest, so a rejected value comes back with that service\'s verdict. Only the caller\'s own settings can be written. Portal-wide configuration is not touched by this operation.
     * @summary Update user AI settings
     * @param {AISettingsApiAiSettingsSetUserRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsSetUser(requestParameters: SettingsApiAiSettingsSetUserRequest, options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsSetUser(requestParameters.aiSettingsSetUserRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the portal\'s vectorization settings and returns the stored result. The body is proxied unchanged to the DocSpace AI service, which validates it, so a rejected value is reported with that service\'s own verdict rather than being checked here. Changing the embedding provider does not re-index anything already indexed - start that separately with `POST api/2.0/ai/vectorization/tasks`. This is a portal-wide setting and requires the permissions the AI service demands for it.
     * @summary Update vectorization settings
     * @param {AISettingsApiAiSettingsSetVectorizationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SettingsApi
     */
    public aiSettingsSetVectorization(requestParameters: SettingsApiAiSettingsSetVectorizationRequest, options?: RawAxiosRequestConfig) {
        return SettingsApiFp(this.configuration).aiSettingsSetVectorization(requestParameters.aiSettingsSetVectorizationRequest, options).then((request) => request(this.axios, this.basePath));
    }
}

