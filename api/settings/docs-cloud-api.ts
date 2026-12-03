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
import type { DocsCloudConfigRequestDto } from '../../models';
// @ts-ignore
import type { DocsCloudConfigWrapper } from '../../models';
// @ts-ignore
import type { DocsCloudDevPackRequestDto } from '../../models';
// @ts-ignore
import type { DocsCloudQuotaWrapper } from '../../models';
// @ts-ignore
import type { DocsCloudTenantInfoWrapper } from '../../models';
// @ts-ignore
import type { DocsCloudTenantWrapper } from '../../models';
// @ts-ignore
import type { DocsCloudUsageWrapper } from '../../models';
// @ts-ignore
import type { DocumentBuilderTaskWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { PaymentCalculationWrapper } from '../../models';
/**
 * DocsCloudApi - axios parameter creator
 * @export
 */
export const DocsCloudApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Calculates the price of switching the portal from Docs Connect to Docs Connect Dev Pack for `quantity` users.  The call changes nothing and charges nothing. To check the subscriptions and the tariff state first, use  `GET api/2.0/portal/tariff`. Requires a DocSpace admin. Other callers get 403. The call is read-only, so you  can try several values of `quantity` before the switch. An empty result means that the billing service cannot  price the switch. In that case, do not start the switch. To switch, use  `POST api/2.0/settings/docscloud/switchtodevpack` with the same `quantity`. It needs no value from this  response. To price a new number of users for an existing subscription, use  `PUT api/2.0/portal/payment/calculatewallet`. The call returns 400 if the body cannot be read, or the portal  has no active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack,  or `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
         * @summary Calculate the Docs Connect Dev Pack switch cost
         * @param {DocsCloudDevPackRequestDto} [docsCloudDevPackRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for calculateDevPack operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/calculate-dev-pack/
         */
        calculateDevPack: async (docsCloudDevPackRequestDto?: DocsCloudDevPackRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/calculatedevpack`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(docsCloudDevPackRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a background job that saves the Docs Connect user quota of the current portal as an xlsx file. The  portal saves the file in the My documents folder of the caller. The report lists the editors and viewers with  the type and expiration date of each. It also sums up the internal, external, and remaining users against the  license limits. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call does not check for a Docs Connect tenant. Without one, the job fails and puts  the reason in `error`. The call queues work. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until  `isCompleted` is true. Then take the file from `resultFileId` or `resultFileUrl`. To cancel a running job, use  `DELETE api/2.0/settings/docscloud/tenant/quota/report`. Each caller has one report job at a time. While it  runs, a repeated call returns that job and starts no second one. After the job ends, a repeated call builds a  new report and saves another file. A new job comes back with `percentage` 0, not the report. The report shows  the quota at the moment of the build, and its file name has the build date. To read the same data as JSON, use  `GET api/2.0/settings/docscloud/tenant/quota`.
         * @summary Start the Docs Connect quota report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-tenant-quota-report/
         */
        createTenantQuotaReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/quota/report`;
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
         * Returns the Docs Connect tenant of the current portal. It describes the Docs Connect server assigned to the  portal. It also gives the subscription end date and the payment. A tenant exists only after a Docs Connect  trial from `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  portal caches the tenant for an hour, and the absence of a tenant for a minute. So after a subscription change,  pass `refresh=true` to read the current state from Docs Connect. The `address` field is the full address of  the server. The dates in the result are in UTC. An empty result means that the portal has no Docs Connect  tenant yet. This is a normal state, not an error. So use this call to check if Docs Connect is active. To read  the license, the configuration, the user quota, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`,  `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`, or  `GET api/2.0/settings/docscloud/tenant/usage`. Each of them returns 400 while the portal has no tenant.
         * @summary Get the Docs Connect tenant
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the tenant from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to an hour old, or up to a minute old while the portal has no tenant.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenant operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant/
         */
        getTenant: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant`;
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

            if (refresh !== undefined) {
                localVarQueryParameter['refresh'] = refresh;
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
         * Returns the configuration of the Docs Connect tenant of the current portal. It includes the tenant name, the  security secret and header, the server file size limit, and anonymous access. It also includes the WOPI switch  and the IP filter rules. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial`  or a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call is read-only. The portal caches the answer for an hour. To read  the current state from Docs Connect, pass `refresh=true`. An update with  `PUT api/2.0/settings/docscloud/tenant/config` clears the cached copy, so the next read needs no refresh. The  `security.secret` field is a credential, so treat the response as sensitive. An empty or missing  `ipFilter.rules` means that no address is restricted. To read the license, the server address, the users  counted, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`, `GET api/2.0/settings/docscloud/tenant`,  `GET api/2.0/settings/docscloud/tenant/quota`, or `GET api/2.0/settings/docscloud/tenant/usage`.
         * @summary Get the Docs Connect tenant configuration
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the configuration from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to an hour old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantConfig operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-config/
         */
        getTenantConfig: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/config`;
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

            if (refresh !== undefined) {
                localVarQueryParameter['refresh'] = refresh;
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
         * Returns the Docs Connect license of the current portal, its server, and the user limits of the license. It  also returns the editor and viewer usage of the current period. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. So after a subscription change, pass  `refresh=true` to read the current state from Docs Connect. If the portal has a paid Docs Connect or Docs  Connect Dev Pack subscription, `license.trial` is `false`. This holds even when the license itself is a trial.  The dates in the result are in UTC. For one total of active users without the split by role, use  `GET api/2.0/settings/docscloud/tenant/usage`. To read the configuration, the users counted, or the server  address, use `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`,  or `GET api/2.0/settings/docscloud/tenant`.
         * @summary Get the Docs Connect tenant information
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the license, server and usage information from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-info/
         */
        getTenantInfo: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/info`;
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

            if (refresh !== undefined) {
                localVarQueryParameter['refresh'] = refresh;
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
         * Returns the Docs Connect user quota of the current portal. It lists the users who count as Docs Connect editors  and as viewers, and when each entry expires. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only, and the portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The `users`  list holds the editors, and `usersView` holds the viewers, in no particular order. For a portal member,  `userId` is the DocSpace user ID. For anyone else, it is an ID of Docs Connect. The `expire` value is a UTC  date and time as a string. Empty lists mean that no user is counted yet. For the license limits and the totals  by role, use `GET api/2.0/settings/docscloud/tenant/info`. For one total of active users, use  `GET api/2.0/settings/docscloud/tenant/usage`. To get the same lists as an xlsx file, use  `POST api/2.0/settings/docscloud/tenant/quota/report`.
         * @summary Get the Docs Connect tenant quota
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the user quota from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-quota/
         */
        getTenantQuota: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/quota`;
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

            if (refresh !== undefined) {
                localVarQueryParameter['refresh'] = refresh;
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
         * Returns the state of the Docs Connect user quota report that the caller started with  `POST api/2.0/settings/docscloud/tenant/quota/report`. It shows only the caller\'s own job, never a report of  another admin. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  The job also completes on failure, so then check `error`. It is empty if the report was built, and holds the  failure message otherwise. The report file also stays in the My documents folder of the caller. An empty  result means that the caller has no job. Either none was started, it was cancelled, or the portal deleted its  state. The portal keeps the state of a finished job for a day, and a new report deletes it. This is a normal  state, not an error. To cancel a report, use `DELETE api/2.0/settings/docscloud/tenant/quota/report`.
         * @summary Get the Docs Connect quota report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-quota-report/
         */
        getTenantQuotaReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/quota/report`;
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
         * Returns the number of active Docs Connect users of the current portal in the current period. The `since` field  is the start of that period, in UTC. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The  `activeCount` field is one total for the whole tenant, with no split by role and no limit. For the editor and  viewer split with the license limits, use `GET api/2.0/settings/docscloud/tenant/info`. To list the counted  users one by one, use `GET api/2.0/settings/docscloud/tenant/quota`.
         * @summary Get the Docs Connect tenant usage
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the usage statistics from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-usage/
         */
        getTenantUsage: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/usage`;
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

            if (refresh !== undefined) {
                localVarQueryParameter['refresh'] = refresh;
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
         * Starts the free Docs Connect trial for the current portal. If the trial is granted, the call adds the assigned  Docs Connect server to the Content Security Policy settings. To check the subscriptions and the tariff state  first, use `GET api/2.0/portal/tariff`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and a repeated call returns 400. It  returns `true` if the trial is granted. It also returns `true` if the portal cannot get the server from Docs  Connect. Then the Content Security Policy stays unchanged. To check that Docs Connect is active, use  `GET api/2.0/settings/docscloud/tenant`. The call returns `false` if the billing service declines the trial,  for example after an earlier trial. Then nothing changes. It also returns `false` if the billing service does  not answer, or the portal cannot read its answer. Then the trial may be granted. So check  `GET api/2.0/portal/tariff` with `refresh=true` before you call again. The call never buys a paid plan. To move  a paid Docs Connect subscription to Docs Connect Dev Pack, use `POST api/2.0/settings/docscloud/switchtodevpack`.  The call returns 400 if the portal already has a Docs Connect trial, Docs Connect, or Docs Connect Dev Pack. It  returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It returns 403  if the billing service is not configured. If  the installation has no Docs Connect trial quota, the call returns 404. After a granted trial, the call returns  403 if the server address makes the Content Security Policy header too long. The trial then stays granted.
         * @summary Start the Docs Connect trial
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startDocsCloudTrial operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-docs-cloud-trial/
         */
        startDocsCloudTrial: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/trial`;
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
         * Switches the paid Docs Connect subscription of the current portal to Docs Connect Dev Pack for `quantity` users.  The call charges the price difference to the portal wallet and moves the license to the new product. To check  the subscriptions and the tariff state first, use `GET api/2.0/portal/tariff`. To get the price, use  `POST api/2.0/settings/docscloud/calculatedevpack` with the same `quantity`. Requires a DocSpace admin. Other  callers get 403. The call spends money, and a repeated call returns 400. Concurrent calls run one after  another, so the portal charges the wallet once. It returns `true` if the subscription is switched. It returns  `false` if the billing service declines the switch. Then the portal charges nothing and stays on Docs Connect.  It also returns `false` if the billing service does not answer, or the portal cannot read its answer. Then the  switch may be done. So check `GET api/2.0/portal/tariff` with `refresh=true` before you call again. To change  the number of users, or to return to Docs Connect at the next billing period, use  `PUT api/2.0/portal/payment/updatewallet`. The call returns 400 if the body cannot be read. It also returns 400  without an active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack, or  `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
         * @summary Switch Docs Connect to Docs Connect Dev Pack
         * @param {DocsCloudDevPackRequestDto} [docsCloudDevPackRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for switchToDevPack operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/switch-to-dev-pack/
         */
        switchToDevPack: async (docsCloudDevPackRequestDto?: DocsCloudDevPackRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/switchtodevpack`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(docsCloudDevPackRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Cancels the Docs Connect user quota report of the caller and deletes its job. After this call, the caller can  start a new report with `POST api/2.0/settings/docscloud/tenant/quota/report`. The call affects only the  caller\'s own job, never a report of another admin. It succeeds even when the caller has no report job.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call queues the cancellation, and you can repeat it. A 200 response means that the request is  queued, not that the job has stopped. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until it returns an  empty result. The response has no body. A report file that is already saved in the My documents folder of  the caller stays there. To delete it, use `DELETE api/2.0/files/file/{fileId}`.
         * @summary Terminate the Docs Connect quota report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tenant-quota-report/
         */
        terminateTenantQuotaReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/quota/report`;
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
         * Replaces the configuration of the Docs Connect tenant of the current portal. It returns the configuration as  Docs Connect stored it. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial` or  a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. First read the current values with `GET api/2.0/settings/docscloud/tenant/config`.  Then send back whole sections: `security`, `server`, `wopi`, and `ipFilter`. Sections you leave out do not  reach Docs Connect. In a section you send, an unset field becomes `0`, `false`, or empty. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. The next read returns the new values without  `refresh=true`. The call changes only these settings, never the subscription, the user quota, or the license.  It returns 400 if the body cannot be read, a text is too long, or `server.fileSizeLimit` is out of range. In  that case, nothing reaches Docs Connect.
         * @summary Update the Docs Connect tenant configuration
         * @param {DocsCloudConfigRequestDto} [docsCloudConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTenantConfig operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tenant-config/
         */
        updateTenantConfig: async (docsCloudConfigRequestDto?: DocsCloudConfigRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/docscloud/tenant/config`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(docsCloudConfigRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * DocsCloudApi - functional programming interface
 * @export
 */
export const DocsCloudApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = DocsCloudApiAxiosParamCreator(configuration)
    return {
        /**
         * Calculates the price of switching the portal from Docs Connect to Docs Connect Dev Pack for `quantity` users.  The call changes nothing and charges nothing. To check the subscriptions and the tariff state first, use  `GET api/2.0/portal/tariff`. Requires a DocSpace admin. Other callers get 403. The call is read-only, so you  can try several values of `quantity` before the switch. An empty result means that the billing service cannot  price the switch. In that case, do not start the switch. To switch, use  `POST api/2.0/settings/docscloud/switchtodevpack` with the same `quantity`. It needs no value from this  response. To price a new number of users for an existing subscription, use  `PUT api/2.0/portal/payment/calculatewallet`. The call returns 400 if the body cannot be read, or the portal  has no active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack,  or `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
         * @summary Calculate the Docs Connect Dev Pack switch cost
         * @param {DocsCloudDevPackRequestDto} [docsCloudDevPackRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for calculateDevPack operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/calculate-dev-pack/
         */
        async calculateDevPack(docsCloudDevPackRequestDto?: DocsCloudDevPackRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PaymentCalculationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.calculateDevPack(docsCloudDevPackRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.calculateDevPack']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a background job that saves the Docs Connect user quota of the current portal as an xlsx file. The  portal saves the file in the My documents folder of the caller. The report lists the editors and viewers with  the type and expiration date of each. It also sums up the internal, external, and remaining users against the  license limits. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call does not check for a Docs Connect tenant. Without one, the job fails and puts  the reason in `error`. The call queues work. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until  `isCompleted` is true. Then take the file from `resultFileId` or `resultFileUrl`. To cancel a running job, use  `DELETE api/2.0/settings/docscloud/tenant/quota/report`. Each caller has one report job at a time. While it  runs, a repeated call returns that job and starts no second one. After the job ends, a repeated call builds a  new report and saves another file. A new job comes back with `percentage` 0, not the report. The report shows  the quota at the moment of the build, and its file name has the build date. To read the same data as JSON, use  `GET api/2.0/settings/docscloud/tenant/quota`.
         * @summary Start the Docs Connect quota report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-tenant-quota-report/
         */
        async createTenantQuotaReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createTenantQuotaReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.createTenantQuotaReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the Docs Connect tenant of the current portal. It describes the Docs Connect server assigned to the  portal. It also gives the subscription end date and the payment. A tenant exists only after a Docs Connect  trial from `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  portal caches the tenant for an hour, and the absence of a tenant for a minute. So after a subscription change,  pass `refresh=true` to read the current state from Docs Connect. The `address` field is the full address of  the server. The dates in the result are in UTC. An empty result means that the portal has no Docs Connect  tenant yet. This is a normal state, not an error. So use this call to check if Docs Connect is active. To read  the license, the configuration, the user quota, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`,  `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`, or  `GET api/2.0/settings/docscloud/tenant/usage`. Each of them returns 400 while the portal has no tenant.
         * @summary Get the Docs Connect tenant
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the tenant from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to an hour old, or up to a minute old while the portal has no tenant.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenant operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant/
         */
        async getTenant(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocsCloudTenantWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenant(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.getTenant']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the configuration of the Docs Connect tenant of the current portal. It includes the tenant name, the  security secret and header, the server file size limit, and anonymous access. It also includes the WOPI switch  and the IP filter rules. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial`  or a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call is read-only. The portal caches the answer for an hour. To read  the current state from Docs Connect, pass `refresh=true`. An update with  `PUT api/2.0/settings/docscloud/tenant/config` clears the cached copy, so the next read needs no refresh. The  `security.secret` field is a credential, so treat the response as sensitive. An empty or missing  `ipFilter.rules` means that no address is restricted. To read the license, the server address, the users  counted, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`, `GET api/2.0/settings/docscloud/tenant`,  `GET api/2.0/settings/docscloud/tenant/quota`, or `GET api/2.0/settings/docscloud/tenant/usage`.
         * @summary Get the Docs Connect tenant configuration
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the configuration from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to an hour old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantConfig operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-config/
         */
        async getTenantConfig(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocsCloudConfigWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantConfig(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.getTenantConfig']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the Docs Connect license of the current portal, its server, and the user limits of the license. It  also returns the editor and viewer usage of the current period. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. So after a subscription change, pass  `refresh=true` to read the current state from Docs Connect. If the portal has a paid Docs Connect or Docs  Connect Dev Pack subscription, `license.trial` is `false`. This holds even when the license itself is a trial.  The dates in the result are in UTC. For one total of active users without the split by role, use  `GET api/2.0/settings/docscloud/tenant/usage`. To read the configuration, the users counted, or the server  address, use `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`,  or `GET api/2.0/settings/docscloud/tenant`.
         * @summary Get the Docs Connect tenant information
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the license, server and usage information from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-info/
         */
        async getTenantInfo(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocsCloudTenantInfoWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantInfo(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.getTenantInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the Docs Connect user quota of the current portal. It lists the users who count as Docs Connect editors  and as viewers, and when each entry expires. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only, and the portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The `users`  list holds the editors, and `usersView` holds the viewers, in no particular order. For a portal member,  `userId` is the DocSpace user ID. For anyone else, it is an ID of Docs Connect. The `expire` value is a UTC  date and time as a string. Empty lists mean that no user is counted yet. For the license limits and the totals  by role, use `GET api/2.0/settings/docscloud/tenant/info`. For one total of active users, use  `GET api/2.0/settings/docscloud/tenant/usage`. To get the same lists as an xlsx file, use  `POST api/2.0/settings/docscloud/tenant/quota/report`.
         * @summary Get the Docs Connect tenant quota
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the user quota from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-quota/
         */
        async getTenantQuota(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocsCloudQuotaWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantQuota(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.getTenantQuota']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the Docs Connect user quota report that the caller started with  `POST api/2.0/settings/docscloud/tenant/quota/report`. It shows only the caller\'s own job, never a report of  another admin. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  The job also completes on failure, so then check `error`. It is empty if the report was built, and holds the  failure message otherwise. The report file also stays in the My documents folder of the caller. An empty  result means that the caller has no job. Either none was started, it was cancelled, or the portal deleted its  state. The portal keeps the state of a finished job for a day, and a new report deletes it. This is a normal  state, not an error. To cancel a report, use `DELETE api/2.0/settings/docscloud/tenant/quota/report`.
         * @summary Get the Docs Connect quota report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-quota-report/
         */
        async getTenantQuotaReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantQuotaReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.getTenantQuotaReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the number of active Docs Connect users of the current portal in the current period. The `since` field  is the start of that period, in UTC. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The  `activeCount` field is one total for the whole tenant, with no split by role and no limit. For the editor and  viewer split with the license limits, use `GET api/2.0/settings/docscloud/tenant/info`. To list the counted  users one by one, use `GET api/2.0/settings/docscloud/tenant/quota`.
         * @summary Get the Docs Connect tenant usage
         * @param {boolean} [refresh] Pass `true` to skip the cached copy and request the usage statistics from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-usage/
         */
        async getTenantUsage(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocsCloudUsageWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantUsage(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.getTenantUsage']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts the free Docs Connect trial for the current portal. If the trial is granted, the call adds the assigned  Docs Connect server to the Content Security Policy settings. To check the subscriptions and the tariff state  first, use `GET api/2.0/portal/tariff`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and a repeated call returns 400. It  returns `true` if the trial is granted. It also returns `true` if the portal cannot get the server from Docs  Connect. Then the Content Security Policy stays unchanged. To check that Docs Connect is active, use  `GET api/2.0/settings/docscloud/tenant`. The call returns `false` if the billing service declines the trial,  for example after an earlier trial. Then nothing changes. It also returns `false` if the billing service does  not answer, or the portal cannot read its answer. Then the trial may be granted. So check  `GET api/2.0/portal/tariff` with `refresh=true` before you call again. The call never buys a paid plan. To move  a paid Docs Connect subscription to Docs Connect Dev Pack, use `POST api/2.0/settings/docscloud/switchtodevpack`.  The call returns 400 if the portal already has a Docs Connect trial, Docs Connect, or Docs Connect Dev Pack. It  returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It returns 403  if the billing service is not configured. If  the installation has no Docs Connect trial quota, the call returns 404. After a granted trial, the call returns  403 if the server address makes the Content Security Policy header too long. The trial then stays granted.
         * @summary Start the Docs Connect trial
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for startDocsCloudTrial operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-docs-cloud-trial/
         */
        async startDocsCloudTrial(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.startDocsCloudTrial(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.startDocsCloudTrial']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Switches the paid Docs Connect subscription of the current portal to Docs Connect Dev Pack for `quantity` users.  The call charges the price difference to the portal wallet and moves the license to the new product. To check  the subscriptions and the tariff state first, use `GET api/2.0/portal/tariff`. To get the price, use  `POST api/2.0/settings/docscloud/calculatedevpack` with the same `quantity`. Requires a DocSpace admin. Other  callers get 403. The call spends money, and a repeated call returns 400. Concurrent calls run one after  another, so the portal charges the wallet once. It returns `true` if the subscription is switched. It returns  `false` if the billing service declines the switch. Then the portal charges nothing and stays on Docs Connect.  It also returns `false` if the billing service does not answer, or the portal cannot read its answer. Then the  switch may be done. So check `GET api/2.0/portal/tariff` with `refresh=true` before you call again. To change  the number of users, or to return to Docs Connect at the next billing period, use  `PUT api/2.0/portal/payment/updatewallet`. The call returns 400 if the body cannot be read. It also returns 400  without an active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack, or  `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
         * @summary Switch Docs Connect to Docs Connect Dev Pack
         * @param {DocsCloudDevPackRequestDto} [docsCloudDevPackRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for switchToDevPack operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/switch-to-dev-pack/
         */
        async switchToDevPack(docsCloudDevPackRequestDto?: DocsCloudDevPackRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.switchToDevPack(docsCloudDevPackRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.switchToDevPack']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Cancels the Docs Connect user quota report of the caller and deletes its job. After this call, the caller can  start a new report with `POST api/2.0/settings/docscloud/tenant/quota/report`. The call affects only the  caller\'s own job, never a report of another admin. It succeeds even when the caller has no report job.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call queues the cancellation, and you can repeat it. A 200 response means that the request is  queued, not that the job has stopped. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until it returns an  empty result. The response has no body. A report file that is already saved in the My documents folder of  the caller stays there. To delete it, use `DELETE api/2.0/files/file/{fileId}`.
         * @summary Terminate the Docs Connect quota report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tenant-quota-report/
         */
        async terminateTenantQuotaReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateTenantQuotaReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.terminateTenantQuotaReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the configuration of the Docs Connect tenant of the current portal. It returns the configuration as  Docs Connect stored it. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial` or  a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. First read the current values with `GET api/2.0/settings/docscloud/tenant/config`.  Then send back whole sections: `security`, `server`, `wopi`, and `ipFilter`. Sections you leave out do not  reach Docs Connect. In a section you send, an unset field becomes `0`, `false`, or empty. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. The next read returns the new values without  `refresh=true`. The call changes only these settings, never the subscription, the user quota, or the license.  It returns 400 if the body cannot be read, a text is too long, or `server.fileSizeLimit` is out of range. In  that case, nothing reaches Docs Connect.
         * @summary Update the Docs Connect tenant configuration
         * @param {DocsCloudConfigRequestDto} [docsCloudConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateTenantConfig operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tenant-config/
         */
        async updateTenantConfig(docsCloudConfigRequestDto?: DocsCloudConfigRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocsCloudConfigWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateTenantConfig(docsCloudConfigRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['DocsCloudApi.updateTenantConfig']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * DocsCloudApi - factory interface
 * @export
 */
export const DocsCloudApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = DocsCloudApiFp(configuration)
    return {
        /**
         * Calculates the price of switching the portal from Docs Connect to Docs Connect Dev Pack for `quantity` users.  The call changes nothing and charges nothing. To check the subscriptions and the tariff state first, use  `GET api/2.0/portal/tariff`. Requires a DocSpace admin. Other callers get 403. The call is read-only, so you  can try several values of `quantity` before the switch. An empty result means that the billing service cannot  price the switch. In that case, do not start the switch. To switch, use  `POST api/2.0/settings/docscloud/switchtodevpack` with the same `quantity`. It needs no value from this  response. To price a new number of users for an existing subscription, use  `PUT api/2.0/portal/payment/calculatewallet`. The call returns 400 if the body cannot be read, or the portal  has no active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack,  or `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
         * @summary Calculate the Docs Connect Dev Pack switch cost
         * @param {DocsCloudApiCalculateDevPackRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for calculateDevPack operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/calculate-dev-pack/
         * @throws {RequiredError}
         */
        calculateDevPack(requestParameters: DocsCloudApiCalculateDevPackRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PaymentCalculationWrapper> {
            return localVarFp.calculateDevPack(requestParameters.docsCloudDevPackRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a background job that saves the Docs Connect user quota of the current portal as an xlsx file. The  portal saves the file in the My documents folder of the caller. The report lists the editors and viewers with  the type and expiration date of each. It also sums up the internal, external, and remaining users against the  license limits. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call does not check for a Docs Connect tenant. Without one, the job fails and puts  the reason in `error`. The call queues work. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until  `isCompleted` is true. Then take the file from `resultFileId` or `resultFileUrl`. To cancel a running job, use  `DELETE api/2.0/settings/docscloud/tenant/quota/report`. Each caller has one report job at a time. While it  runs, a repeated call returns that job and starts no second one. After the job ends, a repeated call builds a  new report and saves another file. A new job comes back with `percentage` 0, not the report. The report shows  the quota at the moment of the build, and its file name has the build date. To read the same data as JSON, use  `GET api/2.0/settings/docscloud/tenant/quota`.
         * @summary Start the Docs Connect quota report
         * @param {*} [options] Override http request option.
         * REST API Reference for createTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-tenant-quota-report/
         * @throws {RequiredError}
         */
        createTenantQuotaReport(options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.createTenantQuotaReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the Docs Connect tenant of the current portal. It describes the Docs Connect server assigned to the  portal. It also gives the subscription end date and the payment. A tenant exists only after a Docs Connect  trial from `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  portal caches the tenant for an hour, and the absence of a tenant for a minute. So after a subscription change,  pass `refresh=true` to read the current state from Docs Connect. The `address` field is the full address of  the server. The dates in the result are in UTC. An empty result means that the portal has no Docs Connect  tenant yet. This is a normal state, not an error. So use this call to check if Docs Connect is active. To read  the license, the configuration, the user quota, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`,  `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`, or  `GET api/2.0/settings/docscloud/tenant/usage`. Each of them returns 400 while the portal has no tenant.
         * @summary Get the Docs Connect tenant
         * @param {DocsCloudApiGetTenantRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenant operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant/
         * @throws {RequiredError}
         */
        getTenant(requestParameters: DocsCloudApiGetTenantRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocsCloudTenantWrapper> {
            return localVarFp.getTenant(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the configuration of the Docs Connect tenant of the current portal. It includes the tenant name, the  security secret and header, the server file size limit, and anonymous access. It also includes the WOPI switch  and the IP filter rules. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial`  or a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call is read-only. The portal caches the answer for an hour. To read  the current state from Docs Connect, pass `refresh=true`. An update with  `PUT api/2.0/settings/docscloud/tenant/config` clears the cached copy, so the next read needs no refresh. The  `security.secret` field is a credential, so treat the response as sensitive. An empty or missing  `ipFilter.rules` means that no address is restricted. To read the license, the server address, the users  counted, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`, `GET api/2.0/settings/docscloud/tenant`,  `GET api/2.0/settings/docscloud/tenant/quota`, or `GET api/2.0/settings/docscloud/tenant/usage`.
         * @summary Get the Docs Connect tenant configuration
         * @param {DocsCloudApiGetTenantConfigRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantConfig operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-config/
         * @throws {RequiredError}
         */
        getTenantConfig(requestParameters: DocsCloudApiGetTenantConfigRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocsCloudConfigWrapper> {
            return localVarFp.getTenantConfig(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the Docs Connect license of the current portal, its server, and the user limits of the license. It  also returns the editor and viewer usage of the current period. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. So after a subscription change, pass  `refresh=true` to read the current state from Docs Connect. If the portal has a paid Docs Connect or Docs  Connect Dev Pack subscription, `license.trial` is `false`. This holds even when the license itself is a trial.  The dates in the result are in UTC. For one total of active users without the split by role, use  `GET api/2.0/settings/docscloud/tenant/usage`. To read the configuration, the users counted, or the server  address, use `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`,  or `GET api/2.0/settings/docscloud/tenant`.
         * @summary Get the Docs Connect tenant information
         * @param {DocsCloudApiGetTenantInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-info/
         * @throws {RequiredError}
         */
        getTenantInfo(requestParameters: DocsCloudApiGetTenantInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocsCloudTenantInfoWrapper> {
            return localVarFp.getTenantInfo(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the Docs Connect user quota of the current portal. It lists the users who count as Docs Connect editors  and as viewers, and when each entry expires. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only, and the portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The `users`  list holds the editors, and `usersView` holds the viewers, in no particular order. For a portal member,  `userId` is the DocSpace user ID. For anyone else, it is an ID of Docs Connect. The `expire` value is a UTC  date and time as a string. Empty lists mean that no user is counted yet. For the license limits and the totals  by role, use `GET api/2.0/settings/docscloud/tenant/info`. For one total of active users, use  `GET api/2.0/settings/docscloud/tenant/usage`. To get the same lists as an xlsx file, use  `POST api/2.0/settings/docscloud/tenant/quota/report`.
         * @summary Get the Docs Connect tenant quota
         * @param {DocsCloudApiGetTenantQuotaRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-quota/
         * @throws {RequiredError}
         */
        getTenantQuota(requestParameters: DocsCloudApiGetTenantQuotaRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocsCloudQuotaWrapper> {
            return localVarFp.getTenantQuota(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the Docs Connect user quota report that the caller started with  `POST api/2.0/settings/docscloud/tenant/quota/report`. It shows only the caller\'s own job, never a report of  another admin. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  The job also completes on failure, so then check `error`. It is empty if the report was built, and holds the  failure message otherwise. The report file also stays in the My documents folder of the caller. An empty  result means that the caller has no job. Either none was started, it was cancelled, or the portal deleted its  state. The portal keeps the state of a finished job for a day, and a new report deletes it. This is a normal  state, not an error. To cancel a report, use `DELETE api/2.0/settings/docscloud/tenant/quota/report`.
         * @summary Get the Docs Connect quota report status
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-quota-report/
         * @throws {RequiredError}
         */
        getTenantQuotaReport(options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.getTenantQuotaReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the number of active Docs Connect users of the current portal in the current period. The `since` field  is the start of that period, in UTC. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The  `activeCount` field is one total for the whole tenant, with no split by role and no limit. For the editor and  viewer split with the license limits, use `GET api/2.0/settings/docscloud/tenant/info`. To list the counted  users one by one, use `GET api/2.0/settings/docscloud/tenant/quota`.
         * @summary Get the Docs Connect tenant usage
         * @param {DocsCloudApiGetTenantUsageRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-usage/
         * @throws {RequiredError}
         */
        getTenantUsage(requestParameters: DocsCloudApiGetTenantUsageRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocsCloudUsageWrapper> {
            return localVarFp.getTenantUsage(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts the free Docs Connect trial for the current portal. If the trial is granted, the call adds the assigned  Docs Connect server to the Content Security Policy settings. To check the subscriptions and the tariff state  first, use `GET api/2.0/portal/tariff`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and a repeated call returns 400. It  returns `true` if the trial is granted. It also returns `true` if the portal cannot get the server from Docs  Connect. Then the Content Security Policy stays unchanged. To check that Docs Connect is active, use  `GET api/2.0/settings/docscloud/tenant`. The call returns `false` if the billing service declines the trial,  for example after an earlier trial. Then nothing changes. It also returns `false` if the billing service does  not answer, or the portal cannot read its answer. Then the trial may be granted. So check  `GET api/2.0/portal/tariff` with `refresh=true` before you call again. The call never buys a paid plan. To move  a paid Docs Connect subscription to Docs Connect Dev Pack, use `POST api/2.0/settings/docscloud/switchtodevpack`.  The call returns 400 if the portal already has a Docs Connect trial, Docs Connect, or Docs Connect Dev Pack. It  returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It returns 403  if the billing service is not configured. If  the installation has no Docs Connect trial quota, the call returns 404. After a granted trial, the call returns  403 if the server address makes the Content Security Policy header too long. The trial then stays granted.
         * @summary Start the Docs Connect trial
         * @param {*} [options] Override http request option.
         * REST API Reference for startDocsCloudTrial operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/start-docs-cloud-trial/
         * @throws {RequiredError}
         */
        startDocsCloudTrial(options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.startDocsCloudTrial(options).then((request) => request(axios, basePath));
        },
        /**
         * Switches the paid Docs Connect subscription of the current portal to Docs Connect Dev Pack for `quantity` users.  The call charges the price difference to the portal wallet and moves the license to the new product. To check  the subscriptions and the tariff state first, use `GET api/2.0/portal/tariff`. To get the price, use  `POST api/2.0/settings/docscloud/calculatedevpack` with the same `quantity`. Requires a DocSpace admin. Other  callers get 403. The call spends money, and a repeated call returns 400. Concurrent calls run one after  another, so the portal charges the wallet once. It returns `true` if the subscription is switched. It returns  `false` if the billing service declines the switch. Then the portal charges nothing and stays on Docs Connect.  It also returns `false` if the billing service does not answer, or the portal cannot read its answer. Then the  switch may be done. So check `GET api/2.0/portal/tariff` with `refresh=true` before you call again. To change  the number of users, or to return to Docs Connect at the next billing period, use  `PUT api/2.0/portal/payment/updatewallet`. The call returns 400 if the body cannot be read. It also returns 400  without an active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack, or  `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
         * @summary Switch Docs Connect to Docs Connect Dev Pack
         * @param {DocsCloudApiSwitchToDevPackRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for switchToDevPack operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/switch-to-dev-pack/
         * @throws {RequiredError}
         */
        switchToDevPack(requestParameters: DocsCloudApiSwitchToDevPackRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.switchToDevPack(requestParameters.docsCloudDevPackRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Cancels the Docs Connect user quota report of the caller and deletes its job. After this call, the caller can  start a new report with `POST api/2.0/settings/docscloud/tenant/quota/report`. The call affects only the  caller\'s own job, never a report of another admin. It succeeds even when the caller has no report job.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call queues the cancellation, and you can repeat it. A 200 response means that the request is  queued, not that the job has stopped. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until it returns an  empty result. The response has no body. A report file that is already saved in the My documents folder of  the caller stays there. To delete it, use `DELETE api/2.0/files/file/{fileId}`.
         * @summary Terminate the Docs Connect quota report
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateTenantQuotaReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-tenant-quota-report/
         * @throws {RequiredError}
         */
        terminateTenantQuotaReport(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.terminateTenantQuotaReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the configuration of the Docs Connect tenant of the current portal. It returns the configuration as  Docs Connect stored it. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial` or  a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. First read the current values with `GET api/2.0/settings/docscloud/tenant/config`.  Then send back whole sections: `security`, `server`, `wopi`, and `ipFilter`. Sections you leave out do not  reach Docs Connect. In a section you send, an unset field becomes `0`, `false`, or empty. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. The next read returns the new values without  `refresh=true`. The call changes only these settings, never the subscription, the user quota, or the license.  It returns 400 if the body cannot be read, a text is too long, or `server.fileSizeLimit` is out of range. In  that case, nothing reaches Docs Connect.
         * @summary Update the Docs Connect tenant configuration
         * @param {DocsCloudApiUpdateTenantConfigRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateTenantConfig operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-tenant-config/
         * @throws {RequiredError}
         */
        updateTenantConfig(requestParameters: DocsCloudApiUpdateTenantConfigRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocsCloudConfigWrapper> {
            return localVarFp.updateTenantConfig(requestParameters.docsCloudConfigRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for calculateDevPack operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiCalculateDevPackRequest
 */
export interface DocsCloudApiCalculateDevPackRequest {
    /**
     * 
     * @type {DocsCloudDevPackRequestDto}
     * @memberof DocsCloudApiCalculateDevPack
     */
    readonly docsCloudDevPackRequestDto?: DocsCloudDevPackRequestDto
}

/**
 * Request parameters for getTenant operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiGetTenantRequest
 */
export interface DocsCloudApiGetTenantRequest {
    /**
     * Pass `true` to skip the cached copy and request the tenant from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to an hour old, or up to a minute old while the portal has no tenant.
     * @type {boolean}
     * @memberof DocsCloudApiGetTenant
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getTenantConfig operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiGetTenantConfigRequest
 */
export interface DocsCloudApiGetTenantConfigRequest {
    /**
     * Pass `true` to skip the cached copy and request the configuration from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to an hour old.
     * @type {boolean}
     * @memberof DocsCloudApiGetTenantConfig
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getTenantInfo operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiGetTenantInfoRequest
 */
export interface DocsCloudApiGetTenantInfoRequest {
    /**
     * Pass `true` to skip the cached copy and request the license, server and usage information from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
     * @type {boolean}
     * @memberof DocsCloudApiGetTenantInfo
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getTenantQuota operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiGetTenantQuotaRequest
 */
export interface DocsCloudApiGetTenantQuotaRequest {
    /**
     * Pass `true` to skip the cached copy and request the user quota from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
     * @type {boolean}
     * @memberof DocsCloudApiGetTenantQuota
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getTenantUsage operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiGetTenantUsageRequest
 */
export interface DocsCloudApiGetTenantUsageRequest {
    /**
     * Pass `true` to skip the cached copy and request the usage statistics from Docs Connect again, replacing the cached one; with the default `false` the answer may be up to a minute old.
     * @type {boolean}
     * @memberof DocsCloudApiGetTenantUsage
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for switchToDevPack operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiSwitchToDevPackRequest
 */
export interface DocsCloudApiSwitchToDevPackRequest {
    /**
     * 
     * @type {DocsCloudDevPackRequestDto}
     * @memberof DocsCloudApiSwitchToDevPack
     */
    readonly docsCloudDevPackRequestDto?: DocsCloudDevPackRequestDto
}

/**
 * Request parameters for updateTenantConfig operation in DocsCloudApi.
 * @export
 * @interface DocsCloudApiUpdateTenantConfigRequest
 */
export interface DocsCloudApiUpdateTenantConfigRequest {
    /**
     * 
     * @type {DocsCloudConfigRequestDto}
     * @memberof DocsCloudApiUpdateTenantConfig
     */
    readonly docsCloudConfigRequestDto?: DocsCloudConfigRequestDto
}

/**
 * DocsCloudApi - object-oriented interface
 * @export
 * @class DocsCloudApi
 * @extends {BaseAPI}
 */
export class DocsCloudApi extends BaseAPI {
    /**
     * Calculates the price of switching the portal from Docs Connect to Docs Connect Dev Pack for `quantity` users.  The call changes nothing and charges nothing. To check the subscriptions and the tariff state first, use  `GET api/2.0/portal/tariff`. Requires a DocSpace admin. Other callers get 403. The call is read-only, so you  can try several values of `quantity` before the switch. An empty result means that the billing service cannot  price the switch. In that case, do not start the switch. To switch, use  `POST api/2.0/settings/docscloud/switchtodevpack` with the same `quantity`. It needs no value from this  response. To price a new number of users for an existing subscription, use  `PUT api/2.0/portal/payment/calculatewallet`. The call returns 400 if the body cannot be read, or the portal  has no active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack,  or `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
     * @summary Calculate the Docs Connect Dev Pack switch cost
     * @param {SettingsDocsCloudApiCalculateDevPackRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public calculateDevPack(requestParameters: DocsCloudApiCalculateDevPackRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).calculateDevPack(requestParameters.docsCloudDevPackRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a background job that saves the Docs Connect user quota of the current portal as an xlsx file. The  portal saves the file in the My documents folder of the caller. The report lists the editors and viewers with  the type and expiration date of each. It also sums up the internal, external, and remaining users against the  license limits. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call does not check for a Docs Connect tenant. Without one, the job fails and puts  the reason in `error`. The call queues work. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until  `isCompleted` is true. Then take the file from `resultFileId` or `resultFileUrl`. To cancel a running job, use  `DELETE api/2.0/settings/docscloud/tenant/quota/report`. Each caller has one report job at a time. While it  runs, a repeated call returns that job and starts no second one. After the job ends, a repeated call builds a  new report and saves another file. A new job comes back with `percentage` 0, not the report. The report shows  the quota at the moment of the build, and its file name has the build date. To read the same data as JSON, use  `GET api/2.0/settings/docscloud/tenant/quota`.
     * @summary Start the Docs Connect quota report
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public createTenantQuotaReport(options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).createTenantQuotaReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the Docs Connect tenant of the current portal. It describes the Docs Connect server assigned to the  portal. It also gives the subscription end date and the payment. A tenant exists only after a Docs Connect  trial from `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  portal caches the tenant for an hour, and the absence of a tenant for a minute. So after a subscription change,  pass `refresh=true` to read the current state from Docs Connect. The `address` field is the full address of  the server. The dates in the result are in UTC. An empty result means that the portal has no Docs Connect  tenant yet. This is a normal state, not an error. So use this call to check if Docs Connect is active. To read  the license, the configuration, the user quota, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`,  `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`, or  `GET api/2.0/settings/docscloud/tenant/usage`. Each of them returns 400 while the portal has no tenant.
     * @summary Get the Docs Connect tenant
     * @param {SettingsDocsCloudApiGetTenantRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public getTenant(requestParameters: DocsCloudApiGetTenantRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).getTenant(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the configuration of the Docs Connect tenant of the current portal. It includes the tenant name, the  security secret and header, the server file size limit, and anonymous access. It also includes the WOPI switch  and the IP filter rules. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial`  or a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. Requires the EditPortalSettings permission, which the portal owner and DocSpace  admins have. Other callers get 403. The call is read-only. The portal caches the answer for an hour. To read  the current state from Docs Connect, pass `refresh=true`. An update with  `PUT api/2.0/settings/docscloud/tenant/config` clears the cached copy, so the next read needs no refresh. The  `security.secret` field is a credential, so treat the response as sensitive. An empty or missing  `ipFilter.rules` means that no address is restricted. To read the license, the server address, the users  counted, or the usage, use `GET api/2.0/settings/docscloud/tenant/info`, `GET api/2.0/settings/docscloud/tenant`,  `GET api/2.0/settings/docscloud/tenant/quota`, or `GET api/2.0/settings/docscloud/tenant/usage`.
     * @summary Get the Docs Connect tenant configuration
     * @param {SettingsDocsCloudApiGetTenantConfigRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public getTenantConfig(requestParameters: DocsCloudApiGetTenantConfigRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).getTenantConfig(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the Docs Connect license of the current portal, its server, and the user limits of the license. It  also returns the editor and viewer usage of the current period. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. So after a subscription change, pass  `refresh=true` to read the current state from Docs Connect. If the portal has a paid Docs Connect or Docs  Connect Dev Pack subscription, `license.trial` is `false`. This holds even when the license itself is a trial.  The dates in the result are in UTC. For one total of active users without the split by role, use  `GET api/2.0/settings/docscloud/tenant/usage`. To read the configuration, the users counted, or the server  address, use `GET api/2.0/settings/docscloud/tenant/config`, `GET api/2.0/settings/docscloud/tenant/quota`,  or `GET api/2.0/settings/docscloud/tenant`.
     * @summary Get the Docs Connect tenant information
     * @param {SettingsDocsCloudApiGetTenantInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public getTenantInfo(requestParameters: DocsCloudApiGetTenantInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).getTenantInfo(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the Docs Connect user quota of the current portal. It lists the users who count as Docs Connect editors  and as viewers, and when each entry expires. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only, and the portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The `users`  list holds the editors, and `usersView` holds the viewers, in no particular order. For a portal member,  `userId` is the DocSpace user ID. For anyone else, it is an ID of Docs Connect. The `expire` value is a UTC  date and time as a string. Empty lists mean that no user is counted yet. For the license limits and the totals  by role, use `GET api/2.0/settings/docscloud/tenant/info`. For one total of active users, use  `GET api/2.0/settings/docscloud/tenant/usage`. To get the same lists as an xlsx file, use  `POST api/2.0/settings/docscloud/tenant/quota/report`.
     * @summary Get the Docs Connect tenant quota
     * @param {SettingsDocsCloudApiGetTenantQuotaRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public getTenantQuota(requestParameters: DocsCloudApiGetTenantQuotaRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).getTenantQuota(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the Docs Connect user quota report that the caller started with  `POST api/2.0/settings/docscloud/tenant/quota/report`. It shows only the caller\'s own job, never a report of  another admin. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have.  Other callers get 403. The call is read-only. This is the call to poll. Repeat it until `isCompleted` is true.  The job also completes on failure, so then check `error`. It is empty if the report was built, and holds the  failure message otherwise. The report file also stays in the My documents folder of the caller. An empty  result means that the caller has no job. Either none was started, it was cancelled, or the portal deleted its  state. The portal keeps the state of a finished job for a day, and a new report deletes it. This is a normal  state, not an error. To cancel a report, use `DELETE api/2.0/settings/docscloud/tenant/quota/report`.
     * @summary Get the Docs Connect quota report status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public getTenantQuotaReport(options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).getTenantQuotaReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the number of active Docs Connect users of the current portal in the current period. The `since` field  is the start of that period, in UTC. The portal needs a Docs Connect tenant from  `POST api/2.0/settings/docscloud/trial` or a Docs Connect purchase. Without one, the call returns 400, and  `GET api/2.0/settings/docscloud/tenant` returns an empty result. Requires the EditPortalSettings permission,  which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The portal  caches the answer for a minute. To read the current state from Docs Connect, pass `refresh=true`. The  `activeCount` field is one total for the whole tenant, with no split by role and no limit. For the editor and  viewer split with the license limits, use `GET api/2.0/settings/docscloud/tenant/info`. To list the counted  users one by one, use `GET api/2.0/settings/docscloud/tenant/quota`.
     * @summary Get the Docs Connect tenant usage
     * @param {SettingsDocsCloudApiGetTenantUsageRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public getTenantUsage(requestParameters: DocsCloudApiGetTenantUsageRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).getTenantUsage(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts the free Docs Connect trial for the current portal. If the trial is granted, the call adds the assigned  Docs Connect server to the Content Security Policy settings. To check the subscriptions and the tariff state  first, use `GET api/2.0/portal/tariff`. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call changes data, and a repeated call returns 400. It  returns `true` if the trial is granted. It also returns `true` if the portal cannot get the server from Docs  Connect. Then the Content Security Policy stays unchanged. To check that Docs Connect is active, use  `GET api/2.0/settings/docscloud/tenant`. The call returns `false` if the billing service declines the trial,  for example after an earlier trial. Then nothing changes. It also returns `false` if the billing service does  not answer, or the portal cannot read its answer. Then the trial may be granted. So check  `GET api/2.0/portal/tariff` with `refresh=true` before you call again. The call never buys a paid plan. To move  a paid Docs Connect subscription to Docs Connect Dev Pack, use `POST api/2.0/settings/docscloud/switchtodevpack`.  The call returns 400 if the portal already has a Docs Connect trial, Docs Connect, or Docs Connect Dev Pack. It  returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It returns 403  if the billing service is not configured. If  the installation has no Docs Connect trial quota, the call returns 404. After a granted trial, the call returns  403 if the server address makes the Content Security Policy header too long. The trial then stays granted.
     * @summary Start the Docs Connect trial
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public startDocsCloudTrial(options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).startDocsCloudTrial(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Switches the paid Docs Connect subscription of the current portal to Docs Connect Dev Pack for `quantity` users.  The call charges the price difference to the portal wallet and moves the license to the new product. To check  the subscriptions and the tariff state first, use `GET api/2.0/portal/tariff`. To get the price, use  `POST api/2.0/settings/docscloud/calculatedevpack` with the same `quantity`. Requires a DocSpace admin. Other  callers get 403. The call spends money, and a repeated call returns 400. Concurrent calls run one after  another, so the portal charges the wallet once. It returns `true` if the subscription is switched. It returns  `false` if the billing service declines the switch. Then the portal charges nothing and stays on Docs Connect.  It also returns `false` if the billing service does not answer, or the portal cannot read its answer. Then the  switch may be done. So check `GET api/2.0/portal/tariff` with `refresh=true` before you call again. To change  the number of users, or to return to Docs Connect at the next billing period, use  `PUT api/2.0/portal/payment/updatewallet`. The call returns 400 if the body cannot be read. It also returns 400  without an active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack, or  `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404  for a portal without a billing customer, or an installation without these wallet products.
     * @summary Switch Docs Connect to Docs Connect Dev Pack
     * @param {SettingsDocsCloudApiSwitchToDevPackRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public switchToDevPack(requestParameters: DocsCloudApiSwitchToDevPackRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).switchToDevPack(requestParameters.docsCloudDevPackRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Cancels the Docs Connect user quota report of the caller and deletes its job. After this call, the caller can  start a new report with `POST api/2.0/settings/docscloud/tenant/quota/report`. The call affects only the  caller\'s own job, never a report of another admin. It succeeds even when the caller has no report job.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call queues the cancellation, and you can repeat it. A 200 response means that the request is  queued, not that the job has stopped. Repeat `GET api/2.0/settings/docscloud/tenant/quota/report` until it returns an  empty result. The response has no body. A report file that is already saved in the My documents folder of  the caller stays there. To delete it, use `DELETE api/2.0/files/file/{fileId}`.
     * @summary Terminate the Docs Connect quota report
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public terminateTenantQuotaReport(options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).terminateTenantQuotaReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the configuration of the Docs Connect tenant of the current portal. It returns the configuration as  Docs Connect stored it. The portal needs a Docs Connect tenant from `POST api/2.0/settings/docscloud/trial` or  a Docs Connect purchase. Without one, the call returns 400, and `GET api/2.0/settings/docscloud/tenant`  returns an empty result. First read the current values with `GET api/2.0/settings/docscloud/tenant/config`.  Then send back whole sections: `security`, `server`, `wopi`, and `ipFilter`. Sections you leave out do not  reach Docs Connect. In a section you send, an unset field becomes `0`, `false`, or empty. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call  changes data, and you can repeat it with the same body. The next read returns the new values without  `refresh=true`. The call changes only these settings, never the subscription, the user quota, or the license.  It returns 400 if the body cannot be read, a text is too long, or `server.fileSizeLimit` is out of range. In  that case, nothing reaches Docs Connect.
     * @summary Update the Docs Connect tenant configuration
     * @param {SettingsDocsCloudApiUpdateTenantConfigRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DocsCloudApi
     */
    public updateTenantConfig(requestParameters: DocsCloudApiUpdateTenantConfigRequest = {}, options?: RawAxiosRequestConfig) {
        return DocsCloudApiFp(this.configuration).updateTenantConfig(requestParameters.docsCloudConfigRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

