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
import type { EmployeeArrayWrapper } from '../../models';
// @ts-ignore
import type { EmployeeFullArrayWrapper } from '../../models';
// @ts-ignore
import type { EmployeeFullWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { InviteUsersRequestDto } from '../../models';
// @ts-ignore
import type { MemberRequestDto } from '../../models';
// @ts-ignore
import type { SortOrder } from '../../models';
// @ts-ignore
import type { TokenDiagnosticsWrapper } from '../../models';
// @ts-ignore
import type { UpdateMemberCultureRequest } from '../../models';
// @ts-ignore
import type { UpdateMemberRequestDto } from '../../models';
// @ts-ignore
import type { UpdateMembersRequestDto } from '../../models';
// @ts-ignore
import type { UserExistsResponseWrapper } from '../../models';
/**
 * PeopleProfilesApi - axios parameter creator
 * @export
 */
export const PeopleProfilesApiAxiosParamCreator = function (configuration?: Configuration) {
    let fields: string | undefined;
    
    return {
        withFields: (f: string) => {
            fields = f;
        },
        /**
         * Creates an account in the portal. An admin can add a person directly, or a person can accept an invitation link.  To accept a link, set `fromInviteLink` to true and pass the `key` of the link. The link then sets the account  type, and the call ignores `type`. If the link is invalid or expired, the call returns 403. Without a link, a  room admin can create a user, and a DocSpace admin can also create a room admin. Only the portal owner can  create a DocSpace admin. Other callers get 403. Without a link, the `Guest` type also returns 403. The call also  returns 403 if the portal does not allow inviting members, or guests for a guest link. The call changes data. A  repeated call with the same email returns 400. With an invitation link that `POST api/2.0/people/invite`  emailed, a repeat returns 403. If `password` breaks the portal password policy, the call returns 400. It also  returns 400 if the first and last names are not valid. Without `password` and `passwordHash`, the portal sets a  random password that nobody knows. Without a free paid seat, the call creates a user instead. If the user limit  is also reached, it returns 402. So check the type flags of the returned profile, such as `isRoomAdmin`. If the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows, creating an account of any type  returns 402. The call also downloads the avatar from `files`. If the portal refuses that URL, the call returns  403 and creates no account. If its server returns an error, the call also returns 403. Any failed download keeps  the created account. To invite several people by email, use `POST api/2.0/people/invite`.  Raises the `user.created` webhook after the portal saves the avatar from `files`, if any, but not if the download fails.
         * @summary Add a user
         * @param {MemberRequestDto} [memberRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-member/
         */
        addMember: async (memberRequestDto?: MemberRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(memberRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns whether an email address belongs to an account, and the status of that account. Pass the address in  `email`, or encrypted in `encemail` as an invitation link has it. If both are missing, the call returns 400. It  also returns 400 for a malformed address or one over 255 characters. Any signed-in user can call it, including a  guest. The token of an invitation link or a guest sharing link also works. The call is read-only and works on an  unpaid portal. If no account has the address, the response has no `status`. The call does not say who owns the  address. For the profile, use `GET api/2.0/people/email`.
         * @summary Check whether an email is taken
         * @param {string} [email] The user email address.
         * @param {string} [encemail] The user encrypted email address.
         * @param {string} [culture] Culture
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkUserExistsByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-user-exists-by-email/
         */
        checkUserExistsByEmail: async (email?: string, encemail?: string, culture?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/exists`;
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

            if (email !== undefined) {
                localVarQueryParameter['email'] = email;
            }

            if (encemail !== undefined) {
                localVarQueryParameter['encemail'] = encemail;
            }

            if (culture !== undefined) {
                localVarQueryParameter['culture'] = culture;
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
         * Deletes an account and queues the deletion of its data. First disable the account with the `Terminated` status  of `PUT api/2.0/people/status/{status}`. Otherwise the call returns 403. Requires a DocSpace admin. Other  callers get 403. Only the portal owner can delete a DocSpace admin. The call also returns 403 for a system  account or an LDAP account. If no account has the ID, the call returns 404. The call cannot be undone, and a  repeated call returns 404. The account disappears immediately, with its avatar, group memberships, file shares,  and OAuth apps. A queued job then deletes its data, including its chat threads in AI projects with their files.  To track the job, use `GET api/2.0/people/remove/progress/{userId}`. If the account shared files from its own  section, the job moves them to a new folder of the caller. A private room stays with the account if neither the  caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To move  rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a reassignment of  the account\'s data runs, the call returns 409. If the OAuth service does not answer or fails, the call returns  502 and deletes nothing. If the data deletion queue is busy, the call returns 503 and keeps the account. The  call returns the profile as it was before the deletion. To delete several accounts, use `PUT  api/2.0/people/delete`.  Raises the `user.deleted` webhook. Raises the `folder.created` webhook once the data deletion job creates a folder for the files that the account shared.
         * @summary Delete a user
         * @param {string} userId The user ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member/
         */
        deleteMember: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('deleteMember', 'userId', userId)

            const localVarPath = `/api/2.0/people/{userId}`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
         * Disables the account of the caller at the request of its owner. This is the second step of self-removal. The  first step, `PUT api/2.0/people/self/delete`, emails the confirmation link. Sign the request with the  confirmation token from that link. The portal owner and an LDAP account get 403. If the account no longer  exists, the call returns 401. The call changes data, and a repeated call with the same token returns 401. It  sets the `Terminated` status, ends all sessions of the account, and notifies the DocSpace admins. It also  deletes the file keys of private rooms of the account. The owner of a private room gets 403. The account then  cannot sign in. The call keeps its rooms, files, and group memberships. A DocSpace admin can then delete  the account with `DELETE api/2.0/people/{userId}`. Until then, `PUT api/2.0/people/status/{status}` can enable  it again. The call returns the profile with the new status.  Raises the `user.updated` webhook and not `user.deleted`.
         * @summary Close my own profile
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteProfile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-profile/
         */
        deleteProfile: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/@self`;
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
         * Returns a page of the active accounts of the portal, with full profiles. The list has no disabled accounts and  no pending invitations. For them, use `GET api/2.0/people/status/{status}`. Requires a room admin, a DocSpace  admin, or an admin of the People module. Other callers get 403. The call is read-only. The response has the  total number of matches. If `count` is out of range, the call returns 400. With `filterBy` set to `group`,  `filterValue` is a group ID. The call then also matches that ID against names and emails, so it usually finds  nothing. To filter by group, use `GET api/2.0/people/filter` with `groupId`.
         * @summary Get the active profiles
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterBy] The only recognised value is `group`, which makes `filterValue` the ID of the group to keep the members of.  Any other value, and omitting the field, applies no group filter.
         * @param {string} [sortBy] What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
         * @param {SortOrder} [sortOrder] The direction of the ordering: `Ascending`, which is the default, or `Descending`.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the name and the email of the account, case-insensitively. Omit it to apply no  text filter.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllProfiles operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-profiles/
         */
        getAllProfiles: async (count?: number, startIndex?: number, filterBy?: string, sortBy?: string, sortOrder?: SortOrder, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people`;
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

            if (filterBy !== undefined) {
                localVarQueryParameter['filterBy'] = filterBy;
            }

            if (sortBy !== undefined) {
                localVarQueryParameter['sortBy'] = sortBy;
            }

            if (sortOrder !== undefined) {
                localVarQueryParameter['sortOrder'] = sortOrder;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Returns the account name and all claims of the token or cookie that authenticated the current request. Use it to  find out which account a token belongs to and which scopes and roles it has. Any signed-in user can call it,  including a guest. It reports only on the caller. The call is read-only. Each claim comes as one `type:value`  string, in the order of authentication. The name `Unknown Name` means that the identity has no name claim. To  read the profile of the caller, use `GET api/2.0/people/@self`.
         * @summary Get user claims
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getClaims operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-claims/
         */
        getClaims: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/tokendiagnostics`;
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
         * Returns the full profile of the account with an email address. Pass the address in `email`, or encrypted in  `encemail` as an invitation link has it. If both are missing, the call returns 400. It also returns 400 for a  malformed address or one over 255 characters. Any signed-in user can call it. If the caller cannot see the  account, the call returns 403. A guest, for example, sees only the accounts related to it. If no account has the  address, the call returns 404. The call is read-only. The `culture` parameter only sets the language of the  error message. To check an address without the right to see its owner, use `GET api/2.0/people/exists`.
         * @summary Get a profile by user email
         * @param {string} [email] The user email address.
         * @param {string} [encemail] The user encrypted email address.
         * @param {string} [culture] Culture
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProfileByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-profile-by-email/
         */
        getProfileByEmail: async (email?: string, encemail?: string, culture?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/email`;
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

            if (email !== undefined) {
                localVarQueryParameter['email'] = email;
            }

            if (encemail !== undefined) {
                localVarQueryParameter['encemail'] = encemail;
            }

            if (culture !== undefined) {
                localVarQueryParameter['culture'] = culture;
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
         * Returns the profile of an account by its user name or ID. The call looks for a user name first, then for an ID.  Any signed-in user can call it. If the caller cannot see the account, the call returns 403. A guest, for  example, sees only the accounts related to it. If nothing matches, the call returns 404. A request with the  token of an invitation link skips the visibility check. It gets a short profile with only the identifying  fields. The call is read-only and works on an unpaid portal. For the profile of the caller, use  `GET api/2.0/people/@self`.
         * @summary Get a profile by user ID
         * @param {string} userId The user ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProfileByUserId operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-profile-by-user-id/
         */
        getProfileByUserId: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('getProfileByUserId', 'userId', userId)

            const localVarPath = `/api/2.0/people/{userId}`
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
         * Returns the profile of the caller, with session details that no other call returns. Any signed-in user can call  it, including a guest. The call is read-only and works on an unpaid portal. Only this call fills `theme`,  `pluginTheme`, `loginEventId`, `hasPersonalFolder`, and `authCookieLifetime`. The `authCookieLifetime` field has  the seconds left in the session. The call fills it only if less than a day is left or the portal has a custom  session lifetime. So an empty value does not mean an endless session. To read another account, use  `GET api/2.0/people/{userId}`.
         * @summary Get my profile
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSelfProfile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-self-profile/
         */
        getSelfProfile: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/@self`;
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
         * Invites people to the portal by email. For each new address, the call creates a pending account and emails it an  invitation link. Requires a room admin or a DocSpace admin. Other callers get 403. Only a DocSpace admin can  invite a room admin, and only the portal owner can invite a DocSpace admin. The `Guest` type and a portal that  does not allow inviting members also return 403. For an address that already has an account, the call sends no  email. It links that account to the caller and raises its type if needed. The call changes data. A repeated call  sends no new emails, since the accounts then exist. Its seat check still counts each room admin and DocSpace  admin in the body. So a repeat can return 402. If the pending account was deleted, a new invitation to its  address soon after the first sends no email. The first link still works. If the invitations need more paid seats  than the tariff has left, the call returns 402 and sends nothing. It also returns 402 if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call returns 400 for a malformed or  punycode address, or for the address of a disabled account. An address linked to a third-party profile of  another account also returns 400. The call handles the addresses in order. So a 400 or 403 in the middle leaves  the earlier invitations sent. The call returns every pending account that the caller can see, not only the new  ones. The portal limits the rate of these calls. To send an invitation again, use `PUT api/2.0/people/invite`.  Raises the `user.invited` webhook for every address without an account, not for an existing account whose type it raises.
         * @summary Invite users
         * @param {InviteUsersRequestDto} [inviteUsersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for inviteUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/invite-users/
         */
        inviteUsers: async (inviteUsersRequestDto?: InviteUsersRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/invite`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(inviteUsersRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes several accounts and queues the deletion of their data. First disable each account with the `Terminated`  status of `PUT api/2.0/people/status/{status}`. If any listed account is still active, the call returns 403 and  deletes nothing. Requires a DocSpace admin. Other callers get 403. Only the portal owner can delete a DocSpace  admin. The call skips the others without an error. It ignores system and LDAP accounts and leaves them out of  the response. It does the same with the IDs of deleted and unknown accounts. The call cannot be undone. A repeat  deletes nothing more and returns only the listed accounts that still exist. The call returns the listed  accounts, including the skipped DocSpace admins. To check a deletion, read the account with `GET  api/2.0/people/{userId}`. A queued job deletes the data of each account, including its chat threads in AI  projects. To track it, use `GET api/2.0/people/remove/progress/{userId}`. If an account shared files from its  own section, the job moves them to a new folder of the caller. A private room stays with the account if neither  the caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To  move rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a  reassignment of the data of a listed account runs, the call returns 409. If `userIds` is missing, the call  returns 400. The call deletes the accounts one by one. If the OAuth service refuses, the call stops with 403. If  it fails, the call stops with 502. The accounts before that one in the list stay deleted. If the data deletion  queue is busy, the call returns 503 and keeps that account.  Raises the `user.deleted` webhook for every account it deletes, not for a skipped one. Raises the `folder.created` webhook for every deleted account that shared files, once the job creates a folder for them.
         * @summary Delete users
         * @param {UpdateMembersRequestDto} [updateMembersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for removeUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-users/
         */
        removeUsers: async (updateMembersRequestDto?: UpdateMembersRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/delete`;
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
        /**
         * Sends the invitation or activation email again to accounts that have not finished joining. With `resendAll`  set to true, the call reaches every pending account and ignores `userIds`. Requires a room admin or a DocSpace  admin for this mode. Other callers get 403. Without it, the call reaches only the listed accounts. A user or a  guest can list only their own ID, and other IDs return 403. A pending invitation gets a new invitation link.  An account that has not confirmed its email gets activation instructions. The call skips active and disabled  accounts, and accounts the caller cannot invite, without an error. The call changes data and sends emails. By  default, an account that got this email in the last 10 minutes gets no new one. Its earlier link stays valid. So  you can repeat the call. A later repeat sends the emails again. The response lists only the targeted accounts  that the caller can see. So it is not a delivery report. If `userIds` is missing and `resendAll` is false, the  call returns 400. To invite a new address, use `POST api/2.0/people/invite`.
         * @summary Resend activation emails
         * @param {UpdateMembersRequestDto} [updateMembersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resendUserInvites operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/resend-user-invites/
         */
        resendUserInvites: async (updateMembersRequestDto?: UpdateMembersRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/invite`;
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
        /**
         * Updates an account. The fields it applies depend on whose account it is. On their own account, a caller can  change the names, location, comment, `spam`, contacts, groups, and avatar. The call then ignores `disable` and  `isUser`. On another account, the call applies only `disable` and `isUser` and ignores all other fields. Any  signed-in user can call it for their own account. For another account, it requires a DocSpace admin, and other  callers get 403. Only the portal owner can edit another DocSpace admin, and nobody else can edit the portal  owner. The call changes groups only if the caller can edit groups. For an LDAP or SSO account, it keeps the  names and location. If the names are not valid, the call returns 400. With `disable` set to true, the account  gets the `Terminated` status, and its sessions end. The portal also deletes its file keys of private rooms. If  the account owns a private room, the call returns 403 and saves nothing. Deletion with  `DELETE api/2.0/people/{userId}` requires this status. With `isUser` set to true, the account becomes a guest,  and false makes it a user again. A new guest leaves every private room and loses its file keys and key pair. If  the account owns a private room, `isUser` returns 403. To make such an owner a guest, use  `POST api/2.0/people/type` with a recipient. If the tariff or quota has no free seat for this, the call returns  402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The  call ignores a request to make the portal owner, a DocSpace admin, or a module admin a guest. If the portal  refuses the `files` URL or its server returns an error, the call returns 403. If no account has the ID, the call  returns 404. The call changes data. You can repeat it with the same body. It returns the profile after the  update. To change the language, use `PUT api/2.0/people/{userId}/culture`. To change the type, use  `PUT api/2.0/people/type/{type}`.  Raises the `user.updated` webhook on every call for the caller\'s own account, even one that changes nothing. Raises the `user.updated` webhook for another account when `disable` is sent or `isUser` changes the type.
         * @summary Update a user
         * @param {string} userId The user ID.
         * @param {UpdateMemberRequestDto} updateMemberRequestDto The request parameters for updating the user information.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member/
         */
        updateMember: async (userId: string, updateMemberRequestDto: UpdateMemberRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('updateMember', 'userId', userId)
            // verify required parameter 'updateMemberRequestDto' is not null or undefined
            assertParamExists('updateMember', 'updateMemberRequestDto', updateMemberRequestDto)

            const localVarPath = `/api/2.0/people/{userId}`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMemberRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the interface language of the caller. The language applies to the portal and to the emails of the  account. The ID in the route must be the ID of the caller. Any signed-in user can call it for their own account.  For another account, the call returns 403, even for an admin. The culture must be enabled on the portal.  Otherwise the call returns 400. If no account has the ID, the call returns 404. The call changes data. You can  repeat it with the same body. It returns the profile with the new `cultureName`. To change other fields, use  `PUT api/2.0/people/{userId}`.  Raises the `user.updated` webhook even when the culture does not change.
         * @summary Update a user culture
         * @param {string} userId The user ID.
         * @param {UpdateMemberCultureRequest} [updateMemberCultureRequest] The culture name parameters.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateMemberCulture operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member-culture/
         */
        updateMemberCulture: async (userId: string, updateMemberCultureRequest?: UpdateMemberCultureRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('updateMemberCulture', 'userId', userId)

            const localVarPath = `/api/2.0/people/{userId}/culture`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMemberCultureRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * PeopleProfilesApi - functional programming interface
 * @export
 */
export const PeopleProfilesApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PeopleProfilesApiAxiosParamCreator(configuration)
    return {
        /**
         * Creates an account in the portal. An admin can add a person directly, or a person can accept an invitation link.  To accept a link, set `fromInviteLink` to true and pass the `key` of the link. The link then sets the account  type, and the call ignores `type`. If the link is invalid or expired, the call returns 403. Without a link, a  room admin can create a user, and a DocSpace admin can also create a room admin. Only the portal owner can  create a DocSpace admin. Other callers get 403. Without a link, the `Guest` type also returns 403. The call also  returns 403 if the portal does not allow inviting members, or guests for a guest link. The call changes data. A  repeated call with the same email returns 400. With an invitation link that `POST api/2.0/people/invite`  emailed, a repeat returns 403. If `password` breaks the portal password policy, the call returns 400. It also  returns 400 if the first and last names are not valid. Without `password` and `passwordHash`, the portal sets a  random password that nobody knows. Without a free paid seat, the call creates a user instead. If the user limit  is also reached, it returns 402. So check the type flags of the returned profile, such as `isRoomAdmin`. If the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows, creating an account of any type  returns 402. The call also downloads the avatar from `files`. If the portal refuses that URL, the call returns  403 and creates no account. If its server returns an error, the call also returns 403. Any failed download keeps  the created account. To invite several people by email, use `POST api/2.0/people/invite`.  Raises the `user.created` webhook after the portal saves the avatar from `files`, if any, but not if the download fails.
         * @summary Add a user
         * @param {MemberRequestDto} [memberRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for addMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-member/
         */
        async addMember(memberRequestDto?: MemberRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.addMember(memberRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.addMember']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether an email address belongs to an account, and the status of that account. Pass the address in  `email`, or encrypted in `encemail` as an invitation link has it. If both are missing, the call returns 400. It  also returns 400 for a malformed address or one over 255 characters. Any signed-in user can call it, including a  guest. The token of an invitation link or a guest sharing link also works. The call is read-only and works on an  unpaid portal. If no account has the address, the response has no `status`. The call does not say who owns the  address. For the profile, use `GET api/2.0/people/email`.
         * @summary Check whether an email is taken
         * @param {string} [email] The user email address.
         * @param {string} [encemail] The user encrypted email address.
         * @param {string} [culture] Culture
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for checkUserExistsByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-user-exists-by-email/
         */
        async checkUserExistsByEmail(email?: string, encemail?: string, culture?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UserExistsResponseWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.checkUserExistsByEmail(email, encemail, culture, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.checkUserExistsByEmail']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes an account and queues the deletion of its data. First disable the account with the `Terminated` status  of `PUT api/2.0/people/status/{status}`. Otherwise the call returns 403. Requires a DocSpace admin. Other  callers get 403. Only the portal owner can delete a DocSpace admin. The call also returns 403 for a system  account or an LDAP account. If no account has the ID, the call returns 404. The call cannot be undone, and a  repeated call returns 404. The account disappears immediately, with its avatar, group memberships, file shares,  and OAuth apps. A queued job then deletes its data, including its chat threads in AI projects with their files.  To track the job, use `GET api/2.0/people/remove/progress/{userId}`. If the account shared files from its own  section, the job moves them to a new folder of the caller. A private room stays with the account if neither the  caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To move  rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a reassignment of  the account\'s data runs, the call returns 409. If the OAuth service does not answer or fails, the call returns  502 and deletes nothing. If the data deletion queue is busy, the call returns 503 and keeps the account. The  call returns the profile as it was before the deletion. To delete several accounts, use `PUT  api/2.0/people/delete`.  Raises the `user.deleted` webhook. Raises the `folder.created` webhook once the data deletion job creates a folder for the files that the account shared.
         * @summary Delete a user
         * @param {string} userId The user ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member/
         */
        async deleteMember(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteMember(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.deleteMember']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Disables the account of the caller at the request of its owner. This is the second step of self-removal. The  first step, `PUT api/2.0/people/self/delete`, emails the confirmation link. Sign the request with the  confirmation token from that link. The portal owner and an LDAP account get 403. If the account no longer  exists, the call returns 401. The call changes data, and a repeated call with the same token returns 401. It  sets the `Terminated` status, ends all sessions of the account, and notifies the DocSpace admins. It also  deletes the file keys of private rooms of the account. The owner of a private room gets 403. The account then  cannot sign in. The call keeps its rooms, files, and group memberships. A DocSpace admin can then delete  the account with `DELETE api/2.0/people/{userId}`. Until then, `PUT api/2.0/people/status/{status}` can enable  it again. The call returns the profile with the new status.  Raises the `user.updated` webhook and not `user.deleted`.
         * @summary Close my own profile
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteProfile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-profile/
         */
        async deleteProfile(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteProfile(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.deleteProfile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a page of the active accounts of the portal, with full profiles. The list has no disabled accounts and  no pending invitations. For them, use `GET api/2.0/people/status/{status}`. Requires a room admin, a DocSpace  admin, or an admin of the People module. Other callers get 403. The call is read-only. The response has the  total number of matches. If `count` is out of range, the call returns 400. With `filterBy` set to `group`,  `filterValue` is a group ID. The call then also matches that ID against names and emails, so it usually finds  nothing. To filter by group, use `GET api/2.0/people/filter` with `groupId`.
         * @summary Get the active profiles
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterBy] The only recognised value is `group`, which makes `filterValue` the ID of the group to keep the members of.  Any other value, and omitting the field, applies no group filter.
         * @param {string} [sortBy] What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
         * @param {SortOrder} [sortOrder] The direction of the ordering: `Ascending`, which is the default, or `Descending`.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the name and the email of the account, case-insensitively. Omit it to apply no  text filter.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAllProfiles operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-profiles/
         */
        async getAllProfiles(count?: number, startIndex?: number, filterBy?: string, sortBy?: string, sortOrder?: SortOrder, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAllProfiles(count, startIndex, filterBy, sortBy, sortOrder, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.getAllProfiles']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the account name and all claims of the token or cookie that authenticated the current request. Use it to  find out which account a token belongs to and which scopes and roles it has. Any signed-in user can call it,  including a guest. It reports only on the caller. The call is read-only. Each claim comes as one `type:value`  string, in the order of authentication. The name `Unknown Name` means that the identity has no name claim. To  read the profile of the caller, use `GET api/2.0/people/@self`.
         * @summary Get user claims
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getClaims operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-claims/
         */
        async getClaims(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TokenDiagnosticsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getClaims(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.getClaims']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the full profile of the account with an email address. Pass the address in `email`, or encrypted in  `encemail` as an invitation link has it. If both are missing, the call returns 400. It also returns 400 for a  malformed address or one over 255 characters. Any signed-in user can call it. If the caller cannot see the  account, the call returns 403. A guest, for example, sees only the accounts related to it. If no account has the  address, the call returns 404. The call is read-only. The `culture` parameter only sets the language of the  error message. To check an address without the right to see its owner, use `GET api/2.0/people/exists`.
         * @summary Get a profile by user email
         * @param {string} [email] The user email address.
         * @param {string} [encemail] The user encrypted email address.
         * @param {string} [culture] Culture
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProfileByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-profile-by-email/
         */
        async getProfileByEmail(email?: string, encemail?: string, culture?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getProfileByEmail(email, encemail, culture, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.getProfileByEmail']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the profile of an account by its user name or ID. The call looks for a user name first, then for an ID.  Any signed-in user can call it. If the caller cannot see the account, the call returns 403. A guest, for  example, sees only the accounts related to it. If nothing matches, the call returns 404. A request with the  token of an invitation link skips the visibility check. It gets a short profile with only the identifying  fields. The call is read-only and works on an unpaid portal. For the profile of the caller, use  `GET api/2.0/people/@self`.
         * @summary Get a profile by user ID
         * @param {string} userId The user ID.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getProfileByUserId operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-profile-by-user-id/
         */
        async getProfileByUserId(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getProfileByUserId(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.getProfileByUserId']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the profile of the caller, with session details that no other call returns. Any signed-in user can call  it, including a guest. The call is read-only and works on an unpaid portal. Only this call fills `theme`,  `pluginTheme`, `loginEventId`, `hasPersonalFolder`, and `authCookieLifetime`. The `authCookieLifetime` field has  the seconds left in the session. The call fills it only if less than a day is left or the portal has a custom  session lifetime. So an empty value does not mean an endless session. To read another account, use  `GET api/2.0/people/{userId}`.
         * @summary Get my profile
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSelfProfile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-self-profile/
         */
        async getSelfProfile(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSelfProfile(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.getSelfProfile']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Invites people to the portal by email. For each new address, the call creates a pending account and emails it an  invitation link. Requires a room admin or a DocSpace admin. Other callers get 403. Only a DocSpace admin can  invite a room admin, and only the portal owner can invite a DocSpace admin. The `Guest` type and a portal that  does not allow inviting members also return 403. For an address that already has an account, the call sends no  email. It links that account to the caller and raises its type if needed. The call changes data. A repeated call  sends no new emails, since the accounts then exist. Its seat check still counts each room admin and DocSpace  admin in the body. So a repeat can return 402. If the pending account was deleted, a new invitation to its  address soon after the first sends no email. The first link still works. If the invitations need more paid seats  than the tariff has left, the call returns 402 and sends nothing. It also returns 402 if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call returns 400 for a malformed or  punycode address, or for the address of a disabled account. An address linked to a third-party profile of  another account also returns 400. The call handles the addresses in order. So a 400 or 403 in the middle leaves  the earlier invitations sent. The call returns every pending account that the caller can see, not only the new  ones. The portal limits the rate of these calls. To send an invitation again, use `PUT api/2.0/people/invite`.  Raises the `user.invited` webhook for every address without an account, not for an existing account whose type it raises.
         * @summary Invite users
         * @param {InviteUsersRequestDto} [inviteUsersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for inviteUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/invite-users/
         */
        async inviteUsers(inviteUsersRequestDto?: InviteUsersRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.inviteUsers(inviteUsersRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.inviteUsers']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes several accounts and queues the deletion of their data. First disable each account with the `Terminated`  status of `PUT api/2.0/people/status/{status}`. If any listed account is still active, the call returns 403 and  deletes nothing. Requires a DocSpace admin. Other callers get 403. Only the portal owner can delete a DocSpace  admin. The call skips the others without an error. It ignores system and LDAP accounts and leaves them out of  the response. It does the same with the IDs of deleted and unknown accounts. The call cannot be undone. A repeat  deletes nothing more and returns only the listed accounts that still exist. The call returns the listed  accounts, including the skipped DocSpace admins. To check a deletion, read the account with `GET  api/2.0/people/{userId}`. A queued job deletes the data of each account, including its chat threads in AI  projects. To track it, use `GET api/2.0/people/remove/progress/{userId}`. If an account shared files from its  own section, the job moves them to a new folder of the caller. A private room stays with the account if neither  the caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To  move rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a  reassignment of the data of a listed account runs, the call returns 409. If `userIds` is missing, the call  returns 400. The call deletes the accounts one by one. If the OAuth service refuses, the call stops with 403. If  it fails, the call stops with 502. The accounts before that one in the list stay deleted. If the data deletion  queue is busy, the call returns 503 and keeps that account.  Raises the `user.deleted` webhook for every account it deletes, not for a skipped one. Raises the `folder.created` webhook for every deleted account that shared files, once the job creates a folder for them.
         * @summary Delete users
         * @param {UpdateMembersRequestDto} [updateMembersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for removeUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-users/
         */
        async removeUsers(updateMembersRequestDto?: UpdateMembersRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.removeUsers(updateMembersRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.removeUsers']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends the invitation or activation email again to accounts that have not finished joining. With `resendAll`  set to true, the call reaches every pending account and ignores `userIds`. Requires a room admin or a DocSpace  admin for this mode. Other callers get 403. Without it, the call reaches only the listed accounts. A user or a  guest can list only their own ID, and other IDs return 403. A pending invitation gets a new invitation link.  An account that has not confirmed its email gets activation instructions. The call skips active and disabled  accounts, and accounts the caller cannot invite, without an error. The call changes data and sends emails. By  default, an account that got this email in the last 10 minutes gets no new one. Its earlier link stays valid. So  you can repeat the call. A later repeat sends the emails again. The response lists only the targeted accounts  that the caller can see. So it is not a delivery report. If `userIds` is missing and `resendAll` is false, the  call returns 400. To invite a new address, use `POST api/2.0/people/invite`.
         * @summary Resend activation emails
         * @param {UpdateMembersRequestDto} [updateMembersRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for resendUserInvites operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/resend-user-invites/
         */
        async resendUserInvites(updateMembersRequestDto?: UpdateMembersRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.resendUserInvites(updateMembersRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.resendUserInvites']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Updates an account. The fields it applies depend on whose account it is. On their own account, a caller can  change the names, location, comment, `spam`, contacts, groups, and avatar. The call then ignores `disable` and  `isUser`. On another account, the call applies only `disable` and `isUser` and ignores all other fields. Any  signed-in user can call it for their own account. For another account, it requires a DocSpace admin, and other  callers get 403. Only the portal owner can edit another DocSpace admin, and nobody else can edit the portal  owner. The call changes groups only if the caller can edit groups. For an LDAP or SSO account, it keeps the  names and location. If the names are not valid, the call returns 400. With `disable` set to true, the account  gets the `Terminated` status, and its sessions end. The portal also deletes its file keys of private rooms. If  the account owns a private room, the call returns 403 and saves nothing. Deletion with  `DELETE api/2.0/people/{userId}` requires this status. With `isUser` set to true, the account becomes a guest,  and false makes it a user again. A new guest leaves every private room and loses its file keys and key pair. If  the account owns a private room, `isUser` returns 403. To make such an owner a guest, use  `POST api/2.0/people/type` with a recipient. If the tariff or quota has no free seat for this, the call returns  402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The  call ignores a request to make the portal owner, a DocSpace admin, or a module admin a guest. If the portal  refuses the `files` URL or its server returns an error, the call returns 403. If no account has the ID, the call  returns 404. The call changes data. You can repeat it with the same body. It returns the profile after the  update. To change the language, use `PUT api/2.0/people/{userId}/culture`. To change the type, use  `PUT api/2.0/people/type/{type}`.  Raises the `user.updated` webhook on every call for the caller\'s own account, even one that changes nothing. Raises the `user.updated` webhook for another account when `disable` is sent or `isUser` changes the type.
         * @summary Update a user
         * @param {string} userId The user ID.
         * @param {UpdateMemberRequestDto} updateMemberRequestDto The request parameters for updating the user information.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member/
         */
        async updateMember(userId: string, updateMemberRequestDto: UpdateMemberRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateMember(userId, updateMemberRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.updateMember']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the interface language of the caller. The language applies to the portal and to the emails of the  account. The ID in the route must be the ID of the caller. Any signed-in user can call it for their own account.  For another account, the call returns 403, even for an admin. The culture must be enabled on the portal.  Otherwise the call returns 400. If no account has the ID, the call returns 404. The call changes data. You can  repeat it with the same body. It returns the profile with the new `cultureName`. To change other fields, use  `PUT api/2.0/people/{userId}`.  Raises the `user.updated` webhook even when the culture does not change.
         * @summary Update a user culture
         * @param {string} userId The user ID.
         * @param {UpdateMemberCultureRequest} [updateMemberCultureRequest] The culture name parameters.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateMemberCulture operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member-culture/
         */
        async updateMemberCulture(userId: string, updateMemberCultureRequest?: UpdateMemberCultureRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateMemberCulture(userId, updateMemberCultureRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleProfilesApi.updateMemberCulture']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PeopleProfilesApi - factory interface
 * @export
 */
export const PeopleProfilesApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PeopleProfilesApiFp(configuration)
    return {
        /**
         * Creates an account in the portal. An admin can add a person directly, or a person can accept an invitation link.  To accept a link, set `fromInviteLink` to true and pass the `key` of the link. The link then sets the account  type, and the call ignores `type`. If the link is invalid or expired, the call returns 403. Without a link, a  room admin can create a user, and a DocSpace admin can also create a room admin. Only the portal owner can  create a DocSpace admin. Other callers get 403. Without a link, the `Guest` type also returns 403. The call also  returns 403 if the portal does not allow inviting members, or guests for a guest link. The call changes data. A  repeated call with the same email returns 400. With an invitation link that `POST api/2.0/people/invite`  emailed, a repeat returns 403. If `password` breaks the portal password policy, the call returns 400. It also  returns 400 if the first and last names are not valid. Without `password` and `passwordHash`, the portal sets a  random password that nobody knows. Without a free paid seat, the call creates a user instead. If the user limit  is also reached, it returns 402. So check the type flags of the returned profile, such as `isRoomAdmin`. If the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows, creating an account of any type  returns 402. The call also downloads the avatar from `files`. If the portal refuses that URL, the call returns  403 and creates no account. If its server returns an error, the call also returns 403. Any failed download keeps  the created account. To invite several people by email, use `POST api/2.0/people/invite`.  Raises the `user.created` webhook after the portal saves the avatar from `files`, if any, but not if the download fails.
         * @summary Add a user
         * @param {PeopleProfilesApiAddMemberRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for addMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/add-member/
         * @throws {RequiredError}
         */
        addMember(requestParameters: PeopleProfilesApiAddMemberRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.addMember(requestParameters.memberRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether an email address belongs to an account, and the status of that account. Pass the address in  `email`, or encrypted in `encemail` as an invitation link has it. If both are missing, the call returns 400. It  also returns 400 for a malformed address or one over 255 characters. Any signed-in user can call it, including a  guest. The token of an invitation link or a guest sharing link also works. The call is read-only and works on an  unpaid portal. If no account has the address, the response has no `status`. The call does not say who owns the  address. For the profile, use `GET api/2.0/people/email`.
         * @summary Check whether an email is taken
         * @param {PeopleProfilesApiCheckUserExistsByEmailRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for checkUserExistsByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/check-user-exists-by-email/
         * @throws {RequiredError}
         */
        checkUserExistsByEmail(requestParameters: PeopleProfilesApiCheckUserExistsByEmailRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<UserExistsResponseWrapper> {
            return localVarFp.checkUserExistsByEmail(requestParameters.email, requestParameters.encemail, requestParameters.culture, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes an account and queues the deletion of its data. First disable the account with the `Terminated` status  of `PUT api/2.0/people/status/{status}`. Otherwise the call returns 403. Requires a DocSpace admin. Other  callers get 403. Only the portal owner can delete a DocSpace admin. The call also returns 403 for a system  account or an LDAP account. If no account has the ID, the call returns 404. The call cannot be undone, and a  repeated call returns 404. The account disappears immediately, with its avatar, group memberships, file shares,  and OAuth apps. A queued job then deletes its data, including its chat threads in AI projects with their files.  To track the job, use `GET api/2.0/people/remove/progress/{userId}`. If the account shared files from its own  section, the job moves them to a new folder of the caller. A private room stays with the account if neither the  caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To move  rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a reassignment of  the account\'s data runs, the call returns 409. If the OAuth service does not answer or fails, the call returns  502 and deletes nothing. If the data deletion queue is busy, the call returns 503 and keeps the account. The  call returns the profile as it was before the deletion. To delete several accounts, use `PUT  api/2.0/people/delete`.  Raises the `user.deleted` webhook. Raises the `folder.created` webhook once the data deletion job creates a folder for the files that the account shared.
         * @summary Delete a user
         * @param {PeopleProfilesApiDeleteMemberRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member/
         * @throws {RequiredError}
         */
        deleteMember(requestParameters: PeopleProfilesApiDeleteMemberRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.deleteMember(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Disables the account of the caller at the request of its owner. This is the second step of self-removal. The  first step, `PUT api/2.0/people/self/delete`, emails the confirmation link. Sign the request with the  confirmation token from that link. The portal owner and an LDAP account get 403. If the account no longer  exists, the call returns 401. The call changes data, and a repeated call with the same token returns 401. It  sets the `Terminated` status, ends all sessions of the account, and notifies the DocSpace admins. It also  deletes the file keys of private rooms of the account. The owner of a private room gets 403. The account then  cannot sign in. The call keeps its rooms, files, and group memberships. A DocSpace admin can then delete  the account with `DELETE api/2.0/people/{userId}`. Until then, `PUT api/2.0/people/status/{status}` can enable  it again. The call returns the profile with the new status.  Raises the `user.updated` webhook and not `user.deleted`.
         * @summary Close my own profile
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteProfile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-profile/
         * @throws {RequiredError}
         */
        deleteProfile(options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.deleteProfile(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a page of the active accounts of the portal, with full profiles. The list has no disabled accounts and  no pending invitations. For them, use `GET api/2.0/people/status/{status}`. Requires a room admin, a DocSpace  admin, or an admin of the People module. Other callers get 403. The call is read-only. The response has the  total number of matches. If `count` is out of range, the call returns 400. With `filterBy` set to `group`,  `filterValue` is a group ID. The call then also matches that ID against names and emails, so it usually finds  nothing. To filter by group, use `GET api/2.0/people/filter` with `groupId`.
         * @summary Get the active profiles
         * @param {PeopleProfilesApiGetAllProfilesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAllProfiles operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-all-profiles/
         * @throws {RequiredError}
         */
        getAllProfiles(requestParameters: PeopleProfilesApiGetAllProfilesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.getAllProfiles(requestParameters.count, requestParameters.startIndex, requestParameters.filterBy, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the account name and all claims of the token or cookie that authenticated the current request. Use it to  find out which account a token belongs to and which scopes and roles it has. Any signed-in user can call it,  including a guest. It reports only on the caller. The call is read-only. Each claim comes as one `type:value`  string, in the order of authentication. The name `Unknown Name` means that the identity has no name claim. To  read the profile of the caller, use `GET api/2.0/people/@self`.
         * @summary Get user claims
         * @param {*} [options] Override http request option.
         * REST API Reference for getClaims operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-claims/
         * @throws {RequiredError}
         */
        getClaims(options?: RawAxiosRequestConfig): AxiosPromise<TokenDiagnosticsWrapper> {
            return localVarFp.getClaims(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the full profile of the account with an email address. Pass the address in `email`, or encrypted in  `encemail` as an invitation link has it. If both are missing, the call returns 400. It also returns 400 for a  malformed address or one over 255 characters. Any signed-in user can call it. If the caller cannot see the  account, the call returns 403. A guest, for example, sees only the accounts related to it. If no account has the  address, the call returns 404. The call is read-only. The `culture` parameter only sets the language of the  error message. To check an address without the right to see its owner, use `GET api/2.0/people/exists`.
         * @summary Get a profile by user email
         * @param {PeopleProfilesApiGetProfileByEmailRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getProfileByEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-profile-by-email/
         * @throws {RequiredError}
         */
        getProfileByEmail(requestParameters: PeopleProfilesApiGetProfileByEmailRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.getProfileByEmail(requestParameters.email, requestParameters.encemail, requestParameters.culture, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the profile of an account by its user name or ID. The call looks for a user name first, then for an ID.  Any signed-in user can call it. If the caller cannot see the account, the call returns 403. A guest, for  example, sees only the accounts related to it. If nothing matches, the call returns 404. A request with the  token of an invitation link skips the visibility check. It gets a short profile with only the identifying  fields. The call is read-only and works on an unpaid portal. For the profile of the caller, use  `GET api/2.0/people/@self`.
         * @summary Get a profile by user ID
         * @param {PeopleProfilesApiGetProfileByUserIdRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getProfileByUserId operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-profile-by-user-id/
         * @throws {RequiredError}
         */
        getProfileByUserId(requestParameters: PeopleProfilesApiGetProfileByUserIdRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.getProfileByUserId(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the profile of the caller, with session details that no other call returns. Any signed-in user can call  it, including a guest. The call is read-only and works on an unpaid portal. Only this call fills `theme`,  `pluginTheme`, `loginEventId`, `hasPersonalFolder`, and `authCookieLifetime`. The `authCookieLifetime` field has  the seconds left in the session. The call fills it only if less than a day is left or the portal has a custom  session lifetime. So an empty value does not mean an endless session. To read another account, use  `GET api/2.0/people/{userId}`.
         * @summary Get my profile
         * @param {*} [options] Override http request option.
         * REST API Reference for getSelfProfile operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-self-profile/
         * @throws {RequiredError}
         */
        getSelfProfile(options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.getSelfProfile(options).then((request) => request(axios, basePath));
        },
        /**
         * Invites people to the portal by email. For each new address, the call creates a pending account and emails it an  invitation link. Requires a room admin or a DocSpace admin. Other callers get 403. Only a DocSpace admin can  invite a room admin, and only the portal owner can invite a DocSpace admin. The `Guest` type and a portal that  does not allow inviting members also return 403. For an address that already has an account, the call sends no  email. It links that account to the caller and raises its type if needed. The call changes data. A repeated call  sends no new emails, since the accounts then exist. Its seat check still counts each room admin and DocSpace  admin in the body. So a repeat can return 402. If the pending account was deleted, a new invitation to its  address soon after the first sends no email. The first link still works. If the invitations need more paid seats  than the tariff has left, the call returns 402 and sends nothing. It also returns 402 if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call returns 400 for a malformed or  punycode address, or for the address of a disabled account. An address linked to a third-party profile of  another account also returns 400. The call handles the addresses in order. So a 400 or 403 in the middle leaves  the earlier invitations sent. The call returns every pending account that the caller can see, not only the new  ones. The portal limits the rate of these calls. To send an invitation again, use `PUT api/2.0/people/invite`.  Raises the `user.invited` webhook for every address without an account, not for an existing account whose type it raises.
         * @summary Invite users
         * @param {PeopleProfilesApiInviteUsersRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for inviteUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/invite-users/
         * @throws {RequiredError}
         */
        inviteUsers(requestParameters: PeopleProfilesApiInviteUsersRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeArrayWrapper> {
            return localVarFp.inviteUsers(requestParameters.inviteUsersRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes several accounts and queues the deletion of their data. First disable each account with the `Terminated`  status of `PUT api/2.0/people/status/{status}`. If any listed account is still active, the call returns 403 and  deletes nothing. Requires a DocSpace admin. Other callers get 403. Only the portal owner can delete a DocSpace  admin. The call skips the others without an error. It ignores system and LDAP accounts and leaves them out of  the response. It does the same with the IDs of deleted and unknown accounts. The call cannot be undone. A repeat  deletes nothing more and returns only the listed accounts that still exist. The call returns the listed  accounts, including the skipped DocSpace admins. To check a deletion, read the account with `GET  api/2.0/people/{userId}`. A queued job deletes the data of each account, including its chat threads in AI  projects. To track it, use `GET api/2.0/people/remove/progress/{userId}`. If an account shared files from its  own section, the job moves them to a new folder of the caller. A private room stays with the account if neither  the caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To  move rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a  reassignment of the data of a listed account runs, the call returns 409. If `userIds` is missing, the call  returns 400. The call deletes the accounts one by one. If the OAuth service refuses, the call stops with 403. If  it fails, the call stops with 502. The accounts before that one in the list stay deleted. If the data deletion  queue is busy, the call returns 503 and keeps that account.  Raises the `user.deleted` webhook for every account it deletes, not for a skipped one. Raises the `folder.created` webhook for every deleted account that shared files, once the job creates a folder for them.
         * @summary Delete users
         * @param {PeopleProfilesApiRemoveUsersRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for removeUsers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-users/
         * @throws {RequiredError}
         */
        removeUsers(requestParameters: PeopleProfilesApiRemoveUsersRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.removeUsers(requestParameters.updateMembersRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends the invitation or activation email again to accounts that have not finished joining. With `resendAll`  set to true, the call reaches every pending account and ignores `userIds`. Requires a room admin or a DocSpace  admin for this mode. Other callers get 403. Without it, the call reaches only the listed accounts. A user or a  guest can list only their own ID, and other IDs return 403. A pending invitation gets a new invitation link.  An account that has not confirmed its email gets activation instructions. The call skips active and disabled  accounts, and accounts the caller cannot invite, without an error. The call changes data and sends emails. By  default, an account that got this email in the last 10 minutes gets no new one. Its earlier link stays valid. So  you can repeat the call. A later repeat sends the emails again. The response lists only the targeted accounts  that the caller can see. So it is not a delivery report. If `userIds` is missing and `resendAll` is false, the  call returns 400. To invite a new address, use `POST api/2.0/people/invite`.
         * @summary Resend activation emails
         * @param {PeopleProfilesApiResendUserInvitesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for resendUserInvites operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/resend-user-invites/
         * @throws {RequiredError}
         */
        resendUserInvites(requestParameters: PeopleProfilesApiResendUserInvitesRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.resendUserInvites(requestParameters.updateMembersRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Updates an account. The fields it applies depend on whose account it is. On their own account, a caller can  change the names, location, comment, `spam`, contacts, groups, and avatar. The call then ignores `disable` and  `isUser`. On another account, the call applies only `disable` and `isUser` and ignores all other fields. Any  signed-in user can call it for their own account. For another account, it requires a DocSpace admin, and other  callers get 403. Only the portal owner can edit another DocSpace admin, and nobody else can edit the portal  owner. The call changes groups only if the caller can edit groups. For an LDAP or SSO account, it keeps the  names and location. If the names are not valid, the call returns 400. With `disable` set to true, the account  gets the `Terminated` status, and its sessions end. The portal also deletes its file keys of private rooms. If  the account owns a private room, the call returns 403 and saves nothing. Deletion with  `DELETE api/2.0/people/{userId}` requires this status. With `isUser` set to true, the account becomes a guest,  and false makes it a user again. A new guest leaves every private room and loses its file keys and key pair. If  the account owns a private room, `isUser` returns 403. To make such an owner a guest, use  `POST api/2.0/people/type` with a recipient. If the tariff or quota has no free seat for this, the call returns  402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The  call ignores a request to make the portal owner, a DocSpace admin, or a module admin a guest. If the portal  refuses the `files` URL or its server returns an error, the call returns 403. If no account has the ID, the call  returns 404. The call changes data. You can repeat it with the same body. It returns the profile after the  update. To change the language, use `PUT api/2.0/people/{userId}/culture`. To change the type, use  `PUT api/2.0/people/type/{type}`.  Raises the `user.updated` webhook on every call for the caller\'s own account, even one that changes nothing. Raises the `user.updated` webhook for another account when `disable` is sent or `isUser` changes the type.
         * @summary Update a user
         * @param {PeopleProfilesApiUpdateMemberRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateMember operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member/
         * @throws {RequiredError}
         */
        updateMember(requestParameters: PeopleProfilesApiUpdateMemberRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.updateMember(requestParameters.userId, requestParameters.updateMemberRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the interface language of the caller. The language applies to the portal and to the emails of the  account. The ID in the route must be the ID of the caller. Any signed-in user can call it for their own account.  For another account, the call returns 403, even for an admin. The culture must be enabled on the portal.  Otherwise the call returns 400. If no account has the ID, the call returns 404. The call changes data. You can  repeat it with the same body. It returns the profile with the new `cultureName`. To change other fields, use  `PUT api/2.0/people/{userId}`.  Raises the `user.updated` webhook even when the culture does not change.
         * @summary Update a user culture
         * @param {PeopleProfilesApiUpdateMemberCultureRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateMemberCulture operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member-culture/
         * @throws {RequiredError}
         */
        updateMemberCulture(requestParameters: PeopleProfilesApiUpdateMemberCultureRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.updateMemberCulture(requestParameters.userId, requestParameters.updateMemberCultureRequest, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for addMember operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiAddMemberRequest
 */
export interface PeopleProfilesApiAddMemberRequest {
    /**
     * 
     * @type {MemberRequestDto}
     * @memberof PeopleProfilesApiAddMember
     */
    readonly memberRequestDto?: MemberRequestDto
}

/**
 * Request parameters for checkUserExistsByEmail operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiCheckUserExistsByEmailRequest
 */
export interface PeopleProfilesApiCheckUserExistsByEmailRequest {
    /**
     * The user email address.
     * @type {string}
     * @memberof PeopleProfilesApiCheckUserExistsByEmail
     */
    readonly email?: string

    /**
     * The user encrypted email address.
     * @type {string}
     * @memberof PeopleProfilesApiCheckUserExistsByEmail
     */
    readonly encemail?: string

    /**
     * Culture
     * @type {string}
     * @memberof PeopleProfilesApiCheckUserExistsByEmail
     */
    readonly culture?: string
}

/**
 * Request parameters for deleteMember operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiDeleteMemberRequest
 */
export interface PeopleProfilesApiDeleteMemberRequest {
    /**
     * The user ID.
     * @type {string}
     * @memberof PeopleProfilesApiDeleteMember
     */
    readonly userId: string
}

/**
 * Request parameters for getAllProfiles operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiGetAllProfilesRequest
 */
export interface PeopleProfilesApiGetAllProfilesRequest {
    /**
     * The size of the page. It defaults to 100, which is also the largest value the operation accepts.
     * @type {number}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
     * @type {number}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly startIndex?: number

    /**
     * The only recognised value is `group`, which makes `filterValue` the ID of the group to keep the members of.  Any other value, and omitting the field, applies no group filter.
     * @type {string}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly filterBy?: string

    /**
     * What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
     * @type {string}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly sortBy?: string

    /**
     * The direction of the ordering: `Ascending`, which is the default, or `Descending`.
     * @type {SortOrder}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly sortOrder?: SortOrder

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly filterSeparator?: string

    /**
     * The text to match against the name and the email of the account, case-insensitively. Omit it to apply no  text filter.
     * @type {string}
     * @memberof PeopleProfilesApiGetAllProfiles
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getProfileByEmail operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiGetProfileByEmailRequest
 */
export interface PeopleProfilesApiGetProfileByEmailRequest {
    /**
     * The user email address.
     * @type {string}
     * @memberof PeopleProfilesApiGetProfileByEmail
     */
    readonly email?: string

    /**
     * The user encrypted email address.
     * @type {string}
     * @memberof PeopleProfilesApiGetProfileByEmail
     */
    readonly encemail?: string

    /**
     * Culture
     * @type {string}
     * @memberof PeopleProfilesApiGetProfileByEmail
     */
    readonly culture?: string
}

/**
 * Request parameters for getProfileByUserId operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiGetProfileByUserIdRequest
 */
export interface PeopleProfilesApiGetProfileByUserIdRequest {
    /**
     * The user ID.
     * @type {string}
     * @memberof PeopleProfilesApiGetProfileByUserId
     */
    readonly userId: string
}

/**
 * Request parameters for inviteUsers operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiInviteUsersRequest
 */
export interface PeopleProfilesApiInviteUsersRequest {
    /**
     * 
     * @type {InviteUsersRequestDto}
     * @memberof PeopleProfilesApiInviteUsers
     */
    readonly inviteUsersRequestDto?: InviteUsersRequestDto
}

/**
 * Request parameters for removeUsers operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiRemoveUsersRequest
 */
export interface PeopleProfilesApiRemoveUsersRequest {
    /**
     * 
     * @type {UpdateMembersRequestDto}
     * @memberof PeopleProfilesApiRemoveUsers
     */
    readonly updateMembersRequestDto?: UpdateMembersRequestDto
}

/**
 * Request parameters for resendUserInvites operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiResendUserInvitesRequest
 */
export interface PeopleProfilesApiResendUserInvitesRequest {
    /**
     * 
     * @type {UpdateMembersRequestDto}
     * @memberof PeopleProfilesApiResendUserInvites
     */
    readonly updateMembersRequestDto?: UpdateMembersRequestDto
}

/**
 * Request parameters for updateMember operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiUpdateMemberRequest
 */
export interface PeopleProfilesApiUpdateMemberRequest {
    /**
     * The user ID.
     * @type {string}
     * @memberof PeopleProfilesApiUpdateMember
     */
    readonly userId: string

    /**
     * The request parameters for updating the user information.
     * @type {UpdateMemberRequestDto}
     * @memberof PeopleProfilesApiUpdateMember
     */
    readonly updateMemberRequestDto: UpdateMemberRequestDto
}

/**
 * Request parameters for updateMemberCulture operation in PeopleProfilesApi.
 * @export
 * @interface PeopleProfilesApiUpdateMemberCultureRequest
 */
export interface PeopleProfilesApiUpdateMemberCultureRequest {
    /**
     * The user ID.
     * @type {string}
     * @memberof PeopleProfilesApiUpdateMemberCulture
     */
    readonly userId: string

    /**
     * The culture name parameters.
     * @type {UpdateMemberCultureRequest}
     * @memberof PeopleProfilesApiUpdateMemberCulture
     */
    readonly updateMemberCultureRequest?: UpdateMemberCultureRequest
}

/**
 * PeopleProfilesApi - object-oriented interface
 * @export
 * @class PeopleProfilesApi
 * @extends {BaseAPI}
 */
export class PeopleProfilesApi extends BaseAPI {
    /**
     * Creates an account in the portal. An admin can add a person directly, or a person can accept an invitation link.  To accept a link, set `fromInviteLink` to true and pass the `key` of the link. The link then sets the account  type, and the call ignores `type`. If the link is invalid or expired, the call returns 403. Without a link, a  room admin can create a user, and a DocSpace admin can also create a room admin. Only the portal owner can  create a DocSpace admin. Other callers get 403. Without a link, the `Guest` type also returns 403. The call also  returns 403 if the portal does not allow inviting members, or guests for a guest link. The call changes data. A  repeated call with the same email returns 400. With an invitation link that `POST api/2.0/people/invite`  emailed, a repeat returns 403. If `password` breaks the portal password policy, the call returns 400. It also  returns 400 if the first and last names are not valid. Without `password` and `passwordHash`, the portal sets a  random password that nobody knows. Without a free paid seat, the call creates a user instead. If the user limit  is also reached, it returns 402. So check the type flags of the returned profile, such as `isRoomAdmin`. If the  tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows, creating an account of any type  returns 402. The call also downloads the avatar from `files`. If the portal refuses that URL, the call returns  403 and creates no account. If its server returns an error, the call also returns 403. Any failed download keeps  the created account. To invite several people by email, use `POST api/2.0/people/invite`.  Raises the `user.created` webhook after the portal saves the avatar from `files`, if any, but not if the download fails.
     * @summary Add a user
     * @param {PeopleProfilesApiAddMemberRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public addMember(requestParameters: PeopleProfilesApiAddMemberRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).addMember(requestParameters.memberRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether an email address belongs to an account, and the status of that account. Pass the address in  `email`, or encrypted in `encemail` as an invitation link has it. If both are missing, the call returns 400. It  also returns 400 for a malformed address or one over 255 characters. Any signed-in user can call it, including a  guest. The token of an invitation link or a guest sharing link also works. The call is read-only and works on an  unpaid portal. If no account has the address, the response has no `status`. The call does not say who owns the  address. For the profile, use `GET api/2.0/people/email`.
     * @summary Check whether an email is taken
     * @param {PeopleProfilesApiCheckUserExistsByEmailRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public checkUserExistsByEmail(requestParameters: PeopleProfilesApiCheckUserExistsByEmailRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).checkUserExistsByEmail(requestParameters.email, requestParameters.encemail, requestParameters.culture, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes an account and queues the deletion of its data. First disable the account with the `Terminated` status  of `PUT api/2.0/people/status/{status}`. Otherwise the call returns 403. Requires a DocSpace admin. Other  callers get 403. Only the portal owner can delete a DocSpace admin. The call also returns 403 for a system  account or an LDAP account. If no account has the ID, the call returns 404. The call cannot be undone, and a  repeated call returns 404. The account disappears immediately, with its avatar, group memberships, file shares,  and OAuth apps. A queued job then deletes its data, including its chat threads in AI projects with their files.  To track the job, use `GET api/2.0/people/remove/progress/{userId}`. If the account shared files from its own  section, the job moves them to a new folder of the caller. A private room stays with the account if neither the  caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To move  rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a reassignment of  the account\'s data runs, the call returns 409. If the OAuth service does not answer or fails, the call returns  502 and deletes nothing. If the data deletion queue is busy, the call returns 503 and keeps the account. The  call returns the profile as it was before the deletion. To delete several accounts, use `PUT  api/2.0/people/delete`.  Raises the `user.deleted` webhook. Raises the `folder.created` webhook once the data deletion job creates a folder for the files that the account shared.
     * @summary Delete a user
     * @param {PeopleProfilesApiDeleteMemberRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public deleteMember(requestParameters: PeopleProfilesApiDeleteMemberRequest, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).deleteMember(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Disables the account of the caller at the request of its owner. This is the second step of self-removal. The  first step, `PUT api/2.0/people/self/delete`, emails the confirmation link. Sign the request with the  confirmation token from that link. The portal owner and an LDAP account get 403. If the account no longer  exists, the call returns 401. The call changes data, and a repeated call with the same token returns 401. It  sets the `Terminated` status, ends all sessions of the account, and notifies the DocSpace admins. It also  deletes the file keys of private rooms of the account. The owner of a private room gets 403. The account then  cannot sign in. The call keeps its rooms, files, and group memberships. A DocSpace admin can then delete  the account with `DELETE api/2.0/people/{userId}`. Until then, `PUT api/2.0/people/status/{status}` can enable  it again. The call returns the profile with the new status.  Raises the `user.updated` webhook and not `user.deleted`.
     * @summary Close my own profile
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public deleteProfile(options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).deleteProfile(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a page of the active accounts of the portal, with full profiles. The list has no disabled accounts and  no pending invitations. For them, use `GET api/2.0/people/status/{status}`. Requires a room admin, a DocSpace  admin, or an admin of the People module. Other callers get 403. The call is read-only. The response has the  total number of matches. If `count` is out of range, the call returns 400. With `filterBy` set to `group`,  `filterValue` is a group ID. The call then also matches that ID against names and emails, so it usually finds  nothing. To filter by group, use `GET api/2.0/people/filter` with `groupId`.
     * @summary Get the active profiles
     * @param {PeopleProfilesApiGetAllProfilesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public getAllProfiles(requestParameters: PeopleProfilesApiGetAllProfilesRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).getAllProfiles(requestParameters.count, requestParameters.startIndex, requestParameters.filterBy, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the account name and all claims of the token or cookie that authenticated the current request. Use it to  find out which account a token belongs to and which scopes and roles it has. Any signed-in user can call it,  including a guest. It reports only on the caller. The call is read-only. Each claim comes as one `type:value`  string, in the order of authentication. The name `Unknown Name` means that the identity has no name claim. To  read the profile of the caller, use `GET api/2.0/people/@self`.
     * @summary Get user claims
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public getClaims(options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).getClaims(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the full profile of the account with an email address. Pass the address in `email`, or encrypted in  `encemail` as an invitation link has it. If both are missing, the call returns 400. It also returns 400 for a  malformed address or one over 255 characters. Any signed-in user can call it. If the caller cannot see the  account, the call returns 403. A guest, for example, sees only the accounts related to it. If no account has the  address, the call returns 404. The call is read-only. The `culture` parameter only sets the language of the  error message. To check an address without the right to see its owner, use `GET api/2.0/people/exists`.
     * @summary Get a profile by user email
     * @param {PeopleProfilesApiGetProfileByEmailRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public getProfileByEmail(requestParameters: PeopleProfilesApiGetProfileByEmailRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).getProfileByEmail(requestParameters.email, requestParameters.encemail, requestParameters.culture, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the profile of an account by its user name or ID. The call looks for a user name first, then for an ID.  Any signed-in user can call it. If the caller cannot see the account, the call returns 403. A guest, for  example, sees only the accounts related to it. If nothing matches, the call returns 404. A request with the  token of an invitation link skips the visibility check. It gets a short profile with only the identifying  fields. The call is read-only and works on an unpaid portal. For the profile of the caller, use  `GET api/2.0/people/@self`.
     * @summary Get a profile by user ID
     * @param {PeopleProfilesApiGetProfileByUserIdRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public getProfileByUserId(requestParameters: PeopleProfilesApiGetProfileByUserIdRequest, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).getProfileByUserId(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the profile of the caller, with session details that no other call returns. Any signed-in user can call  it, including a guest. The call is read-only and works on an unpaid portal. Only this call fills `theme`,  `pluginTheme`, `loginEventId`, `hasPersonalFolder`, and `authCookieLifetime`. The `authCookieLifetime` field has  the seconds left in the session. The call fills it only if less than a day is left or the portal has a custom  session lifetime. So an empty value does not mean an endless session. To read another account, use  `GET api/2.0/people/{userId}`.
     * @summary Get my profile
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public getSelfProfile(options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).getSelfProfile(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Invites people to the portal by email. For each new address, the call creates a pending account and emails it an  invitation link. Requires a room admin or a DocSpace admin. Other callers get 403. Only a DocSpace admin can  invite a room admin, and only the portal owner can invite a DocSpace admin. The `Guest` type and a portal that  does not allow inviting members also return 403. For an address that already has an account, the call sends no  email. It links that account to the caller and raises its type if needed. The call changes data. A repeated call  sends no new emails, since the accounts then exist. Its seat check still counts each room admin and DocSpace  admin in the body. So a repeat can return 402. If the pending account was deleted, a new invitation to its  address soon after the first sends no email. The first link still works. If the invitations need more paid seats  than the tariff has left, the call returns 402 and sends nothing. It also returns 402 if the tariff is  restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call returns 400 for a malformed or  punycode address, or for the address of a disabled account. An address linked to a third-party profile of  another account also returns 400. The call handles the addresses in order. So a 400 or 403 in the middle leaves  the earlier invitations sent. The call returns every pending account that the caller can see, not only the new  ones. The portal limits the rate of these calls. To send an invitation again, use `PUT api/2.0/people/invite`.  Raises the `user.invited` webhook for every address without an account, not for an existing account whose type it raises.
     * @summary Invite users
     * @param {PeopleProfilesApiInviteUsersRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public inviteUsers(requestParameters: PeopleProfilesApiInviteUsersRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).inviteUsers(requestParameters.inviteUsersRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes several accounts and queues the deletion of their data. First disable each account with the `Terminated`  status of `PUT api/2.0/people/status/{status}`. If any listed account is still active, the call returns 403 and  deletes nothing. Requires a DocSpace admin. Other callers get 403. Only the portal owner can delete a DocSpace  admin. The call skips the others without an error. It ignores system and LDAP accounts and leaves them out of  the response. It does the same with the IDs of deleted and unknown accounts. The call cannot be undone. A repeat  deletes nothing more and returns only the listed accounts that still exist. The call returns the listed  accounts, including the skipped DocSpace admins. To check a deletion, read the account with `GET  api/2.0/people/{userId}`. A queued job deletes the data of each account, including its chat threads in AI  projects. To track it, use `GET api/2.0/people/remove/progress/{userId}`. If an account shared files from its  own section, the job moves them to a new folder of the caller. A private room stays with the account if neither  the caller nor the portal owner holds an encryption key. Then `keptPrivateRoomIds` of the progress names it. To  move rooms and shared files to another user first, use `POST api/2.0/people/reassign/start`. While a  reassignment of the data of a listed account runs, the call returns 409. If `userIds` is missing, the call  returns 400. The call deletes the accounts one by one. If the OAuth service refuses, the call stops with 403. If  it fails, the call stops with 502. The accounts before that one in the list stay deleted. If the data deletion  queue is busy, the call returns 503 and keeps that account.  Raises the `user.deleted` webhook for every account it deletes, not for a skipped one. Raises the `folder.created` webhook for every deleted account that shared files, once the job creates a folder for them.
     * @summary Delete users
     * @param {PeopleProfilesApiRemoveUsersRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public removeUsers(requestParameters: PeopleProfilesApiRemoveUsersRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).removeUsers(requestParameters.updateMembersRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends the invitation or activation email again to accounts that have not finished joining. With `resendAll`  set to true, the call reaches every pending account and ignores `userIds`. Requires a room admin or a DocSpace  admin for this mode. Other callers get 403. Without it, the call reaches only the listed accounts. A user or a  guest can list only their own ID, and other IDs return 403. A pending invitation gets a new invitation link.  An account that has not confirmed its email gets activation instructions. The call skips active and disabled  accounts, and accounts the caller cannot invite, without an error. The call changes data and sends emails. By  default, an account that got this email in the last 10 minutes gets no new one. Its earlier link stays valid. So  you can repeat the call. A later repeat sends the emails again. The response lists only the targeted accounts  that the caller can see. So it is not a delivery report. If `userIds` is missing and `resendAll` is false, the  call returns 400. To invite a new address, use `POST api/2.0/people/invite`.
     * @summary Resend activation emails
     * @param {PeopleProfilesApiResendUserInvitesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public resendUserInvites(requestParameters: PeopleProfilesApiResendUserInvitesRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).resendUserInvites(requestParameters.updateMembersRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Updates an account. The fields it applies depend on whose account it is. On their own account, a caller can  change the names, location, comment, `spam`, contacts, groups, and avatar. The call then ignores `disable` and  `isUser`. On another account, the call applies only `disable` and `isUser` and ignores all other fields. Any  signed-in user can call it for their own account. For another account, it requires a DocSpace admin, and other  callers get 403. Only the portal owner can edit another DocSpace admin, and nobody else can edit the portal  owner. The call changes groups only if the caller can edit groups. For an LDAP or SSO account, it keeps the  names and location. If the names are not valid, the call returns 400. With `disable` set to true, the account  gets the `Terminated` status, and its sessions end. The portal also deletes its file keys of private rooms. If  the account owns a private room, the call returns 403 and saves nothing. Deletion with  `DELETE api/2.0/people/{userId}` requires this status. With `isUser` set to true, the account becomes a guest,  and false makes it a user again. A new guest leaves every private room and loses its file keys and key pair. If  the account owns a private room, `isUser` returns 403. To make such an owner a guest, use  `POST api/2.0/people/type` with a recipient. If the tariff or quota has no free seat for this, the call returns  402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The  call ignores a request to make the portal owner, a DocSpace admin, or a module admin a guest. If the portal  refuses the `files` URL or its server returns an error, the call returns 403. If no account has the ID, the call  returns 404. The call changes data. You can repeat it with the same body. It returns the profile after the  update. To change the language, use `PUT api/2.0/people/{userId}/culture`. To change the type, use  `PUT api/2.0/people/type/{type}`.  Raises the `user.updated` webhook on every call for the caller\'s own account, even one that changes nothing. Raises the `user.updated` webhook for another account when `disable` is sent or `isUser` changes the type.
     * @summary Update a user
     * @param {PeopleProfilesApiUpdateMemberRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public updateMember(requestParameters: PeopleProfilesApiUpdateMemberRequest, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).updateMember(requestParameters.userId, requestParameters.updateMemberRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the interface language of the caller. The language applies to the portal and to the emails of the  account. The ID in the route must be the ID of the caller. Any signed-in user can call it for their own account.  For another account, the call returns 403, even for an admin. The culture must be enabled on the portal.  Otherwise the call returns 400. If no account has the ID, the call returns 404. The call changes data. You can  repeat it with the same body. It returns the profile with the new `cultureName`. To change other fields, use  `PUT api/2.0/people/{userId}`.  Raises the `user.updated` webhook even when the culture does not change.
     * @summary Update a user culture
     * @param {PeopleProfilesApiUpdateMemberCultureRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleProfilesApi
     */
    public updateMemberCulture(requestParameters: PeopleProfilesApiUpdateMemberCultureRequest, options?: RawAxiosRequestConfig) {
        return PeopleProfilesApiFp(this.configuration).updateMemberCulture(requestParameters.userId, requestParameters.updateMemberCultureRequest, options).then((request) => request(this.axios, this.basePath));
    }
}

