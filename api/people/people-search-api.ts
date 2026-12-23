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
import type { AccountEntryArrayWrapper } from '../../models';
// @ts-ignore
import type { AccountLoginType } from '../../models';
// @ts-ignore
import type { AccountSearchArea } from '../../models';
// @ts-ignore
import type { EmployeeActivationStatus } from '../../models';
// @ts-ignore
import type { EmployeeArrayWrapper } from '../../models';
// @ts-ignore
import type { EmployeeFullArrayWrapper } from '../../models';
// @ts-ignore
import type { EmployeeStatus } from '../../models';
// @ts-ignore
import type { EmployeeType } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { Payments } from '../../models';
// @ts-ignore
import type { QuotaFilter } from '../../models';
// @ts-ignore
import type { SortOrder } from '../../models';
/**
 * PeopleSearchApi - axios parameter creator
 * @export
 */
export const PeopleSearchApiAxiosParamCreator = function (configuration?: Configuration) {
    let fields: string | undefined;
    
    return {
        withFields: (f: string) => {
            fields = f;
        },
        /**
         * Returns the users and groups that match a search, with whether each one has access to the file. Requires the right  to change the access of the file. Other callers get 403. If no file has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. A user or a guest can call it for their own file. They find only the group Everyone and  the accounts they work with. These are the owners and members of their rooms, directly or through a group.  Accounts with their own record that gives access also count. A record on a parent folder counts too. For another  account, they get only the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can  filter by the `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count`  is out of range, the call returns 400.
         * @summary Search accounts for a file
         * @param {number | string} id The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
         * @param {boolean} [invitedByMe] Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountsEntriesWithFilesShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-files-shared/
         */
        getAccountsEntriesWithFilesShared: async (id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getAccountsEntriesWithFilesShared', 'id', id)

            const localVarPath = `/api/2.0/accounts/file/{id}/search`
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (excludeShared !== undefined) {
                localVarQueryParameter['excludeShared'] = excludeShared;
            }

            if (includeShared !== undefined) {
                localVarQueryParameter['includeShared'] = includeShared;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Returns the users and groups that match a search, with whether each one has access to the folder. Requires the  right to change the access of the folder. Other callers get 403. If no folder has the ID, the call returns 404.  The call is read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches  users by first name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user  must match every term between spaces. With `filterSeparator`, a user may match any one term. Groups always match  the whole text, and they include the system group Everyone. The call returns groups first, sorted by name, and  then users. The `count` and `startIndex` parameters page over both together, and the total counts both. The  `excludeShared` flag keeps only accounts without access and wins over `includeShared`. The `includeShared` flag  filters only users, so groups without access still appear. Groups ignore the user filters, such as  `employeeStatus`, `area`, and `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related  to them. With `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner  and for an account with a record that denies access. A user or a guest can call it for their own folder. They find  only the group Everyone and the accounts they work with. These are the owners and members of their rooms, directly  or through a group. Accounts with their own record that gives access also count. A record on a parent folder  counts too. For another account, they get only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400.
         * @summary Search accounts for a folder
         * @param {number | string} id The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
         * @param {boolean} [invitedByMe] Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountsEntriesWithFoldersShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-folders-shared/
         */
        getAccountsEntriesWithFoldersShared: async (id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getAccountsEntriesWithFoldersShared', 'id', id)

            const localVarPath = `/api/2.0/accounts/folder/{id}/search`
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (excludeShared !== undefined) {
                localVarQueryParameter['excludeShared'] = excludeShared;
            }

            if (includeShared !== undefined) {
                localVarQueryParameter['includeShared'] = includeShared;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Returns the users and groups that match a search, with whether each one has access to the room. Requires the right  to change the access of the room. Other callers get 403. If no room has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. Only a DocSpace admin can filter by the `inviterId` of another account. For other  callers, the call ignores such an `inviterId`. If `count` is out of range, the call returns 400.
         * @summary Search accounts for a room
         * @param {number | string} id The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
         * @param {boolean} [invitedByMe] Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountsEntriesWithRoomsShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-rooms-shared/
         */
        getAccountsEntriesWithRoomsShared: async (id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getAccountsEntriesWithRoomsShared', 'id', id)

            const localVarPath = `/api/2.0/accounts/room/{id}/search`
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (excludeShared !== undefined) {
                localVarQueryParameter['excludeShared'] = excludeShared;
            }

            if (includeShared !== undefined) {
                localVarQueryParameter['includeShared'] = includeShared;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Searches the active accounts of the portal by the term in the path. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. With `filterBy` set to `group`, `filterValue` is a group  ID. The call then keeps only the members of that group. If it is not a group ID, the call returns 400. To  search in all states, use `GET api/2.0/people/filter`.
         * @summary Search users
         * @param {string} query The term to look for, taken from the route. Only accounts with the `Active` status are searched.
         * @param {string} [filterBy] The only recognised value is `group`, which turns `filterValue` into a group ID and keeps only the members of  that group. Any other value, and omitting the field, applies no group filter.
         * @param {string} [filterValue] The group ID to keep the members of, used only when `filterBy` is `group`. It has to be a valid identifier -  a group name is not accepted.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSearch operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-search/
         */
        getSearch: async (query: string, filterBy?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'query' is not null or undefined
            assertParamExists('getSearch', 'query', query)

            const localVarPath = `/api/2.0/people/@search/{query}`
                .replace(`{${"query"}}`, encodeURIComponent(String(query)));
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

            if (filterBy !== undefined) {
                localVarQueryParameter['filterBy'] = filterBy;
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
         * Returns a page of the accounts that match all the given filters, with short profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only. The response has the total number of matches. If `count` is out of  range, the call returns 400. If both are set, `employeeType` wins over `employeeTypes`. With `withoutGroup`, the  call ignores `groupId`. The `area` filter cancels the type filters that contradict it. For full profiles with  the same filters, use `GET api/2.0/people/filter`.
         * @summary Filter users in brief
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {string} [groupId] Keeps only the members of this group, or excludes them when `excludeGroup` is true. It is ignored when  `withoutGroup` is set.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {EmployeeType} [employeeType] Keeps only the accounts of this single type: `DocSpaceAdmin`, `RoomAdmin`, `User` or `Guest`. When it is  sent it wins over `employeeTypes`, and a type that contradicts `area` is dropped.
         * @param {Array<GetSimpleByFilterEmployeeTypesEnum>} [employeeTypes] Keeps the accounts of any of the listed types, combined as alternatives. It is ignored when `employeeType`  is also sent.
         * @param {boolean} [isAdministrator] Set it to true to keep only the DocSpace administrators and the module administrators. Setting it to false  is the same as omitting it and does not exclude administrators.
         * @param {Payments} [payments] Keeps only the accounts that take a paid seat when `Paid`, or only the guests and members that do not when  `Free`. Omit it to search both.
         * @param {AccountLoginType} [accountLoginType] Keeps only the accounts that sign in this way: `SSO`, `LDAP`, or `Standart` for an ordinary portal  password. Omit it to search all of them.
         * @param {QuotaFilter} [quotaFilter] Keeps only the accounts whose storage quota is the portal default when `Default`, or set individually when  `Custom`. `All`, which is the same as omitting the field, searches both.
         * @param {boolean} [withoutGroup] Set it to true to keep only the accounts that belong to no group at all, which makes `groupId` and  `excludeGroup` irrelevant.
         * @param {boolean} [excludeGroup] Inverts `groupId`: with true the members of that group are left out instead of being the only ones kept. It  has no effect without `groupId`.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only. It also cancels the type filters that contradict  it.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [sortBy] What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
         * @param {SortOrder} [sortOrder] The direction of the ordering: `Ascending`, which is the default, or `Descending`.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to apply  no text filter at all.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSimpleByFilter operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-simple-by-filter/
         */
        getSimpleByFilter: async (employeeStatus?: EmployeeStatus, groupId?: string, activationStatus?: EmployeeActivationStatus, employeeType?: EmployeeType, employeeTypes?: Array<GetSimpleByFilterEmployeeTypesEnum>, isAdministrator?: boolean, payments?: Payments, accountLoginType?: AccountLoginType, quotaFilter?: QuotaFilter, withoutGroup?: boolean, excludeGroup?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/simple/filter`;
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (groupId !== undefined) {
                localVarQueryParameter['groupId'] = groupId;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (employeeType !== undefined) {
                localVarQueryParameter['employeeType'] = employeeType;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (isAdministrator !== undefined) {
                localVarQueryParameter['isAdministrator'] = isAdministrator;
            }

            if (payments !== undefined) {
                localVarQueryParameter['payments'] = payments;
            }

            if (accountLoginType !== undefined) {
                localVarQueryParameter['accountLoginType'] = accountLoginType;
            }

            if (quotaFilter !== undefined) {
                localVarQueryParameter['quotaFilter'] = quotaFilter;
            }

            if (withoutGroup !== undefined) {
                localVarQueryParameter['withoutGroup'] = withoutGroup;
            }

            if (excludeGroup !== undefined) {
                localVarQueryParameter['excludeGroup'] = excludeGroup;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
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
         * Returns the portal accounts that match a search, with whether each one has access to the file. Any signed-in user  with read access to the file can call it, except a guest. Other callers get 403. If no file has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. Only a caller with the right to change the access learns who has access. For  other callers, `shared` is always false, and `includeShared` returns an empty list with a total of 0. For them,  `excludeShared` removes no account. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. If the user learns who has access, accounts with their own  record that gives access also count. A record on a parent folder counts too. For another account, a user gets only  the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can filter by the  `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count` is out of  range, the call returns 400. To search users and groups together, use `GET api/2.0/accounts/file/{id}/search`.
         * @summary Search users for a file
         * @param {number | string} id The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUsersWithFilesShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-files-shared/
         */
        getUsersWithFilesShared: async (id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getUsersWithFilesShared', 'id', id)

            const localVarPath = `/api/2.0/people/file/{id}`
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (excludeShared !== undefined) {
                localVarQueryParameter['excludeShared'] = excludeShared;
            }

            if (includeShared !== undefined) {
                localVarQueryParameter['includeShared'] = includeShared;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Returns the portal accounts that match a search, with whether each one has access to the folder. Any signed-in  user with read access to the folder can call it, except a guest. Other callers get 403. If no folder has the ID,  the call returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the  other filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it  returns only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each  profile shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it,  and `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With  `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an  account with a record that denies access. Only a caller with the right to change the access learns who has access.  A member of a room also learns it if the folder is that room. For other callers, `shared` is always false, and  `includeShared` returns an empty list with a total of 0. For them, `excludeShared` removes no account. A user sees  only the accounts they work with. These are the owners and members of the user\'s rooms, directly or through a  group. If the user learns who has access, accounts with their own record that gives access also count. A record on  a parent folder counts too. For another account, a user gets only the id, names, email, avatars, type flags,  status, and `shared`. Only a DocSpace admin can filter by the `inviterId` of another account. For other callers,  the call ignores such an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups  together, use `GET api/2.0/accounts/folder/{id}/search`.
         * @summary Search users for a folder
         * @param {number | string} id The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUsersWithFoldersShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-folders-shared/
         */
        getUsersWithFoldersShared: async (id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getUsersWithFoldersShared', 'id', id)

            const localVarPath = `/api/2.0/people/folder/{id}`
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (excludeShared !== undefined) {
                localVarQueryParameter['excludeShared'] = excludeShared;
            }

            if (includeShared !== undefined) {
                localVarQueryParameter['includeShared'] = includeShared;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Returns the portal accounts that match a search, with whether each one has access to the room. Any signed-in user  with read access to the room can call it, except a guest. Other callers get 403. If no room has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. Accounts with their own record on the room that gives access  also count. For another account, a user gets only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups together, use `GET  api/2.0/accounts/room/{id}/search`.
         * @summary Search users for a room
         * @param {number | string} id The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUsersWithRoomShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-room-shared/
         */
        getUsersWithRoomShared: async (id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getUsersWithRoomShared', 'id', id)

            const localVarPath = `/api/2.0/people/room/{id}`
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (excludeShared !== undefined) {
                localVarQueryParameter['excludeShared'] = excludeShared;
            }

            if (includeShared !== undefined) {
                localVarQueryParameter['includeShared'] = includeShared;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
            }

            if (filterSeparator !== undefined) {
                localVarQueryParameter['filterSeparator'] = filterSeparator;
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
         * Returns a page of the accounts that match all the given filters, with full profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only and works on an unpaid portal. The response has the total number of  matches. If `count` is out of range, the call returns 400. If both are set, `employeeType` wins over  `employeeTypes`. With `withoutGroup`, the call ignores `groupId`. The `area` filter cancels the type filters  that contradict it. For short profiles with the same filters, use `GET api/2.0/people/simple/filter`.
         * @summary Filter users in detail
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {string} [groupId] Keeps only the members of this group, or excludes them when `excludeGroup` is true. It is ignored when  `withoutGroup` is set.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {EmployeeType} [employeeType] Keeps only the accounts of this single type: `DocSpaceAdmin`, `RoomAdmin`, `User` or `Guest`. When it is  sent it wins over `employeeTypes`, and a type that contradicts `area` is dropped.
         * @param {Array<SearchUsersByExtendedFilterEmployeeTypesEnum>} [employeeTypes] Keeps the accounts of any of the listed types, combined as alternatives. It is ignored when `employeeType`  is also sent.
         * @param {boolean} [isAdministrator] Set it to true to keep only the DocSpace administrators and the module administrators. Setting it to false  is the same as omitting it and does not exclude administrators.
         * @param {Payments} [payments] Keeps only the accounts that take a paid seat when `Paid`, or only the guests and members that do not when  `Free`. Omit it to search both.
         * @param {AccountLoginType} [accountLoginType] Keeps only the accounts that sign in this way: `SSO`, `LDAP`, or `Standart` for an ordinary portal  password. Omit it to search all of them.
         * @param {QuotaFilter} [quotaFilter] Keeps only the accounts whose storage quota is the portal default when `Default`, or set individually when  `Custom`. `All`, which is the same as omitting the field, searches both.
         * @param {boolean} [withoutGroup] Set it to true to keep only the accounts that belong to no group at all, which makes `groupId` and  `excludeGroup` irrelevant.
         * @param {boolean} [excludeGroup] Inverts `groupId`: with true the members of that group are left out instead of being the only ones kept. It  has no effect without `groupId`.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only. It also cancels the type filters that contradict  it.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [sortBy] What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
         * @param {SortOrder} [sortOrder] The direction of the ordering: `Ascending`, which is the default, or `Descending`.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to apply  no text filter at all.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchUsersByExtendedFilter operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-extended-filter/
         */
        searchUsersByExtendedFilter: async (employeeStatus?: EmployeeStatus, groupId?: string, activationStatus?: EmployeeActivationStatus, employeeType?: EmployeeType, employeeTypes?: Array<SearchUsersByExtendedFilterEmployeeTypesEnum>, isAdministrator?: boolean, payments?: Payments, accountLoginType?: AccountLoginType, quotaFilter?: QuotaFilter, withoutGroup?: boolean, excludeGroup?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterSeparator?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/filter`;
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

            if (employeeStatus !== undefined) {
                localVarQueryParameter['employeeStatus'] = employeeStatus;
            }

            if (groupId !== undefined) {
                localVarQueryParameter['groupId'] = groupId;
            }

            if (activationStatus !== undefined) {
                localVarQueryParameter['activationStatus'] = activationStatus;
            }

            if (employeeType !== undefined) {
                localVarQueryParameter['employeeType'] = employeeType;
            }

            if (employeeTypes) {
                localVarQueryParameter['employeeTypes'] = employeeTypes;
            }

            if (isAdministrator !== undefined) {
                localVarQueryParameter['isAdministrator'] = isAdministrator;
            }

            if (payments !== undefined) {
                localVarQueryParameter['payments'] = payments;
            }

            if (accountLoginType !== undefined) {
                localVarQueryParameter['accountLoginType'] = accountLoginType;
            }

            if (quotaFilter !== undefined) {
                localVarQueryParameter['quotaFilter'] = quotaFilter;
            }

            if (withoutGroup !== undefined) {
                localVarQueryParameter['withoutGroup'] = withoutGroup;
            }

            if (excludeGroup !== undefined) {
                localVarQueryParameter['excludeGroup'] = excludeGroup;
            }

            if (invitedByMe !== undefined) {
                localVarQueryParameter['invitedByMe'] = invitedByMe;
            }

            if (inviterId !== undefined) {
                localVarQueryParameter['inviterId'] = inviterId;
            }

            if (area !== undefined) {
                localVarQueryParameter['area'] = area;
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
         * Searches the active accounts of the portal by the term in `query`. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. It has no group filter. To filter by group, use  `GET api/2.0/people/@search/{query}`. To search in all states, use `GET api/2.0/people/filter`.
         * @summary Search users by query
         * @param {string} [query] The term to look for. Only accounts with the `Active` status are searched, and this is the only parameter the  operation reads.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchUsersByQuery operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-query/
         */
        searchUsersByQuery: async (query?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/search`;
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

            if (query !== undefined) {
                localVarQueryParameter['query'] = query;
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
         * Searches the accounts with the status from the route. The term in `query` must be in the name, user name, email,  or contacts. Requires a DocSpace admin. Other callers get 403, including a room admin. The call is read-only. It  matches the term as a substring and ignores case. If `query` is missing, the call returns 400. With `filterBy`  set to `group`, `filterValue` is a group ID. The call then keeps only the members of that group. If it is not a  group ID, the call returns 400. The list has no paging, no total, and no fixed order. For a page with a total,  use `GET api/2.0/people/filter`.
         * @summary Search users by status filter
         * @param {EmployeeStatus} status The account state to search in, taken from the route: `Active` for working accounts, `Terminated` for  disabled ones, `Pending` for open invitations, or `All` for every state.
         * @param {string} [query] The term to look for, matched as a case-insensitive substring of the first name, the last name, the user  name, the email and the contacts. It is required in practice, because the search cannot run without it.
         * @param {string} [filterBy] The only recognised value is `group`, which turns `filterValue` into a group ID and keeps only the members of  that group. Any other value, and omitting the field, applies no group filter.
         * @param {string} [filterValue] The group ID to keep the members of, used only when `filterBy` is `group`. It has to be a valid identifier -  a group name is not accepted.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchUsersByStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-status/
         */
        searchUsersByStatus: async (status: EmployeeStatus, query?: string, filterBy?: string, filterValue?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'status' is not null or undefined
            assertParamExists('searchUsersByStatus', 'status', status)

            const localVarPath = `/api/2.0/people/status/{status}/search`
                .replace(`{${"status"}}`, encodeURIComponent(String(status)));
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

            if (query !== undefined) {
                localVarQueryParameter['query'] = query;
            }

            if (filterBy !== undefined) {
                localVarQueryParameter['filterBy'] = filterBy;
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
    }
};

/**
 * PeopleSearchApi - functional programming interface
 * @export
 */
export const PeopleSearchApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PeopleSearchApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the users and groups that match a search, with whether each one has access to the file. Requires the right  to change the access of the file. Other callers get 403. If no file has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. A user or a guest can call it for their own file. They find only the group Everyone and  the accounts they work with. These are the owners and members of their rooms, directly or through a group.  Accounts with their own record that gives access also count. A record on a parent folder counts too. For another  account, they get only the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can  filter by the `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count`  is out of range, the call returns 400.
         * @summary Search accounts for a file
         * @param {number | string} id The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
         * @param {boolean} [invitedByMe] Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountsEntriesWithFilesShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-files-shared/
         */
        async getAccountsEntriesWithFilesShared(id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AccountEntryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAccountsEntriesWithFilesShared(id, employeeStatus, activationStatus, excludeShared, includeShared, invitedByMe, inviterId, area, employeeTypes, count, startIndex, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getAccountsEntriesWithFilesShared']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the users and groups that match a search, with whether each one has access to the folder. Requires the  right to change the access of the folder. Other callers get 403. If no folder has the ID, the call returns 404.  The call is read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches  users by first name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user  must match every term between spaces. With `filterSeparator`, a user may match any one term. Groups always match  the whole text, and they include the system group Everyone. The call returns groups first, sorted by name, and  then users. The `count` and `startIndex` parameters page over both together, and the total counts both. The  `excludeShared` flag keeps only accounts without access and wins over `includeShared`. The `includeShared` flag  filters only users, so groups without access still appear. Groups ignore the user filters, such as  `employeeStatus`, `area`, and `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related  to them. With `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner  and for an account with a record that denies access. A user or a guest can call it for their own folder. They find  only the group Everyone and the accounts they work with. These are the owners and members of their rooms, directly  or through a group. Accounts with their own record that gives access also count. A record on a parent folder  counts too. For another account, they get only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400.
         * @summary Search accounts for a folder
         * @param {number | string} id The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
         * @param {boolean} [invitedByMe] Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountsEntriesWithFoldersShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-folders-shared/
         */
        async getAccountsEntriesWithFoldersShared(id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AccountEntryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAccountsEntriesWithFoldersShared(id, employeeStatus, activationStatus, excludeShared, includeShared, invitedByMe, inviterId, area, employeeTypes, count, startIndex, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getAccountsEntriesWithFoldersShared']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the users and groups that match a search, with whether each one has access to the room. Requires the right  to change the access of the room. Other callers get 403. If no room has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. Only a DocSpace admin can filter by the `inviterId` of another account. For other  callers, the call ignores such an `inviterId`. If `count` is out of range, the call returns 400.
         * @summary Search accounts for a room
         * @param {number | string} id The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
         * @param {boolean} [invitedByMe] Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountsEntriesWithRoomsShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-rooms-shared/
         */
        async getAccountsEntriesWithRoomsShared(id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AccountEntryArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAccountsEntriesWithRoomsShared(id, employeeStatus, activationStatus, excludeShared, includeShared, invitedByMe, inviterId, area, employeeTypes, count, startIndex, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getAccountsEntriesWithRoomsShared']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Searches the active accounts of the portal by the term in the path. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. With `filterBy` set to `group`, `filterValue` is a group  ID. The call then keeps only the members of that group. If it is not a group ID, the call returns 400. To  search in all states, use `GET api/2.0/people/filter`.
         * @summary Search users
         * @param {string} query The term to look for, taken from the route. Only accounts with the `Active` status are searched.
         * @param {string} [filterBy] The only recognised value is `group`, which turns `filterValue` into a group ID and keeps only the members of  that group. Any other value, and omitting the field, applies no group filter.
         * @param {string} [filterValue] The group ID to keep the members of, used only when `filterBy` is `group`. It has to be a valid identifier -  a group name is not accepted.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSearch operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-search/
         */
        async getSearch(query: string, filterBy?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSearch(query, filterBy, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getSearch']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a page of the accounts that match all the given filters, with short profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only. The response has the total number of matches. If `count` is out of  range, the call returns 400. If both are set, `employeeType` wins over `employeeTypes`. With `withoutGroup`, the  call ignores `groupId`. The `area` filter cancels the type filters that contradict it. For full profiles with  the same filters, use `GET api/2.0/people/filter`.
         * @summary Filter users in brief
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {string} [groupId] Keeps only the members of this group, or excludes them when `excludeGroup` is true. It is ignored when  `withoutGroup` is set.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {EmployeeType} [employeeType] Keeps only the accounts of this single type: `DocSpaceAdmin`, `RoomAdmin`, `User` or `Guest`. When it is  sent it wins over `employeeTypes`, and a type that contradicts `area` is dropped.
         * @param {Array<GetSimpleByFilterEmployeeTypesEnum>} [employeeTypes] Keeps the accounts of any of the listed types, combined as alternatives. It is ignored when `employeeType`  is also sent.
         * @param {boolean} [isAdministrator] Set it to true to keep only the DocSpace administrators and the module administrators. Setting it to false  is the same as omitting it and does not exclude administrators.
         * @param {Payments} [payments] Keeps only the accounts that take a paid seat when `Paid`, or only the guests and members that do not when  `Free`. Omit it to search both.
         * @param {AccountLoginType} [accountLoginType] Keeps only the accounts that sign in this way: `SSO`, `LDAP`, or `Standart` for an ordinary portal  password. Omit it to search all of them.
         * @param {QuotaFilter} [quotaFilter] Keeps only the accounts whose storage quota is the portal default when `Default`, or set individually when  `Custom`. `All`, which is the same as omitting the field, searches both.
         * @param {boolean} [withoutGroup] Set it to true to keep only the accounts that belong to no group at all, which makes `groupId` and  `excludeGroup` irrelevant.
         * @param {boolean} [excludeGroup] Inverts `groupId`: with true the members of that group are left out instead of being the only ones kept. It  has no effect without `groupId`.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only. It also cancels the type filters that contradict  it.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [sortBy] What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
         * @param {SortOrder} [sortOrder] The direction of the ordering: `Ascending`, which is the default, or `Descending`.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to apply  no text filter at all.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSimpleByFilter operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-simple-by-filter/
         */
        async getSimpleByFilter(employeeStatus?: EmployeeStatus, groupId?: string, activationStatus?: EmployeeActivationStatus, employeeType?: EmployeeType, employeeTypes?: Array<GetSimpleByFilterEmployeeTypesEnum>, isAdministrator?: boolean, payments?: Payments, accountLoginType?: AccountLoginType, quotaFilter?: QuotaFilter, withoutGroup?: boolean, excludeGroup?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSimpleByFilter(employeeStatus, groupId, activationStatus, employeeType, employeeTypes, isAdministrator, payments, accountLoginType, quotaFilter, withoutGroup, excludeGroup, invitedByMe, inviterId, area, count, startIndex, sortBy, sortOrder, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getSimpleByFilter']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portal accounts that match a search, with whether each one has access to the file. Any signed-in user  with read access to the file can call it, except a guest. Other callers get 403. If no file has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. Only a caller with the right to change the access learns who has access. For  other callers, `shared` is always false, and `includeShared` returns an empty list with a total of 0. For them,  `excludeShared` removes no account. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. If the user learns who has access, accounts with their own  record that gives access also count. A record on a parent folder counts too. For another account, a user gets only  the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can filter by the  `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count` is out of  range, the call returns 400. To search users and groups together, use `GET api/2.0/accounts/file/{id}/search`.
         * @summary Search users for a file
         * @param {number | string} id The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUsersWithFilesShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-files-shared/
         */
        async getUsersWithFilesShared(id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUsersWithFilesShared(id, employeeStatus, activationStatus, excludeShared, includeShared, invitedByMe, inviterId, area, employeeTypes, count, startIndex, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getUsersWithFilesShared']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portal accounts that match a search, with whether each one has access to the folder. Any signed-in  user with read access to the folder can call it, except a guest. Other callers get 403. If no folder has the ID,  the call returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the  other filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it  returns only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each  profile shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it,  and `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With  `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an  account with a record that denies access. Only a caller with the right to change the access learns who has access.  A member of a room also learns it if the folder is that room. For other callers, `shared` is always false, and  `includeShared` returns an empty list with a total of 0. For them, `excludeShared` removes no account. A user sees  only the accounts they work with. These are the owners and members of the user\'s rooms, directly or through a  group. If the user learns who has access, accounts with their own record that gives access also count. A record on  a parent folder counts too. For another account, a user gets only the id, names, email, avatars, type flags,  status, and `shared`. Only a DocSpace admin can filter by the `inviterId` of another account. For other callers,  the call ignores such an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups  together, use `GET api/2.0/accounts/folder/{id}/search`.
         * @summary Search users for a folder
         * @param {number | string} id The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUsersWithFoldersShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-folders-shared/
         */
        async getUsersWithFoldersShared(id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUsersWithFoldersShared(id, employeeStatus, activationStatus, excludeShared, includeShared, invitedByMe, inviterId, area, employeeTypes, count, startIndex, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getUsersWithFoldersShared']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the portal accounts that match a search, with whether each one has access to the room. Any signed-in user  with read access to the room can call it, except a guest. Other callers get 403. If no room has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. Accounts with their own record on the room that gives access  also count. For another account, a user gets only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups together, use `GET  api/2.0/accounts/room/{id}/search`.
         * @summary Search users for a room
         * @param {number | string} id The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {boolean} [excludeShared] Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
         * @param {boolean} [includeShared] Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
         * @param {Array<EmployeeType>} [employeeTypes] Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUsersWithRoomShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-room-shared/
         */
        async getUsersWithRoomShared(id: number | string, employeeStatus?: EmployeeStatus, activationStatus?: EmployeeActivationStatus, excludeShared?: boolean, includeShared?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, employeeTypes?: Array<EmployeeType>, count?: number, startIndex?: number, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUsersWithRoomShared(id, employeeStatus, activationStatus, excludeShared, includeShared, invitedByMe, inviterId, area, employeeTypes, count, startIndex, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.getUsersWithRoomShared']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a page of the accounts that match all the given filters, with full profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only and works on an unpaid portal. The response has the total number of  matches. If `count` is out of range, the call returns 400. If both are set, `employeeType` wins over  `employeeTypes`. With `withoutGroup`, the call ignores `groupId`. The `area` filter cancels the type filters  that contradict it. For short profiles with the same filters, use `GET api/2.0/people/simple/filter`.
         * @summary Filter users in detail
         * @param {EmployeeStatus} [employeeStatus] Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
         * @param {string} [groupId] Keeps only the members of this group, or excludes them when `excludeGroup` is true. It is ignored when  `withoutGroup` is set.
         * @param {EmployeeActivationStatus} [activationStatus] Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
         * @param {EmployeeType} [employeeType] Keeps only the accounts of this single type: `DocSpaceAdmin`, `RoomAdmin`, `User` or `Guest`. When it is  sent it wins over `employeeTypes`, and a type that contradicts `area` is dropped.
         * @param {Array<SearchUsersByExtendedFilterEmployeeTypesEnum>} [employeeTypes] Keeps the accounts of any of the listed types, combined as alternatives. It is ignored when `employeeType`  is also sent.
         * @param {boolean} [isAdministrator] Set it to true to keep only the DocSpace administrators and the module administrators. Setting it to false  is the same as omitting it and does not exclude administrators.
         * @param {Payments} [payments] Keeps only the accounts that take a paid seat when `Paid`, or only the guests and members that do not when  `Free`. Omit it to search both.
         * @param {AccountLoginType} [accountLoginType] Keeps only the accounts that sign in this way: `SSO`, `LDAP`, or `Standart` for an ordinary portal  password. Omit it to search all of them.
         * @param {QuotaFilter} [quotaFilter] Keeps only the accounts whose storage quota is the portal default when `Default`, or set individually when  `Custom`. `All`, which is the same as omitting the field, searches both.
         * @param {boolean} [withoutGroup] Set it to true to keep only the accounts that belong to no group at all, which makes `groupId` and  `excludeGroup` irrelevant.
         * @param {boolean} [excludeGroup] Inverts `groupId`: with true the members of that group are left out instead of being the only ones kept. It  has no effect without `groupId`.
         * @param {boolean} [invitedByMe] Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
         * @param {string} [inviterId] Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
         * @param {AccountSearchArea} [area] The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only. It also cancels the type filters that contradict  it.
         * @param {number} [count] The size of the page. It defaults to 100, which is also the largest value the operation accepts.
         * @param {number} [startIndex] The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
         * @param {string} [sortBy] What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
         * @param {SortOrder} [sortOrder] The direction of the ordering: `Ascending`, which is the default, or `Descending`.
         * @param {string} [filterSeparator] The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
         * @param {string} [filterValue] The text to match against the first name, the last name and the email, case-insensitively. Omit it to apply  no text filter at all.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchUsersByExtendedFilter operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-extended-filter/
         */
        async searchUsersByExtendedFilter(employeeStatus?: EmployeeStatus, groupId?: string, activationStatus?: EmployeeActivationStatus, employeeType?: EmployeeType, employeeTypes?: Array<SearchUsersByExtendedFilterEmployeeTypesEnum>, isAdministrator?: boolean, payments?: Payments, accountLoginType?: AccountLoginType, quotaFilter?: QuotaFilter, withoutGroup?: boolean, excludeGroup?: boolean, invitedByMe?: boolean, inviterId?: string, area?: AccountSearchArea, count?: number, startIndex?: number, sortBy?: string, sortOrder?: SortOrder, filterSeparator?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.searchUsersByExtendedFilter(employeeStatus, groupId, activationStatus, employeeType, employeeTypes, isAdministrator, payments, accountLoginType, quotaFilter, withoutGroup, excludeGroup, invitedByMe, inviterId, area, count, startIndex, sortBy, sortOrder, filterSeparator, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.searchUsersByExtendedFilter']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Searches the active accounts of the portal by the term in `query`. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. It has no group filter. To filter by group, use  `GET api/2.0/people/@search/{query}`. To search in all states, use `GET api/2.0/people/filter`.
         * @summary Search users by query
         * @param {string} [query] The term to look for. Only accounts with the `Active` status are searched, and this is the only parameter the  operation reads.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchUsersByQuery operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-query/
         */
        async searchUsersByQuery(query?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.searchUsersByQuery(query, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.searchUsersByQuery']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Searches the accounts with the status from the route. The term in `query` must be in the name, user name, email,  or contacts. Requires a DocSpace admin. Other callers get 403, including a room admin. The call is read-only. It  matches the term as a substring and ignores case. If `query` is missing, the call returns 400. With `filterBy`  set to `group`, `filterValue` is a group ID. The call then keeps only the members of that group. If it is not a  group ID, the call returns 400. The list has no paging, no total, and no fixed order. For a page with a total,  use `GET api/2.0/people/filter`.
         * @summary Search users by status filter
         * @param {EmployeeStatus} status The account state to search in, taken from the route: `Active` for working accounts, `Terminated` for  disabled ones, `Pending` for open invitations, or `All` for every state.
         * @param {string} [query] The term to look for, matched as a case-insensitive substring of the first name, the last name, the user  name, the email and the contacts. It is required in practice, because the search cannot run without it.
         * @param {string} [filterBy] The only recognised value is `group`, which turns `filterValue` into a group ID and keeps only the members of  that group. Any other value, and omitting the field, applies no group filter.
         * @param {string} [filterValue] The group ID to keep the members of, used only when `filterBy` is `group`. It has to be a valid identifier -  a group name is not accepted.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for searchUsersByStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-status/
         */
        async searchUsersByStatus(status: EmployeeStatus, query?: string, filterBy?: string, filterValue?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.searchUsersByStatus(status, query, filterBy, filterValue, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PeopleSearchApi.searchUsersByStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PeopleSearchApi - factory interface
 * @export
 */
export const PeopleSearchApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PeopleSearchApiFp(configuration)
    return {
        /**
         * Returns the users and groups that match a search, with whether each one has access to the file. Requires the right  to change the access of the file. Other callers get 403. If no file has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. A user or a guest can call it for their own file. They find only the group Everyone and  the accounts they work with. These are the owners and members of their rooms, directly or through a group.  Accounts with their own record that gives access also count. A record on a parent folder counts too. For another  account, they get only the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can  filter by the `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count`  is out of range, the call returns 400.
         * @summary Search accounts for a file
         * @param {PeopleSearchApiGetAccountsEntriesWithFilesSharedRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAccountsEntriesWithFilesShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-files-shared/
         * @throws {RequiredError}
         */
        getAccountsEntriesWithFilesShared(requestParameters: PeopleSearchApiGetAccountsEntriesWithFilesSharedRequest, options?: RawAxiosRequestConfig): AxiosPromise<AccountEntryArrayWrapper> {
            return localVarFp.getAccountsEntriesWithFilesShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the users and groups that match a search, with whether each one has access to the folder. Requires the  right to change the access of the folder. Other callers get 403. If no folder has the ID, the call returns 404.  The call is read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches  users by first name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user  must match every term between spaces. With `filterSeparator`, a user may match any one term. Groups always match  the whole text, and they include the system group Everyone. The call returns groups first, sorted by name, and  then users. The `count` and `startIndex` parameters page over both together, and the total counts both. The  `excludeShared` flag keeps only accounts without access and wins over `includeShared`. The `includeShared` flag  filters only users, so groups without access still appear. Groups ignore the user filters, such as  `employeeStatus`, `area`, and `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related  to them. With `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner  and for an account with a record that denies access. A user or a guest can call it for their own folder. They find  only the group Everyone and the accounts they work with. These are the owners and members of their rooms, directly  or through a group. Accounts with their own record that gives access also count. A record on a parent folder  counts too. For another account, they get only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400.
         * @summary Search accounts for a folder
         * @param {PeopleSearchApiGetAccountsEntriesWithFoldersSharedRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAccountsEntriesWithFoldersShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-folders-shared/
         * @throws {RequiredError}
         */
        getAccountsEntriesWithFoldersShared(requestParameters: PeopleSearchApiGetAccountsEntriesWithFoldersSharedRequest, options?: RawAxiosRequestConfig): AxiosPromise<AccountEntryArrayWrapper> {
            return localVarFp.getAccountsEntriesWithFoldersShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the users and groups that match a search, with whether each one has access to the room. Requires the right  to change the access of the room. Other callers get 403. If no room has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. Only a DocSpace admin can filter by the `inviterId` of another account. For other  callers, the call ignores such an `inviterId`. If `count` is out of range, the call returns 400.
         * @summary Search accounts for a room
         * @param {PeopleSearchApiGetAccountsEntriesWithRoomsSharedRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAccountsEntriesWithRoomsShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounts-entries-with-rooms-shared/
         * @throws {RequiredError}
         */
        getAccountsEntriesWithRoomsShared(requestParameters: PeopleSearchApiGetAccountsEntriesWithRoomsSharedRequest, options?: RawAxiosRequestConfig): AxiosPromise<AccountEntryArrayWrapper> {
            return localVarFp.getAccountsEntriesWithRoomsShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Searches the active accounts of the portal by the term in the path. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. With `filterBy` set to `group`, `filterValue` is a group  ID. The call then keeps only the members of that group. If it is not a group ID, the call returns 400. To  search in all states, use `GET api/2.0/people/filter`.
         * @summary Search users
         * @param {PeopleSearchApiGetSearchRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getSearch operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-search/
         * @throws {RequiredError}
         */
        getSearch(requestParameters: PeopleSearchApiGetSearchRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.getSearch(requestParameters.query, requestParameters.filterBy, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a page of the accounts that match all the given filters, with short profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only. The response has the total number of matches. If `count` is out of  range, the call returns 400. If both are set, `employeeType` wins over `employeeTypes`. With `withoutGroup`, the  call ignores `groupId`. The `area` filter cancels the type filters that contradict it. For full profiles with  the same filters, use `GET api/2.0/people/filter`.
         * @summary Filter users in brief
         * @param {PeopleSearchApiGetSimpleByFilterRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getSimpleByFilter operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-simple-by-filter/
         * @throws {RequiredError}
         */
        getSimpleByFilter(requestParameters: PeopleSearchApiGetSimpleByFilterRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeArrayWrapper> {
            return localVarFp.getSimpleByFilter(requestParameters.employeeStatus, requestParameters.groupId, requestParameters.activationStatus, requestParameters.employeeType, requestParameters.employeeTypes, requestParameters.isAdministrator, requestParameters.payments, requestParameters.accountLoginType, requestParameters.quotaFilter, requestParameters.withoutGroup, requestParameters.excludeGroup, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portal accounts that match a search, with whether each one has access to the file. Any signed-in user  with read access to the file can call it, except a guest. Other callers get 403. If no file has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. Only a caller with the right to change the access learns who has access. For  other callers, `shared` is always false, and `includeShared` returns an empty list with a total of 0. For them,  `excludeShared` removes no account. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. If the user learns who has access, accounts with their own  record that gives access also count. A record on a parent folder counts too. For another account, a user gets only  the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can filter by the  `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count` is out of  range, the call returns 400. To search users and groups together, use `GET api/2.0/accounts/file/{id}/search`.
         * @summary Search users for a file
         * @param {PeopleSearchApiGetUsersWithFilesSharedRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getUsersWithFilesShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-files-shared/
         * @throws {RequiredError}
         */
        getUsersWithFilesShared(requestParameters: PeopleSearchApiGetUsersWithFilesSharedRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.getUsersWithFilesShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portal accounts that match a search, with whether each one has access to the folder. Any signed-in  user with read access to the folder can call it, except a guest. Other callers get 403. If no folder has the ID,  the call returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the  other filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it  returns only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each  profile shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it,  and `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With  `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an  account with a record that denies access. Only a caller with the right to change the access learns who has access.  A member of a room also learns it if the folder is that room. For other callers, `shared` is always false, and  `includeShared` returns an empty list with a total of 0. For them, `excludeShared` removes no account. A user sees  only the accounts they work with. These are the owners and members of the user\'s rooms, directly or through a  group. If the user learns who has access, accounts with their own record that gives access also count. A record on  a parent folder counts too. For another account, a user gets only the id, names, email, avatars, type flags,  status, and `shared`. Only a DocSpace admin can filter by the `inviterId` of another account. For other callers,  the call ignores such an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups  together, use `GET api/2.0/accounts/folder/{id}/search`.
         * @summary Search users for a folder
         * @param {PeopleSearchApiGetUsersWithFoldersSharedRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getUsersWithFoldersShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-folders-shared/
         * @throws {RequiredError}
         */
        getUsersWithFoldersShared(requestParameters: PeopleSearchApiGetUsersWithFoldersSharedRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.getUsersWithFoldersShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the portal accounts that match a search, with whether each one has access to the room. Any signed-in user  with read access to the room can call it, except a guest. Other callers get 403. If no room has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. Accounts with their own record on the room that gives access  also count. For another account, a user gets only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups together, use `GET  api/2.0/accounts/room/{id}/search`.
         * @summary Search users for a room
         * @param {PeopleSearchApiGetUsersWithRoomSharedRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getUsersWithRoomShared operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-users-with-room-shared/
         * @throws {RequiredError}
         */
        getUsersWithRoomShared(requestParameters: PeopleSearchApiGetUsersWithRoomSharedRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.getUsersWithRoomShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a page of the accounts that match all the given filters, with full profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only and works on an unpaid portal. The response has the total number of  matches. If `count` is out of range, the call returns 400. If both are set, `employeeType` wins over  `employeeTypes`. With `withoutGroup`, the call ignores `groupId`. The `area` filter cancels the type filters  that contradict it. For short profiles with the same filters, use `GET api/2.0/people/simple/filter`.
         * @summary Filter users in detail
         * @param {PeopleSearchApiSearchUsersByExtendedFilterRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for searchUsersByExtendedFilter operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-extended-filter/
         * @throws {RequiredError}
         */
        searchUsersByExtendedFilter(requestParameters: PeopleSearchApiSearchUsersByExtendedFilterRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.searchUsersByExtendedFilter(requestParameters.employeeStatus, requestParameters.groupId, requestParameters.activationStatus, requestParameters.employeeType, requestParameters.employeeTypes, requestParameters.isAdministrator, requestParameters.payments, requestParameters.accountLoginType, requestParameters.quotaFilter, requestParameters.withoutGroup, requestParameters.excludeGroup, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
        /**
         * Searches the active accounts of the portal by the term in `query`. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. It has no group filter. To filter by group, use  `GET api/2.0/people/@search/{query}`. To search in all states, use `GET api/2.0/people/filter`.
         * @summary Search users by query
         * @param {PeopleSearchApiSearchUsersByQueryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for searchUsersByQuery operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-query/
         * @throws {RequiredError}
         */
        searchUsersByQuery(requestParameters: PeopleSearchApiSearchUsersByQueryRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.searchUsersByQuery(requestParameters.query, options).then((request) => request(axios, basePath));
        },
        /**
         * Searches the accounts with the status from the route. The term in `query` must be in the name, user name, email,  or contacts. Requires a DocSpace admin. Other callers get 403, including a room admin. The call is read-only. It  matches the term as a substring and ignores case. If `query` is missing, the call returns 400. With `filterBy`  set to `group`, `filterValue` is a group ID. The call then keeps only the members of that group. If it is not a  group ID, the call returns 400. The list has no paging, no total, and no fixed order. For a page with a total,  use `GET api/2.0/people/filter`.
         * @summary Search users by status filter
         * @param {PeopleSearchApiSearchUsersByStatusRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for searchUsersByStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/search-users-by-status/
         * @throws {RequiredError}
         */
        searchUsersByStatus(requestParameters: PeopleSearchApiSearchUsersByStatusRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullArrayWrapper> {
            return localVarFp.searchUsersByStatus(requestParameters.status, requestParameters.query, requestParameters.filterBy, requestParameters.filterValue, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getAccountsEntriesWithFilesShared operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetAccountsEntriesWithFilesSharedRequest
 */
export interface PeopleSearchApiGetAccountsEntriesWithFilesSharedRequest {
    /**
     * The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
     * @type {number | string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly id: number | string

    /**
     * Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly excludeShared?: boolean

    /**
     * Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly includeShared?: boolean

    /**
     * Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly area?: AccountSearchArea

    /**
     * Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
     * @type {Array<EmployeeType>}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly employeeTypes?: Array<EmployeeType>

    /**
     * The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly startIndex?: number

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly filterSeparator?: string

    /**
     * The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFilesShared
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getAccountsEntriesWithFoldersShared operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetAccountsEntriesWithFoldersSharedRequest
 */
export interface PeopleSearchApiGetAccountsEntriesWithFoldersSharedRequest {
    /**
     * The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
     * @type {number | string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly id: number | string

    /**
     * Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly excludeShared?: boolean

    /**
     * Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly includeShared?: boolean

    /**
     * Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly area?: AccountSearchArea

    /**
     * Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
     * @type {Array<EmployeeType>}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly employeeTypes?: Array<EmployeeType>

    /**
     * The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly startIndex?: number

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly filterSeparator?: string

    /**
     * The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithFoldersShared
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getAccountsEntriesWithRoomsShared operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetAccountsEntriesWithRoomsSharedRequest
 */
export interface PeopleSearchApiGetAccountsEntriesWithRoomsSharedRequest {
    /**
     * The ID of the room, folder or file whose access the search is run against, taken from the route. It is an  integer for an entry stored in DocSpace and a provider-specific string for an entry in a connected  third-party storage.
     * @type {number | string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly id: number | string

    /**
     * Keeps only the users in the given account state: `Active` for a working account, `Terminated` for a disabled  one and `Pending` for one that has not accepted its invitation yet. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the users whose activation is in the given state: `NotActivated` for an account that has never  been activated, `Activated` for one that completed the activation, `Pending` for one whose invitation is  still open, and `AutoGenerated` for an account created by the portal itself. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts that have no access record on the entry yet, which is the set to offer when adding new  members. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly excludeShared?: boolean

    /**
     * Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when  `excludeShared` is also set.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly includeShared?: boolean

    /**
     * Keeps only the users invited by the caller when true, and only the users invited by somebody else when false.  Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the users invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly area?: AccountSearchArea

    /**
     * Keeps only the users of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
     * @type {Array<EmployeeType>}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly employeeTypes?: Array<EmployeeType>

    /**
     * The size of the page, counting groups and users together. It defaults to 100, which is also the largest value  the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts, counted over the groups and users together. It defaults  to 0, and the total number of matches is reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly startIndex?: number

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly filterSeparator?: string

    /**
     * The text to search for, matched case-insensitively against the first name, the last name and the email. It is  required in practice: while it is empty the search returns nothing at all rather than every account.
     * @type {string}
     * @memberof PeopleSearchApiGetAccountsEntriesWithRoomsShared
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getSearch operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetSearchRequest
 */
export interface PeopleSearchApiGetSearchRequest {
    /**
     * The term to look for, taken from the route. Only accounts with the `Active` status are searched.
     * @type {string}
     * @memberof PeopleSearchApiGetSearch
     */
    readonly query: string

    /**
     * The only recognised value is `group`, which turns `filterValue` into a group ID and keeps only the members of  that group. Any other value, and omitting the field, applies no group filter.
     * @type {string}
     * @memberof PeopleSearchApiGetSearch
     */
    readonly filterBy?: string

    /**
     * The group ID to keep the members of, used only when `filterBy` is `group`. It has to be a valid identifier -  a group name is not accepted.
     * @type {string}
     * @memberof PeopleSearchApiGetSearch
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getSimpleByFilter operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetSimpleByFilterRequest
 */
export interface PeopleSearchApiGetSimpleByFilterRequest {
    /**
     * Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the members of this group, or excludes them when `excludeGroup` is true. It is ignored when  `withoutGroup` is set.
     * @type {string}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly groupId?: string

    /**
     * Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts of this single type: `DocSpaceAdmin`, `RoomAdmin`, `User` or `Guest`. When it is  sent it wins over `employeeTypes`, and a type that contradicts `area` is dropped.
     * @type {EmployeeType}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly employeeType?: EmployeeType

    /**
     * Keeps the accounts of any of the listed types, combined as alternatives. It is ignored when `employeeType`  is also sent.
     * @type {Array<0 | 1 | 2 | 3 | 4>}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly employeeTypes?: Array<GetSimpleByFilterEmployeeTypesEnum>

    /**
     * Set it to true to keep only the DocSpace administrators and the module administrators. Setting it to false  is the same as omitting it and does not exclude administrators.
     * @type {boolean}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly isAdministrator?: boolean

    /**
     * Keeps only the accounts that take a paid seat when `Paid`, or only the guests and members that do not when  `Free`. Omit it to search both.
     * @type {Payments}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly payments?: Payments

    /**
     * Keeps only the accounts that sign in this way: `SSO`, `LDAP`, or `Standart` for an ordinary portal  password. Omit it to search all of them.
     * @type {AccountLoginType}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly accountLoginType?: AccountLoginType

    /**
     * Keeps only the accounts whose storage quota is the portal default when `Default`, or set individually when  `Custom`. `All`, which is the same as omitting the field, searches both.
     * @type {QuotaFilter}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly quotaFilter?: QuotaFilter

    /**
     * Set it to true to keep only the accounts that belong to no group at all, which makes `groupId` and  `excludeGroup` irrelevant.
     * @type {boolean}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly withoutGroup?: boolean

    /**
     * Inverts `groupId`: with true the members of that group are left out instead of being the only ones kept. It  has no effect without `groupId`.
     * @type {boolean}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly excludeGroup?: boolean

    /**
     * Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only. It also cancels the type filters that contradict  it.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly area?: AccountSearchArea

    /**
     * The size of the page. It defaults to 100, which is also the largest value the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly startIndex?: number

    /**
     * What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
     * @type {string}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly sortBy?: string

    /**
     * The direction of the ordering: `Ascending`, which is the default, or `Descending`.
     * @type {SortOrder}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly sortOrder?: SortOrder

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly filterSeparator?: string

    /**
     * The text to match against the first name, the last name and the email, case-insensitively. Omit it to apply  no text filter at all.
     * @type {string}
     * @memberof PeopleSearchApiGetSimpleByFilter
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getUsersWithFilesShared operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetUsersWithFilesSharedRequest
 */
export interface PeopleSearchApiGetUsersWithFilesSharedRequest {
    /**
     * The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
     * @type {number | string}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly id: number | string

    /**
     * Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly excludeShared?: boolean

    /**
     * Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly includeShared?: boolean

    /**
     * Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly area?: AccountSearchArea

    /**
     * Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
     * @type {Array<EmployeeType>}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly employeeTypes?: Array<EmployeeType>

    /**
     * The size of the page. It defaults to 100, which is also the largest value the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly startIndex?: number

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly filterSeparator?: string

    /**
     * The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithFilesShared
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getUsersWithFoldersShared operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetUsersWithFoldersSharedRequest
 */
export interface PeopleSearchApiGetUsersWithFoldersSharedRequest {
    /**
     * The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
     * @type {number | string}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly id: number | string

    /**
     * Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly excludeShared?: boolean

    /**
     * Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly includeShared?: boolean

    /**
     * Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly area?: AccountSearchArea

    /**
     * Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
     * @type {Array<EmployeeType>}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly employeeTypes?: Array<EmployeeType>

    /**
     * The size of the page. It defaults to 100, which is also the largest value the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly startIndex?: number

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly filterSeparator?: string

    /**
     * The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithFoldersShared
     */
    readonly filterValue?: string
}

/**
 * Request parameters for getUsersWithRoomShared operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiGetUsersWithRoomSharedRequest
 */
export interface PeopleSearchApiGetUsersWithRoomSharedRequest {
    /**
     * The ID of the room, folder or file the search is run against, taken from the route. It is an integer for an  entry stored in DocSpace and a provider-specific string for an entry in a connected third-party storage.
     * @type {number | string}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly id: number | string

    /**
     * Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts that have no access record on the entry yet, which is the set to offer when granting  access. It takes precedence over `includeShared`, and every returned entry has `shared` set to false.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly excludeShared?: boolean

    /**
     * Keeps only the accounts that already have an access record on the entry, a denying one included, which is the set to offer when changing or  revoking access. Every returned entry has `shared` set to true, and the flag is ignored when `excludeShared`  is also set.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly includeShared?: boolean

    /**
     * Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only - and for a caller who is not a DocSpace  administrator, only the guests that caller is related to.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly area?: AccountSearchArea

    /**
     * Keeps only the accounts of the listed types, combined as alternatives. An empty list, which is the default,  searches every type.
     * @type {Array<EmployeeType>}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly employeeTypes?: Array<EmployeeType>

    /**
     * The size of the page. It defaults to 100, which is also the largest value the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly startIndex?: number

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split the  value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly filterSeparator?: string

    /**
     * The text to match against the first name, the last name and the email, case-insensitively. Omit it to get  every account the caller may offer access to.
     * @type {string}
     * @memberof PeopleSearchApiGetUsersWithRoomShared
     */
    readonly filterValue?: string
}

/**
 * Request parameters for searchUsersByExtendedFilter operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiSearchUsersByExtendedFilterRequest
 */
export interface PeopleSearchApiSearchUsersByExtendedFilterRequest {
    /**
     * Keeps only the accounts in the given state: `Active` for working accounts, `Terminated` for disabled ones  and `Pending` for open invitations. Omit it to search every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly employeeStatus?: EmployeeStatus

    /**
     * Keeps only the members of this group, or excludes them when `excludeGroup` is true. It is ignored when  `withoutGroup` is set.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly groupId?: string

    /**
     * Keeps only the accounts whose activation is in the given state: `NotActivated`, `Activated`, `Pending` or  `AutoGenerated`. Omit it to search every state.
     * @type {EmployeeActivationStatus}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly activationStatus?: EmployeeActivationStatus

    /**
     * Keeps only the accounts of this single type: `DocSpaceAdmin`, `RoomAdmin`, `User` or `Guest`. When it is  sent it wins over `employeeTypes`, and a type that contradicts `area` is dropped.
     * @type {EmployeeType}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly employeeType?: EmployeeType

    /**
     * Keeps the accounts of any of the listed types, combined as alternatives. It is ignored when `employeeType`  is also sent.
     * @type {Array<0 | 1 | 2 | 3 | 4>}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly employeeTypes?: Array<SearchUsersByExtendedFilterEmployeeTypesEnum>

    /**
     * Set it to true to keep only the DocSpace administrators and the module administrators. Setting it to false  is the same as omitting it and does not exclude administrators.
     * @type {boolean}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly isAdministrator?: boolean

    /**
     * Keeps only the accounts that take a paid seat when `Paid`, or only the guests and members that do not when  `Free`. Omit it to search both.
     * @type {Payments}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly payments?: Payments

    /**
     * Keeps only the accounts that sign in this way: `SSO`, `LDAP`, or `Standart` for an ordinary portal  password. Omit it to search all of them.
     * @type {AccountLoginType}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly accountLoginType?: AccountLoginType

    /**
     * Keeps only the accounts whose storage quota is the portal default when `Default`, or set individually when  `Custom`. `All`, which is the same as omitting the field, searches both.
     * @type {QuotaFilter}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly quotaFilter?: QuotaFilter

    /**
     * Set it to true to keep only the accounts that belong to no group at all, which makes `groupId` and  `excludeGroup` irrelevant.
     * @type {boolean}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly withoutGroup?: boolean

    /**
     * Inverts `groupId`: with true the members of that group are left out instead of being the only ones kept. It  has no effect without `groupId`.
     * @type {boolean}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly excludeGroup?: boolean

    /**
     * Keeps only the accounts invited by the caller when true, and only those invited by somebody else when  false. Omit it to search regardless of who sent the invitation.
     * @type {boolean}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly invitedByMe?: boolean

    /**
     * Keeps only the accounts invited by the account with this ID. Omit it to search regardless of who sent the  invitation.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly inviterId?: string

    /**
     * The part of the portal to search in: `All`, the default, searches members and guests together, `People`  leaves the guests out, and `Guests` returns guests only. It also cancels the type filters that contradict  it.
     * @type {AccountSearchArea}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly area?: AccountSearchArea

    /**
     * The size of the page. It defaults to 100, which is also the largest value the operation accepts.
     * @type {number}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly count?: number

    /**
     * The number of matches to skip before the page starts. It defaults to 0, and the total number of matches is  reported in the total count of the response.
     * @type {number}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly startIndex?: number

    /**
     * What to order the accounts by, compared without regard to case: `FirstName`, `LastName`, `DisplayName`,  `Type`, `Email`, `Department`, `UsedSpace`, `CreatedBy` or `RegistrationDate`.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly sortBy?: string

    /**
     * The direction of the ordering: `Ascending`, which is the default, or `Descending`.
     * @type {SortOrder}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly sortOrder?: SortOrder

    /**
     * The character that splits `filterValue` into several terms, of which any one may match. Omit it to split  the value on spaces instead, in which case every term has to match.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly filterSeparator?: string

    /**
     * The text to match against the first name, the last name and the email, case-insensitively. Omit it to apply  no text filter at all.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByExtendedFilter
     */
    readonly filterValue?: string
}

/**
 * Request parameters for searchUsersByQuery operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiSearchUsersByQueryRequest
 */
export interface PeopleSearchApiSearchUsersByQueryRequest {
    /**
     * The term to look for. Only accounts with the `Active` status are searched, and this is the only parameter the  operation reads.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByQuery
     */
    readonly query?: string
}

/**
 * Request parameters for searchUsersByStatus operation in PeopleSearchApi.
 * @export
 * @interface PeopleSearchApiSearchUsersByStatusRequest
 */
export interface PeopleSearchApiSearchUsersByStatusRequest {
    /**
     * The account state to search in, taken from the route: `Active` for working accounts, `Terminated` for  disabled ones, `Pending` for open invitations, or `All` for every state.
     * @type {EmployeeStatus}
     * @memberof PeopleSearchApiSearchUsersByStatus
     */
    readonly status: EmployeeStatus

    /**
     * The term to look for, matched as a case-insensitive substring of the first name, the last name, the user  name, the email and the contacts. It is required in practice, because the search cannot run without it.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByStatus
     */
    readonly query?: string

    /**
     * The only recognised value is `group`, which turns `filterValue` into a group ID and keeps only the members of  that group. Any other value, and omitting the field, applies no group filter.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByStatus
     */
    readonly filterBy?: string

    /**
     * The group ID to keep the members of, used only when `filterBy` is `group`. It has to be a valid identifier -  a group name is not accepted.
     * @type {string}
     * @memberof PeopleSearchApiSearchUsersByStatus
     */
    readonly filterValue?: string
}

/**
 * PeopleSearchApi - object-oriented interface
 * @export
 * @class PeopleSearchApi
 * @extends {BaseAPI}
 */
export class PeopleSearchApi extends BaseAPI {
    /**
     * Returns the users and groups that match a search, with whether each one has access to the file. Requires the right  to change the access of the file. Other callers get 403. If no file has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. A user or a guest can call it for their own file. They find only the group Everyone and  the accounts they work with. These are the owners and members of their rooms, directly or through a group.  Accounts with their own record that gives access also count. A record on a parent folder counts too. For another  account, they get only the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can  filter by the `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count`  is out of range, the call returns 400.
     * @summary Search accounts for a file
     * @param {PeopleSearchApiGetAccountsEntriesWithFilesSharedRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getAccountsEntriesWithFilesShared(requestParameters: PeopleSearchApiGetAccountsEntriesWithFilesSharedRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getAccountsEntriesWithFilesShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the users and groups that match a search, with whether each one has access to the folder. Requires the  right to change the access of the folder. Other callers get 403. If no folder has the ID, the call returns 404.  The call is read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches  users by first name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user  must match every term between spaces. With `filterSeparator`, a user may match any one term. Groups always match  the whole text, and they include the system group Everyone. The call returns groups first, sorted by name, and  then users. The `count` and `startIndex` parameters page over both together, and the total counts both. The  `excludeShared` flag keeps only accounts without access and wins over `includeShared`. The `includeShared` flag  filters only users, so groups without access still appear. Groups ignore the user filters, such as  `employeeStatus`, `area`, and `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related  to them. With `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner  and for an account with a record that denies access. A user or a guest can call it for their own folder. They find  only the group Everyone and the accounts they work with. These are the owners and members of their rooms, directly  or through a group. Accounts with their own record that gives access also count. A record on a parent folder  counts too. For another account, they get only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400.
     * @summary Search accounts for a folder
     * @param {PeopleSearchApiGetAccountsEntriesWithFoldersSharedRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getAccountsEntriesWithFoldersShared(requestParameters: PeopleSearchApiGetAccountsEntriesWithFoldersSharedRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getAccountsEntriesWithFoldersShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the users and groups that match a search, with whether each one has access to the room. Requires the right  to change the access of the room. Other callers get 403. If no room has the ID, the call returns 404. The call is  read-only. If `filterValue` is empty, it returns an empty list and a total of 0. The call matches users by first  name, last name, or email, and groups by name, ignoring case. Without `filterSeparator`, a user must match every  term between spaces. With `filterSeparator`, a user may match any one term. Groups always match the whole text,  and they include the system group Everyone. The call returns groups first, sorted by name, and then users. The  `count` and `startIndex` parameters page over both together, and the total counts both. The `excludeShared` flag  keeps only accounts without access and wins over `includeShared`. The `includeShared` flag filters only users, so  groups without access still appear. Groups ignore the user filters, such as `employeeStatus`, `area`, and  `employeeTypes`. A caller who is not a DocSpace admin sees only the guests related to them. With `area` set to  `All`, they also see guests with access. The `shared` field is also true for the owner and for an account with a  record that denies access. Only a DocSpace admin can filter by the `inviterId` of another account. For other  callers, the call ignores such an `inviterId`. If `count` is out of range, the call returns 400.
     * @summary Search accounts for a room
     * @param {PeopleSearchApiGetAccountsEntriesWithRoomsSharedRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getAccountsEntriesWithRoomsShared(requestParameters: PeopleSearchApiGetAccountsEntriesWithRoomsSharedRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getAccountsEntriesWithRoomsShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Searches the active accounts of the portal by the term in the path. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. With `filterBy` set to `group`, `filterValue` is a group  ID. The call then keeps only the members of that group. If it is not a group ID, the call returns 400. To  search in all states, use `GET api/2.0/people/filter`.
     * @summary Search users
     * @param {PeopleSearchApiGetSearchRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getSearch(requestParameters: PeopleSearchApiGetSearchRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getSearch(requestParameters.query, requestParameters.filterBy, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a page of the accounts that match all the given filters, with short profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only. The response has the total number of matches. If `count` is out of  range, the call returns 400. If both are set, `employeeType` wins over `employeeTypes`. With `withoutGroup`, the  call ignores `groupId`. The `area` filter cancels the type filters that contradict it. For full profiles with  the same filters, use `GET api/2.0/people/filter`.
     * @summary Filter users in brief
     * @param {PeopleSearchApiGetSimpleByFilterRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getSimpleByFilter(requestParameters: PeopleSearchApiGetSimpleByFilterRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getSimpleByFilter(requestParameters.employeeStatus, requestParameters.groupId, requestParameters.activationStatus, requestParameters.employeeType, requestParameters.employeeTypes, requestParameters.isAdministrator, requestParameters.payments, requestParameters.accountLoginType, requestParameters.quotaFilter, requestParameters.withoutGroup, requestParameters.excludeGroup, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portal accounts that match a search, with whether each one has access to the file. Any signed-in user  with read access to the file can call it, except a guest. Other callers get 403. If no file has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. Only a caller with the right to change the access learns who has access. For  other callers, `shared` is always false, and `includeShared` returns an empty list with a total of 0. For them,  `excludeShared` removes no account. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. If the user learns who has access, accounts with their own  record that gives access also count. A record on a parent folder counts too. For another account, a user gets only  the id, names, email, avatars, type flags, status, and `shared`. Only a DocSpace admin can filter by the  `inviterId` of another account. For other callers, the call ignores such an `inviterId`. If `count` is out of  range, the call returns 400. To search users and groups together, use `GET api/2.0/accounts/file/{id}/search`.
     * @summary Search users for a file
     * @param {PeopleSearchApiGetUsersWithFilesSharedRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getUsersWithFilesShared(requestParameters: PeopleSearchApiGetUsersWithFilesSharedRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getUsersWithFilesShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portal accounts that match a search, with whether each one has access to the folder. Any signed-in  user with read access to the folder can call it, except a guest. Other callers get 403. If no folder has the ID,  the call returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the  other filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it  returns only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each  profile shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it,  and `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With  `area` set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an  account with a record that denies access. Only a caller with the right to change the access learns who has access.  A member of a room also learns it if the folder is that room. For other callers, `shared` is always false, and  `includeShared` returns an empty list with a total of 0. For them, `excludeShared` removes no account. A user sees  only the accounts they work with. These are the owners and members of the user\'s rooms, directly or through a  group. If the user learns who has access, accounts with their own record that gives access also count. A record on  a parent folder counts too. For another account, a user gets only the id, names, email, avatars, type flags,  status, and `shared`. Only a DocSpace admin can filter by the `inviterId` of another account. For other callers,  the call ignores such an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups  together, use `GET api/2.0/accounts/folder/{id}/search`.
     * @summary Search users for a folder
     * @param {PeopleSearchApiGetUsersWithFoldersSharedRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getUsersWithFoldersShared(requestParameters: PeopleSearchApiGetUsersWithFoldersSharedRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getUsersWithFoldersShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the portal accounts that match a search, with whether each one has access to the room. Any signed-in user  with read access to the room can call it, except a guest. Other callers get 403. If no room has the ID, the call  returns 404. The call is read-only. If `filterValue` is empty, it returns every account that matches the other  filters. With `excludeShared`, the call returns only accounts without access. With `includeShared`, it returns  only accounts with access. If both are set, `excludeShared` wins. Without them, the `shared` field of each profile  shows the access. The call does not sort the list. The `count` and `startIndex` parameters page over it, and  `total` counts all matches. A caller who is not a DocSpace admin sees only the guests related to them. With `area`  set to `All`, they also see guests with access. The `shared` field is also true for the owner and for an account  with a record that denies access. A user sees only the accounts they work with. These are the owners and members  of the user\'s rooms, directly or through a group. Accounts with their own record on the room that gives access  also count. For another account, a user gets only the id, names, email, avatars, type flags, status, and `shared`.  Only a DocSpace admin can filter by the `inviterId` of another account. For other callers, the call ignores such  an `inviterId`. If `count` is out of range, the call returns 400. To search users and groups together, use `GET  api/2.0/accounts/room/{id}/search`.
     * @summary Search users for a room
     * @param {PeopleSearchApiGetUsersWithRoomSharedRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public getUsersWithRoomShared(requestParameters: PeopleSearchApiGetUsersWithRoomSharedRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).getUsersWithRoomShared(requestParameters.id, requestParameters.employeeStatus, requestParameters.activationStatus, requestParameters.excludeShared, requestParameters.includeShared, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.employeeTypes, requestParameters.count, requestParameters.startIndex, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a page of the accounts that match all the given filters, with full profiles. Requires a room admin, a  DocSpace admin, or an admin of the People module. Other callers get 403. A DocSpace admin sees more accounts  than a room admin. The call is read-only and works on an unpaid portal. The response has the total number of  matches. If `count` is out of range, the call returns 400. If both are set, `employeeType` wins over  `employeeTypes`. With `withoutGroup`, the call ignores `groupId`. The `area` filter cancels the type filters  that contradict it. For short profiles with the same filters, use `GET api/2.0/people/simple/filter`.
     * @summary Filter users in detail
     * @param {PeopleSearchApiSearchUsersByExtendedFilterRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public searchUsersByExtendedFilter(requestParameters: PeopleSearchApiSearchUsersByExtendedFilterRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).searchUsersByExtendedFilter(requestParameters.employeeStatus, requestParameters.groupId, requestParameters.activationStatus, requestParameters.employeeType, requestParameters.employeeTypes, requestParameters.isAdministrator, requestParameters.payments, requestParameters.accountLoginType, requestParameters.quotaFilter, requestParameters.withoutGroup, requestParameters.excludeGroup, requestParameters.invitedByMe, requestParameters.inviterId, requestParameters.area, requestParameters.count, requestParameters.startIndex, requestParameters.sortBy, requestParameters.sortOrder, requestParameters.filterSeparator, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Searches the active accounts of the portal by the term in `query`. Requires a DocSpace admin. Other callers get  403, including a room admin. The call skips pending and disabled accounts. The call is read-only. It returns all  matches with full profiles, without paging or a total. It has no group filter. To filter by group, use  `GET api/2.0/people/@search/{query}`. To search in all states, use `GET api/2.0/people/filter`.
     * @summary Search users by query
     * @param {PeopleSearchApiSearchUsersByQueryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public searchUsersByQuery(requestParameters: PeopleSearchApiSearchUsersByQueryRequest = {}, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).searchUsersByQuery(requestParameters.query, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Searches the accounts with the status from the route. The term in `query` must be in the name, user name, email,  or contacts. Requires a DocSpace admin. Other callers get 403, including a room admin. The call is read-only. It  matches the term as a substring and ignores case. If `query` is missing, the call returns 400. With `filterBy`  set to `group`, `filterValue` is a group ID. The call then keeps only the members of that group. If it is not a  group ID, the call returns 400. The list has no paging, no total, and no fixed order. For a page with a total,  use `GET api/2.0/people/filter`.
     * @summary Search users by status filter
     * @param {PeopleSearchApiSearchUsersByStatusRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PeopleSearchApi
     */
    public searchUsersByStatus(requestParameters: PeopleSearchApiSearchUsersByStatusRequest, options?: RawAxiosRequestConfig) {
        return PeopleSearchApiFp(this.configuration).searchUsersByStatus(requestParameters.status, requestParameters.query, requestParameters.filterBy, requestParameters.filterValue, options).then((request) => request(this.axios, this.basePath));
    }
}

/**
 * @export
 */
export const GetSimpleByFilterEmployeeTypesEnum = {
    All: 0,
    RoomAdmin: 1,
    Guest: 2,
    DocSpaceAdmin: 3,
    User: 4
} as const;
export type GetSimpleByFilterEmployeeTypesEnum = typeof GetSimpleByFilterEmployeeTypesEnum[keyof typeof GetSimpleByFilterEmployeeTypesEnum];
/**
 * @export
 */
export const SearchUsersByExtendedFilterEmployeeTypesEnum = {
    All: 0,
    RoomAdmin: 1,
    Guest: 2,
    DocSpaceAdmin: 3,
    User: 4
} as const;
export type SearchUsersByExtendedFilterEmployeeTypesEnum = typeof SearchUsersByExtendedFilterEmployeeTypesEnum[keyof typeof SearchUsersByExtendedFilterEmployeeTypesEnum];
