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
import type { EmployeeFullArrayWrapper } from '../../models';
// @ts-ignore
import type { EmployeeType } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StartUpdateUserTypeDto } from '../../models';
// @ts-ignore
import type { TaskProgressResponseWrapper } from '../../models';
// @ts-ignore
import type { TerminateRequestDto } from '../../models';
// @ts-ignore
import type { UpdateMembersRequestDto } from '../../models';
/**
 * UserTypeApi - axios parameter creator
 * @export
 */
export const UserTypeApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the state of the type change job of an account. Start the job with `POST api/2.0/people/type`. Requires  a DocSpace admin. Other callers get 403. A room admin also gets 403, even for its own job. Only the portal owner  can read the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403 for it. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. If no job exists for the account,  the call returns 200 with an empty body. A failed job has its message in `error`. To cancel a running job, use  `PUT api/2.0/people/type/terminate`.
         * @summary Get the user type change progress
         * @param {string} userId The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserTypeUpdateProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-type-update-progress/
         */
        getUserTypeUpdateProgress: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('getUserTypeUpdateProgress', 'userId', userId)

            const localVarPath = `/api/2.0/people/type/progress/{userId}`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
         * Starts a job that changes an account to `Guest` or `User`. The same job moves the rooms and shared files of the  account to another admin. Changing an account to `Guest` also removes it from every AI project. The job deletes  its chat threads there, with their files. For other types, use `PUT api/2.0/people/type/{type}`. Any other type  returns 400. Requires a room admin or a DocSpace admin. Other callers get 403. A room admin also gets 403 for a  guest they are not related to, such as one another member invited. The `Guest` type also returns 403 if the  portal does not allow inviting guests. Only the portal owner can change a DocSpace admin. Otherwise the call  returns 400. The call also returns 400 for a system or disabled account, or for the account of the caller. The  recipient is `reassignUserId`, or the caller if it is empty. It must be an active room admin or DocSpace admin,  other than the account. Otherwise the call returns 400. A new guest leaves every private room. The recipient  gets its own private rooms. Its file keys and key pair are deleted, and a later type change restores none of  it. If the recipient lacks an encryption key or a key of an encrypted file there, the call returns 403. The  call queues work. While the job runs, a repeated call returns its state and starts nothing. After the job ends,  a repeat starts a new job, which emails the caller again. Poll `GET api/2.0/people/type/progress/{userId}`  until `isCompleted` is true. To cancel the job, use `PUT api/2.0/people/type/terminate`. A failure inside the  job shows in `error` of the progress, not as a status code. Terminating the job after it took a user out of  private rooms brings back no room, key, or key pair.  Raises the `user.updated` webhook once the queued type change succeeds, not when it is cancelled or fails. Raises the `room.updated` webhook for every room of the account, once the job moves it to the recipient. Raises the `agent.updated` webhook instead for an AI agent the account owns. Raises the `skillSet.updated` webhook instead for a skill set the account owns. Raises the `knowledgeBase.updated` webhook instead for a knowledge base the account owns.
         * @summary Start updating user type
         * @param {StartUpdateUserTypeDto} [startUpdateUserTypeDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startUserTypeUpdate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-user-type-update/
         */
        startUserTypeUpdate: async (startUpdateUserTypeDto?: StartUpdateUserTypeDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/type`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(startUpdateUserTypeDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Cancels the type change job of an account. Requires a DocSpace admin. Other callers get 403. Only the portal  owner can cancel the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403  for it. The call changes  data, and you can repeat it. If no job exists for the account, the call returns 200 with an empty body.  Cancelling does not undo the type change or the moves that the job already made. You cannot resume a cancelled  job. To try again, start a new job with `POST api/2.0/people/type`. The response has `status` set to `Canceled`  and `isCompleted` set to true. If `userId` is missing, the call returns 400.
         * @summary Terminate updating user type
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateUserTypeUpdate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-user-type-update/
         */
        terminateUserTypeUpdate: async (terminateRequestDto?: TerminateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/type/terminate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(terminateRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the type of the listed accounts to the type in the route. Only these changes work: a guest to `User`, a  user or guest to `RoomAdmin`, and any account to `DocSpaceAdmin`. The portal owner can also make a DocSpace  admin a `RoomAdmin`. Any other change returns 403, including any change to `Guest`. A room admin can make a  guest a `User`. Only a DocSpace admin can set `RoomAdmin`, and only the portal owner can set `DocSpaceAdmin`.  Other callers get 403. Nobody can change their own type or the type of the portal owner. The caller must see  each account, and no account can be disabled. Otherwise the call returns 403. The call changes data, and a  repeated call returns 403. It emails each changed account. An account that got an email about the same type  recently gets no new one. The call changes the accounts one by one, so an error in the middle leaves the earlier  ones changed. A paid type takes a paid seat. If the tariff has no free paid seat, the call returns 402. A change  to a paid type also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff`  shows. If `userIds` is missing, the call returns 400. The call does not move rooms or shared files. To move them  in the same step, use `POST api/2.0/people/type`.  Raises the `user.updated` webhook for every changed account, one by one.
         * @summary Change a user type
         * @param {EmployeeType} type The type to convert the listed accounts to, taken from the route: `User`, `Guest`, `RoomAdmin` or  `DocSpaceAdmin`. `RoomAdmin` and `DocSpaceAdmin` take a paid seat.
         * @param {UpdateMembersRequestDto} updateMembersRequestDto The accounts to convert. Only `userIds` is read by this operation; `resendAll` belongs to the invitation  operations and is ignored here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateUserType operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-type/
         */
        updateUserType: async (type: EmployeeType, updateMembersRequestDto: UpdateMembersRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'type' is not null or undefined
            assertParamExists('updateUserType', 'type', type)
            // verify required parameter 'updateMembersRequestDto' is not null or undefined
            assertParamExists('updateUserType', 'updateMembersRequestDto', updateMembersRequestDto)

            const localVarPath = `/api/2.0/people/type/{type}`
                .replace(`{${"type"}}`, encodeURIComponent(String(type)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMembersRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * UserTypeApi - functional programming interface
 * @export
 */
export const UserTypeApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = UserTypeApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the state of the type change job of an account. Start the job with `POST api/2.0/people/type`. Requires  a DocSpace admin. Other callers get 403. A room admin also gets 403, even for its own job. Only the portal owner  can read the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403 for it. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. If no job exists for the account,  the call returns 200 with an empty body. A failed job has its message in `error`. To cancel a running job, use  `PUT api/2.0/people/type/terminate`.
         * @summary Get the user type change progress
         * @param {string} userId The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserTypeUpdateProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-type-update-progress/
         */
        async getUserTypeUpdateProgress(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUserTypeUpdateProgress(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserTypeApi.getUserTypeUpdateProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that changes an account to `Guest` or `User`. The same job moves the rooms and shared files of the  account to another admin. Changing an account to `Guest` also removes it from every AI project. The job deletes  its chat threads there, with their files. For other types, use `PUT api/2.0/people/type/{type}`. Any other type  returns 400. Requires a room admin or a DocSpace admin. Other callers get 403. A room admin also gets 403 for a  guest they are not related to, such as one another member invited. The `Guest` type also returns 403 if the  portal does not allow inviting guests. Only the portal owner can change a DocSpace admin. Otherwise the call  returns 400. The call also returns 400 for a system or disabled account, or for the account of the caller. The  recipient is `reassignUserId`, or the caller if it is empty. It must be an active room admin or DocSpace admin,  other than the account. Otherwise the call returns 400. A new guest leaves every private room. The recipient  gets its own private rooms. Its file keys and key pair are deleted, and a later type change restores none of  it. If the recipient lacks an encryption key or a key of an encrypted file there, the call returns 403. The  call queues work. While the job runs, a repeated call returns its state and starts nothing. After the job ends,  a repeat starts a new job, which emails the caller again. Poll `GET api/2.0/people/type/progress/{userId}`  until `isCompleted` is true. To cancel the job, use `PUT api/2.0/people/type/terminate`. A failure inside the  job shows in `error` of the progress, not as a status code. Terminating the job after it took a user out of  private rooms brings back no room, key, or key pair.  Raises the `user.updated` webhook once the queued type change succeeds, not when it is cancelled or fails. Raises the `room.updated` webhook for every room of the account, once the job moves it to the recipient. Raises the `agent.updated` webhook instead for an AI agent the account owns. Raises the `skillSet.updated` webhook instead for a skill set the account owns. Raises the `knowledgeBase.updated` webhook instead for a knowledge base the account owns.
         * @summary Start updating user type
         * @param {StartUpdateUserTypeDto} [startUpdateUserTypeDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startUserTypeUpdate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-user-type-update/
         */
        async startUserTypeUpdate(startUpdateUserTypeDto?: StartUpdateUserTypeDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startUserTypeUpdate(startUpdateUserTypeDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserTypeApi.startUserTypeUpdate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Cancels the type change job of an account. Requires a DocSpace admin. Other callers get 403. Only the portal  owner can cancel the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403  for it. The call changes  data, and you can repeat it. If no job exists for the account, the call returns 200 with an empty body.  Cancelling does not undo the type change or the moves that the job already made. You cannot resume a cancelled  job. To try again, start a new job with `POST api/2.0/people/type`. The response has `status` set to `Canceled`  and `isCompleted` set to true. If `userId` is missing, the call returns 400.
         * @summary Terminate updating user type
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateUserTypeUpdate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-user-type-update/
         */
        async terminateUserTypeUpdate(terminateRequestDto?: TerminateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateUserTypeUpdate(terminateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserTypeApi.terminateUserTypeUpdate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the type of the listed accounts to the type in the route. Only these changes work: a guest to `User`, a  user or guest to `RoomAdmin`, and any account to `DocSpaceAdmin`. The portal owner can also make a DocSpace  admin a `RoomAdmin`. Any other change returns 403, including any change to `Guest`. A room admin can make a  guest a `User`. Only a DocSpace admin can set `RoomAdmin`, and only the portal owner can set `DocSpaceAdmin`.  Other callers get 403. Nobody can change their own type or the type of the portal owner. The caller must see  each account, and no account can be disabled. Otherwise the call returns 403. The call changes data, and a  repeated call returns 403. It emails each changed account. An account that got an email about the same type  recently gets no new one. The call changes the accounts one by one, so an error in the middle leaves the earlier  ones changed. A paid type takes a paid seat. If the tariff has no free paid seat, the call returns 402. A change  to a paid type also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff`  shows. If `userIds` is missing, the call returns 400. The call does not move rooms or shared files. To move them  in the same step, use `POST api/2.0/people/type`.  Raises the `user.updated` webhook for every changed account, one by one.
         * @summary Change a user type
         * @param {EmployeeType} type The type to convert the listed accounts to, taken from the route: `User`, `Guest`, `RoomAdmin` or  `DocSpaceAdmin`. `RoomAdmin` and `DocSpaceAdmin` take a paid seat.
         * @param {UpdateMembersRequestDto} updateMembersRequestDto The accounts to convert. Only `userIds` is read by this operation; `resendAll` belongs to the invitation  operations and is ignored here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateUserType operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-type/
         */
        async updateUserType(type: EmployeeType, updateMembersRequestDto: UpdateMembersRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateUserType(type, updateMembersRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserTypeApi.updateUserType']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * UserTypeApi - factory interface
 * @export
 */
export const UserTypeApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = UserTypeApiFp(configuration)
    return {
        /**
         * Returns the state of the type change job of an account. Start the job with `POST api/2.0/people/type`. Requires  a DocSpace admin. Other callers get 403. A room admin also gets 403, even for its own job. Only the portal owner  can read the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403 for it. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. If no job exists for the account,  the call returns 200 with an empty body. A failed job has its message in `error`. To cancel a running job, use  `PUT api/2.0/people/type/terminate`.
         * @summary Get the user type change progress
         * @param {UserTypeApiGetUserTypeUpdateProgressRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getUserTypeUpdateProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-type-update-progress/
         * @throws {RequiredError}
         */
        getUserTypeUpdateProgress(requestParameters: UserTypeApiGetUserTypeUpdateProgressRequest, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.getUserTypeUpdateProgress(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that changes an account to `Guest` or `User`. The same job moves the rooms and shared files of the  account to another admin. Changing an account to `Guest` also removes it from every AI project. The job deletes  its chat threads there, with their files. For other types, use `PUT api/2.0/people/type/{type}`. Any other type  returns 400. Requires a room admin or a DocSpace admin. Other callers get 403. A room admin also gets 403 for a  guest they are not related to, such as one another member invited. The `Guest` type also returns 403 if the  portal does not allow inviting guests. Only the portal owner can change a DocSpace admin. Otherwise the call  returns 400. The call also returns 400 for a system or disabled account, or for the account of the caller. The  recipient is `reassignUserId`, or the caller if it is empty. It must be an active room admin or DocSpace admin,  other than the account. Otherwise the call returns 400. A new guest leaves every private room. The recipient  gets its own private rooms. Its file keys and key pair are deleted, and a later type change restores none of  it. If the recipient lacks an encryption key or a key of an encrypted file there, the call returns 403. The  call queues work. While the job runs, a repeated call returns its state and starts nothing. After the job ends,  a repeat starts a new job, which emails the caller again. Poll `GET api/2.0/people/type/progress/{userId}`  until `isCompleted` is true. To cancel the job, use `PUT api/2.0/people/type/terminate`. A failure inside the  job shows in `error` of the progress, not as a status code. Terminating the job after it took a user out of  private rooms brings back no room, key, or key pair.  Raises the `user.updated` webhook once the queued type change succeeds, not when it is cancelled or fails. Raises the `room.updated` webhook for every room of the account, once the job moves it to the recipient. Raises the `agent.updated` webhook instead for an AI agent the account owns. Raises the `skillSet.updated` webhook instead for a skill set the account owns. Raises the `knowledgeBase.updated` webhook instead for a knowledge base the account owns.
         * @summary Start updating user type
         * @param {UserTypeApiStartUserTypeUpdateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startUserTypeUpdate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-user-type-update/
         * @throws {RequiredError}
         */
        startUserTypeUpdate(requestParameters: UserTypeApiStartUserTypeUpdateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.startUserTypeUpdate(requestParameters.startUpdateUserTypeDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Cancels the type change job of an account. Requires a DocSpace admin. Other callers get 403. Only the portal  owner can cancel the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403  for it. The call changes  data, and you can repeat it. If no job exists for the account, the call returns 200 with an empty body.  Cancelling does not undo the type change or the moves that the job already made. You cannot resume a cancelled  job. To try again, start a new job with `POST api/2.0/people/type`. The response has `status` set to `Canceled`  and `isCompleted` set to true. If `userId` is missing, the call returns 400.
         * @summary Terminate updating user type
         * @param {UserTypeApiTerminateUserTypeUpdateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateUserTypeUpdate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-user-type-update/
         * @throws {RequiredError}
         */
        terminateUserTypeUpdate(requestParameters: UserTypeApiTerminateUserTypeUpdateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.terminateUserTypeUpdate(requestParameters.terminateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the type of the listed accounts to the type in the route. Only these changes work: a guest to `User`, a  user or guest to `RoomAdmin`, and any account to `DocSpaceAdmin`. The portal owner can also make a DocSpace  admin a `RoomAdmin`. Any other change returns 403, including any change to `Guest`. A room admin can make a  guest a `User`. Only a DocSpace admin can set `RoomAdmin`, and only the portal owner can set `DocSpaceAdmin`.  Other callers get 403. Nobody can change their own type or the type of the portal owner. The caller must see  each account, and no account can be disabled. Otherwise the call returns 403. The call changes data, and a  repeated call returns 403. It emails each changed account. An account that got an email about the same type  recently gets no new one. The call changes the accounts one by one, so an error in the middle leaves the earlier  ones changed. A paid type takes a paid seat. If the tariff has no free paid seat, the call returns 402. A change  to a paid type also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff`  shows. If `userIds` is missing, the call returns 400. The call does not move rooms or shared files. To move them  in the same step, use `POST api/2.0/people/type`.  Raises the `user.updated` webhook for every changed account, one by one.
         * @summary Change a user type
         * @param {UserTypeApiUpdateUserTypeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateUserType operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-user-type/
         * @throws {RequiredError}
         */
        updateUserType(requestParameters: UserTypeApiUpdateUserTypeRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.updateUserType(requestParameters.type, requestParameters.updateMembersRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getUserTypeUpdateProgress operation in UserTypeApi.
 * @export
 * @interface UserTypeApiGetUserTypeUpdateProgressRequest
 */
export interface UserTypeApiGetUserTypeUpdateProgressRequest {
    /**
     * The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
     * @type {string}
     * @memberof UserTypeApiGetUserTypeUpdateProgress
     */
    readonly userId: string
}

/**
 * Request parameters for startUserTypeUpdate operation in UserTypeApi.
 * @export
 * @interface UserTypeApiStartUserTypeUpdateRequest
 */
export interface UserTypeApiStartUserTypeUpdateRequest {
    /**
     * 
     * @type {StartUpdateUserTypeDto}
     * @memberof UserTypeApiStartUserTypeUpdate
     */
    readonly startUpdateUserTypeDto?: StartUpdateUserTypeDto
}

/**
 * Request parameters for terminateUserTypeUpdate operation in UserTypeApi.
 * @export
 * @interface UserTypeApiTerminateUserTypeUpdateRequest
 */
export interface UserTypeApiTerminateUserTypeUpdateRequest {
    /**
     * 
     * @type {TerminateRequestDto}
     * @memberof UserTypeApiTerminateUserTypeUpdate
     */
    readonly terminateRequestDto?: TerminateRequestDto
}

/**
 * Request parameters for updateUserType operation in UserTypeApi.
 * @export
 * @interface UserTypeApiUpdateUserTypeRequest
 */
export interface UserTypeApiUpdateUserTypeRequest {
    /**
     * The type to convert the listed accounts to, taken from the route: `User`, `Guest`, `RoomAdmin` or  `DocSpaceAdmin`. `RoomAdmin` and `DocSpaceAdmin` take a paid seat.
     * @type {EmployeeType}
     * @memberof UserTypeApiUpdateUserType
     */
    readonly type: EmployeeType

    /**
     * The accounts to convert. Only `userIds` is read by this operation; `resendAll` belongs to the invitation  operations and is ignored here.
     * @type {UpdateMembersRequestDto}
     * @memberof UserTypeApiUpdateUserType
     */
    readonly updateMembersRequestDto: UpdateMembersRequestDto
}

/**
 * UserTypeApi - object-oriented interface
 * @export
 * @class UserTypeApi
 * @extends {BaseAPI}
 */
export class UserTypeApi extends BaseAPI {
    /**
     * Returns the state of the type change job of an account. Start the job with `POST api/2.0/people/type`. Requires  a DocSpace admin. Other callers get 403. A room admin also gets 403, even for its own job. Only the portal owner  can read the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403 for it. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. If no job exists for the account,  the call returns 200 with an empty body. A failed job has its message in `error`. To cancel a running job, use  `PUT api/2.0/people/type/terminate`.
     * @summary Get the user type change progress
     * @param {PeopleUserTypeApiGetUserTypeUpdateProgressRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserTypeApi
     */
    public getUserTypeUpdateProgress(requestParameters: UserTypeApiGetUserTypeUpdateProgressRequest, options?: RawAxiosRequestConfig) {
        return UserTypeApiFp(this.configuration).getUserTypeUpdateProgress(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that changes an account to `Guest` or `User`. The same job moves the rooms and shared files of the  account to another admin. Changing an account to `Guest` also removes it from every AI project. The job deletes  its chat threads there, with their files. For other types, use `PUT api/2.0/people/type/{type}`. Any other type  returns 400. Requires a room admin or a DocSpace admin. Other callers get 403. A room admin also gets 403 for a  guest they are not related to, such as one another member invited. The `Guest` type also returns 403 if the  portal does not allow inviting guests. Only the portal owner can change a DocSpace admin. Otherwise the call  returns 400. The call also returns 400 for a system or disabled account, or for the account of the caller. The  recipient is `reassignUserId`, or the caller if it is empty. It must be an active room admin or DocSpace admin,  other than the account. Otherwise the call returns 400. A new guest leaves every private room. The recipient  gets its own private rooms. Its file keys and key pair are deleted, and a later type change restores none of  it. If the recipient lacks an encryption key or a key of an encrypted file there, the call returns 403. The  call queues work. While the job runs, a repeated call returns its state and starts nothing. After the job ends,  a repeat starts a new job, which emails the caller again. Poll `GET api/2.0/people/type/progress/{userId}`  until `isCompleted` is true. To cancel the job, use `PUT api/2.0/people/type/terminate`. A failure inside the  job shows in `error` of the progress, not as a status code. Terminating the job after it took a user out of  private rooms brings back no room, key, or key pair.  Raises the `user.updated` webhook once the queued type change succeeds, not when it is cancelled or fails. Raises the `room.updated` webhook for every room of the account, once the job moves it to the recipient. Raises the `agent.updated` webhook instead for an AI agent the account owns. Raises the `skillSet.updated` webhook instead for a skill set the account owns. Raises the `knowledgeBase.updated` webhook instead for a knowledge base the account owns.
     * @summary Start updating user type
     * @param {PeopleUserTypeApiStartUserTypeUpdateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserTypeApi
     */
    public startUserTypeUpdate(requestParameters: UserTypeApiStartUserTypeUpdateRequest = {}, options?: RawAxiosRequestConfig) {
        return UserTypeApiFp(this.configuration).startUserTypeUpdate(requestParameters.startUpdateUserTypeDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Cancels the type change job of an account. Requires a DocSpace admin. Other callers get 403. Only the portal  owner can cancel the job of a DocSpace admin, until the job changes the type. Other DocSpace admins get 403  for it. The call changes  data, and you can repeat it. If no job exists for the account, the call returns 200 with an empty body.  Cancelling does not undo the type change or the moves that the job already made. You cannot resume a cancelled  job. To try again, start a new job with `POST api/2.0/people/type`. The response has `status` set to `Canceled`  and `isCompleted` set to true. If `userId` is missing, the call returns 400.
     * @summary Terminate updating user type
     * @param {PeopleUserTypeApiTerminateUserTypeUpdateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserTypeApi
     */
    public terminateUserTypeUpdate(requestParameters: UserTypeApiTerminateUserTypeUpdateRequest = {}, options?: RawAxiosRequestConfig) {
        return UserTypeApiFp(this.configuration).terminateUserTypeUpdate(requestParameters.terminateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the type of the listed accounts to the type in the route. Only these changes work: a guest to `User`, a  user or guest to `RoomAdmin`, and any account to `DocSpaceAdmin`. The portal owner can also make a DocSpace  admin a `RoomAdmin`. Any other change returns 403, including any change to `Guest`. A room admin can make a  guest a `User`. Only a DocSpace admin can set `RoomAdmin`, and only the portal owner can set `DocSpaceAdmin`.  Other callers get 403. Nobody can change their own type or the type of the portal owner. The caller must see  each account, and no account can be disabled. Otherwise the call returns 403. The call changes data, and a  repeated call returns 403. It emails each changed account. An account that got an email about the same type  recently gets no new one. The call changes the accounts one by one, so an error in the middle leaves the earlier  ones changed. A paid type takes a paid seat. If the tariff has no free paid seat, the call returns 402. A change  to a paid type also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff`  shows. If `userIds` is missing, the call returns 400. The call does not move rooms or shared files. To move them  in the same step, use `POST api/2.0/people/type`.  Raises the `user.updated` webhook for every changed account, one by one.
     * @summary Change a user type
     * @param {PeopleUserTypeApiUpdateUserTypeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserTypeApi
     */
    public updateUserType(requestParameters: UserTypeApiUpdateUserTypeRequest, options?: RawAxiosRequestConfig) {
        return UserTypeApiFp(this.configuration).updateUserType(requestParameters.type, requestParameters.updateMembersRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

