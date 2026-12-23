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
import type { AceShortArrayWrapper } from '../../models';
// @ts-ignore
import type { BaseBatchRequestDto } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { ChangeOwnerRequestDto } from '../../models';
// @ts-ignore
import type { EncryptionKeyArrayWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { ExternalShareRequestParam } from '../../models';
// @ts-ignore
import type { ExternalShareWrapper } from '../../models';
// @ts-ignore
import type { FileEntryBaseArrayWrapper } from '../../models';
// @ts-ignore
import type { FileShareArrayWrapper } from '../../models';
// @ts-ignore
import type { GroupMemberSecurityArrayWrapper } from '../../models';
// @ts-ignore
import type { MentionArrayWrapper } from '../../models';
// @ts-ignore
import type { MentionMessageRequest } from '../../models';
// @ts-ignore
import type { SecurityInfoRequestDto } from '../../models';
// @ts-ignore
import type { SecurityInfoSimpleRequestDto } from '../../models';
/**
 * SharingApi - axios parameter creator
 * @export
 */
export const SharingApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Checks the password of a protected external share link, and returns the same data as `GET  api/2.0/files/share/{key}`. Call it after that operation reports that the link requires a password. Anyone can  call it without signing in. A signed-in caller who can read the room does not need the password. The call  changes data but not the entry. The portal remembers a correct password for the caller, so later requests with  the token skip it. The portal counts only wrong passwords for each link and calling address. So you can repeat  the call with the correct password. A wrong password gives an invalid-password `status`, not an HTTP error. The  portal then forgets the remembered password. After too many attempts, the call returns 403 until the block  expires, even with the correct password. A link of an item in a private room takes `proof` instead of `password`  and ignores a password. The call compares SHA-256 of the 32 decoded bytes of `proof` with the link\'s stored  hash. A proof that does not decode to 32 bytes is wrong. Other links ignore `proof`. A correct proof also  returns the sealed key of the link in `linkPrivateKeyEnc`. Wrong proofs count as wrong passwords. A new password  or a revoked link ends the remembered proof.
         * @summary Unlock a password-protected link
         * @param {string} key The token of the external share link, taken verbatim from the `requestToken` of a link returned by the link  operations of an entry, such as `GET api/2.0/files/rooms/{id}/link`. It is an opaque URL-safe string that  carries the link\'s own identifier, so it cannot be assembled by hand.
         * @param {ExternalShareRequestParam} externalShareRequestParam The body of the request, holding the password to check.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for applyExternalSharePassword operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/apply-external-share-password/
         */
        applyExternalSharePassword: async (key: string, externalShareRequestParam: ExternalShareRequestParam, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'key' is not null or undefined
            assertParamExists('applyExternalSharePassword', 'key', key)
            // verify required parameter 'externalShareRequestParam' is not null or undefined
            assertParamExists('applyExternalSharePassword', 'externalShareRequestParam', externalShareRequestParam)

            const localVarPath = `/api/2.0/files/share/{key}/password`
                .replace(`{${"key"}}`, encodeURIComponent(String(key)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(externalShareRequestParam, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the owner of the listed rooms and files to one account. Requires the owner of each listed entry, or a  DocSpace admin. Other callers get 403. In a private room, a DocSpace admin must also be a member. Any role  works. The call changes data, one entry at a time. It stops at the first entry it may not change, and earlier  entries stay changed. An entry that the account already owns stays unchanged, so you can repeat the call. The  previous owner stays in a transferred room as its room manager. A transferred file gets a new version by the new  owner. The call skips third-party files. The call returns 403 if the new owner is not an active DocSpace admin  or room admin. It also returns 403 for a private room if the new owner has no encryption keys. It also returns  403 for a folder that is not a room, or a file outside the common section. A file that is locked or being edited  also returns 403. If the new owner lacks keys to some encrypted files of a private room, the call returns 409.  To find these files, use `GET api/2.0/privacyroom/{roomId}/access/missing`. After their keys are added, repeat  the call. Without `userId`, the call returns 400. It also returns 400 for a numeric id that is not a 32-bit  integer. A string file id that points to a storage account that is not connected also returns 400.  Raises the `room.updated` webhook for every listed room whose owner changes. Raises the `agent.updated` webhook instead for a listed AI agent whose owner changes. Raises the `skillSet.updated` webhook instead for a listed skill set whose owner changes. Raises the `knowledgeBase.updated` webhook instead for a listed knowledge base whose owner changes. Raises the `file.updated` webhook for every file whose owner changes.
         * @summary Change the room or file owner
         * @param {ChangeOwnerRequestDto} [changeOwnerRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeFileOwner operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-file-owner/
         */
        changeFileOwner: async (changeOwnerRequestDto?: ChangeOwnerRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/owner`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(changeOwnerRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the encryption keys that open a file in a private room. The list has the public keys of each member who  has access to the file and has keys. The caller\'s own entries also have the encrypted private key. The entries  of other members have no private key. The call skips members without keys and members who have access only  through a group. A member without keys cannot open the file. They add keys with `POST api/2.0/privacyroom/keys`,  then someone issues their file key. Requires read access to the file. Other callers get 403. The call is  read-only. Members can add or change keys at any time. So request the keys again before each use. If the file  does not exist, the call returns 404. If the file is outside a private room and the encrypted section, the call  returns 415. A visitor of an external link who is not a room member first opens the link with `POST  api/2.0/files/share/{key}/password`. The visitor may be signed in or not. Send the link token in the  `Request-Token` header. The visitor gets one entry with `isLink` true. It holds the public key of the link and,  in `fileKeyEnc`, the file key wrapped for it. The visitor also gets the public keys of the room members, to find  the member who made the wrap. A null `fileKeyEnc` means that no member has wrapped the key for the link yet. For  a file the link does not open, the call returns 403.
         * @summary Get file encryption keys
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEncryptionAccess operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-encryption-access/
         */
        getEncryptionAccess: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getEncryptionAccess', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/publickeys`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
         * Returns the room or file that an external share link points at, and the link status. Anyone can call it  without signing in. The call changes data, and you can repeat it. For a signed-in caller, the first valid call  adds the entry to their lists. For a visitor, it opens an anonymous session that later requests with  the same token reuse. The call reports a refused link in `status`, not with an HTTP error code. So read  `status` first. The status is invalid for an unknown token, and for a link to an archived or trashed entry. It  is expired for a link past its expiration date. For a protected link, the status asks for a password. To send  it, use `POST api/2.0/files/share/{key}/password`. A signed-in caller who can read the room gets no password  request. If the portal forbids sharing outside it, a public link is denied to an anonymous visitor. A link of an  item in a private room has `isPrivate` true. It asks for a proof until the visitor sends one, with or without a  password. Until then, only room members get its ids and titles.
         * @summary Resolve an external share link
         * @param {string} key The token of the external share link, taken verbatim from the `requestToken` of a link returned by the link  operations of an entry, such as `GET api/2.0/files/rooms/{id}/link`. It is an opaque URL-safe string that  carries the link\'s own identifier, so it cannot be assembled by hand.
         * @param {string} [fileId] A file inside the room the link points at, echoed back in the answer\'s entity fields so a client can show what  was opened. The value is ignored when the file does not sit under the link\'s target, and passing it together  with a folder has no effect - the file wins.
         * @param {string} [folderId] A folder inside the room the link points at, echoed back in the answer\'s entity fields. It is ignored when the  folder does not sit under the link\'s target, and when a file is passed as well.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getExternalShareData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-external-share-data/
         */
        getExternalShareData: async (key: string, fileId?: string, folderId?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'key' is not null or undefined
            assertParamExists('getExternalShareData', 'key', key)

            const localVarPath = `/api/2.0/files/share/{key}`
                .replace(`{${"key"}}`, encodeURIComponent(String(key)));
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

            if (fileId !== undefined) {
                localVarQueryParameter['fileId'] = fileId;
            }

            if (folderId !== undefined) {
                localVarQueryParameter['folderId'] = folderId;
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
         * Returns the accounts and groups that have access to a file, with the access level of each. The owner comes  first, and accounts that have not accepted their invitation come last. The list has no external links of the  file. To read them, use `GET api/2.0/files/file/{id}/links`. The list of a PDF form in a form-filling room  ends with the room\'s external link, if any. Any signed-in user can call it, except a guest. A guest gets 403.  A caller who cannot read the file also gets 403. A caller who can read the file but not change its access  gets an empty list. The total in the response headers still counts the hidden entries. Inside a public room,  read access is enough. The call is read-only. Use `startIndex` and `count` to page through the list. The  response headers carry the total. A `count` out of range returns 400. If the file does not exist, the call  returns 404. To read several entries in one call, use `POST api/2.0/files/share`.
         * @summary Get file sharing rights
         * @param {number | string} id The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-security-info/
         */
        getFileSecurityInfo: async (id: number | string, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getFileSecurityInfo', 'id', id)

            const localVarPath = `/api/2.0/files/file/{id}/share`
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
         * Returns the accounts and groups that have access to a folder or room, with the access level of each. The  owner comes first, and accounts that have not accepted their invitation come last. The list has no external  links. To read them, use `GET api/2.0/files/folder/{id}/links`. Any signed-in user can call it, except a  guest. A guest gets 403. A caller who cannot read the folder also gets 403. For a room or a folder in a public  room, read access is enough. Any other folder requires the right to change its access. A caller who can only  read such a folder gets an empty list. The total in the response headers still counts the hidden entries.  The call is read-only. Use `startIndex` and `count` to page through the list. The response headers carry the  total. A `count` out of range returns 400. If the folder does not exist, the call returns 404. For a room, use  `GET api/2.0/files/rooms/{id}/share`, which also filters by kind and name.
         * @summary Get folder sharing rights
         * @param {number | string} id The folder or room the operation addresses. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this folder that return a list; an operation  that answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFolderSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-folder-security-info/
         */
        getFolderSecurityInfo: async (id: number | string, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getFolderSecurityInfo', 'id', id)

            const localVarPath = `/api/2.0/files/folder/{id}/share`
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
         * Returns the members of a group with their access to a file that the group has access to. Any signed-in user can  call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the file, or an unknown file. It also  returns an empty list if the caller cannot read the file. It also returns an empty list to a caller who cannot  change the access of the file. In these cases the total is 0. So an empty list does not mean that the group has no  members. A user gets no contacts, phone, location, or notes of the other members.
         * @summary Get file access of group members
         * @param {number | string} fileId The file whose access is being read. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
         * @param {string} groupId The group whose members are listed. Take it from the entries of `GET api/2.0/files/file/{id}/share` that stand  for a group; a group that holds no rights on this file is answered with an empty list.
         * @param {number} [count] How many members at most to answer with.
         * @param {number} [startIndex] How many members to skip before answering, used together with `count` to page through a large group.
         * @param {string} [filterValue] Keeps only the members whose first name, last name or email contains this value. The value is matched in lower  case, so an uppercase one finds nothing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGroupsMembersWithFileSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups-members-with-file-security/
         */
        getGroupsMembersWithFileSecurity: async (fileId: number | string, groupId: string, count?: number, startIndex?: number, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getGroupsMembersWithFileSecurity', 'fileId', fileId)
            // verify required parameter 'groupId' is not null or undefined
            assertParamExists('getGroupsMembersWithFileSecurity', 'groupId', groupId)

            const localVarPath = `/api/2.0/files/file/{fileId}/group/{groupId}/share`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)))
                .replace(`{${"groupId"}}`, encodeURIComponent(String(groupId)));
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
         * Returns the members of a group with their access to a folder or room that the group has access to. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the folder, or an unknown folder. It  also returns an empty list if the caller cannot read the folder. If the folder is not a room, a caller who cannot  change its access also gets an empty list. In these cases the total is 0. So an empty list does not mean that the  group has no members. A user gets no contacts, phone, location, or notes of the other members.
         * @summary Get folder access of group members
         * @param {number | string} folderId The folder or room whose access is being read. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
         * @param {string} groupId The group whose members are listed. Take it from the entries of `GET api/2.0/files/folder/{id}/share` that  stand for a group; a group that holds no rights on this folder is answered with an empty list.
         * @param {number} [count] How many members at most to answer with.
         * @param {number} [startIndex] How many members to skip before answering, used together with `count` to page through a large group.
         * @param {string} [filterValue] Keeps only the members whose first name, last name or email contains this value. The value is matched in lower  case, so an uppercase one finds nothing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGroupsMembersWithFolderSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups-members-with-folder-security/
         */
        getGroupsMembersWithFolderSecurity: async (folderId: number | string, groupId: string, count?: number, startIndex?: number, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'folderId' is not null or undefined
            assertParamExists('getGroupsMembersWithFolderSecurity', 'folderId', folderId)
            // verify required parameter 'groupId' is not null or undefined
            assertParamExists('getGroupsMembersWithFolderSecurity', 'groupId', groupId)

            const localVarPath = `/api/2.0/files/folder/{folderId}/group/{groupId}/share`
                .replace(`{${"folderId"}}`, encodeURIComponent(String(folderId)))
                .replace(`{${"groupId"}}`, encodeURIComponent(String(groupId)));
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
         * Returns who has access to the listed files and folders, merged into one list. Each account or group appears  once. To read the rights of one entry, use `GET api/2.0/files/file/{id}/share` or  `GET api/2.0/files/rooms/{id}/share`. Requires read access to every listed entry. If the caller cannot read  one entry, the whole call returns 403. So filter the list first. The call is read-only. It skips IDs that  match nothing. An empty list gives an empty answer. The caller\'s own record comes first, then the owner\'s  record, then the rest by display name. If a subject has different rights on the entries, or none on some, its  access is `Varies`. To see the difference, read the entries one by one. It shows external links only to a  caller who may read them. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.
         * @summary Get sharing rights in batch
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-security-info/
         */
        getSecurityInfo: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/share`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(baseBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the portal members who can read the file, for mentions in the editor. The list has the readers of the  file, the portal owner, the DocSpace admins, and the file author. It excludes the caller, external links, and  deactivated accounts. The list is sorted by display name. A guest gets only the file owner. Requires read  access to the file. Other callers get 403. The call is read-only. A caller who opened the file through an  external link without an account gets an empty response. If the file does not exist, the call returns 404. To  get the users for document protection, use `GET api/2.0/files/file/{fileId}/protectusers`.
         * @summary Get users to mention in a file
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSharedUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-shared-users/
         */
        getSharedUsers: async (fileId: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('getSharedUsers', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/sharedusers`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
         * Deletes all sharing rights on the listed files and folders, or removes them from the caller\'s own list. The  owner\'s record and external links stay. To delete external links, use the link operations of the entry.  Requires read access to each entry. Other callers get 403. Only a caller who may manage access, or a DocSpace  admin outside a private room, deletes the rights. Any other caller only removes the entry from their own list.  For a room member, this means leaving the room. On an AI project, every member the call removes also loses the  chat threads they created there. The call changes data, and you can repeat it. It stops at the  first entry it may not change, and earlier entries stay changed. In both modes, it clears the caller\'s  favorite, recent, and new marks on the entry. In a private room, every account  that loses access also loses its file keys. The call always returns `true` and skips IDs that match nothing.  To check the result, use `POST api/2.0/files/share`. To delete the rights of one account, use  `PUT api/2.0/files/share` with the access `None`. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
         * @summary Remove sharing rights in batch
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for removeSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-security-info/
         */
        removeSecurityInfo: async (baseBatchRequestDto?: BaseBatchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/share`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(baseBatchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sends an email to the accounts mentioned in a file, with a link to the file. The call skips addresses that  belong to no account. Requires the right to comment on the file. Other callers get 403. The call queues emails.  Do not repeat it. Each call sends the emails again. It returns one entry per mentioned account, with the  access of that account to the file. An account without access is in the list too. To give access, use  `PUT api/2.0/files/file/{id}/share`. If sending fails, the call still returns 200. The call is rate-limited.  The call returns 400 if `emails` is missing or `message` is too long. If the file does not exist, the call  returns 404.
         * @summary Notify mentioned users
         * @param {number | string} fileId The file the mention was made in. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
         * @param {MentionMessageRequest} [mentionMessageRequest] The notification to send.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendEditorNotify operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-editor-notify/
         */
        sendEditorNotify: async (fileId: number | string, mentionMessageRequest?: MentionMessageRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'fileId' is not null or undefined
            assertParamExists('sendEditorNotify', 'fileId', fileId)

            const localVarPath = `/api/2.0/files/file/{fileId}/sendeditornotify`
                .replace(`{${"fileId"}}`, encodeURIComponent(String(fileId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(mentionMessageRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the access of accounts and groups to a file. The access `None` deletes the rights. Requires the right to  manage access to the file. Other callers get 403. The call changes data, and you can repeat it with the same  body. It skips subjects the caller may not share with. It also skips deactivated accounts, deleted groups, and  files outside My documents and rooms. If `notify` is true, the portal emails the accounts about the change. An  account that got an email about the same access to this file recently gets no new one. A new `sharingMessage`  does not change this. The call returns the new rights of the listed subjects. A repeat skips subjects that  already have the listed access, so it sends no email. A repeated `None` changes nothing but returns the rights  of the other listed subjects. An empty `share` or an unknown file changes nothing and returns an empty list. To  change several entries in one call, use `PUT api/2.0/files/share`. The call returns 400 for an invalid or too  long `email`, too many email invitations, or a too long `sharingMessage`. It also returns 403 if a subject  cannot get the access.
         * @summary Share a file
         * @param {number | string} id The file whose sharing is being changed. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
         * @param {SecurityInfoSimpleRequestDto} securityInfoSimpleRequestDto The rights to apply to the file, and whether to announce them by mail.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-security-info/
         */
        setFileSecurityInfo: async (id: number | string, securityInfoSimpleRequestDto: SecurityInfoSimpleRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setFileSecurityInfo', 'id', id)
            // verify required parameter 'securityInfoSimpleRequestDto' is not null or undefined
            assertParamExists('setFileSecurityInfo', 'securityInfoSimpleRequestDto', securityInfoSimpleRequestDto)

            const localVarPath = `/api/2.0/files/file/{id}/share`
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
            localVarRequestOptions.data = serializeDataIfNeeded(securityInfoSimpleRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the access of accounts and groups to a folder. The access `None` deletes the rights. Requires the right  to manage access to the folder. Other callers get 403. The call changes data, and you can repeat it with the  same body. It skips subjects the caller may not share with. It also skips deactivated accounts and deleted  groups. If `notify` is true, the portal emails the accounts about the change. An account that got an email about  the same access to this folder recently gets no new one. A new `sharingMessage` does not change this. The call  returns the new rights of the listed subjects. A repeat skips subjects that already have the listed access, so  it sends no email. A repeated `None` changes nothing but returns the rights of the other listed subjects. In a  room, a repeated `None` for an account emails a room invitation if `notify` is true. An empty `share` or an  unknown folder changes nothing and returns an empty list. For a room, use `PUT api/2.0/files/rooms/{id}/share`,  which also invites people by email. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 403 if a subject cannot get the access. In a  private room, a new member without encryption keys or a group also returns 403. Removing a group works.
         * @summary Share a folder
         * @param {number | string} id The folder whose sharing is being changed. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
         * @param {SecurityInfoSimpleRequestDto} securityInfoSimpleRequestDto The rights to apply to the folder, and whether to announce them by mail.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFolderSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-security-info/
         */
        setFolderSecurityInfo: async (id: number | string, securityInfoSimpleRequestDto: SecurityInfoSimpleRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setFolderSecurityInfo', 'id', id)
            // verify required parameter 'securityInfoSimpleRequestDto' is not null or undefined
            assertParamExists('setFolderSecurityInfo', 'securityInfoSimpleRequestDto', securityInfoSimpleRequestDto)

            const localVarPath = `/api/2.0/files/folder/{id}/share`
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
            localVarRequestOptions.data = serializeDataIfNeeded(securityInfoSimpleRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the access of accounts and groups to the listed files and folders. The access `None` deletes the rights.  Requires the right to manage access to each entry. Other callers get 403. The call changes data, one entry at a  time. You can repeat it with the same body. It stops at the first entry it may not change. Earlier entries stay  changed. It skips subjects the caller may not share with, such as another user\'s guest. It also skips  deactivated accounts, deleted groups, and files outside My documents and rooms. If `notify` is true, the portal  emails the accounts about the change. It returns the new rights of these subjects on each changed entry. A  skipped subject or entry is not in the answer. An empty `share` changes nothing and returns an empty list. A  repeat skips subjects that already have the listed access, so it sends no email. A repeated `None` changes  nothing but returns the rights of the other listed subjects on that entry. In a listed room, a repeated `None`  for an account emails a room invitation if `notify` is true. For one room, use  `PUT api/2.0/files/rooms/{id}/share`. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 400 for a numeric id that is not a 32-bit integer.  It returns 403 if a subject cannot get the access. In a private room, a new member without encryption keys or a  group also returns 403. Removing a group works.
         * @summary Set sharing rights in batch
         * @param {SecurityInfoRequestDto} [securityInfoRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-security-info/
         */
        setSecurityInfo: async (securityInfoRequestDto?: SecurityInfoRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/share`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(securityInfoRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * SharingApi - functional programming interface
 * @export
 */
export const SharingApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = SharingApiAxiosParamCreator(configuration)
    return {
        /**
         * Checks the password of a protected external share link, and returns the same data as `GET  api/2.0/files/share/{key}`. Call it after that operation reports that the link requires a password. Anyone can  call it without signing in. A signed-in caller who can read the room does not need the password. The call  changes data but not the entry. The portal remembers a correct password for the caller, so later requests with  the token skip it. The portal counts only wrong passwords for each link and calling address. So you can repeat  the call with the correct password. A wrong password gives an invalid-password `status`, not an HTTP error. The  portal then forgets the remembered password. After too many attempts, the call returns 403 until the block  expires, even with the correct password. A link of an item in a private room takes `proof` instead of `password`  and ignores a password. The call compares SHA-256 of the 32 decoded bytes of `proof` with the link\'s stored  hash. A proof that does not decode to 32 bytes is wrong. Other links ignore `proof`. A correct proof also  returns the sealed key of the link in `linkPrivateKeyEnc`. Wrong proofs count as wrong passwords. A new password  or a revoked link ends the remembered proof.
         * @summary Unlock a password-protected link
         * @param {string} key The token of the external share link, taken verbatim from the `requestToken` of a link returned by the link  operations of an entry, such as `GET api/2.0/files/rooms/{id}/link`. It is an opaque URL-safe string that  carries the link\'s own identifier, so it cannot be assembled by hand.
         * @param {ExternalShareRequestParam} externalShareRequestParam The body of the request, holding the password to check.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for applyExternalSharePassword operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/apply-external-share-password/
         */
        async applyExternalSharePassword(key: string, externalShareRequestParam: ExternalShareRequestParam, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ExternalShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.applyExternalSharePassword(key, externalShareRequestParam, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.applyExternalSharePassword']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the owner of the listed rooms and files to one account. Requires the owner of each listed entry, or a  DocSpace admin. Other callers get 403. In a private room, a DocSpace admin must also be a member. Any role  works. The call changes data, one entry at a time. It stops at the first entry it may not change, and earlier  entries stay changed. An entry that the account already owns stays unchanged, so you can repeat the call. The  previous owner stays in a transferred room as its room manager. A transferred file gets a new version by the new  owner. The call skips third-party files. The call returns 403 if the new owner is not an active DocSpace admin  or room admin. It also returns 403 for a private room if the new owner has no encryption keys. It also returns  403 for a folder that is not a room, or a file outside the common section. A file that is locked or being edited  also returns 403. If the new owner lacks keys to some encrypted files of a private room, the call returns 409.  To find these files, use `GET api/2.0/privacyroom/{roomId}/access/missing`. After their keys are added, repeat  the call. Without `userId`, the call returns 400. It also returns 400 for a numeric id that is not a 32-bit  integer. A string file id that points to a storage account that is not connected also returns 400.  Raises the `room.updated` webhook for every listed room whose owner changes. Raises the `agent.updated` webhook instead for a listed AI agent whose owner changes. Raises the `skillSet.updated` webhook instead for a listed skill set whose owner changes. Raises the `knowledgeBase.updated` webhook instead for a listed knowledge base whose owner changes. Raises the `file.updated` webhook for every file whose owner changes.
         * @summary Change the room or file owner
         * @param {ChangeOwnerRequestDto} [changeOwnerRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeFileOwner operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-file-owner/
         */
        async changeFileOwner(changeOwnerRequestDto?: ChangeOwnerRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileEntryBaseArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeFileOwner(changeOwnerRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.changeFileOwner']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the encryption keys that open a file in a private room. The list has the public keys of each member who  has access to the file and has keys. The caller\'s own entries also have the encrypted private key. The entries  of other members have no private key. The call skips members without keys and members who have access only  through a group. A member without keys cannot open the file. They add keys with `POST api/2.0/privacyroom/keys`,  then someone issues their file key. Requires read access to the file. Other callers get 403. The call is  read-only. Members can add or change keys at any time. So request the keys again before each use. If the file  does not exist, the call returns 404. If the file is outside a private room and the encrypted section, the call  returns 415. A visitor of an external link who is not a room member first opens the link with `POST  api/2.0/files/share/{key}/password`. The visitor may be signed in or not. Send the link token in the  `Request-Token` header. The visitor gets one entry with `isLink` true. It holds the public key of the link and,  in `fileKeyEnc`, the file key wrapped for it. The visitor also gets the public keys of the room members, to find  the member who made the wrap. A null `fileKeyEnc` means that no member has wrapped the key for the link yet. For  a file the link does not open, the call returns 403.
         * @summary Get file encryption keys
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getEncryptionAccess operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-encryption-access/
         */
        async getEncryptionAccess(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EncryptionKeyArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getEncryptionAccess(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getEncryptionAccess']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the room or file that an external share link points at, and the link status. Anyone can call it  without signing in. The call changes data, and you can repeat it. For a signed-in caller, the first valid call  adds the entry to their lists. For a visitor, it opens an anonymous session that later requests with  the same token reuse. The call reports a refused link in `status`, not with an HTTP error code. So read  `status` first. The status is invalid for an unknown token, and for a link to an archived or trashed entry. It  is expired for a link past its expiration date. For a protected link, the status asks for a password. To send  it, use `POST api/2.0/files/share/{key}/password`. A signed-in caller who can read the room gets no password  request. If the portal forbids sharing outside it, a public link is denied to an anonymous visitor. A link of an  item in a private room has `isPrivate` true. It asks for a proof until the visitor sends one, with or without a  password. Until then, only room members get its ids and titles.
         * @summary Resolve an external share link
         * @param {string} key The token of the external share link, taken verbatim from the `requestToken` of a link returned by the link  operations of an entry, such as `GET api/2.0/files/rooms/{id}/link`. It is an opaque URL-safe string that  carries the link\'s own identifier, so it cannot be assembled by hand.
         * @param {string} [fileId] A file inside the room the link points at, echoed back in the answer\'s entity fields so a client can show what  was opened. The value is ignored when the file does not sit under the link\'s target, and passing it together  with a folder has no effect - the file wins.
         * @param {string} [folderId] A folder inside the room the link points at, echoed back in the answer\'s entity fields. It is ignored when the  folder does not sit under the link\'s target, and when a file is passed as well.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getExternalShareData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-external-share-data/
         */
        async getExternalShareData(key: string, fileId?: string, folderId?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ExternalShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getExternalShareData(key, fileId, folderId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getExternalShareData']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the accounts and groups that have access to a file, with the access level of each. The owner comes  first, and accounts that have not accepted their invitation come last. The list has no external links of the  file. To read them, use `GET api/2.0/files/file/{id}/links`. The list of a PDF form in a form-filling room  ends with the room\'s external link, if any. Any signed-in user can call it, except a guest. A guest gets 403.  A caller who cannot read the file also gets 403. A caller who can read the file but not change its access  gets an empty list. The total in the response headers still counts the hidden entries. Inside a public room,  read access is enough. The call is read-only. Use `startIndex` and `count` to page through the list. The  response headers carry the total. A `count` out of range returns 400. If the file does not exist, the call  returns 404. To read several entries in one call, use `POST api/2.0/files/share`.
         * @summary Get file sharing rights
         * @param {number | string} id The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFileSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-security-info/
         */
        async getFileSecurityInfo(id: number | string, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFileSecurityInfo(id, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getFileSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the accounts and groups that have access to a folder or room, with the access level of each. The  owner comes first, and accounts that have not accepted their invitation come last. The list has no external  links. To read them, use `GET api/2.0/files/folder/{id}/links`. Any signed-in user can call it, except a  guest. A guest gets 403. A caller who cannot read the folder also gets 403. For a room or a folder in a public  room, read access is enough. Any other folder requires the right to change its access. A caller who can only  read such a folder gets an empty list. The total in the response headers still counts the hidden entries.  The call is read-only. Use `startIndex` and `count` to page through the list. The response headers carry the  total. A `count` out of range returns 400. If the folder does not exist, the call returns 404. For a room, use  `GET api/2.0/files/rooms/{id}/share`, which also filters by kind and name.
         * @summary Get folder sharing rights
         * @param {number | string} id The folder or room the operation addresses. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
         * @param {number} [count] How many entries at most to answer with, in the operations of this folder that return a list; an operation  that answers with a single object is not affected by it.
         * @param {number} [startIndex] How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getFolderSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-folder-security-info/
         */
        async getFolderSecurityInfo(id: number | string, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getFolderSecurityInfo(id, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getFolderSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the members of a group with their access to a file that the group has access to. Any signed-in user can  call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the file, or an unknown file. It also  returns an empty list if the caller cannot read the file. It also returns an empty list to a caller who cannot  change the access of the file. In these cases the total is 0. So an empty list does not mean that the group has no  members. A user gets no contacts, phone, location, or notes of the other members.
         * @summary Get file access of group members
         * @param {number | string} fileId The file whose access is being read. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
         * @param {string} groupId The group whose members are listed. Take it from the entries of `GET api/2.0/files/file/{id}/share` that stand  for a group; a group that holds no rights on this file is answered with an empty list.
         * @param {number} [count] How many members at most to answer with.
         * @param {number} [startIndex] How many members to skip before answering, used together with `count` to page through a large group.
         * @param {string} [filterValue] Keeps only the members whose first name, last name or email contains this value. The value is matched in lower  case, so an uppercase one finds nothing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGroupsMembersWithFileSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups-members-with-file-security/
         */
        async getGroupsMembersWithFileSecurity(fileId: number | string, groupId: string, count?: number, startIndex?: number, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<GroupMemberSecurityArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getGroupsMembersWithFileSecurity(fileId, groupId, count, startIndex, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getGroupsMembersWithFileSecurity']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the members of a group with their access to a folder or room that the group has access to. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the folder, or an unknown folder. It  also returns an empty list if the caller cannot read the folder. If the folder is not a room, a caller who cannot  change its access also gets an empty list. In these cases the total is 0. So an empty list does not mean that the  group has no members. A user gets no contacts, phone, location, or notes of the other members.
         * @summary Get folder access of group members
         * @param {number | string} folderId The folder or room whose access is being read. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
         * @param {string} groupId The group whose members are listed. Take it from the entries of `GET api/2.0/files/folder/{id}/share` that  stand for a group; a group that holds no rights on this folder is answered with an empty list.
         * @param {number} [count] How many members at most to answer with.
         * @param {number} [startIndex] How many members to skip before answering, used together with `count` to page through a large group.
         * @param {string} [filterValue] Keeps only the members whose first name, last name or email contains this value. The value is matched in lower  case, so an uppercase one finds nothing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGroupsMembersWithFolderSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups-members-with-folder-security/
         */
        async getGroupsMembersWithFolderSecurity(folderId: number | string, groupId: string, count?: number, startIndex?: number, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<GroupMemberSecurityArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getGroupsMembersWithFolderSecurity(folderId, groupId, count, startIndex, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getGroupsMembersWithFolderSecurity']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns who has access to the listed files and folders, merged into one list. Each account or group appears  once. To read the rights of one entry, use `GET api/2.0/files/file/{id}/share` or  `GET api/2.0/files/rooms/{id}/share`. Requires read access to every listed entry. If the caller cannot read  one entry, the whole call returns 403. So filter the list first. The call is read-only. It skips IDs that  match nothing. An empty list gives an empty answer. The caller\'s own record comes first, then the owner\'s  record, then the rest by display name. If a subject has different rights on the entries, or none on some, its  access is `Varies`. To see the difference, read the entries one by one. It shows external links only to a  caller who may read them. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.
         * @summary Get sharing rights in batch
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-security-info/
         */
        async getSecurityInfo(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSecurityInfo(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portal members who can read the file, for mentions in the editor. The list has the readers of the  file, the portal owner, the DocSpace admins, and the file author. It excludes the caller, external links, and  deactivated accounts. The list is sorted by display name. A guest gets only the file owner. Requires read  access to the file. Other callers get 403. The call is read-only. A caller who opened the file through an  external link without an account gets an empty response. If the file does not exist, the call returns 404. To  get the users for document protection, use `GET api/2.0/files/file/{fileId}/protectusers`.
         * @summary Get users to mention in a file
         * @param {number | string} fileId The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSharedUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-shared-users/
         */
        async getSharedUsers(fileId: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MentionArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSharedUsers(fileId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.getSharedUsers']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes all sharing rights on the listed files and folders, or removes them from the caller\'s own list. The  owner\'s record and external links stay. To delete external links, use the link operations of the entry.  Requires read access to each entry. Other callers get 403. Only a caller who may manage access, or a DocSpace  admin outside a private room, deletes the rights. Any other caller only removes the entry from their own list.  For a room member, this means leaving the room. On an AI project, every member the call removes also loses the  chat threads they created there. The call changes data, and you can repeat it. It stops at the  first entry it may not change, and earlier entries stay changed. In both modes, it clears the caller\'s  favorite, recent, and new marks on the entry. In a private room, every account  that loses access also loses its file keys. The call always returns `true` and skips IDs that match nothing.  To check the result, use `POST api/2.0/files/share`. To delete the rights of one account, use  `PUT api/2.0/files/share` with the access `None`. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
         * @summary Remove sharing rights in batch
         * @param {BaseBatchRequestDto} [baseBatchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for removeSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-security-info/
         */
        async removeSecurityInfo(baseBatchRequestDto?: BaseBatchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.removeSecurityInfo(baseBatchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.removeSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends an email to the accounts mentioned in a file, with a link to the file. The call skips addresses that  belong to no account. Requires the right to comment on the file. Other callers get 403. The call queues emails.  Do not repeat it. Each call sends the emails again. It returns one entry per mentioned account, with the  access of that account to the file. An account without access is in the list too. To give access, use  `PUT api/2.0/files/file/{id}/share`. If sending fails, the call still returns 200. The call is rate-limited.  The call returns 400 if `emails` is missing or `message` is too long. If the file does not exist, the call  returns 404.
         * @summary Notify mentioned users
         * @param {number | string} fileId The file the mention was made in. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
         * @param {MentionMessageRequest} [mentionMessageRequest] The notification to send.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendEditorNotify operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-editor-notify/
         */
        async sendEditorNotify(fileId: number | string, mentionMessageRequest?: MentionMessageRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AceShortArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendEditorNotify(fileId, mentionMessageRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.sendEditorNotify']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the access of accounts and groups to a file. The access `None` deletes the rights. Requires the right to  manage access to the file. Other callers get 403. The call changes data, and you can repeat it with the same  body. It skips subjects the caller may not share with. It also skips deactivated accounts, deleted groups, and  files outside My documents and rooms. If `notify` is true, the portal emails the accounts about the change. An  account that got an email about the same access to this file recently gets no new one. A new `sharingMessage`  does not change this. The call returns the new rights of the listed subjects. A repeat skips subjects that  already have the listed access, so it sends no email. A repeated `None` changes nothing but returns the rights  of the other listed subjects. An empty `share` or an unknown file changes nothing and returns an empty list. To  change several entries in one call, use `PUT api/2.0/files/share`. The call returns 400 for an invalid or too  long `email`, too many email invitations, or a too long `sharingMessage`. It also returns 403 if a subject  cannot get the access.
         * @summary Share a file
         * @param {number | string} id The file whose sharing is being changed. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
         * @param {SecurityInfoSimpleRequestDto} securityInfoSimpleRequestDto The rights to apply to the file, and whether to announce them by mail.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFileSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-security-info/
         */
        async setFileSecurityInfo(id: number | string, securityInfoSimpleRequestDto: SecurityInfoSimpleRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFileSecurityInfo(id, securityInfoSimpleRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.setFileSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the access of accounts and groups to a folder. The access `None` deletes the rights. Requires the right  to manage access to the folder. Other callers get 403. The call changes data, and you can repeat it with the  same body. It skips subjects the caller may not share with. It also skips deactivated accounts and deleted  groups. If `notify` is true, the portal emails the accounts about the change. An account that got an email about  the same access to this folder recently gets no new one. A new `sharingMessage` does not change this. The call  returns the new rights of the listed subjects. A repeat skips subjects that already have the listed access, so  it sends no email. A repeated `None` changes nothing but returns the rights of the other listed subjects. In a  room, a repeated `None` for an account emails a room invitation if `notify` is true. An empty `share` or an  unknown folder changes nothing and returns an empty list. For a room, use `PUT api/2.0/files/rooms/{id}/share`,  which also invites people by email. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 403 if a subject cannot get the access. In a  private room, a new member without encryption keys or a group also returns 403. Removing a group works.
         * @summary Share a folder
         * @param {number | string} id The folder whose sharing is being changed. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
         * @param {SecurityInfoSimpleRequestDto} securityInfoSimpleRequestDto The rights to apply to the folder, and whether to announce them by mail.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setFolderSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-security-info/
         */
        async setFolderSecurityInfo(id: number | string, securityInfoSimpleRequestDto: SecurityInfoSimpleRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setFolderSecurityInfo(id, securityInfoSimpleRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.setFolderSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the access of accounts and groups to the listed files and folders. The access `None` deletes the rights.  Requires the right to manage access to each entry. Other callers get 403. The call changes data, one entry at a  time. You can repeat it with the same body. It stops at the first entry it may not change. Earlier entries stay  changed. It skips subjects the caller may not share with, such as another user\'s guest. It also skips  deactivated accounts, deleted groups, and files outside My documents and rooms. If `notify` is true, the portal  emails the accounts about the change. It returns the new rights of these subjects on each changed entry. A  skipped subject or entry is not in the answer. An empty `share` changes nothing and returns an empty list. A  repeat skips subjects that already have the listed access, so it sends no email. A repeated `None` changes  nothing but returns the rights of the other listed subjects on that entry. In a listed room, a repeated `None`  for an account emails a room invitation if `notify` is true. For one room, use  `PUT api/2.0/files/rooms/{id}/share`. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 400 for a numeric id that is not a 32-bit integer.  It returns 403 if a subject cannot get the access. In a private room, a new member without encryption keys or a  group also returns 403. Removing a group works.
         * @summary Set sharing rights in batch
         * @param {SecurityInfoRequestDto} [securityInfoRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-security-info/
         */
        async setSecurityInfo(securityInfoRequestDto?: SecurityInfoRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setSecurityInfo(securityInfoRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['SharingApi.setSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * SharingApi - factory interface
 * @export
 */
export const SharingApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = SharingApiFp(configuration)
    return {
        /**
         * Checks the password of a protected external share link, and returns the same data as `GET  api/2.0/files/share/{key}`. Call it after that operation reports that the link requires a password. Anyone can  call it without signing in. A signed-in caller who can read the room does not need the password. The call  changes data but not the entry. The portal remembers a correct password for the caller, so later requests with  the token skip it. The portal counts only wrong passwords for each link and calling address. So you can repeat  the call with the correct password. A wrong password gives an invalid-password `status`, not an HTTP error. The  portal then forgets the remembered password. After too many attempts, the call returns 403 until the block  expires, even with the correct password. A link of an item in a private room takes `proof` instead of `password`  and ignores a password. The call compares SHA-256 of the 32 decoded bytes of `proof` with the link\'s stored  hash. A proof that does not decode to 32 bytes is wrong. Other links ignore `proof`. A correct proof also  returns the sealed key of the link in `linkPrivateKeyEnc`. Wrong proofs count as wrong passwords. A new password  or a revoked link ends the remembered proof.
         * @summary Unlock a password-protected link
         * @param {SharingApiApplyExternalSharePasswordRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for applyExternalSharePassword operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/apply-external-share-password/
         * @throws {RequiredError}
         */
        applyExternalSharePassword(requestParameters: SharingApiApplyExternalSharePasswordRequest, options?: RawAxiosRequestConfig): AxiosPromise<ExternalShareWrapper> {
            return localVarFp.applyExternalSharePassword(requestParameters.key, requestParameters.externalShareRequestParam, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the owner of the listed rooms and files to one account. Requires the owner of each listed entry, or a  DocSpace admin. Other callers get 403. In a private room, a DocSpace admin must also be a member. Any role  works. The call changes data, one entry at a time. It stops at the first entry it may not change, and earlier  entries stay changed. An entry that the account already owns stays unchanged, so you can repeat the call. The  previous owner stays in a transferred room as its room manager. A transferred file gets a new version by the new  owner. The call skips third-party files. The call returns 403 if the new owner is not an active DocSpace admin  or room admin. It also returns 403 for a private room if the new owner has no encryption keys. It also returns  403 for a folder that is not a room, or a file outside the common section. A file that is locked or being edited  also returns 403. If the new owner lacks keys to some encrypted files of a private room, the call returns 409.  To find these files, use `GET api/2.0/privacyroom/{roomId}/access/missing`. After their keys are added, repeat  the call. Without `userId`, the call returns 400. It also returns 400 for a numeric id that is not a 32-bit  integer. A string file id that points to a storage account that is not connected also returns 400.  Raises the `room.updated` webhook for every listed room whose owner changes. Raises the `agent.updated` webhook instead for a listed AI agent whose owner changes. Raises the `skillSet.updated` webhook instead for a listed skill set whose owner changes. Raises the `knowledgeBase.updated` webhook instead for a listed knowledge base whose owner changes. Raises the `file.updated` webhook for every file whose owner changes.
         * @summary Change the room or file owner
         * @param {SharingApiChangeFileOwnerRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeFileOwner operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-file-owner/
         * @throws {RequiredError}
         */
        changeFileOwner(requestParameters: SharingApiChangeFileOwnerRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileEntryBaseArrayWrapper> {
            return localVarFp.changeFileOwner(requestParameters.changeOwnerRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the encryption keys that open a file in a private room. The list has the public keys of each member who  has access to the file and has keys. The caller\'s own entries also have the encrypted private key. The entries  of other members have no private key. The call skips members without keys and members who have access only  through a group. A member without keys cannot open the file. They add keys with `POST api/2.0/privacyroom/keys`,  then someone issues their file key. Requires read access to the file. Other callers get 403. The call is  read-only. Members can add or change keys at any time. So request the keys again before each use. If the file  does not exist, the call returns 404. If the file is outside a private room and the encrypted section, the call  returns 415. A visitor of an external link who is not a room member first opens the link with `POST  api/2.0/files/share/{key}/password`. The visitor may be signed in or not. Send the link token in the  `Request-Token` header. The visitor gets one entry with `isLink` true. It holds the public key of the link and,  in `fileKeyEnc`, the file key wrapped for it. The visitor also gets the public keys of the room members, to find  the member who made the wrap. A null `fileKeyEnc` means that no member has wrapped the key for the link yet. For  a file the link does not open, the call returns 403.
         * @summary Get file encryption keys
         * @param {SharingApiGetEncryptionAccessRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getEncryptionAccess operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-encryption-access/
         * @throws {RequiredError}
         */
        getEncryptionAccess(requestParameters: SharingApiGetEncryptionAccessRequest, options?: RawAxiosRequestConfig): AxiosPromise<EncryptionKeyArrayWrapper> {
            return localVarFp.getEncryptionAccess(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the room or file that an external share link points at, and the link status. Anyone can call it  without signing in. The call changes data, and you can repeat it. For a signed-in caller, the first valid call  adds the entry to their lists. For a visitor, it opens an anonymous session that later requests with  the same token reuse. The call reports a refused link in `status`, not with an HTTP error code. So read  `status` first. The status is invalid for an unknown token, and for a link to an archived or trashed entry. It  is expired for a link past its expiration date. For a protected link, the status asks for a password. To send  it, use `POST api/2.0/files/share/{key}/password`. A signed-in caller who can read the room gets no password  request. If the portal forbids sharing outside it, a public link is denied to an anonymous visitor. A link of an  item in a private room has `isPrivate` true. It asks for a proof until the visitor sends one, with or without a  password. Until then, only room members get its ids and titles.
         * @summary Resolve an external share link
         * @param {SharingApiGetExternalShareDataRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getExternalShareData operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-external-share-data/
         * @throws {RequiredError}
         */
        getExternalShareData(requestParameters: SharingApiGetExternalShareDataRequest, options?: RawAxiosRequestConfig): AxiosPromise<ExternalShareWrapper> {
            return localVarFp.getExternalShareData(requestParameters.key, requestParameters.fileId, requestParameters.folderId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the accounts and groups that have access to a file, with the access level of each. The owner comes  first, and accounts that have not accepted their invitation come last. The list has no external links of the  file. To read them, use `GET api/2.0/files/file/{id}/links`. The list of a PDF form in a form-filling room  ends with the room\'s external link, if any. Any signed-in user can call it, except a guest. A guest gets 403.  A caller who cannot read the file also gets 403. A caller who can read the file but not change its access  gets an empty list. The total in the response headers still counts the hidden entries. Inside a public room,  read access is enough. The call is read-only. Use `startIndex` and `count` to page through the list. The  response headers carry the total. A `count` out of range returns 400. If the file does not exist, the call  returns 404. To read several entries in one call, use `POST api/2.0/files/share`.
         * @summary Get file sharing rights
         * @param {SharingApiGetFileSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFileSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-file-security-info/
         * @throws {RequiredError}
         */
        getFileSecurityInfo(requestParameters: SharingApiGetFileSecurityInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.getFileSecurityInfo(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the accounts and groups that have access to a folder or room, with the access level of each. The  owner comes first, and accounts that have not accepted their invitation come last. The list has no external  links. To read them, use `GET api/2.0/files/folder/{id}/links`. Any signed-in user can call it, except a  guest. A guest gets 403. A caller who cannot read the folder also gets 403. For a room or a folder in a public  room, read access is enough. Any other folder requires the right to change its access. A caller who can only  read such a folder gets an empty list. The total in the response headers still counts the hidden entries.  The call is read-only. Use `startIndex` and `count` to page through the list. The response headers carry the  total. A `count` out of range returns 400. If the folder does not exist, the call returns 404. For a room, use  `GET api/2.0/files/rooms/{id}/share`, which also filters by kind and name.
         * @summary Get folder sharing rights
         * @param {SharingApiGetFolderSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getFolderSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-folder-security-info/
         * @throws {RequiredError}
         */
        getFolderSecurityInfo(requestParameters: SharingApiGetFolderSecurityInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.getFolderSecurityInfo(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the members of a group with their access to a file that the group has access to. Any signed-in user can  call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the file, or an unknown file. It also  returns an empty list if the caller cannot read the file. It also returns an empty list to a caller who cannot  change the access of the file. In these cases the total is 0. So an empty list does not mean that the group has no  members. A user gets no contacts, phone, location, or notes of the other members.
         * @summary Get file access of group members
         * @param {SharingApiGetGroupsMembersWithFileSecurityRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getGroupsMembersWithFileSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups-members-with-file-security/
         * @throws {RequiredError}
         */
        getGroupsMembersWithFileSecurity(requestParameters: SharingApiGetGroupsMembersWithFileSecurityRequest, options?: RawAxiosRequestConfig): AxiosPromise<GroupMemberSecurityArrayWrapper> {
            return localVarFp.getGroupsMembersWithFileSecurity(requestParameters.fileId, requestParameters.groupId, requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the members of a group with their access to a folder or room that the group has access to. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the folder, or an unknown folder. It  also returns an empty list if the caller cannot read the folder. If the folder is not a room, a caller who cannot  change its access also gets an empty list. In these cases the total is 0. So an empty list does not mean that the  group has no members. A user gets no contacts, phone, location, or notes of the other members.
         * @summary Get folder access of group members
         * @param {SharingApiGetGroupsMembersWithFolderSecurityRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getGroupsMembersWithFolderSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-groups-members-with-folder-security/
         * @throws {RequiredError}
         */
        getGroupsMembersWithFolderSecurity(requestParameters: SharingApiGetGroupsMembersWithFolderSecurityRequest, options?: RawAxiosRequestConfig): AxiosPromise<GroupMemberSecurityArrayWrapper> {
            return localVarFp.getGroupsMembersWithFolderSecurity(requestParameters.folderId, requestParameters.groupId, requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns who has access to the listed files and folders, merged into one list. Each account or group appears  once. To read the rights of one entry, use `GET api/2.0/files/file/{id}/share` or  `GET api/2.0/files/rooms/{id}/share`. Requires read access to every listed entry. If the caller cannot read  one entry, the whole call returns 403. So filter the list first. The call is read-only. It skips IDs that  match nothing. An empty list gives an empty answer. The caller\'s own record comes first, then the owner\'s  record, then the rest by display name. If a subject has different rights on the entries, or none on some, its  access is `Varies`. To see the difference, read the entries one by one. It shows external links only to a  caller who may read them. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.
         * @summary Get sharing rights in batch
         * @param {SharingApiGetSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-security-info/
         * @throws {RequiredError}
         */
        getSecurityInfo(requestParameters: SharingApiGetSecurityInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.getSecurityInfo(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portal members who can read the file, for mentions in the editor. The list has the readers of the  file, the portal owner, the DocSpace admins, and the file author. It excludes the caller, external links, and  deactivated accounts. The list is sorted by display name. A guest gets only the file owner. Requires read  access to the file. Other callers get 403. The call is read-only. A caller who opened the file through an  external link without an account gets an empty response. If the file does not exist, the call returns 404. To  get the users for document protection, use `GET api/2.0/files/file/{fileId}/protectusers`.
         * @summary Get users to mention in a file
         * @param {SharingApiGetSharedUsersRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getSharedUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-shared-users/
         * @throws {RequiredError}
         */
        getSharedUsers(requestParameters: SharingApiGetSharedUsersRequest, options?: RawAxiosRequestConfig): AxiosPromise<MentionArrayWrapper> {
            return localVarFp.getSharedUsers(requestParameters.fileId, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes all sharing rights on the listed files and folders, or removes them from the caller\'s own list. The  owner\'s record and external links stay. To delete external links, use the link operations of the entry.  Requires read access to each entry. Other callers get 403. Only a caller who may manage access, or a DocSpace  admin outside a private room, deletes the rights. Any other caller only removes the entry from their own list.  For a room member, this means leaving the room. On an AI project, every member the call removes also loses the  chat threads they created there. The call changes data, and you can repeat it. It stops at the  first entry it may not change, and earlier entries stay changed. In both modes, it clears the caller\'s  favorite, recent, and new marks on the entry. In a private room, every account  that loses access also loses its file keys. The call always returns `true` and skips IDs that match nothing.  To check the result, use `POST api/2.0/files/share`. To delete the rights of one account, use  `PUT api/2.0/files/share` with the access `None`. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
         * @summary Remove sharing rights in batch
         * @param {SharingApiRemoveSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for removeSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-security-info/
         * @throws {RequiredError}
         */
        removeSecurityInfo(requestParameters: SharingApiRemoveSecurityInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.removeSecurityInfo(requestParameters.baseBatchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends an email to the accounts mentioned in a file, with a link to the file. The call skips addresses that  belong to no account. Requires the right to comment on the file. Other callers get 403. The call queues emails.  Do not repeat it. Each call sends the emails again. It returns one entry per mentioned account, with the  access of that account to the file. An account without access is in the list too. To give access, use  `PUT api/2.0/files/file/{id}/share`. If sending fails, the call still returns 200. The call is rate-limited.  The call returns 400 if `emails` is missing or `message` is too long. If the file does not exist, the call  returns 404.
         * @summary Notify mentioned users
         * @param {SharingApiSendEditorNotifyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for sendEditorNotify operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-editor-notify/
         * @throws {RequiredError}
         */
        sendEditorNotify(requestParameters: SharingApiSendEditorNotifyRequest, options?: RawAxiosRequestConfig): AxiosPromise<AceShortArrayWrapper> {
            return localVarFp.sendEditorNotify(requestParameters.fileId, requestParameters.mentionMessageRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the access of accounts and groups to a file. The access `None` deletes the rights. Requires the right to  manage access to the file. Other callers get 403. The call changes data, and you can repeat it with the same  body. It skips subjects the caller may not share with. It also skips deactivated accounts, deleted groups, and  files outside My documents and rooms. If `notify` is true, the portal emails the accounts about the change. An  account that got an email about the same access to this file recently gets no new one. A new `sharingMessage`  does not change this. The call returns the new rights of the listed subjects. A repeat skips subjects that  already have the listed access, so it sends no email. A repeated `None` changes nothing but returns the rights  of the other listed subjects. An empty `share` or an unknown file changes nothing and returns an empty list. To  change several entries in one call, use `PUT api/2.0/files/share`. The call returns 400 for an invalid or too  long `email`, too many email invitations, or a too long `sharingMessage`. It also returns 403 if a subject  cannot get the access.
         * @summary Share a file
         * @param {SharingApiSetFileSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFileSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-file-security-info/
         * @throws {RequiredError}
         */
        setFileSecurityInfo(requestParameters: SharingApiSetFileSecurityInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.setFileSecurityInfo(requestParameters.id, requestParameters.securityInfoSimpleRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the access of accounts and groups to a folder. The access `None` deletes the rights. Requires the right  to manage access to the folder. Other callers get 403. The call changes data, and you can repeat it with the  same body. It skips subjects the caller may not share with. It also skips deactivated accounts and deleted  groups. If `notify` is true, the portal emails the accounts about the change. An account that got an email about  the same access to this folder recently gets no new one. A new `sharingMessage` does not change this. The call  returns the new rights of the listed subjects. A repeat skips subjects that already have the listed access, so  it sends no email. A repeated `None` changes nothing but returns the rights of the other listed subjects. In a  room, a repeated `None` for an account emails a room invitation if `notify` is true. An empty `share` or an  unknown folder changes nothing and returns an empty list. For a room, use `PUT api/2.0/files/rooms/{id}/share`,  which also invites people by email. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 403 if a subject cannot get the access. In a  private room, a new member without encryption keys or a group also returns 403. Removing a group works.
         * @summary Share a folder
         * @param {SharingApiSetFolderSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setFolderSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-folder-security-info/
         * @throws {RequiredError}
         */
        setFolderSecurityInfo(requestParameters: SharingApiSetFolderSecurityInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.setFolderSecurityInfo(requestParameters.id, requestParameters.securityInfoSimpleRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the access of accounts and groups to the listed files and folders. The access `None` deletes the rights.  Requires the right to manage access to each entry. Other callers get 403. The call changes data, one entry at a  time. You can repeat it with the same body. It stops at the first entry it may not change. Earlier entries stay  changed. It skips subjects the caller may not share with, such as another user\'s guest. It also skips  deactivated accounts, deleted groups, and files outside My documents and rooms. If `notify` is true, the portal  emails the accounts about the change. It returns the new rights of these subjects on each changed entry. A  skipped subject or entry is not in the answer. An empty `share` changes nothing and returns an empty list. A  repeat skips subjects that already have the listed access, so it sends no email. A repeated `None` changes  nothing but returns the rights of the other listed subjects on that entry. In a listed room, a repeated `None`  for an account emails a room invitation if `notify` is true. For one room, use  `PUT api/2.0/files/rooms/{id}/share`. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 400 for a numeric id that is not a 32-bit integer.  It returns 403 if a subject cannot get the access. In a private room, a new member without encryption keys or a  group also returns 403. Removing a group works.
         * @summary Set sharing rights in batch
         * @param {SharingApiSetSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-security-info/
         * @throws {RequiredError}
         */
        setSecurityInfo(requestParameters: SharingApiSetSecurityInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.setSecurityInfo(requestParameters.securityInfoRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for applyExternalSharePassword operation in SharingApi.
 * @export
 * @interface SharingApiApplyExternalSharePasswordRequest
 */
export interface SharingApiApplyExternalSharePasswordRequest {
    /**
     * The token of the external share link, taken verbatim from the `requestToken` of a link returned by the link  operations of an entry, such as `GET api/2.0/files/rooms/{id}/link`. It is an opaque URL-safe string that  carries the link\'s own identifier, so it cannot be assembled by hand.
     * @type {string}
     * @memberof SharingApiApplyExternalSharePassword
     */
    readonly key: string

    /**
     * The body of the request, holding the password to check.
     * @type {ExternalShareRequestParam}
     * @memberof SharingApiApplyExternalSharePassword
     */
    readonly externalShareRequestParam: ExternalShareRequestParam
}

/**
 * Request parameters for changeFileOwner operation in SharingApi.
 * @export
 * @interface SharingApiChangeFileOwnerRequest
 */
export interface SharingApiChangeFileOwnerRequest {
    /**
     * 
     * @type {ChangeOwnerRequestDto}
     * @memberof SharingApiChangeFileOwner
     */
    readonly changeOwnerRequestDto?: ChangeOwnerRequestDto
}

/**
 * Request parameters for getEncryptionAccess operation in SharingApi.
 * @export
 * @interface SharingApiGetEncryptionAccessRequest
 */
export interface SharingApiGetEncryptionAccessRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof SharingApiGetEncryptionAccess
     */
    readonly fileId: number | string
}

/**
 * Request parameters for getExternalShareData operation in SharingApi.
 * @export
 * @interface SharingApiGetExternalShareDataRequest
 */
export interface SharingApiGetExternalShareDataRequest {
    /**
     * The token of the external share link, taken verbatim from the `requestToken` of a link returned by the link  operations of an entry, such as `GET api/2.0/files/rooms/{id}/link`. It is an opaque URL-safe string that  carries the link\'s own identifier, so it cannot be assembled by hand.
     * @type {string}
     * @memberof SharingApiGetExternalShareData
     */
    readonly key: string

    /**
     * A file inside the room the link points at, echoed back in the answer\'s entity fields so a client can show what  was opened. The value is ignored when the file does not sit under the link\'s target, and passing it together  with a folder has no effect - the file wins.
     * @type {string}
     * @memberof SharingApiGetExternalShareData
     */
    readonly fileId?: string

    /**
     * A folder inside the room the link points at, echoed back in the answer\'s entity fields. It is ignored when the  folder does not sit under the link\'s target, and when a file is passed as well.
     * @type {string}
     * @memberof SharingApiGetExternalShareData
     */
    readonly folderId?: string
}

/**
 * Request parameters for getFileSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiGetFileSecurityInfoRequest
 */
export interface SharingApiGetFileSecurityInfoRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof SharingApiGetFileSecurityInfo
     */
    readonly id: number | string

    /**
     * How many entries at most to answer with, in the operations of this file that return a list; an operation that  answers with a single object is not affected by it.
     * @type {number}
     * @memberof SharingApiGetFileSecurityInfo
     */
    readonly count?: number

    /**
     * How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
     * @type {number}
     * @memberof SharingApiGetFileSecurityInfo
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getFolderSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiGetFolderSecurityInfoRequest
 */
export interface SharingApiGetFolderSecurityInfoRequest {
    /**
     * The folder or room the operation addresses. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
     * @type {number | string}
     * @memberof SharingApiGetFolderSecurityInfo
     */
    readonly id: number | string

    /**
     * How many entries at most to answer with, in the operations of this folder that return a list; an operation  that answers with a single object is not affected by it.
     * @type {number}
     * @memberof SharingApiGetFolderSecurityInfo
     */
    readonly count?: number

    /**
     * How many entries of such a list to skip before answering, used together with `count` to walk through it page  by page.
     * @type {number}
     * @memberof SharingApiGetFolderSecurityInfo
     */
    readonly startIndex?: number
}

/**
 * Request parameters for getGroupsMembersWithFileSecurity operation in SharingApi.
 * @export
 * @interface SharingApiGetGroupsMembersWithFileSecurityRequest
 */
export interface SharingApiGetGroupsMembersWithFileSecurityRequest {
    /**
     * The file whose access is being read. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
     * @type {number | string}
     * @memberof SharingApiGetGroupsMembersWithFileSecurity
     */
    readonly fileId: number | string

    /**
     * The group whose members are listed. Take it from the entries of `GET api/2.0/files/file/{id}/share` that stand  for a group; a group that holds no rights on this file is answered with an empty list.
     * @type {string}
     * @memberof SharingApiGetGroupsMembersWithFileSecurity
     */
    readonly groupId: string

    /**
     * How many members at most to answer with.
     * @type {number}
     * @memberof SharingApiGetGroupsMembersWithFileSecurity
     */
    readonly count?: number

    /**
     * How many members to skip before answering, used together with `count` to page through a large group.
     * @type {number}
     * @memberof SharingApiGetGroupsMembersWithFileSecurity
     */
    readonly startIndex?: number

    /**
     * Keeps only the members whose first name, last name or email contains this value. The value is matched in lower  case, so an uppercase one finds nothing.
     * @type {string}
     * @memberof SharingApiGetGroupsMembersWithFileSecurity
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getGroupsMembersWithFolderSecurity operation in SharingApi.
 * @export
 * @interface SharingApiGetGroupsMembersWithFolderSecurityRequest
 */
export interface SharingApiGetGroupsMembersWithFolderSecurityRequest {
    /**
     * The folder or room whose access is being read. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
     * @type {number | string}
     * @memberof SharingApiGetGroupsMembersWithFolderSecurity
     */
    readonly folderId: number | string

    /**
     * The group whose members are listed. Take it from the entries of `GET api/2.0/files/folder/{id}/share` that  stand for a group; a group that holds no rights on this folder is answered with an empty list.
     * @type {string}
     * @memberof SharingApiGetGroupsMembersWithFolderSecurity
     */
    readonly groupId: string

    /**
     * How many members at most to answer with.
     * @type {number}
     * @memberof SharingApiGetGroupsMembersWithFolderSecurity
     */
    readonly count?: number

    /**
     * How many members to skip before answering, used together with `count` to page through a large group.
     * @type {number}
     * @memberof SharingApiGetGroupsMembersWithFolderSecurity
     */
    readonly startIndex?: number

    /**
     * Keeps only the members whose first name, last name or email contains this value. The value is matched in lower  case, so an uppercase one finds nothing.
     * @type {string}
     * @memberof SharingApiGetGroupsMembersWithFolderSecurity
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiGetSecurityInfoRequest
 */
export interface SharingApiGetSecurityInfoRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof SharingApiGetSecurityInfo
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for getSharedUsers operation in SharingApi.
 * @export
 * @interface SharingApiGetSharedUsersRequest
 */
export interface SharingApiGetSharedUsersRequest {
    /**
     * The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a  file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque  string.
     * @type {number | string}
     * @memberof SharingApiGetSharedUsers
     */
    readonly fileId: number | string
}

/**
 * Request parameters for removeSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiRemoveSecurityInfoRequest
 */
export interface SharingApiRemoveSecurityInfoRequest {
    /**
     * 
     * @type {BaseBatchRequestDto}
     * @memberof SharingApiRemoveSecurityInfo
     */
    readonly baseBatchRequestDto?: BaseBatchRequestDto
}

/**
 * Request parameters for sendEditorNotify operation in SharingApi.
 * @export
 * @interface SharingApiSendEditorNotifyRequest
 */
export interface SharingApiSendEditorNotifyRequest {
    /**
     * The file the mention was made in. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
     * @type {number | string}
     * @memberof SharingApiSendEditorNotify
     */
    readonly fileId: number | string

    /**
     * The notification to send.
     * @type {MentionMessageRequest}
     * @memberof SharingApiSendEditorNotify
     */
    readonly mentionMessageRequest?: MentionMessageRequest
}

/**
 * Request parameters for setFileSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiSetFileSecurityInfoRequest
 */
export interface SharingApiSetFileSecurityInfoRequest {
    /**
     * The file whose sharing is being changed. A file stored on the portal is numbered, while a file in a connected  third-party account is named by an opaque string.
     * @type {number | string}
     * @memberof SharingApiSetFileSecurityInfo
     */
    readonly id: number | string

    /**
     * The rights to apply to the file, and whether to announce them by mail.
     * @type {SecurityInfoSimpleRequestDto}
     * @memberof SharingApiSetFileSecurityInfo
     */
    readonly securityInfoSimpleRequestDto: SecurityInfoSimpleRequestDto
}

/**
 * Request parameters for setFolderSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiSetFolderSecurityInfoRequest
 */
export interface SharingApiSetFolderSecurityInfoRequest {
    /**
     * The folder whose sharing is being changed. A folder stored on the portal is numbered, while a folder in a  connected third-party account is named by an opaque string.
     * @type {number | string}
     * @memberof SharingApiSetFolderSecurityInfo
     */
    readonly id: number | string

    /**
     * The rights to apply to the folder, and whether to announce them by mail.
     * @type {SecurityInfoSimpleRequestDto}
     * @memberof SharingApiSetFolderSecurityInfo
     */
    readonly securityInfoSimpleRequestDto: SecurityInfoSimpleRequestDto
}

/**
 * Request parameters for setSecurityInfo operation in SharingApi.
 * @export
 * @interface SharingApiSetSecurityInfoRequest
 */
export interface SharingApiSetSecurityInfoRequest {
    /**
     * 
     * @type {SecurityInfoRequestDto}
     * @memberof SharingApiSetSecurityInfo
     */
    readonly securityInfoRequestDto?: SecurityInfoRequestDto
}

/**
 * SharingApi - object-oriented interface
 * @export
 * @class SharingApi
 * @extends {BaseAPI}
 */
export class SharingApi extends BaseAPI {
    /**
     * Checks the password of a protected external share link, and returns the same data as `GET  api/2.0/files/share/{key}`. Call it after that operation reports that the link requires a password. Anyone can  call it without signing in. A signed-in caller who can read the room does not need the password. The call  changes data but not the entry. The portal remembers a correct password for the caller, so later requests with  the token skip it. The portal counts only wrong passwords for each link and calling address. So you can repeat  the call with the correct password. A wrong password gives an invalid-password `status`, not an HTTP error. The  portal then forgets the remembered password. After too many attempts, the call returns 403 until the block  expires, even with the correct password. A link of an item in a private room takes `proof` instead of `password`  and ignores a password. The call compares SHA-256 of the 32 decoded bytes of `proof` with the link\'s stored  hash. A proof that does not decode to 32 bytes is wrong. Other links ignore `proof`. A correct proof also  returns the sealed key of the link in `linkPrivateKeyEnc`. Wrong proofs count as wrong passwords. A new password  or a revoked link ends the remembered proof.
     * @summary Unlock a password-protected link
     * @param {FilesSharingApiApplyExternalSharePasswordRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public applyExternalSharePassword(requestParameters: SharingApiApplyExternalSharePasswordRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).applyExternalSharePassword(requestParameters.key, requestParameters.externalShareRequestParam, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the owner of the listed rooms and files to one account. Requires the owner of each listed entry, or a  DocSpace admin. Other callers get 403. In a private room, a DocSpace admin must also be a member. Any role  works. The call changes data, one entry at a time. It stops at the first entry it may not change, and earlier  entries stay changed. An entry that the account already owns stays unchanged, so you can repeat the call. The  previous owner stays in a transferred room as its room manager. A transferred file gets a new version by the new  owner. The call skips third-party files. The call returns 403 if the new owner is not an active DocSpace admin  or room admin. It also returns 403 for a private room if the new owner has no encryption keys. It also returns  403 for a folder that is not a room, or a file outside the common section. A file that is locked or being edited  also returns 403. If the new owner lacks keys to some encrypted files of a private room, the call returns 409.  To find these files, use `GET api/2.0/privacyroom/{roomId}/access/missing`. After their keys are added, repeat  the call. Without `userId`, the call returns 400. It also returns 400 for a numeric id that is not a 32-bit  integer. A string file id that points to a storage account that is not connected also returns 400.  Raises the `room.updated` webhook for every listed room whose owner changes. Raises the `agent.updated` webhook instead for a listed AI agent whose owner changes. Raises the `skillSet.updated` webhook instead for a listed skill set whose owner changes. Raises the `knowledgeBase.updated` webhook instead for a listed knowledge base whose owner changes. Raises the `file.updated` webhook for every file whose owner changes.
     * @summary Change the room or file owner
     * @param {FilesSharingApiChangeFileOwnerRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public changeFileOwner(requestParameters: SharingApiChangeFileOwnerRequest = {}, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).changeFileOwner(requestParameters.changeOwnerRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the encryption keys that open a file in a private room. The list has the public keys of each member who  has access to the file and has keys. The caller\'s own entries also have the encrypted private key. The entries  of other members have no private key. The call skips members without keys and members who have access only  through a group. A member without keys cannot open the file. They add keys with `POST api/2.0/privacyroom/keys`,  then someone issues their file key. Requires read access to the file. Other callers get 403. The call is  read-only. Members can add or change keys at any time. So request the keys again before each use. If the file  does not exist, the call returns 404. If the file is outside a private room and the encrypted section, the call  returns 415. A visitor of an external link who is not a room member first opens the link with `POST  api/2.0/files/share/{key}/password`. The visitor may be signed in or not. Send the link token in the  `Request-Token` header. The visitor gets one entry with `isLink` true. It holds the public key of the link and,  in `fileKeyEnc`, the file key wrapped for it. The visitor also gets the public keys of the room members, to find  the member who made the wrap. A null `fileKeyEnc` means that no member has wrapped the key for the link yet. For  a file the link does not open, the call returns 403.
     * @summary Get file encryption keys
     * @param {FilesSharingApiGetEncryptionAccessRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getEncryptionAccess(requestParameters: SharingApiGetEncryptionAccessRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getEncryptionAccess(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the room or file that an external share link points at, and the link status. Anyone can call it  without signing in. The call changes data, and you can repeat it. For a signed-in caller, the first valid call  adds the entry to their lists. For a visitor, it opens an anonymous session that later requests with  the same token reuse. The call reports a refused link in `status`, not with an HTTP error code. So read  `status` first. The status is invalid for an unknown token, and for a link to an archived or trashed entry. It  is expired for a link past its expiration date. For a protected link, the status asks for a password. To send  it, use `POST api/2.0/files/share/{key}/password`. A signed-in caller who can read the room gets no password  request. If the portal forbids sharing outside it, a public link is denied to an anonymous visitor. A link of an  item in a private room has `isPrivate` true. It asks for a proof until the visitor sends one, with or without a  password. Until then, only room members get its ids and titles.
     * @summary Resolve an external share link
     * @param {FilesSharingApiGetExternalShareDataRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getExternalShareData(requestParameters: SharingApiGetExternalShareDataRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getExternalShareData(requestParameters.key, requestParameters.fileId, requestParameters.folderId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the accounts and groups that have access to a file, with the access level of each. The owner comes  first, and accounts that have not accepted their invitation come last. The list has no external links of the  file. To read them, use `GET api/2.0/files/file/{id}/links`. The list of a PDF form in a form-filling room  ends with the room\'s external link, if any. Any signed-in user can call it, except a guest. A guest gets 403.  A caller who cannot read the file also gets 403. A caller who can read the file but not change its access  gets an empty list. The total in the response headers still counts the hidden entries. Inside a public room,  read access is enough. The call is read-only. Use `startIndex` and `count` to page through the list. The  response headers carry the total. A `count` out of range returns 400. If the file does not exist, the call  returns 404. To read several entries in one call, use `POST api/2.0/files/share`.
     * @summary Get file sharing rights
     * @param {FilesSharingApiGetFileSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getFileSecurityInfo(requestParameters: SharingApiGetFileSecurityInfoRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getFileSecurityInfo(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the accounts and groups that have access to a folder or room, with the access level of each. The  owner comes first, and accounts that have not accepted their invitation come last. The list has no external  links. To read them, use `GET api/2.0/files/folder/{id}/links`. Any signed-in user can call it, except a  guest. A guest gets 403. A caller who cannot read the folder also gets 403. For a room or a folder in a public  room, read access is enough. Any other folder requires the right to change its access. A caller who can only  read such a folder gets an empty list. The total in the response headers still counts the hidden entries.  The call is read-only. Use `startIndex` and `count` to page through the list. The response headers carry the  total. A `count` out of range returns 400. If the folder does not exist, the call returns 404. For a room, use  `GET api/2.0/files/rooms/{id}/share`, which also filters by kind and name.
     * @summary Get folder sharing rights
     * @param {FilesSharingApiGetFolderSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getFolderSecurityInfo(requestParameters: SharingApiGetFolderSecurityInfoRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getFolderSecurityInfo(requestParameters.id, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the members of a group with their access to a file that the group has access to. Any signed-in user can  call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the file, or an unknown file. It also  returns an empty list if the caller cannot read the file. It also returns an empty list to a caller who cannot  change the access of the file. In these cases the total is 0. So an empty list does not mean that the group has no  members. A user gets no contacts, phone, location, or notes of the other members.
     * @summary Get file access of group members
     * @param {FilesSharingApiGetGroupsMembersWithFileSecurityRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getGroupsMembersWithFileSecurity(requestParameters: SharingApiGetGroupsMembersWithFileSecurityRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getGroupsMembersWithFileSecurity(requestParameters.fileId, requestParameters.groupId, requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the members of a group with their access to a folder or room that the group has access to. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. It sorts the members by first name. Use  `startIndex` and `count` to page through the list. The response headers carry the total. A `count` out of range  returns 400. The call returns an empty list for a group without access to the folder, or an unknown folder. It  also returns an empty list if the caller cannot read the folder. If the folder is not a room, a caller who cannot  change its access also gets an empty list. In these cases the total is 0. So an empty list does not mean that the  group has no members. A user gets no contacts, phone, location, or notes of the other members.
     * @summary Get folder access of group members
     * @param {FilesSharingApiGetGroupsMembersWithFolderSecurityRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getGroupsMembersWithFolderSecurity(requestParameters: SharingApiGetGroupsMembersWithFolderSecurityRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getGroupsMembersWithFolderSecurity(requestParameters.folderId, requestParameters.groupId, requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns who has access to the listed files and folders, merged into one list. Each account or group appears  once. To read the rights of one entry, use `GET api/2.0/files/file/{id}/share` or  `GET api/2.0/files/rooms/{id}/share`. Requires read access to every listed entry. If the caller cannot read  one entry, the whole call returns 403. So filter the list first. The call is read-only. It skips IDs that  match nothing. An empty list gives an empty answer. The caller\'s own record comes first, then the owner\'s  record, then the rest by display name. If a subject has different rights on the entries, or none on some, its  access is `Varies`. To see the difference, read the entries one by one. It shows external links only to a  caller who may read them. If a number in `folderIds` or `fileIds` is not a 32-bit integer, the call returns 400.
     * @summary Get sharing rights in batch
     * @param {FilesSharingApiGetSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getSecurityInfo(requestParameters: SharingApiGetSecurityInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getSecurityInfo(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portal members who can read the file, for mentions in the editor. The list has the readers of the  file, the portal owner, the DocSpace admins, and the file author. It excludes the caller, external links, and  deactivated accounts. The list is sorted by display name. A guest gets only the file owner. Requires read  access to the file. Other callers get 403. The call is read-only. A caller who opened the file through an  external link without an account gets an empty response. If the file does not exist, the call returns 404. To  get the users for document protection, use `GET api/2.0/files/file/{fileId}/protectusers`.
     * @summary Get users to mention in a file
     * @param {FilesSharingApiGetSharedUsersRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public getSharedUsers(requestParameters: SharingApiGetSharedUsersRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).getSharedUsers(requestParameters.fileId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes all sharing rights on the listed files and folders, or removes them from the caller\'s own list. The  owner\'s record and external links stay. To delete external links, use the link operations of the entry.  Requires read access to each entry. Other callers get 403. Only a caller who may manage access, or a DocSpace  admin outside a private room, deletes the rights. Any other caller only removes the entry from their own list.  For a room member, this means leaving the room. On an AI project, every member the call removes also loses the  chat threads they created there. The call changes data, and you can repeat it. It stops at the  first entry it may not change, and earlier entries stay changed. In both modes, it clears the caller\'s  favorite, recent, and new marks on the entry. In a private room, every account  that loses access also loses its file keys. The call always returns `true` and skips IDs that match nothing.  To check the result, use `POST api/2.0/files/share`. To delete the rights of one account, use  `PUT api/2.0/files/share` with the access `None`. If a number in `folderIds` or `fileIds` is not a 32-bit  integer, the call returns 400.
     * @summary Remove sharing rights in batch
     * @param {FilesSharingApiRemoveSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public removeSecurityInfo(requestParameters: SharingApiRemoveSecurityInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).removeSecurityInfo(requestParameters.baseBatchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends an email to the accounts mentioned in a file, with a link to the file. The call skips addresses that  belong to no account. Requires the right to comment on the file. Other callers get 403. The call queues emails.  Do not repeat it. Each call sends the emails again. It returns one entry per mentioned account, with the  access of that account to the file. An account without access is in the list too. To give access, use  `PUT api/2.0/files/file/{id}/share`. If sending fails, the call still returns 200. The call is rate-limited.  The call returns 400 if `emails` is missing or `message` is too long. If the file does not exist, the call  returns 404.
     * @summary Notify mentioned users
     * @param {FilesSharingApiSendEditorNotifyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public sendEditorNotify(requestParameters: SharingApiSendEditorNotifyRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).sendEditorNotify(requestParameters.fileId, requestParameters.mentionMessageRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the access of accounts and groups to a file. The access `None` deletes the rights. Requires the right to  manage access to the file. Other callers get 403. The call changes data, and you can repeat it with the same  body. It skips subjects the caller may not share with. It also skips deactivated accounts, deleted groups, and  files outside My documents and rooms. If `notify` is true, the portal emails the accounts about the change. An  account that got an email about the same access to this file recently gets no new one. A new `sharingMessage`  does not change this. The call returns the new rights of the listed subjects. A repeat skips subjects that  already have the listed access, so it sends no email. A repeated `None` changes nothing but returns the rights  of the other listed subjects. An empty `share` or an unknown file changes nothing and returns an empty list. To  change several entries in one call, use `PUT api/2.0/files/share`. The call returns 400 for an invalid or too  long `email`, too many email invitations, or a too long `sharingMessage`. It also returns 403 if a subject  cannot get the access.
     * @summary Share a file
     * @param {FilesSharingApiSetFileSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public setFileSecurityInfo(requestParameters: SharingApiSetFileSecurityInfoRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).setFileSecurityInfo(requestParameters.id, requestParameters.securityInfoSimpleRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the access of accounts and groups to a folder. The access `None` deletes the rights. Requires the right  to manage access to the folder. Other callers get 403. The call changes data, and you can repeat it with the  same body. It skips subjects the caller may not share with. It also skips deactivated accounts and deleted  groups. If `notify` is true, the portal emails the accounts about the change. An account that got an email about  the same access to this folder recently gets no new one. A new `sharingMessage` does not change this. The call  returns the new rights of the listed subjects. A repeat skips subjects that already have the listed access, so  it sends no email. A repeated `None` changes nothing but returns the rights of the other listed subjects. In a  room, a repeated `None` for an account emails a room invitation if `notify` is true. An empty `share` or an  unknown folder changes nothing and returns an empty list. For a room, use `PUT api/2.0/files/rooms/{id}/share`,  which also invites people by email. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 403 if a subject cannot get the access. In a  private room, a new member without encryption keys or a group also returns 403. Removing a group works.
     * @summary Share a folder
     * @param {FilesSharingApiSetFolderSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public setFolderSecurityInfo(requestParameters: SharingApiSetFolderSecurityInfoRequest, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).setFolderSecurityInfo(requestParameters.id, requestParameters.securityInfoSimpleRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the access of accounts and groups to the listed files and folders. The access `None` deletes the rights.  Requires the right to manage access to each entry. Other callers get 403. The call changes data, one entry at a  time. You can repeat it with the same body. It stops at the first entry it may not change. Earlier entries stay  changed. It skips subjects the caller may not share with, such as another user\'s guest. It also skips  deactivated accounts, deleted groups, and files outside My documents and rooms. If `notify` is true, the portal  emails the accounts about the change. It returns the new rights of these subjects on each changed entry. A  skipped subject or entry is not in the answer. An empty `share` changes nothing and returns an empty list. A  repeat skips subjects that already have the listed access, so it sends no email. A repeated `None` changes  nothing but returns the rights of the other listed subjects on that entry. In a listed room, a repeated `None`  for an account emails a room invitation if `notify` is true. For one room, use  `PUT api/2.0/files/rooms/{id}/share`. The call returns 400 for an invalid or too long `email`, too many email  invitations, or a too long `sharingMessage`. It also returns 400 for a numeric id that is not a 32-bit integer.  It returns 403 if a subject cannot get the access. In a private room, a new member without encryption keys or a  group also returns 403. Removing a group works.
     * @summary Set sharing rights in batch
     * @param {FilesSharingApiSetSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SharingApi
     */
    public setSecurityInfo(requestParameters: SharingApiSetSecurityInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return SharingApiFp(this.configuration).setSecurityInfo(requestParameters.securityInfoRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

