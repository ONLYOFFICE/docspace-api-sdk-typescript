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
import type { AiApproveToolCallRequest } from '../../models';
// @ts-ignore
import type { AiErrorResponse } from '../../models';
// @ts-ignore
import type { AiOpenAIStreamChunk } from '../../models';
// @ts-ignore
import type { AiQueueMessages200Response } from '../../models';
// @ts-ignore
import type { AiQueueMessagesRequest } from '../../models';
// @ts-ignore
import type { AiRegenerateStreamRequest } from '../../models';
// @ts-ignore
import type { AiSend409Response } from '../../models';
// @ts-ignore
import type { AiSendCustomRequest } from '../../models';
// @ts-ignore
import type { AiSendRequest } from '../../models';
// @ts-ignore
import type { AiSendStreamBody } from '../../models';
// @ts-ignore
import type { AiSendWithStream200Response } from '../../models';
// @ts-ignore
import type { AiThreadMessageLike } from '../../models';
// @ts-ignore
import type { AiToolCallData } from '../../models';
/**
 * AIApi - axios parameter creator
 * @export
 */
export const AIApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Resumes a chat round that a tool call has paused, and streams the continuation as newline-delimited `ChatEvent` objects. The result supplied in the request is persisted onto the assistant message that issued the call, so the tool is not executed here - the caller runs it and reports the outcome. The round continues against the augmented history and may pause again on a further tool call. Call `POST api/2.0/ai/ai/deny-tool-call` instead to refuse the call and let the model answer without it. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Approve tool call
         * @param {AiApproveToolCallRequest} aiApproveToolCallRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiApproveToolCall operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-approve-tool-call/
         */
        aiApproveToolCall: async (aiApproveToolCallRequest: AiApproveToolCallRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiApproveToolCallRequest' is not null or undefined
            assertParamExists('aiApproveToolCall', 'aiApproveToolCallRequest', aiApproveToolCallRequest)

            const localVarPath = `/api/2.0/ai/ai/approve-tool-call`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiApproveToolCallRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Refuses the tool call a chat round is paused on and resumes it immediately, streaming the continuation as newline-delimited `ChatEvent` objects. The literal `User deny tool call` is persisted in place of the tool result, so the model sees an explicit refusal rather than a missing answer and may reply without the tool or ask for something else. Nothing is executed and no result is accepted from the caller. Use `POST api/2.0/ai/ai/approve-tool-call` to supply a result instead. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Deny tool call
         * @param {AiToolCallData} aiToolCallData 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiDenyToolCall operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-deny-tool-call/
         */
        aiDenyToolCall: async (aiToolCallData: AiToolCallData, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiToolCallData' is not null or undefined
            assertParamExists('aiDenyToolCall', 'aiToolCallData', aiToolCallData)

            const localVarPath = `/api/2.0/ai/ai/deny-tool-call`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiToolCallData, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Hands messages the user wrote while a reply runs to the round of that reply. The round is the one whose request carried the same `queueId` - `POST api/2.0/ai/ai/send-with-stream`, `approve-tool-call` or `deny-tool-call` - sent by the same user, and it takes messages from the moment the service\'s checks of its request have passed until its response ends. Each message is a user message like the round\'s own `userMessage`, with text or an attachment, and carries a client `id`: a message whose `id` the round already holds - from the `queuedMessages` of its request, from an earlier call or from an earlier message of this call - is taken once. The round stores a message where it next reads its queue: right after its user message when a send has not got past that yet, else once every tool call of an answer has its result. Its stream then yields `user-message-stored` with that `id` as `clientMessageId`, and the model answers the message in the same reply. A round that reads no more - its answer ends without a tool call, pauses for approval or is stopped - ends without storing what it took, so a message with no such event is the caller\'s to send again, in a later round. The answer is 409 when no round of this `queueId` and caller is open - the round\'s request is still being checked, the round has ended, opened no queue, or took its last message more than an hour ago - and when taking the messages would give the round more than 50 messages or more than 512 KiB of JSON from this route (the `queuedMessages` of its request not counted), in which case none of them is taken.
         * @summary Queue messages for a running reply
         * @param {AiQueueMessagesRequest} aiQueueMessagesRequest The `queueId` the round\'s request carried, and the messages queued since that request left, oldest first, each with its client `id`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiQueueMessages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-queue-messages/
         */
        aiQueueMessages: async (aiQueueMessagesRequest: AiQueueMessagesRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiQueueMessagesRequest' is not null or undefined
            assertParamExists('aiQueueMessages', 'aiQueueMessagesRequest', aiQueueMessagesRequest)

            const localVarPath = `/api/2.0/ai/ai/queue-messages`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiQueueMessagesRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Re-rolls the last assistant reply of an existing thread: the previous reply and any tool-call hops after the last user message are replaced, and a fresh reply is streamed as newline-delimited `ChatEvent` objects against the unchanged prompt. The thread has to exist already, `threadId` is required, and no title is generated. A finished previous reply is kept as an earlier version in the new reply\'s `metadata.custom.replyVersions`, so the user can switch back to it; only the active version is the message\'s content and the history the model gets next. Unlike `send-with-stream` the profile is not verified before the stream opens, so an unusable model surfaces as an error frame inside the 200 rather than as a 4xx. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
         * @summary Regenerate stream
         * @param {AiRegenerateStreamRequest} aiRegenerateStreamRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiRegenerateStream operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-regenerate-stream/
         */
        aiRegenerateStream: async (aiRegenerateStreamRequest: AiRegenerateStreamRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiRegenerateStreamRequest' is not null or undefined
            assertParamExists('aiRegenerateStream', 'aiRegenerateStreamRequest', aiRegenerateStreamRequest)

            const localVarPath = `/api/2.0/ai/ai/regenerate-stream`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiRegenerateStreamRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Runs one AI action and returns the whole answer as a single JSON document. The model is the profile bound to `actionType`, falling back to the `Default` assignment slot, so this operation accepts no `profileId` of its own. `actionType` has to be a known action and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. Nothing is persisted - no thread is opened, no message is stored and no title is generated - which makes it the one to use for a stand-alone completion rather than for a conversation. `contextEntityId` is the folder or room the caller is in and sets the location of the round; `entityId` is the AI project the chat runs in, and is omitted outside a project. For a conversation that keeps its history, use `POST api/2.0/ai/ai/send-with-stream` instead. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
         * @summary Run an AI action
         * @param {AiSendRequest} aiSendRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSend operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send/
         */
        aiSend: async (aiSendRequest: AiSendRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSendRequest' is not null or undefined
            assertParamExists('aiSend', 'aiSendRequest', aiSendRequest)

            const localVarPath = `/api/2.0/ai/ai/send`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiSendRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Runs a free-form one-turn call against a system prompt supplied in the request, with no thread, no history and nothing persisted. The model is the explicit `profileId`, which has to name an existing profile, or the `Default` assignment slot when none is sent. `systemPrompt` is required and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. The shape of the answer depends on the body rather than on the route: with `isStream: true` it arrives as a newline-delimited stream of chat events, and without it as a single JSON document, so a client has to handle both; `isStream` has to be a real boolean when sent, a string is refused. With no thread there is no scope either: the entry the round is attributed to is `actionArgs.entityId`, which only this operation reads. Use `POST api/2.0/ai/ai/send` when the prompt should come from the portal\'s own action configuration instead of from the caller.
         * @summary Send custom
         * @param {AiSendCustomRequest} aiSendCustomRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSendCustom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-custom/
         */
        aiSendCustom: async (aiSendCustomRequest: AiSendCustomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSendCustomRequest' is not null or undefined
            assertParamExists('aiSendCustom', 'aiSendCustomRequest', aiSendCustomRequest)

            const localVarPath = `/api/2.0/ai/ai/send-custom`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiSendCustomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Runs one chat round and streams it back as newline-delimited `ChatEvent` objects. Omitting `threadId` opens a new thread, which requires that `entityId`, when sent, names an AI project the caller can chat in, and that a profile resolves; the user message and the reply are persisted either way, and a new thread also gets a generated title. `contextEntityId` is the folder or room the caller is in: it is the location the prompt describes and the folder a generated file is saved into (My documents when there is none); inside a project it is omitted and the project\'s folder context takes its place. The model is settled in a fixed order - the project\'s model inside a project overrides everything, then the explicit `profileId`, then the one stored on the thread, then the `Chat` assignment - and the effective profile is checked before the stream opens, so an unknown one fails with 400 rather than as an error buried in a 200. A tool call pauses the round and ends the stream; resume it with `POST api/2.0/ai/ai/approve-tool-call` or `POST api/2.0/ai/ai/deny-tool-call`. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored right after the round\'s user message. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Send with stream
         * @param {AiSendStreamBody} aiSendStreamBody 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSendWithStream operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-with-stream/
         */
        aiSendWithStream: async (aiSendStreamBody: AiSendStreamBody, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSendStreamBody' is not null or undefined
            assertParamExists('aiSendWithStream', 'aiSendStreamBody', aiSendStreamBody)

            const localVarPath = `/api/2.0/ai/ai/send-with-stream`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiSendStreamBody, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * The same chat round as `send-with-stream`, re-encoded as a server-sent-events stream of OpenAI `chat.completion.chunk` objects terminated by a `[DONE]` sentinel. Thread handling, persistence, title generation and the checks made before the stream opens are identical - an empty user message, more attachments than the per-kind cap and a new thread that cannot be created are refused the same way - and a tool call ends the stream with `finish_reason: tool_calls` instead of a pause event - resume it through the same approve and deny operations. Choose this route only for a client that already speaks the OpenAI wire format; `POST api/2.0/ai/ai/send-with-stream` is the native one. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. `queuedMessages` carries the messages the user queued before the request left, stored right after the round\'s user message. A malformed `queuedMessages` or `queueId` is refused as on `send-with-stream`, but no `queueId` opens a live queue here: the stream reports no stored user message, so a caller could not tell which queued message the round took.
         * @summary Stream a chat in OpenAI format
         * @param {AiSendStreamBody} aiSendStreamBody 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSendWithStreamOpenAI operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-with-stream-open-ai/
         */
        aiSendWithStreamOpenAI: async (aiSendStreamBody: AiSendStreamBody, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'aiSendStreamBody' is not null or undefined
            assertParamExists('aiSendWithStreamOpenAI', 'aiSendStreamBody', aiSendStreamBody)

            const localVarPath = `/api/2.0/ai/ai/send-with-stream-openai`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(aiSendStreamBody, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * AIApi - functional programming interface
 * @export
 */
export const AIApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = AIApiAxiosParamCreator(configuration)
    return {
        /**
         * Resumes a chat round that a tool call has paused, and streams the continuation as newline-delimited `ChatEvent` objects. The result supplied in the request is persisted onto the assistant message that issued the call, so the tool is not executed here - the caller runs it and reports the outcome. The round continues against the augmented history and may pause again on a further tool call. Call `POST api/2.0/ai/ai/deny-tool-call` instead to refuse the call and let the model answer without it. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Approve tool call
         * @param {AiApproveToolCallRequest} aiApproveToolCallRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiApproveToolCall operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-approve-tool-call/
         */
        async aiApproveToolCall(aiApproveToolCallRequest: AiApproveToolCallRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSendWithStream200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiApproveToolCall(aiApproveToolCallRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiApproveToolCall']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Refuses the tool call a chat round is paused on and resumes it immediately, streaming the continuation as newline-delimited `ChatEvent` objects. The literal `User deny tool call` is persisted in place of the tool result, so the model sees an explicit refusal rather than a missing answer and may reply without the tool or ask for something else. Nothing is executed and no result is accepted from the caller. Use `POST api/2.0/ai/ai/approve-tool-call` to supply a result instead. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Deny tool call
         * @param {AiToolCallData} aiToolCallData 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiDenyToolCall operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-deny-tool-call/
         */
        async aiDenyToolCall(aiToolCallData: AiToolCallData, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSendWithStream200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiDenyToolCall(aiToolCallData, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiDenyToolCall']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Hands messages the user wrote while a reply runs to the round of that reply. The round is the one whose request carried the same `queueId` - `POST api/2.0/ai/ai/send-with-stream`, `approve-tool-call` or `deny-tool-call` - sent by the same user, and it takes messages from the moment the service\'s checks of its request have passed until its response ends. Each message is a user message like the round\'s own `userMessage`, with text or an attachment, and carries a client `id`: a message whose `id` the round already holds - from the `queuedMessages` of its request, from an earlier call or from an earlier message of this call - is taken once. The round stores a message where it next reads its queue: right after its user message when a send has not got past that yet, else once every tool call of an answer has its result. Its stream then yields `user-message-stored` with that `id` as `clientMessageId`, and the model answers the message in the same reply. A round that reads no more - its answer ends without a tool call, pauses for approval or is stopped - ends without storing what it took, so a message with no such event is the caller\'s to send again, in a later round. The answer is 409 when no round of this `queueId` and caller is open - the round\'s request is still being checked, the round has ended, opened no queue, or took its last message more than an hour ago - and when taking the messages would give the round more than 50 messages or more than 512 KiB of JSON from this route (the `queuedMessages` of its request not counted), in which case none of them is taken.
         * @summary Queue messages for a running reply
         * @param {AiQueueMessagesRequest} aiQueueMessagesRequest The `queueId` the round\'s request carried, and the messages queued since that request left, oldest first, each with its client `id`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiQueueMessages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-queue-messages/
         */
        async aiQueueMessages(aiQueueMessagesRequest: AiQueueMessagesRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiQueueMessages200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiQueueMessages(aiQueueMessagesRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiQueueMessages']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Re-rolls the last assistant reply of an existing thread: the previous reply and any tool-call hops after the last user message are replaced, and a fresh reply is streamed as newline-delimited `ChatEvent` objects against the unchanged prompt. The thread has to exist already, `threadId` is required, and no title is generated. A finished previous reply is kept as an earlier version in the new reply\'s `metadata.custom.replyVersions`, so the user can switch back to it; only the active version is the message\'s content and the history the model gets next. Unlike `send-with-stream` the profile is not verified before the stream opens, so an unusable model surfaces as an error frame inside the 200 rather than as a 4xx. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
         * @summary Regenerate stream
         * @param {AiRegenerateStreamRequest} aiRegenerateStreamRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiRegenerateStream operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-regenerate-stream/
         */
        async aiRegenerateStream(aiRegenerateStreamRequest: AiRegenerateStreamRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSendWithStream200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiRegenerateStream(aiRegenerateStreamRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiRegenerateStream']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Runs one AI action and returns the whole answer as a single JSON document. The model is the profile bound to `actionType`, falling back to the `Default` assignment slot, so this operation accepts no `profileId` of its own. `actionType` has to be a known action and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. Nothing is persisted - no thread is opened, no message is stored and no title is generated - which makes it the one to use for a stand-alone completion rather than for a conversation. `contextEntityId` is the folder or room the caller is in and sets the location of the round; `entityId` is the AI project the chat runs in, and is omitted outside a project. For a conversation that keeps its history, use `POST api/2.0/ai/ai/send-with-stream` instead. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
         * @summary Run an AI action
         * @param {AiSendRequest} aiSendRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSend operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send/
         */
        async aiSend(aiSendRequest: AiSendRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiThreadMessageLike>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSend(aiSendRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiSend']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Runs a free-form one-turn call against a system prompt supplied in the request, with no thread, no history and nothing persisted. The model is the explicit `profileId`, which has to name an existing profile, or the `Default` assignment slot when none is sent. `systemPrompt` is required and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. The shape of the answer depends on the body rather than on the route: with `isStream: true` it arrives as a newline-delimited stream of chat events, and without it as a single JSON document, so a client has to handle both; `isStream` has to be a real boolean when sent, a string is refused. With no thread there is no scope either: the entry the round is attributed to is `actionArgs.entityId`, which only this operation reads. Use `POST api/2.0/ai/ai/send` when the prompt should come from the portal\'s own action configuration instead of from the caller.
         * @summary Send custom
         * @param {AiSendCustomRequest} aiSendCustomRequest 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSendCustom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-custom/
         */
        async aiSendCustom(aiSendCustomRequest: AiSendCustomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiThreadMessageLike>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSendCustom(aiSendCustomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiSendCustom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Runs one chat round and streams it back as newline-delimited `ChatEvent` objects. Omitting `threadId` opens a new thread, which requires that `entityId`, when sent, names an AI project the caller can chat in, and that a profile resolves; the user message and the reply are persisted either way, and a new thread also gets a generated title. `contextEntityId` is the folder or room the caller is in: it is the location the prompt describes and the folder a generated file is saved into (My documents when there is none); inside a project it is omitted and the project\'s folder context takes its place. The model is settled in a fixed order - the project\'s model inside a project overrides everything, then the explicit `profileId`, then the one stored on the thread, then the `Chat` assignment - and the effective profile is checked before the stream opens, so an unknown one fails with 400 rather than as an error buried in a 200. A tool call pauses the round and ends the stream; resume it with `POST api/2.0/ai/ai/approve-tool-call` or `POST api/2.0/ai/ai/deny-tool-call`. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored right after the round\'s user message. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Send with stream
         * @param {AiSendStreamBody} aiSendStreamBody 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSendWithStream operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-with-stream/
         */
        async aiSendWithStream(aiSendStreamBody: AiSendStreamBody, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSendWithStream200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSendWithStream(aiSendStreamBody, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiSendWithStream']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * The same chat round as `send-with-stream`, re-encoded as a server-sent-events stream of OpenAI `chat.completion.chunk` objects terminated by a `[DONE]` sentinel. Thread handling, persistence, title generation and the checks made before the stream opens are identical - an empty user message, more attachments than the per-kind cap and a new thread that cannot be created are refused the same way - and a tool call ends the stream with `finish_reason: tool_calls` instead of a pause event - resume it through the same approve and deny operations. Choose this route only for a client that already speaks the OpenAI wire format; `POST api/2.0/ai/ai/send-with-stream` is the native one. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. `queuedMessages` carries the messages the user queued before the request left, stored right after the round\'s user message. A malformed `queuedMessages` or `queueId` is refused as on `send-with-stream`, but no `queueId` opens a live queue here: the stream reports no stored user message, so a caller could not tell which queued message the round took.
         * @summary Stream a chat in OpenAI format
         * @param {AiSendStreamBody} aiSendStreamBody 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for aiSendWithStreamOpenAI operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-with-stream-open-ai/
         */
        async aiSendWithStreamOpenAI(aiSendStreamBody: AiSendStreamBody, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiOpenAIStreamChunk>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.aiSendWithStreamOpenAI(aiSendStreamBody, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['AIApi.aiSendWithStreamOpenAI']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * AIApi - factory interface
 * @export
 */
export const AIApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = AIApiFp(configuration)
    return {
        /**
         * Resumes a chat round that a tool call has paused, and streams the continuation as newline-delimited `ChatEvent` objects. The result supplied in the request is persisted onto the assistant message that issued the call, so the tool is not executed here - the caller runs it and reports the outcome. The round continues against the augmented history and may pause again on a further tool call. Call `POST api/2.0/ai/ai/deny-tool-call` instead to refuse the call and let the model answer without it. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Approve tool call
         * @param {AIApiAiApproveToolCallRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiApproveToolCall operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-approve-tool-call/
         * @throws {RequiredError}
         */
        aiApproveToolCall(requestParameters: AIApiAiApproveToolCallRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiSendWithStream200Response> {
            return localVarFp.aiApproveToolCall(requestParameters.aiApproveToolCallRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Refuses the tool call a chat round is paused on and resumes it immediately, streaming the continuation as newline-delimited `ChatEvent` objects. The literal `User deny tool call` is persisted in place of the tool result, so the model sees an explicit refusal rather than a missing answer and may reply without the tool or ask for something else. Nothing is executed and no result is accepted from the caller. Use `POST api/2.0/ai/ai/approve-tool-call` to supply a result instead. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Deny tool call
         * @param {AIApiAiDenyToolCallRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiDenyToolCall operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-deny-tool-call/
         * @throws {RequiredError}
         */
        aiDenyToolCall(requestParameters: AIApiAiDenyToolCallRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiSendWithStream200Response> {
            return localVarFp.aiDenyToolCall(requestParameters.aiToolCallData, options).then((request) => request(axios, basePath));
        },
        /**
         * Hands messages the user wrote while a reply runs to the round of that reply. The round is the one whose request carried the same `queueId` - `POST api/2.0/ai/ai/send-with-stream`, `approve-tool-call` or `deny-tool-call` - sent by the same user, and it takes messages from the moment the service\'s checks of its request have passed until its response ends. Each message is a user message like the round\'s own `userMessage`, with text or an attachment, and carries a client `id`: a message whose `id` the round already holds - from the `queuedMessages` of its request, from an earlier call or from an earlier message of this call - is taken once. The round stores a message where it next reads its queue: right after its user message when a send has not got past that yet, else once every tool call of an answer has its result. Its stream then yields `user-message-stored` with that `id` as `clientMessageId`, and the model answers the message in the same reply. A round that reads no more - its answer ends without a tool call, pauses for approval or is stopped - ends without storing what it took, so a message with no such event is the caller\'s to send again, in a later round. The answer is 409 when no round of this `queueId` and caller is open - the round\'s request is still being checked, the round has ended, opened no queue, or took its last message more than an hour ago - and when taking the messages would give the round more than 50 messages or more than 512 KiB of JSON from this route (the `queuedMessages` of its request not counted), in which case none of them is taken.
         * @summary Queue messages for a running reply
         * @param {AIApiAiQueueMessagesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiQueueMessages operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-queue-messages/
         * @throws {RequiredError}
         */
        aiQueueMessages(requestParameters: AIApiAiQueueMessagesRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiQueueMessages200Response> {
            return localVarFp.aiQueueMessages(requestParameters.aiQueueMessagesRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Re-rolls the last assistant reply of an existing thread: the previous reply and any tool-call hops after the last user message are replaced, and a fresh reply is streamed as newline-delimited `ChatEvent` objects against the unchanged prompt. The thread has to exist already, `threadId` is required, and no title is generated. A finished previous reply is kept as an earlier version in the new reply\'s `metadata.custom.replyVersions`, so the user can switch back to it; only the active version is the message\'s content and the history the model gets next. Unlike `send-with-stream` the profile is not verified before the stream opens, so an unusable model surfaces as an error frame inside the 200 rather than as a 4xx. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
         * @summary Regenerate stream
         * @param {AIApiAiRegenerateStreamRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiRegenerateStream operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-regenerate-stream/
         * @throws {RequiredError}
         */
        aiRegenerateStream(requestParameters: AIApiAiRegenerateStreamRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiSendWithStream200Response> {
            return localVarFp.aiRegenerateStream(requestParameters.aiRegenerateStreamRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Runs one AI action and returns the whole answer as a single JSON document. The model is the profile bound to `actionType`, falling back to the `Default` assignment slot, so this operation accepts no `profileId` of its own. `actionType` has to be a known action and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. Nothing is persisted - no thread is opened, no message is stored and no title is generated - which makes it the one to use for a stand-alone completion rather than for a conversation. `contextEntityId` is the folder or room the caller is in and sets the location of the round; `entityId` is the AI project the chat runs in, and is omitted outside a project. For a conversation that keeps its history, use `POST api/2.0/ai/ai/send-with-stream` instead. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
         * @summary Run an AI action
         * @param {AIApiAiSendRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSend operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send/
         * @throws {RequiredError}
         */
        aiSend(requestParameters: AIApiAiSendRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiThreadMessageLike> {
            return localVarFp.aiSend(requestParameters.aiSendRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Runs a free-form one-turn call against a system prompt supplied in the request, with no thread, no history and nothing persisted. The model is the explicit `profileId`, which has to name an existing profile, or the `Default` assignment slot when none is sent. `systemPrompt` is required and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. The shape of the answer depends on the body rather than on the route: with `isStream: true` it arrives as a newline-delimited stream of chat events, and without it as a single JSON document, so a client has to handle both; `isStream` has to be a real boolean when sent, a string is refused. With no thread there is no scope either: the entry the round is attributed to is `actionArgs.entityId`, which only this operation reads. Use `POST api/2.0/ai/ai/send` when the prompt should come from the portal\'s own action configuration instead of from the caller.
         * @summary Send custom
         * @param {AIApiAiSendCustomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSendCustom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-custom/
         * @throws {RequiredError}
         */
        aiSendCustom(requestParameters: AIApiAiSendCustomRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiThreadMessageLike> {
            return localVarFp.aiSendCustom(requestParameters.aiSendCustomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Runs one chat round and streams it back as newline-delimited `ChatEvent` objects. Omitting `threadId` opens a new thread, which requires that `entityId`, when sent, names an AI project the caller can chat in, and that a profile resolves; the user message and the reply are persisted either way, and a new thread also gets a generated title. `contextEntityId` is the folder or room the caller is in: it is the location the prompt describes and the folder a generated file is saved into (My documents when there is none); inside a project it is omitted and the project\'s folder context takes its place. The model is settled in a fixed order - the project\'s model inside a project overrides everything, then the explicit `profileId`, then the one stored on the thread, then the `Chat` assignment - and the effective profile is checked before the stream opens, so an unknown one fails with 400 rather than as an error buried in a 200. A tool call pauses the round and ends the stream; resume it with `POST api/2.0/ai/ai/approve-tool-call` or `POST api/2.0/ai/ai/deny-tool-call`. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored right after the round\'s user message. A `queueId` that a running round of the caller still holds is refused with 409.
         * @summary Send with stream
         * @param {AIApiAiSendWithStreamRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSendWithStream operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-with-stream/
         * @throws {RequiredError}
         */
        aiSendWithStream(requestParameters: AIApiAiSendWithStreamRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiSendWithStream200Response> {
            return localVarFp.aiSendWithStream(requestParameters.aiSendStreamBody, options).then((request) => request(axios, basePath));
        },
        /**
         * The same chat round as `send-with-stream`, re-encoded as a server-sent-events stream of OpenAI `chat.completion.chunk` objects terminated by a `[DONE]` sentinel. Thread handling, persistence, title generation and the checks made before the stream opens are identical - an empty user message, more attachments than the per-kind cap and a new thread that cannot be created are refused the same way - and a tool call ends the stream with `finish_reason: tool_calls` instead of a pause event - resume it through the same approve and deny operations. Choose this route only for a client that already speaks the OpenAI wire format; `POST api/2.0/ai/ai/send-with-stream` is the native one. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. `queuedMessages` carries the messages the user queued before the request left, stored right after the round\'s user message. A malformed `queuedMessages` or `queueId` is refused as on `send-with-stream`, but no `queueId` opens a live queue here: the stream reports no stored user message, so a caller could not tell which queued message the round took.
         * @summary Stream a chat in OpenAI format
         * @param {AIApiAiSendWithStreamOpenAIRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for aiSendWithStreamOpenAI operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/ai-send-with-stream-open-ai/
         * @throws {RequiredError}
         */
        aiSendWithStreamOpenAI(requestParameters: AIApiAiSendWithStreamOpenAIRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiOpenAIStreamChunk> {
            return localVarFp.aiSendWithStreamOpenAI(requestParameters.aiSendStreamBody, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for aiApproveToolCall operation in AIApi.
 * @export
 * @interface AIApiAiApproveToolCallRequest
 */
export interface AIApiAiApproveToolCallRequest {
    /**
     * 
     * @type {AiApproveToolCallRequest}
     * @memberof AIApiAiApproveToolCall
     */
    readonly aiApproveToolCallRequest: AiApproveToolCallRequest
}

/**
 * Request parameters for aiDenyToolCall operation in AIApi.
 * @export
 * @interface AIApiAiDenyToolCallRequest
 */
export interface AIApiAiDenyToolCallRequest {
    /**
     * 
     * @type {AiToolCallData}
     * @memberof AIApiAiDenyToolCall
     */
    readonly aiToolCallData: AiToolCallData
}

/**
 * Request parameters for aiQueueMessages operation in AIApi.
 * @export
 * @interface AIApiAiQueueMessagesRequest
 */
export interface AIApiAiQueueMessagesRequest {
    /**
     * The `queueId` the round\'s request carried, and the messages queued since that request left, oldest first, each with its client `id`.
     * @type {AiQueueMessagesRequest}
     * @memberof AIApiAiQueueMessages
     */
    readonly aiQueueMessagesRequest: AiQueueMessagesRequest
}

/**
 * Request parameters for aiRegenerateStream operation in AIApi.
 * @export
 * @interface AIApiAiRegenerateStreamRequest
 */
export interface AIApiAiRegenerateStreamRequest {
    /**
     * 
     * @type {AiRegenerateStreamRequest}
     * @memberof AIApiAiRegenerateStream
     */
    readonly aiRegenerateStreamRequest: AiRegenerateStreamRequest
}

/**
 * Request parameters for aiSend operation in AIApi.
 * @export
 * @interface AIApiAiSendRequest
 */
export interface AIApiAiSendRequest {
    /**
     * 
     * @type {AiSendRequest}
     * @memberof AIApiAiSend
     */
    readonly aiSendRequest: AiSendRequest
}

/**
 * Request parameters for aiSendCustom operation in AIApi.
 * @export
 * @interface AIApiAiSendCustomRequest
 */
export interface AIApiAiSendCustomRequest {
    /**
     * 
     * @type {AiSendCustomRequest}
     * @memberof AIApiAiSendCustom
     */
    readonly aiSendCustomRequest: AiSendCustomRequest
}

/**
 * Request parameters for aiSendWithStream operation in AIApi.
 * @export
 * @interface AIApiAiSendWithStreamRequest
 */
export interface AIApiAiSendWithStreamRequest {
    /**
     * 
     * @type {AiSendStreamBody}
     * @memberof AIApiAiSendWithStream
     */
    readonly aiSendStreamBody: AiSendStreamBody
}

/**
 * Request parameters for aiSendWithStreamOpenAI operation in AIApi.
 * @export
 * @interface AIApiAiSendWithStreamOpenAIRequest
 */
export interface AIApiAiSendWithStreamOpenAIRequest {
    /**
     * 
     * @type {AiSendStreamBody}
     * @memberof AIApiAiSendWithStreamOpenAI
     */
    readonly aiSendStreamBody: AiSendStreamBody
}

/**
 * AIApi - object-oriented interface
 * @export
 * @class AIApi
 * @extends {BaseAPI}
 */
export class AIApi extends BaseAPI {
    /**
     * Resumes a chat round that a tool call has paused, and streams the continuation as newline-delimited `ChatEvent` objects. The result supplied in the request is persisted onto the assistant message that issued the call, so the tool is not executed here - the caller runs it and reports the outcome. The round continues against the augmented history and may pause again on a further tool call. Call `POST api/2.0/ai/ai/deny-tool-call` instead to refuse the call and let the model answer without it. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
     * @summary Approve tool call
     * @param {AIAIApiAiApproveToolCallRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiApproveToolCall(requestParameters: AIApiAiApproveToolCallRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiApproveToolCall(requestParameters.aiApproveToolCallRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Refuses the tool call a chat round is paused on and resumes it immediately, streaming the continuation as newline-delimited `ChatEvent` objects. The literal `User deny tool call` is persisted in place of the tool result, so the model sees an explicit refusal rather than a missing answer and may reply without the tool or ask for something else. Nothing is executed and no result is accepted from the caller. Use `POST api/2.0/ai/ai/approve-tool-call` to supply a result instead. The project context is applied again on resume: when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored once every tool call of the answer has its result. A `queueId` that a running round of the caller still holds is refused with 409.
     * @summary Deny tool call
     * @param {AIAIApiAiDenyToolCallRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiDenyToolCall(requestParameters: AIApiAiDenyToolCallRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiDenyToolCall(requestParameters.aiToolCallData, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Hands messages the user wrote while a reply runs to the round of that reply. The round is the one whose request carried the same `queueId` - `POST api/2.0/ai/ai/send-with-stream`, `approve-tool-call` or `deny-tool-call` - sent by the same user, and it takes messages from the moment the service\'s checks of its request have passed until its response ends. Each message is a user message like the round\'s own `userMessage`, with text or an attachment, and carries a client `id`: a message whose `id` the round already holds - from the `queuedMessages` of its request, from an earlier call or from an earlier message of this call - is taken once. The round stores a message where it next reads its queue: right after its user message when a send has not got past that yet, else once every tool call of an answer has its result. Its stream then yields `user-message-stored` with that `id` as `clientMessageId`, and the model answers the message in the same reply. A round that reads no more - its answer ends without a tool call, pauses for approval or is stopped - ends without storing what it took, so a message with no such event is the caller\'s to send again, in a later round. The answer is 409 when no round of this `queueId` and caller is open - the round\'s request is still being checked, the round has ended, opened no queue, or took its last message more than an hour ago - and when taking the messages would give the round more than 50 messages or more than 512 KiB of JSON from this route (the `queuedMessages` of its request not counted), in which case none of them is taken.
     * @summary Queue messages for a running reply
     * @param {AIAIApiAiQueueMessagesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiQueueMessages(requestParameters: AIApiAiQueueMessagesRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiQueueMessages(requestParameters.aiQueueMessagesRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Re-rolls the last assistant reply of an existing thread: the previous reply and any tool-call hops after the last user message are replaced, and a fresh reply is streamed as newline-delimited `ChatEvent` objects against the unchanged prompt. The thread has to exist already, `threadId` is required, and no title is generated. A finished previous reply is kept as an earlier version in the new reply\'s `metadata.custom.replyVersions`, so the user can switch back to it; only the active version is the message\'s content and the history the model gets next. Unlike `send-with-stream` the profile is not verified before the stream opens, so an unusable model surfaces as an error frame inside the 200 rather than as a 4xx. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
     * @summary Regenerate stream
     * @param {AIAIApiAiRegenerateStreamRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiRegenerateStream(requestParameters: AIApiAiRegenerateStreamRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiRegenerateStream(requestParameters.aiRegenerateStreamRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Runs one AI action and returns the whole answer as a single JSON document. The model is the profile bound to `actionType`, falling back to the `Default` assignment slot, so this operation accepts no `profileId` of its own. `actionType` has to be a known action and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. Nothing is persisted - no thread is opened, no message is stored and no title is generated - which makes it the one to use for a stand-alone completion rather than for a conversation. `contextEntityId` is the folder or room the caller is in and sets the location of the round; `entityId` is the AI project the chat runs in, and is omitted outside a project. For a conversation that keeps its history, use `POST api/2.0/ai/ai/send-with-stream` instead. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.
     * @summary Run an AI action
     * @param {AIAIApiAiSendRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiSend(requestParameters: AIApiAiSendRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiSend(requestParameters.aiSendRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Runs a free-form one-turn call against a system prompt supplied in the request, with no thread, no history and nothing persisted. The model is the explicit `profileId`, which has to name an existing profile, or the `Default` assignment slot when none is sent. `systemPrompt` is required and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. The shape of the answer depends on the body rather than on the route: with `isStream: true` it arrives as a newline-delimited stream of chat events, and without it as a single JSON document, so a client has to handle both; `isStream` has to be a real boolean when sent, a string is refused. With no thread there is no scope either: the entry the round is attributed to is `actionArgs.entityId`, which only this operation reads. Use `POST api/2.0/ai/ai/send` when the prompt should come from the portal\'s own action configuration instead of from the caller.
     * @summary Send custom
     * @param {AIAIApiAiSendCustomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiSendCustom(requestParameters: AIApiAiSendCustomRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiSendCustom(requestParameters.aiSendCustomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Runs one chat round and streams it back as newline-delimited `ChatEvent` objects. Omitting `threadId` opens a new thread, which requires that `entityId`, when sent, names an AI project the caller can chat in, and that a profile resolves; the user message and the reply are persisted either way, and a new thread also gets a generated title. `contextEntityId` is the folder or room the caller is in: it is the location the prompt describes and the folder a generated file is saved into (My documents when there is none); inside a project it is omitted and the project\'s folder context takes its place. The model is settled in a fixed order - the project\'s model inside a project overrides everything, then the explicit `profileId`, then the one stored on the thread, then the `Chat` assignment - and the effective profile is checked before the stream opens, so an unknown one fails with 400 rather than as an error buried in a 200. A tool call pauses the round and ends the stream; resume it with `POST api/2.0/ai/ai/approve-tool-call` or `POST api/2.0/ai/ai/deny-tool-call`. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. A `queueId` lets `POST api/2.0/ai/ai/queue-messages` hand the round messages the user writes while it runs; `queuedMessages` carries those queued before the request left, stored right after the round\'s user message. A `queueId` that a running round of the caller still holds is refused with 409.
     * @summary Send with stream
     * @param {AIAIApiAiSendWithStreamRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiSendWithStream(requestParameters: AIApiAiSendWithStreamRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiSendWithStream(requestParameters.aiSendStreamBody, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * The same chat round as `send-with-stream`, re-encoded as a server-sent-events stream of OpenAI `chat.completion.chunk` objects terminated by a `[DONE]` sentinel. Thread handling, persistence, title generation and the checks made before the stream opens are identical - an empty user message, more attachments than the per-kind cap and a new thread that cannot be created are refused the same way - and a tool call ends the stream with `finish_reason: tool_calls` instead of a pause event - resume it through the same approve and deny operations. Choose this route only for a client that already speaks the OpenAI wire format; `POST api/2.0/ai/ai/send-with-stream` is the native one. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project\'s own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`. `queuedMessages` carries the messages the user queued before the request left, stored right after the round\'s user message. A malformed `queuedMessages` or `queueId` is refused as on `send-with-stream`, but no `queueId` opens a live queue here: the stream reports no stored user message, so a caller could not tell which queued message the round took.
     * @summary Stream a chat in OpenAI format
     * @param {AIAIApiAiSendWithStreamOpenAIRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof AIApi
     */
    public aiSendWithStreamOpenAI(requestParameters: AIApiAiSendWithStreamOpenAIRequest, options?: RawAxiosRequestConfig) {
        return AIApiFp(this.configuration).aiSendWithStreamOpenAI(requestParameters.aiSendStreamBody, options).then((request) => request(this.axios, this.basePath));
    }
}

