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
import type { ArchiveRoomRequest } from '../../models';
// @ts-ignore
import type { BatchTagsRequestDto } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { CoverRequestDto } from '../../models';
// @ts-ignore
import type { CoversResultArrayWrapper } from '../../models';
// @ts-ignore
import type { CreateRoomFromTemplateDto } from '../../models';
// @ts-ignore
import type { CreateRoomRequestDto } from '../../models';
// @ts-ignore
import type { CreateTagRequestDto } from '../../models';
// @ts-ignore
import type { CreateThirdPartyRoomRequest } from '../../models';
// @ts-ignore
import type { DeleteRoomRequest } from '../../models';
// @ts-ignore
import type { DocumentBuilderTaskWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { ExternalDbSyncTaskWrapper } from '../../models';
// @ts-ignore
import type { FileOperationWrapper } from '../../models';
// @ts-ignore
import type { FileShareArrayWrapper } from '../../models';
// @ts-ignore
import type { FileShareWrapper } from '../../models';
// @ts-ignore
import type { FilterType } from '../../models';
// @ts-ignore
import type { FolderContentWrapper } from '../../models';
// @ts-ignore
import type { FolderWrapper } from '../../models';
// @ts-ignore
import type { LinkType } from '../../models';
// @ts-ignore
import type { LogoRequest } from '../../models';
// @ts-ignore
import type { NewItemsFileEntryBaseArrayWrapper } from '../../models';
// @ts-ignore
import type { NewItemsRoomNewItemsArrayWrapper } from '../../models';
// @ts-ignore
import type { ProviderFilter } from '../../models';
// @ts-ignore
import type { QuotaFilter } from '../../models';
// @ts-ignore
import type { RoomFromTemplateStatusWrapper } from '../../models';
// @ts-ignore
import type { RoomInvitationRequest } from '../../models';
// @ts-ignore
import type { RoomLinkRequest } from '../../models';
// @ts-ignore
import type { RoomPrivacyFilter } from '../../models';
// @ts-ignore
import type { RoomSecurityWrapper } from '../../models';
// @ts-ignore
import type { RoomTemplateDto } from '../../models';
// @ts-ignore
import type { RoomTemplateStatusWrapper } from '../../models';
// @ts-ignore
import type { RoomType } from '../../models';
// @ts-ignore
import type { RoomsMetadataSearchRequestDto } from '../../models';
// @ts-ignore
import type { SearchArea } from '../../models';
// @ts-ignore
import type { SetPublicDto } from '../../models';
// @ts-ignore
import type { ShareFilterType } from '../../models';
// @ts-ignore
import type { SortOrder } from '../../models';
// @ts-ignore
import type { StorageFilter } from '../../models';
// @ts-ignore
import type { StringArrayWrapper } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { ThirdPartyFolderWrapper } from '../../models';
// @ts-ignore
import type { UpdateRoomRequest } from '../../models';
// @ts-ignore
import type { UpdateTagRequestDto } from '../../models';
// @ts-ignore
import type { UploadResultWrapper } from '../../models';
// @ts-ignore
import type { UserInvitation } from '../../models';
/**
 * RoomsApi - axios parameter creator
 * @export
 */
export const RoomsApiAxiosParamCreator = function (configuration?: Configuration) {
    let fields: string | undefined;
    
    return {
        withFields: (f: string) => {
            fields = f;
        },
        /**
         * Adds tags to a room and returns the room with all its tags. All rooms of the portal share one set of tags. The  call creates each name that the portal does not have yet. Requires the room manager role in the room, or a  DocSpace admin. Other callers get 403. An archived room also returns 403. The call changes data, and you can  repeat it with the same body. It keeps the tags that the room already has. An empty list changes nothing. A  tag has no ID, so the call finds it by name. To list the existing names, use `GET api/2.0/files/tags`. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404. To  remove tags from a room, use `DELETE api/2.0/files/rooms/{id}/tags`. The tags then stay in the portal.
         * @summary Attach tags to a room
         * @param {number | string} id The room whose tags are changed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {BatchTagsRequestDto} [batchTagsRequestDto] The names to attach or to detach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addRoomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-room-tags/
         */
        addRoomTags: async (id: number | string, batchTagsRequestDto?: BatchTagsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('addRoomTags', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/tags`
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
            localVarRequestOptions.data = serializeDataIfNeeded(batchTagsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that moves a room to the Archive section, and returns the job record. Members can still  read an archived room. Only deleting or unarchiving the room changes it. No one can create, rename, or edit  files in it, or change its settings, tags, logo, or links. Requires the room manager role in the room. Other  callers get 403. A DocSpace admin without an invitation also gets 403. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. You can repeat the call on an archived room. The `deleteAfter`  field sets only how long the finished record stays. A room of the AI hub section cannot be archived and returns  403. To remove one, use `DELETE api/2.0/files/rooms/{id}`. A folder that is not a room also returns 403.  A room with a file that is locked or being edited also returns 403. If the room does not exist or is a room  template, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400. To restore the room, use `PUT api/2.0/files/rooms/{id}/unarchive`.  Raises the `room.archived` webhook once the queued operation moves the room to the archive, for an AI agent as well.
         * @summary Archive a room
         * @param {number | string} id The room to move, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {ArchiveRoomRequest} [archiveRoomRequest] The body of the request. It carries only the lifetime of the job record, so an empty object is a normal  request.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for archiveRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/archive-room/
         */
        archiveRoom: async (id: number | string, archiveRoomRequest?: ArchiveRoomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('archiveRoom', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/archive`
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
            localVarRequestOptions.data = serializeDataIfNeeded(archiveRoomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the cover image and the background color of a room, and returns the room. You can send either field  alone. An empty `cover` removes the cover, and an empty `color` restores the default. An empty body changes  nothing. The room shows its cover only while it has no logo. A logo from `POST api/2.0/files/rooms/{id}/logo`  hides the cover but keeps it. Requires the room manager role in the room. Other callers get 403. An archived  room also returns 403. The call changes data, and you can repeat it with the same body. The cover stays after  archiving and unarchiving. The call returns 400 for an unknown `cover` or an invalid `color`. If the room does  not exist or was deleted, the call returns 404.  Raises the `room.updated` webhook when the color or the cover changes. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Change the room cover
         * @param {number | string} id The room to change, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {CoverRequestDto} coverRequestDto The cover and the colour to apply. Either half may be sent on its own, and an empty object leaves the room as  it is.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeRoomCover operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-room-cover/
         */
        changeRoomCover: async (id: number | string, coverRequestDto: CoverRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('changeRoomCover', 'id', id)
            // verify required parameter 'coverRequestDto' is not null or undefined
            assertParamExists('changeRoomCover', 'coverRequestDto', coverRequestDto)

            const localVarPath = `/api/2.0/files/rooms/{id}/cover`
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
            localVarRequestOptions.data = serializeDataIfNeeded(coverRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a room in the Rooms section and returns it. The call creates an Instructions room, a Knowledge room, or  an AI project in the AI rooms section instead. You cannot change `roomType` after this call. Requires a DocSpace  admin or a room admin. Other callers get 403. At the room limit or on a restricted tariff, a user or a guest  gets 402. It comes instead of the 403 for the user type, not of the other 403s. For AI rooms, the AI agent limit  applies instead. The call changes data. Do not repeat it. Each call creates another room. A repeat with the same  `logo` returns 404 but still creates a room. That room has no logo, tags, or primary external link. The call  adds the tag names that the portal does not have yet. A public room and a form filling room get a primary  external link. To invite members, use `PUT api/2.0/files/rooms/{id}/share` after this call. The call returns 400  if `title` is blank, `cover` is unknown, or `share` is not empty. It also returns 400 if `private` is set  together with `indexing`, a lifetime, or a watermark. A private public room, form filling room, or AI agent also  returns 400. Nothing is created then. A room of the AI rooms section also returns 400 with settings that do not  apply to its type. The call returns 402 if the portal reached the room limit of its plan. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. AI rooms count toward the AI  agent limit instead. A logo that does not fit into the storage quota also returns 402. The call returns 403 if  `quota` is set while room quotas are turned off, or is over the portal limit. For AI rooms, the AI agent quota  decides. It also returns 403 for a public room while the portal forbids external sharing. A private room also  returns 403 if the caller has no encryption keys. It also returns 403 while the end-to-end encrypted rooms app  is off. A Knowledge room returns 403 while vectorization is turned off. An AI project returns 403 while the  portal has no AI service and no AI provider. It also returns 403 while AI features are turned off. If  `logo.tmpFile` names no uploaded picture, or one already used, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`, `AiProjectRoom`, `InstructionsRoom` or `KnowledgeRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom` or `AiProjectRoom`. Raises the `skillSet.created` webhook instead when `roomType` is `InstructionsRoom`. Raises the `knowledgeBase.created` webhook instead when `roomType` is `KnowledgeRoom`.
         * @summary Create a room
         * @param {CreateRoomRequestDto} [createRoomRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room/
         */
        createRoom: async (createRoomRequestDto?: CreateRoomRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createRoomRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that creates a room in the Rooms section from a room template. Requires read access to the template  and the right to create rooms. Other callers get 403. A user or a guest cannot create rooms. The call queues  work and returns the progress record of the job. The room does not exist yet when the response arrives. Repeat  `GET api/2.0/files/rooms/fromtemplate/status` until `isCompleted` is true. Then take `roomId` from it. A  non-empty `error` means that the job failed. The job fails if the template is a public room while the portal  forbids external sharing. It also fails if the portal reached the room limit of its plan. The same holds if the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The portal keeps one job record per  account. Starting a new job deletes the record of a finished one. Wait for the running job to end before you  start the next one. Settings that the body leaves out come from the template. With `copyLogo`, the call ignores  `logo`. The call returns 400 if `title` is blank or `private` is true. No private room is made from a template.  It returns 403 if `quota` is set while the quota for this kind of room is turned off. If no room template has  the `templateId`, the call returns 404.  Raises the `room.created` webhook once the queued operation builds the room. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for a room built from an AI agent template. Raises the `agent.updated` webhook instead for such a room with `quota`.
         * @summary Create a room from the template
         * @param {CreateRoomFromTemplateDto} [createRoomFromTemplateDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomFromTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-from-template/
         */
        createRoomFromTemplate: async (createRoomFromTemplateDto?: CreateRoomFromTemplateDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/fromtemplate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createRoomFromTemplateDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets an uploaded image as the room logo, and returns the room with the URLs of four logo sizes. First,  upload the image with `POST api/2.0/files/logos`. Then pass the returned path in `tmpFile`. An empty `tmpFile`  changes nothing. Use `x`, `y`, `width`, and `height` to crop the image. A position without a size returns 400,  but a size without a position works. The logo hides the cover of the room. If you delete the logo, the room  shows the cover again. Requires the room manager role in the room. Other callers get 403. An archived room  also returns 403. The call changes data. The portal deletes the uploaded image after this call, so a repeated  call returns 404. A path that another account uploaded returns 403. The call returns 400 for a crop outside  the image or a value out of range. If the logo does not fit the portal storage quota, the call returns 402. If  the room does not exist, the call returns 404.  Raises the `room.updated` webhook when a logo is given in `tmpFile`. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Set the room logo
         * @param {number | string} id The room the logo is set on.
         * @param {LogoRequest} logoRequest The uploaded picture and the piece of it to use.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-logo/
         */
        createRoomLogo: async (id: number | string, logoRequest: LogoRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('createRoomLogo', 'id', id)
            // verify required parameter 'logoRequest' is not null or undefined
            assertParamExists('createRoomLogo', 'logoRequest', logoRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/logo`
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
            localVarRequestOptions.data = serializeDataIfNeeded(logoRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a custom room tag in the portal catalog and returns its name. The tag belongs to the portal, not to the  caller. Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data. If a tag with  this name exists, the call returns that tag and creates nothing. So you can repeat it with the same body. Use  the returned name in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag calls. To attach the  tag to a room, use `PUT api/2.0/files/rooms/{id}/tags`. That call also creates a missing tag. To read the  catalog, use `GET api/2.0/files/tags`. The call returns 400 if the name is missing, empty, has only spaces, or  is too long.
         * @summary Create a room tag
         * @param {CreateTagRequestDto} [createTagRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-tag/
         */
        createRoomTag: async (createTagRequestDto?: CreateTagRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/tags`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createTagRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that creates a room template from a room, and returns the job state. The portal saves the template  in the Templates section. The template takes the type, indexing, storage limit, lifetime, download, and  watermark settings of the room. The job copies the files and ordinary subfolders of the room, but not its  service subfolders. Requires room manager access to the source room. Other callers get 403, even a DocSpace  admin. The call queues work. Poll `GET api/2.0/files/roomtemplate/status` until `isCompleted` is true, then read  `templateId`. While a job of the caller runs, a repeated call starts nothing and returns its state. After the  job ends, a repeated call creates another template. If `public` is true, the call ignores `share` and `groups`  and shares the template with everyone. If `copyLogo` is true, the call ignores `logo`. If `roomId` is not a  room of the Rooms section, the call returns 404. The call returns 403 if the room is archived or private. It  also returns 403 if `quota` is set while room quotas are turned off. The call returns 400 if `roomId` is  missing, `title` is empty, or a value breaks its limits.  Raises the `room.created` webhook for the new template, once the queued operation builds it. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for an AI agent template. Raises the `agent.updated` webhook instead for an AI agent template with `quota`.
         * @summary Create a room template
         * @param {RoomTemplateDto} [roomTemplateDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-template/
         */
        createRoomTemplate: async (roomTemplateDto?: RoomTemplateDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/roomtemplate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(roomTemplateDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a room in the Rooms section from a folder of a connected third-party storage account. The files of the  room stay in that storage. First, connect the storage account for rooms with `POST api/2.0/files/thirdparty`.  Requires a DocSpace admin or a room admin who connected this storage account. Other callers get 403. The call  changes data. One storage account backs only one room. So a repeated call returns 403. With `createAsNewFolder`,  the room is a new subfolder named after `title`. Otherwise the folder from the path becomes the room, and the  call ignores `tags` and `logo`. The call ignores `indexing` and `denyDownload` in both modes. A public room and  a form filling room get a primary external link. To read it, use `GET api/2.0/files/rooms/{id}/link`. The call  returns 400 if the storage account is not connected. It returns 402 if the portal reached the room limit of its  plan. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It  returns 403 if the storage account was not connected for rooms. It also returns 403 for a public room while the  portal forbids external sharing. A room type of the AI rooms section also returns 403. With `createAsNewFolder`,  a subfolder that cannot be created also returns 403. If a storage other than SharePoint is full, the call can  return 400 instead. The user has to free up space there first. If `id` is not a folder of a connected storage  account, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom`.
         * @summary Create a third-party room
         * @param {string} id The identifier of the folder in the connected third-party storage that becomes the room, or receives it as a  subfolder. Folder identifiers of a connected account are strings and are returned by the folder listings of  that account.
         * @param {CreateThirdPartyRoomRequest} createThirdPartyRoomRequest The settings of the room to be created out of the folder.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-third-party/
         */
        createRoomThirdParty: async (id: string, createThirdPartyRoomRequest: CreateThirdPartyRoomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('createRoomThirdParty', 'id', id)
            // verify required parameter 'createThirdPartyRoomRequest' is not null or undefined
            assertParamExists('createRoomThirdParty', 'createThirdPartyRoomRequest', createThirdPartyRoomRequest)

            const localVarPath = `/api/2.0/files/rooms/thirdparty/{id}`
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
            localVarRequestOptions.data = serializeDataIfNeeded(createThirdPartyRoomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes custom room tags from the portal catalog and removes them from every room. The rooms and their content  stay. Requires a DocSpace admin. Other callers get 403. A room admin can create tags but also gets 403 here. The  call cannot be undone. Creating the name again with `POST api/2.0/files/tags` restores the tag but not its  rooms. The call matches names, ignoring case on MySQL, and skips names that are not in the catalog. An empty  list changes nothing. So a success does not prove that a tag was deleted, and you can repeat the call. To check  a tag first, use `GET api/2.0/files/tags/{tagName}/haslinks`. The response has no body. To remove a tag from one  room only, use `DELETE api/2.0/files/rooms/{id}/tags`. The call returns 400 if `names` is missing, or a name is  empty, has only spaces, or is too long.
         * @summary Delete the custom room tags
         * @param {BatchTagsRequestDto} [batchTagsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteCustomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-custom-tags/
         */
        deleteCustomTags: async (batchTagsRequestDto?: BatchTagsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/tags`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(batchTagsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that deletes a room with all its contents, and returns the job record. The job does  not move the room to Trash, so the deletion cannot be undone. An archived room is deleted the same way. Requires the right  to delete the room. Other callers get 403. The call checks the right before it queues the job. The job checks  it again, so read the `error` of the finished job. Repeat `GET api/2.0/files/fileops` until `finished` is  true. You can also read the record by its `id`. The portal keeps the record until you read it once after the  job ends. The job ignores `deleteAfter` in the body. If the room does not exist, the call returns 404. A repeat  after the job ends also returns 404. A repeat while the job runs queues a second job. If a string `id` points to  a storage account that is not connected, the call returns 400.  Raises the `room.deleted` webhook once the queued operation deletes the room. Raises the `agent.deleted` webhook instead when the room is an AI agent. Raises the `skillSet.deleted` webhook instead when the room is a skill set. Raises the `knowledgeBase.deleted` webhook instead when the room is a knowledge base.
         * @summary Remove a room
         * @param {number | string} id The room to delete, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {DeleteRoomRequest} deleteRoomRequest The body of the request. It is required even though the deletion does not depend on what it holds.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room/
         */
        deleteRoom: async (id: number | string, deleteRoomRequest: DeleteRoomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('deleteRoom', 'id', id)
            // verify required parameter 'deleteRoomRequest' is not null or undefined
            assertParamExists('deleteRoom', 'deleteRoomRequest', deleteRoomRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}`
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
            localVarRequestOptions.data = serializeDataIfNeeded(deleteRoomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes the logo of a room and returns the room with empty logo URLs. The room then shows its cover and color  again. To change the cover, use `POST api/2.0/files/rooms/{id}/cover`. The call changes nothing else in the  room. Requires the room manager role in the room. Other callers get 403. An editor of the room also gets 403.  An archived room also returns 403. The call changes data, and you can repeat it. A room without a logo  returns 200. If the room does not exist or was deleted, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400. To set a new logo, use  `POST api/2.0/files/logos`, then `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook when the room had a logo. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Remove a room logo
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-logo/
         */
        deleteRoomLogo: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('deleteRoomLogo', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/logo`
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
         * Removes tags from a room and returns the room with its other tags. The tags stay in the portal and on other  rooms, even a tag that has no rooms left. To delete a tag from the portal, use `DELETE api/2.0/files/tags`.  Requires the room manager role in the room, or a DocSpace admin. Other callers get 403. An archived room also  returns 403. The call changes data, and you can repeat it with the same body. It skips names that the portal  or the room does not have. So check the returned tags to see what changed. An empty list changes nothing. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404.
         * @summary Detach tags from a room
         * @param {number | string} id The room whose tags are changed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {BatchTagsRequestDto} [batchTagsRequestDto] The names to attach or to detach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRoomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-tags/
         */
        deleteRoomTags: async (id: number | string, batchTagsRequestDto?: BatchTagsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('deleteRoomTags', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/tags`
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
            localVarRequestOptions.data = serializeDataIfNeeded(batchTagsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the record of the job that exports form data of a form filling room to the external database. Requires  editing access to a form filling room. Other callers get 403. Any other room also returns 403. The call is  read-only. This is the call to poll after `POST api/2.0/files/rooms/{id}/externaldbsync`. Repeat it until  `isCompleted` is true. Then read the result of each form in `forms`. The body is empty if the room has no job.  The record belongs to the room, so every member with editing access sees the same job. If the room does not  exist, the call returns 404.
         * @summary Get external DB sync status
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getExternalDbSyncStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-external-db-sync-status/
         */
        getExternalDbSyncStatus: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getExternalDbSyncStatus', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/externaldbsync`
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
         * Returns the files of a room that are new for the caller, grouped by the day of the last change. The newest  day comes first, and in each day the newest file comes first. The list has only files, including files in  subfolders at any depth. A new folder is not an entry. Changes of the caller are never new for the caller. A  deleted file leaves the list. Requires read access to the room. Other callers get 403. The call is read-only  and keeps the new-item marks. Opening the room with `GET api/2.0/files/rooms/{id}` clears them, so call this  one first. An empty array means that nothing is new. A folder in Trash returns 403. If the room does not  exist or was deleted, the call returns 404. If a string `id` points to a storage account that is not  connected, the call returns 400. To read the new items of all rooms, use `GET api/2.0/files/rooms/news`.
         * @summary Get new items in a room
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getNewRoomItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-new-room-items/
         */
        getNewRoomItems: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getNewRoomItems', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/news`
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
         * Returns whether a room template is shared with everyone. If `true`, the Everyone group has read access. Then any  user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`. If `false`, only  the owner of the template and the users it is shared with can use it. Requires read access to the template.  Other callers get 403, even a DocSpace admin. The user types user and guest always get 403. The call is  read-only. It returns 404 if `id` is an ordinary room, a deleted template, or unknown. If `id` is less than 1,  the call returns 400. To change the setting, use `PUT api/2.0/files/roomtemplate/public`.
         * @summary Get room template public access
         * @param {number} id The identifier of the room template. Take it from `templateId` of `GET api/2.0/files/roomtemplate/status`, or  from the folder list of `GET api/2.0/files/rooms` called with `searchArea` set to 4; an identifier of an  ordinary room is not accepted.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPublicSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-public-settings/
         */
        getPublicSettings: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getPublicSettings', 'id', id)

            const localVarPath = `/api/2.0/files/roomtemplate/{id}/public`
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
         * Returns one page of the root folder of an Instructions room. Its Markdown files are the skills of the AI chat.  The response has the same shape as `GET api/2.0/files/{folderId}`. Requires read access to the room. Other  callers get 403. The call is read-only. To find Instructions rooms, use the `withAiFolder` filter of  `GET api/2.0/files/rooms`. The call returns 404 if the room does not exist or is not an Instructions room. It  returns 400 if `count` is out of range or `startIndex` is negative.
         * @summary Get the skills folder of an Instructions room
         * @param {number} id The Instructions room whose skills are listed, named by the identifier that `GET api/2.0/files/rooms` reports  for it.
         * @param {FilterType} [filterType] Narrows the listing to a single kind of entry, such as documents, spreadsheets or images. Omit it to list every  kind the folder holds.
         * @param {number} [count] The size of one page of the listing. Pair it with `startIndex` to walk through the result, and compare the two  with `total` in the response to see when the last page has been read.
         * @param {number} [startIndex] The number of matching entries to skip before the returned page begins; add `count` to it to ask for the next  page.
         * @param {string} [sortBy] The name of the field the entries are ordered by, matched case-insensitively against the file sort fields,  such as `DateAndTime`, `AZ`, `Size` or `Type`.
         * @param {SortOrder} [sortOrder] The direction in which the `sortBy` field is ordered.
         * @param {string} [filterValue] The search string the listing is filtered by: it is matched as a substring of entry titles. Omit it to list  the folder unfiltered.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomAiFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-ai-folder/
         */
        getRoomAiFolder: async (id: number, filterType?: FilterType, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomAiFolder', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/ai`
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

            if (filterType !== undefined) {
                localVarQueryParameter['filterType'] = filterType;
            }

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
         * Returns the built-in cover images for rooms. Each entry has the ID for `POST api/2.0/files/rooms/{id}/cover` and  the image as vector markup. The list is the same for all portals, rooms, accounts, and languages. The IDs do  not change, so you can store them. The images can change between product versions. Any signed-in user can  call it. A guest who has nothing shared on the portal gets 403. The call is read-only. Only the IDs of this  list are valid covers when you create or change a room.
         * @summary Get room cover gallery
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomCovers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-covers/
         */
        getRoomCovers: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/covers`;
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
         * Returns the progress of the job that `POST api/2.0/files/rooms/fromtemplate` started for your account. Any  signed-in user can call it. The call shows only the job of your own account. The call is read-only. This is  the call to poll. Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}`  to read the room. The record stays after the job ends, until you start the next job. The body is empty if  your account has no record. It is also empty if the portal cannot read the job queue. So an empty body does  not prove that no job was started.
         * @summary Get the room creation progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-creating-status/
         */
        getRoomCreatingStatus: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/fromtemplate/status`;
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
         * Returns the room index export job of the caller, started with `POST api/2.0/files/rooms/{id}/indexexport`.  Each account has at most one job, whatever room it exports. Any signed-in user can call it. The call is  read-only. This is the call to poll. Repeat it until `isCompleted` is true. The `isCompleted` field is also true  for a failed or cancelled job. So read `status` for the result and `error` for the message. The `percentage`  field changes in large steps and does not show the remaining time. After a successful export, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to the spreadsheet in the My documents section of the caller. If the  account has no job or cancelled it, the response body is null. The job stays after completion until the next  export replaces it.
         * @summary Get the room index export
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-index-export/
         */
        getRoomIndexExport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/indexexport`;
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
         * Returns one room with its settings and the access level of the caller. Requires read access to the room. Other  callers get 403. A DocSpace admin can read any room without an invitation, except a private room. An anonymous  caller needs a valid external link to the room. Without one, the call returns 401. The call is read-only, except  for the new-item marks. It clears the marks of the caller in this room, so `newForMe` becomes 0. To read the new  items first, use `GET api/2.0/files/rooms/{id}/news`. The call also returns archived rooms. Their root section,  not a flag, shows that they are archived. The call returns 404 for a deleted or unknown room, or a room in a  section the caller cannot see. If a string `id` points to a storage account that is not connected, the call  returns 400. To find room IDs, use `GET api/2.0/files/rooms`.
         * @summary Get room information
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-info/
         */
        getRoomInfo: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomInfo', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}`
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
         * Returns the links of a room. If `type` is set, the list has only links of this type. Otherwise, it has  invitation and external links together. Each entry has the address, title, access, expiration, and the flag of the primary external link.  Invitation links also show how many uses are left. Public and form-filling rooms get an external link when  they are created. So an empty list there means that the link was revoked. Other rooms start with no links.  Collaboration and virtual data rooms can have only an invitation link. Requires read access to the room.  Other callers get 403. A member without the right to see the links gets an empty list. The call is  read-only. It returns at most the first 100 links and ignores paging parameters. The count in the response is  the number of entries sent. If the room does not exist, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400.
         * @summary Get the room links
         * @param {number | string} id The room whose links are listed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {LinkType} [type] Narrows the answer to one kind of link: invitation links, which turn whoever opens them into a member, or  external links, which open the room without an account. Leaving it out returns both kinds together.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-links/
         */
        getRoomLinks: async (id: number | string, type?: LinkType, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomLinks', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/links`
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
         * Returns one page of the members of a room with their access. The list starts with the owner, then room  managers, groups, other members, guests, and pending invitations. Use `filterType` to select what the call  lists. By default, it lists accounts and groups, without links. To read the links, use  `GET api/2.0/files/rooms/{id}/links`. Use `filterValue` to match the display name. A pending invitation  matches by its email. Requires read access to the room. Other callers get 403. A DocSpace admin can read the  list of any room. The call is read-only. Use `startIndex` and `count` to page through the list. The order  stays the same between calls. The response headers carry the total. To list links here, the caller needs the  right to see the links. Without it, the call returns an empty page. A `count` out of range returns 400. If the  room does not exist, the call returns 404.
         * @summary Get the room access rights
         * @param {number | string} id The room whose access list is read, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {ShareFilterType} [filterType] What kind of access entries to list. The default covers accounts and groups and leaves the sharing links of  the room out; those are read with `GET api/2.0/files/rooms/{id}/links`.
         * @param {number} [count] How many entries to return in one answer. The total number of matching entries comes back in the response  headers, so it is what tells the caller whether another page is needed.
         * @param {number} [startIndex] How many matching entries to skip before the page starts. Together with the page size it walks the list, which  is ordered by role and then by name and is therefore stable between calls.
         * @param {string} [filterValue] Keeps only the entries whose displayed name contains this text. An invitation that has not been accepted yet  is listed under the email address it was sent to, so that is what has to be searched for.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-security-info/
         */
        getRoomSecurityInfo: async (id: number | string, filterType?: ShareFilterType, count?: number, startIndex?: number, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomSecurityInfo', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/share`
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

            if (filterType !== undefined) {
                localVarQueryParameter['filterType'] = filterType;
            }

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
         * Returns the names of the custom room tags that the caller can see, as an array of strings. Any signed-in user  can call it. A DocSpace admin gets the whole catalog, including tags that no room has. Any other caller gets  only the tags of the active rooms that it can see, without repeats. So an empty list  means that the caller sees no tagged room. The call is read-only. The list has no total, so a page shorter than  `count` is the last one. Use these names in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag  calls. To create a tag, use `POST api/2.0/files/tags`. To check whether a tag is in use, use  `GET api/2.0/files/tags/{tagName}/haslinks`. The call returns 400 if `count` or `startIndex` is out of range.
         * @summary Get available room tags
         * @param {number} [count] How many tag names one page may carry. The answer reports no total, so a page shorter than this is the sign  that the list is exhausted.
         * @param {number} [startIndex] How many tag names to skip before the page begins. Raise it by the number of names already received to read  the next page.
         * @param {string} [filterValue] Keeps only the tag names that contain this text, ignoring case. It is a substring match, so a fragment from  the middle of a name is enough.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomTagsInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-tags-info/
         */
        getRoomTagsInfo: async (count?: number, startIndex?: number, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/tags`;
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
         * Returns the state of the room template job that the caller started with `POST api/2.0/files/roomtemplate`. Any  signed-in user can call it. The call is read-only and reports only the jobs of the caller. If the caller has  started none, the call returns no status object. This is the call to poll. Repeat it until `isCompleted` is  true, then read `templateId`. Use `isCompleted`, not `progress`, as the end signal. After the job ends, the call  returns the same state until the caller starts another job.
         * @summary Get room template creation status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomTemplateCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-template-creating-status/
         */
        getRoomTemplateCreatingStatus: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/roomtemplate/status`;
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
         * Returns one page of the rooms of a portal section. The `searchArea` parameter picks the section, by default the  active rooms. The other parameters filter the rooms by type, title, tags, member, owner, storage, quota,  privacy, and metadata. A room must match all filters. Any signed-in user can call it. If the caller cannot read  the section, the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace  admin sees all rooms but the private rooms they are not in. While the encrypted rooms app is off, the list has  no private room. So an empty list means that the caller sees no matching room. The call is read-only, except  that it stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved.  Without `sortBy`, the call uses the stored order. The rooms come in `folders`, and `files` stays empty. The  `current` field describes the section, and `total` counts all matching rooms before paging. To read one room,  use `GET api/2.0/files/rooms/{id}`. The call returns 400 if `tags` is not a JSON array, `sortBy` is unknown, or  the metadata filter is invalid.
         * @summary Get rooms
         * @param {Array<RoomType>} [type] Keeps only the rooms of the listed kinds. Repeat the parameter to pass more than one value; they are combined  with OR, and omitting it returns the rooms of every kind.
         * @param {string} [subjectId] Keeps only the rooms this account or group has access to, which is how the rooms of one member are listed. The  identifier comes from the portal people and group listings, and the exclude flag turns the filter into its  opposite.
         * @param {string} [subjectOwnerId] Keeps only the rooms created by this account, regardless of who else was invited to them. The identifier comes  from the portal people listing, and the exclude flag turns the filter into its opposite.
         * @param {SearchArea} [searchArea] The section to list. Every section is a separate root and a room belongs to exactly one of them at a time, so  archiving a room moves it out of the active section. The default is the active section, which leaves the  form-filling rooms to their own value.
         * @param {boolean} [withoutTags] When true, keeps only the rooms that carry no tag at all, which is the complement of the tag filter. When  false or omitted, tags play no part in the selection.
         * @param {string} [tags] A JSON array of tag names serialized into a single query value, for example [Important,Legal]. A room  matches when it carries any one of them. Take the names from `GET api/2.0/files/tags`; a name that is not in  the catalog simply matches nothing.
         * @param {boolean} [excludeSubject] Inverts the two subject filters: when true, the rooms of the named account are the ones left out of the answer  instead of the only ones kept. It does nothing on its own.
         * @param {ProviderFilter} [provider] Keeps only the rooms whose content lives in the named third-party service, for portals where rooms may be  connected to external storage. The default keeps rooms of every origin.
         * @param {QuotaFilter} [quotaFilter] Splits the rooms by whether a storage quota was set on the room itself or it follows the portal default, which  is how rooms with a custom limit are found.
         * @param {StorageFilter} [storageFilter] Splits the rooms by where their content is stored, in the portal itself or in a connected third-party account.  It is the coarse form of the provider filter.
         * @param {RoomPrivacyFilter} [privacyFilter] Splits the rooms by whether they are private, that is encrypted rooms whose content the portal cannot read.  Omitting it returns both kinds, except in the active rooms, which leave private rooms out.
         * @param {boolean} [withAiFolder] Keeps only the rooms that provide skills to the AI chat: Instructions rooms, whose Markdown files are read  with `GET api/2.0/files/rooms/{id}/ai`. Omitting it returns rooms of every type.
         * @param {number} [count] How many rooms one page may carry. Ask for the next page by raising the start index by the number of rooms  already received.
         * @param {number} [startIndex] How many matching rooms to skip before the page begins. Page through the answer until the skip plus the rooms  received reaches the total it reports.
         * @param {string} [sortBy] The field to order the rooms by, named as in the file listings: `AZ` for the title, `DateAndTime` for the last  change, `DateAndTimeCreation`, `Author`, `Size`, `Type`, `RoomType`, `Tags`, `UsedSpace`, `LastOpened`. The  name is matched ignoring case, an unknown one is rejected rather than ignored, and the accepted one, other  than `CustomOrder`, also becomes this account\'s stored order.
         * @param {SortOrder} [sortOrder] The direction of the order chosen by the sort field. It has no effect when no sort field is given and the  stored order of the account is used.
         * @param {string} [filterValue] Keeps only the rooms whose title contains this text, ignoring case. It is a substring match over the title  alone: room content and tags are not searched.
         * @param {number} [groupId] Keeps only the rooms that belong to this room group. The identifier comes from `GET api/2.0/files/group`; the  groups of portal members are a different concept and their identifiers do not match here.
         * @param {number} [metadataTemplateId] The ID of the metadata template the entries must be assigned to. On its own it narrows the listing to the entries  carrying the template; together with the metadata filters it also pins the template the filtered fields belong to.
         * @param {string} [metadataFilters] The URL-encoded JSON array of the metadata filter conditions,  e.g. [{fieldId:1,op:contains,value:ACME},{fieldId:2,op:range,from:2026-01-01,to:2026-06-30},{fieldId:3,op:in,optionIds:[...]}].  A string field takes eq (the whole value) or contains (a part of it); a number or a date field takes range with inclusive bounds,  or gt, gte, lt, lte with the single bound in value; a choice field takes in. A date-only bound covers the whole day,  so to:2026-06-30 includes the values stored on 30 June and gt:2026-06-30 starts after it.  A custom field is addressed by its name instead of the fieldId: {name:Client,op:eq,value:ACME}.  The same filter is taken as a typed request body by POST api/2.0/files/rooms/search.
         * @param {boolean} [includeHiddenMetadata] Whether the text search, and the metadataMatches it reports, also look at the values of the hidden metadata  templates (created with visible false for the metadata a service keeps for itself, which the web client never  shows). False, the default, leaves them out, so an entry is not found by such a value; true takes them in.  metadataTemplateId and metadataFilters are not concerned: a hidden template or field named there is searched  either way.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-folder/
         */
        getRoomsFolder: async (type?: Array<RoomType>, subjectId?: string, subjectOwnerId?: string, searchArea?: SearchArea, withoutTags?: boolean, tags?: string, excludeSubject?: boolean, provider?: ProviderFilter, quotaFilter?: QuotaFilter, storageFilter?: StorageFilter, privacyFilter?: RoomPrivacyFilter, withAiFolder?: boolean, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, groupId?: number, metadataTemplateId?: number, metadataFilters?: string, includeHiddenMetadata?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms`;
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

            if (type) {
                localVarQueryParameter['type'] = type;
            }

            if (subjectId !== undefined) {
                localVarQueryParameter['subjectId'] = subjectId;
            }

            if (subjectOwnerId !== undefined) {
                localVarQueryParameter['subjectOwnerId'] = subjectOwnerId;
            }

            if (searchArea !== undefined) {
                localVarQueryParameter['searchArea'] = searchArea;
            }

            if (withoutTags !== undefined) {
                localVarQueryParameter['withoutTags'] = withoutTags;
            }

            if (tags !== undefined) {
                localVarQueryParameter['tags'] = tags;
            }

            if (excludeSubject !== undefined) {
                localVarQueryParameter['excludeSubject'] = excludeSubject;
            }

            if (provider !== undefined) {
                localVarQueryParameter['provider'] = provider;
            }

            if (quotaFilter !== undefined) {
                localVarQueryParameter['quotaFilter'] = quotaFilter;
            }

            if (storageFilter !== undefined) {
                localVarQueryParameter['storageFilter'] = storageFilter;
            }

            if (privacyFilter !== undefined) {
                localVarQueryParameter['privacyFilter'] = privacyFilter;
            }

            if (withAiFolder !== undefined) {
                localVarQueryParameter['withAiFolder'] = withAiFolder;
            }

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

            if (groupId !== undefined) {
                localVarQueryParameter['groupId'] = groupId;
            }

            if (metadataTemplateId !== undefined) {
                localVarQueryParameter['metadataTemplateId'] = metadataTemplateId;
            }

            if (metadataFilters !== undefined) {
                localVarQueryParameter['metadataFilters'] = metadataFilters;
            }

            if (includeHiddenMetadata !== undefined) {
                localVarQueryParameter['includeHiddenMetadata'] = includeHiddenMetadata;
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
         * Returns the items marked as new for the caller in all active rooms. The list is grouped by the day of the  change, then by room. Any signed-in user can call it. An item is new when another user creates or changes it in  a room that the caller has opened. So the list never has the caller\'s own changes. The list has only files,  including files in subfolders at any depth. A new subfolder is not an item. Days come newest first. Inside a  day, rooms and files follow the same order by change time. The call is read-only and does not clear the marks.  Opening the room with `GET api/2.0/files/rooms/{id}` clears them. An empty array means that the caller has  nothing new. To get the new items of one room, use `GET api/2.0/files/rooms/{id}/news`.
         * @summary Get new items in all rooms
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsNewItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-new-items/
         */
        getRoomsNewItems: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/news`;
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
         * Returns the primary external link of a room, the address for people outside the portal. Public and form-filling  rooms get this link when they are created. If the room has no primary link yet, the call creates one. Requires  read access to the room. Other callers get 403. To create the link, the caller also needs the right to manage  the links of the room. Without it, the call returns 403. The call is read-only, except when it creates the link.  A repeated call returns the same link. An archived public room still returns its link to room managers. Other  members get 403. The entry is the same as in `GET api/2.0/files/rooms/{id}/links`, with the primary flag set. It  includes the request token that must go with the address. The call also returns 403 if the room type takes no  external links. An admin rule that allows external links only in public rooms also returns 403. If the link was  revoked, the call returns 404 and creates no new link. If the room does not exist, the call also returns 404. If  a string `id` points to a storage account that is not connected, the call returns 400. For a private room, the  call returns 403 and creates no link.
         * @summary Get the room primary external link
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsPrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-primary-external-link/
         */
        getRoomsPrimaryExternalLink: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getRoomsPrimaryExternalLink', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/link`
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
         * Returns whether any room still has the named tag. Run it before you delete the tag from the catalog. Requires a  DocSpace admin. Other callers get 403. The call is read-only. It returns `true` if at least one active or  archived room has the tag. Then `DELETE api/2.0/files/tags` would remove the tag from those rooms. After you  remove the tag from its last room, the call returns `false`. If the last room with the tag is deleted, the  portal deletes the tag too. Then the call returns 404. Send the name in the path and also as the `tagName` query  parameter. The call reads only the query value. On MySQL, the name match ignores case. If no tag has this name,  or the query has no `tagName`, the call returns 404.
         * @summary Check room tag usage
         * @param {string} tagName2 The tag being checked. Send the same value as the `tagName` query parameter, which is the one the handler reads.
         * @param {string} [tagName] The tag to check, spelled exactly as it is stored in the catalog. This query value is the one the handler  reads, so the path segment of the same name has to repeat it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hasTagLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/has-tag-links/
         */
        hasTagLinks: async (tagName2: string, tagName?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'tagName2' is not null or undefined
            assertParamExists('hasTagLinks', 'tagName2', tagName2)

            const localVarPath = `/api/2.0/files/tags/{tagName}/haslinks`
                .replace(`{${"tagName"}}`, encodeURIComponent(String(tagName2)));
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

            if (tagName !== undefined) {
                localVarQueryParameter['tagName'] = tagName;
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
         * Pins a room to the top of the room list of the caller, and returns the room. Other members do not see the pin.  Pinned rooms stay above other rooms with any sort or filter. Their order among themselves stays the same.  Archiving removes the pin, so pin an unarchived room again. Requires read access to the room. Other callers  get 403. A guest and a DocSpace admin without an invitation can also pin it. The call changes data, and you can  repeat it. By default, an account can pin up to 10 rooms. AI agents and AI rooms have their own limits. Over  the limit, the call returns 403. To free a place, use `PUT api/2.0/files/rooms/{id}/unpin`. An archived room  or a folder that is not a room also returns 403. If the room does not exist, the call returns 404. If a  string `id` points to a storage account that is not connected, the call returns 400.
         * @summary Pin a room
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for pinRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/pin-room/
         */
        pinRoom: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('pinRoom', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/pin`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Renumbers the items directly in a room from 1, without gaps or repeats, and returns the room. The items keep  their order. The call moves, renames, copies, or deletes nothing. Files and folders share one sequence. The  call does not change the numbers inside subfolders. The call is meant for rooms with `indexing` turned on,  where lists follow this order. A room without indexing also accepts it. Requires the room manager role in the  room. Other callers get 403. An archived room also returns 403. The call changes data, and you can repeat it.  A second call changes nothing. If the room does not exist or was deleted, the call returns 404. If a string  `id` points to a storage account that is not connected, the call returns 400.
         * @summary Reorder room contents
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for reorderRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reorder-room/
         */
        reorderRoom: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('reorderRoom', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/reorder`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sends the room invitation email again to invited members. If `resendAll` is true, the call sends it to every  pending invitation of the room and ignores `usersIds`. Otherwise, it sends it only to the accounts in  `usersIds`. The call skips accounts that are not room members or that the caller cannot see. If `resendAll` is  false and `usersIds` is empty, the call does nothing. So a 200 does not prove that an email was sent. Requires  the room manager role in the room. Other callers get 403. An archived room also returns 403. The call changes no  data. Do not repeat it. By default, a member who got this invitation in the last 10 minutes gets no new email.  After that, each call sends the email again. The link in the earlier email stays valid. The response has no  body. A body that cannot be read returns 400. If the room does not exist or is a room template, the call returns  404.
         * @summary Resend the room invitations
         * @param {number | string} id The room whose invitations are resent, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {UserInvitation} userInvitation Which pending invitations to send again.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resendEmailInvitations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/resend-email-invitations/
         */
        resendEmailInvitations: async (id: number | string, userInvitation: UserInvitation, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('resendEmailInvitations', 'id', id)
            // verify required parameter 'userInvitation' is not null or undefined
            assertParamExists('resendEmailInvitations', 'userInvitation', userInvitation)

            const localVarPath = `/api/2.0/files/rooms/{id}/resend`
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
            localVarRequestOptions.data = serializeDataIfNeeded(userInvitation, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns one page of the rooms of a portal section that match a metadata filter. The `searchArea` field picks  the section, by default the active rooms, and `type` limits the room types. The `searchArea` field can also  pick the private rooms section. The active rooms do not include private rooms. With only `metadataTemplateId`,  the call keeps the rooms that have this template. A room must match every condition of `metadataFilters`. The  call searches the `filterValue` text in room titles and metadata values. All given filters combine, and a body  without them lists the whole section. Take the template and field IDs from  `GET api/2.0/files/metadata/templates`. Any signed-in user can call it. If the caller cannot read the section,  the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace admin sees all  rooms. So an empty list means that the caller sees no matching room. The call is read-only, except that it  stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved. Without  `sortBy`, the call uses the stored order. You can repeat it with the same body. The rooms come in `folders`, and  `files` stays empty. The `total` field counts all matching rooms before paging. To filter by tags, member,  owner, storage, quota, or privacy, use `GET api/2.0/files/rooms`. The call returns 400 for an unknown template  or field, a field outside the template, or more than 20 conditions. It also returns 400 for an unknown `sortBy`.
         * @summary Search the rooms by metadata
         * @param {RoomsMetadataSearchRequestDto} [roomsMetadataSearchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchRooms operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-rooms/
         */
        searchRooms: async (roomsMetadataSearchRequestDto?: RoomsMetadataSearchRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/search`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(roomsMetadataSearchRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes whether a room template is shared with everyone. If `public` is true, the Everyone group gets read  access. Then any user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`.  If `public` is false, the Everyone group loses access. In both cases, the call removes access for all other  users and groups of the template. This includes the users from `share` at creation. So you cannot add one  recipient with this call. Only the owner of the template can call it. Other callers get 403, even the portal  owner. The call changes data and returns nothing. You can repeat it with the same body. The call returns 404 if  `id` is an ordinary room or unknown. It returns 400 if the body has no `id` or `id` is less than 1. To read the  setting, use `GET api/2.0/files/roomtemplate/{id}/public`.
         * @summary Set room template public access
         * @param {SetPublicDto} [setPublicDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setPublicSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-public-settings/
         */
        setPublicSettings: async (setPublicDto?: SetPublicDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/roomtemplate/public`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(setPublicDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets one link of a room and returns it. The call creates, changes, or deletes the link. The `linkType` field  selects the type. An invitation link makes each person who opens it a member with `access`. An external link  opens the room without an account. Without `linkId`, the call creates a link. With the ID of a link, it changes  that link. An unknown ID creates a link with this ID. A change replaces all settings, so send every field to  keep. A change keeps the link type. An `access` of `None` deletes the link. Deleting the primary external link  of a public or form-filling room creates and returns a new one. After any other deletion, the body is empty.  Requires the right to manage the links of the room. Other callers get 403. The call changes data. You can repeat  a call with `linkId`, but each call without it creates another link. The `password`, `denyDownload`, and  `internal` fields apply only to external links, and `maxUseCount` only to invitation links. Without `linkId`, an  `internal` of false gives the portal default. In a public room, external links are never internal. There, a  change with `internal` true saves nothing. A past `expirationDate` of an external link leaves its date as it is.  It ignores the date for the primary link of a public or form-filling room. For an invitation link, a past date  returns 400. Only custom, public, and form-filling rooms take external links, and a form-filling room only its  primary one. A room has at most one invitation link, and a second one returns 403. While an admin restricts  external links, the call makes each external link it sets internal. Then, setting an external link in a public  room or deleting its primary link returns 403. Deleting the primary link of a form-filling room also returns 403  if that link is not internal. The call also returns 403 for an invitation link of a private room, a room  template, or too many links. It also returns 403 for a link type or access level the room does not take. The  call returns 400 for a too long title or password, a weak password, or an invalid `maxUseCount` or  `expirationDate`. It also returns 400 if the `linkId` of an invitation link is the ID of an account. If the room  does not exist, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`,  `linkPrivateKeyEnc`, and `linkProofHash`. A change of a link may leave them out. It may send only  `linkSecretWraps`, to add a manager\'s wrap of the link\'s secret. A new password sends a new `linkPrivateKeyEnc`  and `linkProofHash` with the same `linkPublicKey`. Such a link reads only and takes `passwordRequired` instead  of `password`. A new link without `passwordRequired` asks for a password. A changed link keeps its value, and  only new key fields may change it. Only a file link with `expirationDate` may set `passwordRequired` to false.  On other items, the call ignores `passwordRequired`, `linkSecretWraps`, and the key fields. A visitor opens such  a link only with its proof, through `POST api/2.0/files/share/{key}/password`. In a private room, only the room  owner and room managers set and revoke links. Other callers get 403. A new such link without key fields also  returns 403. One with other access or with `denyDownload` also returns 403. It also returns 403 if  `passwordRequired` is false on any other link. Such links are closed while the portal setting for them or the  encrypted rooms app is off. An archived room and a Virtual Data Room that restricts downloading also close them.  Then setting a link returns 403. Revoking returns 403 too in an archived room and while the app is off. It  returns 400 if `linkPublicKey` or `linkProofHash` is not base64 of 32 bytes. An empty or too long  `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A wrap in `linkSecretWraps` for  anybody but the room owner and room managers also returns 400. A new `linkId` that belongs to a user, a group,  or another link also returns 400. A changed link with another `linkPublicKey` also returns 400. A changed  `passwordRequired` without new key fields also returns 400. A change that meets a revocation of the link under  way returns 404. A change sent after the revocation sets a new link under that id.
         * @summary Set the room external or invitation link
         * @param {number | string} id The room the link belongs to, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {RoomLinkRequest} roomLinkRequest The link to create, change or revoke.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRoomLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-room-link/
         */
        setRoomLink: async (id: number | string, roomLinkRequest: RoomLinkRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setRoomLink', 'id', id)
            // verify required parameter 'roomLinkRequest' is not null or undefined
            assertParamExists('setRoomLink', 'roomLinkRequest', roomLinkRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/links`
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
            localVarRequestOptions.data = serializeDataIfNeeded(roomLinkRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the members of a room in one call, and returns the access of the listed subjects. The call can add,  change, and remove members. Each entry names an account, a group, or the email of a person without an account.  An `access` of `None` removes the subject from the room. A member removed from an AI project also loses the chat  threads they created there, with their files. Requires the room manager role in the room. Other  callers get 403. The call changes data, and you can repeat it with the same body. It skips a subject that  already has the listed access, so a repeat sends no email. If `notify` is true, the portal emails the invitation  with `message`. A person who got the same invitation or access email for this room recently gets no new one. A  new `message` does not change this. The call ignores an entry without an access level. If a subject is listed  twice, the last level wins. An empty list changes nothing. The call skips subjects that the caller cannot see,  except current members that the room owner changes. So compare the answer with the request. Without `force`, the  call does not remove a member who has a form role. It reports this in `error` instead. The answer can also carry  a `warning`. The call returns 400 for an invalid or too long `email`, too many email invitations, or an invalid  `culture`. It returns 403 if an entry has an email and the portal forbids guest invitations. It also returns 403  if a subject cannot get the access, such as a user or guest as room manager. In a private room, a new member  without encryption keys also returns 403. A group also returns 403 there, but removing a group works. Such a  refusal changes nothing. If the room does not exist, the call returns 404.
         * @summary Set the room access rights
         * @param {number | string} id The room whose membership changes, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {RoomInvitationRequest} roomInvitationRequest The membership changes to apply, together with how the people concerned are notified.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRoomSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-room-security/
         */
        setRoomSecurity: async (id: number | string, roomInvitationRequest: RoomInvitationRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('setRoomSecurity', 'id', id)
            // verify required parameter 'roomInvitationRequest' is not null or undefined
            assertParamExists('setRoomSecurity', 'roomInvitationRequest', roomInvitationRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}/share`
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
            localVarRequestOptions.data = serializeDataIfNeeded(roomInvitationRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that exports the data of all original forms of a form filling room to the external  database. Requires editing access to a form filling room. Other callers get 403. Any other room also  returns 403. The call queues work and returns the job record. Repeat  `GET api/2.0/files/rooms/{id}/externaldbsync` until `isCompleted` is true. Then read `forms` for the result of each form. A form that fails does not stop  the others. It gets `success` false and its own `error`. While a job runs, a new call returns that job and  starts no second one. So you can repeat the call. After a job ends, a new call starts a new job. The new job  exports only the form data that the database does not have yet. The room keeps one job record. If no external  database is configured, the call returns 400 and queues nothing. If the room does not exist, the call returns  404.
         * @summary Start external DB sync
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startExternalDbSync operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-external-db-sync/
         */
        startExternalDbSync: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('startExternalDbSync', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/externaldbsync`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that exports the index of a room to a spreadsheet, and returns the job. The room must  have indexing turned on. Requires a DocSpace admin or the room role room manager in this room. Other callers  get 403. It also returns 403 if the folder is not a room, the room is archived, or indexing is turned off. The  call queues work. Each account has one export job. If an earlier job still runs, the call returns that job and  starts nothing. So a repeated call during the export changes nothing. After the job ends, a new call replaces it  with a new job, which saves another spreadsheet. Repeat `GET api/2.0/files/rooms/indexexport` until  `isCompleted` is true. Then read `status` to tell success from failure or cancellation. The portal saves the  spreadsheet in the My documents section of the caller, not in the room. The `resultFileId` and `resultFileUrl`  fields of the job point to it. To cancel the job, use `DELETE api/2.0/files/rooms/indexexport`. If the room does  not exist or is a room template, the call returns 404.
         * @summary Start the room index export
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-room-index-export/
         */
        startRoomIndexExport: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('startRoomIndexExport', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/indexexport`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Cancels the room index export job of the caller and deletes the job. Any signed-in user can call it. The call  acts only on the caller\'s own job, so you cannot stop the job of another account. The call changes data. If the  caller has no job, the call changes nothing, so you can repeat it. The cancellation is asynchronous. A job that  is already saving the file may still finish. A spreadsheet saved before the cancellation stays in the My  documents section of the caller. After this call, `GET api/2.0/files/rooms/indexexport` returns an empty body  until a new export starts. The response has no body and does not say whether a job was running.
         * @summary Terminate the room index export
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-room-index-export/
         */
        terminateRoomIndexExport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/rooms/indexexport`;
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
         * Starts a background job that moves a room from the Archive section back to Rooms, and returns the job record.  The room becomes writable again with its members, tags, logo, and links. The job does not restore the pins of  the members. To pin the room again, use `PUT api/2.0/files/rooms/{id}/pin`. Requires the room manager role in  the room. Other callers get 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is  true. The room may leave the archive before `finished` becomes true. You can repeat the call. A room that is not  archived stays where it is. The `deleteAfter` field sets only how long the finished record stays. A folder that  is not a room returns 403. A room with a file that is locked or being edited also returns 403. The call returns  404 if the room does not exist, was deleted, or is a room template. If a string `id` points to a storage account  that is not connected, the call returns 400.  Raises the `room.restored` webhook once the queued operation moves the room out of the archive, for AI agents too.
         * @summary Unarchive a room
         * @param {number | string} id The room to move, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {ArchiveRoomRequest} [archiveRoomRequest] The body of the request. It carries only the lifetime of the job record, so an empty object is a normal  request.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unarchiveRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unarchive-room/
         */
        unarchiveRoom: async (id: number | string, archiveRoomRequest?: ArchiveRoomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('unarchiveRoom', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/unarchive`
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
            localVarRequestOptions.data = serializeDataIfNeeded(archiveRoomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Unpins a room for the caller and returns the room. The call changes only the order of the room list of the  caller. The room, its members, and its contents stay the same. Unpinning frees a pin place of the account. AI  rooms have their own places. So use this call when `PUT api/2.0/files/rooms/{id}/pin` returns 403 for the  limit. Requires read access to the room. Other callers get 403. The call changes data, and you can repeat it.  A room that is not pinned returns 200 and changes nothing. So the answer does not show that the room was  pinned. An archived room or a folder that is not a room returns 403. If the room does not exist or was  deleted, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400.
         * @summary Unpin a room
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unpinRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unpin-room/
         */
        unpinRoom: async (id: number | string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('unpinRoom', 'id', id)

            const localVarPath = `/api/2.0/files/rooms/{id}/unpin`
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


    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the settings of a room and returns the whole room. The call changes only the fields in the body. An  empty body changes nothing. Requires the room manager role in the room. Other callers get 403. A DocSpace  admin without an invitation also gets 403. The call changes data, and you can repeat it with the same body.  The portal deletes an uploaded image after use. So a repeated `logo` or uploaded `watermark.imageUrl` returns  404. After each call with `lifetime`, the portal waits 6 hours by default before it deletes expired files. The  call trims a `title` and cleans it as at room creation. A blank `title` changes nothing. The `tags` array  replaces all tags of the room, and an empty array removes them. An empty `color` restores the default color. An  empty `cover` removes the cover. A `quota` of `-1` removes the custom limit. Any other negative `quota` restores  the portal default. A positive `quota` works only while the room quota feature is turned on. If you turn on  `indexing`, the call renumbers the room contents. The call returns 400 if the body has a property that the room  update does not define. It also returns 400 for `chatSettings` in a room that is not an AI room. A private room  with `indexing`, `lifetime`, or `watermark` also returns 400. If a new logo or watermark image does not fit the  portal storage quota, the call returns 402. It returns 403 for a room in Trash or in the archive, or a `quota`  over the portal limit. It also returns 403 if `logo.tmpFile` is not an image the caller uploaded. If the room or  the uploaded image does not exist, the call returns 404. To crop and set only a logo, use  `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook on every successful call, even one that changes nothing. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base. Raises the `folder.updated` webhook instead when the ID is a folder inside the room, not the room itself.
         * @summary Update a room
         * @param {number | string} id The room to update, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {UpdateRoomRequest} updateRoomRequest The fields to change. Only the properties present in the object are applied, and a property that the object  does not define is rejected instead of being ignored.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room/
         */
        updateRoom: async (id: number | string, updateRoomRequest: UpdateRoomRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('updateRoom', 'id', id)
            // verify required parameter 'updateRoomRequest' is not null or undefined
            assertParamExists('updateRoom', 'updateRoomRequest', updateRoomRequest)

            const localVarPath = `/api/2.0/files/rooms/{id}`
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateRoomRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Renames a custom room tag of the portal. Every room with this tag then shows the new name. Use the old name  exactly as `GET api/2.0/files/tags` returns it. Requires a DocSpace admin. Other callers get 403. A room admin  can create tags but also gets 403 here. The call changes data, and a repeated call returns 404. It returns the  new name. After the rename, a `tags` filter of `GET api/2.0/files/rooms` with the old name finds no rooms. If  no tag has the old name, the call returns 404. The call returns 400 if a name is empty, has only spaces, or is  too long. It also returns 400 if any tag already has the new name, even this tag. So you cannot merge two tags.
         * @summary Rename a room tag
         * @param {UpdateTagRequestDto} [updateTagRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateRoomTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room-tag/
         */
        updateRoomTag: async (updateTagRequestDto?: UpdateTagRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/tags`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateTagRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Saves an image in temporary storage and returns its path. This is the first step of setting a room logo, and  no room changes. Then pass the path as `tmpFile` to `POST api/2.0/files/rooms/{id}/logo` with the crop area.  Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data in temporary storage  only, and each call creates a new path. So you can repeat it. Send the image as multipart form data. The call  uses the first file and ignores other parts. It converts the image to PNG and scales it down to fit 1280 by 1280  pixels. The call returns 400 if the request is not a multipart form or has no file. It also returns 400 if the  image is empty, over the size limit, or not a readable PNG or JPEG.
         * @summary Upload a room logo image
         * @param {File} [file] The image data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-room-logo/
         */
        uploadRoomLogo: async (file?: File, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/files/logos`;
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            const localVarFormParams = new ((configuration && configuration.formDataCtor) || FormData)();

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


            if (file !== undefined) { 
                localVarFormParams.append('File', file as any);
            }
    
    
            localVarHeaderParameter['Content-Type'] = 'multipart/form-data';
    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = localVarFormParams;

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * RoomsApi - functional programming interface
 * @export
 */
export const RoomsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = RoomsApiAxiosParamCreator(configuration)
    return {
        /**
         * Adds tags to a room and returns the room with all its tags. All rooms of the portal share one set of tags. The  call creates each name that the portal does not have yet. Requires the room manager role in the room, or a  DocSpace admin. Other callers get 403. An archived room also returns 403. The call changes data, and you can  repeat it with the same body. It keeps the tags that the room already has. An empty list changes nothing. A  tag has no ID, so the call finds it by name. To list the existing names, use `GET api/2.0/files/tags`. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404. To  remove tags from a room, use `DELETE api/2.0/files/rooms/{id}/tags`. The tags then stay in the portal.
         * @summary Attach tags to a room
         * @param {number | string} id The room whose tags are changed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {BatchTagsRequestDto} [batchTagsRequestDto] The names to attach or to detach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addRoomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-room-tags/
         */
        async addRoomTags(id: number | string, batchTagsRequestDto?: BatchTagsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.addRoomTags(id, batchTagsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.addRoomTags']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that moves a room to the Archive section, and returns the job record. Members can still  read an archived room. Only deleting or unarchiving the room changes it. No one can create, rename, or edit  files in it, or change its settings, tags, logo, or links. Requires the room manager role in the room. Other  callers get 403. A DocSpace admin without an invitation also gets 403. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. You can repeat the call on an archived room. The `deleteAfter`  field sets only how long the finished record stays. A room of the AI hub section cannot be archived and returns  403. To remove one, use `DELETE api/2.0/files/rooms/{id}`. A folder that is not a room also returns 403.  A room with a file that is locked or being edited also returns 403. If the room does not exist or is a room  template, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400. To restore the room, use `PUT api/2.0/files/rooms/{id}/unarchive`.  Raises the `room.archived` webhook once the queued operation moves the room to the archive, for an AI agent as well.
         * @summary Archive a room
         * @param {number | string} id The room to move, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {ArchiveRoomRequest} [archiveRoomRequest] The body of the request. It carries only the lifetime of the job record, so an empty object is a normal  request.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for archiveRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/archive-room/
         */
        async archiveRoom(id: number | string, archiveRoomRequest?: ArchiveRoomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.archiveRoom(id, archiveRoomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.archiveRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the cover image and the background color of a room, and returns the room. You can send either field  alone. An empty `cover` removes the cover, and an empty `color` restores the default. An empty body changes  nothing. The room shows its cover only while it has no logo. A logo from `POST api/2.0/files/rooms/{id}/logo`  hides the cover but keeps it. Requires the room manager role in the room. Other callers get 403. An archived  room also returns 403. The call changes data, and you can repeat it with the same body. The cover stays after  archiving and unarchiving. The call returns 400 for an unknown `cover` or an invalid `color`. If the room does  not exist or was deleted, the call returns 404.  Raises the `room.updated` webhook when the color or the cover changes. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Change the room cover
         * @param {number | string} id The room to change, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {CoverRequestDto} coverRequestDto The cover and the colour to apply. Either half may be sent on its own, and an empty object leaves the room as  it is.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeRoomCover operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-room-cover/
         */
        async changeRoomCover(id: number | string, coverRequestDto: CoverRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeRoomCover(id, coverRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.changeRoomCover']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a room in the Rooms section and returns it. The call creates an Instructions room, a Knowledge room, or  an AI project in the AI rooms section instead. You cannot change `roomType` after this call. Requires a DocSpace  admin or a room admin. Other callers get 403. At the room limit or on a restricted tariff, a user or a guest  gets 402. It comes instead of the 403 for the user type, not of the other 403s. For AI rooms, the AI agent limit  applies instead. The call changes data. Do not repeat it. Each call creates another room. A repeat with the same  `logo` returns 404 but still creates a room. That room has no logo, tags, or primary external link. The call  adds the tag names that the portal does not have yet. A public room and a form filling room get a primary  external link. To invite members, use `PUT api/2.0/files/rooms/{id}/share` after this call. The call returns 400  if `title` is blank, `cover` is unknown, or `share` is not empty. It also returns 400 if `private` is set  together with `indexing`, a lifetime, or a watermark. A private public room, form filling room, or AI agent also  returns 400. Nothing is created then. A room of the AI rooms section also returns 400 with settings that do not  apply to its type. The call returns 402 if the portal reached the room limit of its plan. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. AI rooms count toward the AI  agent limit instead. A logo that does not fit into the storage quota also returns 402. The call returns 403 if  `quota` is set while room quotas are turned off, or is over the portal limit. For AI rooms, the AI agent quota  decides. It also returns 403 for a public room while the portal forbids external sharing. A private room also  returns 403 if the caller has no encryption keys. It also returns 403 while the end-to-end encrypted rooms app  is off. A Knowledge room returns 403 while vectorization is turned off. An AI project returns 403 while the  portal has no AI service and no AI provider. It also returns 403 while AI features are turned off. If  `logo.tmpFile` names no uploaded picture, or one already used, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`, `AiProjectRoom`, `InstructionsRoom` or `KnowledgeRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom` or `AiProjectRoom`. Raises the `skillSet.created` webhook instead when `roomType` is `InstructionsRoom`. Raises the `knowledgeBase.created` webhook instead when `roomType` is `KnowledgeRoom`.
         * @summary Create a room
         * @param {CreateRoomRequestDto} [createRoomRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room/
         */
        async createRoom(createRoomRequestDto?: CreateRoomRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createRoom(createRoomRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.createRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that creates a room in the Rooms section from a room template. Requires read access to the template  and the right to create rooms. Other callers get 403. A user or a guest cannot create rooms. The call queues  work and returns the progress record of the job. The room does not exist yet when the response arrives. Repeat  `GET api/2.0/files/rooms/fromtemplate/status` until `isCompleted` is true. Then take `roomId` from it. A  non-empty `error` means that the job failed. The job fails if the template is a public room while the portal  forbids external sharing. It also fails if the portal reached the room limit of its plan. The same holds if the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The portal keeps one job record per  account. Starting a new job deletes the record of a finished one. Wait for the running job to end before you  start the next one. Settings that the body leaves out come from the template. With `copyLogo`, the call ignores  `logo`. The call returns 400 if `title` is blank or `private` is true. No private room is made from a template.  It returns 403 if `quota` is set while the quota for this kind of room is turned off. If no room template has  the `templateId`, the call returns 404.  Raises the `room.created` webhook once the queued operation builds the room. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for a room built from an AI agent template. Raises the `agent.updated` webhook instead for such a room with `quota`.
         * @summary Create a room from the template
         * @param {CreateRoomFromTemplateDto} [createRoomFromTemplateDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomFromTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-from-template/
         */
        async createRoomFromTemplate(createRoomFromTemplateDto?: CreateRoomFromTemplateDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomFromTemplateStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createRoomFromTemplate(createRoomFromTemplateDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.createRoomFromTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets an uploaded image as the room logo, and returns the room with the URLs of four logo sizes. First,  upload the image with `POST api/2.0/files/logos`. Then pass the returned path in `tmpFile`. An empty `tmpFile`  changes nothing. Use `x`, `y`, `width`, and `height` to crop the image. A position without a size returns 400,  but a size without a position works. The logo hides the cover of the room. If you delete the logo, the room  shows the cover again. Requires the room manager role in the room. Other callers get 403. An archived room  also returns 403. The call changes data. The portal deletes the uploaded image after this call, so a repeated  call returns 404. A path that another account uploaded returns 403. The call returns 400 for a crop outside  the image or a value out of range. If the logo does not fit the portal storage quota, the call returns 402. If  the room does not exist, the call returns 404.  Raises the `room.updated` webhook when a logo is given in `tmpFile`. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Set the room logo
         * @param {number | string} id The room the logo is set on.
         * @param {LogoRequest} logoRequest The uploaded picture and the piece of it to use.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-logo/
         */
        async createRoomLogo(id: number | string, logoRequest: LogoRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createRoomLogo(id, logoRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.createRoomLogo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a custom room tag in the portal catalog and returns its name. The tag belongs to the portal, not to the  caller. Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data. If a tag with  this name exists, the call returns that tag and creates nothing. So you can repeat it with the same body. Use  the returned name in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag calls. To attach the  tag to a room, use `PUT api/2.0/files/rooms/{id}/tags`. That call also creates a missing tag. To read the  catalog, use `GET api/2.0/files/tags`. The call returns 400 if the name is missing, empty, has only spaces, or  is too long.
         * @summary Create a room tag
         * @param {CreateTagRequestDto} [createTagRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-tag/
         */
        async createRoomTag(createTagRequestDto?: CreateTagRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createRoomTag(createTagRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.createRoomTag']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that creates a room template from a room, and returns the job state. The portal saves the template  in the Templates section. The template takes the type, indexing, storage limit, lifetime, download, and  watermark settings of the room. The job copies the files and ordinary subfolders of the room, but not its  service subfolders. Requires room manager access to the source room. Other callers get 403, even a DocSpace  admin. The call queues work. Poll `GET api/2.0/files/roomtemplate/status` until `isCompleted` is true, then read  `templateId`. While a job of the caller runs, a repeated call starts nothing and returns its state. After the  job ends, a repeated call creates another template. If `public` is true, the call ignores `share` and `groups`  and shares the template with everyone. If `copyLogo` is true, the call ignores `logo`. If `roomId` is not a  room of the Rooms section, the call returns 404. The call returns 403 if the room is archived or private. It  also returns 403 if `quota` is set while room quotas are turned off. The call returns 400 if `roomId` is  missing, `title` is empty, or a value breaks its limits.  Raises the `room.created` webhook for the new template, once the queued operation builds it. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for an AI agent template. Raises the `agent.updated` webhook instead for an AI agent template with `quota`.
         * @summary Create a room template
         * @param {RoomTemplateDto} [roomTemplateDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-template/
         */
        async createRoomTemplate(roomTemplateDto?: RoomTemplateDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomTemplateStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createRoomTemplate(roomTemplateDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.createRoomTemplate']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a room in the Rooms section from a folder of a connected third-party storage account. The files of the  room stay in that storage. First, connect the storage account for rooms with `POST api/2.0/files/thirdparty`.  Requires a DocSpace admin or a room admin who connected this storage account. Other callers get 403. The call  changes data. One storage account backs only one room. So a repeated call returns 403. With `createAsNewFolder`,  the room is a new subfolder named after `title`. Otherwise the folder from the path becomes the room, and the  call ignores `tags` and `logo`. The call ignores `indexing` and `denyDownload` in both modes. A public room and  a form filling room get a primary external link. To read it, use `GET api/2.0/files/rooms/{id}/link`. The call  returns 400 if the storage account is not connected. It returns 402 if the portal reached the room limit of its  plan. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It  returns 403 if the storage account was not connected for rooms. It also returns 403 for a public room while the  portal forbids external sharing. A room type of the AI rooms section also returns 403. With `createAsNewFolder`,  a subfolder that cannot be created also returns 403. If a storage other than SharePoint is full, the call can  return 400 instead. The user has to free up space there first. If `id` is not a folder of a connected storage  account, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom`.
         * @summary Create a third-party room
         * @param {string} id The identifier of the folder in the connected third-party storage that becomes the room, or receives it as a  subfolder. Folder identifiers of a connected account are strings and are returned by the folder listings of  that account.
         * @param {CreateThirdPartyRoomRequest} createThirdPartyRoomRequest The settings of the room to be created out of the folder.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createRoomThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-third-party/
         */
        async createRoomThirdParty(id: string, createThirdPartyRoomRequest: CreateThirdPartyRoomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createRoomThirdParty(id, createThirdPartyRoomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.createRoomThirdParty']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes custom room tags from the portal catalog and removes them from every room. The rooms and their content  stay. Requires a DocSpace admin. Other callers get 403. A room admin can create tags but also gets 403 here. The  call cannot be undone. Creating the name again with `POST api/2.0/files/tags` restores the tag but not its  rooms. The call matches names, ignoring case on MySQL, and skips names that are not in the catalog. An empty  list changes nothing. So a success does not prove that a tag was deleted, and you can repeat the call. To check  a tag first, use `GET api/2.0/files/tags/{tagName}/haslinks`. The response has no body. To remove a tag from one  room only, use `DELETE api/2.0/files/rooms/{id}/tags`. The call returns 400 if `names` is missing, or a name is  empty, has only spaces, or is too long.
         * @summary Delete the custom room tags
         * @param {BatchTagsRequestDto} [batchTagsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteCustomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-custom-tags/
         */
        async deleteCustomTags(batchTagsRequestDto?: BatchTagsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteCustomTags(batchTagsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.deleteCustomTags']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that deletes a room with all its contents, and returns the job record. The job does  not move the room to Trash, so the deletion cannot be undone. An archived room is deleted the same way. Requires the right  to delete the room. Other callers get 403. The call checks the right before it queues the job. The job checks  it again, so read the `error` of the finished job. Repeat `GET api/2.0/files/fileops` until `finished` is  true. You can also read the record by its `id`. The portal keeps the record until you read it once after the  job ends. The job ignores `deleteAfter` in the body. If the room does not exist, the call returns 404. A repeat  after the job ends also returns 404. A repeat while the job runs queues a second job. If a string `id` points to  a storage account that is not connected, the call returns 400.  Raises the `room.deleted` webhook once the queued operation deletes the room. Raises the `agent.deleted` webhook instead when the room is an AI agent. Raises the `skillSet.deleted` webhook instead when the room is a skill set. Raises the `knowledgeBase.deleted` webhook instead when the room is a knowledge base.
         * @summary Remove a room
         * @param {number | string} id The room to delete, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {DeleteRoomRequest} deleteRoomRequest The body of the request. It is required even though the deletion does not depend on what it holds.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room/
         */
        async deleteRoom(id: number | string, deleteRoomRequest: DeleteRoomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteRoom(id, deleteRoomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.deleteRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the logo of a room and returns the room with empty logo URLs. The room then shows its cover and color  again. To change the cover, use `POST api/2.0/files/rooms/{id}/cover`. The call changes nothing else in the  room. Requires the room manager role in the room. Other callers get 403. An editor of the room also gets 403.  An archived room also returns 403. The call changes data, and you can repeat it. A room without a logo  returns 200. If the room does not exist or was deleted, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400. To set a new logo, use  `POST api/2.0/files/logos`, then `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook when the room had a logo. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Remove a room logo
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-logo/
         */
        async deleteRoomLogo(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteRoomLogo(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.deleteRoomLogo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Removes tags from a room and returns the room with its other tags. The tags stay in the portal and on other  rooms, even a tag that has no rooms left. To delete a tag from the portal, use `DELETE api/2.0/files/tags`.  Requires the room manager role in the room, or a DocSpace admin. Other callers get 403. An archived room also  returns 403. The call changes data, and you can repeat it with the same body. It skips names that the portal  or the room does not have. So check the returned tags to see what changed. An empty list changes nothing. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404.
         * @summary Detach tags from a room
         * @param {number | string} id The room whose tags are changed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {BatchTagsRequestDto} [batchTagsRequestDto] The names to attach or to detach.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteRoomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-tags/
         */
        async deleteRoomTags(id: number | string, batchTagsRequestDto?: BatchTagsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteRoomTags(id, batchTagsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.deleteRoomTags']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the record of the job that exports form data of a form filling room to the external database. Requires  editing access to a form filling room. Other callers get 403. Any other room also returns 403. The call is  read-only. This is the call to poll after `POST api/2.0/files/rooms/{id}/externaldbsync`. Repeat it until  `isCompleted` is true. Then read the result of each form in `forms`. The body is empty if the room has no job.  The record belongs to the room, so every member with editing access sees the same job. If the room does not  exist, the call returns 404.
         * @summary Get external DB sync status
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getExternalDbSyncStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-external-db-sync-status/
         */
        async getExternalDbSyncStatus(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ExternalDbSyncTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getExternalDbSyncStatus(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getExternalDbSyncStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the files of a room that are new for the caller, grouped by the day of the last change. The newest  day comes first, and in each day the newest file comes first. The list has only files, including files in  subfolders at any depth. A new folder is not an entry. Changes of the caller are never new for the caller. A  deleted file leaves the list. Requires read access to the room. Other callers get 403. The call is read-only  and keeps the new-item marks. Opening the room with `GET api/2.0/files/rooms/{id}` clears them, so call this  one first. An empty array means that nothing is new. A folder in Trash returns 403. If the room does not  exist or was deleted, the call returns 404. If a string `id` points to a storage account that is not  connected, the call returns 400. To read the new items of all rooms, use `GET api/2.0/files/rooms/news`.
         * @summary Get new items in a room
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getNewRoomItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-new-room-items/
         */
        async getNewRoomItems(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<NewItemsFileEntryBaseArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getNewRoomItems(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getNewRoomItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether a room template is shared with everyone. If `true`, the Everyone group has read access. Then any  user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`. If `false`, only  the owner of the template and the users it is shared with can use it. Requires read access to the template.  Other callers get 403, even a DocSpace admin. The user types user and guest always get 403. The call is  read-only. It returns 404 if `id` is an ordinary room, a deleted template, or unknown. If `id` is less than 1,  the call returns 400. To change the setting, use `PUT api/2.0/files/roomtemplate/public`.
         * @summary Get room template public access
         * @param {number} id The identifier of the room template. Take it from `templateId` of `GET api/2.0/files/roomtemplate/status`, or  from the folder list of `GET api/2.0/files/rooms` called with `searchArea` set to 4; an identifier of an  ordinary room is not accepted.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPublicSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-public-settings/
         */
        async getPublicSettings(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPublicSettings(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getPublicSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one page of the root folder of an Instructions room. Its Markdown files are the skills of the AI chat.  The response has the same shape as `GET api/2.0/files/{folderId}`. Requires read access to the room. Other  callers get 403. The call is read-only. To find Instructions rooms, use the `withAiFolder` filter of  `GET api/2.0/files/rooms`. The call returns 404 if the room does not exist or is not an Instructions room. It  returns 400 if `count` is out of range or `startIndex` is negative.
         * @summary Get the skills folder of an Instructions room
         * @param {number} id The Instructions room whose skills are listed, named by the identifier that `GET api/2.0/files/rooms` reports  for it.
         * @param {FilterType} [filterType] Narrows the listing to a single kind of entry, such as documents, spreadsheets or images. Omit it to list every  kind the folder holds.
         * @param {number} [count] The size of one page of the listing. Pair it with `startIndex` to walk through the result, and compare the two  with `total` in the response to see when the last page has been read.
         * @param {number} [startIndex] The number of matching entries to skip before the returned page begins; add `count` to it to ask for the next  page.
         * @param {string} [sortBy] The name of the field the entries are ordered by, matched case-insensitively against the file sort fields,  such as `DateAndTime`, `AZ`, `Size` or `Type`.
         * @param {SortOrder} [sortOrder] The direction in which the `sortBy` field is ordered.
         * @param {string} [filterValue] The search string the listing is filtered by: it is matched as a substring of entry titles. Omit it to list  the folder unfiltered.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomAiFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-ai-folder/
         */
        async getRoomAiFolder(id: number, filterType?: FilterType, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderContentWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomAiFolder(id, filterType, count, startIndex, sortBy, sortOrder, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomAiFolder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the built-in cover images for rooms. Each entry has the ID for `POST api/2.0/files/rooms/{id}/cover` and  the image as vector markup. The list is the same for all portals, rooms, accounts, and languages. The IDs do  not change, so you can store them. The images can change between product versions. Any signed-in user can  call it. A guest who has nothing shared on the portal gets 403. The call is read-only. Only the IDs of this  list are valid covers when you create or change a room.
         * @summary Get room cover gallery
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomCovers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-covers/
         */
        async getRoomCovers(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CoversResultArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomCovers(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomCovers']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the progress of the job that `POST api/2.0/files/rooms/fromtemplate` started for your account. Any  signed-in user can call it. The call shows only the job of your own account. The call is read-only. This is  the call to poll. Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}`  to read the room. The record stays after the job ends, until you start the next job. The body is empty if  your account has no record. It is also empty if the portal cannot read the job queue. So an empty body does  not prove that no job was started.
         * @summary Get the room creation progress
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-creating-status/
         */
        async getRoomCreatingStatus(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomFromTemplateStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomCreatingStatus(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomCreatingStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the room index export job of the caller, started with `POST api/2.0/files/rooms/{id}/indexexport`.  Each account has at most one job, whatever room it exports. Any signed-in user can call it. The call is  read-only. This is the call to poll. Repeat it until `isCompleted` is true. The `isCompleted` field is also true  for a failed or cancelled job. So read `status` for the result and `error` for the message. The `percentage`  field changes in large steps and does not show the remaining time. After a successful export, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to the spreadsheet in the My documents section of the caller. If the  account has no job or cancelled it, the response body is null. The job stays after completion until the next  export replaces it.
         * @summary Get the room index export
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-index-export/
         */
        async getRoomIndexExport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomIndexExport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomIndexExport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one room with its settings and the access level of the caller. Requires read access to the room. Other  callers get 403. A DocSpace admin can read any room without an invitation, except a private room. An anonymous  caller needs a valid external link to the room. Without one, the call returns 401. The call is read-only, except  for the new-item marks. It clears the marks of the caller in this room, so `newForMe` becomes 0. To read the new  items first, use `GET api/2.0/files/rooms/{id}/news`. The call also returns archived rooms. Their root section,  not a flag, shows that they are archived. The call returns 404 for a deleted or unknown room, or a room in a  section the caller cannot see. If a string `id` points to a storage account that is not connected, the call  returns 400. To find room IDs, use `GET api/2.0/files/rooms`.
         * @summary Get room information
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-info/
         */
        async getRoomInfo(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomInfo(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the links of a room. If `type` is set, the list has only links of this type. Otherwise, it has  invitation and external links together. Each entry has the address, title, access, expiration, and the flag of the primary external link.  Invitation links also show how many uses are left. Public and form-filling rooms get an external link when  they are created. So an empty list there means that the link was revoked. Other rooms start with no links.  Collaboration and virtual data rooms can have only an invitation link. Requires read access to the room.  Other callers get 403. A member without the right to see the links gets an empty list. The call is  read-only. It returns at most the first 100 links and ignores paging parameters. The count in the response is  the number of entries sent. If the room does not exist, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400.
         * @summary Get the room links
         * @param {number | string} id The room whose links are listed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {LinkType} [type] Narrows the answer to one kind of link: invitation links, which turn whoever opens them into a member, or  external links, which open the room without an account. Leaving it out returns both kinds together.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-links/
         */
        async getRoomLinks(id: number | string, type?: LinkType, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomLinks(id, type, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomLinks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one page of the members of a room with their access. The list starts with the owner, then room  managers, groups, other members, guests, and pending invitations. Use `filterType` to select what the call  lists. By default, it lists accounts and groups, without links. To read the links, use  `GET api/2.0/files/rooms/{id}/links`. Use `filterValue` to match the display name. A pending invitation  matches by its email. Requires read access to the room. Other callers get 403. A DocSpace admin can read the  list of any room. The call is read-only. Use `startIndex` and `count` to page through the list. The order  stays the same between calls. The response headers carry the total. To list links here, the caller needs the  right to see the links. Without it, the call returns an empty page. A `count` out of range returns 400. If the  room does not exist, the call returns 404.
         * @summary Get the room access rights
         * @param {number | string} id The room whose access list is read, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {ShareFilterType} [filterType] What kind of access entries to list. The default covers accounts and groups and leaves the sharing links of  the room out; those are read with `GET api/2.0/files/rooms/{id}/links`.
         * @param {number} [count] How many entries to return in one answer. The total number of matching entries comes back in the response  headers, so it is what tells the caller whether another page is needed.
         * @param {number} [startIndex] How many matching entries to skip before the page starts. Together with the page size it walks the list, which  is ordered by role and then by name and is therefore stable between calls.
         * @param {string} [filterValue] Keeps only the entries whose displayed name contains this text. An invitation that has not been accepted yet  is listed under the email address it was sent to, so that is what has to be searched for.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-security-info/
         */
        async getRoomSecurityInfo(id: number | string, filterType?: ShareFilterType, count?: number, startIndex?: number, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomSecurityInfo(id, filterType, count, startIndex, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomSecurityInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the names of the custom room tags that the caller can see, as an array of strings. Any signed-in user  can call it. A DocSpace admin gets the whole catalog, including tags that no room has. Any other caller gets  only the tags of the active rooms that it can see, without repeats. So an empty list  means that the caller sees no tagged room. The call is read-only. The list has no total, so a page shorter than  `count` is the last one. Use these names in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag  calls. To create a tag, use `POST api/2.0/files/tags`. To check whether a tag is in use, use  `GET api/2.0/files/tags/{tagName}/haslinks`. The call returns 400 if `count` or `startIndex` is out of range.
         * @summary Get available room tags
         * @param {number} [count] How many tag names one page may carry. The answer reports no total, so a page shorter than this is the sign  that the list is exhausted.
         * @param {number} [startIndex] How many tag names to skip before the page begins. Raise it by the number of names already received to read  the next page.
         * @param {string} [filterValue] Keeps only the tag names that contain this text, ignoring case. It is a substring match, so a fragment from  the middle of a name is enough.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomTagsInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-tags-info/
         */
        async getRoomTagsInfo(count?: number, startIndex?: number, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomTagsInfo(count, startIndex, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomTagsInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the room template job that the caller started with `POST api/2.0/files/roomtemplate`. Any  signed-in user can call it. The call is read-only and reports only the jobs of the caller. If the caller has  started none, the call returns no status object. This is the call to poll. Repeat it until `isCompleted` is  true, then read `templateId`. Use `isCompleted`, not `progress`, as the end signal. After the job ends, the call  returns the same state until the caller starts another job.
         * @summary Get room template creation status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomTemplateCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-template-creating-status/
         */
        async getRoomTemplateCreatingStatus(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomTemplateStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomTemplateCreatingStatus(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomTemplateCreatingStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one page of the rooms of a portal section. The `searchArea` parameter picks the section, by default the  active rooms. The other parameters filter the rooms by type, title, tags, member, owner, storage, quota,  privacy, and metadata. A room must match all filters. Any signed-in user can call it. If the caller cannot read  the section, the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace  admin sees all rooms but the private rooms they are not in. While the encrypted rooms app is off, the list has  no private room. So an empty list means that the caller sees no matching room. The call is read-only, except  that it stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved.  Without `sortBy`, the call uses the stored order. The rooms come in `folders`, and `files` stays empty. The  `current` field describes the section, and `total` counts all matching rooms before paging. To read one room,  use `GET api/2.0/files/rooms/{id}`. The call returns 400 if `tags` is not a JSON array, `sortBy` is unknown, or  the metadata filter is invalid.
         * @summary Get rooms
         * @param {Array<RoomType>} [type] Keeps only the rooms of the listed kinds. Repeat the parameter to pass more than one value; they are combined  with OR, and omitting it returns the rooms of every kind.
         * @param {string} [subjectId] Keeps only the rooms this account or group has access to, which is how the rooms of one member are listed. The  identifier comes from the portal people and group listings, and the exclude flag turns the filter into its  opposite.
         * @param {string} [subjectOwnerId] Keeps only the rooms created by this account, regardless of who else was invited to them. The identifier comes  from the portal people listing, and the exclude flag turns the filter into its opposite.
         * @param {SearchArea} [searchArea] The section to list. Every section is a separate root and a room belongs to exactly one of them at a time, so  archiving a room moves it out of the active section. The default is the active section, which leaves the  form-filling rooms to their own value.
         * @param {boolean} [withoutTags] When true, keeps only the rooms that carry no tag at all, which is the complement of the tag filter. When  false or omitted, tags play no part in the selection.
         * @param {string} [tags] A JSON array of tag names serialized into a single query value, for example [Important,Legal]. A room  matches when it carries any one of them. Take the names from `GET api/2.0/files/tags`; a name that is not in  the catalog simply matches nothing.
         * @param {boolean} [excludeSubject] Inverts the two subject filters: when true, the rooms of the named account are the ones left out of the answer  instead of the only ones kept. It does nothing on its own.
         * @param {ProviderFilter} [provider] Keeps only the rooms whose content lives in the named third-party service, for portals where rooms may be  connected to external storage. The default keeps rooms of every origin.
         * @param {QuotaFilter} [quotaFilter] Splits the rooms by whether a storage quota was set on the room itself or it follows the portal default, which  is how rooms with a custom limit are found.
         * @param {StorageFilter} [storageFilter] Splits the rooms by where their content is stored, in the portal itself or in a connected third-party account.  It is the coarse form of the provider filter.
         * @param {RoomPrivacyFilter} [privacyFilter] Splits the rooms by whether they are private, that is encrypted rooms whose content the portal cannot read.  Omitting it returns both kinds, except in the active rooms, which leave private rooms out.
         * @param {boolean} [withAiFolder] Keeps only the rooms that provide skills to the AI chat: Instructions rooms, whose Markdown files are read  with `GET api/2.0/files/rooms/{id}/ai`. Omitting it returns rooms of every type.
         * @param {number} [count] How many rooms one page may carry. Ask for the next page by raising the start index by the number of rooms  already received.
         * @param {number} [startIndex] How many matching rooms to skip before the page begins. Page through the answer until the skip plus the rooms  received reaches the total it reports.
         * @param {string} [sortBy] The field to order the rooms by, named as in the file listings: `AZ` for the title, `DateAndTime` for the last  change, `DateAndTimeCreation`, `Author`, `Size`, `Type`, `RoomType`, `Tags`, `UsedSpace`, `LastOpened`. The  name is matched ignoring case, an unknown one is rejected rather than ignored, and the accepted one, other  than `CustomOrder`, also becomes this account\'s stored order.
         * @param {SortOrder} [sortOrder] The direction of the order chosen by the sort field. It has no effect when no sort field is given and the  stored order of the account is used.
         * @param {string} [filterValue] Keeps only the rooms whose title contains this text, ignoring case. It is a substring match over the title  alone: room content and tags are not searched.
         * @param {number} [groupId] Keeps only the rooms that belong to this room group. The identifier comes from `GET api/2.0/files/group`; the  groups of portal members are a different concept and their identifiers do not match here.
         * @param {number} [metadataTemplateId] The ID of the metadata template the entries must be assigned to. On its own it narrows the listing to the entries  carrying the template; together with the metadata filters it also pins the template the filtered fields belong to.
         * @param {string} [metadataFilters] The URL-encoded JSON array of the metadata filter conditions,  e.g. [{fieldId:1,op:contains,value:ACME},{fieldId:2,op:range,from:2026-01-01,to:2026-06-30},{fieldId:3,op:in,optionIds:[...]}].  A string field takes eq (the whole value) or contains (a part of it); a number or a date field takes range with inclusive bounds,  or gt, gte, lt, lte with the single bound in value; a choice field takes in. A date-only bound covers the whole day,  so to:2026-06-30 includes the values stored on 30 June and gt:2026-06-30 starts after it.  A custom field is addressed by its name instead of the fieldId: {name:Client,op:eq,value:ACME}.  The same filter is taken as a typed request body by POST api/2.0/files/rooms/search.
         * @param {boolean} [includeHiddenMetadata] Whether the text search, and the metadataMatches it reports, also look at the values of the hidden metadata  templates (created with visible false for the metadata a service keeps for itself, which the web client never  shows). False, the default, leaves them out, so an entry is not found by such a value; true takes them in.  metadataTemplateId and metadataFilters are not concerned: a hidden template or field named there is searched  either way.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-folder/
         */
        async getRoomsFolder(type?: Array<RoomType>, subjectId?: string, subjectOwnerId?: string, searchArea?: SearchArea, withoutTags?: boolean, tags?: string, excludeSubject?: boolean, provider?: ProviderFilter, quotaFilter?: QuotaFilter, storageFilter?: StorageFilter, privacyFilter?: RoomPrivacyFilter, withAiFolder?: boolean, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterValue?: string, groupId?: number, metadataTemplateId?: number, metadataFilters?: string, includeHiddenMetadata?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderContentWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomsFolder(type, subjectId, subjectOwnerId, searchArea, withoutTags, tags, excludeSubject, provider, quotaFilter, storageFilter, privacyFilter, withAiFolder, count, startIndex, sortBy, sortOrder, filterValue, groupId, metadataTemplateId, metadataFilters, includeHiddenMetadata, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomsFolder']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the items marked as new for the caller in all active rooms. The list is grouped by the day of the  change, then by room. Any signed-in user can call it. An item is new when another user creates or changes it in  a room that the caller has opened. So the list never has the caller\'s own changes. The list has only files,  including files in subfolders at any depth. A new subfolder is not an item. Days come newest first. Inside a  day, rooms and files follow the same order by change time. The call is read-only and does not clear the marks.  Opening the room with `GET api/2.0/files/rooms/{id}` clears them. An empty array means that the caller has  nothing new. To get the new items of one room, use `GET api/2.0/files/rooms/{id}/news`.
         * @summary Get new items in all rooms
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsNewItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-new-items/
         */
        async getRoomsNewItems(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<NewItemsRoomNewItemsArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomsNewItems(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomsNewItems']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the primary external link of a room, the address for people outside the portal. Public and form-filling  rooms get this link when they are created. If the room has no primary link yet, the call creates one. Requires  read access to the room. Other callers get 403. To create the link, the caller also needs the right to manage  the links of the room. Without it, the call returns 403. The call is read-only, except when it creates the link.  A repeated call returns the same link. An archived public room still returns its link to room managers. Other  members get 403. The entry is the same as in `GET api/2.0/files/rooms/{id}/links`, with the primary flag set. It  includes the request token that must go with the address. The call also returns 403 if the room type takes no  external links. An admin rule that allows external links only in public rooms also returns 403. If the link was  revoked, the call returns 404 and creates no new link. If the room does not exist, the call also returns 404. If  a string `id` points to a storage account that is not connected, the call returns 400. For a private room, the  call returns 403 and creates no link.
         * @summary Get the room primary external link
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsPrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-primary-external-link/
         */
        async getRoomsPrimaryExternalLink(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomsPrimaryExternalLink(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.getRoomsPrimaryExternalLink']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether any room still has the named tag. Run it before you delete the tag from the catalog. Requires a  DocSpace admin. Other callers get 403. The call is read-only. It returns `true` if at least one active or  archived room has the tag. Then `DELETE api/2.0/files/tags` would remove the tag from those rooms. After you  remove the tag from its last room, the call returns `false`. If the last room with the tag is deleted, the  portal deletes the tag too. Then the call returns 404. Send the name in the path and also as the `tagName` query  parameter. The call reads only the query value. On MySQL, the name match ignores case. If no tag has this name,  or the query has no `tagName`, the call returns 404.
         * @summary Check room tag usage
         * @param {string} tagName2 The tag being checked. Send the same value as the `tagName` query parameter, which is the one the handler reads.
         * @param {string} [tagName] The tag to check, spelled exactly as it is stored in the catalog. This query value is the one the handler  reads, so the path segment of the same name has to repeat it.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for hasTagLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/has-tag-links/
         */
        async hasTagLinks(tagName2: string, tagName?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.hasTagLinks(tagName2, tagName, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.hasTagLinks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Pins a room to the top of the room list of the caller, and returns the room. Other members do not see the pin.  Pinned rooms stay above other rooms with any sort or filter. Their order among themselves stays the same.  Archiving removes the pin, so pin an unarchived room again. Requires read access to the room. Other callers  get 403. A guest and a DocSpace admin without an invitation can also pin it. The call changes data, and you can  repeat it. By default, an account can pin up to 10 rooms. AI agents and AI rooms have their own limits. Over  the limit, the call returns 403. To free a place, use `PUT api/2.0/files/rooms/{id}/unpin`. An archived room  or a folder that is not a room also returns 403. If the room does not exist, the call returns 404. If a  string `id` points to a storage account that is not connected, the call returns 400.
         * @summary Pin a room
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for pinRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/pin-room/
         */
        async pinRoom(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.pinRoom(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.pinRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Renumbers the items directly in a room from 1, without gaps or repeats, and returns the room. The items keep  their order. The call moves, renames, copies, or deletes nothing. Files and folders share one sequence. The  call does not change the numbers inside subfolders. The call is meant for rooms with `indexing` turned on,  where lists follow this order. A room without indexing also accepts it. Requires the room manager role in the  room. Other callers get 403. An archived room also returns 403. The call changes data, and you can repeat it.  A second call changes nothing. If the room does not exist or was deleted, the call returns 404. If a string  `id` points to a storage account that is not connected, the call returns 400.
         * @summary Reorder room contents
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for reorderRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reorder-room/
         */
        async reorderRoom(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.reorderRoom(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.reorderRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends the room invitation email again to invited members. If `resendAll` is true, the call sends it to every  pending invitation of the room and ignores `usersIds`. Otherwise, it sends it only to the accounts in  `usersIds`. The call skips accounts that are not room members or that the caller cannot see. If `resendAll` is  false and `usersIds` is empty, the call does nothing. So a 200 does not prove that an email was sent. Requires  the room manager role in the room. Other callers get 403. An archived room also returns 403. The call changes no  data. Do not repeat it. By default, a member who got this invitation in the last 10 minutes gets no new email.  After that, each call sends the email again. The link in the earlier email stays valid. The response has no  body. A body that cannot be read returns 400. If the room does not exist or is a room template, the call returns  404.
         * @summary Resend the room invitations
         * @param {number | string} id The room whose invitations are resent, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {UserInvitation} userInvitation Which pending invitations to send again.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resendEmailInvitations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/resend-email-invitations/
         */
        async resendEmailInvitations(id: number | string, userInvitation: UserInvitation, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resendEmailInvitations(id, userInvitation, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.resendEmailInvitations']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one page of the rooms of a portal section that match a metadata filter. The `searchArea` field picks  the section, by default the active rooms, and `type` limits the room types. The `searchArea` field can also  pick the private rooms section. The active rooms do not include private rooms. With only `metadataTemplateId`,  the call keeps the rooms that have this template. A room must match every condition of `metadataFilters`. The  call searches the `filterValue` text in room titles and metadata values. All given filters combine, and a body  without them lists the whole section. Take the template and field IDs from  `GET api/2.0/files/metadata/templates`. Any signed-in user can call it. If the caller cannot read the section,  the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace admin sees all  rooms. So an empty list means that the caller sees no matching room. The call is read-only, except that it  stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved. Without  `sortBy`, the call uses the stored order. You can repeat it with the same body. The rooms come in `folders`, and  `files` stays empty. The `total` field counts all matching rooms before paging. To filter by tags, member,  owner, storage, quota, or privacy, use `GET api/2.0/files/rooms`. The call returns 400 for an unknown template  or field, a field outside the template, or more than 20 conditions. It also returns 400 for an unknown `sortBy`.
         * @summary Search the rooms by metadata
         * @param {RoomsMetadataSearchRequestDto} [roomsMetadataSearchRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchRooms operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-rooms/
         */
        async searchRooms(roomsMetadataSearchRequestDto?: RoomsMetadataSearchRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderContentWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.searchRooms(roomsMetadataSearchRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.searchRooms']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes whether a room template is shared with everyone. If `public` is true, the Everyone group gets read  access. Then any user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`.  If `public` is false, the Everyone group loses access. In both cases, the call removes access for all other  users and groups of the template. This includes the users from `share` at creation. So you cannot add one  recipient with this call. Only the owner of the template can call it. Other callers get 403, even the portal  owner. The call changes data and returns nothing. You can repeat it with the same body. The call returns 404 if  `id` is an ordinary room or unknown. It returns 400 if the body has no `id` or `id` is less than 1. To read the  setting, use `GET api/2.0/files/roomtemplate/{id}/public`.
         * @summary Set room template public access
         * @param {SetPublicDto} [setPublicDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setPublicSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-public-settings/
         */
        async setPublicSettings(setPublicDto?: SetPublicDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setPublicSettings(setPublicDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.setPublicSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets one link of a room and returns it. The call creates, changes, or deletes the link. The `linkType` field  selects the type. An invitation link makes each person who opens it a member with `access`. An external link  opens the room without an account. Without `linkId`, the call creates a link. With the ID of a link, it changes  that link. An unknown ID creates a link with this ID. A change replaces all settings, so send every field to  keep. A change keeps the link type. An `access` of `None` deletes the link. Deleting the primary external link  of a public or form-filling room creates and returns a new one. After any other deletion, the body is empty.  Requires the right to manage the links of the room. Other callers get 403. The call changes data. You can repeat  a call with `linkId`, but each call without it creates another link. The `password`, `denyDownload`, and  `internal` fields apply only to external links, and `maxUseCount` only to invitation links. Without `linkId`, an  `internal` of false gives the portal default. In a public room, external links are never internal. There, a  change with `internal` true saves nothing. A past `expirationDate` of an external link leaves its date as it is.  It ignores the date for the primary link of a public or form-filling room. For an invitation link, a past date  returns 400. Only custom, public, and form-filling rooms take external links, and a form-filling room only its  primary one. A room has at most one invitation link, and a second one returns 403. While an admin restricts  external links, the call makes each external link it sets internal. Then, setting an external link in a public  room or deleting its primary link returns 403. Deleting the primary link of a form-filling room also returns 403  if that link is not internal. The call also returns 403 for an invitation link of a private room, a room  template, or too many links. It also returns 403 for a link type or access level the room does not take. The  call returns 400 for a too long title or password, a weak password, or an invalid `maxUseCount` or  `expirationDate`. It also returns 400 if the `linkId` of an invitation link is the ID of an account. If the room  does not exist, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`,  `linkPrivateKeyEnc`, and `linkProofHash`. A change of a link may leave them out. It may send only  `linkSecretWraps`, to add a manager\'s wrap of the link\'s secret. A new password sends a new `linkPrivateKeyEnc`  and `linkProofHash` with the same `linkPublicKey`. Such a link reads only and takes `passwordRequired` instead  of `password`. A new link without `passwordRequired` asks for a password. A changed link keeps its value, and  only new key fields may change it. Only a file link with `expirationDate` may set `passwordRequired` to false.  On other items, the call ignores `passwordRequired`, `linkSecretWraps`, and the key fields. A visitor opens such  a link only with its proof, through `POST api/2.0/files/share/{key}/password`. In a private room, only the room  owner and room managers set and revoke links. Other callers get 403. A new such link without key fields also  returns 403. One with other access or with `denyDownload` also returns 403. It also returns 403 if  `passwordRequired` is false on any other link. Such links are closed while the portal setting for them or the  encrypted rooms app is off. An archived room and a Virtual Data Room that restricts downloading also close them.  Then setting a link returns 403. Revoking returns 403 too in an archived room and while the app is off. It  returns 400 if `linkPublicKey` or `linkProofHash` is not base64 of 32 bytes. An empty or too long  `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A wrap in `linkSecretWraps` for  anybody but the room owner and room managers also returns 400. A new `linkId` that belongs to a user, a group,  or another link also returns 400. A changed link with another `linkPublicKey` also returns 400. A changed  `passwordRequired` without new key fields also returns 400. A change that meets a revocation of the link under  way returns 404. A change sent after the revocation sets a new link under that id.
         * @summary Set the room external or invitation link
         * @param {number | string} id The room the link belongs to, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {RoomLinkRequest} roomLinkRequest The link to create, change or revoke.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRoomLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-room-link/
         */
        async setRoomLink(id: number | string, roomLinkRequest: RoomLinkRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileShareWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setRoomLink(id, roomLinkRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.setRoomLink']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the members of a room in one call, and returns the access of the listed subjects. The call can add,  change, and remove members. Each entry names an account, a group, or the email of a person without an account.  An `access` of `None` removes the subject from the room. A member removed from an AI project also loses the chat  threads they created there, with their files. Requires the room manager role in the room. Other  callers get 403. The call changes data, and you can repeat it with the same body. It skips a subject that  already has the listed access, so a repeat sends no email. If `notify` is true, the portal emails the invitation  with `message`. A person who got the same invitation or access email for this room recently gets no new one. A  new `message` does not change this. The call ignores an entry without an access level. If a subject is listed  twice, the last level wins. An empty list changes nothing. The call skips subjects that the caller cannot see,  except current members that the room owner changes. So compare the answer with the request. Without `force`, the  call does not remove a member who has a form role. It reports this in `error` instead. The answer can also carry  a `warning`. The call returns 400 for an invalid or too long `email`, too many email invitations, or an invalid  `culture`. It returns 403 if an entry has an email and the portal forbids guest invitations. It also returns 403  if a subject cannot get the access, such as a user or guest as room manager. In a private room, a new member  without encryption keys also returns 403. A group also returns 403 there, but removing a group works. Such a  refusal changes nothing. If the room does not exist, the call returns 404.
         * @summary Set the room access rights
         * @param {number | string} id The room whose membership changes, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {RoomInvitationRequest} roomInvitationRequest The membership changes to apply, together with how the people concerned are notified.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRoomSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-room-security/
         */
        async setRoomSecurity(id: number | string, roomInvitationRequest: RoomInvitationRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomSecurityWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setRoomSecurity(id, roomInvitationRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.setRoomSecurity']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that exports the data of all original forms of a form filling room to the external  database. Requires editing access to a form filling room. Other callers get 403. Any other room also  returns 403. The call queues work and returns the job record. Repeat  `GET api/2.0/files/rooms/{id}/externaldbsync` until `isCompleted` is true. Then read `forms` for the result of each form. A form that fails does not stop  the others. It gets `success` false and its own `error`. While a job runs, a new call returns that job and  starts no second one. So you can repeat the call. After a job ends, a new call starts a new job. The new job  exports only the form data that the database does not have yet. The room keeps one job record. If no external  database is configured, the call returns 400 and queues nothing. If the room does not exist, the call returns  404.
         * @summary Start external DB sync
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startExternalDbSync operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-external-db-sync/
         */
        async startExternalDbSync(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ExternalDbSyncTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startExternalDbSync(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.startExternalDbSync']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that exports the index of a room to a spreadsheet, and returns the job. The room must  have indexing turned on. Requires a DocSpace admin or the room role room manager in this room. Other callers  get 403. It also returns 403 if the folder is not a room, the room is archived, or indexing is turned off. The  call queues work. Each account has one export job. If an earlier job still runs, the call returns that job and  starts nothing. So a repeated call during the export changes nothing. After the job ends, a new call replaces it  with a new job, which saves another spreadsheet. Repeat `GET api/2.0/files/rooms/indexexport` until  `isCompleted` is true. Then read `status` to tell success from failure or cancellation. The portal saves the  spreadsheet in the My documents section of the caller, not in the room. The `resultFileId` and `resultFileUrl`  fields of the job point to it. To cancel the job, use `DELETE api/2.0/files/rooms/indexexport`. If the room does  not exist or is a room template, the call returns 404.
         * @summary Start the room index export
         * @param {number} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-room-index-export/
         */
        async startRoomIndexExport(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startRoomIndexExport(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.startRoomIndexExport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Cancels the room index export job of the caller and deletes the job. Any signed-in user can call it. The call  acts only on the caller\'s own job, so you cannot stop the job of another account. The call changes data. If the  caller has no job, the call changes nothing, so you can repeat it. The cancellation is asynchronous. A job that  is already saving the file may still finish. A spreadsheet saved before the cancellation stays in the My  documents section of the caller. After this call, `GET api/2.0/files/rooms/indexexport` returns an empty body  until a new export starts. The response has no body and does not say whether a job was running.
         * @summary Terminate the room index export
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-room-index-export/
         */
        async terminateRoomIndexExport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateRoomIndexExport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.terminateRoomIndexExport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that moves a room from the Archive section back to Rooms, and returns the job record.  The room becomes writable again with its members, tags, logo, and links. The job does not restore the pins of  the members. To pin the room again, use `PUT api/2.0/files/rooms/{id}/pin`. Requires the room manager role in  the room. Other callers get 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is  true. The room may leave the archive before `finished` becomes true. You can repeat the call. A room that is not  archived stays where it is. The `deleteAfter` field sets only how long the finished record stays. A folder that  is not a room returns 403. A room with a file that is locked or being edited also returns 403. The call returns  404 if the room does not exist, was deleted, or is a room template. If a string `id` points to a storage account  that is not connected, the call returns 400.  Raises the `room.restored` webhook once the queued operation moves the room out of the archive, for AI agents too.
         * @summary Unarchive a room
         * @param {number | string} id The room to move, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {ArchiveRoomRequest} [archiveRoomRequest] The body of the request. It carries only the lifetime of the job record, so an empty object is a normal  request.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unarchiveRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unarchive-room/
         */
        async unarchiveRoom(id: number | string, archiveRoomRequest?: ArchiveRoomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileOperationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unarchiveRoom(id, archiveRoomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.unarchiveRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Unpins a room for the caller and returns the room. The call changes only the order of the room list of the  caller. The room, its members, and its contents stay the same. Unpinning frees a pin place of the account. AI  rooms have their own places. So use this call when `PUT api/2.0/files/rooms/{id}/pin` returns 403 for the  limit. Requires read access to the room. Other callers get 403. The call changes data, and you can repeat it.  A room that is not pinned returns 200 and changes nothing. So the answer does not show that the room was  pinned. An archived room or a folder that is not a room returns 403. If the room does not exist or was  deleted, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400.
         * @summary Unpin a room
         * @param {number | string} id The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for unpinRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unpin-room/
         */
        async unpinRoom(id: number | string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.unpinRoom(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.unpinRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the settings of a room and returns the whole room. The call changes only the fields in the body. An  empty body changes nothing. Requires the room manager role in the room. Other callers get 403. A DocSpace  admin without an invitation also gets 403. The call changes data, and you can repeat it with the same body.  The portal deletes an uploaded image after use. So a repeated `logo` or uploaded `watermark.imageUrl` returns  404. After each call with `lifetime`, the portal waits 6 hours by default before it deletes expired files. The  call trims a `title` and cleans it as at room creation. A blank `title` changes nothing. The `tags` array  replaces all tags of the room, and an empty array removes them. An empty `color` restores the default color. An  empty `cover` removes the cover. A `quota` of `-1` removes the custom limit. Any other negative `quota` restores  the portal default. A positive `quota` works only while the room quota feature is turned on. If you turn on  `indexing`, the call renumbers the room contents. The call returns 400 if the body has a property that the room  update does not define. It also returns 400 for `chatSettings` in a room that is not an AI room. A private room  with `indexing`, `lifetime`, or `watermark` also returns 400. If a new logo or watermark image does not fit the  portal storage quota, the call returns 402. It returns 403 for a room in Trash or in the archive, or a `quota`  over the portal limit. It also returns 403 if `logo.tmpFile` is not an image the caller uploaded. If the room or  the uploaded image does not exist, the call returns 404. To crop and set only a logo, use  `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook on every successful call, even one that changes nothing. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base. Raises the `folder.updated` webhook instead when the ID is a folder inside the room, not the room itself.
         * @summary Update a room
         * @param {number | string} id The room to update, named by the identifier that `GET api/2.0/files/rooms` reports for it.
         * @param {UpdateRoomRequest} updateRoomRequest The fields to change. Only the properties present in the object are applied, and a property that the object  does not define is rejected instead of being ignored.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room/
         */
        async updateRoom(id: number | string, updateRoomRequest: UpdateRoomRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateRoom(id, updateRoomRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.updateRoom']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Renames a custom room tag of the portal. Every room with this tag then shows the new name. Use the old name  exactly as `GET api/2.0/files/tags` returns it. Requires a DocSpace admin. Other callers get 403. A room admin  can create tags but also gets 403 here. The call changes data, and a repeated call returns 404. It returns the  new name. After the rename, a `tags` filter of `GET api/2.0/files/rooms` with the old name finds no rooms. If  no tag has the old name, the call returns 404. The call returns 400 if a name is empty, has only spaces, or is  too long. It also returns 400 if any tag already has the new name, even this tag. So you cannot merge two tags.
         * @summary Rename a room tag
         * @param {UpdateTagRequestDto} [updateTagRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateRoomTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room-tag/
         */
        async updateRoomTag(updateTagRequestDto?: UpdateTagRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateRoomTag(updateTagRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.updateRoomTag']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Saves an image in temporary storage and returns its path. This is the first step of setting a room logo, and  no room changes. Then pass the path as `tmpFile` to `POST api/2.0/files/rooms/{id}/logo` with the crop area.  Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data in temporary storage  only, and each call creates a new path. So you can repeat it. Send the image as multipart form data. The call  uses the first file and ignores other parts. It converts the image to PNG and scales it down to fit 1280 by 1280  pixels. The call returns 400 if the request is not a multipart form or has no file. It also returns 400 if the  image is empty, over the size limit, or not a readable PNG or JPEG.
         * @summary Upload a room logo image
         * @param {File} [file] The image data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-room-logo/
         */
        async uploadRoomLogo(file?: File, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UploadResultWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.uploadRoomLogo(file, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RoomsApi.uploadRoomLogo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * RoomsApi - factory interface
 * @export
 */
export const RoomsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = RoomsApiFp(configuration)
    return {
        /**
         * Adds tags to a room and returns the room with all its tags. All rooms of the portal share one set of tags. The  call creates each name that the portal does not have yet. Requires the room manager role in the room, or a  DocSpace admin. Other callers get 403. An archived room also returns 403. The call changes data, and you can  repeat it with the same body. It keeps the tags that the room already has. An empty list changes nothing. A  tag has no ID, so the call finds it by name. To list the existing names, use `GET api/2.0/files/tags`. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404. To  remove tags from a room, use `DELETE api/2.0/files/rooms/{id}/tags`. The tags then stay in the portal.
         * @summary Attach tags to a room
         * @param {RoomsApiAddRoomTagsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for addRoomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-room-tags/
         * @throws {RequiredError}
         */
        addRoomTags(requestParameters: RoomsApiAddRoomTagsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.addRoomTags(requestParameters.id, requestParameters.batchTagsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that moves a room to the Archive section, and returns the job record. Members can still  read an archived room. Only deleting or unarchiving the room changes it. No one can create, rename, or edit  files in it, or change its settings, tags, logo, or links. Requires the room manager role in the room. Other  callers get 403. A DocSpace admin without an invitation also gets 403. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. You can repeat the call on an archived room. The `deleteAfter`  field sets only how long the finished record stays. A room of the AI hub section cannot be archived and returns  403. To remove one, use `DELETE api/2.0/files/rooms/{id}`. A folder that is not a room also returns 403.  A room with a file that is locked or being edited also returns 403. If the room does not exist or is a room  template, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400. To restore the room, use `PUT api/2.0/files/rooms/{id}/unarchive`.  Raises the `room.archived` webhook once the queued operation moves the room to the archive, for an AI agent as well.
         * @summary Archive a room
         * @param {RoomsApiArchiveRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for archiveRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/archive-room/
         * @throws {RequiredError}
         */
        archiveRoom(requestParameters: RoomsApiArchiveRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationWrapper> {
            return localVarFp.archiveRoom(requestParameters.id, requestParameters.archiveRoomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the cover image and the background color of a room, and returns the room. You can send either field  alone. An empty `cover` removes the cover, and an empty `color` restores the default. An empty body changes  nothing. The room shows its cover only while it has no logo. A logo from `POST api/2.0/files/rooms/{id}/logo`  hides the cover but keeps it. Requires the room manager role in the room. Other callers get 403. An archived  room also returns 403. The call changes data, and you can repeat it with the same body. The cover stays after  archiving and unarchiving. The call returns 400 for an unknown `cover` or an invalid `color`. If the room does  not exist or was deleted, the call returns 404.  Raises the `room.updated` webhook when the color or the cover changes. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Change the room cover
         * @param {RoomsApiChangeRoomCoverRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeRoomCover operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-room-cover/
         * @throws {RequiredError}
         */
        changeRoomCover(requestParameters: RoomsApiChangeRoomCoverRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.changeRoomCover(requestParameters.id, requestParameters.coverRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a room in the Rooms section and returns it. The call creates an Instructions room, a Knowledge room, or  an AI project in the AI rooms section instead. You cannot change `roomType` after this call. Requires a DocSpace  admin or a room admin. Other callers get 403. At the room limit or on a restricted tariff, a user or a guest  gets 402. It comes instead of the 403 for the user type, not of the other 403s. For AI rooms, the AI agent limit  applies instead. The call changes data. Do not repeat it. Each call creates another room. A repeat with the same  `logo` returns 404 but still creates a room. That room has no logo, tags, or primary external link. The call  adds the tag names that the portal does not have yet. A public room and a form filling room get a primary  external link. To invite members, use `PUT api/2.0/files/rooms/{id}/share` after this call. The call returns 400  if `title` is blank, `cover` is unknown, or `share` is not empty. It also returns 400 if `private` is set  together with `indexing`, a lifetime, or a watermark. A private public room, form filling room, or AI agent also  returns 400. Nothing is created then. A room of the AI rooms section also returns 400 with settings that do not  apply to its type. The call returns 402 if the portal reached the room limit of its plan. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. AI rooms count toward the AI  agent limit instead. A logo that does not fit into the storage quota also returns 402. The call returns 403 if  `quota` is set while room quotas are turned off, or is over the portal limit. For AI rooms, the AI agent quota  decides. It also returns 403 for a public room while the portal forbids external sharing. A private room also  returns 403 if the caller has no encryption keys. It also returns 403 while the end-to-end encrypted rooms app  is off. A Knowledge room returns 403 while vectorization is turned off. An AI project returns 403 while the  portal has no AI service and no AI provider. It also returns 403 while AI features are turned off. If  `logo.tmpFile` names no uploaded picture, or one already used, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`, `AiProjectRoom`, `InstructionsRoom` or `KnowledgeRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom` or `AiProjectRoom`. Raises the `skillSet.created` webhook instead when `roomType` is `InstructionsRoom`. Raises the `knowledgeBase.created` webhook instead when `roomType` is `KnowledgeRoom`.
         * @summary Create a room
         * @param {RoomsApiCreateRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room/
         * @throws {RequiredError}
         */
        createRoom(requestParameters: RoomsApiCreateRoomRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper> {
            return localVarFp.createRoom(requestParameters.createRoomRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that creates a room in the Rooms section from a room template. Requires read access to the template  and the right to create rooms. Other callers get 403. A user or a guest cannot create rooms. The call queues  work and returns the progress record of the job. The room does not exist yet when the response arrives. Repeat  `GET api/2.0/files/rooms/fromtemplate/status` until `isCompleted` is true. Then take `roomId` from it. A  non-empty `error` means that the job failed. The job fails if the template is a public room while the portal  forbids external sharing. It also fails if the portal reached the room limit of its plan. The same holds if the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The portal keeps one job record per  account. Starting a new job deletes the record of a finished one. Wait for the running job to end before you  start the next one. Settings that the body leaves out come from the template. With `copyLogo`, the call ignores  `logo`. The call returns 400 if `title` is blank or `private` is true. No private room is made from a template.  It returns 403 if `quota` is set while the quota for this kind of room is turned off. If no room template has  the `templateId`, the call returns 404.  Raises the `room.created` webhook once the queued operation builds the room. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for a room built from an AI agent template. Raises the `agent.updated` webhook instead for such a room with `quota`.
         * @summary Create a room from the template
         * @param {RoomsApiCreateRoomFromTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createRoomFromTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-from-template/
         * @throws {RequiredError}
         */
        createRoomFromTemplate(requestParameters: RoomsApiCreateRoomFromTemplateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<RoomFromTemplateStatusWrapper> {
            return localVarFp.createRoomFromTemplate(requestParameters.createRoomFromTemplateDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets an uploaded image as the room logo, and returns the room with the URLs of four logo sizes. First,  upload the image with `POST api/2.0/files/logos`. Then pass the returned path in `tmpFile`. An empty `tmpFile`  changes nothing. Use `x`, `y`, `width`, and `height` to crop the image. A position without a size returns 400,  but a size without a position works. The logo hides the cover of the room. If you delete the logo, the room  shows the cover again. Requires the room manager role in the room. Other callers get 403. An archived room  also returns 403. The call changes data. The portal deletes the uploaded image after this call, so a repeated  call returns 404. A path that another account uploaded returns 403. The call returns 400 for a crop outside  the image or a value out of range. If the logo does not fit the portal storage quota, the call returns 402. If  the room does not exist, the call returns 404.  Raises the `room.updated` webhook when a logo is given in `tmpFile`. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Set the room logo
         * @param {RoomsApiCreateRoomLogoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-logo/
         * @throws {RequiredError}
         */
        createRoomLogo(requestParameters: RoomsApiCreateRoomLogoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.createRoomLogo(requestParameters.id, requestParameters.logoRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a custom room tag in the portal catalog and returns its name. The tag belongs to the portal, not to the  caller. Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data. If a tag with  this name exists, the call returns that tag and creates nothing. So you can repeat it with the same body. Use  the returned name in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag calls. To attach the  tag to a room, use `PUT api/2.0/files/rooms/{id}/tags`. That call also creates a missing tag. To read the  catalog, use `GET api/2.0/files/tags`. The call returns 400 if the name is missing, empty, has only spaces, or  is too long.
         * @summary Create a room tag
         * @param {RoomsApiCreateRoomTagRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createRoomTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-tag/
         * @throws {RequiredError}
         */
        createRoomTag(requestParameters: RoomsApiCreateRoomTagRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.createRoomTag(requestParameters.createTagRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that creates a room template from a room, and returns the job state. The portal saves the template  in the Templates section. The template takes the type, indexing, storage limit, lifetime, download, and  watermark settings of the room. The job copies the files and ordinary subfolders of the room, but not its  service subfolders. Requires room manager access to the source room. Other callers get 403, even a DocSpace  admin. The call queues work. Poll `GET api/2.0/files/roomtemplate/status` until `isCompleted` is true, then read  `templateId`. While a job of the caller runs, a repeated call starts nothing and returns its state. After the  job ends, a repeated call creates another template. If `public` is true, the call ignores `share` and `groups`  and shares the template with everyone. If `copyLogo` is true, the call ignores `logo`. If `roomId` is not a  room of the Rooms section, the call returns 404. The call returns 403 if the room is archived or private. It  also returns 403 if `quota` is set while room quotas are turned off. The call returns 400 if `roomId` is  missing, `title` is empty, or a value breaks its limits.  Raises the `room.created` webhook for the new template, once the queued operation builds it. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for an AI agent template. Raises the `agent.updated` webhook instead for an AI agent template with `quota`.
         * @summary Create a room template
         * @param {RoomsApiCreateRoomTemplateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createRoomTemplate operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-template/
         * @throws {RequiredError}
         */
        createRoomTemplate(requestParameters: RoomsApiCreateRoomTemplateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<RoomTemplateStatusWrapper> {
            return localVarFp.createRoomTemplate(requestParameters.roomTemplateDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a room in the Rooms section from a folder of a connected third-party storage account. The files of the  room stay in that storage. First, connect the storage account for rooms with `POST api/2.0/files/thirdparty`.  Requires a DocSpace admin or a room admin who connected this storage account. Other callers get 403. The call  changes data. One storage account backs only one room. So a repeated call returns 403. With `createAsNewFolder`,  the room is a new subfolder named after `title`. Otherwise the folder from the path becomes the room, and the  call ignores `tags` and `logo`. The call ignores `indexing` and `denyDownload` in both modes. A public room and  a form filling room get a primary external link. To read it, use `GET api/2.0/files/rooms/{id}/link`. The call  returns 400 if the storage account is not connected. It returns 402 if the portal reached the room limit of its  plan. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It  returns 403 if the storage account was not connected for rooms. It also returns 403 for a public room while the  portal forbids external sharing. A room type of the AI rooms section also returns 403. With `createAsNewFolder`,  a subfolder that cannot be created also returns 403. If a storage other than SharePoint is full, the call can  return 400 instead. The user has to free up space there first. If `id` is not a folder of a connected storage  account, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom`.
         * @summary Create a third-party room
         * @param {RoomsApiCreateRoomThirdPartyRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createRoomThirdParty operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-room-third-party/
         * @throws {RequiredError}
         */
        createRoomThirdParty(requestParameters: RoomsApiCreateRoomThirdPartyRequest, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper> {
            return localVarFp.createRoomThirdParty(requestParameters.id, requestParameters.createThirdPartyRoomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes custom room tags from the portal catalog and removes them from every room. The rooms and their content  stay. Requires a DocSpace admin. Other callers get 403. A room admin can create tags but also gets 403 here. The  call cannot be undone. Creating the name again with `POST api/2.0/files/tags` restores the tag but not its  rooms. The call matches names, ignoring case on MySQL, and skips names that are not in the catalog. An empty  list changes nothing. So a success does not prove that a tag was deleted, and you can repeat the call. To check  a tag first, use `GET api/2.0/files/tags/{tagName}/haslinks`. The response has no body. To remove a tag from one  room only, use `DELETE api/2.0/files/rooms/{id}/tags`. The call returns 400 if `names` is missing, or a name is  empty, has only spaces, or is too long.
         * @summary Delete the custom room tags
         * @param {RoomsApiDeleteCustomTagsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteCustomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-custom-tags/
         * @throws {RequiredError}
         */
        deleteCustomTags(requestParameters: RoomsApiDeleteCustomTagsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteCustomTags(requestParameters.batchTagsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that deletes a room with all its contents, and returns the job record. The job does  not move the room to Trash, so the deletion cannot be undone. An archived room is deleted the same way. Requires the right  to delete the room. Other callers get 403. The call checks the right before it queues the job. The job checks  it again, so read the `error` of the finished job. Repeat `GET api/2.0/files/fileops` until `finished` is  true. You can also read the record by its `id`. The portal keeps the record until you read it once after the  job ends. The job ignores `deleteAfter` in the body. If the room does not exist, the call returns 404. A repeat  after the job ends also returns 404. A repeat while the job runs queues a second job. If a string `id` points to  a storage account that is not connected, the call returns 400.  Raises the `room.deleted` webhook once the queued operation deletes the room. Raises the `agent.deleted` webhook instead when the room is an AI agent. Raises the `skillSet.deleted` webhook instead when the room is a skill set. Raises the `knowledgeBase.deleted` webhook instead when the room is a knowledge base.
         * @summary Remove a room
         * @param {RoomsApiDeleteRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room/
         * @throws {RequiredError}
         */
        deleteRoom(requestParameters: RoomsApiDeleteRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationWrapper> {
            return localVarFp.deleteRoom(requestParameters.id, requestParameters.deleteRoomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the logo of a room and returns the room with empty logo URLs. The room then shows its cover and color  again. To change the cover, use `POST api/2.0/files/rooms/{id}/cover`. The call changes nothing else in the  room. Requires the room manager role in the room. Other callers get 403. An editor of the room also gets 403.  An archived room also returns 403. The call changes data, and you can repeat it. A room without a logo  returns 200. If the room does not exist or was deleted, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400. To set a new logo, use  `POST api/2.0/files/logos`, then `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook when the room had a logo. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
         * @summary Remove a room logo
         * @param {RoomsApiDeleteRoomLogoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-logo/
         * @throws {RequiredError}
         */
        deleteRoomLogo(requestParameters: RoomsApiDeleteRoomLogoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.deleteRoomLogo(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Removes tags from a room and returns the room with its other tags. The tags stay in the portal and on other  rooms, even a tag that has no rooms left. To delete a tag from the portal, use `DELETE api/2.0/files/tags`.  Requires the room manager role in the room, or a DocSpace admin. Other callers get 403. An archived room also  returns 403. The call changes data, and you can repeat it with the same body. It skips names that the portal  or the room does not have. So check the returned tags to see what changed. An empty list changes nothing. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404.
         * @summary Detach tags from a room
         * @param {RoomsApiDeleteRoomTagsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteRoomTags operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-room-tags/
         * @throws {RequiredError}
         */
        deleteRoomTags(requestParameters: RoomsApiDeleteRoomTagsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.deleteRoomTags(requestParameters.id, requestParameters.batchTagsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the record of the job that exports form data of a form filling room to the external database. Requires  editing access to a form filling room. Other callers get 403. Any other room also returns 403. The call is  read-only. This is the call to poll after `POST api/2.0/files/rooms/{id}/externaldbsync`. Repeat it until  `isCompleted` is true. Then read the result of each form in `forms`. The body is empty if the room has no job.  The record belongs to the room, so every member with editing access sees the same job. If the room does not  exist, the call returns 404.
         * @summary Get external DB sync status
         * @param {RoomsApiGetExternalDbSyncStatusRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getExternalDbSyncStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-external-db-sync-status/
         * @throws {RequiredError}
         */
        getExternalDbSyncStatus(requestParameters: RoomsApiGetExternalDbSyncStatusRequest, options?: RawAxiosRequestConfig): AxiosPromise<ExternalDbSyncTaskWrapper> {
            return localVarFp.getExternalDbSyncStatus(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the files of a room that are new for the caller, grouped by the day of the last change. The newest  day comes first, and in each day the newest file comes first. The list has only files, including files in  subfolders at any depth. A new folder is not an entry. Changes of the caller are never new for the caller. A  deleted file leaves the list. Requires read access to the room. Other callers get 403. The call is read-only  and keeps the new-item marks. Opening the room with `GET api/2.0/files/rooms/{id}` clears them, so call this  one first. An empty array means that nothing is new. A folder in Trash returns 403. If the room does not  exist or was deleted, the call returns 404. If a string `id` points to a storage account that is not  connected, the call returns 400. To read the new items of all rooms, use `GET api/2.0/files/rooms/news`.
         * @summary Get new items in a room
         * @param {RoomsApiGetNewRoomItemsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getNewRoomItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-new-room-items/
         * @throws {RequiredError}
         */
        getNewRoomItems(requestParameters: RoomsApiGetNewRoomItemsRequest, options?: RawAxiosRequestConfig): AxiosPromise<NewItemsFileEntryBaseArrayWrapper> {
            return localVarFp.getNewRoomItems(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether a room template is shared with everyone. If `true`, the Everyone group has read access. Then any  user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`. If `false`, only  the owner of the template and the users it is shared with can use it. Requires read access to the template.  Other callers get 403, even a DocSpace admin. The user types user and guest always get 403. The call is  read-only. It returns 404 if `id` is an ordinary room, a deleted template, or unknown. If `id` is less than 1,  the call returns 400. To change the setting, use `PUT api/2.0/files/roomtemplate/public`.
         * @summary Get room template public access
         * @param {RoomsApiGetPublicSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPublicSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-public-settings/
         * @throws {RequiredError}
         */
        getPublicSettings(requestParameters: RoomsApiGetPublicSettingsRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.getPublicSettings(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one page of the root folder of an Instructions room. Its Markdown files are the skills of the AI chat.  The response has the same shape as `GET api/2.0/files/{folderId}`. Requires read access to the room. Other  callers get 403. The call is read-only. To find Instructions rooms, use the `withAiFolder` filter of  `GET api/2.0/files/rooms`. The call returns 404 if the room does not exist or is not an Instructions room. It  returns 400 if `count` is out of range or `startIndex` is negative.
         * @summary Get the skills folder of an Instructions room
         * @param {RoomsApiGetRoomAiFolderRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomAiFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-ai-folder/
         * @throws {RequiredError}
         */
        getRoomAiFolder(requestParameters: RoomsApiGetRoomAiFolderRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderContentWrapper> {
            return localVarFp.getRoomAiFolder(requestParameters.id, requestParameters.filterType, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the built-in cover images for rooms. Each entry has the ID for `POST api/2.0/files/rooms/{id}/cover` and  the image as vector markup. The list is the same for all portals, rooms, accounts, and languages. The IDs do  not change, so you can store them. The images can change between product versions. Any signed-in user can  call it. A guest who has nothing shared on the portal gets 403. The call is read-only. Only the IDs of this  list are valid covers when you create or change a room.
         * @summary Get room cover gallery
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomCovers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-covers/
         * @throws {RequiredError}
         */
        getRoomCovers(options?: RawAxiosRequestConfig): AxiosPromise<CoversResultArrayWrapper> {
            return localVarFp.getRoomCovers(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the progress of the job that `POST api/2.0/files/rooms/fromtemplate` started for your account. Any  signed-in user can call it. The call shows only the job of your own account. The call is read-only. This is  the call to poll. Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}`  to read the room. The record stays after the job ends, until you start the next job. The body is empty if  your account has no record. It is also empty if the portal cannot read the job queue. So an empty body does  not prove that no job was started.
         * @summary Get the room creation progress
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-creating-status/
         * @throws {RequiredError}
         */
        getRoomCreatingStatus(options?: RawAxiosRequestConfig): AxiosPromise<RoomFromTemplateStatusWrapper> {
            return localVarFp.getRoomCreatingStatus(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the room index export job of the caller, started with `POST api/2.0/files/rooms/{id}/indexexport`.  Each account has at most one job, whatever room it exports. Any signed-in user can call it. The call is  read-only. This is the call to poll. Repeat it until `isCompleted` is true. The `isCompleted` field is also true  for a failed or cancelled job. So read `status` for the result and `error` for the message. The `percentage`  field changes in large steps and does not show the remaining time. After a successful export, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to the spreadsheet in the My documents section of the caller. If the  account has no job or cancelled it, the response body is null. The job stays after completion until the next  export replaces it.
         * @summary Get the room index export
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-index-export/
         * @throws {RequiredError}
         */
        getRoomIndexExport(options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.getRoomIndexExport(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one room with its settings and the access level of the caller. Requires read access to the room. Other  callers get 403. A DocSpace admin can read any room without an invitation, except a private room. An anonymous  caller needs a valid external link to the room. Without one, the call returns 401. The call is read-only, except  for the new-item marks. It clears the marks of the caller in this room, so `newForMe` becomes 0. To read the new  items first, use `GET api/2.0/files/rooms/{id}/news`. The call also returns archived rooms. Their root section,  not a flag, shows that they are archived. The call returns 404 for a deleted or unknown room, or a room in a  section the caller cannot see. If a string `id` points to a storage account that is not connected, the call  returns 400. To find room IDs, use `GET api/2.0/files/rooms`.
         * @summary Get room information
         * @param {RoomsApiGetRoomInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-info/
         * @throws {RequiredError}
         */
        getRoomInfo(requestParameters: RoomsApiGetRoomInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.getRoomInfo(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the links of a room. If `type` is set, the list has only links of this type. Otherwise, it has  invitation and external links together. Each entry has the address, title, access, expiration, and the flag of the primary external link.  Invitation links also show how many uses are left. Public and form-filling rooms get an external link when  they are created. So an empty list there means that the link was revoked. Other rooms start with no links.  Collaboration and virtual data rooms can have only an invitation link. Requires read access to the room.  Other callers get 403. A member without the right to see the links gets an empty list. The call is  read-only. It returns at most the first 100 links and ignores paging parameters. The count in the response is  the number of entries sent. If the room does not exist, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400.
         * @summary Get the room links
         * @param {RoomsApiGetRoomLinksRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-links/
         * @throws {RequiredError}
         */
        getRoomLinks(requestParameters: RoomsApiGetRoomLinksRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.getRoomLinks(requestParameters.id, requestParameters.type, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one page of the members of a room with their access. The list starts with the owner, then room  managers, groups, other members, guests, and pending invitations. Use `filterType` to select what the call  lists. By default, it lists accounts and groups, without links. To read the links, use  `GET api/2.0/files/rooms/{id}/links`. Use `filterValue` to match the display name. A pending invitation  matches by its email. Requires read access to the room. Other callers get 403. A DocSpace admin can read the  list of any room. The call is read-only. Use `startIndex` and `count` to page through the list. The order  stays the same between calls. The response headers carry the total. To list links here, the caller needs the  right to see the links. Without it, the call returns an empty page. A `count` out of range returns 400. If the  room does not exist, the call returns 404.
         * @summary Get the room access rights
         * @param {RoomsApiGetRoomSecurityInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomSecurityInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-security-info/
         * @throws {RequiredError}
         */
        getRoomSecurityInfo(requestParameters: RoomsApiGetRoomSecurityInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareArrayWrapper> {
            return localVarFp.getRoomSecurityInfo(requestParameters.id, requestParameters.filterType, requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the names of the custom room tags that the caller can see, as an array of strings. Any signed-in user  can call it. A DocSpace admin gets the whole catalog, including tags that no room has. Any other caller gets  only the tags of the active rooms that it can see, without repeats. So an empty list  means that the caller sees no tagged room. The call is read-only. The list has no total, so a page shorter than  `count` is the last one. Use these names in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag  calls. To create a tag, use `POST api/2.0/files/tags`. To check whether a tag is in use, use  `GET api/2.0/files/tags/{tagName}/haslinks`. The call returns 400 if `count` or `startIndex` is out of range.
         * @summary Get available room tags
         * @param {RoomsApiGetRoomTagsInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomTagsInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-tags-info/
         * @throws {RequiredError}
         */
        getRoomTagsInfo(requestParameters: RoomsApiGetRoomTagsInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringArrayWrapper> {
            return localVarFp.getRoomTagsInfo(requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the room template job that the caller started with `POST api/2.0/files/roomtemplate`. Any  signed-in user can call it. The call is read-only and reports only the jobs of the caller. If the caller has  started none, the call returns no status object. This is the call to poll. Repeat it until `isCompleted` is  true, then read `templateId`. Use `isCompleted`, not `progress`, as the end signal. After the job ends, the call  returns the same state until the caller starts another job.
         * @summary Get room template creation status
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomTemplateCreatingStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-room-template-creating-status/
         * @throws {RequiredError}
         */
        getRoomTemplateCreatingStatus(options?: RawAxiosRequestConfig): AxiosPromise<RoomTemplateStatusWrapper> {
            return localVarFp.getRoomTemplateCreatingStatus(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one page of the rooms of a portal section. The `searchArea` parameter picks the section, by default the  active rooms. The other parameters filter the rooms by type, title, tags, member, owner, storage, quota,  privacy, and metadata. A room must match all filters. Any signed-in user can call it. If the caller cannot read  the section, the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace  admin sees all rooms but the private rooms they are not in. While the encrypted rooms app is off, the list has  no private room. So an empty list means that the caller sees no matching room. The call is read-only, except  that it stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved.  Without `sortBy`, the call uses the stored order. The rooms come in `folders`, and `files` stays empty. The  `current` field describes the section, and `total` counts all matching rooms before paging. To read one room,  use `GET api/2.0/files/rooms/{id}`. The call returns 400 if `tags` is not a JSON array, `sortBy` is unknown, or  the metadata filter is invalid.
         * @summary Get rooms
         * @param {RoomsApiGetRoomsFolderRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomsFolder operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-folder/
         * @throws {RequiredError}
         */
        getRoomsFolder(requestParameters: RoomsApiGetRoomsFolderRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FolderContentWrapper> {
            return localVarFp.getRoomsFolder(requestParameters.type, requestParameters.subjectId, requestParameters.subjectOwnerId, requestParameters.searchArea, requestParameters.withoutTags, requestParameters.tags, requestParameters.excludeSubject, requestParameters.provider, requestParameters.quotaFilter, requestParameters.storageFilter, requestParameters.privacyFilter, requestParameters.withAiFolder, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, requestParameters.groupId, requestParameters.metadataTemplateId, requestParameters.metadataFilters, requestParameters.includeHiddenMetadata, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the items marked as new for the caller in all active rooms. The list is grouped by the day of the  change, then by room. Any signed-in user can call it. An item is new when another user creates or changes it in  a room that the caller has opened. So the list never has the caller\'s own changes. The list has only files,  including files in subfolders at any depth. A new subfolder is not an item. Days come newest first. Inside a  day, rooms and files follow the same order by change time. The call is read-only and does not clear the marks.  Opening the room with `GET api/2.0/files/rooms/{id}` clears them. An empty array means that the caller has  nothing new. To get the new items of one room, use `GET api/2.0/files/rooms/{id}/news`.
         * @summary Get new items in all rooms
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomsNewItems operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-new-items/
         * @throws {RequiredError}
         */
        getRoomsNewItems(options?: RawAxiosRequestConfig): AxiosPromise<NewItemsRoomNewItemsArrayWrapper> {
            return localVarFp.getRoomsNewItems(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the primary external link of a room, the address for people outside the portal. Public and form-filling  rooms get this link when they are created. If the room has no primary link yet, the call creates one. Requires  read access to the room. Other callers get 403. To create the link, the caller also needs the right to manage  the links of the room. Without it, the call returns 403. The call is read-only, except when it creates the link.  A repeated call returns the same link. An archived public room still returns its link to room managers. Other  members get 403. The entry is the same as in `GET api/2.0/files/rooms/{id}/links`, with the primary flag set. It  includes the request token that must go with the address. The call also returns 403 if the room type takes no  external links. An admin rule that allows external links only in public rooms also returns 403. If the link was  revoked, the call returns 404 and creates no new link. If the room does not exist, the call also returns 404. If  a string `id` points to a storage account that is not connected, the call returns 400. For a private room, the  call returns 403 and creates no link.
         * @summary Get the room primary external link
         * @param {RoomsApiGetRoomsPrimaryExternalLinkRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomsPrimaryExternalLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-primary-external-link/
         * @throws {RequiredError}
         */
        getRoomsPrimaryExternalLink(requestParameters: RoomsApiGetRoomsPrimaryExternalLinkRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareWrapper> {
            return localVarFp.getRoomsPrimaryExternalLink(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether any room still has the named tag. Run it before you delete the tag from the catalog. Requires a  DocSpace admin. Other callers get 403. The call is read-only. It returns `true` if at least one active or  archived room has the tag. Then `DELETE api/2.0/files/tags` would remove the tag from those rooms. After you  remove the tag from its last room, the call returns `false`. If the last room with the tag is deleted, the  portal deletes the tag too. Then the call returns 404. Send the name in the path and also as the `tagName` query  parameter. The call reads only the query value. On MySQL, the name match ignores case. If no tag has this name,  or the query has no `tagName`, the call returns 404.
         * @summary Check room tag usage
         * @param {RoomsApiHasTagLinksRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for hasTagLinks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/has-tag-links/
         * @throws {RequiredError}
         */
        hasTagLinks(requestParameters: RoomsApiHasTagLinksRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.hasTagLinks(requestParameters.tagName2, requestParameters.tagName, options).then((request) => request(axios, basePath));
        },
        /**
         * Pins a room to the top of the room list of the caller, and returns the room. Other members do not see the pin.  Pinned rooms stay above other rooms with any sort or filter. Their order among themselves stays the same.  Archiving removes the pin, so pin an unarchived room again. Requires read access to the room. Other callers  get 403. A guest and a DocSpace admin without an invitation can also pin it. The call changes data, and you can  repeat it. By default, an account can pin up to 10 rooms. AI agents and AI rooms have their own limits. Over  the limit, the call returns 403. To free a place, use `PUT api/2.0/files/rooms/{id}/unpin`. An archived room  or a folder that is not a room also returns 403. If the room does not exist, the call returns 404. If a  string `id` points to a storage account that is not connected, the call returns 400.
         * @summary Pin a room
         * @param {RoomsApiPinRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for pinRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/pin-room/
         * @throws {RequiredError}
         */
        pinRoom(requestParameters: RoomsApiPinRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.pinRoom(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Renumbers the items directly in a room from 1, without gaps or repeats, and returns the room. The items keep  their order. The call moves, renames, copies, or deletes nothing. Files and folders share one sequence. The  call does not change the numbers inside subfolders. The call is meant for rooms with `indexing` turned on,  where lists follow this order. A room without indexing also accepts it. Requires the room manager role in the  room. Other callers get 403. An archived room also returns 403. The call changes data, and you can repeat it.  A second call changes nothing. If the room does not exist or was deleted, the call returns 404. If a string  `id` points to a storage account that is not connected, the call returns 400.
         * @summary Reorder room contents
         * @param {RoomsApiReorderRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for reorderRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/reorder-room/
         * @throws {RequiredError}
         */
        reorderRoom(requestParameters: RoomsApiReorderRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.reorderRoom(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends the room invitation email again to invited members. If `resendAll` is true, the call sends it to every  pending invitation of the room and ignores `usersIds`. Otherwise, it sends it only to the accounts in  `usersIds`. The call skips accounts that are not room members or that the caller cannot see. If `resendAll` is  false and `usersIds` is empty, the call does nothing. So a 200 does not prove that an email was sent. Requires  the room manager role in the room. Other callers get 403. An archived room also returns 403. The call changes no  data. Do not repeat it. By default, a member who got this invitation in the last 10 minutes gets no new email.  After that, each call sends the email again. The link in the earlier email stays valid. The response has no  body. A body that cannot be read returns 400. If the room does not exist or is a room template, the call returns  404.
         * @summary Resend the room invitations
         * @param {RoomsApiResendEmailInvitationsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for resendEmailInvitations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/resend-email-invitations/
         * @throws {RequiredError}
         */
        resendEmailInvitations(requestParameters: RoomsApiResendEmailInvitationsRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.resendEmailInvitations(requestParameters.id, requestParameters.userInvitation, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one page of the rooms of a portal section that match a metadata filter. The `searchArea` field picks  the section, by default the active rooms, and `type` limits the room types. The `searchArea` field can also  pick the private rooms section. The active rooms do not include private rooms. With only `metadataTemplateId`,  the call keeps the rooms that have this template. A room must match every condition of `metadataFilters`. The  call searches the `filterValue` text in room titles and metadata values. All given filters combine, and a body  without them lists the whole section. Take the template and field IDs from  `GET api/2.0/files/metadata/templates`. Any signed-in user can call it. If the caller cannot read the section,  the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace admin sees all  rooms. So an empty list means that the caller sees no matching room. The call is read-only, except that it  stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved. Without  `sortBy`, the call uses the stored order. You can repeat it with the same body. The rooms come in `folders`, and  `files` stays empty. The `total` field counts all matching rooms before paging. To filter by tags, member,  owner, storage, quota, or privacy, use `GET api/2.0/files/rooms`. The call returns 400 for an unknown template  or field, a field outside the template, or more than 20 conditions. It also returns 400 for an unknown `sortBy`.
         * @summary Search the rooms by metadata
         * @param {RoomsApiSearchRoomsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for searchRooms operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-rooms/
         * @throws {RequiredError}
         */
        searchRooms(requestParameters: RoomsApiSearchRoomsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FolderContentWrapper> {
            return localVarFp.searchRooms(requestParameters.roomsMetadataSearchRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes whether a room template is shared with everyone. If `public` is true, the Everyone group gets read  access. Then any user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`.  If `public` is false, the Everyone group loses access. In both cases, the call removes access for all other  users and groups of the template. This includes the users from `share` at creation. So you cannot add one  recipient with this call. Only the owner of the template can call it. Other callers get 403, even the portal  owner. The call changes data and returns nothing. You can repeat it with the same body. The call returns 404 if  `id` is an ordinary room or unknown. It returns 400 if the body has no `id` or `id` is less than 1. To read the  setting, use `GET api/2.0/files/roomtemplate/{id}/public`.
         * @summary Set room template public access
         * @param {RoomsApiSetPublicSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setPublicSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-public-settings/
         * @throws {RequiredError}
         */
        setPublicSettings(requestParameters: RoomsApiSetPublicSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.setPublicSettings(requestParameters.setPublicDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets one link of a room and returns it. The call creates, changes, or deletes the link. The `linkType` field  selects the type. An invitation link makes each person who opens it a member with `access`. An external link  opens the room without an account. Without `linkId`, the call creates a link. With the ID of a link, it changes  that link. An unknown ID creates a link with this ID. A change replaces all settings, so send every field to  keep. A change keeps the link type. An `access` of `None` deletes the link. Deleting the primary external link  of a public or form-filling room creates and returns a new one. After any other deletion, the body is empty.  Requires the right to manage the links of the room. Other callers get 403. The call changes data. You can repeat  a call with `linkId`, but each call without it creates another link. The `password`, `denyDownload`, and  `internal` fields apply only to external links, and `maxUseCount` only to invitation links. Without `linkId`, an  `internal` of false gives the portal default. In a public room, external links are never internal. There, a  change with `internal` true saves nothing. A past `expirationDate` of an external link leaves its date as it is.  It ignores the date for the primary link of a public or form-filling room. For an invitation link, a past date  returns 400. Only custom, public, and form-filling rooms take external links, and a form-filling room only its  primary one. A room has at most one invitation link, and a second one returns 403. While an admin restricts  external links, the call makes each external link it sets internal. Then, setting an external link in a public  room or deleting its primary link returns 403. Deleting the primary link of a form-filling room also returns 403  if that link is not internal. The call also returns 403 for an invitation link of a private room, a room  template, or too many links. It also returns 403 for a link type or access level the room does not take. The  call returns 400 for a too long title or password, a weak password, or an invalid `maxUseCount` or  `expirationDate`. It also returns 400 if the `linkId` of an invitation link is the ID of an account. If the room  does not exist, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`,  `linkPrivateKeyEnc`, and `linkProofHash`. A change of a link may leave them out. It may send only  `linkSecretWraps`, to add a manager\'s wrap of the link\'s secret. A new password sends a new `linkPrivateKeyEnc`  and `linkProofHash` with the same `linkPublicKey`. Such a link reads only and takes `passwordRequired` instead  of `password`. A new link without `passwordRequired` asks for a password. A changed link keeps its value, and  only new key fields may change it. Only a file link with `expirationDate` may set `passwordRequired` to false.  On other items, the call ignores `passwordRequired`, `linkSecretWraps`, and the key fields. A visitor opens such  a link only with its proof, through `POST api/2.0/files/share/{key}/password`. In a private room, only the room  owner and room managers set and revoke links. Other callers get 403. A new such link without key fields also  returns 403. One with other access or with `denyDownload` also returns 403. It also returns 403 if  `passwordRequired` is false on any other link. Such links are closed while the portal setting for them or the  encrypted rooms app is off. An archived room and a Virtual Data Room that restricts downloading also close them.  Then setting a link returns 403. Revoking returns 403 too in an archived room and while the app is off. It  returns 400 if `linkPublicKey` or `linkProofHash` is not base64 of 32 bytes. An empty or too long  `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A wrap in `linkSecretWraps` for  anybody but the room owner and room managers also returns 400. A new `linkId` that belongs to a user, a group,  or another link also returns 400. A changed link with another `linkPublicKey` also returns 400. A changed  `passwordRequired` without new key fields also returns 400. A change that meets a revocation of the link under  way returns 404. A change sent after the revocation sets a new link under that id.
         * @summary Set the room external or invitation link
         * @param {RoomsApiSetRoomLinkRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setRoomLink operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-room-link/
         * @throws {RequiredError}
         */
        setRoomLink(requestParameters: RoomsApiSetRoomLinkRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileShareWrapper> {
            return localVarFp.setRoomLink(requestParameters.id, requestParameters.roomLinkRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the members of a room in one call, and returns the access of the listed subjects. The call can add,  change, and remove members. Each entry names an account, a group, or the email of a person without an account.  An `access` of `None` removes the subject from the room. A member removed from an AI project also loses the chat  threads they created there, with their files. Requires the room manager role in the room. Other  callers get 403. The call changes data, and you can repeat it with the same body. It skips a subject that  already has the listed access, so a repeat sends no email. If `notify` is true, the portal emails the invitation  with `message`. A person who got the same invitation or access email for this room recently gets no new one. A  new `message` does not change this. The call ignores an entry without an access level. If a subject is listed  twice, the last level wins. An empty list changes nothing. The call skips subjects that the caller cannot see,  except current members that the room owner changes. So compare the answer with the request. Without `force`, the  call does not remove a member who has a form role. It reports this in `error` instead. The answer can also carry  a `warning`. The call returns 400 for an invalid or too long `email`, too many email invitations, or an invalid  `culture`. It returns 403 if an entry has an email and the portal forbids guest invitations. It also returns 403  if a subject cannot get the access, such as a user or guest as room manager. In a private room, a new member  without encryption keys also returns 403. A group also returns 403 there, but removing a group works. Such a  refusal changes nothing. If the room does not exist, the call returns 404.
         * @summary Set the room access rights
         * @param {RoomsApiSetRoomSecurityRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setRoomSecurity operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-room-security/
         * @throws {RequiredError}
         */
        setRoomSecurity(requestParameters: RoomsApiSetRoomSecurityRequest, options?: RawAxiosRequestConfig): AxiosPromise<RoomSecurityWrapper> {
            return localVarFp.setRoomSecurity(requestParameters.id, requestParameters.roomInvitationRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that exports the data of all original forms of a form filling room to the external  database. Requires editing access to a form filling room. Other callers get 403. Any other room also  returns 403. The call queues work and returns the job record. Repeat  `GET api/2.0/files/rooms/{id}/externaldbsync` until `isCompleted` is true. Then read `forms` for the result of each form. A form that fails does not stop  the others. It gets `success` false and its own `error`. While a job runs, a new call returns that job and  starts no second one. So you can repeat the call. After a job ends, a new call starts a new job. The new job  exports only the form data that the database does not have yet. The room keeps one job record. If no external  database is configured, the call returns 400 and queues nothing. If the room does not exist, the call returns  404.
         * @summary Start external DB sync
         * @param {RoomsApiStartExternalDbSyncRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startExternalDbSync operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-external-db-sync/
         * @throws {RequiredError}
         */
        startExternalDbSync(requestParameters: RoomsApiStartExternalDbSyncRequest, options?: RawAxiosRequestConfig): AxiosPromise<ExternalDbSyncTaskWrapper> {
            return localVarFp.startExternalDbSync(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that exports the index of a room to a spreadsheet, and returns the job. The room must  have indexing turned on. Requires a DocSpace admin or the room role room manager in this room. Other callers  get 403. It also returns 403 if the folder is not a room, the room is archived, or indexing is turned off. The  call queues work. Each account has one export job. If an earlier job still runs, the call returns that job and  starts nothing. So a repeated call during the export changes nothing. After the job ends, a new call replaces it  with a new job, which saves another spreadsheet. Repeat `GET api/2.0/files/rooms/indexexport` until  `isCompleted` is true. Then read `status` to tell success from failure or cancellation. The portal saves the  spreadsheet in the My documents section of the caller, not in the room. The `resultFileId` and `resultFileUrl`  fields of the job point to it. To cancel the job, use `DELETE api/2.0/files/rooms/indexexport`. If the room does  not exist or is a room template, the call returns 404.
         * @summary Start the room index export
         * @param {RoomsApiStartRoomIndexExportRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-room-index-export/
         * @throws {RequiredError}
         */
        startRoomIndexExport(requestParameters: RoomsApiStartRoomIndexExportRequest, options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.startRoomIndexExport(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Cancels the room index export job of the caller and deletes the job. Any signed-in user can call it. The call  acts only on the caller\'s own job, so you cannot stop the job of another account. The call changes data. If the  caller has no job, the call changes nothing, so you can repeat it. The cancellation is asynchronous. A job that  is already saving the file may still finish. A spreadsheet saved before the cancellation stays in the My  documents section of the caller. After this call, `GET api/2.0/files/rooms/indexexport` returns an empty body  until a new export starts. The response has no body and does not say whether a job was running.
         * @summary Terminate the room index export
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateRoomIndexExport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-room-index-export/
         * @throws {RequiredError}
         */
        terminateRoomIndexExport(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.terminateRoomIndexExport(options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that moves a room from the Archive section back to Rooms, and returns the job record.  The room becomes writable again with its members, tags, logo, and links. The job does not restore the pins of  the members. To pin the room again, use `PUT api/2.0/files/rooms/{id}/pin`. Requires the room manager role in  the room. Other callers get 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is  true. The room may leave the archive before `finished` becomes true. You can repeat the call. A room that is not  archived stays where it is. The `deleteAfter` field sets only how long the finished record stays. A folder that  is not a room returns 403. A room with a file that is locked or being edited also returns 403. The call returns  404 if the room does not exist, was deleted, or is a room template. If a string `id` points to a storage account  that is not connected, the call returns 400.  Raises the `room.restored` webhook once the queued operation moves the room out of the archive, for AI agents too.
         * @summary Unarchive a room
         * @param {RoomsApiUnarchiveRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unarchiveRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unarchive-room/
         * @throws {RequiredError}
         */
        unarchiveRoom(requestParameters: RoomsApiUnarchiveRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileOperationWrapper> {
            return localVarFp.unarchiveRoom(requestParameters.id, requestParameters.archiveRoomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Unpins a room for the caller and returns the room. The call changes only the order of the room list of the  caller. The room, its members, and its contents stay the same. Unpinning frees a pin place of the account. AI  rooms have their own places. So use this call when `PUT api/2.0/files/rooms/{id}/pin` returns 403 for the  limit. Requires read access to the room. Other callers get 403. The call changes data, and you can repeat it.  A room that is not pinned returns 200 and changes nothing. So the answer does not show that the room was  pinned. An archived room or a folder that is not a room returns 403. If the room does not exist or was  deleted, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400.
         * @summary Unpin a room
         * @param {RoomsApiUnpinRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for unpinRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/unpin-room/
         * @throws {RequiredError}
         */
        unpinRoom(requestParameters: RoomsApiUnpinRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.unpinRoom(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the settings of a room and returns the whole room. The call changes only the fields in the body. An  empty body changes nothing. Requires the room manager role in the room. Other callers get 403. A DocSpace  admin without an invitation also gets 403. The call changes data, and you can repeat it with the same body.  The portal deletes an uploaded image after use. So a repeated `logo` or uploaded `watermark.imageUrl` returns  404. After each call with `lifetime`, the portal waits 6 hours by default before it deletes expired files. The  call trims a `title` and cleans it as at room creation. A blank `title` changes nothing. The `tags` array  replaces all tags of the room, and an empty array removes them. An empty `color` restores the default color. An  empty `cover` removes the cover. A `quota` of `-1` removes the custom limit. Any other negative `quota` restores  the portal default. A positive `quota` works only while the room quota feature is turned on. If you turn on  `indexing`, the call renumbers the room contents. The call returns 400 if the body has a property that the room  update does not define. It also returns 400 for `chatSettings` in a room that is not an AI room. A private room  with `indexing`, `lifetime`, or `watermark` also returns 400. If a new logo or watermark image does not fit the  portal storage quota, the call returns 402. It returns 403 for a room in Trash or in the archive, or a `quota`  over the portal limit. It also returns 403 if `logo.tmpFile` is not an image the caller uploaded. If the room or  the uploaded image does not exist, the call returns 404. To crop and set only a logo, use  `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook on every successful call, even one that changes nothing. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base. Raises the `folder.updated` webhook instead when the ID is a folder inside the room, not the room itself.
         * @summary Update a room
         * @param {RoomsApiUpdateRoomRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateRoom operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room/
         * @throws {RequiredError}
         */
        updateRoom(requestParameters: RoomsApiUpdateRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper> {
            return localVarFp.updateRoom(requestParameters.id, requestParameters.updateRoomRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Renames a custom room tag of the portal. Every room with this tag then shows the new name. Use the old name  exactly as `GET api/2.0/files/tags` returns it. Requires a DocSpace admin. Other callers get 403. A room admin  can create tags but also gets 403 here. The call changes data, and a repeated call returns 404. It returns the  new name. After the rename, a `tags` filter of `GET api/2.0/files/rooms` with the old name finds no rooms. If  no tag has the old name, the call returns 404. The call returns 400 if a name is empty, has only spaces, or is  too long. It also returns 400 if any tag already has the new name, even this tag. So you cannot merge two tags.
         * @summary Rename a room tag
         * @param {RoomsApiUpdateRoomTagRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateRoomTag operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-room-tag/
         * @throws {RequiredError}
         */
        updateRoomTag(requestParameters: RoomsApiUpdateRoomTagRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.updateRoomTag(requestParameters.updateTagRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Saves an image in temporary storage and returns its path. This is the first step of setting a room logo, and  no room changes. Then pass the path as `tmpFile` to `POST api/2.0/files/rooms/{id}/logo` with the crop area.  Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data in temporary storage  only, and each call creates a new path. So you can repeat it. Send the image as multipart form data. The call  uses the first file and ignores other parts. It converts the image to PNG and scales it down to fit 1280 by 1280  pixels. The call returns 400 if the request is not a multipart form or has no file. It also returns 400 if the  image is empty, over the size limit, or not a readable PNG or JPEG.
         * @summary Upload a room logo image
         * @param {RoomsApiUploadRoomLogoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for uploadRoomLogo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-room-logo/
         * @throws {RequiredError}
         */
        uploadRoomLogo(requestParameters: RoomsApiUploadRoomLogoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<UploadResultWrapper> {
            return localVarFp.uploadRoomLogo(requestParameters.file, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for addRoomTags operation in RoomsApi.
 * @export
 * @interface RoomsApiAddRoomTagsRequest
 */
export interface RoomsApiAddRoomTagsRequest {
    /**
     * The room whose tags are changed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiAddRoomTags
     */
    readonly id: number | string

    /**
     * The names to attach or to detach.
     * @type {BatchTagsRequestDto}
     * @memberof RoomsApiAddRoomTags
     */
    readonly batchTagsRequestDto?: BatchTagsRequestDto
}

/**
 * Request parameters for archiveRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiArchiveRoomRequest
 */
export interface RoomsApiArchiveRoomRequest {
    /**
     * The room to move, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiArchiveRoom
     */
    readonly id: number | string

    /**
     * The body of the request. It carries only the lifetime of the job record, so an empty object is a normal  request.
     * @type {ArchiveRoomRequest}
     * @memberof RoomsApiArchiveRoom
     */
    readonly archiveRoomRequest?: ArchiveRoomRequest
}

/**
 * Request parameters for changeRoomCover operation in RoomsApi.
 * @export
 * @interface RoomsApiChangeRoomCoverRequest
 */
export interface RoomsApiChangeRoomCoverRequest {
    /**
     * The room to change, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiChangeRoomCover
     */
    readonly id: number | string

    /**
     * The cover and the colour to apply. Either half may be sent on its own, and an empty object leaves the room as  it is.
     * @type {CoverRequestDto}
     * @memberof RoomsApiChangeRoomCover
     */
    readonly coverRequestDto: CoverRequestDto
}

/**
 * Request parameters for createRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiCreateRoomRequest
 */
export interface RoomsApiCreateRoomRequest {
    /**
     * 
     * @type {CreateRoomRequestDto}
     * @memberof RoomsApiCreateRoom
     */
    readonly createRoomRequestDto?: CreateRoomRequestDto
}

/**
 * Request parameters for createRoomFromTemplate operation in RoomsApi.
 * @export
 * @interface RoomsApiCreateRoomFromTemplateRequest
 */
export interface RoomsApiCreateRoomFromTemplateRequest {
    /**
     * 
     * @type {CreateRoomFromTemplateDto}
     * @memberof RoomsApiCreateRoomFromTemplate
     */
    readonly createRoomFromTemplateDto?: CreateRoomFromTemplateDto
}

/**
 * Request parameters for createRoomLogo operation in RoomsApi.
 * @export
 * @interface RoomsApiCreateRoomLogoRequest
 */
export interface RoomsApiCreateRoomLogoRequest {
    /**
     * The room the logo is set on.
     * @type {number | string}
     * @memberof RoomsApiCreateRoomLogo
     */
    readonly id: number | string

    /**
     * The uploaded picture and the piece of it to use.
     * @type {LogoRequest}
     * @memberof RoomsApiCreateRoomLogo
     */
    readonly logoRequest: LogoRequest
}

/**
 * Request parameters for createRoomTag operation in RoomsApi.
 * @export
 * @interface RoomsApiCreateRoomTagRequest
 */
export interface RoomsApiCreateRoomTagRequest {
    /**
     * 
     * @type {CreateTagRequestDto}
     * @memberof RoomsApiCreateRoomTag
     */
    readonly createTagRequestDto?: CreateTagRequestDto
}

/**
 * Request parameters for createRoomTemplate operation in RoomsApi.
 * @export
 * @interface RoomsApiCreateRoomTemplateRequest
 */
export interface RoomsApiCreateRoomTemplateRequest {
    /**
     * 
     * @type {RoomTemplateDto}
     * @memberof RoomsApiCreateRoomTemplate
     */
    readonly roomTemplateDto?: RoomTemplateDto
}

/**
 * Request parameters for createRoomThirdParty operation in RoomsApi.
 * @export
 * @interface RoomsApiCreateRoomThirdPartyRequest
 */
export interface RoomsApiCreateRoomThirdPartyRequest {
    /**
     * The identifier of the folder in the connected third-party storage that becomes the room, or receives it as a  subfolder. Folder identifiers of a connected account are strings and are returned by the folder listings of  that account.
     * @type {string}
     * @memberof RoomsApiCreateRoomThirdParty
     */
    readonly id: string

    /**
     * The settings of the room to be created out of the folder.
     * @type {CreateThirdPartyRoomRequest}
     * @memberof RoomsApiCreateRoomThirdParty
     */
    readonly createThirdPartyRoomRequest: CreateThirdPartyRoomRequest
}

/**
 * Request parameters for deleteCustomTags operation in RoomsApi.
 * @export
 * @interface RoomsApiDeleteCustomTagsRequest
 */
export interface RoomsApiDeleteCustomTagsRequest {
    /**
     * 
     * @type {BatchTagsRequestDto}
     * @memberof RoomsApiDeleteCustomTags
     */
    readonly batchTagsRequestDto?: BatchTagsRequestDto
}

/**
 * Request parameters for deleteRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiDeleteRoomRequest
 */
export interface RoomsApiDeleteRoomRequest {
    /**
     * The room to delete, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiDeleteRoom
     */
    readonly id: number | string

    /**
     * The body of the request. It is required even though the deletion does not depend on what it holds.
     * @type {DeleteRoomRequest}
     * @memberof RoomsApiDeleteRoom
     */
    readonly deleteRoomRequest: DeleteRoomRequest
}

/**
 * Request parameters for deleteRoomLogo operation in RoomsApi.
 * @export
 * @interface RoomsApiDeleteRoomLogoRequest
 */
export interface RoomsApiDeleteRoomLogoRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiDeleteRoomLogo
     */
    readonly id: number | string
}

/**
 * Request parameters for deleteRoomTags operation in RoomsApi.
 * @export
 * @interface RoomsApiDeleteRoomTagsRequest
 */
export interface RoomsApiDeleteRoomTagsRequest {
    /**
     * The room whose tags are changed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiDeleteRoomTags
     */
    readonly id: number | string

    /**
     * The names to attach or to detach.
     * @type {BatchTagsRequestDto}
     * @memberof RoomsApiDeleteRoomTags
     */
    readonly batchTagsRequestDto?: BatchTagsRequestDto
}

/**
 * Request parameters for getExternalDbSyncStatus operation in RoomsApi.
 * @export
 * @interface RoomsApiGetExternalDbSyncStatusRequest
 */
export interface RoomsApiGetExternalDbSyncStatusRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsApiGetExternalDbSyncStatus
     */
    readonly id: number
}

/**
 * Request parameters for getNewRoomItems operation in RoomsApi.
 * @export
 * @interface RoomsApiGetNewRoomItemsRequest
 */
export interface RoomsApiGetNewRoomItemsRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiGetNewRoomItems
     */
    readonly id: number | string
}

/**
 * Request parameters for getPublicSettings operation in RoomsApi.
 * @export
 * @interface RoomsApiGetPublicSettingsRequest
 */
export interface RoomsApiGetPublicSettingsRequest {
    /**
     * The identifier of the room template. Take it from `templateId` of `GET api/2.0/files/roomtemplate/status`, or  from the folder list of `GET api/2.0/files/rooms` called with `searchArea` set to 4; an identifier of an  ordinary room is not accepted.
     * @type {number}
     * @memberof RoomsApiGetPublicSettings
     */
    readonly id: number
}

/**
 * Request parameters for getRoomAiFolder operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomAiFolderRequest
 */
export interface RoomsApiGetRoomAiFolderRequest {
    /**
     * The Instructions room whose skills are listed, named by the identifier that `GET api/2.0/files/rooms` reports  for it.
     * @type {number}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly id: number

    /**
     * Narrows the listing to a single kind of entry, such as documents, spreadsheets or images. Omit it to list every  kind the folder holds.
     * @type {FilterType}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly filterType?: FilterType

    /**
     * The size of one page of the listing. Pair it with `startIndex` to walk through the result, and compare the two  with `total` in the response to see when the last page has been read.
     * @type {number}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly count?: number

    /**
     * The number of matching entries to skip before the returned page begins; add `count` to it to ask for the next  page.
     * @type {number}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly startIndex?: number

    /**
     * The name of the field the entries are ordered by, matched case-insensitively against the file sort fields,  such as `DateAndTime`, `AZ`, `Size` or `Type`.
     * @type {string}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly sortBy?: string

    /**
     * The direction in which the `sortBy` field is ordered.
     * @type {SortOrder}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly sortOrder?: SortOrder

    /**
     * The search string the listing is filtered by: it is matched as a substring of entry titles. Omit it to list  the folder unfiltered.
     * @type {string}
     * @memberof RoomsApiGetRoomAiFolder
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getRoomInfo operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomInfoRequest
 */
export interface RoomsApiGetRoomInfoRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiGetRoomInfo
     */
    readonly id: number | string
}

/**
 * Request parameters for getRoomLinks operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomLinksRequest
 */
export interface RoomsApiGetRoomLinksRequest {
    /**
     * The room whose links are listed, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiGetRoomLinks
     */
    readonly id: number | string

    /**
     * Narrows the answer to one kind of link: invitation links, which turn whoever opens them into a member, or  external links, which open the room without an account. Leaving it out returns both kinds together.
     * @type {LinkType}
     * @memberof RoomsApiGetRoomLinks
     */
    readonly type?: LinkType
}

/**
 * Request parameters for getRoomSecurityInfo operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomSecurityInfoRequest
 */
export interface RoomsApiGetRoomSecurityInfoRequest {
    /**
     * The room whose access list is read, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiGetRoomSecurityInfo
     */
    readonly id: number | string

    /**
     * What kind of access entries to list. The default covers accounts and groups and leaves the sharing links of  the room out; those are read with `GET api/2.0/files/rooms/{id}/links`.
     * @type {ShareFilterType}
     * @memberof RoomsApiGetRoomSecurityInfo
     */
    readonly filterType?: ShareFilterType

    /**
     * How many entries to return in one answer. The total number of matching entries comes back in the response  headers, so it is what tells the caller whether another page is needed.
     * @type {number}
     * @memberof RoomsApiGetRoomSecurityInfo
     */
    readonly count?: number

    /**
     * How many matching entries to skip before the page starts. Together with the page size it walks the list, which  is ordered by role and then by name and is therefore stable between calls.
     * @type {number}
     * @memberof RoomsApiGetRoomSecurityInfo
     */
    readonly startIndex?: number

    /**
     * Keeps only the entries whose displayed name contains this text. An invitation that has not been accepted yet  is listed under the email address it was sent to, so that is what has to be searched for.
     * @type {string}
     * @memberof RoomsApiGetRoomSecurityInfo
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getRoomTagsInfo operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomTagsInfoRequest
 */
export interface RoomsApiGetRoomTagsInfoRequest {
    /**
     * How many tag names one page may carry. The answer reports no total, so a page shorter than this is the sign  that the list is exhausted.
     * @type {number}
     * @memberof RoomsApiGetRoomTagsInfo
     */
    readonly count?: number

    /**
     * How many tag names to skip before the page begins. Raise it by the number of names already received to read  the next page.
     * @type {number}
     * @memberof RoomsApiGetRoomTagsInfo
     */
    readonly startIndex?: number

    /**
     * Keeps only the tag names that contain this text, ignoring case. It is a substring match, so a fragment from  the middle of a name is enough.
     * @type {string}
     * @memberof RoomsApiGetRoomTagsInfo
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getRoomsFolder operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomsFolderRequest
 */
export interface RoomsApiGetRoomsFolderRequest {
    /**
     * Keeps only the rooms of the listed kinds. Repeat the parameter to pass more than one value; they are combined  with OR, and omitting it returns the rooms of every kind.
     * @type {Array<RoomType>}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly type?: Array<RoomType>

    /**
     * Keeps only the rooms this account or group has access to, which is how the rooms of one member are listed. The  identifier comes from the portal people and group listings, and the exclude flag turns the filter into its  opposite.
     * @type {string}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly subjectId?: string

    /**
     * Keeps only the rooms created by this account, regardless of who else was invited to them. The identifier comes  from the portal people listing, and the exclude flag turns the filter into its opposite.
     * @type {string}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly subjectOwnerId?: string

    /**
     * The section to list. Every section is a separate root and a room belongs to exactly one of them at a time, so  archiving a room moves it out of the active section. The default is the active section, which leaves the  form-filling rooms to their own value.
     * @type {SearchArea}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly searchArea?: SearchArea

    /**
     * When true, keeps only the rooms that carry no tag at all, which is the complement of the tag filter. When  false or omitted, tags play no part in the selection.
     * @type {boolean}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly withoutTags?: boolean

    /**
     * A JSON array of tag names serialized into a single query value, for example [Important,Legal]. A room  matches when it carries any one of them. Take the names from `GET api/2.0/files/tags`; a name that is not in  the catalog simply matches nothing.
     * @type {string}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly tags?: string

    /**
     * Inverts the two subject filters: when true, the rooms of the named account are the ones left out of the answer  instead of the only ones kept. It does nothing on its own.
     * @type {boolean}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly excludeSubject?: boolean

    /**
     * Keeps only the rooms whose content lives in the named third-party service, for portals where rooms may be  connected to external storage. The default keeps rooms of every origin.
     * @type {ProviderFilter}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly provider?: ProviderFilter

    /**
     * Splits the rooms by whether a storage quota was set on the room itself or it follows the portal default, which  is how rooms with a custom limit are found.
     * @type {QuotaFilter}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly quotaFilter?: QuotaFilter

    /**
     * Splits the rooms by where their content is stored, in the portal itself or in a connected third-party account.  It is the coarse form of the provider filter.
     * @type {StorageFilter}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly storageFilter?: StorageFilter

    /**
     * Splits the rooms by whether they are private, that is encrypted rooms whose content the portal cannot read.  Omitting it returns both kinds, except in the active rooms, which leave private rooms out.
     * @type {RoomPrivacyFilter}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly privacyFilter?: RoomPrivacyFilter

    /**
     * Keeps only the rooms that provide skills to the AI chat: Instructions rooms, whose Markdown files are read  with `GET api/2.0/files/rooms/{id}/ai`. Omitting it returns rooms of every type.
     * @type {boolean}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly withAiFolder?: boolean

    /**
     * How many rooms one page may carry. Ask for the next page by raising the start index by the number of rooms  already received.
     * @type {number}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly count?: number

    /**
     * How many matching rooms to skip before the page begins. Page through the answer until the skip plus the rooms  received reaches the total it reports.
     * @type {number}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly startIndex?: number

    /**
     * The field to order the rooms by, named as in the file listings: `AZ` for the title, `DateAndTime` for the last  change, `DateAndTimeCreation`, `Author`, `Size`, `Type`, `RoomType`, `Tags`, `UsedSpace`, `LastOpened`. The  name is matched ignoring case, an unknown one is rejected rather than ignored, and the accepted one, other  than `CustomOrder`, also becomes this account\'s stored order.
     * @type {string}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly sortBy?: string

    /**
     * The direction of the order chosen by the sort field. It has no effect when no sort field is given and the  stored order of the account is used.
     * @type {SortOrder}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly sortOrder?: SortOrder

    /**
     * Keeps only the rooms whose title contains this text, ignoring case. It is a substring match over the title  alone: room content and tags are not searched.
     * @type {string}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly filterValue?: string

    /**
     * Keeps only the rooms that belong to this room group. The identifier comes from `GET api/2.0/files/group`; the  groups of portal members are a different concept and their identifiers do not match here.
     * @type {number}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly groupId?: number

    /**
     * The ID of the metadata template the entries must be assigned to. On its own it narrows the listing to the entries  carrying the template; together with the metadata filters it also pins the template the filtered fields belong to.
     * @type {number}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly metadataTemplateId?: number

    /**
     * The URL-encoded JSON array of the metadata filter conditions,  e.g. [{fieldId:1,op:contains,value:ACME},{fieldId:2,op:range,from:2026-01-01,to:2026-06-30},{fieldId:3,op:in,optionIds:[...]}].  A string field takes eq (the whole value) or contains (a part of it); a number or a date field takes range with inclusive bounds,  or gt, gte, lt, lte with the single bound in value; a choice field takes in. A date-only bound covers the whole day,  so to:2026-06-30 includes the values stored on 30 June and gt:2026-06-30 starts after it.  A custom field is addressed by its name instead of the fieldId: {name:Client,op:eq,value:ACME}.  The same filter is taken as a typed request body by POST api/2.0/files/rooms/search.
     * @type {string}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly metadataFilters?: string

    /**
     * Whether the text search, and the metadataMatches it reports, also look at the values of the hidden metadata  templates (created with visible false for the metadata a service keeps for itself, which the web client never  shows). False, the default, leaves them out, so an entry is not found by such a value; true takes them in.  metadataTemplateId and metadataFilters are not concerned: a hidden template or field named there is searched  either way.
     * @type {boolean}
     * @memberof RoomsApiGetRoomsFolder
     */
    readonly includeHiddenMetadata?: boolean
}

/**
 * Request parameters for getRoomsPrimaryExternalLink operation in RoomsApi.
 * @export
 * @interface RoomsApiGetRoomsPrimaryExternalLinkRequest
 */
export interface RoomsApiGetRoomsPrimaryExternalLinkRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiGetRoomsPrimaryExternalLink
     */
    readonly id: number | string
}

/**
 * Request parameters for hasTagLinks operation in RoomsApi.
 * @export
 * @interface RoomsApiHasTagLinksRequest
 */
export interface RoomsApiHasTagLinksRequest {
    /**
     * The tag being checked. Send the same value as the `tagName` query parameter, which is the one the handler reads.
     * @type {string}
     * @memberof RoomsApiHasTagLinks
     */
    readonly tagName2: string

    /**
     * The tag to check, spelled exactly as it is stored in the catalog. This query value is the one the handler  reads, so the path segment of the same name has to repeat it.
     * @type {string}
     * @memberof RoomsApiHasTagLinks
     */
    readonly tagName?: string
}

/**
 * Request parameters for pinRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiPinRoomRequest
 */
export interface RoomsApiPinRoomRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiPinRoom
     */
    readonly id: number | string
}

/**
 * Request parameters for reorderRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiReorderRoomRequest
 */
export interface RoomsApiReorderRoomRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiReorderRoom
     */
    readonly id: number | string
}

/**
 * Request parameters for resendEmailInvitations operation in RoomsApi.
 * @export
 * @interface RoomsApiResendEmailInvitationsRequest
 */
export interface RoomsApiResendEmailInvitationsRequest {
    /**
     * The room whose invitations are resent, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiResendEmailInvitations
     */
    readonly id: number | string

    /**
     * Which pending invitations to send again.
     * @type {UserInvitation}
     * @memberof RoomsApiResendEmailInvitations
     */
    readonly userInvitation: UserInvitation
}

/**
 * Request parameters for searchRooms operation in RoomsApi.
 * @export
 * @interface RoomsApiSearchRoomsRequest
 */
export interface RoomsApiSearchRoomsRequest {
    /**
     * 
     * @type {RoomsMetadataSearchRequestDto}
     * @memberof RoomsApiSearchRooms
     */
    readonly roomsMetadataSearchRequestDto?: RoomsMetadataSearchRequestDto
}

/**
 * Request parameters for setPublicSettings operation in RoomsApi.
 * @export
 * @interface RoomsApiSetPublicSettingsRequest
 */
export interface RoomsApiSetPublicSettingsRequest {
    /**
     * 
     * @type {SetPublicDto}
     * @memberof RoomsApiSetPublicSettings
     */
    readonly setPublicDto?: SetPublicDto
}

/**
 * Request parameters for setRoomLink operation in RoomsApi.
 * @export
 * @interface RoomsApiSetRoomLinkRequest
 */
export interface RoomsApiSetRoomLinkRequest {
    /**
     * The room the link belongs to, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiSetRoomLink
     */
    readonly id: number | string

    /**
     * The link to create, change or revoke.
     * @type {RoomLinkRequest}
     * @memberof RoomsApiSetRoomLink
     */
    readonly roomLinkRequest: RoomLinkRequest
}

/**
 * Request parameters for setRoomSecurity operation in RoomsApi.
 * @export
 * @interface RoomsApiSetRoomSecurityRequest
 */
export interface RoomsApiSetRoomSecurityRequest {
    /**
     * The room whose membership changes, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiSetRoomSecurity
     */
    readonly id: number | string

    /**
     * The membership changes to apply, together with how the people concerned are notified.
     * @type {RoomInvitationRequest}
     * @memberof RoomsApiSetRoomSecurity
     */
    readonly roomInvitationRequest: RoomInvitationRequest
}

/**
 * Request parameters for startExternalDbSync operation in RoomsApi.
 * @export
 * @interface RoomsApiStartExternalDbSyncRequest
 */
export interface RoomsApiStartExternalDbSyncRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsApiStartExternalDbSync
     */
    readonly id: number
}

/**
 * Request parameters for startRoomIndexExport operation in RoomsApi.
 * @export
 * @interface RoomsApiStartRoomIndexExportRequest
 */
export interface RoomsApiStartRoomIndexExportRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number}
     * @memberof RoomsApiStartRoomIndexExport
     */
    readonly id: number
}

/**
 * Request parameters for unarchiveRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiUnarchiveRoomRequest
 */
export interface RoomsApiUnarchiveRoomRequest {
    /**
     * The room to move, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiUnarchiveRoom
     */
    readonly id: number | string

    /**
     * The body of the request. It carries only the lifetime of the job record, so an empty object is a normal  request.
     * @type {ArchiveRoomRequest}
     * @memberof RoomsApiUnarchiveRoom
     */
    readonly archiveRoomRequest?: ArchiveRoomRequest
}

/**
 * Request parameters for unpinRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiUnpinRoomRequest
 */
export interface RoomsApiUnpinRoomRequest {
    /**
     * The room to act on, named by the identifier that `GET api/2.0/files/rooms` reports for it. Rooms kept in the  portal itself use whole numbers, while a room backed by a connected third-party account uses the string form  of the same listing.
     * @type {number | string}
     * @memberof RoomsApiUnpinRoom
     */
    readonly id: number | string
}

/**
 * Request parameters for updateRoom operation in RoomsApi.
 * @export
 * @interface RoomsApiUpdateRoomRequest
 */
export interface RoomsApiUpdateRoomRequest {
    /**
     * The room to update, named by the identifier that `GET api/2.0/files/rooms` reports for it.
     * @type {number | string}
     * @memberof RoomsApiUpdateRoom
     */
    readonly id: number | string

    /**
     * The fields to change. Only the properties present in the object are applied, and a property that the object  does not define is rejected instead of being ignored.
     * @type {UpdateRoomRequest}
     * @memberof RoomsApiUpdateRoom
     */
    readonly updateRoomRequest: UpdateRoomRequest
}

/**
 * Request parameters for updateRoomTag operation in RoomsApi.
 * @export
 * @interface RoomsApiUpdateRoomTagRequest
 */
export interface RoomsApiUpdateRoomTagRequest {
    /**
     * 
     * @type {UpdateTagRequestDto}
     * @memberof RoomsApiUpdateRoomTag
     */
    readonly updateTagRequestDto?: UpdateTagRequestDto
}

/**
 * Request parameters for uploadRoomLogo operation in RoomsApi.
 * @export
 * @interface RoomsApiUploadRoomLogoRequest
 */
export interface RoomsApiUploadRoomLogoRequest {
    /**
     * The image data.
     * @type {File}
     * @memberof RoomsApiUploadRoomLogo
     */
    readonly file?: File
}

/**
 * RoomsApi - object-oriented interface
 * @export
 * @class RoomsApi
 * @extends {BaseAPI}
 */
export class RoomsApi extends BaseAPI {
    /**
     * Adds tags to a room and returns the room with all its tags. All rooms of the portal share one set of tags. The  call creates each name that the portal does not have yet. Requires the room manager role in the room, or a  DocSpace admin. Other callers get 403. An archived room also returns 403. The call changes data, and you can  repeat it with the same body. It keeps the tags that the room already has. An empty list changes nothing. A  tag has no ID, so the call finds it by name. To list the existing names, use `GET api/2.0/files/tags`. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404. To  remove tags from a room, use `DELETE api/2.0/files/rooms/{id}/tags`. The tags then stay in the portal.
     * @summary Attach tags to a room
     * @param {RoomsApiAddRoomTagsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public addRoomTags(requestParameters: RoomsApiAddRoomTagsRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Attach tags to a room (third-party storage)
     * @param {RoomsApiAddRoomTagsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public addRoomTags(requestParameters: RoomsApiAddRoomTagsRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public addRoomTags(requestParameters: RoomsApiAddRoomTagsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public addRoomTags(requestParameters: RoomsApiAddRoomTagsRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).addRoomTags(requestParameters.id, requestParameters.batchTagsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that moves a room to the Archive section, and returns the job record. Members can still  read an archived room. Only deleting or unarchiving the room changes it. No one can create, rename, or edit  files in it, or change its settings, tags, logo, or links. Requires the room manager role in the room. Other  callers get 403. A DocSpace admin without an invitation also gets 403. The call queues work. Repeat `GET  api/2.0/files/fileops` until `finished` is true. You can repeat the call on an archived room. The `deleteAfter`  field sets only how long the finished record stays. A room of the AI hub section cannot be archived and returns  403. To remove one, use `DELETE api/2.0/files/rooms/{id}`. A folder that is not a room also returns 403.  A room with a file that is locked or being edited also returns 403. If the room does not exist or is a room  template, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400. To restore the room, use `PUT api/2.0/files/rooms/{id}/unarchive`.  Raises the `room.archived` webhook once the queued operation moves the room to the archive, for an AI agent as well.
     * @summary Archive a room
     * @param {RoomsApiArchiveRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public archiveRoom(requestParameters: RoomsApiArchiveRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).archiveRoom(requestParameters.id, requestParameters.archiveRoomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the cover image and the background color of a room, and returns the room. You can send either field  alone. An empty `cover` removes the cover, and an empty `color` restores the default. An empty body changes  nothing. The room shows its cover only while it has no logo. A logo from `POST api/2.0/files/rooms/{id}/logo`  hides the cover but keeps it. Requires the room manager role in the room. Other callers get 403. An archived  room also returns 403. The call changes data, and you can repeat it with the same body. The cover stays after  archiving and unarchiving. The call returns 400 for an unknown `cover` or an invalid `color`. If the room does  not exist or was deleted, the call returns 404.  Raises the `room.updated` webhook when the color or the cover changes. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
     * @summary Change the room cover
     * @param {RoomsApiChangeRoomCoverRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public changeRoomCover(requestParameters: RoomsApiChangeRoomCoverRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Change the room cover (third-party storage)
     * @param {RoomsApiChangeRoomCoverRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public changeRoomCover(requestParameters: RoomsApiChangeRoomCoverRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public changeRoomCover(requestParameters: RoomsApiChangeRoomCoverRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public changeRoomCover(requestParameters: RoomsApiChangeRoomCoverRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).changeRoomCover(requestParameters.id, requestParameters.coverRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a room in the Rooms section and returns it. The call creates an Instructions room, a Knowledge room, or  an AI project in the AI rooms section instead. You cannot change `roomType` after this call. Requires a DocSpace  admin or a room admin. Other callers get 403. At the room limit or on a restricted tariff, a user or a guest  gets 402. It comes instead of the 403 for the user type, not of the other 403s. For AI rooms, the AI agent limit  applies instead. The call changes data. Do not repeat it. Each call creates another room. A repeat with the same  `logo` returns 404 but still creates a room. That room has no logo, tags, or primary external link. The call  adds the tag names that the portal does not have yet. A public room and a form filling room get a primary  external link. To invite members, use `PUT api/2.0/files/rooms/{id}/share` after this call. The call returns 400  if `title` is blank, `cover` is unknown, or `share` is not empty. It also returns 400 if `private` is set  together with `indexing`, a lifetime, or a watermark. A private public room, form filling room, or AI agent also  returns 400. Nothing is created then. A room of the AI rooms section also returns 400 with settings that do not  apply to its type. The call returns 402 if the portal reached the room limit of its plan. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. AI rooms count toward the AI  agent limit instead. A logo that does not fit into the storage quota also returns 402. The call returns 403 if  `quota` is set while room quotas are turned off, or is over the portal limit. For AI rooms, the AI agent quota  decides. It also returns 403 for a public room while the portal forbids external sharing. A private room also  returns 403 if the caller has no encryption keys. It also returns 403 while the end-to-end encrypted rooms app  is off. A Knowledge room returns 403 while vectorization is turned off. An AI project returns 403 while the  portal has no AI service and no AI provider. It also returns 403 while AI features are turned off. If  `logo.tmpFile` names no uploaded picture, or one already used, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`, `AiProjectRoom`, `InstructionsRoom` or `KnowledgeRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom` or `AiProjectRoom`. Raises the `skillSet.created` webhook instead when `roomType` is `InstructionsRoom`. Raises the `knowledgeBase.created` webhook instead when `roomType` is `KnowledgeRoom`.
     * @summary Create a room
     * @param {RoomsApiCreateRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoom(requestParameters: RoomsApiCreateRoomRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).createRoom(requestParameters.createRoomRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that creates a room in the Rooms section from a room template. Requires read access to the template  and the right to create rooms. Other callers get 403. A user or a guest cannot create rooms. The call queues  work and returns the progress record of the job. The room does not exist yet when the response arrives. Repeat  `GET api/2.0/files/rooms/fromtemplate/status` until `isCompleted` is true. Then take `roomId` from it. A  non-empty `error` means that the job failed. The job fails if the template is a public room while the portal  forbids external sharing. It also fails if the portal reached the room limit of its plan. The same holds if the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The portal keeps one job record per  account. Starting a new job deletes the record of a finished one. Wait for the running job to end before you  start the next one. Settings that the body leaves out come from the template. With `copyLogo`, the call ignores  `logo`. The call returns 400 if `title` is blank or `private` is true. No private room is made from a template.  It returns 403 if `quota` is set while the quota for this kind of room is turned off. If no room template has  the `templateId`, the call returns 404.  Raises the `room.created` webhook once the queued operation builds the room. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for a room built from an AI agent template. Raises the `agent.updated` webhook instead for such a room with `quota`.
     * @summary Create a room from the template
     * @param {RoomsApiCreateRoomFromTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoomFromTemplate(requestParameters: RoomsApiCreateRoomFromTemplateRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).createRoomFromTemplate(requestParameters.createRoomFromTemplateDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets an uploaded image as the room logo, and returns the room with the URLs of four logo sizes. First,  upload the image with `POST api/2.0/files/logos`. Then pass the returned path in `tmpFile`. An empty `tmpFile`  changes nothing. Use `x`, `y`, `width`, and `height` to crop the image. A position without a size returns 400,  but a size without a position works. The logo hides the cover of the room. If you delete the logo, the room  shows the cover again. Requires the room manager role in the room. Other callers get 403. An archived room  also returns 403. The call changes data. The portal deletes the uploaded image after this call, so a repeated  call returns 404. A path that another account uploaded returns 403. The call returns 400 for a crop outside  the image or a value out of range. If the logo does not fit the portal storage quota, the call returns 402. If  the room does not exist, the call returns 404.  Raises the `room.updated` webhook when a logo is given in `tmpFile`. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
     * @summary Set the room logo
     * @param {RoomsApiCreateRoomLogoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoomLogo(requestParameters: RoomsApiCreateRoomLogoRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Set the room logo (third-party storage)
     * @param {RoomsApiCreateRoomLogoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoomLogo(requestParameters: RoomsApiCreateRoomLogoRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public createRoomLogo(requestParameters: RoomsApiCreateRoomLogoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public createRoomLogo(requestParameters: RoomsApiCreateRoomLogoRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).createRoomLogo(requestParameters.id, requestParameters.logoRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a custom room tag in the portal catalog and returns its name. The tag belongs to the portal, not to the  caller. Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data. If a tag with  this name exists, the call returns that tag and creates nothing. So you can repeat it with the same body. Use  the returned name in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag calls. To attach the  tag to a room, use `PUT api/2.0/files/rooms/{id}/tags`. That call also creates a missing tag. To read the  catalog, use `GET api/2.0/files/tags`. The call returns 400 if the name is missing, empty, has only spaces, or  is too long.
     * @summary Create a room tag
     * @param {RoomsApiCreateRoomTagRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoomTag(requestParameters: RoomsApiCreateRoomTagRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).createRoomTag(requestParameters.createTagRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that creates a room template from a room, and returns the job state. The portal saves the template  in the Templates section. The template takes the type, indexing, storage limit, lifetime, download, and  watermark settings of the room. The job copies the files and ordinary subfolders of the room, but not its  service subfolders. Requires room manager access to the source room. Other callers get 403, even a DocSpace  admin. The call queues work. Poll `GET api/2.0/files/roomtemplate/status` until `isCompleted` is true, then read  `templateId`. While a job of the caller runs, a repeated call starts nothing and returns its state. After the  job ends, a repeated call creates another template. If `public` is true, the call ignores `share` and `groups`  and shares the template with everyone. If `copyLogo` is true, the call ignores `logo`. If `roomId` is not a  room of the Rooms section, the call returns 404. The call returns 403 if the room is archived or private. It  also returns 403 if `quota` is set while room quotas are turned off. The call returns 400 if `roomId` is  missing, `title` is empty, or a value breaks its limits.  Raises the `room.created` webhook for the new template, once the queued operation builds it. Raises the `room.updated` webhook after it when `quota` is given. Raises the `agent.created` webhook instead for an AI agent template. Raises the `agent.updated` webhook instead for an AI agent template with `quota`.
     * @summary Create a room template
     * @param {RoomsApiCreateRoomTemplateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoomTemplate(requestParameters: RoomsApiCreateRoomTemplateRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).createRoomTemplate(requestParameters.roomTemplateDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a room in the Rooms section from a folder of a connected third-party storage account. The files of the  room stay in that storage. First, connect the storage account for rooms with `POST api/2.0/files/thirdparty`.  Requires a DocSpace admin or a room admin who connected this storage account. Other callers get 403. The call  changes data. One storage account backs only one room. So a repeated call returns 403. With `createAsNewFolder`,  the room is a new subfolder named after `title`. Otherwise the folder from the path becomes the room, and the  call ignores `tags` and `logo`. The call ignores `indexing` and `denyDownload` in both modes. A public room and  a form filling room get a primary external link. To read it, use `GET api/2.0/files/rooms/{id}/link`. The call  returns 400 if the storage account is not connected. It returns 402 if the portal reached the room limit of its  plan. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It  returns 403 if the storage account was not connected for rooms. It also returns 403 for a public room while the  portal forbids external sharing. A room type of the AI rooms section also returns 403. With `createAsNewFolder`,  a subfolder that cannot be created also returns 403. If a storage other than SharePoint is full, the call can  return 400 instead. The user has to free up space there first. If `id` is not a folder of a connected storage  account, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom`.
     * @summary Create a third-party room
     * @param {RoomsApiCreateRoomThirdPartyRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public createRoomThirdParty(requestParameters: RoomsApiCreateRoomThirdPartyRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).createRoomThirdParty(requestParameters.id, requestParameters.createThirdPartyRoomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes custom room tags from the portal catalog and removes them from every room. The rooms and their content  stay. Requires a DocSpace admin. Other callers get 403. A room admin can create tags but also gets 403 here. The  call cannot be undone. Creating the name again with `POST api/2.0/files/tags` restores the tag but not its  rooms. The call matches names, ignoring case on MySQL, and skips names that are not in the catalog. An empty  list changes nothing. So a success does not prove that a tag was deleted, and you can repeat the call. To check  a tag first, use `GET api/2.0/files/tags/{tagName}/haslinks`. The response has no body. To remove a tag from one  room only, use `DELETE api/2.0/files/rooms/{id}/tags`. The call returns 400 if `names` is missing, or a name is  empty, has only spaces, or is too long.
     * @summary Delete the custom room tags
     * @param {RoomsApiDeleteCustomTagsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public deleteCustomTags(requestParameters: RoomsApiDeleteCustomTagsRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).deleteCustomTags(requestParameters.batchTagsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that deletes a room with all its contents, and returns the job record. The job does  not move the room to Trash, so the deletion cannot be undone. An archived room is deleted the same way. Requires the right  to delete the room. Other callers get 403. The call checks the right before it queues the job. The job checks  it again, so read the `error` of the finished job. Repeat `GET api/2.0/files/fileops` until `finished` is  true. You can also read the record by its `id`. The portal keeps the record until you read it once after the  job ends. The job ignores `deleteAfter` in the body. If the room does not exist, the call returns 404. A repeat  after the job ends also returns 404. A repeat while the job runs queues a second job. If a string `id` points to  a storage account that is not connected, the call returns 400.  Raises the `room.deleted` webhook once the queued operation deletes the room. Raises the `agent.deleted` webhook instead when the room is an AI agent. Raises the `skillSet.deleted` webhook instead when the room is a skill set. Raises the `knowledgeBase.deleted` webhook instead when the room is a knowledge base.
     * @summary Remove a room
     * @param {RoomsApiDeleteRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public deleteRoom(requestParameters: RoomsApiDeleteRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).deleteRoom(requestParameters.id, requestParameters.deleteRoomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the logo of a room and returns the room with empty logo URLs. The room then shows its cover and color  again. To change the cover, use `POST api/2.0/files/rooms/{id}/cover`. The call changes nothing else in the  room. Requires the room manager role in the room. Other callers get 403. An editor of the room also gets 403.  An archived room also returns 403. The call changes data, and you can repeat it. A room without a logo  returns 200. If the room does not exist or was deleted, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400. To set a new logo, use  `POST api/2.0/files/logos`, then `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook when the room had a logo. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base.
     * @summary Remove a room logo
     * @param {RoomsApiDeleteRoomLogoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public deleteRoomLogo(requestParameters: RoomsApiDeleteRoomLogoRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Remove a room logo (third-party storage)
     * @param {RoomsApiDeleteRoomLogoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public deleteRoomLogo(requestParameters: RoomsApiDeleteRoomLogoRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public deleteRoomLogo(requestParameters: RoomsApiDeleteRoomLogoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public deleteRoomLogo(requestParameters: RoomsApiDeleteRoomLogoRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).deleteRoomLogo(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Removes tags from a room and returns the room with its other tags. The tags stay in the portal and on other  rooms, even a tag that has no rooms left. To delete a tag from the portal, use `DELETE api/2.0/files/tags`.  Requires the room manager role in the room, or a DocSpace admin. Other callers get 403. An archived room also  returns 403. The call changes data, and you can repeat it with the same body. It skips names that the portal  or the room does not have. So check the returned tags to see what changed. An empty list changes nothing. The  call returns 400 for a null, blank, or too long name. If the room does not exist, the call returns 404.
     * @summary Detach tags from a room
     * @param {RoomsApiDeleteRoomTagsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public deleteRoomTags(requestParameters: RoomsApiDeleteRoomTagsRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Detach tags from a room (third-party storage)
     * @param {RoomsApiDeleteRoomTagsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public deleteRoomTags(requestParameters: RoomsApiDeleteRoomTagsRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public deleteRoomTags(requestParameters: RoomsApiDeleteRoomTagsRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public deleteRoomTags(requestParameters: RoomsApiDeleteRoomTagsRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).deleteRoomTags(requestParameters.id, requestParameters.batchTagsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the record of the job that exports form data of a form filling room to the external database. Requires  editing access to a form filling room. Other callers get 403. Any other room also returns 403. The call is  read-only. This is the call to poll after `POST api/2.0/files/rooms/{id}/externaldbsync`. Repeat it until  `isCompleted` is true. Then read the result of each form in `forms`. The body is empty if the room has no job.  The record belongs to the room, so every member with editing access sees the same job. If the room does not  exist, the call returns 404.
     * @summary Get external DB sync status
     * @param {RoomsApiGetExternalDbSyncStatusRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getExternalDbSyncStatus(requestParameters: RoomsApiGetExternalDbSyncStatusRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getExternalDbSyncStatus(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the files of a room that are new for the caller, grouped by the day of the last change. The newest  day comes first, and in each day the newest file comes first. The list has only files, including files in  subfolders at any depth. A new folder is not an entry. Changes of the caller are never new for the caller. A  deleted file leaves the list. Requires read access to the room. Other callers get 403. The call is read-only  and keeps the new-item marks. Opening the room with `GET api/2.0/files/rooms/{id}` clears them, so call this  one first. An empty array means that nothing is new. A folder in Trash returns 403. If the room does not  exist or was deleted, the call returns 404. If a string `id` points to a storage account that is not  connected, the call returns 400. To read the new items of all rooms, use `GET api/2.0/files/rooms/news`.
     * @summary Get new items in a room
     * @param {RoomsApiGetNewRoomItemsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getNewRoomItems(requestParameters: RoomsApiGetNewRoomItemsRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getNewRoomItems(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether a room template is shared with everyone. If `true`, the Everyone group has read access. Then any  user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`. If `false`, only  the owner of the template and the users it is shared with can use it. Requires read access to the template.  Other callers get 403, even a DocSpace admin. The user types user and guest always get 403. The call is  read-only. It returns 404 if `id` is an ordinary room, a deleted template, or unknown. If `id` is less than 1,  the call returns 400. To change the setting, use `PUT api/2.0/files/roomtemplate/public`.
     * @summary Get room template public access
     * @param {RoomsApiGetPublicSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getPublicSettings(requestParameters: RoomsApiGetPublicSettingsRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getPublicSettings(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one page of the root folder of an Instructions room. Its Markdown files are the skills of the AI chat.  The response has the same shape as `GET api/2.0/files/{folderId}`. Requires read access to the room. Other  callers get 403. The call is read-only. To find Instructions rooms, use the `withAiFolder` filter of  `GET api/2.0/files/rooms`. The call returns 404 if the room does not exist or is not an Instructions room. It  returns 400 if `count` is out of range or `startIndex` is negative.
     * @summary Get the skills folder of an Instructions room
     * @param {RoomsApiGetRoomAiFolderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomAiFolder(requestParameters: RoomsApiGetRoomAiFolderRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomAiFolder(requestParameters.id, requestParameters.filterType, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the built-in cover images for rooms. Each entry has the ID for `POST api/2.0/files/rooms/{id}/cover` and  the image as vector markup. The list is the same for all portals, rooms, accounts, and languages. The IDs do  not change, so you can store them. The images can change between product versions. Any signed-in user can  call it. A guest who has nothing shared on the portal gets 403. The call is read-only. Only the IDs of this  list are valid covers when you create or change a room.
     * @summary Get room cover gallery
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomCovers(options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomCovers(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the progress of the job that `POST api/2.0/files/rooms/fromtemplate` started for your account. Any  signed-in user can call it. The call shows only the job of your own account. The call is read-only. This is  the call to poll. Repeat it until `isCompleted` is true. Then pass `roomId` to `GET api/2.0/files/rooms/{id}`  to read the room. The record stays after the job ends, until you start the next job. The body is empty if  your account has no record. It is also empty if the portal cannot read the job queue. So an empty body does  not prove that no job was started.
     * @summary Get the room creation progress
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomCreatingStatus(options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomCreatingStatus(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the room index export job of the caller, started with `POST api/2.0/files/rooms/{id}/indexexport`.  Each account has at most one job, whatever room it exports. Any signed-in user can call it. The call is  read-only. This is the call to poll. Repeat it until `isCompleted` is true. The `isCompleted` field is also true  for a failed or cancelled job. So read `status` for the result and `error` for the message. The `percentage`  field changes in large steps and does not show the remaining time. After a successful export, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to the spreadsheet in the My documents section of the caller. If the  account has no job or cancelled it, the response body is null. The job stays after completion until the next  export replaces it.
     * @summary Get the room index export
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomIndexExport(options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomIndexExport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one room with its settings and the access level of the caller. Requires read access to the room. Other  callers get 403. A DocSpace admin can read any room without an invitation, except a private room. An anonymous  caller needs a valid external link to the room. Without one, the call returns 401. The call is read-only, except  for the new-item marks. It clears the marks of the caller in this room, so `newForMe` becomes 0. To read the new  items first, use `GET api/2.0/files/rooms/{id}/news`. The call also returns archived rooms. Their root section,  not a flag, shows that they are archived. The call returns 404 for a deleted or unknown room, or a room in a  section the caller cannot see. If a string `id` points to a storage account that is not connected, the call  returns 400. To find room IDs, use `GET api/2.0/files/rooms`.
     * @summary Get room information
     * @param {RoomsApiGetRoomInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomInfo(requestParameters: RoomsApiGetRoomInfoRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Get room information (third-party storage)
     * @param {RoomsApiGetRoomInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomInfo(requestParameters: RoomsApiGetRoomInfoRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public getRoomInfo(requestParameters: RoomsApiGetRoomInfoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public getRoomInfo(requestParameters: RoomsApiGetRoomInfoRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomInfo(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the links of a room. If `type` is set, the list has only links of this type. Otherwise, it has  invitation and external links together. Each entry has the address, title, access, expiration, and the flag of the primary external link.  Invitation links also show how many uses are left. Public and form-filling rooms get an external link when  they are created. So an empty list there means that the link was revoked. Other rooms start with no links.  Collaboration and virtual data rooms can have only an invitation link. Requires read access to the room.  Other callers get 403. A member without the right to see the links gets an empty list. The call is  read-only. It returns at most the first 100 links and ignores paging parameters. The count in the response is  the number of entries sent. If the room does not exist, the call returns 404. If a string `id` points to a  storage account that is not connected, the call returns 400.
     * @summary Get the room links
     * @param {RoomsApiGetRoomLinksRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomLinks(requestParameters: RoomsApiGetRoomLinksRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomLinks(requestParameters.id, requestParameters.type, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one page of the members of a room with their access. The list starts with the owner, then room  managers, groups, other members, guests, and pending invitations. Use `filterType` to select what the call  lists. By default, it lists accounts and groups, without links. To read the links, use  `GET api/2.0/files/rooms/{id}/links`. Use `filterValue` to match the display name. A pending invitation  matches by its email. Requires read access to the room. Other callers get 403. A DocSpace admin can read the  list of any room. The call is read-only. Use `startIndex` and `count` to page through the list. The order  stays the same between calls. The response headers carry the total. To list links here, the caller needs the  right to see the links. Without it, the call returns an empty page. A `count` out of range returns 400. If the  room does not exist, the call returns 404.
     * @summary Get the room access rights
     * @param {RoomsApiGetRoomSecurityInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomSecurityInfo(requestParameters: RoomsApiGetRoomSecurityInfoRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomSecurityInfo(requestParameters.id, requestParameters.filterType, requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the names of the custom room tags that the caller can see, as an array of strings. Any signed-in user  can call it. A DocSpace admin gets the whole catalog, including tags that no room has. Any other caller gets  only the tags of the active rooms that it can see, without repeats. So an empty list  means that the caller sees no tagged room. The call is read-only. The list has no total, so a page shorter than  `count` is the last one. Use these names in the `tags` filter of `GET api/2.0/files/rooms` and in the room tag  calls. To create a tag, use `POST api/2.0/files/tags`. To check whether a tag is in use, use  `GET api/2.0/files/tags/{tagName}/haslinks`. The call returns 400 if `count` or `startIndex` is out of range.
     * @summary Get available room tags
     * @param {RoomsApiGetRoomTagsInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomTagsInfo(requestParameters: RoomsApiGetRoomTagsInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomTagsInfo(requestParameters.count, requestParameters.startIndex, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the room template job that the caller started with `POST api/2.0/files/roomtemplate`. Any  signed-in user can call it. The call is read-only and reports only the jobs of the caller. If the caller has  started none, the call returns no status object. This is the call to poll. Repeat it until `isCompleted` is  true, then read `templateId`. Use `isCompleted`, not `progress`, as the end signal. After the job ends, the call  returns the same state until the caller starts another job.
     * @summary Get room template creation status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomTemplateCreatingStatus(options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomTemplateCreatingStatus(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one page of the rooms of a portal section. The `searchArea` parameter picks the section, by default the  active rooms. The other parameters filter the rooms by type, title, tags, member, owner, storage, quota,  privacy, and metadata. A room must match all filters. Any signed-in user can call it. If the caller cannot read  the section, the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace  admin sees all rooms but the private rooms they are not in. While the encrypted rooms app is off, the list has  no private room. So an empty list means that the caller sees no matching room. The call is read-only, except  that it stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved.  Without `sortBy`, the call uses the stored order. The rooms come in `folders`, and `files` stays empty. The  `current` field describes the section, and `total` counts all matching rooms before paging. To read one room,  use `GET api/2.0/files/rooms/{id}`. The call returns 400 if `tags` is not a JSON array, `sortBy` is unknown, or  the metadata filter is invalid.
     * @summary Get rooms
     * @param {RoomsApiGetRoomsFolderRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomsFolder(requestParameters: RoomsApiGetRoomsFolderRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomsFolder(requestParameters.type, requestParameters.subjectId, requestParameters.subjectOwnerId, requestParameters.searchArea, requestParameters.withoutTags, requestParameters.tags, requestParameters.excludeSubject, requestParameters.provider, requestParameters.quotaFilter, requestParameters.storageFilter, requestParameters.privacyFilter, requestParameters.withAiFolder, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterValue, requestParameters.groupId, requestParameters.metadataTemplateId, requestParameters.metadataFilters, requestParameters.includeHiddenMetadata, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the items marked as new for the caller in all active rooms. The list is grouped by the day of the  change, then by room. Any signed-in user can call it. An item is new when another user creates or changes it in  a room that the caller has opened. So the list never has the caller\'s own changes. The list has only files,  including files in subfolders at any depth. A new subfolder is not an item. Days come newest first. Inside a  day, rooms and files follow the same order by change time. The call is read-only and does not clear the marks.  Opening the room with `GET api/2.0/files/rooms/{id}` clears them. An empty array means that the caller has  nothing new. To get the new items of one room, use `GET api/2.0/files/rooms/{id}/news`.
     * @summary Get new items in all rooms
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomsNewItems(options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomsNewItems(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the primary external link of a room, the address for people outside the portal. Public and form-filling  rooms get this link when they are created. If the room has no primary link yet, the call creates one. Requires  read access to the room. Other callers get 403. To create the link, the caller also needs the right to manage  the links of the room. Without it, the call returns 403. The call is read-only, except when it creates the link.  A repeated call returns the same link. An archived public room still returns its link to room managers. Other  members get 403. The entry is the same as in `GET api/2.0/files/rooms/{id}/links`, with the primary flag set. It  includes the request token that must go with the address. The call also returns 403 if the room type takes no  external links. An admin rule that allows external links only in public rooms also returns 403. If the link was  revoked, the call returns 404 and creates no new link. If the room does not exist, the call also returns 404. If  a string `id` points to a storage account that is not connected, the call returns 400. For a private room, the  call returns 403 and creates no link.
     * @summary Get the room primary external link
     * @param {RoomsApiGetRoomsPrimaryExternalLinkRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public getRoomsPrimaryExternalLink(requestParameters: RoomsApiGetRoomsPrimaryExternalLinkRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).getRoomsPrimaryExternalLink(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether any room still has the named tag. Run it before you delete the tag from the catalog. Requires a  DocSpace admin. Other callers get 403. The call is read-only. It returns `true` if at least one active or  archived room has the tag. Then `DELETE api/2.0/files/tags` would remove the tag from those rooms. After you  remove the tag from its last room, the call returns `false`. If the last room with the tag is deleted, the  portal deletes the tag too. Then the call returns 404. Send the name in the path and also as the `tagName` query  parameter. The call reads only the query value. On MySQL, the name match ignores case. If no tag has this name,  or the query has no `tagName`, the call returns 404.
     * @summary Check room tag usage
     * @param {RoomsApiHasTagLinksRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public hasTagLinks(requestParameters: RoomsApiHasTagLinksRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).hasTagLinks(requestParameters.tagName2, requestParameters.tagName, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Pins a room to the top of the room list of the caller, and returns the room. Other members do not see the pin.  Pinned rooms stay above other rooms with any sort or filter. Their order among themselves stays the same.  Archiving removes the pin, so pin an unarchived room again. Requires read access to the room. Other callers  get 403. A guest and a DocSpace admin without an invitation can also pin it. The call changes data, and you can  repeat it. By default, an account can pin up to 10 rooms. AI agents and AI rooms have their own limits. Over  the limit, the call returns 403. To free a place, use `PUT api/2.0/files/rooms/{id}/unpin`. An archived room  or a folder that is not a room also returns 403. If the room does not exist, the call returns 404. If a  string `id` points to a storage account that is not connected, the call returns 400.
     * @summary Pin a room
     * @param {RoomsApiPinRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public pinRoom(requestParameters: RoomsApiPinRoomRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Pin a room (third-party storage)
     * @param {RoomsApiPinRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public pinRoom(requestParameters: RoomsApiPinRoomRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public pinRoom(requestParameters: RoomsApiPinRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public pinRoom(requestParameters: RoomsApiPinRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).pinRoom(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Renumbers the items directly in a room from 1, without gaps or repeats, and returns the room. The items keep  their order. The call moves, renames, copies, or deletes nothing. Files and folders share one sequence. The  call does not change the numbers inside subfolders. The call is meant for rooms with `indexing` turned on,  where lists follow this order. A room without indexing also accepts it. Requires the room manager role in the  room. Other callers get 403. An archived room also returns 403. The call changes data, and you can repeat it.  A second call changes nothing. If the room does not exist or was deleted, the call returns 404. If a string  `id` points to a storage account that is not connected, the call returns 400.
     * @summary Reorder room contents
     * @param {RoomsApiReorderRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public reorderRoom(requestParameters: RoomsApiReorderRoomRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Reorder room contents (third-party storage)
     * @param {RoomsApiReorderRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public reorderRoom(requestParameters: RoomsApiReorderRoomRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public reorderRoom(requestParameters: RoomsApiReorderRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public reorderRoom(requestParameters: RoomsApiReorderRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).reorderRoom(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends the room invitation email again to invited members. If `resendAll` is true, the call sends it to every  pending invitation of the room and ignores `usersIds`. Otherwise, it sends it only to the accounts in  `usersIds`. The call skips accounts that are not room members or that the caller cannot see. If `resendAll` is  false and `usersIds` is empty, the call does nothing. So a 200 does not prove that an email was sent. Requires  the room manager role in the room. Other callers get 403. An archived room also returns 403. The call changes no  data. Do not repeat it. By default, a member who got this invitation in the last 10 minutes gets no new email.  After that, each call sends the email again. The link in the earlier email stays valid. The response has no  body. A body that cannot be read returns 400. If the room does not exist or is a room template, the call returns  404.
     * @summary Resend the room invitations
     * @param {RoomsApiResendEmailInvitationsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public resendEmailInvitations(requestParameters: RoomsApiResendEmailInvitationsRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).resendEmailInvitations(requestParameters.id, requestParameters.userInvitation, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one page of the rooms of a portal section that match a metadata filter. The `searchArea` field picks  the section, by default the active rooms, and `type` limits the room types. The `searchArea` field can also  pick the private rooms section. The active rooms do not include private rooms. With only `metadataTemplateId`,  the call keeps the rooms that have this template. A room must match every condition of `metadataFilters`. The  call searches the `filterValue` text in room titles and metadata values. All given filters combine, and a body  without them lists the whole section. Take the template and field IDs from  `GET api/2.0/files/metadata/templates`. Any signed-in user can call it. If the caller cannot read the section,  the call returns 403. A caller sees only the rooms they created or were invited to. A DocSpace admin sees all  rooms. So an empty list means that the caller sees no matching room. The call is read-only, except that it  stores a `sortBy` value as the default sort order of the account. The `CustomOrder` value is not saved. Without  `sortBy`, the call uses the stored order. You can repeat it with the same body. The rooms come in `folders`, and  `files` stays empty. The `total` field counts all matching rooms before paging. To filter by tags, member,  owner, storage, quota, or privacy, use `GET api/2.0/files/rooms`. The call returns 400 for an unknown template  or field, a field outside the template, or more than 20 conditions. It also returns 400 for an unknown `sortBy`.
     * @summary Search the rooms by metadata
     * @param {RoomsApiSearchRoomsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public searchRooms(requestParameters: RoomsApiSearchRoomsRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).searchRooms(requestParameters.roomsMetadataSearchRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes whether a room template is shared with everyone. If `public` is true, the Everyone group gets read  access. Then any user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`.  If `public` is false, the Everyone group loses access. In both cases, the call removes access for all other  users and groups of the template. This includes the users from `share` at creation. So you cannot add one  recipient with this call. Only the owner of the template can call it. Other callers get 403, even the portal  owner. The call changes data and returns nothing. You can repeat it with the same body. The call returns 404 if  `id` is an ordinary room or unknown. It returns 400 if the body has no `id` or `id` is less than 1. To read the  setting, use `GET api/2.0/files/roomtemplate/{id}/public`.
     * @summary Set room template public access
     * @param {RoomsApiSetPublicSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public setPublicSettings(requestParameters: RoomsApiSetPublicSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).setPublicSettings(requestParameters.setPublicDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets one link of a room and returns it. The call creates, changes, or deletes the link. The `linkType` field  selects the type. An invitation link makes each person who opens it a member with `access`. An external link  opens the room without an account. Without `linkId`, the call creates a link. With the ID of a link, it changes  that link. An unknown ID creates a link with this ID. A change replaces all settings, so send every field to  keep. A change keeps the link type. An `access` of `None` deletes the link. Deleting the primary external link  of a public or form-filling room creates and returns a new one. After any other deletion, the body is empty.  Requires the right to manage the links of the room. Other callers get 403. The call changes data. You can repeat  a call with `linkId`, but each call without it creates another link. The `password`, `denyDownload`, and  `internal` fields apply only to external links, and `maxUseCount` only to invitation links. Without `linkId`, an  `internal` of false gives the portal default. In a public room, external links are never internal. There, a  change with `internal` true saves nothing. A past `expirationDate` of an external link leaves its date as it is.  It ignores the date for the primary link of a public or form-filling room. For an invitation link, a past date  returns 400. Only custom, public, and form-filling rooms take external links, and a form-filling room only its  primary one. A room has at most one invitation link, and a second one returns 403. While an admin restricts  external links, the call makes each external link it sets internal. Then, setting an external link in a public  room or deleting its primary link returns 403. Deleting the primary link of a form-filling room also returns 403  if that link is not internal. The call also returns 403 for an invitation link of a private room, a room  template, or too many links. It also returns 403 for a link type or access level the room does not take. The  call returns 400 for a too long title or password, a weak password, or an invalid `maxUseCount` or  `expirationDate`. It also returns 400 if the `linkId` of an invitation link is the ID of an account. If the room  does not exist, the call returns 404. On an item of a private room, a new link needs `linkPublicKey`,  `linkPrivateKeyEnc`, and `linkProofHash`. A change of a link may leave them out. It may send only  `linkSecretWraps`, to add a manager\'s wrap of the link\'s secret. A new password sends a new `linkPrivateKeyEnc`  and `linkProofHash` with the same `linkPublicKey`. Such a link reads only and takes `passwordRequired` instead  of `password`. A new link without `passwordRequired` asks for a password. A changed link keeps its value, and  only new key fields may change it. Only a file link with `expirationDate` may set `passwordRequired` to false.  On other items, the call ignores `passwordRequired`, `linkSecretWraps`, and the key fields. A visitor opens such  a link only with its proof, through `POST api/2.0/files/share/{key}/password`. In a private room, only the room  owner and room managers set and revoke links. Other callers get 403. A new such link without key fields also  returns 403. One with other access or with `denyDownload` also returns 403. It also returns 403 if  `passwordRequired` is false on any other link. Such links are closed while the portal setting for them or the  encrypted rooms app is off. An archived room and a Virtual Data Room that restricts downloading also close them.  Then setting a link returns 403. Revoking returns 403 too in an archived room and while the app is off. It  returns 400 if `linkPublicKey` or `linkProofHash` is not base64 of 32 bytes. An empty or too long  `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A wrap in `linkSecretWraps` for  anybody but the room owner and room managers also returns 400. A new `linkId` that belongs to a user, a group,  or another link also returns 400. A changed link with another `linkPublicKey` also returns 400. A changed  `passwordRequired` without new key fields also returns 400. A change that meets a revocation of the link under  way returns 404. A change sent after the revocation sets a new link under that id.
     * @summary Set the room external or invitation link
     * @param {RoomsApiSetRoomLinkRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public setRoomLink(requestParameters: RoomsApiSetRoomLinkRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).setRoomLink(requestParameters.id, requestParameters.roomLinkRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the members of a room in one call, and returns the access of the listed subjects. The call can add,  change, and remove members. Each entry names an account, a group, or the email of a person without an account.  An `access` of `None` removes the subject from the room. A member removed from an AI project also loses the chat  threads they created there, with their files. Requires the room manager role in the room. Other  callers get 403. The call changes data, and you can repeat it with the same body. It skips a subject that  already has the listed access, so a repeat sends no email. If `notify` is true, the portal emails the invitation  with `message`. A person who got the same invitation or access email for this room recently gets no new one. A  new `message` does not change this. The call ignores an entry without an access level. If a subject is listed  twice, the last level wins. An empty list changes nothing. The call skips subjects that the caller cannot see,  except current members that the room owner changes. So compare the answer with the request. Without `force`, the  call does not remove a member who has a form role. It reports this in `error` instead. The answer can also carry  a `warning`. The call returns 400 for an invalid or too long `email`, too many email invitations, or an invalid  `culture`. It returns 403 if an entry has an email and the portal forbids guest invitations. It also returns 403  if a subject cannot get the access, such as a user or guest as room manager. In a private room, a new member  without encryption keys also returns 403. A group also returns 403 there, but removing a group works. Such a  refusal changes nothing. If the room does not exist, the call returns 404.
     * @summary Set the room access rights
     * @param {RoomsApiSetRoomSecurityRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public setRoomSecurity(requestParameters: RoomsApiSetRoomSecurityRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).setRoomSecurity(requestParameters.id, requestParameters.roomInvitationRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that exports the data of all original forms of a form filling room to the external  database. Requires editing access to a form filling room. Other callers get 403. Any other room also  returns 403. The call queues work and returns the job record. Repeat  `GET api/2.0/files/rooms/{id}/externaldbsync` until `isCompleted` is true. Then read `forms` for the result of each form. A form that fails does not stop  the others. It gets `success` false and its own `error`. While a job runs, a new call returns that job and  starts no second one. So you can repeat the call. After a job ends, a new call starts a new job. The new job  exports only the form data that the database does not have yet. The room keeps one job record. If no external  database is configured, the call returns 400 and queues nothing. If the room does not exist, the call returns  404.
     * @summary Start external DB sync
     * @param {RoomsApiStartExternalDbSyncRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public startExternalDbSync(requestParameters: RoomsApiStartExternalDbSyncRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).startExternalDbSync(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that exports the index of a room to a spreadsheet, and returns the job. The room must  have indexing turned on. Requires a DocSpace admin or the room role room manager in this room. Other callers  get 403. It also returns 403 if the folder is not a room, the room is archived, or indexing is turned off. The  call queues work. Each account has one export job. If an earlier job still runs, the call returns that job and  starts nothing. So a repeated call during the export changes nothing. After the job ends, a new call replaces it  with a new job, which saves another spreadsheet. Repeat `GET api/2.0/files/rooms/indexexport` until  `isCompleted` is true. Then read `status` to tell success from failure or cancellation. The portal saves the  spreadsheet in the My documents section of the caller, not in the room. The `resultFileId` and `resultFileUrl`  fields of the job point to it. To cancel the job, use `DELETE api/2.0/files/rooms/indexexport`. If the room does  not exist or is a room template, the call returns 404.
     * @summary Start the room index export
     * @param {RoomsApiStartRoomIndexExportRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public startRoomIndexExport(requestParameters: RoomsApiStartRoomIndexExportRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).startRoomIndexExport(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Cancels the room index export job of the caller and deletes the job. Any signed-in user can call it. The call  acts only on the caller\'s own job, so you cannot stop the job of another account. The call changes data. If the  caller has no job, the call changes nothing, so you can repeat it. The cancellation is asynchronous. A job that  is already saving the file may still finish. A spreadsheet saved before the cancellation stays in the My  documents section of the caller. After this call, `GET api/2.0/files/rooms/indexexport` returns an empty body  until a new export starts. The response has no body and does not say whether a job was running.
     * @summary Terminate the room index export
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public terminateRoomIndexExport(options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).terminateRoomIndexExport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that moves a room from the Archive section back to Rooms, and returns the job record.  The room becomes writable again with its members, tags, logo, and links. The job does not restore the pins of  the members. To pin the room again, use `PUT api/2.0/files/rooms/{id}/pin`. Requires the room manager role in  the room. Other callers get 403. The call queues work. Repeat `GET api/2.0/files/fileops` until `finished` is  true. The room may leave the archive before `finished` becomes true. You can repeat the call. A room that is not  archived stays where it is. The `deleteAfter` field sets only how long the finished record stays. A folder that  is not a room returns 403. A room with a file that is locked or being edited also returns 403. The call returns  404 if the room does not exist, was deleted, or is a room template. If a string `id` points to a storage account  that is not connected, the call returns 400.  Raises the `room.restored` webhook once the queued operation moves the room out of the archive, for AI agents too.
     * @summary Unarchive a room
     * @param {RoomsApiUnarchiveRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public unarchiveRoom(requestParameters: RoomsApiUnarchiveRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).unarchiveRoom(requestParameters.id, requestParameters.archiveRoomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Unpins a room for the caller and returns the room. The call changes only the order of the room list of the  caller. The room, its members, and its contents stay the same. Unpinning frees a pin place of the account. AI  rooms have their own places. So use this call when `PUT api/2.0/files/rooms/{id}/pin` returns 403 for the  limit. Requires read access to the room. Other callers get 403. The call changes data, and you can repeat it.  A room that is not pinned returns 200 and changes nothing. So the answer does not show that the room was  pinned. An archived room or a folder that is not a room returns 403. If the room does not exist or was  deleted, the call returns 404. If a string `id` points to a storage account that is not connected, the call  returns 400.
     * @summary Unpin a room
     * @param {RoomsApiUnpinRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public unpinRoom(requestParameters: RoomsApiUnpinRoomRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Unpin a room (third-party storage)
     * @param {RoomsApiUnpinRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public unpinRoom(requestParameters: RoomsApiUnpinRoomRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public unpinRoom(requestParameters: RoomsApiUnpinRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public unpinRoom(requestParameters: RoomsApiUnpinRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).unpinRoom(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the settings of a room and returns the whole room. The call changes only the fields in the body. An  empty body changes nothing. Requires the room manager role in the room. Other callers get 403. A DocSpace  admin without an invitation also gets 403. The call changes data, and you can repeat it with the same body.  The portal deletes an uploaded image after use. So a repeated `logo` or uploaded `watermark.imageUrl` returns  404. After each call with `lifetime`, the portal waits 6 hours by default before it deletes expired files. The  call trims a `title` and cleans it as at room creation. A blank `title` changes nothing. The `tags` array  replaces all tags of the room, and an empty array removes them. An empty `color` restores the default color. An  empty `cover` removes the cover. A `quota` of `-1` removes the custom limit. Any other negative `quota` restores  the portal default. A positive `quota` works only while the room quota feature is turned on. If you turn on  `indexing`, the call renumbers the room contents. The call returns 400 if the body has a property that the room  update does not define. It also returns 400 for `chatSettings` in a room that is not an AI room. A private room  with `indexing`, `lifetime`, or `watermark` also returns 400. If a new logo or watermark image does not fit the  portal storage quota, the call returns 402. It returns 403 for a room in Trash or in the archive, or a `quota`  over the portal limit. It also returns 403 if `logo.tmpFile` is not an image the caller uploaded. If the room or  the uploaded image does not exist, the call returns 404. To crop and set only a logo, use  `POST api/2.0/files/rooms/{id}/logo`.  Raises the `room.updated` webhook on every successful call, even one that changes nothing. Raises the `agent.updated` webhook instead when the room is an AI agent. Raises the `skillSet.updated` webhook instead when the room is a skill set. Raises the `knowledgeBase.updated` webhook instead when the room is a knowledge base. Raises the `folder.updated` webhook instead when the ID is a folder inside the room, not the room itself.
     * @summary Update a room
     * @param {RoomsApiUpdateRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public updateRoom(requestParameters: RoomsApiUpdateRoomRequest & { id: number }, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper>;
    /**
     * The same operation for an entry in a connected third-party storage: the identifier is a string such as `sbox-42`, and the answer carries string identifiers as well.
     * @summary Update a room (third-party storage)
     * @param {RoomsApiUpdateRoomRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public updateRoom(requestParameters: RoomsApiUpdateRoomRequest & { id: string }, options?: RawAxiosRequestConfig): AxiosPromise<ThirdPartyFolderWrapper>;
    public updateRoom(requestParameters: RoomsApiUpdateRoomRequest, options?: RawAxiosRequestConfig): AxiosPromise<FolderWrapper | ThirdPartyFolderWrapper>;
    public updateRoom(requestParameters: RoomsApiUpdateRoomRequest, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).updateRoom(requestParameters.id, requestParameters.updateRoomRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Renames a custom room tag of the portal. Every room with this tag then shows the new name. Use the old name  exactly as `GET api/2.0/files/tags` returns it. Requires a DocSpace admin. Other callers get 403. A room admin  can create tags but also gets 403 here. The call changes data, and a repeated call returns 404. It returns the  new name. After the rename, a `tags` filter of `GET api/2.0/files/rooms` with the old name finds no rooms. If  no tag has the old name, the call returns 404. The call returns 400 if a name is empty, has only spaces, or is  too long. It also returns 400 if any tag already has the new name, even this tag. So you cannot merge two tags.
     * @summary Rename a room tag
     * @param {RoomsApiUpdateRoomTagRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public updateRoomTag(requestParameters: RoomsApiUpdateRoomTagRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).updateRoomTag(requestParameters.updateTagRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Saves an image in temporary storage and returns its path. This is the first step of setting a room logo, and  no room changes. Then pass the path as `tmpFile` to `POST api/2.0/files/rooms/{id}/logo` with the crop area.  Requires a DocSpace admin or a room admin. Other callers get 403. The call changes data in temporary storage  only, and each call creates a new path. So you can repeat it. Send the image as multipart form data. The call  uses the first file and ignores other parts. It converts the image to PNG and scales it down to fit 1280 by 1280  pixels. The call returns 400 if the request is not a multipart form or has no file. It also returns 400 if the  image is empty, over the size limit, or not a readable PNG or JPEG.
     * @summary Upload a room logo image
     * @param {RoomsApiUploadRoomLogoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RoomsApi
     */
    public uploadRoomLogo(requestParameters: RoomsApiUploadRoomLogoRequest = {}, options?: RawAxiosRequestConfig) {
        return RoomsApiFp(this.configuration).uploadRoomLogo(requestParameters.file, options).then((request) => request(this.axios, this.basePath));
    }
}

