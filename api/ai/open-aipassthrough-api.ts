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
import type { AiOpenaiChatCompletions400Response } from '../../models';
// @ts-ignore
import type { AiOpenaiImagesGenerations403Response } from '../../models';
/**
 * OpenAIPassthroughApi - axios parameter creator
 * @export
 */
export const OpenAIPassthroughApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * OpenAI-compatible chat completions for the document editor\'s AI plugin. The profile is resolved server-side, its credentials are attached, and the body is forwarded to the provider as sent - the payload is owned by the plugin\'s SDK on one end and the provider on the other - with two exceptions: a JSON body which names no `model` gets the profile\'s model filled in (a `model` the body carries wins), and for a profile of the ONLYOFFICE provider a `metadata` object naming the entry the round is billed to is added, and a streaming body of up to 2 MB that carries no prompt-cache breakpoints gets them placed in its `messages`. The provider\'s 4xx answers are relayed with their status and body, so a 429 and the provider\'s own error envelope surface as they stand; a 5xx from the provider or from the hop in front of it is not relayed - the server log names its status, not its body, and the call answers a fixed 502 envelope. That holds while the status line is still to be sent. A request with `stream: true` whose provider has sent no headers 10 seconds after the request arrived is answered 200 as an event stream kept alive with comment lines; whatever the provider answers after that other than a stream - a 4xx, a 5xx, no answer at all - arrives as one error event of that stream, a 4xx with the provider\'s own envelope and anything else with a generic one. A client disconnect cancels the provider call.
         * @summary OpenAI chat completions passthrough
         * @param {string} profileId The AI provider profile identifier.
         * @param {{ [key: string]: any | null; }} aiOpenaiChatCompletionsRequest An OpenAI Chat Completions request, forwarded to the provider as sent. The shape is the provider\'s, not this API\'s, so consult the provider\'s own reference. The credentials come from the profile in the path and must not be sent here; the profile\'s model is used when the body names none, and a `model` in the body takes precedence. For a profile of the ONLYOFFICE provider the service adds `metadata` and, to a streaming body, prompt-cache breakpoints.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiOpenaiChatCompletions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-openai-chat-completions/
         */
        aiOpenaiChatCompletions: async (profileId: string, aiOpenaiChatCompletionsRequest: { [key: string]: any | null; }, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'profileId' is not null or undefined
            assertParamExists('aiOpenaiChatCompletions', 'profileId', profileId)
            // verify required parameter 'aiOpenaiChatCompletionsRequest' is not null or undefined
            assertParamExists('aiOpenaiChatCompletions', 'aiOpenaiChatCompletionsRequest', aiOpenaiChatCompletionsRequest)

            const localVarPath = `/api/2.0/ai/openai/{profileId}/v1/chat/completions`
                .replace(`{${"profileId"}}`, encodeURIComponent(String(profileId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiOpenaiChatCompletionsRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * OpenAI-compatible image generation for the document editor\'s AI plugin, working as the chat-completions passthrough does: the profile named by `profileId` is resolved server-side, its credentials are attached, and the body reaches the provider as sent, except that a profile of the ONLYOFFICE provider gets a `metadata` object naming the entry the request is billed to added to a JSON body. The documented OpenAI fields are checked first - a body sent as JSON has to be a JSON object, `prompt` a non-empty string, `n` a positive integer, `model`, `size`, `quality`, `style` and `response_format` strings when present - and a body failing that answers 400 instead of whatever the provider would have made of it; fields outside that set are passed on untouched. The provider\'s 4xx status and body are relayed, so its 429 and its own error envelope surface as they stand; a 5xx is replaced by a fixed 502 envelope with only its status named in the server log. That holds while the status line is still to be sent: when the provider has sent no headers 20 seconds after the request arrived, the call answers 200 with a JSON content type and whitespace that keeps the connection alive, and the outcome follows in the body - the provider\'s own body for a 2xx or a 4xx, the fixed error envelope for a 5xx or a provider that could not be reached - so a client has to read `error` from a 200 as well. A body larger than this route accepts is refused before it is forwarded, and so is a body sent as JSON that is larger than 2 MB: the documented fields of such a body are not checked, so it is not relayed either. A client disconnect aborts the provider call.
         * @summary OpenAI image generation passthrough
         * @param {string} profileId The AI provider profile identifier.
         * @param {{ [key: string]: any | null; }} aiOpenaiImagesGenerationsRequest An OpenAI image-generation request, forwarded to the provider as sent once its documented fields pass a type check. The shape is the provider\'s, not this API\'s, and the credentials come from the profile in the path. For a profile of the ONLYOFFICE provider the service adds `metadata` to a JSON body.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiOpenaiImagesGenerations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-openai-images-generations/
         */
        aiOpenaiImagesGenerations: async (profileId: string, aiOpenaiImagesGenerationsRequest: { [key: string]: any | null; }, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'profileId' is not null or undefined
            assertParamExists('aiOpenaiImagesGenerations', 'profileId', profileId)
            // verify required parameter 'aiOpenaiImagesGenerationsRequest' is not null or undefined
            assertParamExists('aiOpenaiImagesGenerations', 'aiOpenaiImagesGenerationsRequest', aiOpenaiImagesGenerationsRequest)

            const localVarPath = `/api/2.0/ai/openai/{profileId}/v1/images/generations`
                .replace(`{${"profileId"}}`, encodeURIComponent(String(profileId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiOpenaiImagesGenerationsRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * OpenAIPassthroughApi - functional programming interface
 * @export
 */
export const OpenAIPassthroughApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = OpenAIPassthroughApiAxiosParamCreator(configuration)
    return {
        /**
         * OpenAI-compatible chat completions for the document editor\'s AI plugin. The profile is resolved server-side, its credentials are attached, and the body is forwarded to the provider as sent - the payload is owned by the plugin\'s SDK on one end and the provider on the other - with two exceptions: a JSON body which names no `model` gets the profile\'s model filled in (a `model` the body carries wins), and for a profile of the ONLYOFFICE provider a `metadata` object naming the entry the round is billed to is added, and a streaming body of up to 2 MB that carries no prompt-cache breakpoints gets them placed in its `messages`. The provider\'s 4xx answers are relayed with their status and body, so a 429 and the provider\'s own error envelope surface as they stand; a 5xx from the provider or from the hop in front of it is not relayed - the server log names its status, not its body, and the call answers a fixed 502 envelope. That holds while the status line is still to be sent. A request with `stream: true` whose provider has sent no headers 10 seconds after the request arrived is answered 200 as an event stream kept alive with comment lines; whatever the provider answers after that other than a stream - a 4xx, a 5xx, no answer at all - arrives as one error event of that stream, a 4xx with the provider\'s own envelope and anything else with a generic one. A client disconnect cancels the provider call.
         * @summary OpenAI chat completions passthrough
         * @param {string} profileId The AI provider profile identifier.
         * @param {{ [key: string]: any | null; }} aiOpenaiChatCompletionsRequest An OpenAI Chat Completions request, forwarded to the provider as sent. The shape is the provider\'s, not this API\'s, so consult the provider\'s own reference. The credentials come from the profile in the path and must not be sent here; the profile\'s model is used when the body names none, and a `model` in the body takes precedence. For a profile of the ONLYOFFICE provider the service adds `metadata` and, to a streaming body, prompt-cache breakpoints.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiOpenaiChatCompletions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-openai-chat-completions/
         */
        async aiOpenaiChatCompletions(profileId: string, aiOpenaiChatCompletionsRequest: { [key: string]: any | null; }, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<{ [key: string]: any | null; }>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiOpenaiChatCompletions(profileId, aiOpenaiChatCompletionsRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OpenAIPassthroughApi.aiOpenaiChatCompletions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * OpenAI-compatible image generation for the document editor\'s AI plugin, working as the chat-completions passthrough does: the profile named by `profileId` is resolved server-side, its credentials are attached, and the body reaches the provider as sent, except that a profile of the ONLYOFFICE provider gets a `metadata` object naming the entry the request is billed to added to a JSON body. The documented OpenAI fields are checked first - a body sent as JSON has to be a JSON object, `prompt` a non-empty string, `n` a positive integer, `model`, `size`, `quality`, `style` and `response_format` strings when present - and a body failing that answers 400 instead of whatever the provider would have made of it; fields outside that set are passed on untouched. The provider\'s 4xx status and body are relayed, so its 429 and its own error envelope surface as they stand; a 5xx is replaced by a fixed 502 envelope with only its status named in the server log. That holds while the status line is still to be sent: when the provider has sent no headers 20 seconds after the request arrived, the call answers 200 with a JSON content type and whitespace that keeps the connection alive, and the outcome follows in the body - the provider\'s own body for a 2xx or a 4xx, the fixed error envelope for a 5xx or a provider that could not be reached - so a client has to read `error` from a 200 as well. A body larger than this route accepts is refused before it is forwarded, and so is a body sent as JSON that is larger than 2 MB: the documented fields of such a body are not checked, so it is not relayed either. A client disconnect aborts the provider call.
         * @summary OpenAI image generation passthrough
         * @param {string} profileId The AI provider profile identifier.
         * @param {{ [key: string]: any | null; }} aiOpenaiImagesGenerationsRequest An OpenAI image-generation request, forwarded to the provider as sent once its documented fields pass a type check. The shape is the provider\'s, not this API\'s, and the credentials come from the profile in the path. For a profile of the ONLYOFFICE provider the service adds `metadata` to a JSON body.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiOpenaiImagesGenerations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-openai-images-generations/
         */
        async aiOpenaiImagesGenerations(profileId: string, aiOpenaiImagesGenerationsRequest: { [key: string]: any | null; }, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<{ [key: string]: any; }>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiOpenaiImagesGenerations(profileId, aiOpenaiImagesGenerationsRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OpenAIPassthroughApi.aiOpenaiImagesGenerations']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * OpenAIPassthroughApi - factory interface
 * @export
 */
export const OpenAIPassthroughApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = OpenAIPassthroughApiFp(configuration)
    return {
        /**
         * OpenAI-compatible chat completions for the document editor\'s AI plugin. The profile is resolved server-side, its credentials are attached, and the body is forwarded to the provider as sent - the payload is owned by the plugin\'s SDK on one end and the provider on the other - with two exceptions: a JSON body which names no `model` gets the profile\'s model filled in (a `model` the body carries wins), and for a profile of the ONLYOFFICE provider a `metadata` object naming the entry the round is billed to is added, and a streaming body of up to 2 MB that carries no prompt-cache breakpoints gets them placed in its `messages`. The provider\'s 4xx answers are relayed with their status and body, so a 429 and the provider\'s own error envelope surface as they stand; a 5xx from the provider or from the hop in front of it is not relayed - the server log names its status, not its body, and the call answers a fixed 502 envelope. That holds while the status line is still to be sent. A request with `stream: true` whose provider has sent no headers 10 seconds after the request arrived is answered 200 as an event stream kept alive with comment lines; whatever the provider answers after that other than a stream - a 4xx, a 5xx, no answer at all - arrives as one error event of that stream, a 4xx with the provider\'s own envelope and anything else with a generic one. A client disconnect cancels the provider call.
         * @summary OpenAI chat completions passthrough
         * @param {OpenAIPassthroughApiAiOpenaiChatCompletionsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiOpenaiChatCompletions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-openai-chat-completions/
         * @throws {RequiredError}
         */
        aiOpenaiChatCompletions(requestParameters: OpenAIPassthroughApiAiOpenaiChatCompletionsRequest, options?: RawAxiosRequestConfig): AxiosPromise<{ [key: string]: any | null; }> {
            return localVarFp.aiOpenaiChatCompletions(requestParameters.profileId, requestParameters.aiOpenaiChatCompletionsRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * OpenAI-compatible image generation for the document editor\'s AI plugin, working as the chat-completions passthrough does: the profile named by `profileId` is resolved server-side, its credentials are attached, and the body reaches the provider as sent, except that a profile of the ONLYOFFICE provider gets a `metadata` object naming the entry the request is billed to added to a JSON body. The documented OpenAI fields are checked first - a body sent as JSON has to be a JSON object, `prompt` a non-empty string, `n` a positive integer, `model`, `size`, `quality`, `style` and `response_format` strings when present - and a body failing that answers 400 instead of whatever the provider would have made of it; fields outside that set are passed on untouched. The provider\'s 4xx status and body are relayed, so its 429 and its own error envelope surface as they stand; a 5xx is replaced by a fixed 502 envelope with only its status named in the server log. That holds while the status line is still to be sent: when the provider has sent no headers 20 seconds after the request arrived, the call answers 200 with a JSON content type and whitespace that keeps the connection alive, and the outcome follows in the body - the provider\'s own body for a 2xx or a 4xx, the fixed error envelope for a 5xx or a provider that could not be reached - so a client has to read `error` from a 200 as well. A body larger than this route accepts is refused before it is forwarded, and so is a body sent as JSON that is larger than 2 MB: the documented fields of such a body are not checked, so it is not relayed either. A client disconnect aborts the provider call.
         * @summary OpenAI image generation passthrough
         * @param {OpenAIPassthroughApiAiOpenaiImagesGenerationsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiOpenaiImagesGenerations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-openai-images-generations/
         * @throws {RequiredError}
         */
        aiOpenaiImagesGenerations(requestParameters: OpenAIPassthroughApiAiOpenaiImagesGenerationsRequest, options?: RawAxiosRequestConfig): AxiosPromise<{ [key: string]: any; }> {
            return localVarFp.aiOpenaiImagesGenerations(requestParameters.profileId, requestParameters.aiOpenaiImagesGenerationsRequest, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for aiOpenaiChatCompletions operation in OpenAIPassthroughApi.
 * @export
 * @interface OpenAIPassthroughApiAiOpenaiChatCompletionsRequest
 */
export interface OpenAIPassthroughApiAiOpenaiChatCompletionsRequest {
    /**
     * The AI provider profile identifier.
     * @type {string}
     * @memberof OpenAIPassthroughApiAiOpenaiChatCompletions
     */
    readonly profileId: string

    /**
     * An OpenAI Chat Completions request, forwarded to the provider as sent. The shape is the provider\'s, not this API\'s, so consult the provider\'s own reference. The credentials come from the profile in the path and must not be sent here; the profile\'s model is used when the body names none, and a `model` in the body takes precedence. For a profile of the ONLYOFFICE provider the service adds `metadata` and, to a streaming body, prompt-cache breakpoints.
     * @type {{ [key: string]: any | null; }}
     * @memberof OpenAIPassthroughApiAiOpenaiChatCompletions
     */
    readonly aiOpenaiChatCompletionsRequest: { [key: string]: any | null; }
}

/**
 * Request parameters for aiOpenaiImagesGenerations operation in OpenAIPassthroughApi.
 * @export
 * @interface OpenAIPassthroughApiAiOpenaiImagesGenerationsRequest
 */
export interface OpenAIPassthroughApiAiOpenaiImagesGenerationsRequest {
    /**
     * The AI provider profile identifier.
     * @type {string}
     * @memberof OpenAIPassthroughApiAiOpenaiImagesGenerations
     */
    readonly profileId: string

    /**
     * An OpenAI image-generation request, forwarded to the provider as sent once its documented fields pass a type check. The shape is the provider\'s, not this API\'s, and the credentials come from the profile in the path. For a profile of the ONLYOFFICE provider the service adds `metadata` to a JSON body.
     * @type {{ [key: string]: any | null; }}
     * @memberof OpenAIPassthroughApiAiOpenaiImagesGenerations
     */
    readonly aiOpenaiImagesGenerationsRequest: { [key: string]: any | null; }
}

/**
 * OpenAIPassthroughApi - object-oriented interface
 * @export
 * @class OpenAIPassthroughApi
 * @extends {BaseAPI}
 */
export class OpenAIPassthroughApi extends BaseAPI {
    /**
     * OpenAI-compatible chat completions for the document editor\'s AI plugin. The profile is resolved server-side, its credentials are attached, and the body is forwarded to the provider as sent - the payload is owned by the plugin\'s SDK on one end and the provider on the other - with two exceptions: a JSON body which names no `model` gets the profile\'s model filled in (a `model` the body carries wins), and for a profile of the ONLYOFFICE provider a `metadata` object naming the entry the round is billed to is added, and a streaming body of up to 2 MB that carries no prompt-cache breakpoints gets them placed in its `messages`. The provider\'s 4xx answers are relayed with their status and body, so a 429 and the provider\'s own error envelope surface as they stand; a 5xx from the provider or from the hop in front of it is not relayed - the server log names its status, not its body, and the call answers a fixed 502 envelope. That holds while the status line is still to be sent. A request with `stream: true` whose provider has sent no headers 10 seconds after the request arrived is answered 200 as an event stream kept alive with comment lines; whatever the provider answers after that other than a stream - a 4xx, a 5xx, no answer at all - arrives as one error event of that stream, a 4xx with the provider\'s own envelope and anything else with a generic one. A client disconnect cancels the provider call.
     * @summary OpenAI chat completions passthrough
     * @param {AIOpenAIPassthroughApiAiOpenaiChatCompletionsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OpenAIPassthroughApi
     */
    public aiOpenaiChatCompletions(requestParameters: OpenAIPassthroughApiAiOpenaiChatCompletionsRequest, options?: RawAxiosRequestConfig) {
        return OpenAIPassthroughApiFp(this.configuration).aiOpenaiChatCompletions(requestParameters.profileId, requestParameters.aiOpenaiChatCompletionsRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * OpenAI-compatible image generation for the document editor\'s AI plugin, working as the chat-completions passthrough does: the profile named by `profileId` is resolved server-side, its credentials are attached, and the body reaches the provider as sent, except that a profile of the ONLYOFFICE provider gets a `metadata` object naming the entry the request is billed to added to a JSON body. The documented OpenAI fields are checked first - a body sent as JSON has to be a JSON object, `prompt` a non-empty string, `n` a positive integer, `model`, `size`, `quality`, `style` and `response_format` strings when present - and a body failing that answers 400 instead of whatever the provider would have made of it; fields outside that set are passed on untouched. The provider\'s 4xx status and body are relayed, so its 429 and its own error envelope surface as they stand; a 5xx is replaced by a fixed 502 envelope with only its status named in the server log. That holds while the status line is still to be sent: when the provider has sent no headers 20 seconds after the request arrived, the call answers 200 with a JSON content type and whitespace that keeps the connection alive, and the outcome follows in the body - the provider\'s own body for a 2xx or a 4xx, the fixed error envelope for a 5xx or a provider that could not be reached - so a client has to read `error` from a 200 as well. A body larger than this route accepts is refused before it is forwarded, and so is a body sent as JSON that is larger than 2 MB: the documented fields of such a body are not checked, so it is not relayed either. A client disconnect aborts the provider call.
     * @summary OpenAI image generation passthrough
     * @param {AIOpenAIPassthroughApiAiOpenaiImagesGenerationsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OpenAIPassthroughApi
     */
    public aiOpenaiImagesGenerations(requestParameters: OpenAIPassthroughApiAiOpenaiImagesGenerationsRequest, options?: RawAxiosRequestConfig) {
        return OpenAIPassthroughApiFp(this.configuration).aiOpenaiImagesGenerations(requestParameters.profileId, requestParameters.aiOpenaiImagesGenerationsRequest, options).then((request) => request(this.axios, this.basePath));
    }
}

