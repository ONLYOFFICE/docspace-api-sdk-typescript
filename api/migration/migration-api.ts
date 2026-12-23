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
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { FinishDto } from '../../models';
// @ts-ignore
import type { MigrationApiInfo } from '../../models';
// @ts-ignore
import type { MigrationStatusWrapper } from '../../models';
// @ts-ignore
import type { StringArrayWrapper } from '../../models';
/**
 * MigrationApi - axios parameter creator
 * @export
 */
export const MigrationApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Stops the parse job of the portal and deletes the uploaded backup. Use it after a wrong archive or a wrong  migrator name. Requires a DocSpace admin. Other callers get 403. The call only queues the request and returns  an empty body. Soon after, `GET api/2.0/migration/status` no longer shows the parse. You cannot restore the  deleted backup. Before a new parse, upload it to `migrationFileUpload.ashx` again. You can repeat the call. With  no parse job, it still returns 200 and deletes the upload folder. The call does not stop an import. It still  deletes the backup that the import reads. To delete a finished import, use `POST api/2.0/migration/clear`.
         * @summary Cancel migration
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for cancelMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/cancel-migration/
         */
        cancelMigration: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/cancel`;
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
         * Deletes the finished import job of the portal and the backup uploaded for it. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for a job whose `parseResult.operation` is `migration`.  Requires a DocSpace admin. Other callers get 403. The users, groups, and files already imported stay on the  portal. The call only queues the request and returns an empty body. You can repeat it. With nothing to clear,  it still returns 200. After it runs, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. The call does not stop a running parse or  import. It still deletes the backup they read. To stop a parse, use `POST api/2.0/migration/cancel`. You do  not need this call after `POST api/2.0/migration/finish`, which does the same clean-up.
         * @summary Clear migration
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for clearMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/clear-migration/
         */
        clearMigration: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/clear`;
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
         * Closes a finished import and can email the imported users their activation links. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for the import. Requires a DocSpace admin. Other callers  get 403. If `isSendWelcomeEmail` is true, the call emails each imported user who is not active yet. With  `false`, it sends nothing, and you can invite these users later. Then it queues the same clean-up as  `POST api/2.0/migration/clear`. The clean-up deletes the job and the uploaded backup, and the imported data  stays. The call returns an empty body. After it, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. You can repeat the call with `false`.  With `true`, do not repeat it. A repeat before the clean-up ends can send the emails again, and after it the  call returns 404. With `true`, the call also returns 404 if there is no job or the job ended before it imported  users. With `true`, it returns 409 while the job still runs and has not imported users yet. It returns 400 if  the body has no `isSendWelcomeEmail`.
         * @summary Finish migration
         * @param {FinishDto} [finishDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for finishMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/finish-migration/
         */
        finishMigration: async (finishDto?: FinishDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/finish`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(finishDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the log of the parse or import job of the portal as a file. The log has a timestamped line for each  step, including why the job skipped a user or file. Requires a DocSpace admin. Other callers get 403. The  call is read-only. The body is not JSON. It is `text/plain; charset=UTF-8`, sent as the attachment  `migration.log`. Each job has its own log, and the call returns the log of the job that  `GET api/2.0/migration/status` shows. The portal saves the log only when the job ends. So wait until  `isCompleted` is true, since the call fails while the job runs. If the portal has no job, the call  returns 404. This happens after `POST api/2.0/migration/clear` or `POST api/2.0/migration/finish`.
         * @summary Get migration logs
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMigrationLogs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-migration-logs/
         */
        getMigrationLogs: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/logs`;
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
         * Returns the progress and the result of the parse or import job of the portal. The other operations of this  group only queue work, so their outcome appears here. Requires a DocSpace admin. Other callers get 403. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. A failed job also sets  `isCompleted` to true, so then check `error`. If the portal has no job, the call returns 200 with an empty  result. This happens before the first parse and after `POST api/2.0/migration/finish`. To read each step of  the job, use `GET api/2.0/migration/logs`.
         * @summary Get migration status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMigrationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-migration-status/
         */
        getMigrationStatus: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/status`;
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
         * Returns the names of the source products this installation can import a portal from. Pass a name as  `migratorName` to `POST api/2.0/migration/init/{migratorName}`, which ignores case. Requires a DocSpace admin.  Other callers get 403. The call is read-only. The names are not localized, for example `GoogleWorkspace` or  `Nextcloud`. The list keeps the order in which the installation registers its migrators. It depends on the  installation, not on the portal. The parse call does not reject a name outside this list. Instead, its job  ends with an error in `GET api/2.0/migration/status`.
         * @summary Get available migrators
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for listMigrations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/list-migrations/
         */
        listMigrations: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/list`;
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
         * Starts the import of the users, groups, and files selected in the body from the parsed backup. First, call  `POST api/2.0/migration/init/{migratorName}` and wait until `isCompleted` is true. Then send `parseResult`  from `GET api/2.0/migration/status` back here. Mark the users and groups to import with `shouldImport`, and  the content with the `import` flags. Requires a DocSpace admin. Other callers get 403. Only the portal owner  can import a user as `DocSpaceAdmin` who is not a DocSpace admin of this portal yet. If another admin tries  this, the call returns 403 and imports nothing. The call only queues the job and returns an empty body  immediately. Repeat `GET api/2.0/migration/status` until `isCompleted` is true. There, `successedUsers`,  `failedUsers`, and `error` show the result. The log in `GET api/2.0/migration/logs` has a line for each step.  The import changes the portal and cannot be undone. Do not repeat the call. While the job runs, a repeated  call does nothing. After the job ends, the portal deletes the backup. A repeated call then starts a job that  fails and replaces the result and the log of the import. So read them first, and upload and parse the backup  before a new import. The call returns 400 for a missing or unreadable body, an unknown `userType`, or an empty  or invalid `email`. When the import ends, close it with `POST api/2.0/migration/finish`. That call can also  email the imported users their activation links.  Raises the `room.created` webhook for every room the queued import creates, but no webhooks for imported users, groups, and files. Raises the `folder.created` webhook for every folder the queued import creates, including one per imported user for their files. Raises the `room.updated` webhook for every room the queued import moves to its owner, a room admin or DocSpace admin.
         * @summary Start migration
         * @param {MigrationApiInfo} [migrationApiInfo] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-migration/
         */
        startMigration: async (migrationApiInfo?: MigrationApiInfo, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/migration/migrate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(migrationApiInfo, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that reads the uploaded backup of the portal with the migrator named in the path. The job lists  the users, the groups, and the archives it cannot open. Users without an email and users that already exist  come in lists of their own. First, call `migrationFileUpload.ashx` with `Init=true`. This opens a new upload  folder and deletes the previous one. Then post each part of the archive to it with `Name` set to the file  name. Take `migratorName` from `GET api/2.0/migration/list`. Requires a DocSpace admin. Other callers get 403.  The call only queues the job and returns an empty body immediately. Repeat `GET api/2.0/migration/status`  until `isCompleted` is true. Then read the result from `parseResult` and any failure from `error`. The job  changes nothing on the portal. To import, edit `parseResult` and send it to `POST api/2.0/migration/migrate`.  A portal runs one job at a time. While a parse or an import runs, the call does nothing and reports nothing.  After the job ends, a repeated call starts a new parse. A failed parse deletes the backup, so upload it again  first. If the backup is larger than the storage quota of the portal, the job ends with an error.
         * @summary Parse migration archive
         * @param {string} migratorName The migrator that knows the format of the uploaded backup. It has to be one of the names  `GET api/2.0/migration/list` reports for this installation, spelled exactly as listed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadAndInitializeMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-and-initialize-migration/
         */
        uploadAndInitializeMigration: async (migratorName: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'migratorName' is not null or undefined
            assertParamExists('uploadAndInitializeMigration', 'migratorName', migratorName)

            const localVarPath = `/api/2.0/migration/init/{migratorName}`
                .replace(`{${"migratorName"}}`, encodeURIComponent(String(migratorName)));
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
    }
};

/**
 * MigrationApi - functional programming interface
 * @export
 */
export const MigrationApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = MigrationApiAxiosParamCreator(configuration)
    return {
        /**
         * Stops the parse job of the portal and deletes the uploaded backup. Use it after a wrong archive or a wrong  migrator name. Requires a DocSpace admin. Other callers get 403. The call only queues the request and returns  an empty body. Soon after, `GET api/2.0/migration/status` no longer shows the parse. You cannot restore the  deleted backup. Before a new parse, upload it to `migrationFileUpload.ashx` again. You can repeat the call. With  no parse job, it still returns 200 and deletes the upload folder. The call does not stop an import. It still  deletes the backup that the import reads. To delete a finished import, use `POST api/2.0/migration/clear`.
         * @summary Cancel migration
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for cancelMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/cancel-migration/
         */
        async cancelMigration(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.cancelMigration(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.cancelMigration']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the finished import job of the portal and the backup uploaded for it. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for a job whose `parseResult.operation` is `migration`.  Requires a DocSpace admin. Other callers get 403. The users, groups, and files already imported stay on the  portal. The call only queues the request and returns an empty body. You can repeat it. With nothing to clear,  it still returns 200. After it runs, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. The call does not stop a running parse or  import. It still deletes the backup they read. To stop a parse, use `POST api/2.0/migration/cancel`. You do  not need this call after `POST api/2.0/migration/finish`, which does the same clean-up.
         * @summary Clear migration
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for clearMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/clear-migration/
         */
        async clearMigration(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.clearMigration(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.clearMigration']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Closes a finished import and can email the imported users their activation links. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for the import. Requires a DocSpace admin. Other callers  get 403. If `isSendWelcomeEmail` is true, the call emails each imported user who is not active yet. With  `false`, it sends nothing, and you can invite these users later. Then it queues the same clean-up as  `POST api/2.0/migration/clear`. The clean-up deletes the job and the uploaded backup, and the imported data  stays. The call returns an empty body. After it, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. You can repeat the call with `false`.  With `true`, do not repeat it. A repeat before the clean-up ends can send the emails again, and after it the  call returns 404. With `true`, the call also returns 404 if there is no job or the job ended before it imported  users. With `true`, it returns 409 while the job still runs and has not imported users yet. It returns 400 if  the body has no `isSendWelcomeEmail`.
         * @summary Finish migration
         * @param {FinishDto} [finishDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for finishMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/finish-migration/
         */
        async finishMigration(finishDto?: FinishDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.finishMigration(finishDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.finishMigration']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the log of the parse or import job of the portal as a file. The log has a timestamped line for each  step, including why the job skipped a user or file. Requires a DocSpace admin. Other callers get 403. The  call is read-only. The body is not JSON. It is `text/plain; charset=UTF-8`, sent as the attachment  `migration.log`. Each job has its own log, and the call returns the log of the job that  `GET api/2.0/migration/status` shows. The portal saves the log only when the job ends. So wait until  `isCompleted` is true, since the call fails while the job runs. If the portal has no job, the call  returns 404. This happens after `POST api/2.0/migration/clear` or `POST api/2.0/migration/finish`.
         * @summary Get migration logs
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMigrationLogs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-migration-logs/
         */
        async getMigrationLogs(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getMigrationLogs(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.getMigrationLogs']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the progress and the result of the parse or import job of the portal. The other operations of this  group only queue work, so their outcome appears here. Requires a DocSpace admin. Other callers get 403. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. A failed job also sets  `isCompleted` to true, so then check `error`. If the portal has no job, the call returns 200 with an empty  result. This happens before the first parse and after `POST api/2.0/migration/finish`. To read each step of  the job, use `GET api/2.0/migration/logs`.
         * @summary Get migration status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMigrationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-migration-status/
         */
        async getMigrationStatus(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<MigrationStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getMigrationStatus(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.getMigrationStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the names of the source products this installation can import a portal from. Pass a name as  `migratorName` to `POST api/2.0/migration/init/{migratorName}`, which ignores case. Requires a DocSpace admin.  Other callers get 403. The call is read-only. The names are not localized, for example `GoogleWorkspace` or  `Nextcloud`. The list keeps the order in which the installation registers its migrators. It depends on the  installation, not on the portal. The parse call does not reject a name outside this list. Instead, its job  ends with an error in `GET api/2.0/migration/status`.
         * @summary Get available migrators
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for listMigrations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/list-migrations/
         */
        async listMigrations(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.listMigrations(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.listMigrations']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts the import of the users, groups, and files selected in the body from the parsed backup. First, call  `POST api/2.0/migration/init/{migratorName}` and wait until `isCompleted` is true. Then send `parseResult`  from `GET api/2.0/migration/status` back here. Mark the users and groups to import with `shouldImport`, and  the content with the `import` flags. Requires a DocSpace admin. Other callers get 403. Only the portal owner  can import a user as `DocSpaceAdmin` who is not a DocSpace admin of this portal yet. If another admin tries  this, the call returns 403 and imports nothing. The call only queues the job and returns an empty body  immediately. Repeat `GET api/2.0/migration/status` until `isCompleted` is true. There, `successedUsers`,  `failedUsers`, and `error` show the result. The log in `GET api/2.0/migration/logs` has a line for each step.  The import changes the portal and cannot be undone. Do not repeat the call. While the job runs, a repeated  call does nothing. After the job ends, the portal deletes the backup. A repeated call then starts a job that  fails and replaces the result and the log of the import. So read them first, and upload and parse the backup  before a new import. The call returns 400 for a missing or unreadable body, an unknown `userType`, or an empty  or invalid `email`. When the import ends, close it with `POST api/2.0/migration/finish`. That call can also  email the imported users their activation links.  Raises the `room.created` webhook for every room the queued import creates, but no webhooks for imported users, groups, and files. Raises the `folder.created` webhook for every folder the queued import creates, including one per imported user for their files. Raises the `room.updated` webhook for every room the queued import moves to its owner, a room admin or DocSpace admin.
         * @summary Start migration
         * @param {MigrationApiInfo} [migrationApiInfo] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-migration/
         */
        async startMigration(migrationApiInfo?: MigrationApiInfo, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startMigration(migrationApiInfo, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.startMigration']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that reads the uploaded backup of the portal with the migrator named in the path. The job lists  the users, the groups, and the archives it cannot open. Users without an email and users that already exist  come in lists of their own. First, call `migrationFileUpload.ashx` with `Init=true`. This opens a new upload  folder and deletes the previous one. Then post each part of the archive to it with `Name` set to the file  name. Take `migratorName` from `GET api/2.0/migration/list`. Requires a DocSpace admin. Other callers get 403.  The call only queues the job and returns an empty body immediately. Repeat `GET api/2.0/migration/status`  until `isCompleted` is true. Then read the result from `parseResult` and any failure from `error`. The job  changes nothing on the portal. To import, edit `parseResult` and send it to `POST api/2.0/migration/migrate`.  A portal runs one job at a time. While a parse or an import runs, the call does nothing and reports nothing.  After the job ends, a repeated call starts a new parse. A failed parse deletes the backup, so upload it again  first. If the backup is larger than the storage quota of the portal, the job ends with an error.
         * @summary Parse migration archive
         * @param {string} migratorName The migrator that knows the format of the uploaded backup. It has to be one of the names  `GET api/2.0/migration/list` reports for this installation, spelled exactly as listed.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadAndInitializeMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-and-initialize-migration/
         */
        async uploadAndInitializeMigration(migratorName: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.uploadAndInitializeMigration(migratorName, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['MigrationApi.uploadAndInitializeMigration']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * MigrationApi - factory interface
 * @export
 */
export const MigrationApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = MigrationApiFp(configuration)
    return {
        /**
         * Stops the parse job of the portal and deletes the uploaded backup. Use it after a wrong archive or a wrong  migrator name. Requires a DocSpace admin. Other callers get 403. The call only queues the request and returns  an empty body. Soon after, `GET api/2.0/migration/status` no longer shows the parse. You cannot restore the  deleted backup. Before a new parse, upload it to `migrationFileUpload.ashx` again. You can repeat the call. With  no parse job, it still returns 200 and deletes the upload folder. The call does not stop an import. It still  deletes the backup that the import reads. To delete a finished import, use `POST api/2.0/migration/clear`.
         * @summary Cancel migration
         * @param {*} [options] Override http request option.
         * REST API Reference for cancelMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/cancel-migration/
         * @throws {RequiredError}
         */
        cancelMigration(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.cancelMigration(options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the finished import job of the portal and the backup uploaded for it. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for a job whose `parseResult.operation` is `migration`.  Requires a DocSpace admin. Other callers get 403. The users, groups, and files already imported stay on the  portal. The call only queues the request and returns an empty body. You can repeat it. With nothing to clear,  it still returns 200. After it runs, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. The call does not stop a running parse or  import. It still deletes the backup they read. To stop a parse, use `POST api/2.0/migration/cancel`. You do  not need this call after `POST api/2.0/migration/finish`, which does the same clean-up.
         * @summary Clear migration
         * @param {*} [options] Override http request option.
         * REST API Reference for clearMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/clear-migration/
         * @throws {RequiredError}
         */
        clearMigration(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.clearMigration(options).then((request) => request(axios, basePath));
        },
        /**
         * Closes a finished import and can email the imported users their activation links. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for the import. Requires a DocSpace admin. Other callers  get 403. If `isSendWelcomeEmail` is true, the call emails each imported user who is not active yet. With  `false`, it sends nothing, and you can invite these users later. Then it queues the same clean-up as  `POST api/2.0/migration/clear`. The clean-up deletes the job and the uploaded backup, and the imported data  stays. The call returns an empty body. After it, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. You can repeat the call with `false`.  With `true`, do not repeat it. A repeat before the clean-up ends can send the emails again, and after it the  call returns 404. With `true`, the call also returns 404 if there is no job or the job ended before it imported  users. With `true`, it returns 409 while the job still runs and has not imported users yet. It returns 400 if  the body has no `isSendWelcomeEmail`.
         * @summary Finish migration
         * @param {MigrationApiFinishMigrationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for finishMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/finish-migration/
         * @throws {RequiredError}
         */
        finishMigration(requestParameters: MigrationApiFinishMigrationRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.finishMigration(requestParameters.finishDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the log of the parse or import job of the portal as a file. The log has a timestamped line for each  step, including why the job skipped a user or file. Requires a DocSpace admin. Other callers get 403. The  call is read-only. The body is not JSON. It is `text/plain; charset=UTF-8`, sent as the attachment  `migration.log`. Each job has its own log, and the call returns the log of the job that  `GET api/2.0/migration/status` shows. The portal saves the log only when the job ends. So wait until  `isCompleted` is true, since the call fails while the job runs. If the portal has no job, the call  returns 404. This happens after `POST api/2.0/migration/clear` or `POST api/2.0/migration/finish`.
         * @summary Get migration logs
         * @param {*} [options] Override http request option.
         * REST API Reference for getMigrationLogs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-migration-logs/
         * @throws {RequiredError}
         */
        getMigrationLogs(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.getMigrationLogs(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the progress and the result of the parse or import job of the portal. The other operations of this  group only queue work, so their outcome appears here. Requires a DocSpace admin. Other callers get 403. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. A failed job also sets  `isCompleted` to true, so then check `error`. If the portal has no job, the call returns 200 with an empty  result. This happens before the first parse and after `POST api/2.0/migration/finish`. To read each step of  the job, use `GET api/2.0/migration/logs`.
         * @summary Get migration status
         * @param {*} [options] Override http request option.
         * REST API Reference for getMigrationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-migration-status/
         * @throws {RequiredError}
         */
        getMigrationStatus(options?: RawAxiosRequestConfig): AxiosPromise<MigrationStatusWrapper> {
            return localVarFp.getMigrationStatus(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the names of the source products this installation can import a portal from. Pass a name as  `migratorName` to `POST api/2.0/migration/init/{migratorName}`, which ignores case. Requires a DocSpace admin.  Other callers get 403. The call is read-only. The names are not localized, for example `GoogleWorkspace` or  `Nextcloud`. The list keeps the order in which the installation registers its migrators. It depends on the  installation, not on the portal. The parse call does not reject a name outside this list. Instead, its job  ends with an error in `GET api/2.0/migration/status`.
         * @summary Get available migrators
         * @param {*} [options] Override http request option.
         * REST API Reference for listMigrations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/list-migrations/
         * @throws {RequiredError}
         */
        listMigrations(options?: RawAxiosRequestConfig): AxiosPromise<StringArrayWrapper> {
            return localVarFp.listMigrations(options).then((request) => request(axios, basePath));
        },
        /**
         * Starts the import of the users, groups, and files selected in the body from the parsed backup. First, call  `POST api/2.0/migration/init/{migratorName}` and wait until `isCompleted` is true. Then send `parseResult`  from `GET api/2.0/migration/status` back here. Mark the users and groups to import with `shouldImport`, and  the content with the `import` flags. Requires a DocSpace admin. Other callers get 403. Only the portal owner  can import a user as `DocSpaceAdmin` who is not a DocSpace admin of this portal yet. If another admin tries  this, the call returns 403 and imports nothing. The call only queues the job and returns an empty body  immediately. Repeat `GET api/2.0/migration/status` until `isCompleted` is true. There, `successedUsers`,  `failedUsers`, and `error` show the result. The log in `GET api/2.0/migration/logs` has a line for each step.  The import changes the portal and cannot be undone. Do not repeat the call. While the job runs, a repeated  call does nothing. After the job ends, the portal deletes the backup. A repeated call then starts a job that  fails and replaces the result and the log of the import. So read them first, and upload and parse the backup  before a new import. The call returns 400 for a missing or unreadable body, an unknown `userType`, or an empty  or invalid `email`. When the import ends, close it with `POST api/2.0/migration/finish`. That call can also  email the imported users their activation links.  Raises the `room.created` webhook for every room the queued import creates, but no webhooks for imported users, groups, and files. Raises the `folder.created` webhook for every folder the queued import creates, including one per imported user for their files. Raises the `room.updated` webhook for every room the queued import moves to its owner, a room admin or DocSpace admin.
         * @summary Start migration
         * @param {MigrationApiStartMigrationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for startMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-migration/
         * @throws {RequiredError}
         */
        startMigration(requestParameters: MigrationApiStartMigrationRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.startMigration(requestParameters.migrationApiInfo, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that reads the uploaded backup of the portal with the migrator named in the path. The job lists  the users, the groups, and the archives it cannot open. Users without an email and users that already exist  come in lists of their own. First, call `migrationFileUpload.ashx` with `Init=true`. This opens a new upload  folder and deletes the previous one. Then post each part of the archive to it with `Name` set to the file  name. Take `migratorName` from `GET api/2.0/migration/list`. Requires a DocSpace admin. Other callers get 403.  The call only queues the job and returns an empty body immediately. Repeat `GET api/2.0/migration/status`  until `isCompleted` is true. Then read the result from `parseResult` and any failure from `error`. The job  changes nothing on the portal. To import, edit `parseResult` and send it to `POST api/2.0/migration/migrate`.  A portal runs one job at a time. While a parse or an import runs, the call does nothing and reports nothing.  After the job ends, a repeated call starts a new parse. A failed parse deletes the backup, so upload it again  first. If the backup is larger than the storage quota of the portal, the job ends with an error.
         * @summary Parse migration archive
         * @param {MigrationApiUploadAndInitializeMigrationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for uploadAndInitializeMigration operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-and-initialize-migration/
         * @throws {RequiredError}
         */
        uploadAndInitializeMigration(requestParameters: MigrationApiUploadAndInitializeMigrationRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.uploadAndInitializeMigration(requestParameters.migratorName, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for finishMigration operation in MigrationApi.
 * @export
 * @interface MigrationApiFinishMigrationRequest
 */
export interface MigrationApiFinishMigrationRequest {
    /**
     * 
     * @type {FinishDto}
     * @memberof MigrationApiFinishMigration
     */
    readonly finishDto?: FinishDto
}

/**
 * Request parameters for startMigration operation in MigrationApi.
 * @export
 * @interface MigrationApiStartMigrationRequest
 */
export interface MigrationApiStartMigrationRequest {
    /**
     * 
     * @type {MigrationApiInfo}
     * @memberof MigrationApiStartMigration
     */
    readonly migrationApiInfo?: MigrationApiInfo
}

/**
 * Request parameters for uploadAndInitializeMigration operation in MigrationApi.
 * @export
 * @interface MigrationApiUploadAndInitializeMigrationRequest
 */
export interface MigrationApiUploadAndInitializeMigrationRequest {
    /**
     * The migrator that knows the format of the uploaded backup. It has to be one of the names  `GET api/2.0/migration/list` reports for this installation, spelled exactly as listed.
     * @type {string}
     * @memberof MigrationApiUploadAndInitializeMigration
     */
    readonly migratorName: string
}

/**
 * MigrationApi - object-oriented interface
 * @export
 * @class MigrationApi
 * @extends {BaseAPI}
 */
export class MigrationApi extends BaseAPI {
    /**
     * Stops the parse job of the portal and deletes the uploaded backup. Use it after a wrong archive or a wrong  migrator name. Requires a DocSpace admin. Other callers get 403. The call only queues the request and returns  an empty body. Soon after, `GET api/2.0/migration/status` no longer shows the parse. You cannot restore the  deleted backup. Before a new parse, upload it to `migrationFileUpload.ashx` again. You can repeat the call. With  no parse job, it still returns 200 and deletes the upload folder. The call does not stop an import. It still  deletes the backup that the import reads. To delete a finished import, use `POST api/2.0/migration/clear`.
     * @summary Cancel migration
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public cancelMigration(options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).cancelMigration(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the finished import job of the portal and the backup uploaded for it. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for a job whose `parseResult.operation` is `migration`.  Requires a DocSpace admin. Other callers get 403. The users, groups, and files already imported stay on the  portal. The call only queues the request and returns an empty body. You can repeat it. With nothing to clear,  it still returns 200. After it runs, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. The call does not stop a running parse or  import. It still deletes the backup they read. To stop a parse, use `POST api/2.0/migration/cancel`. You do  not need this call after `POST api/2.0/migration/finish`, which does the same clean-up.
     * @summary Clear migration
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public clearMigration(options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).clearMigration(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Closes a finished import and can email the imported users their activation links. Call it after  `GET api/2.0/migration/status` reports `isCompleted` for the import. Requires a DocSpace admin. Other callers  get 403. If `isSendWelcomeEmail` is true, the call emails each imported user who is not active yet. With  `false`, it sends nothing, and you can invite these users later. Then it queues the same clean-up as  `POST api/2.0/migration/clear`. The clean-up deletes the job and the uploaded backup, and the imported data  stays. The call returns an empty body. After it, `GET api/2.0/migration/status` returns an empty result. Also,  `GET api/2.0/migration/logs` returns 404, so download the log first. You can repeat the call with `false`.  With `true`, do not repeat it. A repeat before the clean-up ends can send the emails again, and after it the  call returns 404. With `true`, the call also returns 404 if there is no job or the job ended before it imported  users. With `true`, it returns 409 while the job still runs and has not imported users yet. It returns 400 if  the body has no `isSendWelcomeEmail`.
     * @summary Finish migration
     * @param {MigrationApiFinishMigrationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public finishMigration(requestParameters: MigrationApiFinishMigrationRequest = {}, options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).finishMigration(requestParameters.finishDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the log of the parse or import job of the portal as a file. The log has a timestamped line for each  step, including why the job skipped a user or file. Requires a DocSpace admin. Other callers get 403. The  call is read-only. The body is not JSON. It is `text/plain; charset=UTF-8`, sent as the attachment  `migration.log`. Each job has its own log, and the call returns the log of the job that  `GET api/2.0/migration/status` shows. The portal saves the log only when the job ends. So wait until  `isCompleted` is true, since the call fails while the job runs. If the portal has no job, the call  returns 404. This happens after `POST api/2.0/migration/clear` or `POST api/2.0/migration/finish`.
     * @summary Get migration logs
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public getMigrationLogs(options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).getMigrationLogs(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the progress and the result of the parse or import job of the portal. The other operations of this  group only queue work, so their outcome appears here. Requires a DocSpace admin. Other callers get 403. The  call is read-only. This is the call to poll. Repeat it until `isCompleted` is true. A failed job also sets  `isCompleted` to true, so then check `error`. If the portal has no job, the call returns 200 with an empty  result. This happens before the first parse and after `POST api/2.0/migration/finish`. To read each step of  the job, use `GET api/2.0/migration/logs`.
     * @summary Get migration status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public getMigrationStatus(options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).getMigrationStatus(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the names of the source products this installation can import a portal from. Pass a name as  `migratorName` to `POST api/2.0/migration/init/{migratorName}`, which ignores case. Requires a DocSpace admin.  Other callers get 403. The call is read-only. The names are not localized, for example `GoogleWorkspace` or  `Nextcloud`. The list keeps the order in which the installation registers its migrators. It depends on the  installation, not on the portal. The parse call does not reject a name outside this list. Instead, its job  ends with an error in `GET api/2.0/migration/status`.
     * @summary Get available migrators
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public listMigrations(options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).listMigrations(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts the import of the users, groups, and files selected in the body from the parsed backup. First, call  `POST api/2.0/migration/init/{migratorName}` and wait until `isCompleted` is true. Then send `parseResult`  from `GET api/2.0/migration/status` back here. Mark the users and groups to import with `shouldImport`, and  the content with the `import` flags. Requires a DocSpace admin. Other callers get 403. Only the portal owner  can import a user as `DocSpaceAdmin` who is not a DocSpace admin of this portal yet. If another admin tries  this, the call returns 403 and imports nothing. The call only queues the job and returns an empty body  immediately. Repeat `GET api/2.0/migration/status` until `isCompleted` is true. There, `successedUsers`,  `failedUsers`, and `error` show the result. The log in `GET api/2.0/migration/logs` has a line for each step.  The import changes the portal and cannot be undone. Do not repeat the call. While the job runs, a repeated  call does nothing. After the job ends, the portal deletes the backup. A repeated call then starts a job that  fails and replaces the result and the log of the import. So read them first, and upload and parse the backup  before a new import. The call returns 400 for a missing or unreadable body, an unknown `userType`, or an empty  or invalid `email`. When the import ends, close it with `POST api/2.0/migration/finish`. That call can also  email the imported users their activation links.  Raises the `room.created` webhook for every room the queued import creates, but no webhooks for imported users, groups, and files. Raises the `folder.created` webhook for every folder the queued import creates, including one per imported user for their files. Raises the `room.updated` webhook for every room the queued import moves to its owner, a room admin or DocSpace admin.
     * @summary Start migration
     * @param {MigrationApiStartMigrationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public startMigration(requestParameters: MigrationApiStartMigrationRequest = {}, options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).startMigration(requestParameters.migrationApiInfo, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that reads the uploaded backup of the portal with the migrator named in the path. The job lists  the users, the groups, and the archives it cannot open. Users without an email and users that already exist  come in lists of their own. First, call `migrationFileUpload.ashx` with `Init=true`. This opens a new upload  folder and deletes the previous one. Then post each part of the archive to it with `Name` set to the file  name. Take `migratorName` from `GET api/2.0/migration/list`. Requires a DocSpace admin. Other callers get 403.  The call only queues the job and returns an empty body immediately. Repeat `GET api/2.0/migration/status`  until `isCompleted` is true. Then read the result from `parseResult` and any failure from `error`. The job  changes nothing on the portal. To import, edit `parseResult` and send it to `POST api/2.0/migration/migrate`.  A portal runs one job at a time. While a parse or an import runs, the call does nothing and reports nothing.  After the job ends, a repeated call starts a new parse. A failed parse deletes the backup, so upload it again  first. If the backup is larger than the storage quota of the portal, the job ends with an error.
     * @summary Parse migration archive
     * @param {MigrationApiUploadAndInitializeMigrationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof MigrationApi
     */
    public uploadAndInitializeMigration(requestParameters: MigrationApiUploadAndInitializeMigrationRequest, options?: RawAxiosRequestConfig) {
        return MigrationApiFp(this.configuration).uploadAndInitializeMigration(requestParameters.migratorName, options).then((request) => request(this.axios, this.basePath));
    }
}

