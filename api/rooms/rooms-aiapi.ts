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
import type { AiProjectModelWrapper } from '../../models';
// @ts-ignore
import type { AiProjectSourcesWrapper } from '../../models';
// @ts-ignore
import type { AiRoomProjectArrayWrapper } from '../../models';
// @ts-ignore
import type { AiSkillsWrapper } from '../../models';
// @ts-ignore
import type { CreateKnowledgeBaseFromRoomRequest } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { FileArrayWrapper } from '../../models';
// @ts-ignore
import type { KnowledgeBaseCreatingStatusArrayWrapper } from '../../models';
// @ts-ignore
import type { KnowledgeBaseCreatingStatusWrapper } from '../../models';
// @ts-ignore
import type { KnowledgeBaseSourceSummaryWrapper } from '../../models';
// @ts-ignore
import type { LinkAiProjectSourcesRequest } from '../../models';
// @ts-ignore
import type { SortOrder } from '../../models';
// @ts-ignore
import type { UnlinkAiProjectSourcesRequest } from '../../models';
// @ts-ignore
import type { UpdateAiProjectModelRequest } from '../../models';
/**
 * RoomsAIApi - axios parameter creator
 * @export
 */
export const RoomsAIApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Starts a job that makes a knowledge base from a room and returns the progress record of the job.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call queues work. The knowledge base does not exist yet when the response arrives.  Pass `id` of the answer to `GET api/2.0/files/rooms/knowledgebase/status` and repeat it until `isCompleted` is true.  A non-null `error` means that the job failed or stopped. A failed job deletes its copies and the knowledge base.  It keeps the knowledge base if it holds a folder or a file the job did not copy.  The job fails if the room has no eligible file when it runs. It then creates no knowledge base.  The job copies the current version of every eligible file into the root of the knowledge base.  Folders are not kept. A copy whose name is taken gets a free name.  The source room is not changed. Its members, links, tags, logo, and settings are not carried over.  The job skips a file that it cannot copy and counts it in `skippedCount`.  Each copied file is queued for indexing.  Each call starts a new job, even while other jobs of yours are queued or running.  The job checks the AI agent limit again when it creates the knowledge base. Past the limit, it ends with an `error`.  The call returns 400 if the body cannot be read, or if `title` is missing, blank or too long.  It also returns 400 for a protected room without `confirmProtected`.  Call `GET api/2.0/files/rooms/{id}/knowledgebase/summary` first to see whether the room is protected and has eligible files.  It returns 402 if the portal reached the AI agent limit of its plan.  It also returns 402 if the tariff of the portal is restricted.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  Raises the `knowledgeBase.created` webhook once the queued job creates the knowledge base. Raises the `file.copied` webhook for each file the queued job copies. Raises the `file.deleted` webhook for each copy a failed job deletes from a knowledge base it keeps. Raises the `knowledgeBase.deleted` webhook when a failed job deletes the knowledge base it created.
         * @summary Create knowledge base from a room
         * @param {number} id ID of the room to take the files from, as `GET api/2.0/files/rooms` lists it.
         * @param {CreateKnowledgeBaseFromRoomRequest} createKnowledgeBaseFromRoomRequest The parameters of the knowledge base.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createKnowledgeBaseFromRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-knowledge-base-from-room/
         */
        createKnowledgeBaseFromRoom: async (id: number, createKnowledgeBaseFromRoomRequest: CreateKnowledgeBaseFromRoomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('createKnowledgeBaseFromRoom', 'id', id)
            // verify required parameter 'createKnowledgeBaseFromRoomRequest' is not null or undefined
            assertParamExists('createKnowledgeBaseFromRoom', 'createKnowledgeBaseFromRoomRequest', createKnowledgeBaseFromRoomRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/knowledgebase`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(createKnowledgeBaseFromRoomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the progress of the jobs that `POST api/2.0/files/rooms/{id}/knowledgebase` started for your account.  Pass `id` to read one job. Without it, the call lists all your jobs, oldest first.  Any signed-in user can call it. The call shows only the jobs of your own account.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}` to read the room.  A non-null `error` means that the job failed. The job then deletes the knowledge base and sets `roomId` to -1.  If `roomId` still names a room next to an `error`, the job kept that room.  It keeps a room it cannot delete, or one that holds a folder or a file it did not copy.  From a room it keeps, it deletes the copies it can name. A stopped job may leave some copies.  If the job fails while it creates the knowledge base, `roomId` stays -1, even if the room was saved.  If the worker stops before the job ends, the job deletes nothing. Its record is gone within about 11 minutes.  The record is kept for about 11 minutes after the job ends.  A job that waits in the queue for more than 11 minutes is missing from the list until it ends.  Read with its `id`, it is shown again once it starts.  If you have no job, or none with this `id`, the list is empty.  It returns 403 if AI features are turned off on the portal.  It also returns 402 if the tariff of the portal is restricted.
         * @summary Get the knowledge base creation progress
         * @param {string} [id] The job to report on, as `id` of the answer that started it. Without it, every job of the caller is reported.  An ID that is not among the caller\'s jobs gives an empty list, not an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getKnowledgeBaseCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-knowledge-base-creating-status/
         */
        getKnowledgeBaseCreatingStatus: async (id?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/knowledgebase/status`;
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

            if (id !== undefined) {
                localVarQueryParameter['id'] = id;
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
         * Returns what a knowledge base made from a room would take and what it would leave out.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call is read-only. Call it before `POST api/2.0/files/rooms/{id}/knowledgebase`.  It counts the files at every depth of the room.  Files in the form filling folders of a Form filling room or a Virtual Data Room are left out.  Each skipped file is counted under one reason.  A file the caller cannot read is neither counted nor listed.  If the caller may not copy or download files of the room, every readable file counts as `noAccess`.  The call reads no more than 2000 files of the room, for no more than 20 seconds.  If it stops before the last file, `complete` is false and the counts cover only the files it looked at.  The `files` list names at most 1000 of the counted files, those with the lowest IDs.  The numbers describe the room at the moment of the call. The job counts again when it copies.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  It returns 402 if the tariff of the portal is restricted.
         * @summary Get the knowledge base source summary
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getKnowledgeBaseSourceSummary operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-knowledge-base-source-summary/
         */
        getKnowledgeBaseSourceSummary: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getKnowledgeBaseSourceSummary', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/knowledgebase/summary`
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
         * Returns the AI model selected for the chat of an AI agent, as the ID of an AI model profile.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns only the agent\'s own choice.  If `profileId` is null, the chat uses the portal-wide model, which this call does not return.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To change the model, use `PUT api/2.0/files/rooms/{id}/model`.
         * @summary Get the AI agent model
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProjectModel operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-project-model/
         */
        getProjectModel: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getProjectModel', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/model`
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
         * Returns the skill sets and knowledge bases linked to an AI agent as its sources.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns the two kinds of rooms in separate lists.  Both lists are empty when nothing is linked.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To link sources, use `POST api/2.0/files/rooms/{id}/sources`.  To unlink them, use `DELETE api/2.0/files/rooms/{id}/sources`.
         * @summary Get the AI agent sources
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-project-sources/
         */
        getProjectSources: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getProjectSources', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/sources`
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
         * Returns the AI agents that use a knowledge base or skill set as a source, one page at a time.  Requires read access to the room. Other callers get 403.  The call is read-only.  It lists only the agents the caller created or is a member of, for a DocSpace admin too.  So the list can be shorter than `linkedProjectsCount` of the room, which counts every agent.  The call sorts the agents by title.  The total in the answer counts the listed agents of all pages.  A room that no listed agent uses gives an empty list.  An unknown ID or another kind of room, such as an AI agent, returns 404.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To see the sources of an agent, use `GET api/2.0/files/rooms/{id}/sources`.
         * @summary Get the AI agents of a room
         * @param {number} id ID of the knowledge base or skill set. Take it from `GET api/2.0/files/rooms` with `searchArea=AiHub`.
         * @param {number} [count] The size of the page: the maximum number of agents to return.
         * @param {number} [startIndex] The number of agents to skip from the start of the list sorted by title.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomProjects operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-projects/
         */
        getRoomProjects: async (id: number, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomProjects', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/projects`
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

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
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
         * Returns the skills of a skill set, or of the skill sets linked to an AI agent.  Requires read access to the room or the agent. Other callers get 403.  The call is read-only.  For an agent, it lists the linked skill sets but no knowledge bases.  It sorts the rooms by title, then by ID.  It sorts the skills of a room by file name, then by `id`.  The call lists a room without skills with an empty `skills` list.  An agent without linked skill sets gives an empty `rooms` list.  An unknown ID or another kind of room, such as a knowledge base, returns 404.  It also returns 403 if AI features are turned off on the portal.  To get the skills of several skill sets, use `GET api/2.0/files/rooms/skills`.
         * @summary Get the skills of an AI room
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomSkills operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-skills/
         */
        getRoomSkills: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomSkills', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/skills`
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
         * Returns the skills of several skill sets.  Any signed-in user can call it.  The call is read-only.  It returns only the skill sets that the caller can read.  It leaves out unknown IDs and other kinds of rooms without an error.  Each room appears once, even if its ID repeats.  A room without skills has an empty `skills` list.  The call returns 400 if `roomIds` is empty or has more than 20 items.  It returns 403 if AI features are turned off on the portal.  To get the skills of one room or of an AI agent, use `GET api/2.0/files/rooms/{id}/skills`.
         * @summary Get the skills of skill sets
         * @param {Set<number>} [roomIds] IDs of the skill sets, one `roomIds` query item per room; 1 to 20 items.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsSkills operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-skills/
         */
        getRoomsSkills: async (roomIds?: Set<number>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/skills`;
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

            if (roomIds) {
                localVarQueryParameter['roomIds'] = Array.from(roomIds);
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
         * Returns the artifacts of a thread of an AI agent, one page at a time.  They are the files that the chat tools created in the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no artifacts yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the user sent with the messages of the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/attachments`.
         * @summary Get the AI thread artifacts
         * @param {number} id ID of the AI agent the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea`  set to `AiHub`, which lists the AI agents together with the other AI rooms.
         * @param {string} threadId ID of a thread the caller started with the agent. Take it from `GET api/2.0/ai/threads/list` with `entityId`  set to the agent ID.
         * @param {number} [count] The maximum number of files to return.
         * @param {number} [startIndex] The number of files to skip.
         * @param {string} [sortBy] The name of the field the files are ordered by, matched case-insensitively against the file sort fields:  `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`,  `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies.
         * @param {SortOrder} [sortOrder] The sort order.
         * @param {string} [filterValue] The text to search for in the file titles.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThreadArtifacts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-thread-artifacts/
         */
        getThreadArtifacts: async (id: number, threadId: string, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getThreadArtifacts', 'id', id)
            // verify required parameter 'threadId' is not null or undefined
            assertParamExists('getThreadArtifacts', 'threadId', threadId)

            const localVarPath = `/api/2.0/files/rooms/{id}/threads/{threadId}/artifacts`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)))
                .replace(`{${"threadId"}}`, encodeURIComponent(String(threadId)));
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

            if (sortBy !== undefined) {
                localVarQueryParameter['sortBy'] = sortBy;
            }

            if (sortOrder !== undefined) {
                localVarQueryParameter['sortOrder'] = sortOrder;
            }

            if (filterValue !== undefined) {
                localVarQueryParameter['filterValue'] = filterValue;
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
         * Returns the attachments of a thread of an AI agent, one page at a time.  They are the files that the user sent with the messages of the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no attachments yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the chat tools created in the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/artifacts`.
         * @summary Get the AI thread attachments
         * @param {number} id ID of the AI agent the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea`  set to `AiHub`, which lists the AI agents together with the other AI rooms.
         * @param {string} threadId ID of a thread the caller started with the agent. Take it from `GET api/2.0/ai/threads/list` with `entityId`  set to the agent ID.
         * @param {number} [count] The maximum number of files to return.
         * @param {number} [startIndex] The number of files to skip.
         * @param {string} [sortBy] The name of the field the files are ordered by, matched case-insensitively against the file sort fields:  `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`,  `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies.
         * @param {SortOrder} [sortOrder] The sort order.
         * @param {string} [filterValue] The text to search for in the file titles.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThreadAttachments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-thread-attachments/
         */
        getThreadAttachments: async (id: number, threadId: string, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getThreadAttachments', 'id', id)
            // verify required parameter 'threadId' is not null or undefined
            assertParamExists('getThreadAttachments', 'threadId', threadId)

            const localVarPath = `/api/2.0/files/rooms/{id}/threads/{threadId}/attachments`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)))
                .replace(`{${"threadId"}}`, encodeURIComponent(String(threadId)));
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

            if (sortBy !== undefined) {
                localVarQueryParameter['sortBy'] = sortBy;
            }

            if (sortOrder !== undefined) {
                localVarQueryParameter['sortOrder'] = sortOrder;
            }

            if (filterValue !== undefined) {
                localVarQueryParameter['filterValue'] = filterValue;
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
         * Links skill sets and knowledge bases to an AI agent as its sources.  Every agent member then gets read access to these rooms.  A member with a higher role in a room keeps that role.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  Each listed room must be a skill set or knowledge base the caller can read.  Read access that comes only from a membership of another agent does not count.  If any room fails this check, the call returns 400 and links nothing.  The call changes data and skips rooms that are already linked.  So you can repeat it with the same body.  It returns 400 if `roomIds` is empty or too long.  It also returns 400 if the agent would hold more than 20 rooms of one kind.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call links a new source.
         * @summary Link sources to an AI agent
         * @param {number} id ID of the agent.
         * @param {LinkAiProjectSourcesRequest} linkAiProjectSourcesRequest The rooms to link.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for linkProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/link-project-sources/
         */
        linkProjectSources: async (id: number, linkAiProjectSourcesRequest: LinkAiProjectSourcesRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('linkProjectSources', 'id', id)
            // verify required parameter 'linkAiProjectSourcesRequest' is not null or undefined
            assertParamExists('linkProjectSources', 'linkAiProjectSourcesRequest', linkAiProjectSourcesRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/sources`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(linkAiProjectSourcesRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Selects the AI model that answers in the chat of an AI agent.  The new choice replaces the previous one for every agent member.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  The call changes data, and a repeated call with the same body changes nothing.  No call clears the selection and returns the agent to the portal-wide model.  The call returns 400 for an invalid body or an unknown `profileId`.  It also returns 400 if the profile serves only other tasks, such as image generation.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  Raises the `agent.updated` webhook for the AI agent, only when the call selects another model.
         * @summary Set the AI agent model
         * @param {number} id ID of the agent.
         * @param {UpdateAiProjectModelRequest} updateAiProjectModelRequest The model to set.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setProjectModel operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-project-model/
         */
        setProjectModel: async (id: number, updateAiProjectModelRequest: UpdateAiProjectModelRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setProjectModel', 'id', id)
            // verify required parameter 'updateAiProjectModelRequest' is not null or undefined
            assertParamExists('setProjectModel', 'updateAiProjectModelRequest', updateAiProjectModelRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/model`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateAiProjectModelRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Unlinks skill sets and knowledge bases from an AI agent.  Agent members then lose the read access that the link gave them.  The rooms themselves do not change.  Requires the right to manage the agent. Other callers get 403, even a manager of the listed rooms.  The call does not check rights on the rooms.  The call changes data and ignores IDs that are not linked to the agent.  So you can repeat it with the same body.  The call returns 400 if `roomIds` is empty or too long.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call unlinks a linked source.
         * @summary Unlink sources from an AI agent
         * @param {number} id ID of the agent.
         * @param {UnlinkAiProjectSourcesRequest} unlinkAiProjectSourcesRequest The rooms to unlink.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unlinkProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-project-sources/
         */
        unlinkProjectSources: async (id: number, unlinkAiProjectSourcesRequest: UnlinkAiProjectSourcesRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('unlinkProjectSources', 'id', id)
            // verify required parameter 'unlinkAiProjectSourcesRequest' is not null or undefined
            assertParamExists('unlinkProjectSources', 'unlinkAiProjectSourcesRequest', unlinkAiProjectSourcesRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/sources`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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


    
            localVarHeaderParameter['Content-Type'] = 'application/json';

            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = serializeDataIfNeeded(unlinkAiProjectSourcesRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * RoomsAIApi - functional programming interface
 * @export
 */
export const RoomsAIApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = RoomsAIApiAxiosParamCreator(configuration)
    return {
        /**
         * Starts a job that makes a knowledge base from a room and returns the progress record of the job.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call queues work. The knowledge base does not exist yet when the response arrives.  Pass `id` of the answer to `GET api/2.0/files/rooms/knowledgebase/status` and repeat it until `isCompleted` is true.  A non-null `error` means that the job failed or stopped. A failed job deletes its copies and the knowledge base.  It keeps the knowledge base if it holds a folder or a file the job did not copy.  The job fails if the room has no eligible file when it runs. It then creates no knowledge base.  The job copies the current version of every eligible file into the root of the knowledge base.  Folders are not kept. A copy whose name is taken gets a free name.  The source room is not changed. Its members, links, tags, logo, and settings are not carried over.  The job skips a file that it cannot copy and counts it in `skippedCount`.  Each copied file is queued for indexing.  Each call starts a new job, even while other jobs of yours are queued or running.  The job checks the AI agent limit again when it creates the knowledge base. Past the limit, it ends with an `error`.  The call returns 400 if the body cannot be read, or if `title` is missing, blank or too long.  It also returns 400 for a protected room without `confirmProtected`.  Call `GET api/2.0/files/rooms/{id}/knowledgebase/summary` first to see whether the room is protected and has eligible files.  It returns 402 if the portal reached the AI agent limit of its plan.  It also returns 402 if the tariff of the portal is restricted.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  Raises the `knowledgeBase.created` webhook once the queued job creates the knowledge base. Raises the `file.copied` webhook for each file the queued job copies. Raises the `file.deleted` webhook for each copy a failed job deletes from a knowledge base it keeps. Raises the `knowledgeBase.deleted` webhook when a failed job deletes the knowledge base it created.
         * @summary Create knowledge base from a room
         * @param {number} id ID of the room to take the files from, as `GET api/2.0/files/rooms` lists it.
         * @param {CreateKnowledgeBaseFromRoomRequest} createKnowledgeBaseFromRoomRequest The parameters of the knowledge base.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createKnowledgeBaseFromRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-knowledge-base-from-room/
         */
        async createKnowledgeBaseFromRoom(id: number, createKnowledgeBaseFromRoomRequest: CreateKnowledgeBaseFromRoomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<KnowledgeBaseCreatingStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createKnowledgeBaseFromRoom(id, createKnowledgeBaseFromRoomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.createKnowledgeBaseFromRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the progress of the jobs that `POST api/2.0/files/rooms/{id}/knowledgebase` started for your account.  Pass `id` to read one job. Without it, the call lists all your jobs, oldest first.  Any signed-in user can call it. The call shows only the jobs of your own account.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}` to read the room.  A non-null `error` means that the job failed. The job then deletes the knowledge base and sets `roomId` to -1.  If `roomId` still names a room next to an `error`, the job kept that room.  It keeps a room it cannot delete, or one that holds a folder or a file it did not copy.  From a room it keeps, it deletes the copies it can name. A stopped job may leave some copies.  If the job fails while it creates the knowledge base, `roomId` stays -1, even if the room was saved.  If the worker stops before the job ends, the job deletes nothing. Its record is gone within about 11 minutes.  The record is kept for about 11 minutes after the job ends.  A job that waits in the queue for more than 11 minutes is missing from the list until it ends.  Read with its `id`, it is shown again once it starts.  If you have no job, or none with this `id`, the list is empty.  It returns 403 if AI features are turned off on the portal.  It also returns 402 if the tariff of the portal is restricted.
         * @summary Get the knowledge base creation progress
         * @param {string} [id] The job to report on, as `id` of the answer that started it. Without it, every job of the caller is reported.  An ID that is not among the caller\'s jobs gives an empty list, not an error.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getKnowledgeBaseCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-knowledge-base-creating-status/
         */
        async getKnowledgeBaseCreatingStatus(id?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<KnowledgeBaseCreatingStatusArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getKnowledgeBaseCreatingStatus(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getKnowledgeBaseCreatingStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns what a knowledge base made from a room would take and what it would leave out.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call is read-only. Call it before `POST api/2.0/files/rooms/{id}/knowledgebase`.  It counts the files at every depth of the room.  Files in the form filling folders of a Form filling room or a Virtual Data Room are left out.  Each skipped file is counted under one reason.  A file the caller cannot read is neither counted nor listed.  If the caller may not copy or download files of the room, every readable file counts as `noAccess`.  The call reads no more than 2000 files of the room, for no more than 20 seconds.  If it stops before the last file, `complete` is false and the counts cover only the files it looked at.  The `files` list names at most 1000 of the counted files, those with the lowest IDs.  The numbers describe the room at the moment of the call. The job counts again when it copies.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  It returns 402 if the tariff of the portal is restricted.
         * @summary Get the knowledge base source summary
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getKnowledgeBaseSourceSummary operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-knowledge-base-source-summary/
         */
        async getKnowledgeBaseSourceSummary(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<KnowledgeBaseSourceSummaryWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getKnowledgeBaseSourceSummary(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getKnowledgeBaseSourceSummary']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the AI model selected for the chat of an AI agent, as the ID of an AI model profile.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns only the agent\'s own choice.  If `profileId` is null, the chat uses the portal-wide model, which this call does not return.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To change the model, use `PUT api/2.0/files/rooms/{id}/model`.
         * @summary Get the AI agent model
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProjectModel operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-project-model/
         */
        async getProjectModel(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiProjectModelWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getProjectModel(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getProjectModel']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the skill sets and knowledge bases linked to an AI agent as its sources.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns the two kinds of rooms in separate lists.  Both lists are empty when nothing is linked.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To link sources, use `POST api/2.0/files/rooms/{id}/sources`.  To unlink them, use `DELETE api/2.0/files/rooms/{id}/sources`.
         * @summary Get the AI agent sources
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-project-sources/
         */
        async getProjectSources(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiProjectSourcesWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getProjectSources(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getProjectSources']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the AI agents that use a knowledge base or skill set as a source, one page at a time.  Requires read access to the room. Other callers get 403.  The call is read-only.  It lists only the agents the caller created or is a member of, for a DocSpace admin too.  So the list can be shorter than `linkedProjectsCount` of the room, which counts every agent.  The call sorts the agents by title.  The total in the answer counts the listed agents of all pages.  A room that no listed agent uses gives an empty list.  An unknown ID or another kind of room, such as an AI agent, returns 404.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To see the sources of an agent, use `GET api/2.0/files/rooms/{id}/sources`.
         * @summary Get the AI agents of a room
         * @param {number} id ID of the knowledge base or skill set. Take it from `GET api/2.0/files/rooms` with `searchArea=AiHub`.
         * @param {number} [count] The size of the page: the maximum number of agents to return.
         * @param {number} [startIndex] The number of agents to skip from the start of the list sorted by title.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomProjects operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-projects/
         */
        async getRoomProjects(id: number, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiRoomProjectArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomProjects(id, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getRoomProjects']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the skills of a skill set, or of the skill sets linked to an AI agent.  Requires read access to the room or the agent. Other callers get 403.  The call is read-only.  For an agent, it lists the linked skill sets but no knowledge bases.  It sorts the rooms by title, then by ID.  It sorts the skills of a room by file name, then by `id`.  The call lists a room without skills with an empty `skills` list.  An agent without linked skill sets gives an empty `rooms` list.  An unknown ID or another kind of room, such as a knowledge base, returns 404.  It also returns 403 if AI features are turned off on the portal.  To get the skills of several skill sets, use `GET api/2.0/files/rooms/skills`.
         * @summary Get the skills of an AI room
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomSkills operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-skills/
         */
        async getRoomSkills(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSkillsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomSkills(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getRoomSkills']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the skills of several skill sets.  Any signed-in user can call it.  The call is read-only.  It returns only the skill sets that the caller can read.  It leaves out unknown IDs and other kinds of rooms without an error.  Each room appears once, even if its ID repeats.  A room without skills has an empty `skills` list.  The call returns 400 if `roomIds` is empty or has more than 20 items.  It returns 403 if AI features are turned off on the portal.  To get the skills of one room or of an AI agent, use `GET api/2.0/files/rooms/{id}/skills`.
         * @summary Get the skills of skill sets
         * @param {Set<number>} [roomIds] IDs of the skill sets, one `roomIds` query item per room; 1 to 20 items.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsSkills operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-skills/
         */
        async getRoomsSkills(roomIds?: Set<number>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiSkillsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomsSkills(roomIds, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getRoomsSkills']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the artifacts of a thread of an AI agent, one page at a time.  They are the files that the chat tools created in the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no artifacts yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the user sent with the messages of the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/attachments`.
         * @summary Get the AI thread artifacts
         * @param {number} id ID of the AI agent the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea`  set to `AiHub`, which lists the AI agents together with the other AI rooms.
         * @param {string} threadId ID of a thread the caller started with the agent. Take it from `GET api/2.0/ai/threads/list` with `entityId`  set to the agent ID.
         * @param {number} [count] The maximum number of files to return.
         * @param {number} [startIndex] The number of files to skip.
         * @param {string} [sortBy] The name of the field the files are ordered by, matched case-insensitively against the file sort fields:  `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`,  `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies.
         * @param {SortOrder} [sortOrder] The sort order.
         * @param {string} [filterValue] The text to search for in the file titles.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThreadArtifacts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-thread-artifacts/
         */
        async getThreadArtifacts(id: number, threadId: string, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getThreadArtifacts(id, threadId, count, startIndex, sortBy, sortOrder, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getThreadArtifacts']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the attachments of a thread of an AI agent, one page at a time.  They are the files that the user sent with the messages of the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no attachments yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the chat tools created in the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/artifacts`.
         * @summary Get the AI thread attachments
         * @param {number} id ID of the AI agent the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea`  set to `AiHub`, which lists the AI agents together with the other AI rooms.
         * @param {string} threadId ID of a thread the caller started with the agent. Take it from `GET api/2.0/ai/threads/list` with `entityId`  set to the agent ID.
         * @param {number} [count] The maximum number of files to return.
         * @param {number} [startIndex] The number of files to skip.
         * @param {string} [sortBy] The name of the field the files are ordered by, matched case-insensitively against the file sort fields:  `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`,  `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies.
         * @param {SortOrder} [sortOrder] The sort order.
         * @param {string} [filterValue] The text to search for in the file titles.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getThreadAttachments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-thread-attachments/
         */
        async getThreadAttachments(id: number, threadId: string, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getThreadAttachments(id, threadId, count, startIndex, sortBy, sortOrder, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.getThreadAttachments']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Links skill sets and knowledge bases to an AI agent as its sources.  Every agent member then gets read access to these rooms.  A member with a higher role in a room keeps that role.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  Each listed room must be a skill set or knowledge base the caller can read.  Read access that comes only from a membership of another agent does not count.  If any room fails this check, the call returns 400 and links nothing.  The call changes data and skips rooms that are already linked.  So you can repeat it with the same body.  It returns 400 if `roomIds` is empty or too long.  It also returns 400 if the agent would hold more than 20 rooms of one kind.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call links a new source.
         * @summary Link sources to an AI agent
         * @param {number} id ID of the agent.
         * @param {LinkAiProjectSourcesRequest} linkAiProjectSourcesRequest The rooms to link.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for linkProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/link-project-sources/
         */
        async linkProjectSources(id: number, linkAiProjectSourcesRequest: LinkAiProjectSourcesRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.linkProjectSources(id, linkAiProjectSourcesRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.linkProjectSources']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Selects the AI model that answers in the chat of an AI agent.  The new choice replaces the previous one for every agent member.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  The call changes data, and a repeated call with the same body changes nothing.  No call clears the selection and returns the agent to the portal-wide model.  The call returns 400 for an invalid body or an unknown `profileId`.  It also returns 400 if the profile serves only other tasks, such as image generation.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  Raises the `agent.updated` webhook for the AI agent, only when the call selects another model.
         * @summary Set the AI agent model
         * @param {number} id ID of the agent.
         * @param {UpdateAiProjectModelRequest} updateAiProjectModelRequest The model to set.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setProjectModel operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-project-model/
         */
        async setProjectModel(id: number, updateAiProjectModelRequest: UpdateAiProjectModelRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiProjectModelWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setProjectModel(id, updateAiProjectModelRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.setProjectModel']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Unlinks skill sets and knowledge bases from an AI agent.  Agent members then lose the read access that the link gave them.  The rooms themselves do not change.  Requires the right to manage the agent. Other callers get 403, even a manager of the listed rooms.  The call does not check rights on the rooms.  The call changes data and ignores IDs that are not linked to the agent.  So you can repeat it with the same body.  The call returns 400 if `roomIds` is empty or too long.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call unlinks a linked source.
         * @summary Unlink sources from an AI agent
         * @param {number} id ID of the agent.
         * @param {UnlinkAiProjectSourcesRequest} unlinkAiProjectSourcesRequest The rooms to unlink.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unlinkProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-project-sources/
         */
        async unlinkProjectSources(id: number, unlinkAiProjectSourcesRequest: UnlinkAiProjectSourcesRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unlinkProjectSources(id, unlinkAiProjectSourcesRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsAIApi.unlinkProjectSources']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * RoomsAIApi - factory interface
 * @export
 */
export const RoomsAIApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = RoomsAIApiFp(configuration)
    return {
        /**
         * Starts a job that makes a knowledge base from a room and returns the progress record of the job.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call queues work. The knowledge base does not exist yet when the response arrives.  Pass `id` of the answer to `GET api/2.0/files/rooms/knowledgebase/status` and repeat it until `isCompleted` is true.  A non-null `error` means that the job failed or stopped. A failed job deletes its copies and the knowledge base.  It keeps the knowledge base if it holds a folder or a file the job did not copy.  The job fails if the room has no eligible file when it runs. It then creates no knowledge base.  The job copies the current version of every eligible file into the root of the knowledge base.  Folders are not kept. A copy whose name is taken gets a free name.  The source room is not changed. Its members, links, tags, logo, and settings are not carried over.  The job skips a file that it cannot copy and counts it in `skippedCount`.  Each copied file is queued for indexing.  Each call starts a new job, even while other jobs of yours are queued or running.  The job checks the AI agent limit again when it creates the knowledge base. Past the limit, it ends with an `error`.  The call returns 400 if the body cannot be read, or if `title` is missing, blank or too long.  It also returns 400 for a protected room without `confirmProtected`.  Call `GET api/2.0/files/rooms/{id}/knowledgebase/summary` first to see whether the room is protected and has eligible files.  It returns 402 if the portal reached the AI agent limit of its plan.  It also returns 402 if the tariff of the portal is restricted.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  Raises the `knowledgeBase.created` webhook once the queued job creates the knowledge base. Raises the `file.copied` webhook for each file the queued job copies. Raises the `file.deleted` webhook for each copy a failed job deletes from a knowledge base it keeps. Raises the `knowledgeBase.deleted` webhook when a failed job deletes the knowledge base it created.
         * @summary Create knowledge base from a room
         * @param {RoomsAIApiCreateKnowledgeBaseFromRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createKnowledgeBaseFromRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-knowledge-base-from-room/
         * @throws {RequiredError}
         */
        createKnowledgeBaseFromRoom(requestParameters: RoomsAIApiCreateKnowledgeBaseFromRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<KnowledgeBaseCreatingStatusWrapper> {
            return localVarFp.createKnowledgeBaseFromRoom(requestParameters.id, requestParameters.createKnowledgeBaseFromRoomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the progress of the jobs that `POST api/2.0/files/rooms/{id}/knowledgebase` started for your account.  Pass `id` to read one job. Without it, the call lists all your jobs, oldest first.  Any signed-in user can call it. The call shows only the jobs of your own account.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}` to read the room.  A non-null `error` means that the job failed. The job then deletes the knowledge base and sets `roomId` to -1.  If `roomId` still names a room next to an `error`, the job kept that room.  It keeps a room it cannot delete, or one that holds a folder or a file it did not copy.  From a room it keeps, it deletes the copies it can name. A stopped job may leave some copies.  If the job fails while it creates the knowledge base, `roomId` stays -1, even if the room was saved.  If the worker stops before the job ends, the job deletes nothing. Its record is gone within about 11 minutes.  The record is kept for about 11 minutes after the job ends.  A job that waits in the queue for more than 11 minutes is missing from the list until it ends.  Read with its `id`, it is shown again once it starts.  If you have no job, or none with this `id`, the list is empty.  It returns 403 if AI features are turned off on the portal.  It also returns 402 if the tariff of the portal is restricted.
         * @summary Get the knowledge base creation progress
         * @param {RoomsAIApiGetKnowledgeBaseCreatingStatusRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getKnowledgeBaseCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-knowledge-base-creating-status/
         * @throws {RequiredError}
         */
        getKnowledgeBaseCreatingStatus(requestParameters: RoomsAIApiGetKnowledgeBaseCreatingStatusRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<KnowledgeBaseCreatingStatusArrayWrapper> {
            return localVarFp.getKnowledgeBaseCreatingStatus(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns what a knowledge base made from a room would take and what it would leave out.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call is read-only. Call it before `POST api/2.0/files/rooms/{id}/knowledgebase`.  It counts the files at every depth of the room.  Files in the form filling folders of a Form filling room or a Virtual Data Room are left out.  Each skipped file is counted under one reason.  A file the caller cannot read is neither counted nor listed.  If the caller may not copy or download files of the room, every readable file counts as `noAccess`.  The call reads no more than 2000 files of the room, for no more than 20 seconds.  If it stops before the last file, `complete` is false and the counts cover only the files it looked at.  The `files` list names at most 1000 of the counted files, those with the lowest IDs.  The numbers describe the room at the moment of the call. The job counts again when it copies.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  It returns 402 if the tariff of the portal is restricted.
         * @summary Get the knowledge base source summary
         * @param {RoomsAIApiGetKnowledgeBaseSourceSummaryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getKnowledgeBaseSourceSummary operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-knowledge-base-source-summary/
         * @throws {RequiredError}
         */
        getKnowledgeBaseSourceSummary(requestParameters: RoomsAIApiGetKnowledgeBaseSourceSummaryRequest, options?: RawAxiosRequestConfig): AxiosPromise<KnowledgeBaseSourceSummaryWrapper> {
            return localVarFp.getKnowledgeBaseSourceSummary(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the AI model selected for the chat of an AI agent, as the ID of an AI model profile.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns only the agent\'s own choice.  If `profileId` is null, the chat uses the portal-wide model, which this call does not return.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To change the model, use `PUT api/2.0/files/rooms/{id}/model`.
         * @summary Get the AI agent model
         * @param {RoomsAIApiGetProjectModelRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getProjectModel operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-project-model/
         * @throws {RequiredError}
         */
        getProjectModel(requestParameters: RoomsAIApiGetProjectModelRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiProjectModelWrapper> {
            return localVarFp.getProjectModel(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the skill sets and knowledge bases linked to an AI agent as its sources.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns the two kinds of rooms in separate lists.  Both lists are empty when nothing is linked.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To link sources, use `POST api/2.0/files/rooms/{id}/sources`.  To unlink them, use `DELETE api/2.0/files/rooms/{id}/sources`.
         * @summary Get the AI agent sources
         * @param {RoomsAIApiGetProjectSourcesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-project-sources/
         * @throws {RequiredError}
         */
        getProjectSources(requestParameters: RoomsAIApiGetProjectSourcesRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiProjectSourcesWrapper> {
            return localVarFp.getProjectSources(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the AI agents that use a knowledge base or skill set as a source, one page at a time.  Requires read access to the room. Other callers get 403.  The call is read-only.  It lists only the agents the caller created or is a member of, for a DocSpace admin too.  So the list can be shorter than `linkedProjectsCount` of the room, which counts every agent.  The call sorts the agents by title.  The total in the answer counts the listed agents of all pages.  A room that no listed agent uses gives an empty list.  An unknown ID or another kind of room, such as an AI agent, returns 404.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To see the sources of an agent, use `GET api/2.0/files/rooms/{id}/sources`.
         * @summary Get the AI agents of a room
         * @param {RoomsAIApiGetRoomProjectsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomProjects operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-projects/
         * @throws {RequiredError}
         */
        getRoomProjects(requestParameters: RoomsAIApiGetRoomProjectsRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiRoomProjectArrayWrapper> {
            return localVarFp.getRoomProjects(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the skills of a skill set, or of the skill sets linked to an AI agent.  Requires read access to the room or the agent. Other callers get 403.  The call is read-only.  For an agent, it lists the linked skill sets but no knowledge bases.  It sorts the rooms by title, then by ID.  It sorts the skills of a room by file name, then by `id`.  The call lists a room without skills with an empty `skills` list.  An agent without linked skill sets gives an empty `rooms` list.  An unknown ID or another kind of room, such as a knowledge base, returns 404.  It also returns 403 if AI features are turned off on the portal.  To get the skills of several skill sets, use `GET api/2.0/files/rooms/skills`.
         * @summary Get the skills of an AI room
         * @param {RoomsAIApiGetRoomSkillsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomSkills operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-skills/
         * @throws {RequiredError}
         */
        getRoomSkills(requestParameters: RoomsAIApiGetRoomSkillsRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiSkillsWrapper> {
            return localVarFp.getRoomSkills(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the skills of several skill sets.  Any signed-in user can call it.  The call is read-only.  It returns only the skill sets that the caller can read.  It leaves out unknown IDs and other kinds of rooms without an error.  Each room appears once, even if its ID repeats.  A room without skills has an empty `skills` list.  The call returns 400 if `roomIds` is empty or has more than 20 items.  It returns 403 if AI features are turned off on the portal.  To get the skills of one room or of an AI agent, use `GET api/2.0/files/rooms/{id}/skills`.
         * @summary Get the skills of skill sets
         * @param {RoomsAIApiGetRoomsSkillsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomsSkills operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-skills/
         * @throws {RequiredError}
         */
        getRoomsSkills(requestParameters: RoomsAIApiGetRoomsSkillsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<AiSkillsWrapper> {
            return localVarFp.getRoomsSkills(requestParameters.roomIds, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the artifacts of a thread of an AI agent, one page at a time.  They are the files that the chat tools created in the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no artifacts yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the user sent with the messages of the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/attachments`.
         * @summary Get the AI thread artifacts
         * @param {RoomsAIApiGetThreadArtifactsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getThreadArtifacts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-thread-artifacts/
         * @throws {RequiredError}
         */
        getThreadArtifacts(requestParameters: RoomsAIApiGetThreadArtifactsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper> {
            return localVarFp.getThreadArtifacts(requestParameters.id, requestParameters.threadId, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the attachments of a thread of an AI agent, one page at a time.  They are the files that the user sent with the messages of the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no attachments yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the chat tools created in the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/artifacts`.
         * @summary Get the AI thread attachments
         * @param {RoomsAIApiGetThreadAttachmentsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getThreadAttachments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-thread-attachments/
         * @throws {RequiredError}
         */
        getThreadAttachments(requestParameters: RoomsAIApiGetThreadAttachmentsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileArrayWrapper> {
            return localVarFp.getThreadAttachments(requestParameters.id, requestParameters.threadId, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Links skill sets and knowledge bases to an AI agent as its sources.  Every agent member then gets read access to these rooms.  A member with a higher role in a room keeps that role.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  Each listed room must be a skill set or knowledge base the caller can read.  Read access that comes only from a membership of another agent does not count.  If any room fails this check, the call returns 400 and links nothing.  The call changes data and skips rooms that are already linked.  So you can repeat it with the same body.  It returns 400 if `roomIds` is empty or too long.  It also returns 400 if the agent would hold more than 20 rooms of one kind.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call links a new source.
         * @summary Link sources to an AI agent
         * @param {RoomsAIApiLinkProjectSourcesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for linkProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/link-project-sources/
         * @throws {RequiredError}
         */
        linkProjectSources(requestParameters: RoomsAIApiLinkProjectSourcesRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.linkProjectSources(requestParameters.id, requestParameters.linkAiProjectSourcesRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Selects the AI model that answers in the chat of an AI agent.  The new choice replaces the previous one for every agent member.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  The call changes data, and a repeated call with the same body changes nothing.  No call clears the selection and returns the agent to the portal-wide model.  The call returns 400 for an invalid body or an unknown `profileId`.  It also returns 400 if the profile serves only other tasks, such as image generation.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  Raises the `agent.updated` webhook for the AI agent, only when the call selects another model.
         * @summary Set the AI agent model
         * @param {RoomsAIApiSetProjectModelRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setProjectModel operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-project-model/
         * @throws {RequiredError}
         */
        setProjectModel(requestParameters: RoomsAIApiSetProjectModelRequest, options?: RawAxiosRequestConfig): AxiosPromise<AiProjectModelWrapper> {
            return localVarFp.setProjectModel(requestParameters.id, requestParameters.updateAiProjectModelRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Unlinks skill sets and knowledge bases from an AI agent.  Agent members then lose the read access that the link gave them.  The rooms themselves do not change.  Requires the right to manage the agent. Other callers get 403, even a manager of the listed rooms.  The call does not check rights on the rooms.  The call changes data and ignores IDs that are not linked to the agent.  So you can repeat it with the same body.  The call returns 400 if `roomIds` is empty or too long.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call unlinks a linked source.
         * @summary Unlink sources from an AI agent
         * @param {RoomsAIApiUnlinkProjectSourcesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unlinkProjectSources operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unlink-project-sources/
         * @throws {RequiredError}
         */
        unlinkProjectSources(requestParameters: RoomsAIApiUnlinkProjectSourcesRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.unlinkProjectSources(requestParameters.id, requestParameters.unlinkAiProjectSourcesRequest, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for createKnowledgeBaseFromRoom operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiCreateKnowledgeBaseFromRoomRequest
 */
export interface RoomsAIApiCreateKnowledgeBaseFromRoomRequest {
    /**
     * ID of the room to take the files from, as `GET api/2.0/files/rooms` lists it.
     * @type {number}
     * @memberof RoomsAIApiCreateKnowledgeBaseFromRoom
     */
    readonly id: number

    /**
     * The parameters of the knowledge base.
     * @type {CreateKnowledgeBaseFromRoomRequest}
     * @memberof RoomsAIApiCreateKnowledgeBaseFromRoom
     */
    readonly createKnowledgeBaseFromRoomRequest: CreateKnowledgeBaseFromRoomRequest
}

/**
 * Request parameters for getKnowledgeBaseCreatingStatus operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetKnowledgeBaseCreatingStatusRequest
 */
export interface RoomsAIApiGetKnowledgeBaseCreatingStatusRequest {
    /**
     * The job to report on, as `id` of the answer that started it. Without it, every job of the caller is reported.  An ID that is not among the caller\'s jobs gives an empty list, not an error.
     * @type {string}
     * @memberof RoomsAIApiGetKnowledgeBaseCreatingStatus
     */
    readonly id?: string
}

/**
 * Request parameters for getKnowledgeBaseSourceSummary operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetKnowledgeBaseSourceSummaryRequest
 */
export interface RoomsAIApiGetKnowledgeBaseSourceSummaryRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsAIApiGetKnowledgeBaseSourceSummary
     */
    readonly id: number
}

/**
 * Request parameters for getProjectModel operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetProjectModelRequest
 */
export interface RoomsAIApiGetProjectModelRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsAIApiGetProjectModel
     */
    readonly id: number
}

/**
 * Request parameters for getProjectSources operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetProjectSourcesRequest
 */
export interface RoomsAIApiGetProjectSourcesRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsAIApiGetProjectSources
     */
    readonly id: number
}

/**
 * Request parameters for getRoomProjects operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetRoomProjectsRequest
 */
export interface RoomsAIApiGetRoomProjectsRequest {
    /**
     * ID of the knowledge base or skill set. Take it from `GET api/2.0/files/rooms` with `searchArea=AiHub`.
     * @type {number}
     * @memberof RoomsAIApiGetRoomProjects
     */
    readonly id: number

    /**
     * The size of the page: the maximum number of agents to return.
     * @type {number}
     * @memberof RoomsAIApiGetRoomProjects
     */
    readonly count?: number

    /**
     * The number of agents to skip from the start of the list sorted by title.
     * @type {number}
     * @memberof RoomsAIApiGetRoomProjects
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getRoomSkills operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetRoomSkillsRequest
 */
export interface RoomsAIApiGetRoomSkillsRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsAIApiGetRoomSkills
     */
    readonly id: number
}

/**
 * Request parameters for getRoomsSkills operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetRoomsSkillsRequest
 */
export interface RoomsAIApiGetRoomsSkillsRequest {
    /**
     * IDs of the skill sets, one `roomIds` query item per room; 1 to 20 items.
     * @type {Set<number>}
     * @memberof RoomsAIApiGetRoomsSkills
     */
    readonly roomIds?: Set<number>
}

/**
 * Request parameters for getThreadArtifacts operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetThreadArtifactsRequest
 */
export interface RoomsAIApiGetThreadArtifactsRequest {
    /**
     * ID of the AI agent the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea`  set to `AiHub`, which lists the AI agents together with the other AI rooms.
     * @type {number}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly id: number

    /**
     * ID of a thread the caller started with the agent. Take it from `GET api/2.0/ai/threads/list` with `entityId`  set to the agent ID.
     * @type {string}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly threadId: string

    /**
     * The maximum number of files to return.
     * @type {number}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly count?: number

    /**
     * The number of files to skip.
     * @type {number}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly startIndex?: number

    /**
     * The name of the field the files are ordered by, matched case-insensitively against the file sort fields:  `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`,  `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies.
     * @type {string}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly sortBy?: string

    /**
     * The sort order.
     * @type {SortOrder}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly sortOrder?: SortOrder

    /**
     * The text to search for in the file titles.
     * @type {string}
     * @memberof RoomsAIApiGetThreadArtifacts
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getThreadAttachments operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiGetThreadAttachmentsRequest
 */
export interface RoomsAIApiGetThreadAttachmentsRequest {
    /**
     * ID of the AI agent the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea`  set to `AiHub`, which lists the AI agents together with the other AI rooms.
     * @type {number}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly id: number

    /**
     * ID of a thread the caller started with the agent. Take it from `GET api/2.0/ai/threads/list` with `entityId`  set to the agent ID.
     * @type {string}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly threadId: string

    /**
     * The maximum number of files to return.
     * @type {number}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly count?: number

    /**
     * The number of files to skip.
     * @type {number}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly startIndex?: number

    /**
     * The name of the field the files are ordered by, matched case-insensitively against the file sort fields:  `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`,  `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies.
     * @type {string}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly sortBy?: string

    /**
     * The sort order.
     * @type {SortOrder}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly sortOrder?: SortOrder

    /**
     * The text to search for in the file titles.
     * @type {string}
     * @memberof RoomsAIApiGetThreadAttachments
     */
    readonly filterValue?: string
}

/**
 * Request parameters for linkProjectSources operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiLinkProjectSourcesRequest
 */
export interface RoomsAIApiLinkProjectSourcesRequest {
    /**
     * ID of the agent.
     * @type {number}
     * @memberof RoomsAIApiLinkProjectSources
     */
    readonly id: number

    /**
     * The rooms to link.
     * @type {LinkAiProjectSourcesRequest}
     * @memberof RoomsAIApiLinkProjectSources
     */
    readonly linkAiProjectSourcesRequest: LinkAiProjectSourcesRequest
}

/**
 * Request parameters for setProjectModel operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiSetProjectModelRequest
 */
export interface RoomsAIApiSetProjectModelRequest {
    /**
     * ID of the agent.
     * @type {number}
     * @memberof RoomsAIApiSetProjectModel
     */
    readonly id: number

    /**
     * The model to set.
     * @type {UpdateAiProjectModelRequest}
     * @memberof RoomsAIApiSetProjectModel
     */
    readonly updateAiProjectModelRequest: UpdateAiProjectModelRequest
}

/**
 * Request parameters for unlinkProjectSources operation in RoomsAIApi.
 * @export
 * @interface RoomsAIApiUnlinkProjectSourcesRequest
 */
export interface RoomsAIApiUnlinkProjectSourcesRequest {
    /**
     * ID of the agent.
     * @type {number}
     * @memberof RoomsAIApiUnlinkProjectSources
     */
    readonly id: number

    /**
     * The rooms to unlink.
     * @type {UnlinkAiProjectSourcesRequest}
     * @memberof RoomsAIApiUnlinkProjectSources
     */
    readonly unlinkAiProjectSourcesRequest: UnlinkAiProjectSourcesRequest
}

/**
 * RoomsAIApi - object-oriented interface
 * @export
 * @class RoomsAIApi
 * @extends {BaseAPI}
 */
export class RoomsAIApi extends BaseAPI {
    /**
     * Starts a job that makes a knowledge base from a room and returns the progress record of the job.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call queues work. The knowledge base does not exist yet when the response arrives.  Pass `id` of the answer to `GET api/2.0/files/rooms/knowledgebase/status` and repeat it until `isCompleted` is true.  A non-null `error` means that the job failed or stopped. A failed job deletes its copies and the knowledge base.  It keeps the knowledge base if it holds a folder or a file the job did not copy.  The job fails if the room has no eligible file when it runs. It then creates no knowledge base.  The job copies the current version of every eligible file into the root of the knowledge base.  Folders are not kept. A copy whose name is taken gets a free name.  The source room is not changed. Its members, links, tags, logo, and settings are not carried over.  The job skips a file that it cannot copy and counts it in `skippedCount`.  Each copied file is queued for indexing.  Each call starts a new job, even while other jobs of yours are queued or running.  The job checks the AI agent limit again when it creates the knowledge base. Past the limit, it ends with an `error`.  The call returns 400 if the body cannot be read, or if `title` is missing, blank or too long.  It also returns 400 for a protected room without `confirmProtected`.  Call `GET api/2.0/files/rooms/{id}/knowledgebase/summary` first to see whether the room is protected and has eligible files.  It returns 402 if the portal reached the AI agent limit of its plan.  It also returns 402 if the tariff of the portal is restricted.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  Raises the `knowledgeBase.created` webhook once the queued job creates the knowledge base. Raises the `file.copied` webhook for each file the queued job copies. Raises the `file.deleted` webhook for each copy a failed job deletes from a knowledge base it keeps. Raises the `knowledgeBase.deleted` webhook when a failed job deletes the knowledge base it created.
     * @summary Create knowledge base from a room
     * @param {RoomsAIApiCreateKnowledgeBaseFromRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public createKnowledgeBaseFromRoom(requestParameters: RoomsAIApiCreateKnowledgeBaseFromRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).createKnowledgeBaseFromRoom(requestParameters.id, requestParameters.createKnowledgeBaseFromRoomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the progress of the jobs that `POST api/2.0/files/rooms/{id}/knowledgebase` started for your account.  Pass `id` to read one job. Without it, the call lists all your jobs, oldest first.  Any signed-in user can call it. The call shows only the jobs of your own account.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}` to read the room.  A non-null `error` means that the job failed. The job then deletes the knowledge base and sets `roomId` to -1.  If `roomId` still names a room next to an `error`, the job kept that room.  It keeps a room it cannot delete, or one that holds a folder or a file it did not copy.  From a room it keeps, it deletes the copies it can name. A stopped job may leave some copies.  If the job fails while it creates the knowledge base, `roomId` stays -1, even if the room was saved.  If the worker stops before the job ends, the job deletes nothing. Its record is gone within about 11 minutes.  The record is kept for about 11 minutes after the job ends.  A job that waits in the queue for more than 11 minutes is missing from the list until it ends.  Read with its `id`, it is shown again once it starts.  If you have no job, or none with this `id`, the list is empty.  It returns 403 if AI features are turned off on the portal.  It also returns 402 if the tariff of the portal is restricted.
     * @summary Get the knowledge base creation progress
     * @param {RoomsAIApiGetKnowledgeBaseCreatingStatusRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getKnowledgeBaseCreatingStatus(requestParameters: RoomsAIApiGetKnowledgeBaseCreatingStatusRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getKnowledgeBaseCreatingStatus(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns what a knowledge base made from a room would take and what it would leave out.  Requires `security.CreateKnowledgeBase` of the room to be true for the caller. Other callers get 403.  The call is read-only. Call it before `POST api/2.0/files/rooms/{id}/knowledgebase`.  It counts the files at every depth of the room.  Files in the form filling folders of a Form filling room or a Virtual Data Room are left out.  Each skipped file is counted under one reason.  A file the caller cannot read is neither counted nor listed.  If the caller may not copy or download files of the room, every readable file counts as `noAccess`.  The call reads no more than 2000 files of the room, for no more than 20 seconds.  If it stops before the last file, `complete` is false and the counts cover only the files it looked at.  The `files` list names at most 1000 of the counted files, those with the lowest IDs.  The numbers describe the room at the moment of the call. The job counts again when it copies.  It also returns 403 if AI features are turned off on the portal.  If no room has this id, the call returns 404.  It returns 402 if the tariff of the portal is restricted.
     * @summary Get the knowledge base source summary
     * @param {RoomsAIApiGetKnowledgeBaseSourceSummaryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getKnowledgeBaseSourceSummary(requestParameters: RoomsAIApiGetKnowledgeBaseSourceSummaryRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getKnowledgeBaseSourceSummary(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the AI model selected for the chat of an AI agent, as the ID of an AI model profile.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns only the agent\'s own choice.  If `profileId` is null, the chat uses the portal-wide model, which this call does not return.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To change the model, use `PUT api/2.0/files/rooms/{id}/model`.
     * @summary Get the AI agent model
     * @param {RoomsAIApiGetProjectModelRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getProjectModel(requestParameters: RoomsAIApiGetProjectModelRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getProjectModel(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the skill sets and knowledge bases linked to an AI agent as its sources.  Requires read access to the agent. Other callers get 403.  The call is read-only and returns the two kinds of rooms in separate lists.  Both lists are empty when nothing is linked.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To link sources, use `POST api/2.0/files/rooms/{id}/sources`.  To unlink them, use `DELETE api/2.0/files/rooms/{id}/sources`.
     * @summary Get the AI agent sources
     * @param {RoomsAIApiGetProjectSourcesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getProjectSources(requestParameters: RoomsAIApiGetProjectSourcesRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getProjectSources(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the AI agents that use a knowledge base or skill set as a source, one page at a time.  Requires read access to the room. Other callers get 403.  The call is read-only.  It lists only the agents the caller created or is a member of, for a DocSpace admin too.  So the list can be shorter than `linkedProjectsCount` of the room, which counts every agent.  The call sorts the agents by title.  The total in the answer counts the listed agents of all pages.  A room that no listed agent uses gives an empty list.  An unknown ID or another kind of room, such as an AI agent, returns 404.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To see the sources of an agent, use `GET api/2.0/files/rooms/{id}/sources`.
     * @summary Get the AI agents of a room
     * @param {RoomsAIApiGetRoomProjectsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getRoomProjects(requestParameters: RoomsAIApiGetRoomProjectsRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getRoomProjects(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the skills of a skill set, or of the skill sets linked to an AI agent.  Requires read access to the room or the agent. Other callers get 403.  The call is read-only.  For an agent, it lists the linked skill sets but no knowledge bases.  It sorts the rooms by title, then by ID.  It sorts the skills of a room by file name, then by `id`.  The call lists a room without skills with an empty `skills` list.  An agent without linked skill sets gives an empty `rooms` list.  An unknown ID or another kind of room, such as a knowledge base, returns 404.  It also returns 403 if AI features are turned off on the portal.  To get the skills of several skill sets, use `GET api/2.0/files/rooms/skills`.
     * @summary Get the skills of an AI room
     * @param {RoomsAIApiGetRoomSkillsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getRoomSkills(requestParameters: RoomsAIApiGetRoomSkillsRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getRoomSkills(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the skills of several skill sets.  Any signed-in user can call it.  The call is read-only.  It returns only the skill sets that the caller can read.  It leaves out unknown IDs and other kinds of rooms without an error.  Each room appears once, even if its ID repeats.  A room without skills has an empty `skills` list.  The call returns 400 if `roomIds` is empty or has more than 20 items.  It returns 403 if AI features are turned off on the portal.  To get the skills of one room or of an AI agent, use `GET api/2.0/files/rooms/{id}/skills`.
     * @summary Get the skills of skill sets
     * @param {RoomsAIApiGetRoomsSkillsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getRoomsSkills(requestParameters: RoomsAIApiGetRoomsSkillsRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getRoomsSkills(requestParameters.roomIds, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the artifacts of a thread of an AI agent, one page at a time.  They are the files that the chat tools created in the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no artifacts yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the user sent with the messages of the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/attachments`.
     * @summary Get the AI thread artifacts
     * @param {RoomsAIApiGetThreadArtifactsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getThreadArtifacts(requestParameters: RoomsAIApiGetThreadArtifactsRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getThreadArtifacts(requestParameters.id, requestParameters.threadId, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the attachments of a thread of an AI agent, one page at a time.  They are the files that the user sent with the messages of the thread.  Requires read access to the agent. Other callers get 403.  Only the author of the thread sees these files.  The call is read-only.  The total in the answer counts the files of all pages.  A thread with no attachments yet gives an empty list.  Without a valid `sortBy`, the call uses the saved default order of the account.  The call returns 404 for an unknown AI agent or thread.  A thread of another user also returns 404, even to the agent owner or a DocSpace admin.  The call returns 400 if `count` or `startIndex` is out of range.  It also returns 403 if AI features are turned off on the portal.  To get the files the chat tools created in the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/artifacts`.
     * @summary Get the AI thread attachments
     * @param {RoomsAIApiGetThreadAttachmentsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public getThreadAttachments(requestParameters: RoomsAIApiGetThreadAttachmentsRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).getThreadAttachments(requestParameters.id, requestParameters.threadId, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Links skill sets and knowledge bases to an AI agent as its sources.  Every agent member then gets read access to these rooms.  A member with a higher role in a room keeps that role.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  Each listed room must be a skill set or knowledge base the caller can read.  Read access that comes only from a membership of another agent does not count.  If any room fails this check, the call returns 400 and links nothing.  The call changes data and skips rooms that are already linked.  So you can repeat it with the same body.  It returns 400 if `roomIds` is empty or too long.  It also returns 400 if the agent would hold more than 20 rooms of one kind.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call links a new source.
     * @summary Link sources to an AI agent
     * @param {RoomsAIApiLinkProjectSourcesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public linkProjectSources(requestParameters: RoomsAIApiLinkProjectSourcesRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).linkProjectSources(requestParameters.id, requestParameters.linkAiProjectSourcesRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Selects the AI model that answers in the chat of an AI agent.  The new choice replaces the previous one for every agent member.  Requires the right to manage the agent. Other callers get 403, including members with read access only.  The call changes data, and a repeated call with the same body changes nothing.  No call clears the selection and returns the agent to the portal-wide model.  The call returns 400 for an invalid body or an unknown `profileId`.  It also returns 400 if the profile serves only other tasks, such as image generation.  If the ID is not an AI agent, the call returns 404.  AI features turned off on the portal also return 403.  Raises the `agent.updated` webhook for the AI agent, only when the call selects another model.
     * @summary Set the AI agent model
     * @param {RoomsAIApiSetProjectModelRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public setProjectModel(requestParameters: RoomsAIApiSetProjectModelRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).setProjectModel(requestParameters.id, requestParameters.updateAiProjectModelRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Unlinks skill sets and knowledge bases from an AI agent.  Agent members then lose the read access that the link gave them.  The rooms themselves do not change.  Requires the right to manage the agent. Other callers get 403, even a manager of the listed rooms.  The call does not check rights on the rooms.  The call changes data and ignores IDs that are not linked to the agent.  So you can repeat it with the same body.  The call returns 400 if `roomIds` is empty or too long.  If the ID is not an AI agent, the call returns 404.  It also returns 403 if AI features are turned off on the portal.  To see the linked sources, use `GET api/2.0/files/rooms/{id}/sources`.  Raises the `agent.updated` webhook for the AI agent, only when the call unlinks a linked source.
     * @summary Unlink sources from an AI agent
     * @param {RoomsAIApiUnlinkProjectSourcesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsAIApi
     */
    public unlinkProjectSources(requestParameters: RoomsAIApiUnlinkProjectSourcesRequest, options?: RawAxiosRequestConfig) {
        return RoomsAIApiFp(this.configuration).unlinkProjectSources(requestParameters.id, requestParameters.unlinkAiProjectSourcesRequest, options).then((request) => request(this.axios, this.basePath));
    }
}

