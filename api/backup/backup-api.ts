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
import type { BackupHistoryRecordArrayWrapper } from '../../models';
// @ts-ignore
import type { BackupProgressWrapper } from '../../models';
// @ts-ignore
import type { BackupServiceStateWrapper } from '../../models';
// @ts-ignore
import type { BackupsCountResultWrapper } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { CreateBackupScheduleRequestDto } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { Int32Wrapper } from '../../models';
// @ts-ignore
import type { ScheduleWrapper } from '../../models';
// @ts-ignore
import type { StartBackupRequestDto } from '../../models';
// @ts-ignore
import type { StartBackupRestoreRequestDto } from '../../models';
/**
 * BackupApi - axios parameter creator
 * @export
 */
export const BackupApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Cancels the backup job of the portal and removes it from the queue. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes  data. It returns `true` if it removed a job and `false` if there was none. A repeated call returns  `false`. After this call, `GET api/2.0/backup/getbackupprogress` returns no job, not a job with the  `Canceled` status. The call cannot cancel a restore.
         * @summary Cancel the running backup
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for cancelBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/cancel-backup/
         */
        cancelBackup: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/cancelbackup`;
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
         * Creates the backup schedule of the portal, or replaces the current one. A portal has at most one  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data. You can repeat it with the same body. It returns `true`. If the free backups of the month  are spent and the paid service is off, the scheduler deletes the schedule. It then sends a notice that  the scheduled backup failed. The call returns 400 if `cronParams` is missing or a value is out of range.  A weekly or monthly schedule without `day` also returns 400. It also returns 400 if `storageParams` has  no key that the storage needs, or repeats a key. An item of `storageParams` without a key or a value also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. It also  returns 400 for an unknown `module` or a `Documents` folder ID that is not a number. If the target folder does not exist,  the call returns 404.  It returns 403 if you cannot create files in the folder. The root folders of rooms, the archive, and  room templates also return 403. If the plan has no free backups and the paid backup service is off, the  call returns 402. It also returns 402 if the portal subscription has expired or is not paid.
         * @summary Create the backup schedule
         * @param {CreateBackupScheduleRequestDto} [createBackupScheduleRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-backup-schedule/
         */
        createBackupSchedule: async (createBackupScheduleRequestDto?: CreateBackupScheduleRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/createbackupschedule`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createBackupScheduleRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes a backup. The call first deletes its history record, then its archive in the storage. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. For a server-wide backup, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. It returns `true` even if it deletes nothing, for example for a  backup of another portal or a repeated call. If the call cannot reach the storage, the archive stays  there without a record. To check what is left, use `GET api/2.0/backup/getbackuphistory`. If no backup  ever had this ID, the call returns 404. If the portal subscription has expired or is not paid, the call  returns 402.
         * @summary Delete the backup
         * @param {string} id The ID of the backup to delete, taken from the route. It is the `id` of a record listed by  `GET api/2.0/backup/getbackuphistory`, which is also the `taskId` the backup was started with.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup/
         */
        deleteBackup: async (id: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('deleteBackup', 'id', id)

            const localVarPath = `/api/2.0/backup/deletebackup/{id}`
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
         * Deletes all backups of the portal, both the history records and the archives. The call keeps the backup  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. If an archive fails to delete, the call goes on, and the archive  stays in the storage without a record. It always returns `true`, so you can repeat it. To check what is  left, use `GET api/2.0/backup/getbackuphistory`. If the portal subscription has expired or is not paid,  the call returns 402.
         * @summary Delete the backup history
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBackupHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup-history/
         */
        deleteBackupHistory: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/deletebackuphistory`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Deletes the backup schedule of the portal, so scheduled backups stop. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a  caller without the space access permission also gets 403. The call changes data. It always returns  `true`, even if there was no schedule, so you can repeat it. The call keeps the backups that the  schedule created. To delete them, use `DELETE api/2.0/backup/deletebackup/{id}`. If the portal  subscription has expired or is not paid, the call returns 402.
         * @summary Delete the backup schedule
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup-schedule/
         */
        deleteBackupSchedule: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/deletebackupschedule`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Returns the backups of the portal whose archive is still in its storage. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller  without the space access permission also gets 403. The call changes data. It deletes the record of each backup  whose archive is gone, in the Trash, or unreadable. It skips a backup only when its storage cannot be opened,  and keeps its record. You can repeat the call. The list has no set order, so sort it by `createdOn`. If the  portal subscription has expired or is not paid, the call returns 402.
         * @summary Get the backup history
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-history/
         */
        getBackupHistory: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getbackuphistory`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Returns the state of the backup job of the portal. A portal has at most one backup job. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. This is  the call to poll after `POST api/2.0/backup/startbackup`. Repeat it until `isCompleted` is true. If  there is no job, the call returns 200 without the `response` field.
         * @summary Get the backup progress
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-progress/
         */
        getBackupProgress: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getbackupprogress`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Returns the backup schedule of the portal. A portal has at most one schedule. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. If no  schedule is set, the call returns 200 without the `response` field. If the portal subscription has  expired or is not paid, the call returns 402. To set the schedule, use  `POST api/2.0/backup/createbackupschedule`.
         * @summary Get the backup schedule
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-schedule/
         */
        getBackupSchedule: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getbackupschedule`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Returns how many free backups the portal created in a period, or paid ones if `paid` is true. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. With no parameters, it returns the count that the free monthly allowance  is checked against. The count includes deleted backups. To list the stored backups, use  `GET api/2.0/backup/getbackuphistory`. The call returns 400 if `from` is later than `to` or a value  cannot be parsed.
         * @summary Get the number of backups
         * @param {string} [from] The start of the period, in UTC and inclusive. It defaults to the first day of the current calendar  month at 00:00 UTC, and it has to be no later than `to`.
         * @param {string} [to] The end of the period, in UTC and inclusive. It defaults to the moment of the call.
         * @param {boolean} [paid] Counts the backups charged to the portal wallet when true, and the ones covered by the free monthly  allowance when false, which is the default. It is read only by  `GET api/2.0/backup/getbackupscount` and is ignored by  `GET api/2.0/backup/getbackupscountbypaid`, which always reports both.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupsCount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-count/
         */
        getBackupsCount: async (from?: string, to?: string, paid?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getbackupscount`;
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

            if (from !== undefined) {
                localVarQueryParameter['from'] = (from as any instanceof Date) ?
                    (from as any).toISOString() :
                    from;
            }

            if (to !== undefined) {
                localVarQueryParameter['to'] = (to as any instanceof Date) ?
                    (to as any).toISOString() :
                    to;
            }

            if (paid !== undefined) {
                localVarQueryParameter['paid'] = paid;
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
         * Returns the number of free and of paid backups that the portal created in a period. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  The call is read-only. It ignores `paid` and always returns both numbers. The counts include deleted  backups. The call returns 400 if `from` is later than `to` or a value cannot be parsed.
         * @summary Get free and paid backup counts
         * @param {string} [from] The start of the period, in UTC and inclusive. It defaults to the first day of the current calendar  month at 00:00 UTC, and it has to be no later than `to`.
         * @param {string} [to] The end of the period, in UTC and inclusive. It defaults to the moment of the call.
         * @param {boolean} [paid] Counts the backups charged to the portal wallet when true, and the ones covered by the free monthly  allowance when false, which is the default. It is read only by  `GET api/2.0/backup/getbackupscount` and is ignored by  `GET api/2.0/backup/getbackupscountbypaid`, which always reports both.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupsCounts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-counts/
         */
        getBackupsCounts: async (from?: string, to?: string, paid?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getbackupscountbypaid`;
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

            if (from !== undefined) {
                localVarQueryParameter['from'] = (from as any instanceof Date) ?
                    (from as any).toISOString() :
                    from;
            }

            if (to !== undefined) {
                localVarQueryParameter['to'] = (to as any instanceof Date) ?
                    (to as any).toISOString() :
                    to;
            }

            if (paid !== undefined) {
                localVarQueryParameter['paid'] = paid;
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
         * Returns whether the paid backup service is on for the portal. While it is on, the portal wallet pays for  backups beyond the free monthly allowance. This is a wallet setting, not whether the backup service  works. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. When `POST api/2.0/backup/startbackup` charges a backup to  the wallet, the portal turns the service on. While the service is off,  `POST api/2.0/backup/createbackupschedule` returns 402 on a plan without free backups. The scheduler  then also deletes the schedule after the free backups of the month are spent.
         * @summary Check whether backups are enabled
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupsServiceState operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-service-state/
         */
        getBackupsServiceState: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getservicestate`;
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
         * Returns the state of the restore job of the portal. Anyone can call it without signing in. It also works  while the portal is being restored and other calls are refused. The call is read-only. This is the call  to poll after `POST api/2.0/backup/startrestore`. Repeat it until `isCompleted` is true. Without `dump`,  the call returns any restore job of the portal, including a server-wide one. If there is no job, the  call returns 200 without the `response` field.
         * @summary Get the restoring progress
         * @param {boolean} [dump] Which restoring job to look for, read as three states rather than as a flag: leave it out for  whichever job concerns this portal, including a server-wide one, send false for the job of this  portal alone, and send true for the server-wide job. On a portal that is not a standalone  installation the value is forced to false.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRestoreProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-restore-progress/
         */
        getRestoreProgress: async (dump?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/getrestoreprogress`;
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

            if (dump !== undefined) {
                localVarQueryParameter['dump'] = dump;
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
         * Starts a backup of the portal and returns the queued job. Requires the EditPortalSettings permission, which the  portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller without the space access  permission also gets 403. The call queues work. To follow the job, poll `GET api/2.0/backup/getbackupprogress`  until `isCompleted` is true. Do not repeat it while a backup runs. A repeat returns the running job. But after  the free backups of the month, it opens another payment session in the wallet. Once the job ends, a repeated  call makes another backup. After the portal spends its free backups of the month, the call charges each backup  to the portal wallet. It then also turns on the paid backup service. If the wallet cannot pay for the backup,  the call returns 402. It also returns 402 if a spending limit of the caller refuses the charge. It also  returns 402 for a `Documents` backup if the portal is over its storage quota. The  call returns 400 if `folderId` is missing or does not match `storageType`. It also returns 400 if an item of  `storageParams` has no key or value, or repeats a key. If `Local` storage has no `filePath`, the call also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. If the target  folder does not exist, the call returns 404. It returns 403 if you cannot create files in the folder. The root  folders of rooms, the archive, and room templates also return 403.
         * @summary Start the backup
         * @param {StartBackupRequestDto} [startBackupRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-backup/
         */
        startBackup: async (startBackupRequestDto?: StartBackupRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/startbackup`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(startBackupRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts restoring the portal from a backup and returns the queued job. The restore replaces the current  data of the portal. The source is a backup from the history, or a file in `storageParams` if `backupId`  is not a GUID. An all-zero `backupId` selects no backup, so the job fails. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call queues work and  cannot be undone. While the restore runs, most API calls return 403. To follow the job, poll  `GET api/2.0/backup/getrestoreprogress` until `isCompleted` is true. You cannot cancel a restore  through the API. A repeated call during the restore returns 403 or the running job. After the restore ends, a  repeated call restores the portal again. If the plan does not allow restoring, the call returns 402. The call  returns 400 if `backupId` is missing, or it is not a GUID and `storageParams` has no `filePath`. It also returns  400 if an item of `storageParams` has no key or value, or repeats a key. The call returns 404 if the backup, the  file, or its folder does not exist. For `Local` storage, a missing uploaded archive also returns 404. It returns  403 if you cannot create files in the folder of the backup file.
         * @summary Start the restoring process
         * @param {StartBackupRestoreRequestDto} [startBackupRestoreRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startBackupRestore operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-backup-restore/
         */
        startBackupRestore: async (startBackupRestoreRequestDto?: StartBackupRestoreRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/backup/startrestore`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(startBackupRestoreRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * BackupApi - functional programming interface
 * @export
 */
export const BackupApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = BackupApiAxiosParamCreator(configuration)
    return {
        /**
         * Cancels the backup job of the portal and removes it from the queue. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes  data. It returns `true` if it removed a job and `false` if there was none. A repeated call returns  `false`. After this call, `GET api/2.0/backup/getbackupprogress` returns no job, not a job with the  `Canceled` status. The call cannot cancel a restore.
         * @summary Cancel the running backup
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for cancelBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/cancel-backup/
         */
        async cancelBackup(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.cancelBackup(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.cancelBackup']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates the backup schedule of the portal, or replaces the current one. A portal has at most one  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data. You can repeat it with the same body. It returns `true`. If the free backups of the month  are spent and the paid service is off, the scheduler deletes the schedule. It then sends a notice that  the scheduled backup failed. The call returns 400 if `cronParams` is missing or a value is out of range.  A weekly or monthly schedule without `day` also returns 400. It also returns 400 if `storageParams` has  no key that the storage needs, or repeats a key. An item of `storageParams` without a key or a value also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. It also  returns 400 for an unknown `module` or a `Documents` folder ID that is not a number. If the target folder does not exist,  the call returns 404.  It returns 403 if you cannot create files in the folder. The root folders of rooms, the archive, and  room templates also return 403. If the plan has no free backups and the paid backup service is off, the  call returns 402. It also returns 402 if the portal subscription has expired or is not paid.
         * @summary Create the backup schedule
         * @param {CreateBackupScheduleRequestDto} [createBackupScheduleRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-backup-schedule/
         */
        async createBackupSchedule(createBackupScheduleRequestDto?: CreateBackupScheduleRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createBackupSchedule(createBackupScheduleRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.createBackupSchedule']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a backup. The call first deletes its history record, then its archive in the storage. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. For a server-wide backup, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. It returns `true` even if it deletes nothing, for example for a  backup of another portal or a repeated call. If the call cannot reach the storage, the archive stays  there without a record. To check what is left, use `GET api/2.0/backup/getbackuphistory`. If no backup  ever had this ID, the call returns 404. If the portal subscription has expired or is not paid, the call  returns 402.
         * @summary Delete the backup
         * @param {string} id The ID of the backup to delete, taken from the route. It is the `id` of a record listed by  `GET api/2.0/backup/getbackuphistory`, which is also the `taskId` the backup was started with.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup/
         */
        async deleteBackup(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteBackup(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.deleteBackup']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes all backups of the portal, both the history records and the archives. The call keeps the backup  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. If an archive fails to delete, the call goes on, and the archive  stays in the storage without a record. It always returns `true`, so you can repeat it. To check what is  left, use `GET api/2.0/backup/getbackuphistory`. If the portal subscription has expired or is not paid,  the call returns 402.
         * @summary Delete the backup history
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBackupHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup-history/
         */
        async deleteBackupHistory(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteBackupHistory(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.deleteBackupHistory']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the backup schedule of the portal, so scheduled backups stop. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a  caller without the space access permission also gets 403. The call changes data. It always returns  `true`, even if there was no schedule, so you can repeat it. The call keeps the backups that the  schedule created. To delete them, use `DELETE api/2.0/backup/deletebackup/{id}`. If the portal  subscription has expired or is not paid, the call returns 402.
         * @summary Delete the backup schedule
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup-schedule/
         */
        async deleteBackupSchedule(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteBackupSchedule(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.deleteBackupSchedule']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the backups of the portal whose archive is still in its storage. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller  without the space access permission also gets 403. The call changes data. It deletes the record of each backup  whose archive is gone, in the Trash, or unreadable. It skips a backup only when its storage cannot be opened,  and keeps its record. You can repeat the call. The list has no set order, so sort it by `createdOn`. If the  portal subscription has expired or is not paid, the call returns 402.
         * @summary Get the backup history
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-history/
         */
        async getBackupHistory(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupHistoryRecordArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupHistory(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getBackupHistory']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the backup job of the portal. A portal has at most one backup job. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. This is  the call to poll after `POST api/2.0/backup/startbackup`. Repeat it until `isCompleted` is true. If  there is no job, the call returns 200 without the `response` field.
         * @summary Get the backup progress
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-progress/
         */
        async getBackupProgress(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupProgressWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupProgress(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getBackupProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the backup schedule of the portal. A portal has at most one schedule. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. If no  schedule is set, the call returns 200 without the `response` field. If the portal subscription has  expired or is not paid, the call returns 402. To set the schedule, use  `POST api/2.0/backup/createbackupschedule`.
         * @summary Get the backup schedule
         * @param {boolean} [dump] Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-schedule/
         */
        async getBackupSchedule(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ScheduleWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupSchedule(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getBackupSchedule']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns how many free backups the portal created in a period, or paid ones if `paid` is true. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. With no parameters, it returns the count that the free monthly allowance  is checked against. The count includes deleted backups. To list the stored backups, use  `GET api/2.0/backup/getbackuphistory`. The call returns 400 if `from` is later than `to` or a value  cannot be parsed.
         * @summary Get the number of backups
         * @param {string} [from] The start of the period, in UTC and inclusive. It defaults to the first day of the current calendar  month at 00:00 UTC, and it has to be no later than `to`.
         * @param {string} [to] The end of the period, in UTC and inclusive. It defaults to the moment of the call.
         * @param {boolean} [paid] Counts the backups charged to the portal wallet when true, and the ones covered by the free monthly  allowance when false, which is the default. It is read only by  `GET api/2.0/backup/getbackupscount` and is ignored by  `GET api/2.0/backup/getbackupscountbypaid`, which always reports both.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupsCount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-count/
         */
        async getBackupsCount(from?: string, to?: string, paid?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Int32Wrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupsCount(from, to, paid, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getBackupsCount']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the number of free and of paid backups that the portal created in a period. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  The call is read-only. It ignores `paid` and always returns both numbers. The counts include deleted  backups. The call returns 400 if `from` is later than `to` or a value cannot be parsed.
         * @summary Get free and paid backup counts
         * @param {string} [from] The start of the period, in UTC and inclusive. It defaults to the first day of the current calendar  month at 00:00 UTC, and it has to be no later than `to`.
         * @param {string} [to] The end of the period, in UTC and inclusive. It defaults to the moment of the call.
         * @param {boolean} [paid] Counts the backups charged to the portal wallet when true, and the ones covered by the free monthly  allowance when false, which is the default. It is read only by  `GET api/2.0/backup/getbackupscount` and is ignored by  `GET api/2.0/backup/getbackupscountbypaid`, which always reports both.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupsCounts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-counts/
         */
        async getBackupsCounts(from?: string, to?: string, paid?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupsCountResultWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupsCounts(from, to, paid, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getBackupsCounts']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the paid backup service is on for the portal. While it is on, the portal wallet pays for  backups beyond the free monthly allowance. This is a wallet setting, not whether the backup service  works. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. When `POST api/2.0/backup/startbackup` charges a backup to  the wallet, the portal turns the service on. While the service is off,  `POST api/2.0/backup/createbackupschedule` returns 402 on a plan without free backups. The scheduler  then also deletes the schedule after the free backups of the month are spent.
         * @summary Check whether backups are enabled
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getBackupsServiceState operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-service-state/
         */
        async getBackupsServiceState(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupServiceStateWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getBackupsServiceState(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getBackupsServiceState']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the restore job of the portal. Anyone can call it without signing in. It also works  while the portal is being restored and other calls are refused. The call is read-only. This is the call  to poll after `POST api/2.0/backup/startrestore`. Repeat it until `isCompleted` is true. Without `dump`,  the call returns any restore job of the portal, including a server-wide one. If there is no job, the  call returns 200 without the `response` field.
         * @summary Get the restoring progress
         * @param {boolean} [dump] Which restoring job to look for, read as three states rather than as a flag: leave it out for  whichever job concerns this portal, including a server-wide one, send false for the job of this  portal alone, and send true for the server-wide job. On a portal that is not a standalone  installation the value is forced to false.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRestoreProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-restore-progress/
         */
        async getRestoreProgress(dump?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupProgressWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRestoreProgress(dump, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.getRestoreProgress']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a backup of the portal and returns the queued job. Requires the EditPortalSettings permission, which the  portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller without the space access  permission also gets 403. The call queues work. To follow the job, poll `GET api/2.0/backup/getbackupprogress`  until `isCompleted` is true. Do not repeat it while a backup runs. A repeat returns the running job. But after  the free backups of the month, it opens another payment session in the wallet. Once the job ends, a repeated  call makes another backup. After the portal spends its free backups of the month, the call charges each backup  to the portal wallet. It then also turns on the paid backup service. If the wallet cannot pay for the backup,  the call returns 402. It also returns 402 if a spending limit of the caller refuses the charge. It also  returns 402 for a `Documents` backup if the portal is over its storage quota. The  call returns 400 if `folderId` is missing or does not match `storageType`. It also returns 400 if an item of  `storageParams` has no key or value, or repeats a key. If `Local` storage has no `filePath`, the call also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. If the target  folder does not exist, the call returns 404. It returns 403 if you cannot create files in the folder. The root  folders of rooms, the archive, and room templates also return 403.
         * @summary Start the backup
         * @param {StartBackupRequestDto} [startBackupRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-backup/
         */
        async startBackup(startBackupRequestDto?: StartBackupRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupProgressWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startBackup(startBackupRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.startBackup']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts restoring the portal from a backup and returns the queued job. The restore replaces the current  data of the portal. The source is a backup from the history, or a file in `storageParams` if `backupId`  is not a GUID. An all-zero `backupId` selects no backup, so the job fails. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call queues work and  cannot be undone. While the restore runs, most API calls return 403. To follow the job, poll  `GET api/2.0/backup/getrestoreprogress` until `isCompleted` is true. You cannot cancel a restore  through the API. A repeated call during the restore returns 403 or the running job. After the restore ends, a  repeated call restores the portal again. If the plan does not allow restoring, the call returns 402. The call  returns 400 if `backupId` is missing, or it is not a GUID and `storageParams` has no `filePath`. It also returns  400 if an item of `storageParams` has no key or value, or repeats a key. The call returns 404 if the backup, the  file, or its folder does not exist. For `Local` storage, a missing uploaded archive also returns 404. It returns  403 if you cannot create files in the folder of the backup file.
         * @summary Start the restoring process
         * @param {StartBackupRestoreRequestDto} [startBackupRestoreRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startBackupRestore operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-backup-restore/
         */
        async startBackupRestore(startBackupRestoreRequestDto?: StartBackupRestoreRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BackupProgressWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startBackupRestore(startBackupRestoreRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['BackupApi.startBackupRestore']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * BackupApi - factory interface
 * @export
 */
export const BackupApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = BackupApiFp(configuration)
    return {
        /**
         * Cancels the backup job of the portal and removes it from the queue. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes  data. It returns `true` if it removed a job and `false` if there was none. A repeated call returns  `false`. After this call, `GET api/2.0/backup/getbackupprogress` returns no job, not a job with the  `Canceled` status. The call cannot cancel a restore.
         * @summary Cancel the running backup
         * @param {*} [options] Override http request option.
         * REST API Reference for cancelBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/cancel-backup/
         * @throws {RequiredError}
         */
        cancelBackup(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.cancelBackup(options).then((request) => request(axios, basePath));
        },
        /**
         * Creates the backup schedule of the portal, or replaces the current one. A portal has at most one  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data. You can repeat it with the same body. It returns `true`. If the free backups of the month  are spent and the paid service is off, the scheduler deletes the schedule. It then sends a notice that  the scheduled backup failed. The call returns 400 if `cronParams` is missing or a value is out of range.  A weekly or monthly schedule without `day` also returns 400. It also returns 400 if `storageParams` has  no key that the storage needs, or repeats a key. An item of `storageParams` without a key or a value also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. It also  returns 400 for an unknown `module` or a `Documents` folder ID that is not a number. If the target folder does not exist,  the call returns 404.  It returns 403 if you cannot create files in the folder. The root folders of rooms, the archive, and  room templates also return 403. If the plan has no free backups and the paid backup service is off, the  call returns 402. It also returns 402 if the portal subscription has expired or is not paid.
         * @summary Create the backup schedule
         * @param {BackupApiCreateBackupScheduleRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-backup-schedule/
         * @throws {RequiredError}
         */
        createBackupSchedule(requestParameters: BackupApiCreateBackupScheduleRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.createBackupSchedule(requestParameters.createBackupScheduleRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a backup. The call first deletes its history record, then its archive in the storage. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. For a server-wide backup, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. It returns `true` even if it deletes nothing, for example for a  backup of another portal or a repeated call. If the call cannot reach the storage, the archive stays  there without a record. To check what is left, use `GET api/2.0/backup/getbackuphistory`. If no backup  ever had this ID, the call returns 404. If the portal subscription has expired or is not paid, the call  returns 402.
         * @summary Delete the backup
         * @param {BackupApiDeleteBackupRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup/
         * @throws {RequiredError}
         */
        deleteBackup(requestParameters: BackupApiDeleteBackupRequest, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.deleteBackup(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes all backups of the portal, both the history records and the archives. The call keeps the backup  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. If an archive fails to delete, the call goes on, and the archive  stays in the storage without a record. It always returns `true`, so you can repeat it. To check what is  left, use `GET api/2.0/backup/getbackuphistory`. If the portal subscription has expired or is not paid,  the call returns 402.
         * @summary Delete the backup history
         * @param {BackupApiDeleteBackupHistoryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteBackupHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup-history/
         * @throws {RequiredError}
         */
        deleteBackupHistory(requestParameters: BackupApiDeleteBackupHistoryRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.deleteBackupHistory(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the backup schedule of the portal, so scheduled backups stop. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a  caller without the space access permission also gets 403. The call changes data. It always returns  `true`, even if there was no schedule, so you can repeat it. The call keeps the backups that the  schedule created. To delete them, use `DELETE api/2.0/backup/deletebackup/{id}`. If the portal  subscription has expired or is not paid, the call returns 402.
         * @summary Delete the backup schedule
         * @param {BackupApiDeleteBackupScheduleRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-backup-schedule/
         * @throws {RequiredError}
         */
        deleteBackupSchedule(requestParameters: BackupApiDeleteBackupScheduleRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.deleteBackupSchedule(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the backups of the portal whose archive is still in its storage. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller  without the space access permission also gets 403. The call changes data. It deletes the record of each backup  whose archive is gone, in the Trash, or unreadable. It skips a backup only when its storage cannot be opened,  and keeps its record. You can repeat the call. The list has no set order, so sort it by `createdOn`. If the  portal subscription has expired or is not paid, the call returns 402.
         * @summary Get the backup history
         * @param {BackupApiGetBackupHistoryRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupHistory operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-history/
         * @throws {RequiredError}
         */
        getBackupHistory(requestParameters: BackupApiGetBackupHistoryRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BackupHistoryRecordArrayWrapper> {
            return localVarFp.getBackupHistory(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the backup job of the portal. A portal has at most one backup job. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. This is  the call to poll after `POST api/2.0/backup/startbackup`. Repeat it until `isCompleted` is true. If  there is no job, the call returns 200 without the `response` field.
         * @summary Get the backup progress
         * @param {BackupApiGetBackupProgressRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-progress/
         * @throws {RequiredError}
         */
        getBackupProgress(requestParameters: BackupApiGetBackupProgressRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BackupProgressWrapper> {
            return localVarFp.getBackupProgress(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the backup schedule of the portal. A portal has at most one schedule. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. If no  schedule is set, the call returns 200 without the `response` field. If the portal subscription has  expired or is not paid, the call returns 402. To set the schedule, use  `POST api/2.0/backup/createbackupschedule`.
         * @summary Get the backup schedule
         * @param {BackupApiGetBackupScheduleRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupSchedule operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backup-schedule/
         * @throws {RequiredError}
         */
        getBackupSchedule(requestParameters: BackupApiGetBackupScheduleRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ScheduleWrapper> {
            return localVarFp.getBackupSchedule(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns how many free backups the portal created in a period, or paid ones if `paid` is true. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. With no parameters, it returns the count that the free monthly allowance  is checked against. The count includes deleted backups. To list the stored backups, use  `GET api/2.0/backup/getbackuphistory`. The call returns 400 if `from` is later than `to` or a value  cannot be parsed.
         * @summary Get the number of backups
         * @param {BackupApiGetBackupsCountRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupsCount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-count/
         * @throws {RequiredError}
         */
        getBackupsCount(requestParameters: BackupApiGetBackupsCountRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<Int32Wrapper> {
            return localVarFp.getBackupsCount(requestParameters.from, requestParameters.to, requestParameters.paid, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the number of free and of paid backups that the portal created in a period. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  The call is read-only. It ignores `paid` and always returns both numbers. The counts include deleted  backups. The call returns 400 if `from` is later than `to` or a value cannot be parsed.
         * @summary Get free and paid backup counts
         * @param {BackupApiGetBackupsCountsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupsCounts operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-counts/
         * @throws {RequiredError}
         */
        getBackupsCounts(requestParameters: BackupApiGetBackupsCountsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BackupsCountResultWrapper> {
            return localVarFp.getBackupsCounts(requestParameters.from, requestParameters.to, requestParameters.paid, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the paid backup service is on for the portal. While it is on, the portal wallet pays for  backups beyond the free monthly allowance. This is a wallet setting, not whether the backup service  works. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. When `POST api/2.0/backup/startbackup` charges a backup to  the wallet, the portal turns the service on. While the service is off,  `POST api/2.0/backup/createbackupschedule` returns 402 on a plan without free backups. The scheduler  then also deletes the schedule after the free backups of the month are spent.
         * @summary Check whether backups are enabled
         * @param {*} [options] Override http request option.
         * REST API Reference for getBackupsServiceState operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-backups-service-state/
         * @throws {RequiredError}
         */
        getBackupsServiceState(options?: RawAxiosRequestConfig): AxiosPromise<BackupServiceStateWrapper> {
            return localVarFp.getBackupsServiceState(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the restore job of the portal. Anyone can call it without signing in. It also works  while the portal is being restored and other calls are refused. The call is read-only. This is the call  to poll after `POST api/2.0/backup/startrestore`. Repeat it until `isCompleted` is true. Without `dump`,  the call returns any restore job of the portal, including a server-wide one. If there is no job, the  call returns 200 without the `response` field.
         * @summary Get the restoring progress
         * @param {BackupApiGetRestoreProgressRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getRestoreProgress operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-restore-progress/
         * @throws {RequiredError}
         */
        getRestoreProgress(requestParameters: BackupApiGetRestoreProgressRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BackupProgressWrapper> {
            return localVarFp.getRestoreProgress(requestParameters.dump, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a backup of the portal and returns the queued job. Requires the EditPortalSettings permission, which the  portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller without the space access  permission also gets 403. The call queues work. To follow the job, poll `GET api/2.0/backup/getbackupprogress`  until `isCompleted` is true. Do not repeat it while a backup runs. A repeat returns the running job. But after  the free backups of the month, it opens another payment session in the wallet. Once the job ends, a repeated  call makes another backup. After the portal spends its free backups of the month, the call charges each backup  to the portal wallet. It then also turns on the paid backup service. If the wallet cannot pay for the backup,  the call returns 402. It also returns 402 if a spending limit of the caller refuses the charge. It also  returns 402 for a `Documents` backup if the portal is over its storage quota. The  call returns 400 if `folderId` is missing or does not match `storageType`. It also returns 400 if an item of  `storageParams` has no key or value, or repeats a key. If `Local` storage has no `filePath`, the call also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. If the target  folder does not exist, the call returns 404. It returns 403 if you cannot create files in the folder. The root  folders of rooms, the archive, and room templates also return 403.
         * @summary Start the backup
         * @param {BackupApiStartBackupRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startBackup operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-backup/
         * @throws {RequiredError}
         */
        startBackup(requestParameters: BackupApiStartBackupRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BackupProgressWrapper> {
            return localVarFp.startBackup(requestParameters.startBackupRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts restoring the portal from a backup and returns the queued job. The restore replaces the current  data of the portal. The source is a backup from the history, or a file in `storageParams` if `backupId`  is not a GUID. An all-zero `backupId` selects no backup, so the job fails. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call queues work and  cannot be undone. While the restore runs, most API calls return 403. To follow the job, poll  `GET api/2.0/backup/getrestoreprogress` until `isCompleted` is true. You cannot cancel a restore  through the API. A repeated call during the restore returns 403 or the running job. After the restore ends, a  repeated call restores the portal again. If the plan does not allow restoring, the call returns 402. The call  returns 400 if `backupId` is missing, or it is not a GUID and `storageParams` has no `filePath`. It also returns  400 if an item of `storageParams` has no key or value, or repeats a key. The call returns 404 if the backup, the  file, or its folder does not exist. For `Local` storage, a missing uploaded archive also returns 404. It returns  403 if you cannot create files in the folder of the backup file.
         * @summary Start the restoring process
         * @param {BackupApiStartBackupRestoreRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startBackupRestore operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-backup-restore/
         * @throws {RequiredError}
         */
        startBackupRestore(requestParameters: BackupApiStartBackupRestoreRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BackupProgressWrapper> {
            return localVarFp.startBackupRestore(requestParameters.startBackupRestoreRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for createBackupSchedule operation in BackupApi.
 * @export
 * @interface BackupApiCreateBackupScheduleRequest
 */
export interface BackupApiCreateBackupScheduleRequest {
    /**
     * 
     * @type {CreateBackupScheduleRequestDto}
     * @memberof BackupApiCreateBackupSchedule
     */
    readonly createBackupScheduleRequestDto?: CreateBackupScheduleRequestDto
}

/**
 * Request parameters for deleteBackup operation in BackupApi.
 * @export
 * @interface BackupApiDeleteBackupRequest
 */
export interface BackupApiDeleteBackupRequest {
    /**
     * The ID of the backup to delete, taken from the route. It is the `id` of a record listed by  `GET api/2.0/backup/getbackuphistory`, which is also the `taskId` the backup was started with.
     * @type {string}
     * @memberof BackupApiDeleteBackup
     */
    readonly id: string
}

/**
 * Request parameters for deleteBackupHistory operation in BackupApi.
 * @export
 * @interface BackupApiDeleteBackupHistoryRequest
 */
export interface BackupApiDeleteBackupHistoryRequest {
    /**
     * Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
     * @type {boolean}
     * @memberof BackupApiDeleteBackupHistory
     */
    readonly dump?: boolean
}

/**
 * Request parameters for deleteBackupSchedule operation in BackupApi.
 * @export
 * @interface BackupApiDeleteBackupScheduleRequest
 */
export interface BackupApiDeleteBackupScheduleRequest {
    /**
     * Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
     * @type {boolean}
     * @memberof BackupApiDeleteBackupSchedule
     */
    readonly dump?: boolean
}

/**
 * Request parameters for getBackupHistory operation in BackupApi.
 * @export
 * @interface BackupApiGetBackupHistoryRequest
 */
export interface BackupApiGetBackupHistoryRequest {
    /**
     * Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
     * @type {boolean}
     * @memberof BackupApiGetBackupHistory
     */
    readonly dump?: boolean
}

/**
 * Request parameters for getBackupProgress operation in BackupApi.
 * @export
 * @interface BackupApiGetBackupProgressRequest
 */
export interface BackupApiGetBackupProgressRequest {
    /**
     * Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
     * @type {boolean}
     * @memberof BackupApiGetBackupProgress
     */
    readonly dump?: boolean
}

/**
 * Request parameters for getBackupSchedule operation in BackupApi.
 * @export
 * @interface BackupApiGetBackupScheduleRequest
 */
export interface BackupApiGetBackupScheduleRequest {
    /**
     * Applies the operation to the whole server rather than to the current portal, which requires the space  access permission and works on a standalone installation only. Server-wide backups and schedules are  kept apart from the ones of a portal, so the two values address different data.
     * @type {boolean}
     * @memberof BackupApiGetBackupSchedule
     */
    readonly dump?: boolean
}

/**
 * Request parameters for getBackupsCount operation in BackupApi.
 * @export
 * @interface BackupApiGetBackupsCountRequest
 */
export interface BackupApiGetBackupsCountRequest {
    /**
     * The start of the period, in UTC and inclusive. It defaults to the first day of the current calendar  month at 00:00 UTC, and it has to be no later than `to`.
     * @type {string}
     * @memberof BackupApiGetBackupsCount
     */
    readonly from?: string

    /**
     * The end of the period, in UTC and inclusive. It defaults to the moment of the call.
     * @type {string}
     * @memberof BackupApiGetBackupsCount
     */
    readonly to?: string

    /**
     * Counts the backups charged to the portal wallet when true, and the ones covered by the free monthly  allowance when false, which is the default. It is read only by  `GET api/2.0/backup/getbackupscount` and is ignored by  `GET api/2.0/backup/getbackupscountbypaid`, which always reports both.
     * @type {boolean}
     * @memberof BackupApiGetBackupsCount
     */
    readonly paid?: boolean
}

/**
 * Request parameters for getBackupsCounts operation in BackupApi.
 * @export
 * @interface BackupApiGetBackupsCountsRequest
 */
export interface BackupApiGetBackupsCountsRequest {
    /**
     * The start of the period, in UTC and inclusive. It defaults to the first day of the current calendar  month at 00:00 UTC, and it has to be no later than `to`.
     * @type {string}
     * @memberof BackupApiGetBackupsCounts
     */
    readonly from?: string

    /**
     * The end of the period, in UTC and inclusive. It defaults to the moment of the call.
     * @type {string}
     * @memberof BackupApiGetBackupsCounts
     */
    readonly to?: string

    /**
     * Counts the backups charged to the portal wallet when true, and the ones covered by the free monthly  allowance when false, which is the default. It is read only by  `GET api/2.0/backup/getbackupscount` and is ignored by  `GET api/2.0/backup/getbackupscountbypaid`, which always reports both.
     * @type {boolean}
     * @memberof BackupApiGetBackupsCounts
     */
    readonly paid?: boolean
}

/**
 * Request parameters for getRestoreProgress operation in BackupApi.
 * @export
 * @interface BackupApiGetRestoreProgressRequest
 */
export interface BackupApiGetRestoreProgressRequest {
    /**
     * Which restoring job to look for, read as three states rather than as a flag: leave it out for  whichever job concerns this portal, including a server-wide one, send false for the job of this  portal alone, and send true for the server-wide job. On a portal that is not a standalone  installation the value is forced to false.
     * @type {boolean}
     * @memberof BackupApiGetRestoreProgress
     */
    readonly dump?: boolean
}

/**
 * Request parameters for startBackup operation in BackupApi.
 * @export
 * @interface BackupApiStartBackupRequest
 */
export interface BackupApiStartBackupRequest {
    /**
     * 
     * @type {StartBackupRequestDto}
     * @memberof BackupApiStartBackup
     */
    readonly startBackupRequestDto?: StartBackupRequestDto
}

/**
 * Request parameters for startBackupRestore operation in BackupApi.
 * @export
 * @interface BackupApiStartBackupRestoreRequest
 */
export interface BackupApiStartBackupRestoreRequest {
    /**
     * 
     * @type {StartBackupRestoreRequestDto}
     * @memberof BackupApiStartBackupRestore
     */
    readonly startBackupRestoreRequestDto?: StartBackupRestoreRequestDto
}

/**
 * BackupApi - object-oriented interface
 * @export
 * @class BackupApi
 * @extends {BaseAPI}
 */
export class BackupApi extends BaseAPI {
    /**
     * Cancels the backup job of the portal and removes it from the queue. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes  data. It returns `true` if it removed a job and `false` if there was none. A repeated call returns  `false`. After this call, `GET api/2.0/backup/getbackupprogress` returns no job, not a job with the  `Canceled` status. The call cannot cancel a restore.
     * @summary Cancel the running backup
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public cancelBackup(options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).cancelBackup(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates the backup schedule of the portal, or replaces the current one. A portal has at most one  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data. You can repeat it with the same body. It returns `true`. If the free backups of the month  are spent and the paid service is off, the scheduler deletes the schedule. It then sends a notice that  the scheduled backup failed. The call returns 400 if `cronParams` is missing or a value is out of range.  A weekly or monthly schedule without `day` also returns 400. It also returns 400 if `storageParams` has  no key that the storage needs, or repeats a key. An item of `storageParams` without a key or a value also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. It also  returns 400 for an unknown `module` or a `Documents` folder ID that is not a number. If the target folder does not exist,  the call returns 404.  It returns 403 if you cannot create files in the folder. The root folders of rooms, the archive, and  room templates also return 403. If the plan has no free backups and the paid backup service is off, the  call returns 402. It also returns 402 if the portal subscription has expired or is not paid.
     * @summary Create the backup schedule
     * @param {BackupApiCreateBackupScheduleRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public createBackupSchedule(requestParameters: BackupApiCreateBackupScheduleRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).createBackupSchedule(requestParameters.createBackupScheduleRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a backup. The call first deletes its history record, then its archive in the storage. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. For a server-wide backup, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. It returns `true` even if it deletes nothing, for example for a  backup of another portal or a repeated call. If the call cannot reach the storage, the archive stays  there without a record. To check what is left, use `GET api/2.0/backup/getbackuphistory`. If no backup  ever had this ID, the call returns 404. If the portal subscription has expired or is not paid, the call  returns 402.
     * @summary Delete the backup
     * @param {BackupApiDeleteBackupRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public deleteBackup(requestParameters: BackupApiDeleteBackupRequest, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).deleteBackup(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes all backups of the portal, both the history records and the archives. The call keeps the backup  schedule. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call  changes data and cannot be undone. If an archive fails to delete, the call goes on, and the archive  stays in the storage without a record. It always returns `true`, so you can repeat it. To check what is  left, use `GET api/2.0/backup/getbackuphistory`. If the portal subscription has expired or is not paid,  the call returns 402.
     * @summary Delete the backup history
     * @param {BackupApiDeleteBackupHistoryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public deleteBackupHistory(requestParameters: BackupApiDeleteBackupHistoryRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).deleteBackupHistory(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the backup schedule of the portal, so scheduled backups stop. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a  caller without the space access permission also gets 403. The call changes data. It always returns  `true`, even if there was no schedule, so you can repeat it. The call keeps the backups that the  schedule created. To delete them, use `DELETE api/2.0/backup/deletebackup/{id}`. If the portal  subscription has expired or is not paid, the call returns 402.
     * @summary Delete the backup schedule
     * @param {BackupApiDeleteBackupScheduleRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public deleteBackupSchedule(requestParameters: BackupApiDeleteBackupScheduleRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).deleteBackupSchedule(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the backups of the portal whose archive is still in its storage. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller  without the space access permission also gets 403. The call changes data. It deletes the record of each backup  whose archive is gone, in the Trash, or unreadable. It skips a backup only when its storage cannot be opened,  and keeps its record. You can repeat the call. The list has no set order, so sort it by `createdOn`. If the  portal subscription has expired or is not paid, the call returns 402.
     * @summary Get the backup history
     * @param {BackupApiGetBackupHistoryRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getBackupHistory(requestParameters: BackupApiGetBackupHistoryRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getBackupHistory(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the backup job of the portal. A portal has at most one backup job. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. This is  the call to poll after `POST api/2.0/backup/startbackup`. Repeat it until `isCompleted` is true. If  there is no job, the call returns 200 without the `response` field.
     * @summary Get the backup progress
     * @param {BackupApiGetBackupProgressRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getBackupProgress(requestParameters: BackupApiGetBackupProgressRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getBackupProgress(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the backup schedule of the portal. A portal has at most one schedule. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call is read-only. If no  schedule is set, the call returns 200 without the `response` field. If the portal subscription has  expired or is not paid, the call returns 402. To set the schedule, use  `POST api/2.0/backup/createbackupschedule`.
     * @summary Get the backup schedule
     * @param {BackupApiGetBackupScheduleRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getBackupSchedule(requestParameters: BackupApiGetBackupScheduleRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getBackupSchedule(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns how many free backups the portal created in a period, or paid ones if `paid` is true. Requires  the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only. With no parameters, it returns the count that the free monthly allowance  is checked against. The count includes deleted backups. To list the stored backups, use  `GET api/2.0/backup/getbackuphistory`. The call returns 400 if `from` is later than `to` or a value  cannot be parsed.
     * @summary Get the number of backups
     * @param {BackupApiGetBackupsCountRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getBackupsCount(requestParameters: BackupApiGetBackupsCountRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getBackupsCount(requestParameters.from, requestParameters.to, requestParameters.paid, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the number of free and of paid backups that the portal created in a period. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  The call is read-only. It ignores `paid` and always returns both numbers. The counts include deleted  backups. The call returns 400 if `from` is later than `to` or a value cannot be parsed.
     * @summary Get free and paid backup counts
     * @param {BackupApiGetBackupsCountsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getBackupsCounts(requestParameters: BackupApiGetBackupsCountsRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getBackupsCounts(requestParameters.from, requestParameters.to, requestParameters.paid, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the paid backup service is on for the portal. While it is on, the portal wallet pays for  backups beyond the free monthly allowance. This is a wallet setting, not whether the backup service  works. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. When `POST api/2.0/backup/startbackup` charges a backup to  the wallet, the portal turns the service on. While the service is off,  `POST api/2.0/backup/createbackupschedule` returns 402 on a plan without free backups. The scheduler  then also deletes the schedule after the free backups of the month are spent.
     * @summary Check whether backups are enabled
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getBackupsServiceState(options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getBackupsServiceState(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the restore job of the portal. Anyone can call it without signing in. It also works  while the portal is being restored and other calls are refused. The call is read-only. This is the call  to poll after `POST api/2.0/backup/startrestore`. Repeat it until `isCompleted` is true. Without `dump`,  the call returns any restore job of the portal, including a server-wide one. If there is no job, the  call returns 200 without the `response` field.
     * @summary Get the restoring progress
     * @param {BackupApiGetRestoreProgressRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public getRestoreProgress(requestParameters: BackupApiGetRestoreProgressRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).getRestoreProgress(requestParameters.dump, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a backup of the portal and returns the queued job. Requires the EditPortalSettings permission, which the  portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller without the space access  permission also gets 403. The call queues work. To follow the job, poll `GET api/2.0/backup/getbackupprogress`  until `isCompleted` is true. Do not repeat it while a backup runs. A repeat returns the running job. But after  the free backups of the month, it opens another payment session in the wallet. Once the job ends, a repeated  call makes another backup. After the portal spends its free backups of the month, the call charges each backup  to the portal wallet. It then also turns on the paid backup service. If the wallet cannot pay for the backup,  the call returns 402. It also returns 402 if a spending limit of the caller refuses the charge. It also  returns 402 for a `Documents` backup if the portal is over its storage quota. The  call returns 400 if `folderId` is missing or does not match `storageType`. It also returns 400 if an item of  `storageParams` has no key or value, or repeats a key. If `Local` storage has no `filePath`, the call also  returns 400. On a portal that is not a standalone installation, `Local` storage also returns 400. If the target  folder does not exist, the call returns 404. It returns 403 if you cannot create files in the folder. The root  folders of rooms, the archive, and room templates also return 403.
     * @summary Start the backup
     * @param {BackupApiStartBackupRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public startBackup(requestParameters: BackupApiStartBackupRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).startBackup(requestParameters.startBackupRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts restoring the portal from a backup and returns the queued job. The restore replaces the current  data of the portal. The source is a backup from the history, or a file in `storageParams` if `backupId`  is not a GUID. An all-zero `backupId` selects no backup, so the job fails. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403.  With `dump`, a caller without the space access permission also gets 403. The call queues work and  cannot be undone. While the restore runs, most API calls return 403. To follow the job, poll  `GET api/2.0/backup/getrestoreprogress` until `isCompleted` is true. You cannot cancel a restore  through the API. A repeated call during the restore returns 403 or the running job. After the restore ends, a  repeated call restores the portal again. If the plan does not allow restoring, the call returns 402. The call  returns 400 if `backupId` is missing, or it is not a GUID and `storageParams` has no `filePath`. It also returns  400 if an item of `storageParams` has no key or value, or repeats a key. The call returns 404 if the backup, the  file, or its folder does not exist. For `Local` storage, a missing uploaded archive also returns 404. It returns  403 if you cannot create files in the folder of the backup file.
     * @summary Start the restoring process
     * @param {BackupApiStartBackupRestoreRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof BackupApi
     */
    public startBackupRestore(requestParameters: BackupApiStartBackupRestoreRequest = {}, options?: RawAxiosRequestConfig) {
        return BackupApiFp(this.configuration).startBackupRestore(requestParameters.startBackupRestoreRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

