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
import type { DoubleWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { TariffWrapper } from '../../models';
// @ts-ignore
import type { TenantQuotaWrapper } from '../../models';
// @ts-ignore
import type { UpcomingPaymentArrayWrapper } from '../../models';
/**
 * PortalQuotaApi - axios parameter creator
 * @export
 */
export const PortalQuotaApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the quota of the portal, which is the allowance its tariff gives. It has the limits on users, paid  users, rooms, total size, and file size, and the features. Requires the EditPortalSettings permission, which  the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and also works while  the portal is unpaid. Sizes are in bytes. A free or trial quota has no price. The quota shows what the portal  may use, not what it uses. The usage comes from `GET api/2.0/portal/usedspace` and  `GET api/2.0/portal/userscount`. To list the quotas the portal can switch to, use  `GET api/2.0/portal/payment/quotas`. To read the billing state, use `GET api/2.0/portal/tariff`.
         * @summary Get the portal quota
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-quota/
         */
        getPortalQuota: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/quota`;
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
         * Returns the tariff of the portal, with its state, the end of the current period, and its quotas. Any signed-in  user can call it, including a guest. Every caller gets `state` and `restricted`. A room admin or a DocSpace  admin also gets `dueDate` and `delayDueDate`. Only a caller with the EditPortalSettings permission gets the  other fields. The portal owner and DocSpace admins have this permission. The call is read-only and also works  while the portal is unpaid. With `refresh` set to `true`, the call reads the tariff from billing, not from the  cache. If the tariff is in the grace period, the call also reads the billing customer again. Without  `refresh`, `restricted` follows the billing customer as the portal last read it. The portal reads the customer  again after its 10-minute cache, when a call needs it. Until then, a change of the payment method does not  show. To see what the next period costs, use `GET api/2.0/portal/tariff/upcoming`.
         * @summary Get the portal tariff
         * @param {boolean} [refresh] Whether the tariff is re-read from the billing system instead of the portal cache. The remote read is slower,  so ask for it right after a payment and leave it off for ordinary page loads.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalTariff operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-tariff/
         */
        getPortalTariff: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/tariff`;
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
         * Returns the space that the content of the portal uses, in gigabytes rounded to two decimals. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call is read-only. The answer is a number, not an object. The portal adds up the storage counters of its  accounts. So system data that belongs to no account is not counted. To compare the result with the allowance,  use `maxTotalSize` of `GET api/2.0/portal/quota`, which is in bytes. The call does not split the space by room  or user.
         * @summary Get the portal used space
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalUsedSpace operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-used-space/
         */
        getPortalUsedSpace: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/usedspace`;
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
         * Returns the cheapest quota that is not yearly and allows more users than the portal has active accounts.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and buys nothing. The answer has the shape of `GET api/2.0/portal/quota`, with  sizes in bytes. If no quota fits, the call returns 200 with no quota. To list all quotas, use  `GET api/2.0/portal/payment/quotas`. To buy one, use `PUT api/2.0/portal/payment/url`.
         * @summary Get the recommended quota
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRightQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-right-quota/
         */
        getRightQuota: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/quota/right`;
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
         * Returns the next charges of the portal for the quotas of its tariff. The list has one entry per quota.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and also works while the portal is unpaid. The list skips overdue quotas. It  also skips quotas without a price, such as a trial or a free plan. So the list can be empty on a portal with a  tariff. If a switch to another quota is planned, the entry shows the next quota and its quantity. With  `refresh` set to `true`, the call reads the tariff from the billing system instead of the cache.
         * @summary Get upcoming payments
         * @param {boolean} [refresh] Whether the tariff is re-read from the billing system instead of the portal cache. The remote read is slower,  so ask for it right after a payment and leave it off for ordinary page loads.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUpcomingPayments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-upcoming-payments/
         */
        getUpcomingPayments: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/tariff/upcoming`;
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
    }
};

/**
 * PortalQuotaApi - functional programming interface
 * @export
 */
export const PortalQuotaApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PortalQuotaApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the quota of the portal, which is the allowance its tariff gives. It has the limits on users, paid  users, rooms, total size, and file size, and the features. Requires the EditPortalSettings permission, which  the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and also works while  the portal is unpaid. Sizes are in bytes. A free or trial quota has no price. The quota shows what the portal  may use, not what it uses. The usage comes from `GET api/2.0/portal/usedspace` and  `GET api/2.0/portal/userscount`. To list the quotas the portal can switch to, use  `GET api/2.0/portal/payment/quotas`. To read the billing state, use `GET api/2.0/portal/tariff`.
         * @summary Get the portal quota
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-quota/
         */
        async getPortalQuota(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantQuotaWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalQuota(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalQuotaApi.getPortalQuota']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the tariff of the portal, with its state, the end of the current period, and its quotas. Any signed-in  user can call it, including a guest. Every caller gets `state` and `restricted`. A room admin or a DocSpace  admin also gets `dueDate` and `delayDueDate`. Only a caller with the EditPortalSettings permission gets the  other fields. The portal owner and DocSpace admins have this permission. The call is read-only and also works  while the portal is unpaid. With `refresh` set to `true`, the call reads the tariff from billing, not from the  cache. If the tariff is in the grace period, the call also reads the billing customer again. Without  `refresh`, `restricted` follows the billing customer as the portal last read it. The portal reads the customer  again after its 10-minute cache, when a call needs it. Until then, a change of the payment method does not  show. To see what the next period costs, use `GET api/2.0/portal/tariff/upcoming`.
         * @summary Get the portal tariff
         * @param {boolean} [refresh] Whether the tariff is re-read from the billing system instead of the portal cache. The remote read is slower,  so ask for it right after a payment and leave it off for ordinary page loads.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalTariff operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-tariff/
         */
        async getPortalTariff(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TariffWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalTariff(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalQuotaApi.getPortalTariff']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the space that the content of the portal uses, in gigabytes rounded to two decimals. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call is read-only. The answer is a number, not an object. The portal adds up the storage counters of its  accounts. So system data that belongs to no account is not counted. To compare the result with the allowance,  use `maxTotalSize` of `GET api/2.0/portal/quota`, which is in bytes. The call does not split the space by room  or user.
         * @summary Get the portal used space
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalUsedSpace operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-used-space/
         */
        async getPortalUsedSpace(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DoubleWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalUsedSpace(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalQuotaApi.getPortalUsedSpace']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the cheapest quota that is not yearly and allows more users than the portal has active accounts.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and buys nothing. The answer has the shape of `GET api/2.0/portal/quota`, with  sizes in bytes. If no quota fits, the call returns 200 with no quota. To list all quotas, use  `GET api/2.0/portal/payment/quotas`. To buy one, use `PUT api/2.0/portal/payment/url`.
         * @summary Get the recommended quota
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRightQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-right-quota/
         */
        async getRightQuota(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantQuotaWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRightQuota(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalQuotaApi.getRightQuota']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the next charges of the portal for the quotas of its tariff. The list has one entry per quota.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and also works while the portal is unpaid. The list skips overdue quotas. It  also skips quotas without a price, such as a trial or a free plan. So the list can be empty on a portal with a  tariff. If a switch to another quota is planned, the entry shows the next quota and its quantity. With  `refresh` set to `true`, the call reads the tariff from the billing system instead of the cache.
         * @summary Get upcoming payments
         * @param {boolean} [refresh] Whether the tariff is re-read from the billing system instead of the portal cache. The remote read is slower,  so ask for it right after a payment and leave it off for ordinary page loads.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getUpcomingPayments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-upcoming-payments/
         */
        async getUpcomingPayments(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UpcomingPaymentArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getUpcomingPayments(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PortalQuotaApi.getUpcomingPayments']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PortalQuotaApi - factory interface
 * @export
 */
export const PortalQuotaApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PortalQuotaApiFp(configuration)
    return {
        /**
         * Returns the quota of the portal, which is the allowance its tariff gives. It has the limits on users, paid  users, rooms, total size, and file size, and the features. Requires the EditPortalSettings permission, which  the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and also works while  the portal is unpaid. Sizes are in bytes. A free or trial quota has no price. The quota shows what the portal  may use, not what it uses. The usage comes from `GET api/2.0/portal/usedspace` and  `GET api/2.0/portal/userscount`. To list the quotas the portal can switch to, use  `GET api/2.0/portal/payment/quotas`. To read the billing state, use `GET api/2.0/portal/tariff`.
         * @summary Get the portal quota
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-quota/
         * @throws {RequiredError}
         */
        getPortalQuota(options?: RawAxiosRequestConfig): AxiosPromise<TenantQuotaWrapper> {
            return localVarFp.getPortalQuota(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the tariff of the portal, with its state, the end of the current period, and its quotas. Any signed-in  user can call it, including a guest. Every caller gets `state` and `restricted`. A room admin or a DocSpace  admin also gets `dueDate` and `delayDueDate`. Only a caller with the EditPortalSettings permission gets the  other fields. The portal owner and DocSpace admins have this permission. The call is read-only and also works  while the portal is unpaid. With `refresh` set to `true`, the call reads the tariff from billing, not from the  cache. If the tariff is in the grace period, the call also reads the billing customer again. Without  `refresh`, `restricted` follows the billing customer as the portal last read it. The portal reads the customer  again after its 10-minute cache, when a call needs it. Until then, a change of the payment method does not  show. To see what the next period costs, use `GET api/2.0/portal/tariff/upcoming`.
         * @summary Get the portal tariff
         * @param {PortalQuotaApiGetPortalTariffRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalTariff operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-tariff/
         * @throws {RequiredError}
         */
        getPortalTariff(requestParameters: PortalQuotaApiGetPortalTariffRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TariffWrapper> {
            return localVarFp.getPortalTariff(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the space that the content of the portal uses, in gigabytes rounded to two decimals. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call is read-only. The answer is a number, not an object. The portal adds up the storage counters of its  accounts. So system data that belongs to no account is not counted. To compare the result with the allowance,  use `maxTotalSize` of `GET api/2.0/portal/quota`, which is in bytes. The call does not split the space by room  or user.
         * @summary Get the portal used space
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalUsedSpace operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-used-space/
         * @throws {RequiredError}
         */
        getPortalUsedSpace(options?: RawAxiosRequestConfig): AxiosPromise<DoubleWrapper> {
            return localVarFp.getPortalUsedSpace(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the cheapest quota that is not yearly and allows more users than the portal has active accounts.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and buys nothing. The answer has the shape of `GET api/2.0/portal/quota`, with  sizes in bytes. If no quota fits, the call returns 200 with no quota. To list all quotas, use  `GET api/2.0/portal/payment/quotas`. To buy one, use `PUT api/2.0/portal/payment/url`.
         * @summary Get the recommended quota
         * @param {*} [options] Override http request option.
         * REST API Reference for getRightQuota operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-right-quota/
         * @throws {RequiredError}
         */
        getRightQuota(options?: RawAxiosRequestConfig): AxiosPromise<TenantQuotaWrapper> {
            return localVarFp.getRightQuota(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the next charges of the portal for the quotas of its tariff. The list has one entry per quota.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and also works while the portal is unpaid. The list skips overdue quotas. It  also skips quotas without a price, such as a trial or a free plan. So the list can be empty on a portal with a  tariff. If a switch to another quota is planned, the entry shows the next quota and its quantity. With  `refresh` set to `true`, the call reads the tariff from the billing system instead of the cache.
         * @summary Get upcoming payments
         * @param {PortalQuotaApiGetUpcomingPaymentsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getUpcomingPayments operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-upcoming-payments/
         * @throws {RequiredError}
         */
        getUpcomingPayments(requestParameters: PortalQuotaApiGetUpcomingPaymentsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<UpcomingPaymentArrayWrapper> {
            return localVarFp.getUpcomingPayments(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getPortalTariff operation in PortalQuotaApi.
 * @export
 * @interface PortalQuotaApiGetPortalTariffRequest
 */
export interface PortalQuotaApiGetPortalTariffRequest {
    /**
     * Whether the tariff is re-read from the billing system instead of the portal cache. The remote read is slower,  so ask for it right after a payment and leave it off for ordinary page loads.
     * @type {boolean}
     * @memberof PortalQuotaApiGetPortalTariff
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getUpcomingPayments operation in PortalQuotaApi.
 * @export
 * @interface PortalQuotaApiGetUpcomingPaymentsRequest
 */
export interface PortalQuotaApiGetUpcomingPaymentsRequest {
    /**
     * Whether the tariff is re-read from the billing system instead of the portal cache. The remote read is slower,  so ask for it right after a payment and leave it off for ordinary page loads.
     * @type {boolean}
     * @memberof PortalQuotaApiGetUpcomingPayments
     */
    readonly refresh?: boolean
}

/**
 * PortalQuotaApi - object-oriented interface
 * @export
 * @class PortalQuotaApi
 * @extends {BaseAPI}
 */
export class PortalQuotaApi extends BaseAPI {
    /**
     * Returns the quota of the portal, which is the allowance its tariff gives. It has the limits on users, paid  users, rooms, total size, and file size, and the features. Requires the EditPortalSettings permission, which  the portal owner and DocSpace admins have. Other callers get 403. The call is read-only and also works while  the portal is unpaid. Sizes are in bytes. A free or trial quota has no price. The quota shows what the portal  may use, not what it uses. The usage comes from `GET api/2.0/portal/usedspace` and  `GET api/2.0/portal/userscount`. To list the quotas the portal can switch to, use  `GET api/2.0/portal/payment/quotas`. To read the billing state, use `GET api/2.0/portal/tariff`.
     * @summary Get the portal quota
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalQuotaApi
     */
    public getPortalQuota(options?: RawAxiosRequestConfig) {
        return PortalQuotaApiFp(this.configuration).getPortalQuota(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the tariff of the portal, with its state, the end of the current period, and its quotas. Any signed-in  user can call it, including a guest. Every caller gets `state` and `restricted`. A room admin or a DocSpace  admin also gets `dueDate` and `delayDueDate`. Only a caller with the EditPortalSettings permission gets the  other fields. The portal owner and DocSpace admins have this permission. The call is read-only and also works  while the portal is unpaid. With `refresh` set to `true`, the call reads the tariff from billing, not from the  cache. If the tariff is in the grace period, the call also reads the billing customer again. Without  `refresh`, `restricted` follows the billing customer as the portal last read it. The portal reads the customer  again after its 10-minute cache, when a call needs it. Until then, a change of the payment method does not  show. To see what the next period costs, use `GET api/2.0/portal/tariff/upcoming`.
     * @summary Get the portal tariff
     * @param {PortalQuotaApiGetPortalTariffRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalQuotaApi
     */
    public getPortalTariff(requestParameters: PortalQuotaApiGetPortalTariffRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalQuotaApiFp(this.configuration).getPortalTariff(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the space that the content of the portal uses, in gigabytes rounded to two decimals. Requires the  EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The  call is read-only. The answer is a number, not an object. The portal adds up the storage counters of its  accounts. So system data that belongs to no account is not counted. To compare the result with the allowance,  use `maxTotalSize` of `GET api/2.0/portal/quota`, which is in bytes. The call does not split the space by room  or user.
     * @summary Get the portal used space
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalQuotaApi
     */
    public getPortalUsedSpace(options?: RawAxiosRequestConfig) {
        return PortalQuotaApiFp(this.configuration).getPortalUsedSpace(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the cheapest quota that is not yearly and allows more users than the portal has active accounts.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and buys nothing. The answer has the shape of `GET api/2.0/portal/quota`, with  sizes in bytes. If no quota fits, the call returns 200 with no quota. To list all quotas, use  `GET api/2.0/portal/payment/quotas`. To buy one, use `PUT api/2.0/portal/payment/url`.
     * @summary Get the recommended quota
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalQuotaApi
     */
    public getRightQuota(options?: RawAxiosRequestConfig) {
        return PortalQuotaApiFp(this.configuration).getRightQuota(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the next charges of the portal for the quotas of its tariff. The list has one entry per quota.  Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers  get 403. The call is read-only and also works while the portal is unpaid. The list skips overdue quotas. It  also skips quotas without a price, such as a trial or a free plan. So the list can be empty on a portal with a  tariff. If a switch to another quota is planned, the entry shows the next quota and its quantity. With  `refresh` set to `true`, the call reads the tariff from the billing system instead of the cache.
     * @summary Get upcoming payments
     * @param {PortalQuotaApiGetUpcomingPaymentsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PortalQuotaApi
     */
    public getUpcomingPayments(requestParameters: PortalQuotaApiGetUpcomingPaymentsRequest = {}, options?: RawAxiosRequestConfig) {
        return PortalQuotaApiFp(this.configuration).getUpcomingPayments(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }
}

