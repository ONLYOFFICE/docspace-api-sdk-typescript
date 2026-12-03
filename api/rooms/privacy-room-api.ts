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
import type { EncryptionKeyArrayWrapper } from '../../models';
// @ts-ignore
import type { EncryptionKeyRequestDto } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { RoomMissingFileKeysArrayWrapper } from '../../models';
/**
 * PrivacyRoomApi - axios parameter creator
 * @export
 */
export const PrivacyRoomApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Deletes one encryption key pair of the calling user. The other pairs stay unchanged. Any signed-in user can call  it, except a guest. A guest gets 403. The deletion cannot be undone, and a repeated call returns 404. The call  returns 204 with no body. Before DocSpace 4.0, it returned 200 with the remaining keys. To read the remaining  keys, use `GET api/2.0/privacyroom/keys`. After the caller deletes the last key,  `GET api/2.0/privacyroom/{roomId}/access` returns 403 for all their private rooms. The rooms and their content  stay unchanged. To restore access, create a key with `POST api/2.0/privacyroom/keys`. If the caller has no  pair with this `id`, the call returns 404. A malformed `id` returns 400.
         * @summary Delete an encryption key
         * @param {string} id The pair to delete, taken from the `id` of an entry of `GET api/2.0/privacyroom/keys`. Only the caller\'s own  pairs can be named here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-keys/
         */
        deleteKeys: async (id: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('deleteKeys', 'id', id)

            const localVarPath = `/api/2.0/privacyroom/keys/{id}`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the public encryption keys of users that you plan to invite to a private room. Use them to encrypt the  file keys of the room for these users before you invite them. Requires the right to change the access of the  room, which the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member  also gets 403. It also returns 403 for an archived room. The call is read-only and invites nobody. To invite  the users, use `PUT api/2.0/files/rooms/{id}/share`. The answer has one entry per key and never includes  `privateKeyEnc`, even for the caller. It has no entry for a user without a key, a guest, a disabled user, or an  unknown user. A user without a key must first create one with `POST api/2.0/privacyroom/keys`. The call counts  a repeated user ID once. Without `userIds`, it returns an empty list. To get the keys of current members, use  `GET api/2.0/privacyroom/{roomId}/access`. The call returns 400 if the room is not private or `roomId` is a  folder inside a room. A malformed user ID also returns 400. If the room is unknown, the call returns 404.
         * @summary Get public keys of room invitees
         * @param {number} roomId The private room the people are invited to. Take it from the `id` of the room returned by  `POST api/2.0/files/rooms` or listed by `GET api/2.0/files/rooms`.
         * @param {Array<string>} [userIds] The people to read the keys of, repeated once per user (`userIds=...&userIds=...`). Take each from the `id` of  a user returned by `GET api/2.0/people`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomCandidateKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-candidate-keys/
         */
        getRoomCandidateKeys: async (roomId: number, userIds?: Array<string>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'roomId' is not null or undefined
            assertParamExists('getRoomCandidateKeys', 'roomId', roomId)

            const localVarPath = `/api/2.0/privacyroom/{roomId}/access/candidates`
                .replace(`{${"roomId"}}`, encodeURIComponent(String(roomId)));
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

            if (userIds) {
                localVarQueryParameter['userIds'] = userIds;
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
         * Returns the encrypted files of a private room that each user cannot open yet, in all folders of the room. An app  then writes only the missing keys with `PUT api/2.0/files/{fileId}/access`. With `userIds`, the call checks  these users, members or not, and the links of the room named there. Without `userIds`, it checks the room owner,  the members, and every working external link in the room. A link is checked only for the files it opens, and its  entry has `isLink` true. Before you change the room owner with `POST api/2.0/files/owner`, check the new owner  here. That call refuses a new owner who misses a key. Requires the right to change the access of the room, which  the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member also gets  403. It also returns 403 for an archived room. The call is read-only. The answer has one entry per user who  misses a key. An empty list means that no key is missing. The call skips files stored without encryption and IDs  of unknown users. The call returns 400 if the room is not private or `roomId` is a folder inside a room. A  malformed user ID also returns 400. If the room is unknown, the call returns 404.
         * @summary Get missing file keys of a room
         * @param {number} roomId The private room to check. Take it from the `id` of the room returned by `POST api/2.0/files/rooms` or listed by  `GET api/2.0/files/rooms`.
         * @param {Array<string>} [userIds] The people to check, repeated once per user (`userIds=...&userIds=...`). Take each from the `id` of a user  returned by `GET api/2.0/people`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomMissingFileKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-missing-file-keys/
         */
        getRoomMissingFileKeys: async (roomId: number, userIds?: Array<string>, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'roomId' is not null or undefined
            assertParamExists('getRoomMissingFileKeys', 'roomId', roomId)

            const localVarPath = `/api/2.0/privacyroom/{roomId}/access/missing`
                .replace(`{${"roomId"}}`, encodeURIComponent(String(roomId)));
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

            if (userIds) {
                localVarQueryParameter['userIds'] = userIds;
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
         * Returns every encryption key pair of the calling user, including the encrypted private half. Any signed-in user  can call it. The call is read-only. If the caller has no key yet, the answer is an empty list or has no body. A  guest cannot create keys, so a guest gets this empty answer unless they had keys before. A user without a key  cannot be invited to a private room. To create a key, use `POST api/2.0/privacyroom/keys`. To get the keys of a  private room, use `GET api/2.0/privacyroom/{roomId}/access`. To get the keys of one file, use `GET  api/2.0/files/file/{fileId}/publickeys`.
         * @summary Get own encryption keys
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-keys/
         */
        getUserKeys: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/privacyroom/keys`;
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
         * Returns the encryption keys of all members of a private room, one entry per key. An app uses them to encrypt a  file key for every member. Requires membership in the room, with any access level, and a key of the caller\'s  own. Other callers get 403. A DocSpace admin who is not a member also gets 403. The call is read-only. Only the  caller\'s own entries include `privateKeyEnc`. The call skips entries without a public key. Each working external  link of the room or of an item in it adds one entry with `isLink` true. A link entry carries the link\'s id and  public key, never `privateKeyEnc`. A revoked or expired link is not listed. An archived private room still  returns its keys. To get the keys of one file, use `GET api/2.0/files/file/{fileId}/publickeys`. To get the keys  of users before you invite them, use `GET api/2.0/privacyroom/{roomId}/access/candidates`. If the room is not  private, the call returns 400. If the room is unknown or in Trash, the call returns 404.
         * @summary Get private room access keys
         * @param {number} roomId The private room whose access keys are read. Take it from the `id` of the room returned by  `POST api/2.0/files/rooms` or listed by `GET api/2.0/files/rooms`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserKeysForRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-keys-for-room/
         */
        getUserKeysForRoom: async (roomId: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'roomId' is not null or undefined
            assertParamExists('getUserKeysForRoom', 'roomId', roomId)

            const localVarPath = `/api/2.0/privacyroom/{roomId}/access`
                .replace(`{${"roomId"}}`, encodeURIComponent(String(roomId)));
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
         * Replaces the key material of one encryption key pair of the calling user. The call finds the pair by `id` and  leaves the other pairs unchanged. Without `id`, it replaces the pair with the all-zero `id`. The call replaces  both halves, so send the private half even when it does not change. Any signed-in user can call it, except a  guest. A guest gets 403. The call changes data, and you can repeat it with the same body. It returns every key  the caller holds after the change. After this call, `GET api/2.0/privacyroom/{roomId}/access` returns the new  public half. To create a pair, use `POST api/2.0/privacyroom/keys`. If the caller has no pair with this `id`,  the call returns 404. The call returns 400 if the body is missing, `publicKey` or `privateKeyEnc` is blank, or  a key is too long. A malformed `id` also returns 400. A 400 leaves the stored pair unchanged.
         * @summary Rotate an encryption key
         * @param {EncryptionKeyRequestDto} [encryptionKeyRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for replaceKey operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/replace-key/
         */
        replaceKey: async (encryptionKeyRequestDto?: EncryptionKeyRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/privacyroom/keys`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(encryptionKeyRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates an encryption key pair for the calling user. A user needs at least one key before anyone can invite  them to a private room. Any signed-in user can call it, except a guest. A guest gets 403. The call changes data,  and a repeated call with the same `id` returns 409. A body without `id` uses the all-zero `id`, so its repeat  also returns 409. It returns 201 with every key the caller now holds. Before DocSpace 4.0, it returned 200 with  the same body. To change an existing pair, use `PUT api/2.0/privacyroom/keys`. The call returns 400 if the body  is missing, `publicKey` or `privateKeyEnc` is blank, or a key is too long. A malformed `id` also returns 400.
         * @summary Create an encryption key
         * @param {EncryptionKeyRequestDto} [encryptionKeyRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-keys/
         */
        setKeys: async (encryptionKeyRequestDto?: EncryptionKeyRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/privacyroom/keys`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(encryptionKeyRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * PrivacyRoomApi - functional programming interface
 * @export
 */
export const PrivacyRoomApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PrivacyRoomApiAxiosParamCreator(configuration)
    return {
        /**
         * Deletes one encryption key pair of the calling user. The other pairs stay unchanged. Any signed-in user can call  it, except a guest. A guest gets 403. The deletion cannot be undone, and a repeated call returns 404. The call  returns 204 with no body. Before DocSpace 4.0, it returned 200 with the remaining keys. To read the remaining  keys, use `GET api/2.0/privacyroom/keys`. After the caller deletes the last key,  `GET api/2.0/privacyroom/{roomId}/access` returns 403 for all their private rooms. The rooms and their content  stay unchanged. To restore access, create a key with `POST api/2.0/privacyroom/keys`. If the caller has no  pair with this `id`, the call returns 404. A malformed `id` returns 400.
         * @summary Delete an encryption key
         * @param {string} id The pair to delete, taken from the `id` of an entry of `GET api/2.0/privacyroom/keys`. Only the caller\'s own  pairs can be named here.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-keys/
         */
        async deleteKeys(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteKeys(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.deleteKeys']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the public encryption keys of users that you plan to invite to a private room. Use them to encrypt the  file keys of the room for these users before you invite them. Requires the right to change the access of the  room, which the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member  also gets 403. It also returns 403 for an archived room. The call is read-only and invites nobody. To invite  the users, use `PUT api/2.0/files/rooms/{id}/share`. The answer has one entry per key and never includes  `privateKeyEnc`, even for the caller. It has no entry for a user without a key, a guest, a disabled user, or an  unknown user. A user without a key must first create one with `POST api/2.0/privacyroom/keys`. The call counts  a repeated user ID once. Without `userIds`, it returns an empty list. To get the keys of current members, use  `GET api/2.0/privacyroom/{roomId}/access`. The call returns 400 if the room is not private or `roomId` is a  folder inside a room. A malformed user ID also returns 400. If the room is unknown, the call returns 404.
         * @summary Get public keys of room invitees
         * @param {number} roomId The private room the people are invited to. Take it from the `id` of the room returned by  `POST api/2.0/files/rooms` or listed by `GET api/2.0/files/rooms`.
         * @param {Array<string>} [userIds] The people to read the keys of, repeated once per user (`userIds=...&userIds=...`). Take each from the `id` of  a user returned by `GET api/2.0/people`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomCandidateKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-candidate-keys/
         */
        async getRoomCandidateKeys(roomId: number, userIds?: Array<string>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionKeyArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomCandidateKeys(roomId, userIds, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.getRoomCandidateKeys']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the encrypted files of a private room that each user cannot open yet, in all folders of the room. An app  then writes only the missing keys with `PUT api/2.0/files/{fileId}/access`. With `userIds`, the call checks  these users, members or not, and the links of the room named there. Without `userIds`, it checks the room owner,  the members, and every working external link in the room. A link is checked only for the files it opens, and its  entry has `isLink` true. Before you change the room owner with `POST api/2.0/files/owner`, check the new owner  here. That call refuses a new owner who misses a key. Requires the right to change the access of the room, which  the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member also gets  403. It also returns 403 for an archived room. The call is read-only. The answer has one entry per user who  misses a key. An empty list means that no key is missing. The call skips files stored without encryption and IDs  of unknown users. The call returns 400 if the room is not private or `roomId` is a folder inside a room. A  malformed user ID also returns 400. If the room is unknown, the call returns 404.
         * @summary Get missing file keys of a room
         * @param {number} roomId The private room to check. Take it from the `id` of the room returned by `POST api/2.0/files/rooms` or listed by  `GET api/2.0/files/rooms`.
         * @param {Array<string>} [userIds] The people to check, repeated once per user (`userIds=...&userIds=...`). Take each from the `id` of a user  returned by `GET api/2.0/people`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomMissingFileKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-missing-file-keys/
         */
        async getRoomMissingFileKeys(roomId: number, userIds?: Array<string>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomMissingFileKeysArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomMissingFileKeys(roomId, userIds, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.getRoomMissingFileKeys']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns every encryption key pair of the calling user, including the encrypted private half. Any signed-in user  can call it. The call is read-only. If the caller has no key yet, the answer is an empty list or has no body. A  guest cannot create keys, so a guest gets this empty answer unless they had keys before. A user without a key  cannot be invited to a private room. To create a key, use `POST api/2.0/privacyroom/keys`. To get the keys of a  private room, use `GET api/2.0/privacyroom/{roomId}/access`. To get the keys of one file, use `GET  api/2.0/files/file/{fileId}/publickeys`.
         * @summary Get own encryption keys
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-keys/
         */
        async getUserKeys(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionKeyArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUserKeys(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.getUserKeys']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the encryption keys of all members of a private room, one entry per key. An app uses them to encrypt a  file key for every member. Requires membership in the room, with any access level, and a key of the caller\'s  own. Other callers get 403. A DocSpace admin who is not a member also gets 403. The call is read-only. Only the  caller\'s own entries include `privateKeyEnc`. The call skips entries without a public key. Each working external  link of the room or of an item in it adds one entry with `isLink` true. A link entry carries the link\'s id and  public key, never `privateKeyEnc`. A revoked or expired link is not listed. An archived private room still  returns its keys. To get the keys of one file, use `GET api/2.0/files/file/{fileId}/publickeys`. To get the keys  of users before you invite them, use `GET api/2.0/privacyroom/{roomId}/access/candidates`. If the room is not  private, the call returns 400. If the room is unknown or in Trash, the call returns 404.
         * @summary Get private room access keys
         * @param {number} roomId The private room whose access keys are read. Take it from the `id` of the room returned by  `POST api/2.0/files/rooms` or listed by `GET api/2.0/files/rooms`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUserKeysForRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-keys-for-room/
         */
        async getUserKeysForRoom(roomId: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionKeyArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUserKeysForRoom(roomId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.getUserKeysForRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the key material of one encryption key pair of the calling user. The call finds the pair by `id` and  leaves the other pairs unchanged. Without `id`, it replaces the pair with the all-zero `id`. The call replaces  both halves, so send the private half even when it does not change. Any signed-in user can call it, except a  guest. A guest gets 403. The call changes data, and you can repeat it with the same body. It returns every key  the caller holds after the change. After this call, `GET api/2.0/privacyroom/{roomId}/access` returns the new  public half. To create a pair, use `POST api/2.0/privacyroom/keys`. If the caller has no pair with this `id`,  the call returns 404. The call returns 400 if the body is missing, `publicKey` or `privateKeyEnc` is blank, or  a key is too long. A malformed `id` also returns 400. A 400 leaves the stored pair unchanged.
         * @summary Rotate an encryption key
         * @param {EncryptionKeyRequestDto} [encryptionKeyRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for replaceKey operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/replace-key/
         */
        async replaceKey(encryptionKeyRequestDto?: EncryptionKeyRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionKeyArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.replaceKey(encryptionKeyRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.replaceKey']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates an encryption key pair for the calling user. A user needs at least one key before anyone can invite  them to a private room. Any signed-in user can call it, except a guest. A guest gets 403. The call changes data,  and a repeated call with the same `id` returns 409. A body without `id` uses the all-zero `id`, so its repeat  also returns 409. It returns 201 with every key the caller now holds. Before DocSpace 4.0, it returned 200 with  the same body. To change an existing pair, use `PUT api/2.0/privacyroom/keys`. The call returns 400 if the body  is missing, `publicKey` or `privateKeyEnc` is blank, or a key is too long. A malformed `id` also returns 400.
         * @summary Create an encryption key
         * @param {EncryptionKeyRequestDto} [encryptionKeyRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-keys/
         */
        async setKeys(encryptionKeyRequestDto?: EncryptionKeyRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionKeyArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setKeys(encryptionKeyRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PrivacyRoomApi.setKeys']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PrivacyRoomApi - factory interface
 * @export
 */
export const PrivacyRoomApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PrivacyRoomApiFp(configuration)
    return {
        /**
         * Deletes one encryption key pair of the calling user. The other pairs stay unchanged. Any signed-in user can call  it, except a guest. A guest gets 403. The deletion cannot be undone, and a repeated call returns 404. The call  returns 204 with no body. Before DocSpace 4.0, it returned 200 with the remaining keys. To read the remaining  keys, use `GET api/2.0/privacyroom/keys`. After the caller deletes the last key,  `GET api/2.0/privacyroom/{roomId}/access` returns 403 for all their private rooms. The rooms and their content  stay unchanged. To restore access, create a key with `POST api/2.0/privacyroom/keys`. If the caller has no  pair with this `id`, the call returns 404. A malformed `id` returns 400.
         * @summary Delete an encryption key
         * @param {PrivacyRoomApiDeleteKeysRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-keys/
         * @throws {RequiredError}
         */
        deleteKeys(requestParameters: PrivacyRoomApiDeleteKeysRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteKeys(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the public encryption keys of users that you plan to invite to a private room. Use them to encrypt the  file keys of the room for these users before you invite them. Requires the right to change the access of the  room, which the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member  also gets 403. It also returns 403 for an archived room. The call is read-only and invites nobody. To invite  the users, use `PUT api/2.0/files/rooms/{id}/share`. The answer has one entry per key and never includes  `privateKeyEnc`, even for the caller. It has no entry for a user without a key, a guest, a disabled user, or an  unknown user. A user without a key must first create one with `POST api/2.0/privacyroom/keys`. The call counts  a repeated user ID once. Without `userIds`, it returns an empty list. To get the keys of current members, use  `GET api/2.0/privacyroom/{roomId}/access`. The call returns 400 if the room is not private or `roomId` is a  folder inside a room. A malformed user ID also returns 400. If the room is unknown, the call returns 404.
         * @summary Get public keys of room invitees
         * @param {PrivacyRoomApiGetRoomCandidateKeysRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomCandidateKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-candidate-keys/
         * @throws {RequiredError}
         */
        getRoomCandidateKeys(requestParameters: PrivacyRoomApiGetRoomCandidateKeysRequest, options?: RawAxiosRequestConfig): AxiosPromise<EncryptionKeyArrayWrapper> {
            return localVarFp.getRoomCandidateKeys(requestParameters.roomId, requestParameters.userIds, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the encrypted files of a private room that each user cannot open yet, in all folders of the room. An app  then writes only the missing keys with `PUT api/2.0/files/{fileId}/access`. With `userIds`, the call checks  these users, members or not, and the links of the room named there. Without `userIds`, it checks the room owner,  the members, and every working external link in the room. A link is checked only for the files it opens, and its  entry has `isLink` true. Before you change the room owner with `POST api/2.0/files/owner`, check the new owner  here. That call refuses a new owner who misses a key. Requires the right to change the access of the room, which  the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member also gets  403. It also returns 403 for an archived room. The call is read-only. The answer has one entry per user who  misses a key. An empty list means that no key is missing. The call skips files stored without encryption and IDs  of unknown users. The call returns 400 if the room is not private or `roomId` is a folder inside a room. A  malformed user ID also returns 400. If the room is unknown, the call returns 404.
         * @summary Get missing file keys of a room
         * @param {PrivacyRoomApiGetRoomMissingFileKeysRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomMissingFileKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-missing-file-keys/
         * @throws {RequiredError}
         */
        getRoomMissingFileKeys(requestParameters: PrivacyRoomApiGetRoomMissingFileKeysRequest, options?: RawAxiosRequestConfig): AxiosPromise<RoomMissingFileKeysArrayWrapper> {
            return localVarFp.getRoomMissingFileKeys(requestParameters.roomId, requestParameters.userIds, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns every encryption key pair of the calling user, including the encrypted private half. Any signed-in user  can call it. The call is read-only. If the caller has no key yet, the answer is an empty list or has no body. A  guest cannot create keys, so a guest gets this empty answer unless they had keys before. A user without a key  cannot be invited to a private room. To create a key, use `POST api/2.0/privacyroom/keys`. To get the keys of a  private room, use `GET api/2.0/privacyroom/{roomId}/access`. To get the keys of one file, use `GET  api/2.0/files/file/{fileId}/publickeys`.
         * @summary Get own encryption keys
         * @param {*} [options] Override http request option.
         * REST API Reference for getUserKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-keys/
         * @throws {RequiredError}
         */
        getUserKeys(options?: RawAxiosRequestConfig): AxiosPromise<EncryptionKeyArrayWrapper> {
            return localVarFp.getUserKeys(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the encryption keys of all members of a private room, one entry per key. An app uses them to encrypt a  file key for every member. Requires membership in the room, with any access level, and a key of the caller\'s  own. Other callers get 403. A DocSpace admin who is not a member also gets 403. The call is read-only. Only the  caller\'s own entries include `privateKeyEnc`. The call skips entries without a public key. Each working external  link of the room or of an item in it adds one entry with `isLink` true. A link entry carries the link\'s id and  public key, never `privateKeyEnc`. A revoked or expired link is not listed. An archived private room still  returns its keys. To get the keys of one file, use `GET api/2.0/files/file/{fileId}/publickeys`. To get the keys  of users before you invite them, use `GET api/2.0/privacyroom/{roomId}/access/candidates`. If the room is not  private, the call returns 400. If the room is unknown or in Trash, the call returns 404.
         * @summary Get private room access keys
         * @param {PrivacyRoomApiGetUserKeysForRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getUserKeysForRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-user-keys-for-room/
         * @throws {RequiredError}
         */
        getUserKeysForRoom(requestParameters: PrivacyRoomApiGetUserKeysForRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<EncryptionKeyArrayWrapper> {
            return localVarFp.getUserKeysForRoom(requestParameters.roomId, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the key material of one encryption key pair of the calling user. The call finds the pair by `id` and  leaves the other pairs unchanged. Without `id`, it replaces the pair with the all-zero `id`. The call replaces  both halves, so send the private half even when it does not change. Any signed-in user can call it, except a  guest. A guest gets 403. The call changes data, and you can repeat it with the same body. It returns every key  the caller holds after the change. After this call, `GET api/2.0/privacyroom/{roomId}/access` returns the new  public half. To create a pair, use `POST api/2.0/privacyroom/keys`. If the caller has no pair with this `id`,  the call returns 404. The call returns 400 if the body is missing, `publicKey` or `privateKeyEnc` is blank, or  a key is too long. A malformed `id` also returns 400. A 400 leaves the stored pair unchanged.
         * @summary Rotate an encryption key
         * @param {PrivacyRoomApiReplaceKeyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for replaceKey operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/replace-key/
         * @throws {RequiredError}
         */
        replaceKey(requestParameters: PrivacyRoomApiReplaceKeyRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EncryptionKeyArrayWrapper> {
            return localVarFp.replaceKey(requestParameters.encryptionKeyRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates an encryption key pair for the calling user. A user needs at least one key before anyone can invite  them to a private room. Any signed-in user can call it, except a guest. A guest gets 403. The call changes data,  and a repeated call with the same `id` returns 409. A body without `id` uses the all-zero `id`, so its repeat  also returns 409. It returns 201 with every key the caller now holds. Before DocSpace 4.0, it returned 200 with  the same body. To change an existing pair, use `PUT api/2.0/privacyroom/keys`. The call returns 400 if the body  is missing, `publicKey` or `privateKeyEnc` is blank, or a key is too long. A malformed `id` also returns 400.
         * @summary Create an encryption key
         * @param {PrivacyRoomApiSetKeysRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setKeys operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-keys/
         * @throws {RequiredError}
         */
        setKeys(requestParameters: PrivacyRoomApiSetKeysRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EncryptionKeyArrayWrapper> {
            return localVarFp.setKeys(requestParameters.encryptionKeyRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for deleteKeys operation in PrivacyRoomApi.
 * @export
 * @interface PrivacyRoomApiDeleteKeysRequest
 */
export interface PrivacyRoomApiDeleteKeysRequest {
    /**
     * The pair to delete, taken from the `id` of an entry of `GET api/2.0/privacyroom/keys`. Only the caller\'s own  pairs can be named here.
     * @type {string}
     * @memberof PrivacyRoomApiDeleteKeys
     */
    readonly id: string
}

/**
 * Request parameters for getRoomCandidateKeys operation in PrivacyRoomApi.
 * @export
 * @interface PrivacyRoomApiGetRoomCandidateKeysRequest
 */
export interface PrivacyRoomApiGetRoomCandidateKeysRequest {
    /**
     * The private room the people are invited to. Take it from the `id` of the room returned by  `POST api/2.0/files/rooms` or listed by `GET api/2.0/files/rooms`.
     * @type {number}
     * @memberof PrivacyRoomApiGetRoomCandidateKeys
     */
    readonly roomId: number

    /**
     * The people to read the keys of, repeated once per user (`userIds=...&userIds=...`). Take each from the `id` of  a user returned by `GET api/2.0/people`.
     * @type {Array<string>}
     * @memberof PrivacyRoomApiGetRoomCandidateKeys
     */
    readonly userIds?: Array<string>
}

/**
 * Request parameters for getRoomMissingFileKeys operation in PrivacyRoomApi.
 * @export
 * @interface PrivacyRoomApiGetRoomMissingFileKeysRequest
 */
export interface PrivacyRoomApiGetRoomMissingFileKeysRequest {
    /**
     * The private room to check. Take it from the `id` of the room returned by `POST api/2.0/files/rooms` or listed by  `GET api/2.0/files/rooms`.
     * @type {number}
     * @memberof PrivacyRoomApiGetRoomMissingFileKeys
     */
    readonly roomId: number

    /**
     * The people to check, repeated once per user (`userIds=...&userIds=...`). Take each from the `id` of a user  returned by `GET api/2.0/people`.
     * @type {Array<string>}
     * @memberof PrivacyRoomApiGetRoomMissingFileKeys
     */
    readonly userIds?: Array<string>
}

/**
 * Request parameters for getUserKeysForRoom operation in PrivacyRoomApi.
 * @export
 * @interface PrivacyRoomApiGetUserKeysForRoomRequest
 */
export interface PrivacyRoomApiGetUserKeysForRoomRequest {
    /**
     * The private room whose access keys are read. Take it from the `id` of the room returned by  `POST api/2.0/files/rooms` or listed by `GET api/2.0/files/rooms`.
     * @type {number}
     * @memberof PrivacyRoomApiGetUserKeysForRoom
     */
    readonly roomId: number
}

/**
 * Request parameters for replaceKey operation in PrivacyRoomApi.
 * @export
 * @interface PrivacyRoomApiReplaceKeyRequest
 */
export interface PrivacyRoomApiReplaceKeyRequest {
    /**
     * 
     * @type {EncryptionKeyRequestDto}
     * @memberof PrivacyRoomApiReplaceKey
     */
    readonly encryptionKeyRequestDto?: EncryptionKeyRequestDto
}

/**
 * Request parameters for setKeys operation in PrivacyRoomApi.
 * @export
 * @interface PrivacyRoomApiSetKeysRequest
 */
export interface PrivacyRoomApiSetKeysRequest {
    /**
     * 
     * @type {EncryptionKeyRequestDto}
     * @memberof PrivacyRoomApiSetKeys
     */
    readonly encryptionKeyRequestDto?: EncryptionKeyRequestDto
}

/**
 * PrivacyRoomApi - object-oriented interface
 * @export
 * @class PrivacyRoomApi
 * @extends {BaseAPI}
 */
export class PrivacyRoomApi extends BaseAPI {
    /**
     * Deletes one encryption key pair of the calling user. The other pairs stay unchanged. Any signed-in user can call  it, except a guest. A guest gets 403. The deletion cannot be undone, and a repeated call returns 404. The call  returns 204 with no body. Before DocSpace 4.0, it returned 200 with the remaining keys. To read the remaining  keys, use `GET api/2.0/privacyroom/keys`. After the caller deletes the last key,  `GET api/2.0/privacyroom/{roomId}/access` returns 403 for all their private rooms. The rooms and their content  stay unchanged. To restore access, create a key with `POST api/2.0/privacyroom/keys`. If the caller has no  pair with this `id`, the call returns 404. A malformed `id` returns 400.
     * @summary Delete an encryption key
     * @param {RoomsPrivacyRoomApiDeleteKeysRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public deleteKeys(requestParameters: PrivacyRoomApiDeleteKeysRequest, options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).deleteKeys(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the public encryption keys of users that you plan to invite to a private room. Use them to encrypt the  file keys of the room for these users before you invite them. Requires the right to change the access of the  room, which the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member  also gets 403. It also returns 403 for an archived room. The call is read-only and invites nobody. To invite  the users, use `PUT api/2.0/files/rooms/{id}/share`. The answer has one entry per key and never includes  `privateKeyEnc`, even for the caller. It has no entry for a user without a key, a guest, a disabled user, or an  unknown user. A user without a key must first create one with `POST api/2.0/privacyroom/keys`. The call counts  a repeated user ID once. Without `userIds`, it returns an empty list. To get the keys of current members, use  `GET api/2.0/privacyroom/{roomId}/access`. The call returns 400 if the room is not private or `roomId` is a  folder inside a room. A malformed user ID also returns 400. If the room is unknown, the call returns 404.
     * @summary Get public keys of room invitees
     * @param {RoomsPrivacyRoomApiGetRoomCandidateKeysRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public getRoomCandidateKeys(requestParameters: PrivacyRoomApiGetRoomCandidateKeysRequest, options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).getRoomCandidateKeys(requestParameters.roomId, requestParameters.userIds, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the encrypted files of a private room that each user cannot open yet, in all folders of the room. An app  then writes only the missing keys with `PUT api/2.0/files/{fileId}/access`. With `userIds`, the call checks  these users, members or not, and the links of the room named there. Without `userIds`, it checks the room owner,  the members, and every working external link in the room. A link is checked only for the files it opens, and its  entry has `isLink` true. Before you change the room owner with `POST api/2.0/files/owner`, check the new owner  here. That call refuses a new owner who misses a key. Requires the right to change the access of the room, which  the room owner and room managers have. Other callers get 403. A DocSpace admin who is not a member also gets  403. It also returns 403 for an archived room. The call is read-only. The answer has one entry per user who  misses a key. An empty list means that no key is missing. The call skips files stored without encryption and IDs  of unknown users. The call returns 400 if the room is not private or `roomId` is a folder inside a room. A  malformed user ID also returns 400. If the room is unknown, the call returns 404.
     * @summary Get missing file keys of a room
     * @param {RoomsPrivacyRoomApiGetRoomMissingFileKeysRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public getRoomMissingFileKeys(requestParameters: PrivacyRoomApiGetRoomMissingFileKeysRequest, options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).getRoomMissingFileKeys(requestParameters.roomId, requestParameters.userIds, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns every encryption key pair of the calling user, including the encrypted private half. Any signed-in user  can call it. The call is read-only. If the caller has no key yet, the answer is an empty list or has no body. A  guest cannot create keys, so a guest gets this empty answer unless they had keys before. A user without a key  cannot be invited to a private room. To create a key, use `POST api/2.0/privacyroom/keys`. To get the keys of a  private room, use `GET api/2.0/privacyroom/{roomId}/access`. To get the keys of one file, use `GET  api/2.0/files/file/{fileId}/publickeys`.
     * @summary Get own encryption keys
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public getUserKeys(options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).getUserKeys(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the encryption keys of all members of a private room, one entry per key. An app uses them to encrypt a  file key for every member. Requires membership in the room, with any access level, and a key of the caller\'s  own. Other callers get 403. A DocSpace admin who is not a member also gets 403. The call is read-only. Only the  caller\'s own entries include `privateKeyEnc`. The call skips entries without a public key. Each working external  link of the room or of an item in it adds one entry with `isLink` true. A link entry carries the link\'s id and  public key, never `privateKeyEnc`. A revoked or expired link is not listed. An archived private room still  returns its keys. To get the keys of one file, use `GET api/2.0/files/file/{fileId}/publickeys`. To get the keys  of users before you invite them, use `GET api/2.0/privacyroom/{roomId}/access/candidates`. If the room is not  private, the call returns 400. If the room is unknown or in Trash, the call returns 404.
     * @summary Get private room access keys
     * @param {RoomsPrivacyRoomApiGetUserKeysForRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public getUserKeysForRoom(requestParameters: PrivacyRoomApiGetUserKeysForRoomRequest, options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).getUserKeysForRoom(requestParameters.roomId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the key material of one encryption key pair of the calling user. The call finds the pair by `id` and  leaves the other pairs unchanged. Without `id`, it replaces the pair with the all-zero `id`. The call replaces  both halves, so send the private half even when it does not change. Any signed-in user can call it, except a  guest. A guest gets 403. The call changes data, and you can repeat it with the same body. It returns every key  the caller holds after the change. After this call, `GET api/2.0/privacyroom/{roomId}/access` returns the new  public half. To create a pair, use `POST api/2.0/privacyroom/keys`. If the caller has no pair with this `id`,  the call returns 404. The call returns 400 if the body is missing, `publicKey` or `privateKeyEnc` is blank, or  a key is too long. A malformed `id` also returns 400. A 400 leaves the stored pair unchanged.
     * @summary Rotate an encryption key
     * @param {RoomsPrivacyRoomApiReplaceKeyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public replaceKey(requestParameters: PrivacyRoomApiReplaceKeyRequest = {}, options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).replaceKey(requestParameters.encryptionKeyRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates an encryption key pair for the calling user. A user needs at least one key before anyone can invite  them to a private room. Any signed-in user can call it, except a guest. A guest gets 403. The call changes data,  and a repeated call with the same `id` returns 409. A body without `id` uses the all-zero `id`, so its repeat  also returns 409. It returns 201 with every key the caller now holds. Before DocSpace 4.0, it returned 200 with  the same body. To change an existing pair, use `PUT api/2.0/privacyroom/keys`. The call returns 400 if the body  is missing, `publicKey` or `privateKeyEnc` is blank, or a key is too long. A malformed `id` also returns 400.
     * @summary Create an encryption key
     * @param {RoomsPrivacyRoomApiSetKeysRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PrivacyRoomApi
     */
    public setKeys(requestParameters: PrivacyRoomApiSetKeysRequest = {}, options?: RawAxiosRequestConfig) {
        return PrivacyRoomApiFp(this.configuration).setKeys(requestParameters.encryptionKeyRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

