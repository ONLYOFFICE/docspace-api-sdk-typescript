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
import type { EmployeeType } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StartReassignRequestDto } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { TaskProgressResponseWrapper } from '../../models';
// @ts-ignore
import type { TerminateRequestDto } from '../../models';
/**
 * UserDataApi - axios parameter creator
 * @export
 */
export const UserDataApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the progress of the job that deletes the personal folder of the caller.  To start the job, use `POST api/2.0/people/delete/personal/start`. Any signed-in user can call it.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the caller, the response has no progress object.  If the job fails, `error` holds the reason. You cannot cancel the job.
         * @summary Get the personal folder deletion progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDeletePersonalFolderProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-delete-personal-folder-progress/
         */
        getDeletePersonalFolderProgress: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/delete/personal/progress`;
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
         * Returns the progress of the job that moves the data of a user to another user.  To start the job, use `POST api/2.0/people/reassign/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. If no job exists for the user, the response has no progress object.  If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the source and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/reassign/terminate`.
         * @summary Get the reassignment progress
         * @param {string} userId The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getReassignProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-reassign-progress/
         */
        getReassignProgress: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('getReassignProgress', 'userId', userId)

            const localVarPath = `/api/2.0/people/reassign/progress/{userId}`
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
         * Returns the progress of the job that deletes the data of a user.  To start the job, use `POST api/2.0/people/remove/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the user, the response has no progress object. If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the user and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/remove/terminate`.
         * @summary Get the deletion progress
         * @param {string} userId The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRemoveProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-remove-progress/
         */
        getRemoveProgress: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('getRemoveProgress', 'userId', userId)

            const localVarPath = `/api/2.0/people/remove/progress/{userId}`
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
         * Returns whether a user\'s data must move to another user before you delete the user or change its type.  Call it before `DELETE api/2.0/people/{userId}` or a type change.  If it returns true, first move the data through `POST api/2.0/people/reassign/start`.  Requires the right to add and remove users of the type in `type`. Other callers get 403.  Only the portal owner can check a DocSpace admin. Other callers get 403 for one. The call is read-only.  It returns true if the user owns a room. If `type` is `Guest`, it also returns true for shared files.  False means that you can delete the user or change the type without moving data.
         * @summary Check data for reassignment need
         * @param {string} [userId] The ID of the user whose rooms and shared files are checked.
         * @param {EmployeeType} [type] The type the user is about to be changed to, which decides what counts as data that has to be reassigned:  `RoomAdmin`, `DocSpaceAdmin` and `User` are checked for owned rooms only, while `Guest` is also checked for  files that are still shared. The default is `All`, which checks owned rooms only.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for necessaryReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/necessary-reassign/
         */
        necessaryReassign: async (userId?: string, type?: EmployeeType, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/reassign/necessary`;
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

            if (userId !== undefined) {
                localVarQueryParameter['userId'] = userId;
            }

            if (type !== undefined) {
                localVarQueryParameter['type'] = type;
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
         * Emails the caller a link that confirms the deletion of their own profile. Any signed-in user can call it. The  portal owner and LDAP accounts get 403. The call changes no data and sends an email. Within 10 minutes after the  email, a repeated call sends no new email but returns the same text. A later call emails a new link. Every link  sent stays valid for 7 days. To delete the profile, the app calls `DELETE api/2.0/people/@self` with the  confirmation token from the link. To delete another account, use `DELETE api/2.0/people/{userId}`. The call  returns a text that you can show to the user, with the email address of the link. The address is wrapped in HTML  bold tags. Remove them before you show the text outside a web page.
         * @summary Send the deletion instructions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendInstructionsToDelete operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-instructions-to-delete/
         */
        sendInstructionsToDelete: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/self/delete`;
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
         * Starts a job that deletes the personal folder of the caller.  Only a guest can call it. Other callers get 403. If the guest has no personal folder, the call also returns 403.  Files and folders that the caller shared from the folder move to a new folder of another member.  That member last changed the personal folder. If that member is a guest, the portal owner gets the new folder.  The call queues work, and the deletion cannot be undone. You cannot cancel the job.  Repeat `GET api/2.0/people/delete/personal/progress` until `isCompleted` is true.  While the job runs, a repeated call returns that job. After the job succeeds, a repeated call returns 403. If  the job fails and the folder remains, a repeated call starts a new job.  Raises the `folder.created` webhook when the job moves shared files of the caller to a new folder of another member.
         * @summary Delete the personal folder
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startDeletePersonalFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-delete-personal-folder/
         */
        startDeletePersonalFolder: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/delete/personal/start`;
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
         * Starts a job that moves the data of a disabled user to another user.  The job moves the rooms, third-party storage accounts, and files of the source.  A private room moves only to a recipient or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the source, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the source shared from the personal section move to a new folder of the recipient.  First, disable the source account through `PUT api/2.0/people/status/{status}`.  To check whether any data needs to move, use `GET api/2.0/people/reassign/necessary`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can move the data of a DocSpace admin or People administrator.  Other callers get 400 for such a source. The call queues work.  Repeat `GET api/2.0/people/reassign/progress/{userId}` with the source ID until `isCompleted` is true.  While a job for the source runs, a repeated call returns that job and starts nothing new. After the job ends, a  repeated call starts a new job. The portal then emails the caller again. If the job deleted the source profile,  a repeated call returns 400. If `deleteProfile` is true, the job also deletes the other personal files of the  source, then the profile. It also deletes the chat threads the source created in AI projects, with their files.  This cannot be undone. Otherwise, the source keeps the personal files that it did not share. It also keeps its  chat threads in AI projects of other owners. The job deletes its threads in the AI projects that move to the  recipient. Files inside an AI project keep their creator. The portal emails the caller when the job succeeds or  fails. The call returns 400 if the recipient is  unknown or is not an active room admin or DocSpace admin. It also returns 400 if the source is unknown, a system  account, the portal owner, the caller, or not disabled.  Raises the `user.deleted` webhook when `deleteProfile` is true and the job succeeds. Raises the `folder.created` webhook when the job creates a folder for shared files, but not `room.updated` for moved rooms.
         * @summary Start the data reassignment
         * @param {StartReassignRequestDto} [startReassignRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-reassign/
         */
        startReassign: async (startReassignRequestDto?: StartReassignRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/reassign/start`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(startReassignRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that deletes the data and the profile of a disabled user.  The job deletes the personal files of the account. It also deletes the account\'s chat threads in AI projects,  with their files. It moves the rooms and third-party storage accounts to the  caller. A private room moves only to the caller or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the account, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the account shared from the personal section move to a new folder of the caller.  First, disable the account through `PUT api/2.0/people/status/{status}`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  A People administrator who is not a DocSpace admin cannot delete the data of a room admin.  Only the portal owner can delete the data of a DocSpace admin or People administrator.  Other callers get 403 for it.  The call queues work, and the deletion cannot be undone.  Repeat `GET api/2.0/people/remove/progress/{userId}` with the same user ID until `isCompleted` is true.  While a job for the account runs, a repeated call returns that job and starts nothing new. After the job  succeeds, a repeated call returns 400. After a failed job, a repeated call starts a new one. The portal emails  the caller when the job succeeds or fails. To cancel a running job, use `PUT api/2.0/people/remove/terminate`.  To move the data to a user you choose, use `POST api/2.0/people/reassign/start` instead. The call returns 400 if  the user is unknown, the portal owner, the caller, or not disabled.  Raises the `folder.created` webhook when the job moves shared files to a new folder of the caller, but no `user.deleted`.
         * @summary Start the data deletion
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startRemove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-remove/
         */
        startRemove: async (terminateRequestDto?: TerminateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/remove/start`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(terminateRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Cancels the job that moves the data of a user to another user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call changes data. It removes the job from the queue.  It does not undo the moves that the job already made. You cannot resume the job.  To start again, use `POST api/2.0/people/reassign/start`.  The returned progress has `status` `Canceled` and `isCompleted` true, even for a job that already finished.  If no job exists for the user, the response has no progress object. So you can repeat the call.  The call returns 400 if the body has no `userId`.
         * @summary Terminate the data reassignment
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-reassign/
         */
        terminateReassign: async (terminateRequestDto?: TerminateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/reassign/terminate`;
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
         * Cancels the job that deletes the data of a user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call changes data. It removes the job from the queue and returns no body.  It does not restore the data that the job already deleted. You cannot resume the job.  To start again, use `POST api/2.0/people/remove/start`.  If no job exists for the user, nothing changes. So you can repeat the call.  To check whether the job still runs, use `GET api/2.0/people/remove/progress/{userId}`.  The call returns 400 if the body has no `userId`.
         * @summary Terminate the data deletion
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateRemove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-remove/
         */
        terminateRemove: async (terminateRequestDto?: TerminateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/remove/terminate`;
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
    }
};

/**
 * UserDataApi - functional programming interface
 * @export
 */
export const UserDataApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = UserDataApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the progress of the job that deletes the personal folder of the caller.  To start the job, use `POST api/2.0/people/delete/personal/start`. Any signed-in user can call it.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the caller, the response has no progress object.  If the job fails, `error` holds the reason. You cannot cancel the job.
         * @summary Get the personal folder deletion progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDeletePersonalFolderProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-delete-personal-folder-progress/
         */
        async getDeletePersonalFolderProgress(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getDeletePersonalFolderProgress(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.getDeletePersonalFolderProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the progress of the job that moves the data of a user to another user.  To start the job, use `POST api/2.0/people/reassign/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. If no job exists for the user, the response has no progress object.  If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the source and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/reassign/terminate`.
         * @summary Get the reassignment progress
         * @param {string} userId The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getReassignProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-reassign-progress/
         */
        async getReassignProgress(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getReassignProgress(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.getReassignProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the progress of the job that deletes the data of a user.  To start the job, use `POST api/2.0/people/remove/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the user, the response has no progress object. If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the user and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/remove/terminate`.
         * @summary Get the deletion progress
         * @param {string} userId The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRemoveProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-remove-progress/
         */
        async getRemoveProgress(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRemoveProgress(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.getRemoveProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether a user\'s data must move to another user before you delete the user or change its type.  Call it before `DELETE api/2.0/people/{userId}` or a type change.  If it returns true, first move the data through `POST api/2.0/people/reassign/start`.  Requires the right to add and remove users of the type in `type`. Other callers get 403.  Only the portal owner can check a DocSpace admin. Other callers get 403 for one. The call is read-only.  It returns true if the user owns a room. If `type` is `Guest`, it also returns true for shared files.  False means that you can delete the user or change the type without moving data.
         * @summary Check data for reassignment need
         * @param {string} [userId] The ID of the user whose rooms and shared files are checked.
         * @param {EmployeeType} [type] The type the user is about to be changed to, which decides what counts as data that has to be reassigned:  `RoomAdmin`, `DocSpaceAdmin` and `User` are checked for owned rooms only, while `Guest` is also checked for  files that are still shared. The default is `All`, which checks owned rooms only.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for necessaryReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/necessary-reassign/
         */
        async necessaryReassign(userId?: string, type?: EmployeeType, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.necessaryReassign(userId, type, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.necessaryReassign']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Emails the caller a link that confirms the deletion of their own profile. Any signed-in user can call it. The  portal owner and LDAP accounts get 403. The call changes no data and sends an email. Within 10 minutes after the  email, a repeated call sends no new email but returns the same text. A later call emails a new link. Every link  sent stays valid for 7 days. To delete the profile, the app calls `DELETE api/2.0/people/@self` with the  confirmation token from the link. To delete another account, use `DELETE api/2.0/people/{userId}`. The call  returns a text that you can show to the user, with the email address of the link. The address is wrapped in HTML  bold tags. Remove them before you show the text outside a web page.
         * @summary Send the deletion instructions
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendInstructionsToDelete operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-instructions-to-delete/
         */
        async sendInstructionsToDelete(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendInstructionsToDelete(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.sendInstructionsToDelete']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that deletes the personal folder of the caller.  Only a guest can call it. Other callers get 403. If the guest has no personal folder, the call also returns 403.  Files and folders that the caller shared from the folder move to a new folder of another member.  That member last changed the personal folder. If that member is a guest, the portal owner gets the new folder.  The call queues work, and the deletion cannot be undone. You cannot cancel the job.  Repeat `GET api/2.0/people/delete/personal/progress` until `isCompleted` is true.  While the job runs, a repeated call returns that job. After the job succeeds, a repeated call returns 403. If  the job fails and the folder remains, a repeated call starts a new job.  Raises the `folder.created` webhook when the job moves shared files of the caller to a new folder of another member.
         * @summary Delete the personal folder
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startDeletePersonalFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-delete-personal-folder/
         */
        async startDeletePersonalFolder(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startDeletePersonalFolder(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.startDeletePersonalFolder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that moves the data of a disabled user to another user.  The job moves the rooms, third-party storage accounts, and files of the source.  A private room moves only to a recipient or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the source, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the source shared from the personal section move to a new folder of the recipient.  First, disable the source account through `PUT api/2.0/people/status/{status}`.  To check whether any data needs to move, use `GET api/2.0/people/reassign/necessary`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can move the data of a DocSpace admin or People administrator.  Other callers get 400 for such a source. The call queues work.  Repeat `GET api/2.0/people/reassign/progress/{userId}` with the source ID until `isCompleted` is true.  While a job for the source runs, a repeated call returns that job and starts nothing new. After the job ends, a  repeated call starts a new job. The portal then emails the caller again. If the job deleted the source profile,  a repeated call returns 400. If `deleteProfile` is true, the job also deletes the other personal files of the  source, then the profile. It also deletes the chat threads the source created in AI projects, with their files.  This cannot be undone. Otherwise, the source keeps the personal files that it did not share. It also keeps its  chat threads in AI projects of other owners. The job deletes its threads in the AI projects that move to the  recipient. Files inside an AI project keep their creator. The portal emails the caller when the job succeeds or  fails. The call returns 400 if the recipient is  unknown or is not an active room admin or DocSpace admin. It also returns 400 if the source is unknown, a system  account, the portal owner, the caller, or not disabled.  Raises the `user.deleted` webhook when `deleteProfile` is true and the job succeeds. Raises the `folder.created` webhook when the job creates a folder for shared files, but not `room.updated` for moved rooms.
         * @summary Start the data reassignment
         * @param {StartReassignRequestDto} [startReassignRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-reassign/
         */
        async startReassign(startReassignRequestDto?: StartReassignRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startReassign(startReassignRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.startReassign']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that deletes the data and the profile of a disabled user.  The job deletes the personal files of the account. It also deletes the account\'s chat threads in AI projects,  with their files. It moves the rooms and third-party storage accounts to the  caller. A private room moves only to the caller or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the account, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the account shared from the personal section move to a new folder of the caller.  First, disable the account through `PUT api/2.0/people/status/{status}`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  A People administrator who is not a DocSpace admin cannot delete the data of a room admin.  Only the portal owner can delete the data of a DocSpace admin or People administrator.  Other callers get 403 for it.  The call queues work, and the deletion cannot be undone.  Repeat `GET api/2.0/people/remove/progress/{userId}` with the same user ID until `isCompleted` is true.  While a job for the account runs, a repeated call returns that job and starts nothing new. After the job  succeeds, a repeated call returns 400. After a failed job, a repeated call starts a new one. The portal emails  the caller when the job succeeds or fails. To cancel a running job, use `PUT api/2.0/people/remove/terminate`.  To move the data to a user you choose, use `POST api/2.0/people/reassign/start` instead. The call returns 400 if  the user is unknown, the portal owner, the caller, or not disabled.  Raises the `folder.created` webhook when the job moves shared files to a new folder of the caller, but no `user.deleted`.
         * @summary Start the data deletion
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startRemove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-remove/
         */
        async startRemove(terminateRequestDto?: TerminateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startRemove(terminateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.startRemove']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Cancels the job that moves the data of a user to another user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call changes data. It removes the job from the queue.  It does not undo the moves that the job already made. You cannot resume the job.  To start again, use `POST api/2.0/people/reassign/start`.  The returned progress has `status` `Canceled` and `isCompleted` true, even for a job that already finished.  If no job exists for the user, the response has no progress object. So you can repeat the call.  The call returns 400 if the body has no `userId`.
         * @summary Terminate the data reassignment
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-reassign/
         */
        async terminateReassign(terminateRequestDto?: TerminateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TaskProgressResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateReassign(terminateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.terminateReassign']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Cancels the job that deletes the data of a user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call changes data. It removes the job from the queue and returns no body.  It does not restore the data that the job already deleted. You cannot resume the job.  To start again, use `POST api/2.0/people/remove/start`.  If no job exists for the user, nothing changes. So you can repeat the call.  To check whether the job still runs, use `GET api/2.0/people/remove/progress/{userId}`.  The call returns 400 if the body has no `userId`.
         * @summary Terminate the data deletion
         * @param {TerminateRequestDto} [terminateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateRemove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-remove/
         */
        async terminateRemove(terminateRequestDto?: TerminateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateRemove(terminateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['UserDataApi.terminateRemove']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * UserDataApi - factory interface
 * @export
 */
export const UserDataApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = UserDataApiFp(configuration)
    return {
        /**
         * Returns the progress of the job that deletes the personal folder of the caller.  To start the job, use `POST api/2.0/people/delete/personal/start`. Any signed-in user can call it.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the caller, the response has no progress object.  If the job fails, `error` holds the reason. You cannot cancel the job.
         * @summary Get the personal folder deletion progress
         * @param {*} [options] Override http request option.
         * REST API Reference for getDeletePersonalFolderProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-delete-personal-folder-progress/
         * @throws {RequiredError}
         */
        getDeletePersonalFolderProgress(options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.getDeletePersonalFolderProgress(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the progress of the job that moves the data of a user to another user.  To start the job, use `POST api/2.0/people/reassign/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. If no job exists for the user, the response has no progress object.  If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the source and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/reassign/terminate`.
         * @summary Get the reassignment progress
         * @param {UserDataApiGetReassignProgressRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getReassignProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-reassign-progress/
         * @throws {RequiredError}
         */
        getReassignProgress(requestParameters: UserDataApiGetReassignProgressRequest, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.getReassignProgress(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the progress of the job that deletes the data of a user.  To start the job, use `POST api/2.0/people/remove/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the user, the response has no progress object. If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the user and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/remove/terminate`.
         * @summary Get the deletion progress
         * @param {UserDataApiGetRemoveProgressRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRemoveProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-remove-progress/
         * @throws {RequiredError}
         */
        getRemoveProgress(requestParameters: UserDataApiGetRemoveProgressRequest, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.getRemoveProgress(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether a user\'s data must move to another user before you delete the user or change its type.  Call it before `DELETE api/2.0/people/{userId}` or a type change.  If it returns true, first move the data through `POST api/2.0/people/reassign/start`.  Requires the right to add and remove users of the type in `type`. Other callers get 403.  Only the portal owner can check a DocSpace admin. Other callers get 403 for one. The call is read-only.  It returns true if the user owns a room. If `type` is `Guest`, it also returns true for shared files.  False means that you can delete the user or change the type without moving data.
         * @summary Check data for reassignment need
         * @param {UserDataApiNecessaryReassignRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for necessaryReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/necessary-reassign/
         * @throws {RequiredError}
         */
        necessaryReassign(requestParameters: UserDataApiNecessaryReassignRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.necessaryReassign(requestParameters.userId, requestParameters.type, options).then((request) => request(axios, basePath));
        },
        /**
         * Emails the caller a link that confirms the deletion of their own profile. Any signed-in user can call it. The  portal owner and LDAP accounts get 403. The call changes no data and sends an email. Within 10 minutes after the  email, a repeated call sends no new email but returns the same text. A later call emails a new link. Every link  sent stays valid for 7 days. To delete the profile, the app calls `DELETE api/2.0/people/@self` with the  confirmation token from the link. To delete another account, use `DELETE api/2.0/people/{userId}`. The call  returns a text that you can show to the user, with the email address of the link. The address is wrapped in HTML  bold tags. Remove them before you show the text outside a web page.
         * @summary Send the deletion instructions
         * @param {*} [options] Override http request option.
         * REST API Reference for sendInstructionsToDelete operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-instructions-to-delete/
         * @throws {RequiredError}
         */
        sendInstructionsToDelete(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.sendInstructionsToDelete(options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that deletes the personal folder of the caller.  Only a guest can call it. Other callers get 403. If the guest has no personal folder, the call also returns 403.  Files and folders that the caller shared from the folder move to a new folder of another member.  That member last changed the personal folder. If that member is a guest, the portal owner gets the new folder.  The call queues work, and the deletion cannot be undone. You cannot cancel the job.  Repeat `GET api/2.0/people/delete/personal/progress` until `isCompleted` is true.  While the job runs, a repeated call returns that job. After the job succeeds, a repeated call returns 403. If  the job fails and the folder remains, a repeated call starts a new job.  Raises the `folder.created` webhook when the job moves shared files of the caller to a new folder of another member.
         * @summary Delete the personal folder
         * @param {*} [options] Override http request option.
         * REST API Reference for startDeletePersonalFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-delete-personal-folder/
         * @throws {RequiredError}
         */
        startDeletePersonalFolder(options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.startDeletePersonalFolder(options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that moves the data of a disabled user to another user.  The job moves the rooms, third-party storage accounts, and files of the source.  A private room moves only to a recipient or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the source, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the source shared from the personal section move to a new folder of the recipient.  First, disable the source account through `PUT api/2.0/people/status/{status}`.  To check whether any data needs to move, use `GET api/2.0/people/reassign/necessary`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can move the data of a DocSpace admin or People administrator.  Other callers get 400 for such a source. The call queues work.  Repeat `GET api/2.0/people/reassign/progress/{userId}` with the source ID until `isCompleted` is true.  While a job for the source runs, a repeated call returns that job and starts nothing new. After the job ends, a  repeated call starts a new job. The portal then emails the caller again. If the job deleted the source profile,  a repeated call returns 400. If `deleteProfile` is true, the job also deletes the other personal files of the  source, then the profile. It also deletes the chat threads the source created in AI projects, with their files.  This cannot be undone. Otherwise, the source keeps the personal files that it did not share. It also keeps its  chat threads in AI projects of other owners. The job deletes its threads in the AI projects that move to the  recipient. Files inside an AI project keep their creator. The portal emails the caller when the job succeeds or  fails. The call returns 400 if the recipient is  unknown or is not an active room admin or DocSpace admin. It also returns 400 if the source is unknown, a system  account, the portal owner, the caller, or not disabled.  Raises the `user.deleted` webhook when `deleteProfile` is true and the job succeeds. Raises the `folder.created` webhook when the job creates a folder for shared files, but not `room.updated` for moved rooms.
         * @summary Start the data reassignment
         * @param {UserDataApiStartReassignRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-reassign/
         * @throws {RequiredError}
         */
        startReassign(requestParameters: UserDataApiStartReassignRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.startReassign(requestParameters.startReassignRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that deletes the data and the profile of a disabled user.  The job deletes the personal files of the account. It also deletes the account\'s chat threads in AI projects,  with their files. It moves the rooms and third-party storage accounts to the  caller. A private room moves only to the caller or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the account, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the account shared from the personal section move to a new folder of the caller.  First, disable the account through `PUT api/2.0/people/status/{status}`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  A People administrator who is not a DocSpace admin cannot delete the data of a room admin.  Only the portal owner can delete the data of a DocSpace admin or People administrator.  Other callers get 403 for it.  The call queues work, and the deletion cannot be undone.  Repeat `GET api/2.0/people/remove/progress/{userId}` with the same user ID until `isCompleted` is true.  While a job for the account runs, a repeated call returns that job and starts nothing new. After the job  succeeds, a repeated call returns 400. After a failed job, a repeated call starts a new one. The portal emails  the caller when the job succeeds or fails. To cancel a running job, use `PUT api/2.0/people/remove/terminate`.  To move the data to a user you choose, use `POST api/2.0/people/reassign/start` instead. The call returns 400 if  the user is unknown, the portal owner, the caller, or not disabled.  Raises the `folder.created` webhook when the job moves shared files to a new folder of the caller, but no `user.deleted`.
         * @summary Start the data deletion
         * @param {UserDataApiStartRemoveRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startRemove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-remove/
         * @throws {RequiredError}
         */
        startRemove(requestParameters: UserDataApiStartRemoveRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.startRemove(requestParameters.terminateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Cancels the job that moves the data of a user to another user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call changes data. It removes the job from the queue.  It does not undo the moves that the job already made. You cannot resume the job.  To start again, use `POST api/2.0/people/reassign/start`.  The returned progress has `status` `Canceled` and `isCompleted` true, even for a job that already finished.  If no job exists for the user, the response has no progress object. So you can repeat the call.  The call returns 400 if the body has no `userId`.
         * @summary Terminate the data reassignment
         * @param {UserDataApiTerminateReassignRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateReassign operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-reassign/
         * @throws {RequiredError}
         */
        terminateReassign(requestParameters: UserDataApiTerminateReassignRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TaskProgressResponseWrapper> {
            return localVarFp.terminateReassign(requestParameters.terminateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Cancels the job that deletes the data of a user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call changes data. It removes the job from the queue and returns no body.  It does not restore the data that the job already deleted. You cannot resume the job.  To start again, use `POST api/2.0/people/remove/start`.  If no job exists for the user, nothing changes. So you can repeat the call.  To check whether the job still runs, use `GET api/2.0/people/remove/progress/{userId}`.  The call returns 400 if the body has no `userId`.
         * @summary Terminate the data deletion
         * @param {UserDataApiTerminateRemoveRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateRemove operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-remove/
         * @throws {RequiredError}
         */
        terminateRemove(requestParameters: UserDataApiTerminateRemoveRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.terminateRemove(requestParameters.terminateRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getReassignProgress operation in UserDataApi.
 * @export
 * @interface UserDataApiGetReassignProgressRequest
 */
export interface UserDataApiGetReassignProgressRequest {
    /**
     * The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
     * @type {string}
     * @memberof UserDataApiGetReassignProgress
     */
    readonly userId: string
}

/**
 * Request parameters for getRemoveProgress operation in UserDataApi.
 * @export
 * @interface UserDataApiGetRemoveProgressRequest
 */
export interface UserDataApiGetRemoveProgressRequest {
    /**
     * The ID of the user the operation applies to, taken from the route. For a progress operation it has to be the  same ID that was passed when the job was started.
     * @type {string}
     * @memberof UserDataApiGetRemoveProgress
     */
    readonly userId: string
}

/**
 * Request parameters for necessaryReassign operation in UserDataApi.
 * @export
 * @interface UserDataApiNecessaryReassignRequest
 */
export interface UserDataApiNecessaryReassignRequest {
    /**
     * The ID of the user whose rooms and shared files are checked.
     * @type {string}
     * @memberof UserDataApiNecessaryReassign
     */
    readonly userId?: string

    /**
     * The type the user is about to be changed to, which decides what counts as data that has to be reassigned:  `RoomAdmin`, `DocSpaceAdmin` and `User` are checked for owned rooms only, while `Guest` is also checked for  files that are still shared. The default is `All`, which checks owned rooms only.
     * @type {EmployeeType}
     * @memberof UserDataApiNecessaryReassign
     */
    readonly type?: EmployeeType
}

/**
 * Request parameters for startReassign operation in UserDataApi.
 * @export
 * @interface UserDataApiStartReassignRequest
 */
export interface UserDataApiStartReassignRequest {
    /**
     * 
     * @type {StartReassignRequestDto}
     * @memberof UserDataApiStartReassign
     */
    readonly startReassignRequestDto?: StartReassignRequestDto
}

/**
 * Request parameters for startRemove operation in UserDataApi.
 * @export
 * @interface UserDataApiStartRemoveRequest
 */
export interface UserDataApiStartRemoveRequest {
    /**
     * 
     * @type {TerminateRequestDto}
     * @memberof UserDataApiStartRemove
     */
    readonly terminateRequestDto?: TerminateRequestDto
}

/**
 * Request parameters for terminateReassign operation in UserDataApi.
 * @export
 * @interface UserDataApiTerminateReassignRequest
 */
export interface UserDataApiTerminateReassignRequest {
    /**
     * 
     * @type {TerminateRequestDto}
     * @memberof UserDataApiTerminateReassign
     */
    readonly terminateRequestDto?: TerminateRequestDto
}

/**
 * Request parameters for terminateRemove operation in UserDataApi.
 * @export
 * @interface UserDataApiTerminateRemoveRequest
 */
export interface UserDataApiTerminateRemoveRequest {
    /**
     * 
     * @type {TerminateRequestDto}
     * @memberof UserDataApiTerminateRemove
     */
    readonly terminateRequestDto?: TerminateRequestDto
}

/**
 * UserDataApi - object-oriented interface
 * @export
 * @class UserDataApi
 * @extends {BaseAPI}
 */
export class UserDataApi extends BaseAPI {
    /**
     * Returns the progress of the job that deletes the personal folder of the caller.  To start the job, use `POST api/2.0/people/delete/personal/start`. Any signed-in user can call it.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the caller, the response has no progress object.  If the job fails, `error` holds the reason. You cannot cancel the job.
     * @summary Get the personal folder deletion progress
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public getDeletePersonalFolderProgress(options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).getDeletePersonalFolderProgress(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the progress of the job that moves the data of a user to another user.  To start the job, use `POST api/2.0/people/reassign/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call is read-only. This is the call to poll.  Repeat it until `isCompleted` is true. If no job exists for the user, the response has no progress object.  If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the source and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/reassign/terminate`.
     * @summary Get the reassignment progress
     * @param {PeopleUserDataApiGetReassignProgressRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public getReassignProgress(requestParameters: UserDataApiGetReassignProgressRequest, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).getReassignProgress(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the progress of the job that deletes the data of a user.  To start the job, use `POST api/2.0/people/remove/start`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can read the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  If no job exists for the user, the response has no progress object. If the job fails, `error` holds the reason.  A private room that nobody with an encryption key could take stays with the user and is in `keptPrivateRoomIds`.  A DocSpace admin who is a member of such a room can give it a new owner with `POST api/2.0/files/owner`.  To cancel a running job, use `PUT api/2.0/people/remove/terminate`.
     * @summary Get the deletion progress
     * @param {PeopleUserDataApiGetRemoveProgressRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public getRemoveProgress(requestParameters: UserDataApiGetRemoveProgressRequest, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).getRemoveProgress(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether a user\'s data must move to another user before you delete the user or change its type.  Call it before `DELETE api/2.0/people/{userId}` or a type change.  If it returns true, first move the data through `POST api/2.0/people/reassign/start`.  Requires the right to add and remove users of the type in `type`. Other callers get 403.  Only the portal owner can check a DocSpace admin. Other callers get 403 for one. The call is read-only.  It returns true if the user owns a room. If `type` is `Guest`, it also returns true for shared files.  False means that you can delete the user or change the type without moving data.
     * @summary Check data for reassignment need
     * @param {PeopleUserDataApiNecessaryReassignRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public necessaryReassign(requestParameters: UserDataApiNecessaryReassignRequest = {}, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).necessaryReassign(requestParameters.userId, requestParameters.type, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Emails the caller a link that confirms the deletion of their own profile. Any signed-in user can call it. The  portal owner and LDAP accounts get 403. The call changes no data and sends an email. Within 10 minutes after the  email, a repeated call sends no new email but returns the same text. A later call emails a new link. Every link  sent stays valid for 7 days. To delete the profile, the app calls `DELETE api/2.0/people/@self` with the  confirmation token from the link. To delete another account, use `DELETE api/2.0/people/{userId}`. The call  returns a text that you can show to the user, with the email address of the link. The address is wrapped in HTML  bold tags. Remove them before you show the text outside a web page.
     * @summary Send the deletion instructions
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public sendInstructionsToDelete(options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).sendInstructionsToDelete(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that deletes the personal folder of the caller.  Only a guest can call it. Other callers get 403. If the guest has no personal folder, the call also returns 403.  Files and folders that the caller shared from the folder move to a new folder of another member.  That member last changed the personal folder. If that member is a guest, the portal owner gets the new folder.  The call queues work, and the deletion cannot be undone. You cannot cancel the job.  Repeat `GET api/2.0/people/delete/personal/progress` until `isCompleted` is true.  While the job runs, a repeated call returns that job. After the job succeeds, a repeated call returns 403. If  the job fails and the folder remains, a repeated call starts a new job.  Raises the `folder.created` webhook when the job moves shared files of the caller to a new folder of another member.
     * @summary Delete the personal folder
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public startDeletePersonalFolder(options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).startDeletePersonalFolder(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that moves the data of a disabled user to another user.  The job moves the rooms, third-party storage accounts, and files of the source.  A private room moves only to a recipient or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the source, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the source shared from the personal section move to a new folder of the recipient.  First, disable the source account through `PUT api/2.0/people/status/{status}`.  To check whether any data needs to move, use `GET api/2.0/people/reassign/necessary`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can move the data of a DocSpace admin or People administrator.  Other callers get 400 for such a source. The call queues work.  Repeat `GET api/2.0/people/reassign/progress/{userId}` with the source ID until `isCompleted` is true.  While a job for the source runs, a repeated call returns that job and starts nothing new. After the job ends, a  repeated call starts a new job. The portal then emails the caller again. If the job deleted the source profile,  a repeated call returns 400. If `deleteProfile` is true, the job also deletes the other personal files of the  source, then the profile. It also deletes the chat threads the source created in AI projects, with their files.  This cannot be undone. Otherwise, the source keeps the personal files that it did not share. It also keeps its  chat threads in AI projects of other owners. The job deletes its threads in the AI projects that move to the  recipient. Files inside an AI project keep their creator. The portal emails the caller when the job succeeds or  fails. The call returns 400 if the recipient is  unknown or is not an active room admin or DocSpace admin. It also returns 400 if the source is unknown, a system  account, the portal owner, the caller, or not disabled.  Raises the `user.deleted` webhook when `deleteProfile` is true and the job succeeds. Raises the `folder.created` webhook when the job creates a folder for shared files, but not `room.updated` for moved rooms.
     * @summary Start the data reassignment
     * @param {PeopleUserDataApiStartReassignRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public startReassign(requestParameters: UserDataApiStartReassignRequest = {}, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).startReassign(requestParameters.startReassignRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that deletes the data and the profile of a disabled user.  The job deletes the personal files of the account. It also deletes the account\'s chat threads in AI projects,  with their files. It moves the rooms and third-party storage accounts to the  caller. A private room moves only to the caller or, failing that, the portal owner who holds an encryption key.  Otherwise it stays with the account, and `keptPrivateRoomIds` of the progress names it.  Files and folders that the account shared from the personal section move to a new folder of the caller.  First, disable the account through `PUT api/2.0/people/status/{status}`.  Requires a DocSpace admin or a People administrator. Other callers get 403.  A People administrator who is not a DocSpace admin cannot delete the data of a room admin.  Only the portal owner can delete the data of a DocSpace admin or People administrator.  Other callers get 403 for it.  The call queues work, and the deletion cannot be undone.  Repeat `GET api/2.0/people/remove/progress/{userId}` with the same user ID until `isCompleted` is true.  While a job for the account runs, a repeated call returns that job and starts nothing new. After the job  succeeds, a repeated call returns 400. After a failed job, a repeated call starts a new one. The portal emails  the caller when the job succeeds or fails. To cancel a running job, use `PUT api/2.0/people/remove/terminate`.  To move the data to a user you choose, use `POST api/2.0/people/reassign/start` instead. The call returns 400 if  the user is unknown, the portal owner, the caller, or not disabled.  Raises the `folder.created` webhook when the job moves shared files to a new folder of the caller, but no `user.deleted`.
     * @summary Start the data deletion
     * @param {PeopleUserDataApiStartRemoveRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public startRemove(requestParameters: UserDataApiStartRemoveRequest = {}, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).startRemove(requestParameters.terminateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Cancels the job that moves the data of a user to another user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after a job with `deleteProfile` deleted the profile.  The call changes data. It removes the job from the queue.  It does not undo the moves that the job already made. You cannot resume the job.  To start again, use `POST api/2.0/people/reassign/start`.  The returned progress has `status` `Canceled` and `isCompleted` true, even for a job that already finished.  If no job exists for the user, the response has no progress object. So you can repeat the call.  The call returns 400 if the body has no `userId`.
     * @summary Terminate the data reassignment
     * @param {PeopleUserDataApiTerminateReassignRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public terminateReassign(requestParameters: UserDataApiTerminateReassignRequest = {}, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).terminateReassign(requestParameters.terminateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Cancels the job that deletes the data of a user.  Requires a DocSpace admin or a People administrator. Other callers get 403.  Only the portal owner can cancel the job of a DocSpace admin or People administrator.  Other callers get 403 for it, also after the job deleted the profile.  The call changes data. It removes the job from the queue and returns no body.  It does not restore the data that the job already deleted. You cannot resume the job.  To start again, use `POST api/2.0/people/remove/start`.  If no job exists for the user, nothing changes. So you can repeat the call.  To check whether the job still runs, use `GET api/2.0/people/remove/progress/{userId}`.  The call returns 400 if the body has no `userId`.
     * @summary Terminate the data deletion
     * @param {PeopleUserDataApiTerminateRemoveRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof UserDataApi
     */
    public terminateRemove(requestParameters: UserDataApiTerminateRemoveRequest = {}, options?: RawAxiosRequestConfig) {
        return UserDataApiFp(this.configuration).terminateRemove(requestParameters.terminateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

