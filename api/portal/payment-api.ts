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
import type { ActiveServiceArrayWrapper } from '../../models';
// @ts-ignore
import type { AiPricesWrapper } from '../../models';
// @ts-ignore
import type { ApplyPromoCodeRequestDto } from '../../models';
// @ts-ignore
import type { BalanceWrapper } from '../../models';
// @ts-ignore
import type { BooleanWrapper } from '../../models';
// @ts-ignore
import type { ChangeWalletServiceStateRequestDto } from '../../models';
// @ts-ignore
import type { CreateServiceLimitRequestDto } from '../../models';
// @ts-ignore
import type { CurrenciesArrayWrapper } from '../../models';
// @ts-ignore
import type { CustomerInfoWrapper } from '../../models';
// @ts-ignore
import type { CustomerMonthlyUsageArrayWrapper } from '../../models';
// @ts-ignore
import type { CustomerMonthlyUsageReportRequestDto } from '../../models';
// @ts-ignore
import type { CustomerOperationsReportRequestDto } from '../../models';
// @ts-ignore
import type { CustomerServiceUsageReportRequestDto } from '../../models';
// @ts-ignore
import type { CustomerServiceUsageReportWrapper } from '../../models';
// @ts-ignore
import type { DepositInitiator } from '../../models';
// @ts-ignore
import type { DepositReportWrapper } from '../../models';
// @ts-ignore
import type { DocumentBuilderTaskWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { GetPortalPrices200Response } from '../../models';
// @ts-ignore
import type { GoodwillBalanceWrapper } from '../../models';
// @ts-ignore
import type { Int32Wrapper } from '../../models';
// @ts-ignore
import type { OpenDepositWrapper } from '../../models';
// @ts-ignore
import type { OperationOrderType } from '../../models';
// @ts-ignore
import type { OperationStatus } from '../../models';
// @ts-ignore
import type { OperationType } from '../../models';
// @ts-ignore
import type { PaymentCalculationWrapper } from '../../models';
// @ts-ignore
import type { PaymentUrlRequestDto } from '../../models';
// @ts-ignore
import type { PromoCodeWrapper } from '../../models';
// @ts-ignore
import type { QuantityRequestDto } from '../../models';
// @ts-ignore
import type { QuotaArrayWrapper } from '../../models';
// @ts-ignore
import type { QuotaWrapper } from '../../models';
// @ts-ignore
import type { ReportWrapper } from '../../models';
// @ts-ignore
import type { RestrictedAiModelsWrapper } from '../../models';
// @ts-ignore
import type { SalesRequestDto } from '../../models';
// @ts-ignore
import type { ServiceLimitOrderBy } from '../../models';
// @ts-ignore
import type { ServiceLimitReportWrapper } from '../../models';
// @ts-ignore
import type { ServiceLimitWrapper } from '../../models';
// @ts-ignore
import type { ServicePriceArrayWrapper } from '../../models';
// @ts-ignore
import type { SetParticipantServiceLimitsRequestDto } from '../../models';
// @ts-ignore
import type { SetRestrictedAiModelsRequestDto } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { SubscriptionBalanceWrapper } from '../../models';
// @ts-ignore
import type { TenantWalletService } from '../../models';
// @ts-ignore
import type { TenantWalletServiceSettingsWrapper } from '../../models';
// @ts-ignore
import type { TenantWalletSettingsRequestDto } from '../../models';
// @ts-ignore
import type { TenantWalletSettingsWrapper } from '../../models';
// @ts-ignore
import type { TopUpDepositRequestDto } from '../../models';
// @ts-ignore
import type { UpdateServiceLimitRequestDto } from '../../models';
// @ts-ignore
import type { WalletQuantityRequestDto } from '../../models';
// @ts-ignore
import type { WalletServiceArrayWrapper } from '../../models';
// @ts-ignore
import type { WalletServiceWrapper } from '../../models';
/**
 * PaymentApi - axios parameter creator
 * @export
 */
export const PaymentApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Redeems a promo code for the portal and credits its bonus money to the bonus balance. Requires the payer of the  portal, whatever the payer\'s role. The payer is the portal user whose email is the email of the billing customer.  Other callers get 403, including the owner and DocSpace admins who do not pay. The call also returns 403 if the  installation has no billing service. The call returns 404 if billing does not know the portal as a customer or  does not answer. The billing customer needs a payment method set that has not expired.  Without one, the call returns 402 with the message `payment_method_required`. To attach one, use `GET  api/2.0/portal/payment/checkoutsetupurl`. The call changes data. A repeated call returns 400 if the billing  service does not accept the same code twice. If the billing service refuses the code, the call returns 400 and  credits nothing. The error message is then the billing reason code, such as `promo_not_found` or `promo_expired`.  The call removes spaces around `promoCode`, then returns 400 if it is empty or too long. The answer says whether  the bonus is credited already (`status` Completed) or later (Pending). To see the bonus, use `GET  api/2.0/portal/payment/customer/goodwill`. A pending bonus appears there later. If the billing service cannot be  reached or fails while it redeems the code, the call returns 402. After 402 or another server error, the bonus  may be credited all the same. So read the bonus balance before you try the same code again. By default, the limit  is 10 calls a minute per user. More calls return 429.
         * @summary Redeem a promo code
         * @param {ApplyPromoCodeRequestDto} [applyPromoCodeRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for applyPromoCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/apply-promo-code/
         */
        applyPromoCode: async (applyPromoCodeRequestDto?: ApplyPromoCodeRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/promocode`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(applyPromoCodeRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the price of a wallet service purchase without making it. Use it to show the amount before the user  confirms the purchase. The call returns 400 if `productQuantityType` is not `Add` or the quantity is not above  zero. It also returns 400 if the product is not a wallet service. The call returns 404 without a billing  customer. The call needs a wallet sub-account or a bonus in the accounting currency. A bonus counts only until it  ends. Without either, the call returns 404. If the bonus cannot be read, the call goes on. If the wallet  balance cannot be read, the call returns 404, also for up to 10 minutes after that. Requires a DocSpace  admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The call is read-only and buys  nothing, so you can repeat it. To make the purchase, use `PUT api/2.0/portal/payment/updatewallet`. The price  is for the moment of the call and is not reserved. So it can change before the purchase. If the billing  service fails, the call returns 200 with an empty body.
         * @summary Calculate the wallet payment amount
         * @param {WalletQuantityRequestDto} [walletQuantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for calculateWalletPayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/calculate-wallet-payment/
         */
        calculateWalletPayment: async (walletQuantityRequestDto?: WalletQuantityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/calculatewallet`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(walletQuantityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns one wallet service on or off for the portal. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. AI tools must be on before you turn on AI search. If it is not, the call returns 403. Turning  off AI tools also turns off AI search. If AI is turned off for the portal, turning on an AI service  returns 403. The call changes data, and you can repeat it with the same body. The call returns all wallet services  that are on after the change. If `service` is not a wallet service, the call returns 400. Turning a service on  does not buy it. To buy units, use `PUT api/2.0/portal/payment/updatewallet`.
         * @summary Switch a wallet service
         * @param {ChangeWalletServiceStateRequestDto} [changeWalletServiceStateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeTenantWalletServiceState operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-tenant-wallet-service-state/
         */
        changeTenantWalletServiceState: async (changeWalletServiceStateRequestDto?: ChangeWalletServiceStateRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicestate`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(changeWalletServiceStateRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that builds the wallet spending per calendar month as an `xlsx` file. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The call queues the job and returns it. The file is  not ready when the response arrives. The body takes only the period, `startDate` and `endDate`. An empty body  covers the time from the creation of the portal until now. The call cuts the months in the portal time zone,  as `GET api/2.0/portal/payment/customer/usage/monthly` does. Repeat  `GET api/2.0/portal/payment/customer/usage/monthly/report` until `isCompleted` is true. Then take the file  from `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller.  The file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/monthly/report`.  If the build fails, the job ends with `error` filled in. The body has no service filter. For a report per  service, use `POST api/2.0/portal/payment/customer/usage/report`.
         * @summary Start the monthly usage report
         * @param {CustomerMonthlyUsageReportRequestDto} [customerMonthlyUsageReportRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-monthly-usage-report/
         */
        createCustomerMonthlyUsageReport: async (customerMonthlyUsageReportRequestDto?: CustomerMonthlyUsageReportRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/monthly/report`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(customerMonthlyUsageReportRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that builds the history of the wallet movements as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/operations`. An empty  body covers the time from the creation of the portal until now. If `serviceName` has a name that the  installation does not sell, the call returns 404. The file marks the AI services paid with the portal\'s own  provider keys, `ai-tools-byok` and `ai-search-byok`, as BYOK. A file built with a name in `serviceName` has  the debit columns and no credit columns. Top-ups and bonus credits are not movements of a service. To see  them, build the file without `serviceName`. Repeat  `GET api/2.0/portal/payment/customer/operationsreport` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/operationsreport`. If the  build fails, the job ends with `error` filled in.
         * @summary Start the operations report
         * @param {CustomerOperationsReportRequestDto} [customerOperationsReportRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-operations-report/
         */
        createCustomerOperationsReport: async (customerOperationsReportRequestDto?: CustomerOperationsReportRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/operationsreport`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(customerOperationsReportRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Starts a job that builds the usage of the wallet services as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/usage`, except  `mergeByok`. An empty body covers the time from the creation of the portal until now. If `serviceName` has a  name that the installation does not sell, the call returns 404. In the file, `ai-tools-byok` and  `ai-search-byok`, paid with the portal\'s own provider keys, stay separate totals marked BYOK. Repeat  `GET api/2.0/portal/payment/customer/usage/report` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/report`. If the  build fails, the job ends with `error` filled in. This report does not affect the operations report. To get  the history of the movements, use `POST api/2.0/portal/payment/customer/operationsreport`.
         * @summary Start the service usage report
         * @param {CustomerServiceUsageReportRequestDto} [customerServiceUsageReportRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-service-usage-report/
         */
        createCustomerServiceUsageReport: async (customerServiceUsageReportRequestDto?: CustomerServiceUsageReportRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/report`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(customerServiceUsageReportRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Creates a spending limit on the AI services, which are AI tools and AI search together. The `scope` field sets  whom the limit applies to. The scope `Total` is for the portal as a whole, and `Global` is for every user  separately. The scope `Custom` is for the user in `userId`. Only `Custom` takes `userId`, and other cases return  400. A personal limit applies to its user instead of the limit for every user. The AI services also check the  limit of the portal. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call changes  data. The call returns 400 if neither `amountValue` nor `quantityValue` is set. With both, the AI services stop  when either is reached. The accounting service can also reject a threshold with 400. An example is a quantity  for services with different units. If the user does not exist, the call returns 404. A second limit of the same  scope or for the same user returns 409. So a repeated call returns 409. To change a limit, use `PUT  api/2.0/portal/payment/servicelimit`. The update call cannot change the scope, the user, or the period later.
         * @summary Create a service limit
         * @param {CreateServiceLimitRequestDto} [createServiceLimitRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-service-limit/
         */
        createServiceLimit: async (createServiceLimitRequestDto?: CreateServiceLimitRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createServiceLimitRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes one spending limit on the AI services. This can be the limit of the portal, the limit for every user,  or a personal limit. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call cannot  be undone. To keep the settings of a limit, turn it off with `PUT api/2.0/portal/payment/servicelimit`  instead. To get a deleted limit back, create a new one with `POST api/2.0/portal/payment/servicelimit`. After  a personal limit is deleted, the limit for every user applies to that user. The call returns 404 if the portal  has no AI service limit with this ID. A repeated call returns 404. The response has no body. If `id` is zero  or negative, the call returns 400.
         * @summary Delete a service limit
         * @param {number} id The ID of the service limit, as returned in `id` by the operation that created it or by the reads of limits.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-service-limit/
         */
        deleteServiceLimit: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('deleteServiceLimit', 'id', id)

            const localVarPath = `/api/2.0/portal/payment/servicelimit/{id}`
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
         * Turns off every personal spending limit on the AI services. Each user then falls back to the limit for every  user, if it is set. The limit of the portal and the limit for every user do not change. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The turned-off limits stop restricting their users  immediately. The portal keeps them, so you can turn each one back on with  `PUT api/2.0/portal/payment/servicelimit`. The call changes data, and a repeated call turns off nothing more.  The call returns the number of limits that it turned off, or 0 if none was in force. To turn off the limit of  one user, use `PUT api/2.0/portal/payment/servicelimit` with `enabled` set to false.
         * @summary Disable the user service limits
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for disableParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/disable-participant-service-limits/
         */
        disableParticipantServiceLimits: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit/participants/disable`;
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
         * Returns the price list of one wallet service as the accounting service keeps it. Requires a DocSpace admin.  Other callers get 403. It also returns 403 if the installation has no billing or accounting service. The call  is read-only. By default, the list also has retired prices and prices that have not started yet. With  `active=true`, the list has only the prices in force now. A service without prices returns an empty list. The  amounts are in the currency of the service, which the records do not name. The installation caches the list  for all portals for up to an hour. So a change in the accounting service can take an hour to appear. To read  the current prices that the customer sees, use `GET api/2.0/portal/payment/quotas`. If `serviceName` is too  long, the call returns 400. If the accounting service knows no service with this name, the call returns 404. If  it does not answer or fails, the call returns 502.
         * @summary Get the service prices from the accounting service
         * @param {string} serviceName The service whose price list is read, named the way the billing catalogue names it, such as `ai-tools` or  `backup`. Take the value from the `serviceName` field of `GET api/2.0/portal/payment/walletservices`.
         * @param {boolean} [active] Whether the answer is narrowed to the prices in force at the moment of the call. Leaving it false also  returns the retired and the not yet started ones, which is what pricing a movement recorded in the past  needs.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountingServicePrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounting-service-prices/
         */
        getAccountingServicePrices: async (serviceName: string, active?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'serviceName' is not null or undefined
            assertParamExists('getAccountingServicePrices', 'serviceName', serviceName)

            const localVarPath = `/api/2.0/portal/payment/accounting/prices/{serviceName}`
                .replace(`{${"serviceName"}}`, encodeURIComponent(String(serviceName)));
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

            if (active !== undefined) {
                localVarQueryParameter['active'] = active;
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
         * Returns the wallet services that run on the portal now. The list has the active add-ons of the plan and the  services that an admin turned on by hand. It also has the Docs Connect trial, which the wallet does not pay  for. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The portal does not need a billing customer. The call is read-only. A subscription service  can have its limit and its usage. For Docs Connect, these are the editor seats and the active editors. For  disk storage, these are the bought units and the used units. An item without a limit is a service whose usage  is not counted this way. The call returns 400 if the Docs Connect service does not know the active Docs  Connect subscription. To read all services that the portal can buy, use  `GET api/2.0/portal/payment/walletservices`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get the active wallet services
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getActiveServices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-active-services/
         */
        getActiveServices: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/activeservices`;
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
         * Returns the prices of the AI features that the portal pays for from its wallet. The list covers chat models,  embedding models, image models, and web search providers. Requires a DocSpace admin. Other callers get 403. It  also returns 403 if the installation has no billing service or no AI gateway. The call is read-only. Token  prices are per million tokens, and all prices are in the `currency` of the answer. Each entry has the model ID  that the AI operations take. The list does not show what the portal spent. To read the spending, use  `GET api/2.0/portal/payment/customer/usage`. To read the models that the portal bars, use  `GET api/2.0/portal/payment/ai-model/restrictions`. If the billing service has no customer for the portal or  does not answer, the call returns 402. If the AI gateway does not answer or fails, the call returns 502.
         * @summary Get AI model prices
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAiPrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ai-prices/
         */
        getAiPrices: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/ai-prices`;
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
         * Returns the URL of the hosted page that attaches a payment method to the billing account of the portal. Use it  before a wallet top-up or an automatic top-up. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The payer is the portal user whose email is the email  of the billing customer. If the portal has a billing customer with an email, only the payer can call it. Other  admins get 403. If the portal already has a payment method, the call returns an empty result. The call is  read-only. The payment provider stores the payment method when the user completes the page. After this,  `GET api/2.0/portal/payment/customerinfo` reports the method as set. The URL carries the email of the caller  and the language of the request. It also carries a currency that the call picks from the IP address of the  caller. The page redirects to `successUrl` or `backUrl` when the user finishes or cancels. If `backUrl` or  `successUrl` is missing, invalid, or too long, the call returns 400. The page buys nothing. To buy a plan, use  `PUT api/2.0/portal/payment/url`.
         * @summary Get the checkout setup page URL
         * @param {string} backUrl The absolute address the setup page sends the user back to when attaching a payment method is abandoned. It  has to be a well-formed URL and must be reachable by that user rather than by the portal.
         * @param {string} successUrl The absolute address the setup page sends the user to once the payment provider has stored the payment  method. Reaching it means a method is now on file, which `GET api/2.0/portal/payment/customerinfo` confirms;  nothing has been charged.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCheckoutSetupUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-checkout-setup-url/
         */
        getCheckoutSetupUrl: async (backUrl: string, successUrl: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'backUrl' is not null or undefined
            assertParamExists('getCheckoutSetupUrl', 'backUrl', backUrl)
            // verify required parameter 'successUrl' is not null or undefined
            assertParamExists('getCheckoutSetupUrl', 'successUrl', successUrl)

            const localVarPath = `/api/2.0/portal/payment/checkoutsetupurl`;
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

            if (backUrl !== undefined) {
                localVarQueryParameter['backUrl'] = backUrl;
            }

            if (successUrl !== undefined) {
                localVarQueryParameter['successUrl'] = successUrl;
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
         * Returns the money in the portal wallet as the accounting service has it. The answer has a sub-account with its  amount for each currency and the last credit movement. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns an empty result. The call is read-only. The wallet services spend this balance, and `POST  api/2.0/portal/payment/deposit` adds to it. The bonus money is not in this balance: to read it, use `GET  api/2.0/portal/payment/customer/goodwill`. To list the movements, use `GET  api/2.0/portal/payment/customer/operations`. Each call reads the balance from the accounting service, so it is  current right after a top-up too. Only a failed read is cached. A read fails if the service cannot be reached,  answers with an error, or does not know the portal. Then the call returns an empty result for 10 minutes. Use  `refresh=true` to read it again immediately.
         * @summary Get the customer balance
         * @param {boolean} [refresh] Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerBalance operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-balance/
         */
        getCustomerBalance: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/balance`;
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
         * Returns a page of the top-ups of the portal wallet. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The caller does not have to be the payer. The  call is read-only. The call returns an empty result if the portal has no billing customer or no wallet yet. The  result is also empty if the billing service did not answer when the customer was read. The  filters `status`, `initiator`, and `metadata` are optional. A top-up must match all of them and the period.  The call skips a `metadata` pair whose value is empty or blank. If nothing matches, `collection` is empty. By  default, `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. The call returns 400 if `offset` or `limit` is out of range. If the accounting service rejects  the request or does not answer, the call returns 402. If its answer cannot be read, the call returns 500. A later  retry may succeed. A top-up with `hasInvoice`  true has an invoice. To open it, use `GET api/2.0/portal/payment/customer/deposits/{id}/invoice`. To get the  full history with charges and refunds, use `GET api/2.0/portal/payment/customer/operations`.
         * @summary Get the wallet top-ups
         * @param {string} [startDate] The beginning of the period, inclusive, as an ISO 8601 timestamp. A value with neither `Z` nor an offset is  read in the portal time zone, not in the caller\'s; defaults to the portal creation date.
         * @param {string} [endDate] The end of the period, inclusive, as an ISO 8601 timestamp. A value with neither `Z` nor an offset is read in  the portal time zone, not in the caller\'s; defaults to the moment the call is made.
         * @param {OperationStatus} [status] The outcome to keep. A top-up that is still being settled is reported as pending and may change later, while  the other outcomes are final; every outcome is reported when this is omitted.
         * @param {DepositInitiator} [initiator] Who started the top-ups to keep: a portal user, or the portal itself, by the automatic top-up or to renew a  subscription. Top-ups of both kinds are reported when this is omitted.
         * @param {{ [key: string]: string; }} [metadata] The metadata pairs a top-up must all carry to be reported, passed as `metadata[key]=value`. A top-up the portal  made on its own carries the key `details`. Its value is a display text that can change, so a filter by it may  stop matching. To find the portal\'s own top-ups, use `initiator`. An omitted map keeps every top-up.
         * @param {number} [offset] The number of top-ups to skip before the first one returned, for walking through a long history page by page.  Counted after the filters are applied, and starts at 0 when omitted.
         * @param {number} [limit] The maximum number of top-ups returned in one page. Defaults to 25 when omitted; the answer echoes the window  back next to `totalQuantity`, `totalPage` and `currentPage`, so the next `offset` can be computed without  counting the items.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerDeposits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-deposits/
         */
        getCustomerDeposits: async (startDate?: string, endDate?: string, status?: OperationStatus, initiator?: DepositInitiator, metadata?: { [key: string]: string; }, offset?: number, limit?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/deposits`;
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

            if (startDate !== undefined) {
                localVarQueryParameter['startDate'] = (startDate as any instanceof Date) ?
                    (startDate as any).toISOString() :
                    startDate;
            }

            if (endDate !== undefined) {
                localVarQueryParameter['endDate'] = (endDate as any instanceof Date) ?
                    (endDate as any).toISOString() :
                    endDate;
            }

            if (status !== undefined) {
                localVarQueryParameter['status'] = status;
            }

            if (initiator !== undefined) {
                localVarQueryParameter['initiator'] = initiator;
            }

            if (metadata !== undefined) {
                localVarQueryParameter['metadata'] = metadata;
            }

            if (offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }

            if (limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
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
         * Returns the bonus balance of the portal, which the accounting service keeps apart from the wallet. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The  call is read-only. Each call reads the balance from the accounting service, so a new bonus shows up immediately.  The account part has a sub-account with its amount for each currency. That amount may still include a credit  that has ended, until the accounting service writes it off. A purchase counts only the rest of the credits in  `lots` that have not ended, up to that amount. If the portal has no billing customer, the  call returns an empty result. It also returns an empty result if the accounting service cannot be read. So treat  an empty result as nothing to show, not as zero. To read the money paid into the wallet, use `GET api/2.0/portal/payment/customer/balance`.
         * @summary Get the bonus balance
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerGoodwill operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-goodwill/
         */
        getCustomerGoodwill: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/goodwill`;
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
         * Returns the billing customer of the portal. It has the billing email, whether a payment method is stored, and  the payer. The payer is the portal user whose email is the billing email. Requires a DocSpace admin. Other  callers get 403. The call is read-only. The call returns an empty result if the installation has no billing  service. It also returns an empty result if the portal has no billing customer. If no portal user has the  billing email, `payer` is empty. Then nobody can call the operations that only the payer can call. By default,  the call reads the customer from the cache. With `refresh=true`, it reads the customer from the billing  provider. Use it right after a payment method is attached.
         * @summary Get the customer information
         * @param {boolean} [refresh] Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-info/
         */
        getCustomerInfo: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customerinfo`;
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
         * Returns the spending of the portal wallet, added up per calendar month. Use it to draw a spending chart.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. If the portal has no billing customer, the call returns an empty result. The call is read-only. The  call cuts the months in the portal time zone. Months without spending are not listed. To list the movements of  a month, use `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/monthly/report`.
         * @summary Get the customer monthly usage
         * @param {string} [startDate] The beginning of the reported period, inclusive. The months are cut in the portal time zone rather than in  UTC, so spending at the turn of a month falls where the portal sees it; defaults to the portal creation date.
         * @param {string} [endDate] The end of the reported period, inclusive. Cut in the portal time zone in the same way as `startDate`, and  defaults to the moment the call is made.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerMonthlyUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-monthly-usage/
         */
        getCustomerMonthlyUsage: async (startDate?: string, endDate?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/monthly`;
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

            if (startDate !== undefined) {
                localVarQueryParameter['startDate'] = (startDate as any instanceof Date) ?
                    (startDate as any).toISOString() :
                    startDate;
            }

            if (endDate !== undefined) {
                localVarQueryParameter['endDate'] = (endDate as any instanceof Date) ?
                    (endDate as any).toISOString() :
                    endDate;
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
         * Returns the state of the `xlsx` monthly usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/monthly/report`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the monthly usage report of the caller, not the  operations or service usage reports. An empty result means that the caller has no monthly usage report. Either  none was started, or the job was stopped or removed. Starting a new report removes the completed job. So read  the file link from the first answer with `isCompleted` true.
         * @summary Get the monthly usage report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-monthly-usage-report/
         */
        getCustomerMonthlyUsageReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/monthly/report`;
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
         * Returns a page of the money movements of the portal wallet and its bonus balance. The movements are top-ups,  service charges, refunds, corrections, bonus credits, and bonus expirations. A movement keeps its whole amount  in `credit` or `debit`, and `sources` gives the part on the bonus. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. If the portal has no billing customer, the call returns an empty result.  The call is read-only. All filters are optional. If `serviceName` has a name that the installation does not  sell, the call returns 404. If neither `credit` nor `debit` is set, the list has both directions. AI usage  paid with the portal\'s own provider keys has the service names `ai-tools-byok` and `ai-search-byok`. The  `serviceName` filter accepts them. Such a movement looks like its AI service, with `byok` set. By default,  `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. To get the same data as a file, use `POST api/2.0/portal/payment/customer/operationsreport`. To  get the totals per service, use `GET api/2.0/portal/payment/customer/usage`.
         * @summary Get the wallet operations
         * @param {number} [offset] The number of movements to skip before the first one returned, for walking through a long history page by  page. Counted after the filters and the ordering are applied, and starts at 0 when omitted.
         * @param {number} [limit] The maximum number of movements returned in one page. Defaults to 25 when omitted; the answer echoes the  window back next to `totalQuantity`, `totalPage` and `currentPage`, so the next `offset` can be computed  without counting the items.
         * @param {Array<string>} [serviceName] The wallet services whose movements are kept, named the way the billing catalogue names them - `backup`,  `ai-tools`, `ai-search`, `disk-storage`, `docscloud`. Take the values from the `serviceName` field of  `GET api/2.0/portal/payment/walletservices`; the match ignores case, a name this installation does not sell  fails the call with 404, and an omitted list keeps every service. A bare string is accepted in place of an  array for backward compatibility.
         * @param {string} [startDate] The beginning of the reported period, inclusive. Read in the portal time zone rather than in UTC, so a  movement at the edge of the period falls where the portal sees it; defaults to the portal creation date.
         * @param {string} [endDate] The end of the reported period, inclusive. Read in the portal time zone rather than in UTC, and defaults to  the moment the call is made.
         * @param {string} [participantName] The participant whose movements are kept - the account the accounting service records as the cause of a  movement. A movement caused by a portal user carries that user ID here, and one caused by the portal itself  carries the customer name; surrounding whitespace is trimmed, and an omitted value keeps every participant.
         * @param {boolean} [credit] Whether movements that add money to the wallet - top-ups, bonus credits and corrections in the portal\'s  favour - are kept. Both directions are reported when neither this nor `debit` is given.
         * @param {boolean} [debit] Whether movements that take money out of the wallet - the charges of the wallet services, expired bonuses and  refunds of wallet money to the customer - are kept. Both directions are reported when neither this nor  `credit` is given.
         * @param {OperationType} [type] The kind of movement to keep, which says what caused the money to move rather than how it ended. Every kind  is reported when it is omitted.
         * @param {OperationStatus} [status] The outcome to keep. A movement that is still being settled is reported as pending and may change later,  while the other outcomes are final; every outcome is reported when this is omitted.
         * @param {string} [orderBy] The name of the field the movements are sorted by, spelled as the accounting service names it, such as  `StartDate` or `ServiceName`. Surrounding whitespace is trimmed, and the accounting service applies its own  ordering when this is omitted.
         * @param {OperationOrderType} [orderType] The direction the field named in `orderBy` is sorted in. Newest or largest first is what the accounting  service does by default, so leaving this out sorts the same way as asking for descending explicitly.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerOperations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-operations/
         */
        getCustomerOperations: async (offset?: number, limit?: number, serviceName?: Array<string>, startDate?: string, endDate?: string, participantName?: string, credit?: boolean, debit?: boolean, type?: OperationType, status?: OperationStatus, orderBy?: string, orderType?: OperationOrderType, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/operations`;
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

            if (offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }

            if (limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            if (serviceName) {
                localVarQueryParameter['serviceName'] = serviceName;
            }

            if (startDate !== undefined) {
                localVarQueryParameter['startDate'] = (startDate as any instanceof Date) ?
                    (startDate as any).toISOString() :
                    startDate;
            }

            if (endDate !== undefined) {
                localVarQueryParameter['endDate'] = (endDate as any instanceof Date) ?
                    (endDate as any).toISOString() :
                    endDate;
            }

            if (participantName !== undefined) {
                localVarQueryParameter['participantName'] = participantName;
            }

            if (credit !== undefined) {
                localVarQueryParameter['credit'] = credit;
            }

            if (debit !== undefined) {
                localVarQueryParameter['debit'] = debit;
            }

            if (type !== undefined) {
                localVarQueryParameter['type'] = type;
            }

            if (status !== undefined) {
                localVarQueryParameter['status'] = status;
            }

            if (orderBy !== undefined) {
                localVarQueryParameter['orderBy'] = orderBy;
            }

            if (orderType !== undefined) {
                localVarQueryParameter['orderType'] = orderType;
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
         * Returns the state of the `xlsx` operations report that the caller started with  `POST api/2.0/portal/payment/customer/operationsreport`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the operations report of the caller, not the service  usage or monthly usage reports. An empty result means that the caller has no operations report. Either none  was started, or the job was stopped or removed. Starting a new report removes the completed job. So read the  file link from the first answer with `isCompleted` true.
         * @summary Get the operations report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-operations-report/
         */
        getCustomerOperationsReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/operationsreport`;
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
         * Returns the consumption and the cost of each wallet service of the portal, added up per service. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  If the portal has no billing customer, the call returns an empty result. The call is read-only. All filters  are optional. The call skips a `metadata` pair whose value is empty or blank. If `serviceName` has a name that  the installation does not sell, the call returns 404. The amounts use the unit of each service. For AI tools,  the unit is tokens, not AI credits. AI usage paid with the  portal\'s own provider keys has totals of its own, `ai-tools-byok` and `ai-search-byok`. They have the title of  their AI service and `byok` set, and `serviceName` accepts these names. With `mergeByok=true`, the call adds  them to the totals of their AI services. To list the charges behind the totals, use  `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/report`.
         * @summary Get the customer service usage
         * @param {Array<string>} [serviceName] The wallet services whose consumption is added up, named the way the billing catalogue names them -  `backup`, `ai-tools`, `ai-search`, `disk-storage`, `docscloud`. Take the values from the `serviceName` field  of `GET api/2.0/portal/payment/walletservices`; the match ignores case, a name this installation does not  sell fails the call with 404, and an omitted list covers every service.
         * @param {string} [participantName] The participant whose consumption is added up - the account the accounting service records as the consumer.  Consumption caused by a portal user carries that user ID here; surrounding whitespace is trimmed, and an  omitted value covers every participant.
         * @param {OperationStatus} [status] The outcome to keep. Consumption that is still being settled is reported as pending and may change later,  while the other outcomes are final; every outcome is counted when this is omitted.
         * @param {string} [startDate] The beginning of the reported period, inclusive. Read in the portal time zone rather than in UTC, and  defaults to the portal creation date.
         * @param {string} [endDate] The end of the reported period, inclusive. Read in the portal time zone rather than in UTC, and defaults to  the moment the call is made.
         * @param {{ [key: string]: string; }} [metadata] The usage annotations a wallet service records alongside its consumption, as the key and value pairs that  must all match for a record to be counted, passed as `metadata[key]=value`. The keys are chosen by the service  that writes them, so read them off the `metadata` of the records already returned rather than guessing; an  omitted map counts every record.
         * @param {number} [offset] The number of per-service totals to skip before the first one returned. Counted after the filters and the  ordering are applied, and starts at 0 when omitted.
         * @param {number} [limit] The maximum number of per-service totals returned in one page. Defaults to 25 when omitted; the answer echoes  the window back with its paging information, so the next `offset` can be computed without counting the items.
         * @param {string} [orderBy] The name of the field the per-service totals are sorted by, spelled as the accounting service names it, such  as `ServiceName` or `StartDate`. Surrounding whitespace is trimmed, and the accounting service applies its  own ordering when this is omitted.
         * @param {OperationOrderType} [orderType] The direction the field named in `orderBy` is sorted in. Newest or largest first is what the accounting  service does by default, so leaving this out sorts the same way as asking for descending explicitly.
         * @param {boolean} [mergeByok] Whether the AI consumption paid with the portal\'s own provider keys - `ai-tools-byok`, `ai-search-byok` - is  added into the total of its AI service instead of being a total of its own.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerServiceUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-service-usage/
         */
        getCustomerServiceUsage: async (serviceName?: Array<string>, participantName?: string, status?: OperationStatus, startDate?: string, endDate?: string, metadata?: { [key: string]: string; }, offset?: number, limit?: number, orderBy?: string, orderType?: OperationOrderType, mergeByok?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage`;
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

            if (serviceName) {
                localVarQueryParameter['serviceName'] = serviceName;
            }

            if (participantName !== undefined) {
                localVarQueryParameter['participantName'] = participantName;
            }

            if (status !== undefined) {
                localVarQueryParameter['status'] = status;
            }

            if (startDate !== undefined) {
                localVarQueryParameter['startDate'] = (startDate as any instanceof Date) ?
                    (startDate as any).toISOString() :
                    startDate;
            }

            if (endDate !== undefined) {
                localVarQueryParameter['endDate'] = (endDate as any instanceof Date) ?
                    (endDate as any).toISOString() :
                    endDate;
            }

            if (metadata !== undefined) {
                localVarQueryParameter['metadata'] = metadata;
            }

            if (offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }

            if (limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            if (orderBy !== undefined) {
                localVarQueryParameter['orderBy'] = orderBy;
            }

            if (orderType !== undefined) {
                localVarQueryParameter['orderType'] = orderType;
            }

            if (mergeByok !== undefined) {
                localVarQueryParameter['mergeByok'] = mergeByok;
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
         * Returns the state of the `xlsx` service usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/report`. This is the call to poll. Repeat it until `isCompleted`  is true. While the build runs, `percentage` shows its progress. When the file is ready, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of the caller. If  the build fails, `error` is filled in. If the portal has no billing customer, the call returns 404. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  The call is read-only. It returns only the service usage report of the caller, not the operations or monthly  usage reports. An empty result means that the caller has no service usage report. Either none was started, or  the job was stopped or removed. Starting a new report removes the completed job. So read the file link from  the first answer with `isCompleted` true.
         * @summary Get the service usage report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-service-usage-report/
         */
        getCustomerServiceUsageReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/report`;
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
         * Returns the address of the invoice page for one top-up of the portal wallet. The address is absolute and leads  to the billing provider. A top-up has an invoice only if `hasInvoice` is true. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The caller does  not have to be the payer. The call is read-only. Do not store the address. Request it right before the user  opens the invoice. The call returns 404 for an unknown top-up, a top-up without an invoice, or no billing  customer. If the billing or accounting service rejects the request or does not answer, the call returns 402. A  later retry may succeed.
         * @summary Get the top-up invoice
         * @param {number} id The ID of the top-up, taken from the `id` field of `GET api/2.0/portal/payment/customer/deposits`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDepositInvoice operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-deposit-invoice/
         */
        getDepositInvoice: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getDepositInvoice', 'id', id)

            const localVarPath = `/api/2.0/portal/payment/customer/deposits/{id}/invoice`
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
         * Returns the spending limit on the AI services for every user. It applies to each user separately, if the user  has no personal limit in force. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call is read-only. The answer has no spending, since each user has  their own. To read the spending of each user, use `GET api/2.0/portal/payment/servicelimit/participants`. The  `periodEnd` field shows when the current period ends for everyone, and is null for a lifetime limit. If the  limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Global`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
         * @summary Get the global service limit
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGlobalServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-global-service-limit/
         */
        getGlobalServiceLimit: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit/global`;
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
         * Returns whether the portal wallet has a top-up that is not finished yet. Call it before the payer tops up the  wallet, to warn about an earlier top-up. It returns those top-ups in `deposits`, oldest first, each with its  amount before tax. The list is empty when no top-up is open. Only the payer can call it. Other callers get 403.  The payer is the portal user whose email is the email of the billing customer. The call also returns 403 if the  installation has no billing service. The call is read-only. It asks the billing service on every call, so the  answer is current. The call blocks nothing. A top-up with `POST api/2.0/portal/payment/deposit` works whatever this call returns. The call  returns 404 if the portal has no billing customer. It also returns 404 if the billing service did not answer  when the customer was read. If the billing service cannot check the top-ups, the call returns 402. It also  returns 402 for a top-up status this version does not know. A later retry may succeed. By default, the limit is  10 calls a minute per user. More calls return 429.
         * @summary Get the open top-up status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getOpenDeposit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-open-deposit/
         */
        getOpenDeposit: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/deposit/open`;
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
         * Returns a page of the spending limits on the AI services that apply to the portal users. Each item has what  the user spent in the current period and what is left. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns 404. The call is read-only. If the portal has no limits, the page is empty. A personal limit wins  over the limit for every user. An item with the scope `Custom` is a personal limit. An item with the scope  `Global` is the limit for every user. Its ID repeats for each user that it applies to. The list has no  turned-off limits. A user who has not used the AI services yet can be missing. By default, `offset` is 0 and  `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and `currentPage`. By default,  the newest limits come first. The call returns 400 if `offset`, `limit`, `orderBy`, or `orderType` is out of  range.
         * @summary Get the user service limits
         * @param {number} [offset] The number of limits to skip before the first one returned, counted in the sort order of the list.
         * @param {number} [limit] The largest number of limits one page holds.
         * @param {ServiceLimitOrderBy} [orderBy] The field the list is sorted by: the user a limit applies to, or the moment it was created.
         * @param {OperationOrderType} [orderType] The direction the field named in `orderBy` is sorted in.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-participant-service-limits/
         */
        getParticipantServiceLimits: async (offset?: number, limit?: number, orderBy?: ServiceLimitOrderBy, orderType?: OperationOrderType, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit/participants`;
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

            if (offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }

            if (limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            if (orderBy !== undefined) {
                localVarQueryParameter['orderBy'] = orderBy;
            }

            if (orderType !== undefined) {
                localVarQueryParameter['orderType'] = orderType;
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
         * Returns the address of the portal page where the payer manages the billing account. The page shows the payment  method, the invoices, and the receipts. The address is relative to the portal root. The call adds `backUrl` to  the address as a query parameter. If the portal has no billing customer, the call returns an empty result to  any caller. The payer is the portal user whose email is the email of the billing customer. Otherwise, only the  payer or the portal owner can call it. Other callers get 403. The call also returns 403 if the installation  has no billing service. The call is read-only. If `backUrl` is not a valid URL or is too long, the call  returns 400. The page buys nothing. To buy a plan, use `PUT api/2.0/portal/payment/url`. To attach a payment  method, use `GET api/2.0/portal/payment/checkoutsetupurl`.
         * @summary Get the billing account page
         * @param {string} [backUrl] The absolute address the billing account page should offer as its way back. It is appended to the returned  portal-relative address as a query parameter rather than followed here, and omitting it yields the bare  address of the page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-account/
         */
        getPaymentAccount: async (backUrl?: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/account`;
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

            if (backUrl !== undefined) {
                localVarQueryParameter['backUrl'] = backUrl;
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
         * Returns the currencies of the plan prices for the portal. The first item is always the default currency, USD.  The second item, if any, is the currency of the region of the request. The call finds that region from the IP  address of the caller or the language of the portal owner. If no product has a price in the currency of that  region, the list has only the first item. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call is read-only. The wallet uses other currencies, the  accounting currencies. To read them with the balance, use `GET api/2.0/portal/payment/customer/balance`.
         * @summary Get the billing currencies
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentCurrencies operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-currencies/
         */
        getPaymentCurrencies: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/currencies`;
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
         * Returns the quotas that the portal can buy: the paid plans and the wallet services. Each quota has its price,  features, and limits, so you can build a pricing page from the list. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  list has only the visible quotas, the newest first. The filters `wallet` and `additional` narrow the list, and  an omitted filter keeps both kinds. If the portal is on a non-profit quota, `additional=false` returns only  that quota. The list does not mark the current quota of the portal. To read it, use  `GET api/2.0/portal/payment/quota`.
         * @summary Get the purchasable quotas
         * @param {boolean} [wallet] Which side of the catalogue is listed: `true` keeps the services paid out of the portal wallet, `false` keeps  the subscription plans, and omitting it keeps both.
         * @param {boolean} [additional] Which layer of the catalogue is listed: `true` keeps the add-ons that extend a plan, `false` keeps the plans  themselves, and omitting it keeps both.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentQuotas operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-quotas/
         */
        getPaymentQuotas: async (wallet?: boolean, additional?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/quotas`;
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

            if (wallet !== undefined) {
                localVarQueryParameter['wallet'] = wallet;
            }

            if (additional !== undefined) {
                localVarQueryParameter['additional'] = additional;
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
         * Starts the purchase of a monthly paid plan for the portal and returns the URL of the hosted checkout page.  Nothing is bought until the buyer completes that page. The plan becomes active after the payment provider  confirms the payment. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the  installation has no billing service. The call itself is read-only, so you can repeat it. If the portal already  has a paid plan, the call returns an empty result. If the billing service fails, the call also returns an empty  result. Repeated calls then return it for up to 10 minutes. To change a paid plan, use  `PUT api/2.0/portal/payment/update`. The URL carries the email of the caller and the language of the request.  It also carries a currency that the call picks from the IP address of the caller. The page redirects to  `successUrl` or `backUrl` when the buyer finishes or cancels. Take a monthly plan for `quantity` from  `GET api/2.0/portal/payment/quotas`. The call returns 400 if `quantity` holds more than one product or a  quantity of zero or less. It also returns 400 for a yearly plan or a wallet service. To buy wallet services,  use `PUT api/2.0/portal/payment/updatewallet`. The call returns 402 if the portal already exceeds a limit of  the requested plan. These limits cover admins, users, rooms, AI agents, and storage.
         * @summary Get the payment page URL
         * @param {PaymentUrlRequestDto} [paymentUrlRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-url/
         */
        getPaymentUrl: async (paymentUrlRequestDto?: PaymentUrlRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/url`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(paymentUrlRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the price of one unit of each product that the portal can buy. The keys are the product names that  `quantity` takes in the purchase operations. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call is read-only. All prices are in one currency,  which the call picks from the IP address of the caller. If no product has a price in that currency, the call  uses EUR in Europe and USD elsewhere. A product without a price in the chosen currency has the price 0. So 0  means that the product has no price, not that it is free. To read the currencies of the portal, use  `GET api/2.0/portal/payment/currencies`. To read the current plan with its limits and usage, use  `GET api/2.0/portal/payment/quota`.
         * @summary Get the product prices
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalPrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-prices/
         */
        getPortalPrices: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/prices`;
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
         * Returns the quota of the portal, paid or free, with the limits of its features and their usage. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. By default, the call reads the plan  from the cache. With `refresh=true`, it reads the plan from the billing service, so use it right after a  purchase. The answer depends on the user type of the caller. A DocSpace admin or the portal owner gets the  price, the due date, and all features. A room admin gets only the `manager`, `room`, `total_size`, and  `statistic` features. A user gets only the `total_size` feature. For a room admin and a user, `price` is an  empty object and `dueDate` is missing. If the plan has the `statistic` feature or the installation is  standalone, every caller gets `usersQuota`, `roomsQuota`, `aiAgentsQuota`, and `tenantCustomQuota`. To read the  quotas that the portal can buy, use `GET api/2.0/portal/payment/quotas`.
         * @summary Get the current plan and limits
         * @param {boolean} [refresh] Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getQuotaPaymentInformation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-quota-payment-information/
         */
        getQuotaPaymentInformation: async (refresh?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/quota`;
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
         * Returns the AI chat models that no user of the portal can pick. Requires a DocSpace admin. Other callers  get 403. The call is read-only. If the installation has no billing service or AI tools is off, the call returns an  empty set. That answer looks the same as a portal without restrictions. An empty `models` means that every  model of `GET api/2.0/portal/payment/ai-prices` is allowed. The call returns 402 if AI tools is on but the  billing service has no customer or fails. To replace the set, use  `PUT api/2.0/portal/payment/ai-model/restrictions`. If the AI gateway does not answer or fails, the call returns  502.
         * @summary Get restricted AI models
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRestrictedAiModels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-restricted-ai-models/
         */
        getRestrictedAiModels: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/ai-model/restrictions`;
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
         * Returns one spending limit on the AI services of the portal by its ID. A limit applies to the portal as a  whole, to every user, or to one user. Requires a DocSpace admin. Other callers get 403. The call also returns  403 if the installation has no billing service. The call is read-only. The answer has the scope, thresholds,  period, and state of the limit, but no spending. To read the spending of the portal, use  `GET api/2.0/portal/payment/servicelimit/total`. To read the spending of each user, use  `GET api/2.0/portal/payment/servicelimit/participants`. The call returns 404 if the portal has no billing  customer or no AI service limit with this ID. If `id` is zero or negative, the call returns 400.
         * @summary Get a service limit
         * @param {number} id The ID of the service limit, as returned in `id` by the operation that created it or by the reads of limits.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-service-limit/
         */
        getServiceLimit: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('getServiceLimit', 'id', id)

            const localVarPath = `/api/2.0/portal/payment/servicelimit/{id}`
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
         * Returns the unused part of the current paid subscription period of the portal, in money. This is the credit  that `POST api/2.0/portal/payment/subscription/movetowallet` moves to the wallet. If the portal has no billing  customer, the call returns 404. The payer is the portal user whose email is the email of the billing customer.  Only the payer can call it. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. If the plan is a trial, the call returns 402. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It also returns 402 if  the billing service fails or cannot be reached. If the paid plan has no subscription, the call returns 404. If  the paid plan is a wallet product or has no product ID, the call returns 400. The figures are for the moment  of the call, so they change between calls.
         * @summary Get the subscription balance information
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSubscriptionBalanceInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-subscription-balance-info/
         */
        getSubscriptionBalanceInfo: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/subscription/balance`;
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
         * Returns the wallet services that an admin turned on for the portal by hand. The services that the plan pays  for are not listed. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. The portal does not need a billing customer. The call is read-only. If no  service was turned on, `enabledServices` is empty. To read the services that run on the portal, use  `GET api/2.0/portal/payment/activeservices`. To change one entry, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get the wallet service settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantWalletServiceSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-wallet-service-settings/
         */
        getTenantWalletServiceSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicessettings`;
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
         * Returns the automatic top-up settings of the portal wallet. Requires a DocSpace admin. Other callers get 403.  The portal does not need a billing customer or a billing service. The call is read-only. If the portal never set  up the top-up, the call returns the defaults. Then `enabled` is false, `currency` is null, and `minBalance` and  `upToBalance` are 0. These zeros are out of range for `POST api/2.0/portal/payment/topupsettings`. So send real  values instead of the defaults. Until the portal first saves the settings, `lastModified` is  `0001-01-01T00:00:00`. The portal sets `lowBalanceThreshold` and `lowBalanceNotified`. You cannot set them. A  save with `enabled` true clears `lowBalanceNotified`, and one with false resets `lowBalanceThreshold`.
         * @summary Get the auto top-up settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantWalletSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-wallet-settings/
         */
        getTenantWalletSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/topupsettings`;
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
         * Returns the spending limit on the AI services for the portal as a whole. The spending of all users counts  towards this limit. The answer also has the spending in the current period and what is left. What is left  already subtracts the expected cost of AI operations that still run. Requires a DocSpace admin. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call is read-only. The AI  services check this limit together with the limits of the users. So a user can reach it before their own limit.  If the limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Total`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
         * @summary Get the portal service limit
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTotalServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-total-service-limit/
         */
        getTotalServiceLimit: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit/total`;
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
         * Returns one wallet service by its name. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The call returns 404 if the installation  does not sell the service. It also returns 404 for AI tools and AI search while AI is turned off for the  portal. If `service` is empty or is not a wallet service, the call returns 400. The item has the fields of an  item of `GET api/2.0/portal/payment/walletservices`. Unlike that list, it does not group the variants of a  service in `innerServices`. The price is in the currency of the request.
         * @summary Get a wallet service
         * @param {TenantWalletService} service The service to look up, given by its catalogue name. A service this installation does not sell answers 404,  and the whole catalogue is `GET api/2.0/portal/payment/walletservices`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWalletService operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-wallet-service/
         */
        getWalletService: async (service: TenantWalletService, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'service' is not null or undefined
            assertParamExists('getWalletService', 'service', service)

            const localVarPath = `/api/2.0/portal/payment/walletservice`;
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

            if (service !== undefined) {
                localVarQueryParameter['service'] = service;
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
         * Returns every service that the portal can pay for from its wallet. The services are extra admins, disk  storage, backup, AI tools, AI search, and Docs Connect. Each item has the price of a unit, the unit, and  whether the service is turned on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. Variants of one service form a group. The  visible variant holds the others in `innerServices`. If AI is turned off for the portal, the list has no AI  services. To read the services that run on the portal, use `GET api/2.0/portal/payment/activeservices`. To  read one service, use `GET api/2.0/portal/payment/walletservice`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get wallet services
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWalletServices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-wallet-services/
         */
        getWalletServices: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/walletservices`;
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
         * Ends the paid subscription of the portal and moves the portal to the wallet. First, the call adds the unused  balance of the period to the wallet. If the wallet and the bonus balance fall short, it tops up the wallet from  the payment method. Then it buys the requested admins as a wallet service and spends the bonus first. To read  the credit beforehand, use `GET api/2.0/portal/payment/subscription/balance`. The payer is the user with the  email of the billing customer. Only the payer can call it. Other callers get 403. The call spends money and  cannot be undone. Do not repeat it. It returns `true` if it bought the admins. If the purchase fails, it returns  `false` with 200. The portal then stays on the wallet with the moved money. To buy the admins after that, use  `Add` in `PUT api/2.0/portal/payment/updatewallet`. With a delayed payment method, the wallet and the bonus must  already cover the price. By default, the limit is 10 calls a minute per user. More calls return 429. The call  returns 403 if the installation has no billing service or the customer has no payment method. It returns 404 if  the portal has no billing customer or its paid plan has no subscription. The call returns 400 if `quantity`  names a product other than `adminwallet` or `adminwalletyear`. These are the monthly and the yearly admins  plans. A monthly subscription moves to `adminwallet` only, and a yearly one to `adminwalletyear` only. If  the plan does not have the period of the subscription, the call returns 400. The call also returns 400 for  zero admins or fewer than the portal already has. It also returns 400 if the paid plan is a wallet product.  The call returns 402 if the plan  is a trial or the balance cannot be moved. It also returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. Two errors come after the subscription has ended. If the wallet and  the bonus still fall short after the top-up, the call returns 402. If the wallet balance cannot be read, the  call returns 404.
         * @summary Move the subscription to the wallet
         * @param {QuantityRequestDto} [quantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for moveSubscriptionToWallet operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/move-subscription-to-wallet/
         */
        moveSubscriptionToWallet: async (quantityRequestDto?: QuantityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/subscription/movetowallet`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(quantityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sends a message from the portal to the ONLYOFFICE sales team. Use it to ask for a quote, an invoice, or a plan  that cannot be bought online. The team sends the answer to `email`. Requires a DocSpace admin. Other callers  get 403. The call queues an email and changes no plan, quota, or payment. Do not repeat it. Each call sends  the message again. The response has no body. The call returns 400 if `email` is not a valid address or a field  is empty. By default, the limit is 10 calls a minute per user. More calls return 429.
         * @summary Contact the sales team
         * @param {SalesRequestDto} [salesRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendPaymentRequest operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-payment-request/
         */
        sendPaymentRequest: async (salesRequestDto?: SalesRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/request`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(salesRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Sets the same personal spending limit on the AI services for each listed portal user. It replaces the personal  limit that a user already has and turns it on. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call returns 400 if neither `amountValue` nor `quantityValue` is set. If a user in `userIds` does  not exist, the call returns 404. The call changes data. A user listed twice gets one limit. The call returns  400 for an empty list or more than 1000 users. So split a larger group into several calls. Unlike  `PUT api/2.0/portal/payment/servicelimit`, this call sets the whole limit. So a threshold that you leave out  is removed. The period can change. A lifetime limit that stays lifetime keeps its count. Each personal limit  applies instead of the limit for every user. The AI services also check the limit of the portal. You can  repeat the call with the same body. The accounting service can reject a threshold with 400. The call returns  the number of personal limits that it set. To list them, use  `GET api/2.0/portal/payment/servicelimit/participants`.
         * @summary Set the user service limits
         * @param {SetParticipantServiceLimitsRequestDto} [setParticipantServiceLimitsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-participant-service-limits/
         */
        setParticipantServiceLimits: async (setParticipantServiceLimitsRequestDto?: SetParticipantServiceLimitsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit/participants`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(setParticipantServiceLimitsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Replaces the whole set of AI chat models that are barred on the portal. To bar one more model, send it together  with the models already barred. To lift a restriction, leave the model out. An empty set lifts all restrictions.  First, read the current set from `GET api/2.0/portal/payment/ai-model/restrictions`. Take the model IDs from  `GET api/2.0/portal/payment/ai-prices`. If the portal has no billing customer, the call returns 404. AI tools  must be on, and you turn it on with `POST api/2.0/portal/payment/servicestate`. While AI tools is off, the call  returns 403. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the installation has no  billing service or no AI gateway. The call changes data, and you can repeat it with the same body. The set  applies from the next AI request. The AI gateway applies the new set from the next AI request, also in open  conversations. The call returns the stored set. If `models` is missing or has a null entry, the call returns  400. If the billing service does not answer, the call returns 402. If the AI gateway does not answer or fails,  the call returns 502.
         * @summary Set restricted AI models
         * @param {SetRestrictedAiModelsRequestDto} [setRestrictedAiModelsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRestrictedAiModels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-restricted-ai-models/
         */
        setRestrictedAiModels: async (setRestrictedAiModelsRequestDto?: SetRestrictedAiModelsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/ai-model/restrictions`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(setRestrictedAiModelsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns the automatic top-up of the portal wallet on or off and sets its thresholds. While it is on, the portal  charges the payment method when the balance falls below `minBalance`. The charge brings the balance up to  `upToBalance` in `currency`. If the portal has no billing customer or no wallet balance, the call returns 404.  To create the balance, top up the wallet once with `POST api/2.0/portal/payment/deposit`. The payer is the  portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The body replaces all stored  settings, and an omitted body resets them to the defaults. The call returns 400 if `minBalance` or  `upToBalance` is missing or out of range. It also returns 400 if `upToBalance` is not greater than  `minBalance`. If the wallet has no sub-account in `currency`, the call returns 400 and keeps the stored  settings. The call accepts `lowBalanceThreshold`, `lowBalanceNotified`, and `lastModified` but ignores  them. The call changes data but charges nothing. You can repeat it with the same body. Turning the top-up on  also resets the low-balance warning. The call returns the settings as the portal saved them.
         * @summary Set the auto top-up settings
         * @param {TenantWalletSettingsRequestDto} [tenantWalletSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setTenantWalletSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-wallet-settings/
         */
        setTenantWalletSettings: async (tenantWalletSettingsRequestDto?: TenantWalletSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/topupsettings`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(tenantWalletSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Stops the `xlsx` monthly usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/monthly/report` can still return the job for a short time. You can repeat  the call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or service usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the monthly usage report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-monthly-usage-report/
         */
        terminateCustomerMonthlyUsageReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/monthly/report`;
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
         * Stops the `xlsx` operations report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/operationsreport` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the service  usage or monthly usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the operations report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-operations-report/
         */
        terminateCustomerOperationsReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/operationsreport`;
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
         * Stops the `xlsx` service usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/report` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or monthly usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the service usage report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-service-usage-report/
         */
        terminateCustomerServiceUsageReport: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/customer/usage/report`;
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
         * Charges the payment method of the portal and adds the amount to the portal wallet. The wallet services are  paid from this balance. If the portal has no billing customer, the call returns 404. It also returns 404 if the  billing service did not answer when the customer was read. Nothing is charged then. If the customer has no  payment method, the call returns 403. To attach one, use `GET api/2.0/portal/payment/checkoutsetupurl`. The  payer is the portal user whose email is the email of the billing customer. Only the payer can call it. Other  callers get 403. The call also returns 403 if the installation has no billing service. The call spends money.  Do not repeat it. Each call charges the payment method again. The call returns `true` if the payment provider  accepted the charge, and `false` if it declined it. If the billing service rejects the request, fails, or does not  answer, the call returns 402. If the answer cannot be read, the call returns 500. Then the charge may still have  gone through. After a 402, a 500, or a timeout, check the balance before you repeat the call. With a delayed  payment method, the balance shows the money only after the transfer settles. To find a top-up that is still  open, use `GET api/2.0/portal/payment/deposit/open`. The call returns 400 if `currency`  is not a supported accounting currency or `amount` is out of range. To read the new balance, use  `GET api/2.0/portal/payment/customer/balance`. By default, the limit is 10 calls a minute per user. More calls  return 429.
         * @summary Top up the wallet
         * @param {TopUpDepositRequestDto} [topUpDepositRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for topUpDeposit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/top-up-deposit/
         */
        topUpDeposit: async (topUpDepositRequestDto?: TopUpDepositRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/deposit`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(topUpDepositRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the number of admins that the paid plan of the portal covers. The payment provider bills the  difference to the payment method on file. The portal needs a plan bought with  `PUT api/2.0/portal/payment/url`. If the portal has no billing customer, the call returns 404. The payer is  the portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call spends money. If the  provider accepted the change, a repeated call with the same quantity returns 400. The call returns `true` if  the provider accepted the change. It returns `false` if the provider declined it, or if the call failed or  timed out. After a failure the change may still be applied, so check the plan before you repeat the call. On  a priced plan, `quantity` must name the current plan from `GET api/2.0/portal/payment/quota`. The call  returns 400 for more than one product, another plan, or a wallet service. It returns 402 if the portal  already exceeds a limit of the plan in the new quantity. By default, the limit is 10 calls a minute per user.  More calls return 429. To buy wallet services, use `PUT api/2.0/portal/payment/updatewallet`.
         * @summary Change the subscription quantity
         * @param {QuantityRequestDto} [quantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updatePayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-payment/
         */
        updatePayment: async (quantityRequestDto?: QuantityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/update`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(quantityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the thresholds of a spending limit on the AI services, or turns it off and on with `enabled`. If the  portal has no billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The call changes data, but only in the fields that  you send. An omitted threshold keeps its value, so you cannot remove a threshold here. To remove one, delete the  limit with `DELETE api/2.0/portal/payment/servicelimit/{id}`. Then create it again with `POST  api/2.0/portal/payment/servicelimit`. This is also the way to change the scope or the user. `PUT  api/2.0/portal/payment/servicelimit/participants` can change the period of a personal limit. A turned-off limit  stops restricting the AI services immediately. A new threshold applies from the next AI operation. If it is  below the spending, the AI services stop until the period ends. You can repeat the call with the same body. The  call returns 404 if the portal has no AI service limit with this ID. The accounting service can reject a  threshold with 400. An example is a quantity for services with different units.
         * @summary Update a service limit
         * @param {UpdateServiceLimitRequestDto} [updateServiceLimitRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-service-limit/
         */
        updateServiceLimit: async (updateServiceLimitRequestDto?: UpdateServiceLimitRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/servicelimit`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateServiceLimitRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Buys units of a wallet service, or schedules the quantity of the service for the next period. The mode comes  from `productQuantityType`. With `Add`, the call buys the units immediately and pays for them from the portal  wallet. With `Set`, the call charges nothing and changes the quantity from the next period. With `Set`, an  empty quantity cancels a change that was scheduled earlier. With a zero quantity, the portal does not renew the  service at the next period. The call returns 400 for `Renew` and `Sub`. If the portal has no billing customer,  the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. An `Add` call spends money. Do not repeat an `Add` call. Each call buys  the units again. You can repeat a `Set` call with the same body. With `Add`, the call needs a wallet  sub-account or a bonus in the accounting currency. A bonus counts only until it ends. Without either, the call  returns 404. A wallet that was never topped up has no sub-account. If the bonus cannot be read, the call goes  on. If the wallet balance cannot be read, the call returns 404. The wallet money and the bonus balance together must cover the price. The bonus is spent first. If the  billing service declines the purchase, fails, or cannot be reached, the call returns 402. The call returns 402  for an add-on if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows.  A trial plan passes this check. The call returns 400  if the quantity is below the minimum of the service. By default, the minimum is 100 units for disk storage and  10 for Docs Connect Dev Pack. With `Add`, the minimum for admins is the number  of admins the portal already has. With `Add`, the call checks the minimum only while the portal does not have  the service yet. With `Add`, an empty or zero quantity also returns 400. The admins plan has two products,  the monthly `adminwallet` and the yearly `adminwalletyear`. With `Add`, a request for one returns 400 while  the portal has the other. A plan whose period has ended does not count. For this check, the call asks the  billing service for the current plans. If the billing service answers that request with an error or cannot  be reached, the call returns 402. The call buys nothing then. If  another purchase of an admins plan is still running for the portal, the call returns 409. It buys nothing  then, so you can repeat it. While Docs Connect is active, a  request for Docs Connect Dev Pack returns 400. To move to Docs Connect Dev Pack, use  `POST api/2.0/settings/docscloud/switchtodevpack`. While Docs Connect Dev Pack is active, `Set` with Docs  Connect schedules the return to it. The return happens at the next period and needs a quantity above zero. In  this case, `Add` with Docs Connect returns 400. With `Add`, the call returns `true`. With `Set`, it returns  `true`, or `false` if the portal does not have the service or cannot save the change. By default, the limit  is 10 calls a minute per user. More calls return 429. To get the price first, use  `PUT api/2.0/portal/payment/calculatewallet`.
         * @summary Change a wallet service quantity
         * @param {WalletQuantityRequestDto} [walletQuantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateWalletPayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-wallet-payment/
         */
        updateWalletPayment: async (walletQuantityRequestDto?: WalletQuantityRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/portal/payment/updatewallet`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(walletQuantityRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * PaymentApi - functional programming interface
 * @export
 */
export const PaymentApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PaymentApiAxiosParamCreator(configuration)
    return {
        /**
         * Redeems a promo code for the portal and credits its bonus money to the bonus balance. Requires the payer of the  portal, whatever the payer\'s role. The payer is the portal user whose email is the email of the billing customer.  Other callers get 403, including the owner and DocSpace admins who do not pay. The call also returns 403 if the  installation has no billing service. The call returns 404 if billing does not know the portal as a customer or  does not answer. The billing customer needs a payment method set that has not expired.  Without one, the call returns 402 with the message `payment_method_required`. To attach one, use `GET  api/2.0/portal/payment/checkoutsetupurl`. The call changes data. A repeated call returns 400 if the billing  service does not accept the same code twice. If the billing service refuses the code, the call returns 400 and  credits nothing. The error message is then the billing reason code, such as `promo_not_found` or `promo_expired`.  The call removes spaces around `promoCode`, then returns 400 if it is empty or too long. The answer says whether  the bonus is credited already (`status` Completed) or later (Pending). To see the bonus, use `GET  api/2.0/portal/payment/customer/goodwill`. A pending bonus appears there later. If the billing service cannot be  reached or fails while it redeems the code, the call returns 402. After 402 or another server error, the bonus  may be credited all the same. So read the bonus balance before you try the same code again. By default, the limit  is 10 calls a minute per user. More calls return 429.
         * @summary Redeem a promo code
         * @param {ApplyPromoCodeRequestDto} [applyPromoCodeRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for applyPromoCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/apply-promo-code/
         */
        async applyPromoCode(applyPromoCodeRequestDto?: ApplyPromoCodeRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PromoCodeWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.applyPromoCode(applyPromoCodeRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.applyPromoCode']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the price of a wallet service purchase without making it. Use it to show the amount before the user  confirms the purchase. The call returns 400 if `productQuantityType` is not `Add` or the quantity is not above  zero. It also returns 400 if the product is not a wallet service. The call returns 404 without a billing  customer. The call needs a wallet sub-account or a bonus in the accounting currency. A bonus counts only until it  ends. Without either, the call returns 404. If the bonus cannot be read, the call goes on. If the wallet  balance cannot be read, the call returns 404, also for up to 10 minutes after that. Requires a DocSpace  admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The call is read-only and buys  nothing, so you can repeat it. To make the purchase, use `PUT api/2.0/portal/payment/updatewallet`. The price  is for the moment of the call and is not reserved. So it can change before the purchase. If the billing  service fails, the call returns 200 with an empty body.
         * @summary Calculate the wallet payment amount
         * @param {WalletQuantityRequestDto} [walletQuantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for calculateWalletPayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/calculate-wallet-payment/
         */
        async calculateWalletPayment(walletQuantityRequestDto?: WalletQuantityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<PaymentCalculationWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.calculateWalletPayment(walletQuantityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.calculateWalletPayment']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns one wallet service on or off for the portal. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. AI tools must be on before you turn on AI search. If it is not, the call returns 403. Turning  off AI tools also turns off AI search. If AI is turned off for the portal, turning on an AI service  returns 403. The call changes data, and you can repeat it with the same body. The call returns all wallet services  that are on after the change. If `service` is not a wallet service, the call returns 400. Turning a service on  does not buy it. To buy units, use `PUT api/2.0/portal/payment/updatewallet`.
         * @summary Switch a wallet service
         * @param {ChangeWalletServiceStateRequestDto} [changeWalletServiceStateRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeTenantWalletServiceState operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-tenant-wallet-service-state/
         */
        async changeTenantWalletServiceState(changeWalletServiceStateRequestDto?: ChangeWalletServiceStateRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantWalletServiceSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeTenantWalletServiceState(changeWalletServiceStateRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.changeTenantWalletServiceState']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that builds the wallet spending per calendar month as an `xlsx` file. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The call queues the job and returns it. The file is  not ready when the response arrives. The body takes only the period, `startDate` and `endDate`. An empty body  covers the time from the creation of the portal until now. The call cuts the months in the portal time zone,  as `GET api/2.0/portal/payment/customer/usage/monthly` does. Repeat  `GET api/2.0/portal/payment/customer/usage/monthly/report` until `isCompleted` is true. Then take the file  from `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller.  The file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/monthly/report`.  If the build fails, the job ends with `error` filled in. The body has no service filter. For a report per  service, use `POST api/2.0/portal/payment/customer/usage/report`.
         * @summary Start the monthly usage report
         * @param {CustomerMonthlyUsageReportRequestDto} [customerMonthlyUsageReportRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-monthly-usage-report/
         */
        async createCustomerMonthlyUsageReport(customerMonthlyUsageReportRequestDto?: CustomerMonthlyUsageReportRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createCustomerMonthlyUsageReport(customerMonthlyUsageReportRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.createCustomerMonthlyUsageReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that builds the history of the wallet movements as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/operations`. An empty  body covers the time from the creation of the portal until now. If `serviceName` has a name that the  installation does not sell, the call returns 404. The file marks the AI services paid with the portal\'s own  provider keys, `ai-tools-byok` and `ai-search-byok`, as BYOK. A file built with a name in `serviceName` has  the debit columns and no credit columns. Top-ups and bonus credits are not movements of a service. To see  them, build the file without `serviceName`. Repeat  `GET api/2.0/portal/payment/customer/operationsreport` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/operationsreport`. If the  build fails, the job ends with `error` filled in.
         * @summary Start the operations report
         * @param {CustomerOperationsReportRequestDto} [customerOperationsReportRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-operations-report/
         */
        async createCustomerOperationsReport(customerOperationsReportRequestDto?: CustomerOperationsReportRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createCustomerOperationsReport(customerOperationsReportRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.createCustomerOperationsReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts a job that builds the usage of the wallet services as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/usage`, except  `mergeByok`. An empty body covers the time from the creation of the portal until now. If `serviceName` has a  name that the installation does not sell, the call returns 404. In the file, `ai-tools-byok` and  `ai-search-byok`, paid with the portal\'s own provider keys, stay separate totals marked BYOK. Repeat  `GET api/2.0/portal/payment/customer/usage/report` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/report`. If the  build fails, the job ends with `error` filled in. This report does not affect the operations report. To get  the history of the movements, use `POST api/2.0/portal/payment/customer/operationsreport`.
         * @summary Start the service usage report
         * @param {CustomerServiceUsageReportRequestDto} [customerServiceUsageReportRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-service-usage-report/
         */
        async createCustomerServiceUsageReport(customerServiceUsageReportRequestDto?: CustomerServiceUsageReportRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createCustomerServiceUsageReport(customerServiceUsageReportRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.createCustomerServiceUsageReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Creates a spending limit on the AI services, which are AI tools and AI search together. The `scope` field sets  whom the limit applies to. The scope `Total` is for the portal as a whole, and `Global` is for every user  separately. The scope `Custom` is for the user in `userId`. Only `Custom` takes `userId`, and other cases return  400. A personal limit applies to its user instead of the limit for every user. The AI services also check the  limit of the portal. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call changes  data. The call returns 400 if neither `amountValue` nor `quantityValue` is set. With both, the AI services stop  when either is reached. The accounting service can also reject a threshold with 400. An example is a quantity  for services with different units. If the user does not exist, the call returns 404. A second limit of the same  scope or for the same user returns 409. So a repeated call returns 409. To change a limit, use `PUT  api/2.0/portal/payment/servicelimit`. The update call cannot change the scope, the user, or the period later.
         * @summary Create a service limit
         * @param {CreateServiceLimitRequestDto} [createServiceLimitRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-service-limit/
         */
        async createServiceLimit(createServiceLimitRequestDto?: CreateServiceLimitRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServiceLimitWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createServiceLimit(createServiceLimitRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.createServiceLimit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes one spending limit on the AI services. This can be the limit of the portal, the limit for every user,  or a personal limit. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call cannot  be undone. To keep the settings of a limit, turn it off with `PUT api/2.0/portal/payment/servicelimit`  instead. To get a deleted limit back, create a new one with `POST api/2.0/portal/payment/servicelimit`. After  a personal limit is deleted, the limit for every user applies to that user. The call returns 404 if the portal  has no AI service limit with this ID. A repeated call returns 404. The response has no body. If `id` is zero  or negative, the call returns 400.
         * @summary Delete a service limit
         * @param {number} id The ID of the service limit, as returned in `id` by the operation that created it or by the reads of limits.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-service-limit/
         */
        async deleteServiceLimit(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteServiceLimit(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.deleteServiceLimit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns off every personal spending limit on the AI services. Each user then falls back to the limit for every  user, if it is set. The limit of the portal and the limit for every user do not change. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The turned-off limits stop restricting their users  immediately. The portal keeps them, so you can turn each one back on with  `PUT api/2.0/portal/payment/servicelimit`. The call changes data, and a repeated call turns off nothing more.  The call returns the number of limits that it turned off, or 0 if none was in force. To turn off the limit of  one user, use `PUT api/2.0/portal/payment/servicelimit` with `enabled` set to false.
         * @summary Disable the user service limits
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for disableParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/disable-participant-service-limits/
         */
        async disableParticipantServiceLimits(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Int32Wrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.disableParticipantServiceLimits(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.disableParticipantServiceLimits']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the price list of one wallet service as the accounting service keeps it. Requires a DocSpace admin.  Other callers get 403. It also returns 403 if the installation has no billing or accounting service. The call  is read-only. By default, the list also has retired prices and prices that have not started yet. With  `active=true`, the list has only the prices in force now. A service without prices returns an empty list. The  amounts are in the currency of the service, which the records do not name. The installation caches the list  for all portals for up to an hour. So a change in the accounting service can take an hour to appear. To read  the current prices that the customer sees, use `GET api/2.0/portal/payment/quotas`. If `serviceName` is too  long, the call returns 400. If the accounting service knows no service with this name, the call returns 404. If  it does not answer or fails, the call returns 502.
         * @summary Get the service prices from the accounting service
         * @param {string} serviceName The service whose price list is read, named the way the billing catalogue names it, such as `ai-tools` or  `backup`. Take the value from the `serviceName` field of `GET api/2.0/portal/payment/walletservices`.
         * @param {boolean} [active] Whether the answer is narrowed to the prices in force at the moment of the call. Leaving it false also  returns the retired and the not yet started ones, which is what pricing a movement recorded in the past  needs.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAccountingServicePrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounting-service-prices/
         */
        async getAccountingServicePrices(serviceName: string, active?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServicePriceArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAccountingServicePrices(serviceName, active, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getAccountingServicePrices']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the wallet services that run on the portal now. The list has the active add-ons of the plan and the  services that an admin turned on by hand. It also has the Docs Connect trial, which the wallet does not pay  for. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The portal does not need a billing customer. The call is read-only. A subscription service  can have its limit and its usage. For Docs Connect, these are the editor seats and the active editors. For  disk storage, these are the bought units and the used units. An item without a limit is a service whose usage  is not counted this way. The call returns 400 if the Docs Connect service does not know the active Docs  Connect subscription. To read all services that the portal can buy, use  `GET api/2.0/portal/payment/walletservices`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get the active wallet services
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getActiveServices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-active-services/
         */
        async getActiveServices(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ActiveServiceArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getActiveServices(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getActiveServices']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the prices of the AI features that the portal pays for from its wallet. The list covers chat models,  embedding models, image models, and web search providers. Requires a DocSpace admin. Other callers get 403. It  also returns 403 if the installation has no billing service or no AI gateway. The call is read-only. Token  prices are per million tokens, and all prices are in the `currency` of the answer. Each entry has the model ID  that the AI operations take. The list does not show what the portal spent. To read the spending, use  `GET api/2.0/portal/payment/customer/usage`. To read the models that the portal bars, use  `GET api/2.0/portal/payment/ai-model/restrictions`. If the billing service has no customer for the portal or  does not answer, the call returns 402. If the AI gateway does not answer or fails, the call returns 502.
         * @summary Get AI model prices
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getAiPrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ai-prices/
         */
        async getAiPrices(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AiPricesWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getAiPrices(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getAiPrices']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the URL of the hosted page that attaches a payment method to the billing account of the portal. Use it  before a wallet top-up or an automatic top-up. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The payer is the portal user whose email is the email  of the billing customer. If the portal has a billing customer with an email, only the payer can call it. Other  admins get 403. If the portal already has a payment method, the call returns an empty result. The call is  read-only. The payment provider stores the payment method when the user completes the page. After this,  `GET api/2.0/portal/payment/customerinfo` reports the method as set. The URL carries the email of the caller  and the language of the request. It also carries a currency that the call picks from the IP address of the  caller. The page redirects to `successUrl` or `backUrl` when the user finishes or cancels. If `backUrl` or  `successUrl` is missing, invalid, or too long, the call returns 400. The page buys nothing. To buy a plan, use  `PUT api/2.0/portal/payment/url`.
         * @summary Get the checkout setup page URL
         * @param {string} backUrl The absolute address the setup page sends the user back to when attaching a payment method is abandoned. It  has to be a well-formed URL and must be reachable by that user rather than by the portal.
         * @param {string} successUrl The absolute address the setup page sends the user to once the payment provider has stored the payment  method. Reaching it means a method is now on file, which `GET api/2.0/portal/payment/customerinfo` confirms;  nothing has been charged.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCheckoutSetupUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-checkout-setup-url/
         */
        async getCheckoutSetupUrl(backUrl: string, successUrl: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCheckoutSetupUrl(backUrl, successUrl, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCheckoutSetupUrl']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the money in the portal wallet as the accounting service has it. The answer has a sub-account with its  amount for each currency and the last credit movement. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns an empty result. The call is read-only. The wallet services spend this balance, and `POST  api/2.0/portal/payment/deposit` adds to it. The bonus money is not in this balance: to read it, use `GET  api/2.0/portal/payment/customer/goodwill`. To list the movements, use `GET  api/2.0/portal/payment/customer/operations`. Each call reads the balance from the accounting service, so it is  current right after a top-up too. Only a failed read is cached. A read fails if the service cannot be reached,  answers with an error, or does not know the portal. Then the call returns an empty result for 10 minutes. Use  `refresh=true` to read it again immediately.
         * @summary Get the customer balance
         * @param {boolean} [refresh] Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerBalance operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-balance/
         */
        async getCustomerBalance(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BalanceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerBalance(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerBalance']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a page of the top-ups of the portal wallet. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The caller does not have to be the payer. The  call is read-only. The call returns an empty result if the portal has no billing customer or no wallet yet. The  result is also empty if the billing service did not answer when the customer was read. The  filters `status`, `initiator`, and `metadata` are optional. A top-up must match all of them and the period.  The call skips a `metadata` pair whose value is empty or blank. If nothing matches, `collection` is empty. By  default, `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. The call returns 400 if `offset` or `limit` is out of range. If the accounting service rejects  the request or does not answer, the call returns 402. If its answer cannot be read, the call returns 500. A later  retry may succeed. A top-up with `hasInvoice`  true has an invoice. To open it, use `GET api/2.0/portal/payment/customer/deposits/{id}/invoice`. To get the  full history with charges and refunds, use `GET api/2.0/portal/payment/customer/operations`.
         * @summary Get the wallet top-ups
         * @param {string} [startDate] The beginning of the period, inclusive, as an ISO 8601 timestamp. A value with neither `Z` nor an offset is  read in the portal time zone, not in the caller\'s; defaults to the portal creation date.
         * @param {string} [endDate] The end of the period, inclusive, as an ISO 8601 timestamp. A value with neither `Z` nor an offset is read in  the portal time zone, not in the caller\'s; defaults to the moment the call is made.
         * @param {OperationStatus} [status] The outcome to keep. A top-up that is still being settled is reported as pending and may change later, while  the other outcomes are final; every outcome is reported when this is omitted.
         * @param {DepositInitiator} [initiator] Who started the top-ups to keep: a portal user, or the portal itself, by the automatic top-up or to renew a  subscription. Top-ups of both kinds are reported when this is omitted.
         * @param {{ [key: string]: string; }} [metadata] The metadata pairs a top-up must all carry to be reported, passed as `metadata[key]=value`. A top-up the portal  made on its own carries the key `details`. Its value is a display text that can change, so a filter by it may  stop matching. To find the portal\'s own top-ups, use `initiator`. An omitted map keeps every top-up.
         * @param {number} [offset] The number of top-ups to skip before the first one returned, for walking through a long history page by page.  Counted after the filters are applied, and starts at 0 when omitted.
         * @param {number} [limit] The maximum number of top-ups returned in one page. Defaults to 25 when omitted; the answer echoes the window  back next to `totalQuantity`, `totalPage` and `currentPage`, so the next `offset` can be computed without  counting the items.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerDeposits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-deposits/
         */
        async getCustomerDeposits(startDate?: string, endDate?: string, status?: OperationStatus, initiator?: DepositInitiator, metadata?: { [key: string]: string; }, offset?: number, limit?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DepositReportWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerDeposits(startDate, endDate, status, initiator, metadata, offset, limit, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerDeposits']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the bonus balance of the portal, which the accounting service keeps apart from the wallet. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The  call is read-only. Each call reads the balance from the accounting service, so a new bonus shows up immediately.  The account part has a sub-account with its amount for each currency. That amount may still include a credit  that has ended, until the accounting service writes it off. A purchase counts only the rest of the credits in  `lots` that have not ended, up to that amount. If the portal has no billing customer, the  call returns an empty result. It also returns an empty result if the accounting service cannot be read. So treat  an empty result as nothing to show, not as zero. To read the money paid into the wallet, use `GET api/2.0/portal/payment/customer/balance`.
         * @summary Get the bonus balance
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerGoodwill operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-goodwill/
         */
        async getCustomerGoodwill(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<GoodwillBalanceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerGoodwill(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerGoodwill']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the billing customer of the portal. It has the billing email, whether a payment method is stored, and  the payer. The payer is the portal user whose email is the billing email. Requires a DocSpace admin. Other  callers get 403. The call is read-only. The call returns an empty result if the installation has no billing  service. It also returns an empty result if the portal has no billing customer. If no portal user has the  billing email, `payer` is empty. Then nobody can call the operations that only the payer can call. By default,  the call reads the customer from the cache. With `refresh=true`, it reads the customer from the billing  provider. Use it right after a payment method is attached.
         * @summary Get the customer information
         * @param {boolean} [refresh] Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-info/
         */
        async getCustomerInfo(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CustomerInfoWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerInfo(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the spending of the portal wallet, added up per calendar month. Use it to draw a spending chart.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. If the portal has no billing customer, the call returns an empty result. The call is read-only. The  call cuts the months in the portal time zone. Months without spending are not listed. To list the movements of  a month, use `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/monthly/report`.
         * @summary Get the customer monthly usage
         * @param {string} [startDate] The beginning of the reported period, inclusive. The months are cut in the portal time zone rather than in  UTC, so spending at the turn of a month falls where the portal sees it; defaults to the portal creation date.
         * @param {string} [endDate] The end of the reported period, inclusive. Cut in the portal time zone in the same way as `startDate`, and  defaults to the moment the call is made.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerMonthlyUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-monthly-usage/
         */
        async getCustomerMonthlyUsage(startDate?: string, endDate?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CustomerMonthlyUsageArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerMonthlyUsage(startDate, endDate, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerMonthlyUsage']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the `xlsx` monthly usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/monthly/report`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the monthly usage report of the caller, not the  operations or service usage reports. An empty result means that the caller has no monthly usage report. Either  none was started, or the job was stopped or removed. Starting a new report removes the completed job. So read  the file link from the first answer with `isCompleted` true.
         * @summary Get the monthly usage report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-monthly-usage-report/
         */
        async getCustomerMonthlyUsageReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerMonthlyUsageReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerMonthlyUsageReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a page of the money movements of the portal wallet and its bonus balance. The movements are top-ups,  service charges, refunds, corrections, bonus credits, and bonus expirations. A movement keeps its whole amount  in `credit` or `debit`, and `sources` gives the part on the bonus. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. If the portal has no billing customer, the call returns an empty result.  The call is read-only. All filters are optional. If `serviceName` has a name that the installation does not  sell, the call returns 404. If neither `credit` nor `debit` is set, the list has both directions. AI usage  paid with the portal\'s own provider keys has the service names `ai-tools-byok` and `ai-search-byok`. The  `serviceName` filter accepts them. Such a movement looks like its AI service, with `byok` set. By default,  `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. To get the same data as a file, use `POST api/2.0/portal/payment/customer/operationsreport`. To  get the totals per service, use `GET api/2.0/portal/payment/customer/usage`.
         * @summary Get the wallet operations
         * @param {number} [offset] The number of movements to skip before the first one returned, for walking through a long history page by  page. Counted after the filters and the ordering are applied, and starts at 0 when omitted.
         * @param {number} [limit] The maximum number of movements returned in one page. Defaults to 25 when omitted; the answer echoes the  window back next to `totalQuantity`, `totalPage` and `currentPage`, so the next `offset` can be computed  without counting the items.
         * @param {Array<string>} [serviceName] The wallet services whose movements are kept, named the way the billing catalogue names them - `backup`,  `ai-tools`, `ai-search`, `disk-storage`, `docscloud`. Take the values from the `serviceName` field of  `GET api/2.0/portal/payment/walletservices`; the match ignores case, a name this installation does not sell  fails the call with 404, and an omitted list keeps every service. A bare string is accepted in place of an  array for backward compatibility.
         * @param {string} [startDate] The beginning of the reported period, inclusive. Read in the portal time zone rather than in UTC, so a  movement at the edge of the period falls where the portal sees it; defaults to the portal creation date.
         * @param {string} [endDate] The end of the reported period, inclusive. Read in the portal time zone rather than in UTC, and defaults to  the moment the call is made.
         * @param {string} [participantName] The participant whose movements are kept - the account the accounting service records as the cause of a  movement. A movement caused by a portal user carries that user ID here, and one caused by the portal itself  carries the customer name; surrounding whitespace is trimmed, and an omitted value keeps every participant.
         * @param {boolean} [credit] Whether movements that add money to the wallet - top-ups, bonus credits and corrections in the portal\'s  favour - are kept. Both directions are reported when neither this nor `debit` is given.
         * @param {boolean} [debit] Whether movements that take money out of the wallet - the charges of the wallet services, expired bonuses and  refunds of wallet money to the customer - are kept. Both directions are reported when neither this nor  `credit` is given.
         * @param {OperationType} [type] The kind of movement to keep, which says what caused the money to move rather than how it ended. Every kind  is reported when it is omitted.
         * @param {OperationStatus} [status] The outcome to keep. A movement that is still being settled is reported as pending and may change later,  while the other outcomes are final; every outcome is reported when this is omitted.
         * @param {string} [orderBy] The name of the field the movements are sorted by, spelled as the accounting service names it, such as  `StartDate` or `ServiceName`. Surrounding whitespace is trimmed, and the accounting service applies its own  ordering when this is omitted.
         * @param {OperationOrderType} [orderType] The direction the field named in `orderBy` is sorted in. Newest or largest first is what the accounting  service does by default, so leaving this out sorts the same way as asking for descending explicitly.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerOperations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-operations/
         */
        async getCustomerOperations(offset?: number, limit?: number, serviceName?: Array<string>, startDate?: string, endDate?: string, participantName?: string, credit?: boolean, debit?: boolean, type?: OperationType, status?: OperationStatus, orderBy?: string, orderType?: OperationOrderType, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ReportWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerOperations(offset, limit, serviceName, startDate, endDate, participantName, credit, debit, type, status, orderBy, orderType, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerOperations']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the `xlsx` operations report that the caller started with  `POST api/2.0/portal/payment/customer/operationsreport`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the operations report of the caller, not the service  usage or monthly usage reports. An empty result means that the caller has no operations report. Either none  was started, or the job was stopped or removed. Starting a new report removes the completed job. So read the  file link from the first answer with `isCompleted` true.
         * @summary Get the operations report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-operations-report/
         */
        async getCustomerOperationsReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerOperationsReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerOperationsReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the consumption and the cost of each wallet service of the portal, added up per service. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  If the portal has no billing customer, the call returns an empty result. The call is read-only. All filters  are optional. The call skips a `metadata` pair whose value is empty or blank. If `serviceName` has a name that  the installation does not sell, the call returns 404. The amounts use the unit of each service. For AI tools,  the unit is tokens, not AI credits. AI usage paid with the  portal\'s own provider keys has totals of its own, `ai-tools-byok` and `ai-search-byok`. They have the title of  their AI service and `byok` set, and `serviceName` accepts these names. With `mergeByok=true`, the call adds  them to the totals of their AI services. To list the charges behind the totals, use  `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/report`.
         * @summary Get the customer service usage
         * @param {Array<string>} [serviceName] The wallet services whose consumption is added up, named the way the billing catalogue names them -  `backup`, `ai-tools`, `ai-search`, `disk-storage`, `docscloud`. Take the values from the `serviceName` field  of `GET api/2.0/portal/payment/walletservices`; the match ignores case, a name this installation does not  sell fails the call with 404, and an omitted list covers every service.
         * @param {string} [participantName] The participant whose consumption is added up - the account the accounting service records as the consumer.  Consumption caused by a portal user carries that user ID here; surrounding whitespace is trimmed, and an  omitted value covers every participant.
         * @param {OperationStatus} [status] The outcome to keep. Consumption that is still being settled is reported as pending and may change later,  while the other outcomes are final; every outcome is counted when this is omitted.
         * @param {string} [startDate] The beginning of the reported period, inclusive. Read in the portal time zone rather than in UTC, and  defaults to the portal creation date.
         * @param {string} [endDate] The end of the reported period, inclusive. Read in the portal time zone rather than in UTC, and defaults to  the moment the call is made.
         * @param {{ [key: string]: string; }} [metadata] The usage annotations a wallet service records alongside its consumption, as the key and value pairs that  must all match for a record to be counted, passed as `metadata[key]=value`. The keys are chosen by the service  that writes them, so read them off the `metadata` of the records already returned rather than guessing; an  omitted map counts every record.
         * @param {number} [offset] The number of per-service totals to skip before the first one returned. Counted after the filters and the  ordering are applied, and starts at 0 when omitted.
         * @param {number} [limit] The maximum number of per-service totals returned in one page. Defaults to 25 when omitted; the answer echoes  the window back with its paging information, so the next `offset` can be computed without counting the items.
         * @param {string} [orderBy] The name of the field the per-service totals are sorted by, spelled as the accounting service names it, such  as `ServiceName` or `StartDate`. Surrounding whitespace is trimmed, and the accounting service applies its  own ordering when this is omitted.
         * @param {OperationOrderType} [orderType] The direction the field named in `orderBy` is sorted in. Newest or largest first is what the accounting  service does by default, so leaving this out sorts the same way as asking for descending explicitly.
         * @param {boolean} [mergeByok] Whether the AI consumption paid with the portal\'s own provider keys - `ai-tools-byok`, `ai-search-byok` - is  added into the total of its AI service instead of being a total of its own.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerServiceUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-service-usage/
         */
        async getCustomerServiceUsage(serviceName?: Array<string>, participantName?: string, status?: OperationStatus, startDate?: string, endDate?: string, metadata?: { [key: string]: string; }, offset?: number, limit?: number, orderBy?: string, orderType?: OperationOrderType, mergeByok?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CustomerServiceUsageReportWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerServiceUsage(serviceName, participantName, status, startDate, endDate, metadata, offset, limit, orderBy, orderType, mergeByok, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerServiceUsage']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the state of the `xlsx` service usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/report`. This is the call to poll. Repeat it until `isCompleted`  is true. While the build runs, `percentage` shows its progress. When the file is ready, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of the caller. If  the build fails, `error` is filled in. If the portal has no billing customer, the call returns 404. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  The call is read-only. It returns only the service usage report of the caller, not the operations or monthly  usage reports. An empty result means that the caller has no service usage report. Either none was started, or  the job was stopped or removed. Starting a new report removes the completed job. So read the file link from  the first answer with `isCompleted` true.
         * @summary Get the service usage report status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-service-usage-report/
         */
        async getCustomerServiceUsageReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<DocumentBuilderTaskWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getCustomerServiceUsageReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getCustomerServiceUsageReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the address of the invoice page for one top-up of the portal wallet. The address is absolute and leads  to the billing provider. A top-up has an invoice only if `hasInvoice` is true. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The caller does  not have to be the payer. The call is read-only. Do not store the address. Request it right before the user  opens the invoice. The call returns 404 for an unknown top-up, a top-up without an invoice, or no billing  customer. If the billing or accounting service rejects the request or does not answer, the call returns 402. A  later retry may succeed.
         * @summary Get the top-up invoice
         * @param {number} id The ID of the top-up, taken from the `id` field of `GET api/2.0/portal/payment/customer/deposits`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getDepositInvoice operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-deposit-invoice/
         */
        async getDepositInvoice(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getDepositInvoice(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getDepositInvoice']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the spending limit on the AI services for every user. It applies to each user separately, if the user  has no personal limit in force. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call is read-only. The answer has no spending, since each user has  their own. To read the spending of each user, use `GET api/2.0/portal/payment/servicelimit/participants`. The  `periodEnd` field shows when the current period ends for everyone, and is null for a lifetime limit. If the  limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Global`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
         * @summary Get the global service limit
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getGlobalServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-global-service-limit/
         */
        async getGlobalServiceLimit(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServiceLimitWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getGlobalServiceLimit(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getGlobalServiceLimit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether the portal wallet has a top-up that is not finished yet. Call it before the payer tops up the  wallet, to warn about an earlier top-up. It returns those top-ups in `deposits`, oldest first, each with its  amount before tax. The list is empty when no top-up is open. Only the payer can call it. Other callers get 403.  The payer is the portal user whose email is the email of the billing customer. The call also returns 403 if the  installation has no billing service. The call is read-only. It asks the billing service on every call, so the  answer is current. The call blocks nothing. A top-up with `POST api/2.0/portal/payment/deposit` works whatever this call returns. The call  returns 404 if the portal has no billing customer. It also returns 404 if the billing service did not answer  when the customer was read. If the billing service cannot check the top-ups, the call returns 402. It also  returns 402 for a top-up status this version does not know. A later retry may succeed. By default, the limit is  10 calls a minute per user. More calls return 429.
         * @summary Get the open top-up status
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getOpenDeposit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-open-deposit/
         */
        async getOpenDeposit(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<OpenDepositWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getOpenDeposit(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getOpenDeposit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns a page of the spending limits on the AI services that apply to the portal users. Each item has what  the user spent in the current period and what is left. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns 404. The call is read-only. If the portal has no limits, the page is empty. A personal limit wins  over the limit for every user. An item with the scope `Custom` is a personal limit. An item with the scope  `Global` is the limit for every user. Its ID repeats for each user that it applies to. The list has no  turned-off limits. A user who has not used the AI services yet can be missing. By default, `offset` is 0 and  `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and `currentPage`. By default,  the newest limits come first. The call returns 400 if `offset`, `limit`, `orderBy`, or `orderType` is out of  range.
         * @summary Get the user service limits
         * @param {number} [offset] The number of limits to skip before the first one returned, counted in the sort order of the list.
         * @param {number} [limit] The largest number of limits one page holds.
         * @param {ServiceLimitOrderBy} [orderBy] The field the list is sorted by: the user a limit applies to, or the moment it was created.
         * @param {OperationOrderType} [orderType] The direction the field named in `orderBy` is sorted in.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-participant-service-limits/
         */
        async getParticipantServiceLimits(offset?: number, limit?: number, orderBy?: ServiceLimitOrderBy, orderType?: OperationOrderType, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServiceLimitReportWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getParticipantServiceLimits(offset, limit, orderBy, orderType, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getParticipantServiceLimits']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the address of the portal page where the payer manages the billing account. The page shows the payment  method, the invoices, and the receipts. The address is relative to the portal root. The call adds `backUrl` to  the address as a query parameter. If the portal has no billing customer, the call returns an empty result to  any caller. The payer is the portal user whose email is the email of the billing customer. Otherwise, only the  payer or the portal owner can call it. Other callers get 403. The call also returns 403 if the installation  has no billing service. The call is read-only. If `backUrl` is not a valid URL or is too long, the call  returns 400. The page buys nothing. To buy a plan, use `PUT api/2.0/portal/payment/url`. To attach a payment  method, use `GET api/2.0/portal/payment/checkoutsetupurl`.
         * @summary Get the billing account page
         * @param {string} [backUrl] The absolute address the billing account page should offer as its way back. It is appended to the returned  portal-relative address as a query parameter rather than followed here, and omitting it yields the bare  address of the page.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-account/
         */
        async getPaymentAccount(backUrl?: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPaymentAccount(backUrl, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getPaymentAccount']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the currencies of the plan prices for the portal. The first item is always the default currency, USD.  The second item, if any, is the currency of the region of the request. The call finds that region from the IP  address of the caller or the language of the portal owner. If no product has a price in the currency of that  region, the list has only the first item. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call is read-only. The wallet uses other currencies, the  accounting currencies. To read them with the balance, use `GET api/2.0/portal/payment/customer/balance`.
         * @summary Get the billing currencies
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentCurrencies operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-currencies/
         */
        async getPaymentCurrencies(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CurrenciesArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPaymentCurrencies(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getPaymentCurrencies']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the quotas that the portal can buy: the paid plans and the wallet services. Each quota has its price,  features, and limits, so you can build a pricing page from the list. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  list has only the visible quotas, the newest first. The filters `wallet` and `additional` narrow the list, and  an omitted filter keeps both kinds. If the portal is on a non-profit quota, `additional=false` returns only  that quota. The list does not mark the current quota of the portal. To read it, use  `GET api/2.0/portal/payment/quota`.
         * @summary Get the purchasable quotas
         * @param {boolean} [wallet] Which side of the catalogue is listed: `true` keeps the services paid out of the portal wallet, `false` keeps  the subscription plans, and omitting it keeps both.
         * @param {boolean} [additional] Which layer of the catalogue is listed: `true` keeps the add-ons that extend a plan, `false` keeps the plans  themselves, and omitting it keeps both.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentQuotas operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-quotas/
         */
        async getPaymentQuotas(wallet?: boolean, additional?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<QuotaArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPaymentQuotas(wallet, additional, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getPaymentQuotas']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Starts the purchase of a monthly paid plan for the portal and returns the URL of the hosted checkout page.  Nothing is bought until the buyer completes that page. The plan becomes active after the payment provider  confirms the payment. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the  installation has no billing service. The call itself is read-only, so you can repeat it. If the portal already  has a paid plan, the call returns an empty result. If the billing service fails, the call also returns an empty  result. Repeated calls then return it for up to 10 minutes. To change a paid plan, use  `PUT api/2.0/portal/payment/update`. The URL carries the email of the caller and the language of the request.  It also carries a currency that the call picks from the IP address of the caller. The page redirects to  `successUrl` or `backUrl` when the buyer finishes or cancels. Take a monthly plan for `quantity` from  `GET api/2.0/portal/payment/quotas`. The call returns 400 if `quantity` holds more than one product or a  quantity of zero or less. It also returns 400 for a yearly plan or a wallet service. To buy wallet services,  use `PUT api/2.0/portal/payment/updatewallet`. The call returns 402 if the portal already exceeds a limit of  the requested plan. These limits cover admins, users, rooms, AI agents, and storage.
         * @summary Get the payment page URL
         * @param {PaymentUrlRequestDto} [paymentUrlRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPaymentUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-url/
         */
        async getPaymentUrl(paymentUrlRequestDto?: PaymentUrlRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPaymentUrl(paymentUrlRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getPaymentUrl']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the price of one unit of each product that the portal can buy. The keys are the product names that  `quantity` takes in the purchase operations. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call is read-only. All prices are in one currency,  which the call picks from the IP address of the caller. If no product has a price in that currency, the call  uses EUR in Europe and USD elsewhere. A product without a price in the chosen currency has the price 0. So 0  means that the product has no price, not that it is free. To read the currencies of the portal, use  `GET api/2.0/portal/payment/currencies`. To read the current plan with its limits and usage, use  `GET api/2.0/portal/payment/quota`.
         * @summary Get the product prices
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getPortalPrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-prices/
         */
        async getPortalPrices(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<GetPortalPrices200Response>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getPortalPrices(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getPortalPrices']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the quota of the portal, paid or free, with the limits of its features and their usage. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. By default, the call reads the plan  from the cache. With `refresh=true`, it reads the plan from the billing service, so use it right after a  purchase. The answer depends on the user type of the caller. A DocSpace admin or the portal owner gets the  price, the due date, and all features. A room admin gets only the `manager`, `room`, `total_size`, and  `statistic` features. A user gets only the `total_size` feature. For a room admin and a user, `price` is an  empty object and `dueDate` is missing. If the plan has the `statistic` feature or the installation is  standalone, every caller gets `usersQuota`, `roomsQuota`, `aiAgentsQuota`, and `tenantCustomQuota`. To read the  quotas that the portal can buy, use `GET api/2.0/portal/payment/quotas`.
         * @summary Get the current plan and limits
         * @param {boolean} [refresh] Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getQuotaPaymentInformation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-quota-payment-information/
         */
        async getQuotaPaymentInformation(refresh?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<QuotaWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getQuotaPaymentInformation(refresh, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getQuotaPaymentInformation']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the AI chat models that no user of the portal can pick. Requires a DocSpace admin. Other callers  get 403. The call is read-only. If the installation has no billing service or AI tools is off, the call returns an  empty set. That answer looks the same as a portal without restrictions. An empty `models` means that every  model of `GET api/2.0/portal/payment/ai-prices` is allowed. The call returns 402 if AI tools is on but the  billing service has no customer or fails. To replace the set, use  `PUT api/2.0/portal/payment/ai-model/restrictions`. If the AI gateway does not answer or fails, the call returns  502.
         * @summary Get restricted AI models
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRestrictedAiModels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-restricted-ai-models/
         */
        async getRestrictedAiModels(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RestrictedAiModelsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRestrictedAiModels(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getRestrictedAiModels']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one spending limit on the AI services of the portal by its ID. A limit applies to the portal as a  whole, to every user, or to one user. Requires a DocSpace admin. Other callers get 403. The call also returns  403 if the installation has no billing service. The call is read-only. The answer has the scope, thresholds,  period, and state of the limit, but no spending. To read the spending of the portal, use  `GET api/2.0/portal/payment/servicelimit/total`. To read the spending of each user, use  `GET api/2.0/portal/payment/servicelimit/participants`. The call returns 404 if the portal has no billing  customer or no AI service limit with this ID. If `id` is zero or negative, the call returns 400.
         * @summary Get a service limit
         * @param {number} id The ID of the service limit, as returned in `id` by the operation that created it or by the reads of limits.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-service-limit/
         */
        async getServiceLimit(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServiceLimitWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getServiceLimit(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getServiceLimit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the unused part of the current paid subscription period of the portal, in money. This is the credit  that `POST api/2.0/portal/payment/subscription/movetowallet` moves to the wallet. If the portal has no billing  customer, the call returns 404. The payer is the portal user whose email is the email of the billing customer.  Only the payer can call it. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. If the plan is a trial, the call returns 402. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It also returns 402 if  the billing service fails or cannot be reached. If the paid plan has no subscription, the call returns 404. If  the paid plan is a wallet product or has no product ID, the call returns 400. The figures are for the moment  of the call, so they change between calls.
         * @summary Get the subscription balance information
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getSubscriptionBalanceInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-subscription-balance-info/
         */
        async getSubscriptionBalanceInfo(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<SubscriptionBalanceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getSubscriptionBalanceInfo(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getSubscriptionBalanceInfo']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the wallet services that an admin turned on for the portal by hand. The services that the plan pays  for are not listed. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. The portal does not need a billing customer. The call is read-only. If no  service was turned on, `enabledServices` is empty. To read the services that run on the portal, use  `GET api/2.0/portal/payment/activeservices`. To change one entry, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get the wallet service settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantWalletServiceSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-wallet-service-settings/
         */
        async getTenantWalletServiceSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantWalletServiceSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantWalletServiceSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getTenantWalletServiceSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the automatic top-up settings of the portal wallet. Requires a DocSpace admin. Other callers get 403.  The portal does not need a billing customer or a billing service. The call is read-only. If the portal never set  up the top-up, the call returns the defaults. Then `enabled` is false, `currency` is null, and `minBalance` and  `upToBalance` are 0. These zeros are out of range for `POST api/2.0/portal/payment/topupsettings`. So send real  values instead of the defaults. Until the portal first saves the settings, `lastModified` is  `0001-01-01T00:00:00`. The portal sets `lowBalanceThreshold` and `lowBalanceNotified`. You cannot set them. A  save with `enabled` true clears `lowBalanceNotified`, and one with false resets `lowBalanceThreshold`.
         * @summary Get the auto top-up settings
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantWalletSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-wallet-settings/
         */
        async getTenantWalletSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantWalletSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantWalletSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getTenantWalletSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the spending limit on the AI services for the portal as a whole. The spending of all users counts  towards this limit. The answer also has the spending in the current period and what is left. What is left  already subtracts the expected cost of AI operations that still run. Requires a DocSpace admin. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call is read-only. The AI  services check this limit together with the limits of the users. So a user can reach it before their own limit.  If the limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Total`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
         * @summary Get the portal service limit
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTotalServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-total-service-limit/
         */
        async getTotalServiceLimit(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServiceLimitWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTotalServiceLimit(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getTotalServiceLimit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns one wallet service by its name. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The call returns 404 if the installation  does not sell the service. It also returns 404 for AI tools and AI search while AI is turned off for the  portal. If `service` is empty or is not a wallet service, the call returns 400. The item has the fields of an  item of `GET api/2.0/portal/payment/walletservices`. Unlike that list, it does not group the variants of a  service in `innerServices`. The price is in the currency of the request.
         * @summary Get a wallet service
         * @param {TenantWalletService} service The service to look up, given by its catalogue name. A service this installation does not sell answers 404,  and the whole catalogue is `GET api/2.0/portal/payment/walletservices`.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWalletService operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-wallet-service/
         */
        async getWalletService(service: TenantWalletService, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WalletServiceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWalletService(service, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getWalletService']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns every service that the portal can pay for from its wallet. The services are extra admins, disk  storage, backup, AI tools, AI search, and Docs Connect. Each item has the price of a unit, the unit, and  whether the service is turned on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. Variants of one service form a group. The  visible variant holds the others in `innerServices`. If AI is turned off for the portal, the list has no AI  services. To read the services that run on the portal, use `GET api/2.0/portal/payment/activeservices`. To  read one service, use `GET api/2.0/portal/payment/walletservice`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get wallet services
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWalletServices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-wallet-services/
         */
        async getWalletServices(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WalletServiceArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWalletServices(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.getWalletServices']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Ends the paid subscription of the portal and moves the portal to the wallet. First, the call adds the unused  balance of the period to the wallet. If the wallet and the bonus balance fall short, it tops up the wallet from  the payment method. Then it buys the requested admins as a wallet service and spends the bonus first. To read  the credit beforehand, use `GET api/2.0/portal/payment/subscription/balance`. The payer is the user with the  email of the billing customer. Only the payer can call it. Other callers get 403. The call spends money and  cannot be undone. Do not repeat it. It returns `true` if it bought the admins. If the purchase fails, it returns  `false` with 200. The portal then stays on the wallet with the moved money. To buy the admins after that, use  `Add` in `PUT api/2.0/portal/payment/updatewallet`. With a delayed payment method, the wallet and the bonus must  already cover the price. By default, the limit is 10 calls a minute per user. More calls return 429. The call  returns 403 if the installation has no billing service or the customer has no payment method. It returns 404 if  the portal has no billing customer or its paid plan has no subscription. The call returns 400 if `quantity`  names a product other than `adminwallet` or `adminwalletyear`. These are the monthly and the yearly admins  plans. A monthly subscription moves to `adminwallet` only, and a yearly one to `adminwalletyear` only. If  the plan does not have the period of the subscription, the call returns 400. The call also returns 400 for  zero admins or fewer than the portal already has. It also returns 400 if the paid plan is a wallet product.  The call returns 402 if the plan  is a trial or the balance cannot be moved. It also returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. Two errors come after the subscription has ended. If the wallet and  the bonus still fall short after the top-up, the call returns 402. If the wallet balance cannot be read, the  call returns 404.
         * @summary Move the subscription to the wallet
         * @param {QuantityRequestDto} [quantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for moveSubscriptionToWallet operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/move-subscription-to-wallet/
         */
        async moveSubscriptionToWallet(quantityRequestDto?: QuantityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.moveSubscriptionToWallet(quantityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.moveSubscriptionToWallet']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends a message from the portal to the ONLYOFFICE sales team. Use it to ask for a quote, an invoice, or a plan  that cannot be bought online. The team sends the answer to `email`. Requires a DocSpace admin. Other callers  get 403. The call queues an email and changes no plan, quota, or payment. Do not repeat it. Each call sends  the message again. The response has no body. The call returns 400 if `email` is not a valid address or a field  is empty. By default, the limit is 10 calls a minute per user. More calls return 429.
         * @summary Contact the sales team
         * @param {SalesRequestDto} [salesRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendPaymentRequest operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-payment-request/
         */
        async sendPaymentRequest(salesRequestDto?: SalesRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendPaymentRequest(salesRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.sendPaymentRequest']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the same personal spending limit on the AI services for each listed portal user. It replaces the personal  limit that a user already has and turns it on. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call returns 400 if neither `amountValue` nor `quantityValue` is set. If a user in `userIds` does  not exist, the call returns 404. The call changes data. A user listed twice gets one limit. The call returns  400 for an empty list or more than 1000 users. So split a larger group into several calls. Unlike  `PUT api/2.0/portal/payment/servicelimit`, this call sets the whole limit. So a threshold that you leave out  is removed. The period can change. A lifetime limit that stays lifetime keeps its count. Each personal limit  applies instead of the limit for every user. The AI services also check the limit of the portal. You can  repeat the call with the same body. The accounting service can reject a threshold with 400. The call returns  the number of personal limits that it set. To list them, use  `GET api/2.0/portal/payment/servicelimit/participants`.
         * @summary Set the user service limits
         * @param {SetParticipantServiceLimitsRequestDto} [setParticipantServiceLimitsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-participant-service-limits/
         */
        async setParticipantServiceLimits(setParticipantServiceLimitsRequestDto?: SetParticipantServiceLimitsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Int32Wrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setParticipantServiceLimits(setParticipantServiceLimitsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.setParticipantServiceLimits']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Replaces the whole set of AI chat models that are barred on the portal. To bar one more model, send it together  with the models already barred. To lift a restriction, leave the model out. An empty set lifts all restrictions.  First, read the current set from `GET api/2.0/portal/payment/ai-model/restrictions`. Take the model IDs from  `GET api/2.0/portal/payment/ai-prices`. If the portal has no billing customer, the call returns 404. AI tools  must be on, and you turn it on with `POST api/2.0/portal/payment/servicestate`. While AI tools is off, the call  returns 403. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the installation has no  billing service or no AI gateway. The call changes data, and you can repeat it with the same body. The set  applies from the next AI request. The AI gateway applies the new set from the next AI request, also in open  conversations. The call returns the stored set. If `models` is missing or has a null entry, the call returns  400. If the billing service does not answer, the call returns 402. If the AI gateway does not answer or fails,  the call returns 502.
         * @summary Set restricted AI models
         * @param {SetRestrictedAiModelsRequestDto} [setRestrictedAiModelsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRestrictedAiModels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-restricted-ai-models/
         */
        async setRestrictedAiModels(setRestrictedAiModelsRequestDto?: SetRestrictedAiModelsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RestrictedAiModelsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setRestrictedAiModels(setRestrictedAiModelsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.setRestrictedAiModels']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns the automatic top-up of the portal wallet on or off and sets its thresholds. While it is on, the portal  charges the payment method when the balance falls below `minBalance`. The charge brings the balance up to  `upToBalance` in `currency`. If the portal has no billing customer or no wallet balance, the call returns 404.  To create the balance, top up the wallet once with `POST api/2.0/portal/payment/deposit`. The payer is the  portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The body replaces all stored  settings, and an omitted body resets them to the defaults. The call returns 400 if `minBalance` or  `upToBalance` is missing or out of range. It also returns 400 if `upToBalance` is not greater than  `minBalance`. If the wallet has no sub-account in `currency`, the call returns 400 and keeps the stored  settings. The call accepts `lowBalanceThreshold`, `lowBalanceNotified`, and `lastModified` but ignores  them. The call changes data but charges nothing. You can repeat it with the same body. Turning the top-up on  also resets the low-balance warning. The call returns the settings as the portal saved them.
         * @summary Set the auto top-up settings
         * @param {TenantWalletSettingsRequestDto} [tenantWalletSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setTenantWalletSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-wallet-settings/
         */
        async setTenantWalletSettings(tenantWalletSettingsRequestDto?: TenantWalletSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<TenantWalletSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setTenantWalletSettings(tenantWalletSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.setTenantWalletSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stops the `xlsx` monthly usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/monthly/report` can still return the job for a short time. You can repeat  the call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or service usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the monthly usage report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-monthly-usage-report/
         */
        async terminateCustomerMonthlyUsageReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateCustomerMonthlyUsageReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.terminateCustomerMonthlyUsageReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stops the `xlsx` operations report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/operationsreport` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the service  usage or monthly usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the operations report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-operations-report/
         */
        async terminateCustomerOperationsReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateCustomerOperationsReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.terminateCustomerOperationsReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Stops the `xlsx` service usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/report` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or monthly usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the service usage report
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for terminateCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-service-usage-report/
         */
        async terminateCustomerServiceUsageReport(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.terminateCustomerServiceUsageReport(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.terminateCustomerServiceUsageReport']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Charges the payment method of the portal and adds the amount to the portal wallet. The wallet services are  paid from this balance. If the portal has no billing customer, the call returns 404. It also returns 404 if the  billing service did not answer when the customer was read. Nothing is charged then. If the customer has no  payment method, the call returns 403. To attach one, use `GET api/2.0/portal/payment/checkoutsetupurl`. The  payer is the portal user whose email is the email of the billing customer. Only the payer can call it. Other  callers get 403. The call also returns 403 if the installation has no billing service. The call spends money.  Do not repeat it. Each call charges the payment method again. The call returns `true` if the payment provider  accepted the charge, and `false` if it declined it. If the billing service rejects the request, fails, or does not  answer, the call returns 402. If the answer cannot be read, the call returns 500. Then the charge may still have  gone through. After a 402, a 500, or a timeout, check the balance before you repeat the call. With a delayed  payment method, the balance shows the money only after the transfer settles. To find a top-up that is still  open, use `GET api/2.0/portal/payment/deposit/open`. The call returns 400 if `currency`  is not a supported accounting currency or `amount` is out of range. To read the new balance, use  `GET api/2.0/portal/payment/customer/balance`. By default, the limit is 10 calls a minute per user. More calls  return 429.
         * @summary Top up the wallet
         * @param {TopUpDepositRequestDto} [topUpDepositRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for topUpDeposit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/top-up-deposit/
         */
        async topUpDeposit(topUpDepositRequestDto?: TopUpDepositRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.topUpDeposit(topUpDepositRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.topUpDeposit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the number of admins that the paid plan of the portal covers. The payment provider bills the  difference to the payment method on file. The portal needs a plan bought with  `PUT api/2.0/portal/payment/url`. If the portal has no billing customer, the call returns 404. The payer is  the portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call spends money. If the  provider accepted the change, a repeated call with the same quantity returns 400. The call returns `true` if  the provider accepted the change. It returns `false` if the provider declined it, or if the call failed or  timed out. After a failure the change may still be applied, so check the plan before you repeat the call. On  a priced plan, `quantity` must name the current plan from `GET api/2.0/portal/payment/quota`. The call  returns 400 for more than one product, another plan, or a wallet service. It returns 402 if the portal  already exceeds a limit of the plan in the new quantity. By default, the limit is 10 calls a minute per user.  More calls return 429. To buy wallet services, use `PUT api/2.0/portal/payment/updatewallet`.
         * @summary Change the subscription quantity
         * @param {QuantityRequestDto} [quantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updatePayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-payment/
         */
        async updatePayment(quantityRequestDto?: QuantityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updatePayment(quantityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.updatePayment']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the thresholds of a spending limit on the AI services, or turns it off and on with `enabled`. If the  portal has no billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The call changes data, but only in the fields that  you send. An omitted threshold keeps its value, so you cannot remove a threshold here. To remove one, delete the  limit with `DELETE api/2.0/portal/payment/servicelimit/{id}`. Then create it again with `POST  api/2.0/portal/payment/servicelimit`. This is also the way to change the scope or the user. `PUT  api/2.0/portal/payment/servicelimit/participants` can change the period of a personal limit. A turned-off limit  stops restricting the AI services immediately. A new threshold applies from the next AI operation. If it is  below the spending, the AI services stop until the period ends. You can repeat the call with the same body. The  call returns 404 if the portal has no AI service limit with this ID. The accounting service can reject a  threshold with 400. An example is a quantity for services with different units.
         * @summary Update a service limit
         * @param {UpdateServiceLimitRequestDto} [updateServiceLimitRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-service-limit/
         */
        async updateServiceLimit(updateServiceLimitRequestDto?: UpdateServiceLimitRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ServiceLimitWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateServiceLimit(updateServiceLimitRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.updateServiceLimit']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Buys units of a wallet service, or schedules the quantity of the service for the next period. The mode comes  from `productQuantityType`. With `Add`, the call buys the units immediately and pays for them from the portal  wallet. With `Set`, the call charges nothing and changes the quantity from the next period. With `Set`, an  empty quantity cancels a change that was scheduled earlier. With a zero quantity, the portal does not renew the  service at the next period. The call returns 400 for `Renew` and `Sub`. If the portal has no billing customer,  the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. An `Add` call spends money. Do not repeat an `Add` call. Each call buys  the units again. You can repeat a `Set` call with the same body. With `Add`, the call needs a wallet  sub-account or a bonus in the accounting currency. A bonus counts only until it ends. Without either, the call  returns 404. A wallet that was never topped up has no sub-account. If the bonus cannot be read, the call goes  on. If the wallet balance cannot be read, the call returns 404. The wallet money and the bonus balance together must cover the price. The bonus is spent first. If the  billing service declines the purchase, fails, or cannot be reached, the call returns 402. The call returns 402  for an add-on if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows.  A trial plan passes this check. The call returns 400  if the quantity is below the minimum of the service. By default, the minimum is 100 units for disk storage and  10 for Docs Connect Dev Pack. With `Add`, the minimum for admins is the number  of admins the portal already has. With `Add`, the call checks the minimum only while the portal does not have  the service yet. With `Add`, an empty or zero quantity also returns 400. The admins plan has two products,  the monthly `adminwallet` and the yearly `adminwalletyear`. With `Add`, a request for one returns 400 while  the portal has the other. A plan whose period has ended does not count. For this check, the call asks the  billing service for the current plans. If the billing service answers that request with an error or cannot  be reached, the call returns 402. The call buys nothing then. If  another purchase of an admins plan is still running for the portal, the call returns 409. It buys nothing  then, so you can repeat it. While Docs Connect is active, a  request for Docs Connect Dev Pack returns 400. To move to Docs Connect Dev Pack, use  `POST api/2.0/settings/docscloud/switchtodevpack`. While Docs Connect Dev Pack is active, `Set` with Docs  Connect schedules the return to it. The return happens at the next period and needs a quantity above zero. In  this case, `Add` with Docs Connect returns 400. With `Add`, the call returns `true`. With `Set`, it returns  `true`, or `false` if the portal does not have the service or cannot save the change. By default, the limit  is 10 calls a minute per user. More calls return 429. To get the price first, use  `PUT api/2.0/portal/payment/calculatewallet`.
         * @summary Change a wallet service quantity
         * @param {WalletQuantityRequestDto} [walletQuantityRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateWalletPayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-wallet-payment/
         */
        async updateWalletPayment(walletQuantityRequestDto?: WalletQuantityRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BooleanWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateWalletPayment(walletQuantityRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PaymentApi.updateWalletPayment']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PaymentApi - factory interface
 * @export
 */
export const PaymentApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PaymentApiFp(configuration)
    return {
        /**
         * Redeems a promo code for the portal and credits its bonus money to the bonus balance. Requires the payer of the  portal, whatever the payer\'s role. The payer is the portal user whose email is the email of the billing customer.  Other callers get 403, including the owner and DocSpace admins who do not pay. The call also returns 403 if the  installation has no billing service. The call returns 404 if billing does not know the portal as a customer or  does not answer. The billing customer needs a payment method set that has not expired.  Without one, the call returns 402 with the message `payment_method_required`. To attach one, use `GET  api/2.0/portal/payment/checkoutsetupurl`. The call changes data. A repeated call returns 400 if the billing  service does not accept the same code twice. If the billing service refuses the code, the call returns 400 and  credits nothing. The error message is then the billing reason code, such as `promo_not_found` or `promo_expired`.  The call removes spaces around `promoCode`, then returns 400 if it is empty or too long. The answer says whether  the bonus is credited already (`status` Completed) or later (Pending). To see the bonus, use `GET  api/2.0/portal/payment/customer/goodwill`. A pending bonus appears there later. If the billing service cannot be  reached or fails while it redeems the code, the call returns 402. After 402 or another server error, the bonus  may be credited all the same. So read the bonus balance before you try the same code again. By default, the limit  is 10 calls a minute per user. More calls return 429.
         * @summary Redeem a promo code
         * @param {PaymentApiApplyPromoCodeRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for applyPromoCode operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/apply-promo-code/
         * @throws {RequiredError}
         */
        applyPromoCode(requestParameters: PaymentApiApplyPromoCodeRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PromoCodeWrapper> {
            return localVarFp.applyPromoCode(requestParameters.applyPromoCodeRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the price of a wallet service purchase without making it. Use it to show the amount before the user  confirms the purchase. The call returns 400 if `productQuantityType` is not `Add` or the quantity is not above  zero. It also returns 400 if the product is not a wallet service. The call returns 404 without a billing  customer. The call needs a wallet sub-account or a bonus in the accounting currency. A bonus counts only until it  ends. Without either, the call returns 404. If the bonus cannot be read, the call goes on. If the wallet  balance cannot be read, the call returns 404, also for up to 10 minutes after that. Requires a DocSpace  admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The call is read-only and buys  nothing, so you can repeat it. To make the purchase, use `PUT api/2.0/portal/payment/updatewallet`. The price  is for the moment of the call and is not reserved. So it can change before the purchase. If the billing  service fails, the call returns 200 with an empty body.
         * @summary Calculate the wallet payment amount
         * @param {PaymentApiCalculateWalletPaymentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for calculateWalletPayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/calculate-wallet-payment/
         * @throws {RequiredError}
         */
        calculateWalletPayment(requestParameters: PaymentApiCalculateWalletPaymentRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<PaymentCalculationWrapper> {
            return localVarFp.calculateWalletPayment(requestParameters.walletQuantityRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns one wallet service on or off for the portal. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. AI tools must be on before you turn on AI search. If it is not, the call returns 403. Turning  off AI tools also turns off AI search. If AI is turned off for the portal, turning on an AI service  returns 403. The call changes data, and you can repeat it with the same body. The call returns all wallet services  that are on after the change. If `service` is not a wallet service, the call returns 400. Turning a service on  does not buy it. To buy units, use `PUT api/2.0/portal/payment/updatewallet`.
         * @summary Switch a wallet service
         * @param {PaymentApiChangeTenantWalletServiceStateRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeTenantWalletServiceState operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-tenant-wallet-service-state/
         * @throws {RequiredError}
         */
        changeTenantWalletServiceState(requestParameters: PaymentApiChangeTenantWalletServiceStateRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TenantWalletServiceSettingsWrapper> {
            return localVarFp.changeTenantWalletServiceState(requestParameters.changeWalletServiceStateRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that builds the wallet spending per calendar month as an `xlsx` file. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The call queues the job and returns it. The file is  not ready when the response arrives. The body takes only the period, `startDate` and `endDate`. An empty body  covers the time from the creation of the portal until now. The call cuts the months in the portal time zone,  as `GET api/2.0/portal/payment/customer/usage/monthly` does. Repeat  `GET api/2.0/portal/payment/customer/usage/monthly/report` until `isCompleted` is true. Then take the file  from `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller.  The file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/monthly/report`.  If the build fails, the job ends with `error` filled in. The body has no service filter. For a report per  service, use `POST api/2.0/portal/payment/customer/usage/report`.
         * @summary Start the monthly usage report
         * @param {PaymentApiCreateCustomerMonthlyUsageReportRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-monthly-usage-report/
         * @throws {RequiredError}
         */
        createCustomerMonthlyUsageReport(requestParameters: PaymentApiCreateCustomerMonthlyUsageReportRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.createCustomerMonthlyUsageReport(requestParameters.customerMonthlyUsageReportRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that builds the history of the wallet movements as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/operations`. An empty  body covers the time from the creation of the portal until now. If `serviceName` has a name that the  installation does not sell, the call returns 404. The file marks the AI services paid with the portal\'s own  provider keys, `ai-tools-byok` and `ai-search-byok`, as BYOK. A file built with a name in `serviceName` has  the debit columns and no credit columns. Top-ups and bonus credits are not movements of a service. To see  them, build the file without `serviceName`. Repeat  `GET api/2.0/portal/payment/customer/operationsreport` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/operationsreport`. If the  build fails, the job ends with `error` filled in.
         * @summary Start the operations report
         * @param {PaymentApiCreateCustomerOperationsReportRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-operations-report/
         * @throws {RequiredError}
         */
        createCustomerOperationsReport(requestParameters: PaymentApiCreateCustomerOperationsReportRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.createCustomerOperationsReport(requestParameters.customerOperationsReportRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts a job that builds the usage of the wallet services as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/usage`, except  `mergeByok`. An empty body covers the time from the creation of the portal until now. If `serviceName` has a  name that the installation does not sell, the call returns 404. In the file, `ai-tools-byok` and  `ai-search-byok`, paid with the portal\'s own provider keys, stay separate totals marked BYOK. Repeat  `GET api/2.0/portal/payment/customer/usage/report` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/report`. If the  build fails, the job ends with `error` filled in. This report does not affect the operations report. To get  the history of the movements, use `POST api/2.0/portal/payment/customer/operationsreport`.
         * @summary Start the service usage report
         * @param {PaymentApiCreateCustomerServiceUsageReportRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-customer-service-usage-report/
         * @throws {RequiredError}
         */
        createCustomerServiceUsageReport(requestParameters: PaymentApiCreateCustomerServiceUsageReportRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.createCustomerServiceUsageReport(requestParameters.customerServiceUsageReportRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Creates a spending limit on the AI services, which are AI tools and AI search together. The `scope` field sets  whom the limit applies to. The scope `Total` is for the portal as a whole, and `Global` is for every user  separately. The scope `Custom` is for the user in `userId`. Only `Custom` takes `userId`, and other cases return  400. A personal limit applies to its user instead of the limit for every user. The AI services also check the  limit of the portal. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call changes  data. The call returns 400 if neither `amountValue` nor `quantityValue` is set. With both, the AI services stop  when either is reached. The accounting service can also reject a threshold with 400. An example is a quantity  for services with different units. If the user does not exist, the call returns 404. A second limit of the same  scope or for the same user returns 409. So a repeated call returns 409. To change a limit, use `PUT  api/2.0/portal/payment/servicelimit`. The update call cannot change the scope, the user, or the period later.
         * @summary Create a service limit
         * @param {PaymentApiCreateServiceLimitRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-service-limit/
         * @throws {RequiredError}
         */
        createServiceLimit(requestParameters: PaymentApiCreateServiceLimitRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ServiceLimitWrapper> {
            return localVarFp.createServiceLimit(requestParameters.createServiceLimitRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes one spending limit on the AI services. This can be the limit of the portal, the limit for every user,  or a personal limit. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call cannot  be undone. To keep the settings of a limit, turn it off with `PUT api/2.0/portal/payment/servicelimit`  instead. To get a deleted limit back, create a new one with `POST api/2.0/portal/payment/servicelimit`. After  a personal limit is deleted, the limit for every user applies to that user. The call returns 404 if the portal  has no AI service limit with this ID. A repeated call returns 404. The response has no body. If `id` is zero  or negative, the call returns 400.
         * @summary Delete a service limit
         * @param {PaymentApiDeleteServiceLimitRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-service-limit/
         * @throws {RequiredError}
         */
        deleteServiceLimit(requestParameters: PaymentApiDeleteServiceLimitRequest, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.deleteServiceLimit(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns off every personal spending limit on the AI services. Each user then falls back to the limit for every  user, if it is set. The limit of the portal and the limit for every user do not change. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The turned-off limits stop restricting their users  immediately. The portal keeps them, so you can turn each one back on with  `PUT api/2.0/portal/payment/servicelimit`. The call changes data, and a repeated call turns off nothing more.  The call returns the number of limits that it turned off, or 0 if none was in force. To turn off the limit of  one user, use `PUT api/2.0/portal/payment/servicelimit` with `enabled` set to false.
         * @summary Disable the user service limits
         * @param {*} [options] Override http request option.
         * REST API Reference for disableParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/disable-participant-service-limits/
         * @throws {RequiredError}
         */
        disableParticipantServiceLimits(options?: RawAxiosRequestConfig): AxiosPromise<Int32Wrapper> {
            return localVarFp.disableParticipantServiceLimits(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the price list of one wallet service as the accounting service keeps it. Requires a DocSpace admin.  Other callers get 403. It also returns 403 if the installation has no billing or accounting service. The call  is read-only. By default, the list also has retired prices and prices that have not started yet. With  `active=true`, the list has only the prices in force now. A service without prices returns an empty list. The  amounts are in the currency of the service, which the records do not name. The installation caches the list  for all portals for up to an hour. So a change in the accounting service can take an hour to appear. To read  the current prices that the customer sees, use `GET api/2.0/portal/payment/quotas`. If `serviceName` is too  long, the call returns 400. If the accounting service knows no service with this name, the call returns 404. If  it does not answer or fails, the call returns 502.
         * @summary Get the service prices from the accounting service
         * @param {PaymentApiGetAccountingServicePricesRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getAccountingServicePrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-accounting-service-prices/
         * @throws {RequiredError}
         */
        getAccountingServicePrices(requestParameters: PaymentApiGetAccountingServicePricesRequest, options?: RawAxiosRequestConfig): AxiosPromise<ServicePriceArrayWrapper> {
            return localVarFp.getAccountingServicePrices(requestParameters.serviceName, requestParameters.active, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the wallet services that run on the portal now. The list has the active add-ons of the plan and the  services that an admin turned on by hand. It also has the Docs Connect trial, which the wallet does not pay  for. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The portal does not need a billing customer. The call is read-only. A subscription service  can have its limit and its usage. For Docs Connect, these are the editor seats and the active editors. For  disk storage, these are the bought units and the used units. An item without a limit is a service whose usage  is not counted this way. The call returns 400 if the Docs Connect service does not know the active Docs  Connect subscription. To read all services that the portal can buy, use  `GET api/2.0/portal/payment/walletservices`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get the active wallet services
         * @param {*} [options] Override http request option.
         * REST API Reference for getActiveServices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-active-services/
         * @throws {RequiredError}
         */
        getActiveServices(options?: RawAxiosRequestConfig): AxiosPromise<ActiveServiceArrayWrapper> {
            return localVarFp.getActiveServices(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the prices of the AI features that the portal pays for from its wallet. The list covers chat models,  embedding models, image models, and web search providers. Requires a DocSpace admin. Other callers get 403. It  also returns 403 if the installation has no billing service or no AI gateway. The call is read-only. Token  prices are per million tokens, and all prices are in the `currency` of the answer. Each entry has the model ID  that the AI operations take. The list does not show what the portal spent. To read the spending, use  `GET api/2.0/portal/payment/customer/usage`. To read the models that the portal bars, use  `GET api/2.0/portal/payment/ai-model/restrictions`. If the billing service has no customer for the portal or  does not answer, the call returns 402. If the AI gateway does not answer or fails, the call returns 502.
         * @summary Get AI model prices
         * @param {*} [options] Override http request option.
         * REST API Reference for getAiPrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-ai-prices/
         * @throws {RequiredError}
         */
        getAiPrices(options?: RawAxiosRequestConfig): AxiosPromise<AiPricesWrapper> {
            return localVarFp.getAiPrices(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the URL of the hosted page that attaches a payment method to the billing account of the portal. Use it  before a wallet top-up or an automatic top-up. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The payer is the portal user whose email is the email  of the billing customer. If the portal has a billing customer with an email, only the payer can call it. Other  admins get 403. If the portal already has a payment method, the call returns an empty result. The call is  read-only. The payment provider stores the payment method when the user completes the page. After this,  `GET api/2.0/portal/payment/customerinfo` reports the method as set. The URL carries the email of the caller  and the language of the request. It also carries a currency that the call picks from the IP address of the  caller. The page redirects to `successUrl` or `backUrl` when the user finishes or cancels. If `backUrl` or  `successUrl` is missing, invalid, or too long, the call returns 400. The page buys nothing. To buy a plan, use  `PUT api/2.0/portal/payment/url`.
         * @summary Get the checkout setup page URL
         * @param {PaymentApiGetCheckoutSetupUrlRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCheckoutSetupUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-checkout-setup-url/
         * @throws {RequiredError}
         */
        getCheckoutSetupUrl(requestParameters: PaymentApiGetCheckoutSetupUrlRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getCheckoutSetupUrl(requestParameters.backUrl, requestParameters.successUrl, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the money in the portal wallet as the accounting service has it. The answer has a sub-account with its  amount for each currency and the last credit movement. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns an empty result. The call is read-only. The wallet services spend this balance, and `POST  api/2.0/portal/payment/deposit` adds to it. The bonus money is not in this balance: to read it, use `GET  api/2.0/portal/payment/customer/goodwill`. To list the movements, use `GET  api/2.0/portal/payment/customer/operations`. Each call reads the balance from the accounting service, so it is  current right after a top-up too. Only a failed read is cached. A read fails if the service cannot be reached,  answers with an error, or does not know the portal. Then the call returns an empty result for 10 minutes. Use  `refresh=true` to read it again immediately.
         * @summary Get the customer balance
         * @param {PaymentApiGetCustomerBalanceRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerBalance operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-balance/
         * @throws {RequiredError}
         */
        getCustomerBalance(requestParameters: PaymentApiGetCustomerBalanceRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BalanceWrapper> {
            return localVarFp.getCustomerBalance(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a page of the top-ups of the portal wallet. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The caller does not have to be the payer. The  call is read-only. The call returns an empty result if the portal has no billing customer or no wallet yet. The  result is also empty if the billing service did not answer when the customer was read. The  filters `status`, `initiator`, and `metadata` are optional. A top-up must match all of them and the period.  The call skips a `metadata` pair whose value is empty or blank. If nothing matches, `collection` is empty. By  default, `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. The call returns 400 if `offset` or `limit` is out of range. If the accounting service rejects  the request or does not answer, the call returns 402. If its answer cannot be read, the call returns 500. A later  retry may succeed. A top-up with `hasInvoice`  true has an invoice. To open it, use `GET api/2.0/portal/payment/customer/deposits/{id}/invoice`. To get the  full history with charges and refunds, use `GET api/2.0/portal/payment/customer/operations`.
         * @summary Get the wallet top-ups
         * @param {PaymentApiGetCustomerDepositsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerDeposits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-deposits/
         * @throws {RequiredError}
         */
        getCustomerDeposits(requestParameters: PaymentApiGetCustomerDepositsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<DepositReportWrapper> {
            return localVarFp.getCustomerDeposits(requestParameters.startDate, requestParameters.endDate, requestParameters.status, requestParameters.initiator, requestParameters.metadata, requestParameters.offset, requestParameters.limit, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the bonus balance of the portal, which the accounting service keeps apart from the wallet. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The  call is read-only. Each call reads the balance from the accounting service, so a new bonus shows up immediately.  The account part has a sub-account with its amount for each currency. That amount may still include a credit  that has ended, until the accounting service writes it off. A purchase counts only the rest of the credits in  `lots` that have not ended, up to that amount. If the portal has no billing customer, the  call returns an empty result. It also returns an empty result if the accounting service cannot be read. So treat  an empty result as nothing to show, not as zero. To read the money paid into the wallet, use `GET api/2.0/portal/payment/customer/balance`.
         * @summary Get the bonus balance
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerGoodwill operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-goodwill/
         * @throws {RequiredError}
         */
        getCustomerGoodwill(options?: RawAxiosRequestConfig): AxiosPromise<GoodwillBalanceWrapper> {
            return localVarFp.getCustomerGoodwill(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the billing customer of the portal. It has the billing email, whether a payment method is stored, and  the payer. The payer is the portal user whose email is the billing email. Requires a DocSpace admin. Other  callers get 403. The call is read-only. The call returns an empty result if the installation has no billing  service. It also returns an empty result if the portal has no billing customer. If no portal user has the  billing email, `payer` is empty. Then nobody can call the operations that only the payer can call. By default,  the call reads the customer from the cache. With `refresh=true`, it reads the customer from the billing  provider. Use it right after a payment method is attached.
         * @summary Get the customer information
         * @param {PaymentApiGetCustomerInfoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-info/
         * @throws {RequiredError}
         */
        getCustomerInfo(requestParameters: PaymentApiGetCustomerInfoRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<CustomerInfoWrapper> {
            return localVarFp.getCustomerInfo(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the spending of the portal wallet, added up per calendar month. Use it to draw a spending chart.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. If the portal has no billing customer, the call returns an empty result. The call is read-only. The  call cuts the months in the portal time zone. Months without spending are not listed. To list the movements of  a month, use `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/monthly/report`.
         * @summary Get the customer monthly usage
         * @param {PaymentApiGetCustomerMonthlyUsageRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerMonthlyUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-monthly-usage/
         * @throws {RequiredError}
         */
        getCustomerMonthlyUsage(requestParameters: PaymentApiGetCustomerMonthlyUsageRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<CustomerMonthlyUsageArrayWrapper> {
            return localVarFp.getCustomerMonthlyUsage(requestParameters.startDate, requestParameters.endDate, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the `xlsx` monthly usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/monthly/report`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the monthly usage report of the caller, not the  operations or service usage reports. An empty result means that the caller has no monthly usage report. Either  none was started, or the job was stopped or removed. Starting a new report removes the completed job. So read  the file link from the first answer with `isCompleted` true.
         * @summary Get the monthly usage report status
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-monthly-usage-report/
         * @throws {RequiredError}
         */
        getCustomerMonthlyUsageReport(options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.getCustomerMonthlyUsageReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a page of the money movements of the portal wallet and its bonus balance. The movements are top-ups,  service charges, refunds, corrections, bonus credits, and bonus expirations. A movement keeps its whole amount  in `credit` or `debit`, and `sources` gives the part on the bonus. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. If the portal has no billing customer, the call returns an empty result.  The call is read-only. All filters are optional. If `serviceName` has a name that the installation does not  sell, the call returns 404. If neither `credit` nor `debit` is set, the list has both directions. AI usage  paid with the portal\'s own provider keys has the service names `ai-tools-byok` and `ai-search-byok`. The  `serviceName` filter accepts them. Such a movement looks like its AI service, with `byok` set. By default,  `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. To get the same data as a file, use `POST api/2.0/portal/payment/customer/operationsreport`. To  get the totals per service, use `GET api/2.0/portal/payment/customer/usage`.
         * @summary Get the wallet operations
         * @param {PaymentApiGetCustomerOperationsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerOperations operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-operations/
         * @throws {RequiredError}
         */
        getCustomerOperations(requestParameters: PaymentApiGetCustomerOperationsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ReportWrapper> {
            return localVarFp.getCustomerOperations(requestParameters.offset, requestParameters.limit, requestParameters.serviceName, requestParameters.startDate, requestParameters.endDate, requestParameters.participantName, requestParameters.credit, requestParameters.debit, requestParameters.type, requestParameters.status, requestParameters.orderBy, requestParameters.orderType, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the `xlsx` operations report that the caller started with  `POST api/2.0/portal/payment/customer/operationsreport`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the operations report of the caller, not the service  usage or monthly usage reports. An empty result means that the caller has no operations report. Either none  was started, or the job was stopped or removed. Starting a new report removes the completed job. So read the  file link from the first answer with `isCompleted` true.
         * @summary Get the operations report status
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-operations-report/
         * @throws {RequiredError}
         */
        getCustomerOperationsReport(options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.getCustomerOperationsReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the consumption and the cost of each wallet service of the portal, added up per service. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  If the portal has no billing customer, the call returns an empty result. The call is read-only. All filters  are optional. The call skips a `metadata` pair whose value is empty or blank. If `serviceName` has a name that  the installation does not sell, the call returns 404. The amounts use the unit of each service. For AI tools,  the unit is tokens, not AI credits. AI usage paid with the  portal\'s own provider keys has totals of its own, `ai-tools-byok` and `ai-search-byok`. They have the title of  their AI service and `byok` set, and `serviceName` accepts these names. With `mergeByok=true`, the call adds  them to the totals of their AI services. To list the charges behind the totals, use  `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/report`.
         * @summary Get the customer service usage
         * @param {PaymentApiGetCustomerServiceUsageRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerServiceUsage operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-service-usage/
         * @throws {RequiredError}
         */
        getCustomerServiceUsage(requestParameters: PaymentApiGetCustomerServiceUsageRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<CustomerServiceUsageReportWrapper> {
            return localVarFp.getCustomerServiceUsage(requestParameters.serviceName, requestParameters.participantName, requestParameters.status, requestParameters.startDate, requestParameters.endDate, requestParameters.metadata, requestParameters.offset, requestParameters.limit, requestParameters.orderBy, requestParameters.orderType, requestParameters.mergeByok, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the state of the `xlsx` service usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/report`. This is the call to poll. Repeat it until `isCompleted`  is true. While the build runs, `percentage` shows its progress. When the file is ready, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of the caller. If  the build fails, `error` is filled in. If the portal has no billing customer, the call returns 404. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  The call is read-only. It returns only the service usage report of the caller, not the operations or monthly  usage reports. An empty result means that the caller has no service usage report. Either none was started, or  the job was stopped or removed. Starting a new report removes the completed job. So read the file link from  the first answer with `isCompleted` true.
         * @summary Get the service usage report status
         * @param {*} [options] Override http request option.
         * REST API Reference for getCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-customer-service-usage-report/
         * @throws {RequiredError}
         */
        getCustomerServiceUsageReport(options?: RawAxiosRequestConfig): AxiosPromise<DocumentBuilderTaskWrapper> {
            return localVarFp.getCustomerServiceUsageReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the address of the invoice page for one top-up of the portal wallet. The address is absolute and leads  to the billing provider. A top-up has an invoice only if `hasInvoice` is true. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The caller does  not have to be the payer. The call is read-only. Do not store the address. Request it right before the user  opens the invoice. The call returns 404 for an unknown top-up, a top-up without an invoice, or no billing  customer. If the billing or accounting service rejects the request or does not answer, the call returns 402. A  later retry may succeed.
         * @summary Get the top-up invoice
         * @param {PaymentApiGetDepositInvoiceRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getDepositInvoice operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-deposit-invoice/
         * @throws {RequiredError}
         */
        getDepositInvoice(requestParameters: PaymentApiGetDepositInvoiceRequest, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getDepositInvoice(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the spending limit on the AI services for every user. It applies to each user separately, if the user  has no personal limit in force. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call is read-only. The answer has no spending, since each user has  their own. To read the spending of each user, use `GET api/2.0/portal/payment/servicelimit/participants`. The  `periodEnd` field shows when the current period ends for everyone, and is null for a lifetime limit. If the  limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Global`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
         * @summary Get the global service limit
         * @param {*} [options] Override http request option.
         * REST API Reference for getGlobalServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-global-service-limit/
         * @throws {RequiredError}
         */
        getGlobalServiceLimit(options?: RawAxiosRequestConfig): AxiosPromise<ServiceLimitWrapper> {
            return localVarFp.getGlobalServiceLimit(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether the portal wallet has a top-up that is not finished yet. Call it before the payer tops up the  wallet, to warn about an earlier top-up. It returns those top-ups in `deposits`, oldest first, each with its  amount before tax. The list is empty when no top-up is open. Only the payer can call it. Other callers get 403.  The payer is the portal user whose email is the email of the billing customer. The call also returns 403 if the  installation has no billing service. The call is read-only. It asks the billing service on every call, so the  answer is current. The call blocks nothing. A top-up with `POST api/2.0/portal/payment/deposit` works whatever this call returns. The call  returns 404 if the portal has no billing customer. It also returns 404 if the billing service did not answer  when the customer was read. If the billing service cannot check the top-ups, the call returns 402. It also  returns 402 for a top-up status this version does not know. A later retry may succeed. By default, the limit is  10 calls a minute per user. More calls return 429.
         * @summary Get the open top-up status
         * @param {*} [options] Override http request option.
         * REST API Reference for getOpenDeposit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-open-deposit/
         * @throws {RequiredError}
         */
        getOpenDeposit(options?: RawAxiosRequestConfig): AxiosPromise<OpenDepositWrapper> {
            return localVarFp.getOpenDeposit(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns a page of the spending limits on the AI services that apply to the portal users. Each item has what  the user spent in the current period and what is left. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns 404. The call is read-only. If the portal has no limits, the page is empty. A personal limit wins  over the limit for every user. An item with the scope `Custom` is a personal limit. An item with the scope  `Global` is the limit for every user. Its ID repeats for each user that it applies to. The list has no  turned-off limits. A user who has not used the AI services yet can be missing. By default, `offset` is 0 and  `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and `currentPage`. By default,  the newest limits come first. The call returns 400 if `offset`, `limit`, `orderBy`, or `orderType` is out of  range.
         * @summary Get the user service limits
         * @param {PaymentApiGetParticipantServiceLimitsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-participant-service-limits/
         * @throws {RequiredError}
         */
        getParticipantServiceLimits(requestParameters: PaymentApiGetParticipantServiceLimitsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ServiceLimitReportWrapper> {
            return localVarFp.getParticipantServiceLimits(requestParameters.offset, requestParameters.limit, requestParameters.orderBy, requestParameters.orderType, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the address of the portal page where the payer manages the billing account. The page shows the payment  method, the invoices, and the receipts. The address is relative to the portal root. The call adds `backUrl` to  the address as a query parameter. If the portal has no billing customer, the call returns an empty result to  any caller. The payer is the portal user whose email is the email of the billing customer. Otherwise, only the  payer or the portal owner can call it. Other callers get 403. The call also returns 403 if the installation  has no billing service. The call is read-only. If `backUrl` is not a valid URL or is too long, the call  returns 400. The page buys nothing. To buy a plan, use `PUT api/2.0/portal/payment/url`. To attach a payment  method, use `GET api/2.0/portal/payment/checkoutsetupurl`.
         * @summary Get the billing account page
         * @param {PaymentApiGetPaymentAccountRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPaymentAccount operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-account/
         * @throws {RequiredError}
         */
        getPaymentAccount(requestParameters: PaymentApiGetPaymentAccountRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getPaymentAccount(requestParameters.backUrl, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the currencies of the plan prices for the portal. The first item is always the default currency, USD.  The second item, if any, is the currency of the region of the request. The call finds that region from the IP  address of the caller or the language of the portal owner. If no product has a price in the currency of that  region, the list has only the first item. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call is read-only. The wallet uses other currencies, the  accounting currencies. To read them with the balance, use `GET api/2.0/portal/payment/customer/balance`.
         * @summary Get the billing currencies
         * @param {*} [options] Override http request option.
         * REST API Reference for getPaymentCurrencies operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-currencies/
         * @throws {RequiredError}
         */
        getPaymentCurrencies(options?: RawAxiosRequestConfig): AxiosPromise<CurrenciesArrayWrapper> {
            return localVarFp.getPaymentCurrencies(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the quotas that the portal can buy: the paid plans and the wallet services. Each quota has its price,  features, and limits, so you can build a pricing page from the list. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  list has only the visible quotas, the newest first. The filters `wallet` and `additional` narrow the list, and  an omitted filter keeps both kinds. If the portal is on a non-profit quota, `additional=false` returns only  that quota. The list does not mark the current quota of the portal. To read it, use  `GET api/2.0/portal/payment/quota`.
         * @summary Get the purchasable quotas
         * @param {PaymentApiGetPaymentQuotasRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPaymentQuotas operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-quotas/
         * @throws {RequiredError}
         */
        getPaymentQuotas(requestParameters: PaymentApiGetPaymentQuotasRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<QuotaArrayWrapper> {
            return localVarFp.getPaymentQuotas(requestParameters.wallet, requestParameters.additional, options).then((request) => request(axios, basePath));
        },
        /**
         * Starts the purchase of a monthly paid plan for the portal and returns the URL of the hosted checkout page.  Nothing is bought until the buyer completes that page. The plan becomes active after the payment provider  confirms the payment. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the  installation has no billing service. The call itself is read-only, so you can repeat it. If the portal already  has a paid plan, the call returns an empty result. If the billing service fails, the call also returns an empty  result. Repeated calls then return it for up to 10 minutes. To change a paid plan, use  `PUT api/2.0/portal/payment/update`. The URL carries the email of the caller and the language of the request.  It also carries a currency that the call picks from the IP address of the caller. The page redirects to  `successUrl` or `backUrl` when the buyer finishes or cancels. Take a monthly plan for `quantity` from  `GET api/2.0/portal/payment/quotas`. The call returns 400 if `quantity` holds more than one product or a  quantity of zero or less. It also returns 400 for a yearly plan or a wallet service. To buy wallet services,  use `PUT api/2.0/portal/payment/updatewallet`. The call returns 402 if the portal already exceeds a limit of  the requested plan. These limits cover admins, users, rooms, AI agents, and storage.
         * @summary Get the payment page URL
         * @param {PaymentApiGetPaymentUrlRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getPaymentUrl operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-payment-url/
         * @throws {RequiredError}
         */
        getPaymentUrl(requestParameters: PaymentApiGetPaymentUrlRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.getPaymentUrl(requestParameters.paymentUrlRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the price of one unit of each product that the portal can buy. The keys are the product names that  `quantity` takes in the purchase operations. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call is read-only. All prices are in one currency,  which the call picks from the IP address of the caller. If no product has a price in that currency, the call  uses EUR in Europe and USD elsewhere. A product without a price in the chosen currency has the price 0. So 0  means that the product has no price, not that it is free. To read the currencies of the portal, use  `GET api/2.0/portal/payment/currencies`. To read the current plan with its limits and usage, use  `GET api/2.0/portal/payment/quota`.
         * @summary Get the product prices
         * @param {*} [options] Override http request option.
         * REST API Reference for getPortalPrices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-portal-prices/
         * @throws {RequiredError}
         */
        getPortalPrices(options?: RawAxiosRequestConfig): AxiosPromise<GetPortalPrices200Response> {
            return localVarFp.getPortalPrices(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the quota of the portal, paid or free, with the limits of its features and their usage. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. By default, the call reads the plan  from the cache. With `refresh=true`, it reads the plan from the billing service, so use it right after a  purchase. The answer depends on the user type of the caller. A DocSpace admin or the portal owner gets the  price, the due date, and all features. A room admin gets only the `manager`, `room`, `total_size`, and  `statistic` features. A user gets only the `total_size` feature. For a room admin and a user, `price` is an  empty object and `dueDate` is missing. If the plan has the `statistic` feature or the installation is  standalone, every caller gets `usersQuota`, `roomsQuota`, `aiAgentsQuota`, and `tenantCustomQuota`. To read the  quotas that the portal can buy, use `GET api/2.0/portal/payment/quotas`.
         * @summary Get the current plan and limits
         * @param {PaymentApiGetQuotaPaymentInformationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getQuotaPaymentInformation operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-quota-payment-information/
         * @throws {RequiredError}
         */
        getQuotaPaymentInformation(requestParameters: PaymentApiGetQuotaPaymentInformationRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<QuotaWrapper> {
            return localVarFp.getQuotaPaymentInformation(requestParameters.refresh, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the AI chat models that no user of the portal can pick. Requires a DocSpace admin. Other callers  get 403. The call is read-only. If the installation has no billing service or AI tools is off, the call returns an  empty set. That answer looks the same as a portal without restrictions. An empty `models` means that every  model of `GET api/2.0/portal/payment/ai-prices` is allowed. The call returns 402 if AI tools is on but the  billing service has no customer or fails. To replace the set, use  `PUT api/2.0/portal/payment/ai-model/restrictions`. If the AI gateway does not answer or fails, the call returns  502.
         * @summary Get restricted AI models
         * @param {*} [options] Override http request option.
         * REST API Reference for getRestrictedAiModels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-restricted-ai-models/
         * @throws {RequiredError}
         */
        getRestrictedAiModels(options?: RawAxiosRequestConfig): AxiosPromise<RestrictedAiModelsWrapper> {
            return localVarFp.getRestrictedAiModels(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one spending limit on the AI services of the portal by its ID. A limit applies to the portal as a  whole, to every user, or to one user. Requires a DocSpace admin. Other callers get 403. The call also returns  403 if the installation has no billing service. The call is read-only. The answer has the scope, thresholds,  period, and state of the limit, but no spending. To read the spending of the portal, use  `GET api/2.0/portal/payment/servicelimit/total`. To read the spending of each user, use  `GET api/2.0/portal/payment/servicelimit/participants`. The call returns 404 if the portal has no billing  customer or no AI service limit with this ID. If `id` is zero or negative, the call returns 400.
         * @summary Get a service limit
         * @param {PaymentApiGetServiceLimitRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-service-limit/
         * @throws {RequiredError}
         */
        getServiceLimit(requestParameters: PaymentApiGetServiceLimitRequest, options?: RawAxiosRequestConfig): AxiosPromise<ServiceLimitWrapper> {
            return localVarFp.getServiceLimit(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the unused part of the current paid subscription period of the portal, in money. This is the credit  that `POST api/2.0/portal/payment/subscription/movetowallet` moves to the wallet. If the portal has no billing  customer, the call returns 404. The payer is the portal user whose email is the email of the billing customer.  Only the payer can call it. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. If the plan is a trial, the call returns 402. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It also returns 402 if  the billing service fails or cannot be reached. If the paid plan has no subscription, the call returns 404. If  the paid plan is a wallet product or has no product ID, the call returns 400. The figures are for the moment  of the call, so they change between calls.
         * @summary Get the subscription balance information
         * @param {*} [options] Override http request option.
         * REST API Reference for getSubscriptionBalanceInfo operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-subscription-balance-info/
         * @throws {RequiredError}
         */
        getSubscriptionBalanceInfo(options?: RawAxiosRequestConfig): AxiosPromise<SubscriptionBalanceWrapper> {
            return localVarFp.getSubscriptionBalanceInfo(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the wallet services that an admin turned on for the portal by hand. The services that the plan pays  for are not listed. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. The portal does not need a billing customer. The call is read-only. If no  service was turned on, `enabledServices` is empty. To read the services that run on the portal, use  `GET api/2.0/portal/payment/activeservices`. To change one entry, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get the wallet service settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantWalletServiceSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-wallet-service-settings/
         * @throws {RequiredError}
         */
        getTenantWalletServiceSettings(options?: RawAxiosRequestConfig): AxiosPromise<TenantWalletServiceSettingsWrapper> {
            return localVarFp.getTenantWalletServiceSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the automatic top-up settings of the portal wallet. Requires a DocSpace admin. Other callers get 403.  The portal does not need a billing customer or a billing service. The call is read-only. If the portal never set  up the top-up, the call returns the defaults. Then `enabled` is false, `currency` is null, and `minBalance` and  `upToBalance` are 0. These zeros are out of range for `POST api/2.0/portal/payment/topupsettings`. So send real  values instead of the defaults. Until the portal first saves the settings, `lastModified` is  `0001-01-01T00:00:00`. The portal sets `lowBalanceThreshold` and `lowBalanceNotified`. You cannot set them. A  save with `enabled` true clears `lowBalanceNotified`, and one with false resets `lowBalanceThreshold`.
         * @summary Get the auto top-up settings
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantWalletSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-wallet-settings/
         * @throws {RequiredError}
         */
        getTenantWalletSettings(options?: RawAxiosRequestConfig): AxiosPromise<TenantWalletSettingsWrapper> {
            return localVarFp.getTenantWalletSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the spending limit on the AI services for the portal as a whole. The spending of all users counts  towards this limit. The answer also has the spending in the current period and what is left. What is left  already subtracts the expected cost of AI operations that still run. Requires a DocSpace admin. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call is read-only. The AI  services check this limit together with the limits of the users. So a user can reach it before their own limit.  If the limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Total`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
         * @summary Get the portal service limit
         * @param {*} [options] Override http request option.
         * REST API Reference for getTotalServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-total-service-limit/
         * @throws {RequiredError}
         */
        getTotalServiceLimit(options?: RawAxiosRequestConfig): AxiosPromise<ServiceLimitWrapper> {
            return localVarFp.getTotalServiceLimit(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns one wallet service by its name. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The call returns 404 if the installation  does not sell the service. It also returns 404 for AI tools and AI search while AI is turned off for the  portal. If `service` is empty or is not a wallet service, the call returns 400. The item has the fields of an  item of `GET api/2.0/portal/payment/walletservices`. Unlike that list, it does not group the variants of a  service in `innerServices`. The price is in the currency of the request.
         * @summary Get a wallet service
         * @param {PaymentApiGetWalletServiceRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getWalletService operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-wallet-service/
         * @throws {RequiredError}
         */
        getWalletService(requestParameters: PaymentApiGetWalletServiceRequest, options?: RawAxiosRequestConfig): AxiosPromise<WalletServiceWrapper> {
            return localVarFp.getWalletService(requestParameters.service, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns every service that the portal can pay for from its wallet. The services are extra admins, disk  storage, backup, AI tools, AI search, and Docs Connect. Each item has the price of a unit, the unit, and  whether the service is turned on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. Variants of one service form a group. The  visible variant holds the others in `innerServices`. If AI is turned off for the portal, the list has no AI  services. To read the services that run on the portal, use `GET api/2.0/portal/payment/activeservices`. To  read one service, use `GET api/2.0/portal/payment/walletservice`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
         * @summary Get wallet services
         * @param {*} [options] Override http request option.
         * REST API Reference for getWalletServices operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-wallet-services/
         * @throws {RequiredError}
         */
        getWalletServices(options?: RawAxiosRequestConfig): AxiosPromise<WalletServiceArrayWrapper> {
            return localVarFp.getWalletServices(options).then((request) => request(axios, basePath));
        },
        /**
         * Ends the paid subscription of the portal and moves the portal to the wallet. First, the call adds the unused  balance of the period to the wallet. If the wallet and the bonus balance fall short, it tops up the wallet from  the payment method. Then it buys the requested admins as a wallet service and spends the bonus first. To read  the credit beforehand, use `GET api/2.0/portal/payment/subscription/balance`. The payer is the user with the  email of the billing customer. Only the payer can call it. Other callers get 403. The call spends money and  cannot be undone. Do not repeat it. It returns `true` if it bought the admins. If the purchase fails, it returns  `false` with 200. The portal then stays on the wallet with the moved money. To buy the admins after that, use  `Add` in `PUT api/2.0/portal/payment/updatewallet`. With a delayed payment method, the wallet and the bonus must  already cover the price. By default, the limit is 10 calls a minute per user. More calls return 429. The call  returns 403 if the installation has no billing service or the customer has no payment method. It returns 404 if  the portal has no billing customer or its paid plan has no subscription. The call returns 400 if `quantity`  names a product other than `adminwallet` or `adminwalletyear`. These are the monthly and the yearly admins  plans. A monthly subscription moves to `adminwallet` only, and a yearly one to `adminwalletyear` only. If  the plan does not have the period of the subscription, the call returns 400. The call also returns 400 for  zero admins or fewer than the portal already has. It also returns 400 if the paid plan is a wallet product.  The call returns 402 if the plan  is a trial or the balance cannot be moved. It also returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. Two errors come after the subscription has ended. If the wallet and  the bonus still fall short after the top-up, the call returns 402. If the wallet balance cannot be read, the  call returns 404.
         * @summary Move the subscription to the wallet
         * @param {PaymentApiMoveSubscriptionToWalletRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for moveSubscriptionToWallet operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/move-subscription-to-wallet/
         * @throws {RequiredError}
         */
        moveSubscriptionToWallet(requestParameters: PaymentApiMoveSubscriptionToWalletRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.moveSubscriptionToWallet(requestParameters.quantityRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends a message from the portal to the ONLYOFFICE sales team. Use it to ask for a quote, an invoice, or a plan  that cannot be bought online. The team sends the answer to `email`. Requires a DocSpace admin. Other callers  get 403. The call queues an email and changes no plan, quota, or payment. Do not repeat it. Each call sends  the message again. The response has no body. The call returns 400 if `email` is not a valid address or a field  is empty. By default, the limit is 10 calls a minute per user. More calls return 429.
         * @summary Contact the sales team
         * @param {PaymentApiSendPaymentRequestRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for sendPaymentRequest operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-payment-request/
         * @throws {RequiredError}
         */
        sendPaymentRequest(requestParameters: PaymentApiSendPaymentRequestRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.sendPaymentRequest(requestParameters.salesRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the same personal spending limit on the AI services for each listed portal user. It replaces the personal  limit that a user already has and turns it on. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call returns 400 if neither `amountValue` nor `quantityValue` is set. If a user in `userIds` does  not exist, the call returns 404. The call changes data. A user listed twice gets one limit. The call returns  400 for an empty list or more than 1000 users. So split a larger group into several calls. Unlike  `PUT api/2.0/portal/payment/servicelimit`, this call sets the whole limit. So a threshold that you leave out  is removed. The period can change. A lifetime limit that stays lifetime keeps its count. Each personal limit  applies instead of the limit for every user. The AI services also check the limit of the portal. You can  repeat the call with the same body. The accounting service can reject a threshold with 400. The call returns  the number of personal limits that it set. To list them, use  `GET api/2.0/portal/payment/servicelimit/participants`.
         * @summary Set the user service limits
         * @param {PaymentApiSetParticipantServiceLimitsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setParticipantServiceLimits operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-participant-service-limits/
         * @throws {RequiredError}
         */
        setParticipantServiceLimits(requestParameters: PaymentApiSetParticipantServiceLimitsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<Int32Wrapper> {
            return localVarFp.setParticipantServiceLimits(requestParameters.setParticipantServiceLimitsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Replaces the whole set of AI chat models that are barred on the portal. To bar one more model, send it together  with the models already barred. To lift a restriction, leave the model out. An empty set lifts all restrictions.  First, read the current set from `GET api/2.0/portal/payment/ai-model/restrictions`. Take the model IDs from  `GET api/2.0/portal/payment/ai-prices`. If the portal has no billing customer, the call returns 404. AI tools  must be on, and you turn it on with `POST api/2.0/portal/payment/servicestate`. While AI tools is off, the call  returns 403. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the installation has no  billing service or no AI gateway. The call changes data, and you can repeat it with the same body. The set  applies from the next AI request. The AI gateway applies the new set from the next AI request, also in open  conversations. The call returns the stored set. If `models` is missing or has a null entry, the call returns  400. If the billing service does not answer, the call returns 402. If the AI gateway does not answer or fails,  the call returns 502.
         * @summary Set restricted AI models
         * @param {PaymentApiSetRestrictedAiModelsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setRestrictedAiModels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-restricted-ai-models/
         * @throws {RequiredError}
         */
        setRestrictedAiModels(requestParameters: PaymentApiSetRestrictedAiModelsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<RestrictedAiModelsWrapper> {
            return localVarFp.setRestrictedAiModels(requestParameters.setRestrictedAiModelsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns the automatic top-up of the portal wallet on or off and sets its thresholds. While it is on, the portal  charges the payment method when the balance falls below `minBalance`. The charge brings the balance up to  `upToBalance` in `currency`. If the portal has no billing customer or no wallet balance, the call returns 404.  To create the balance, top up the wallet once with `POST api/2.0/portal/payment/deposit`. The payer is the  portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The body replaces all stored  settings, and an omitted body resets them to the defaults. The call returns 400 if `minBalance` or  `upToBalance` is missing or out of range. It also returns 400 if `upToBalance` is not greater than  `minBalance`. If the wallet has no sub-account in `currency`, the call returns 400 and keeps the stored  settings. The call accepts `lowBalanceThreshold`, `lowBalanceNotified`, and `lastModified` but ignores  them. The call changes data but charges nothing. You can repeat it with the same body. Turning the top-up on  also resets the low-balance warning. The call returns the settings as the portal saved them.
         * @summary Set the auto top-up settings
         * @param {PaymentApiSetTenantWalletSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setTenantWalletSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-tenant-wallet-settings/
         * @throws {RequiredError}
         */
        setTenantWalletSettings(requestParameters: PaymentApiSetTenantWalletSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<TenantWalletSettingsWrapper> {
            return localVarFp.setTenantWalletSettings(requestParameters.tenantWalletSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Stops the `xlsx` monthly usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/monthly/report` can still return the job for a short time. You can repeat  the call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or service usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the monthly usage report
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateCustomerMonthlyUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-monthly-usage-report/
         * @throws {RequiredError}
         */
        terminateCustomerMonthlyUsageReport(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.terminateCustomerMonthlyUsageReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Stops the `xlsx` operations report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/operationsreport` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the service  usage or monthly usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the operations report
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateCustomerOperationsReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-operations-report/
         * @throws {RequiredError}
         */
        terminateCustomerOperationsReport(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.terminateCustomerOperationsReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Stops the `xlsx` service usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/report` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or monthly usage reports. A finished report keeps its file in My documents.
         * @summary Terminate the service usage report
         * @param {*} [options] Override http request option.
         * REST API Reference for terminateCustomerServiceUsageReport operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/terminate-customer-service-usage-report/
         * @throws {RequiredError}
         */
        terminateCustomerServiceUsageReport(options?: RawAxiosRequestConfig): AxiosPromise<void> {
            return localVarFp.terminateCustomerServiceUsageReport(options).then((request) => request(axios, basePath));
        },
        /**
         * Charges the payment method of the portal and adds the amount to the portal wallet. The wallet services are  paid from this balance. If the portal has no billing customer, the call returns 404. It also returns 404 if the  billing service did not answer when the customer was read. Nothing is charged then. If the customer has no  payment method, the call returns 403. To attach one, use `GET api/2.0/portal/payment/checkoutsetupurl`. The  payer is the portal user whose email is the email of the billing customer. Only the payer can call it. Other  callers get 403. The call also returns 403 if the installation has no billing service. The call spends money.  Do not repeat it. Each call charges the payment method again. The call returns `true` if the payment provider  accepted the charge, and `false` if it declined it. If the billing service rejects the request, fails, or does not  answer, the call returns 402. If the answer cannot be read, the call returns 500. Then the charge may still have  gone through. After a 402, a 500, or a timeout, check the balance before you repeat the call. With a delayed  payment method, the balance shows the money only after the transfer settles. To find a top-up that is still  open, use `GET api/2.0/portal/payment/deposit/open`. The call returns 400 if `currency`  is not a supported accounting currency or `amount` is out of range. To read the new balance, use  `GET api/2.0/portal/payment/customer/balance`. By default, the limit is 10 calls a minute per user. More calls  return 429.
         * @summary Top up the wallet
         * @param {PaymentApiTopUpDepositRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for topUpDeposit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/top-up-deposit/
         * @throws {RequiredError}
         */
        topUpDeposit(requestParameters: PaymentApiTopUpDepositRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.topUpDeposit(requestParameters.topUpDepositRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the number of admins that the paid plan of the portal covers. The payment provider bills the  difference to the payment method on file. The portal needs a plan bought with  `PUT api/2.0/portal/payment/url`. If the portal has no billing customer, the call returns 404. The payer is  the portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call spends money. If the  provider accepted the change, a repeated call with the same quantity returns 400. The call returns `true` if  the provider accepted the change. It returns `false` if the provider declined it, or if the call failed or  timed out. After a failure the change may still be applied, so check the plan before you repeat the call. On  a priced plan, `quantity` must name the current plan from `GET api/2.0/portal/payment/quota`. The call  returns 400 for more than one product, another plan, or a wallet service. It returns 402 if the portal  already exceeds a limit of the plan in the new quantity. By default, the limit is 10 calls a minute per user.  More calls return 429. To buy wallet services, use `PUT api/2.0/portal/payment/updatewallet`.
         * @summary Change the subscription quantity
         * @param {PaymentApiUpdatePaymentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updatePayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-payment/
         * @throws {RequiredError}
         */
        updatePayment(requestParameters: PaymentApiUpdatePaymentRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.updatePayment(requestParameters.quantityRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the thresholds of a spending limit on the AI services, or turns it off and on with `enabled`. If the  portal has no billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The call changes data, but only in the fields that  you send. An omitted threshold keeps its value, so you cannot remove a threshold here. To remove one, delete the  limit with `DELETE api/2.0/portal/payment/servicelimit/{id}`. Then create it again with `POST  api/2.0/portal/payment/servicelimit`. This is also the way to change the scope or the user. `PUT  api/2.0/portal/payment/servicelimit/participants` can change the period of a personal limit. A turned-off limit  stops restricting the AI services immediately. A new threshold applies from the next AI operation. If it is  below the spending, the AI services stop until the period ends. You can repeat the call with the same body. The  call returns 404 if the portal has no AI service limit with this ID. The accounting service can reject a  threshold with 400. An example is a quantity for services with different units.
         * @summary Update a service limit
         * @param {PaymentApiUpdateServiceLimitRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateServiceLimit operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-service-limit/
         * @throws {RequiredError}
         */
        updateServiceLimit(requestParameters: PaymentApiUpdateServiceLimitRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<ServiceLimitWrapper> {
            return localVarFp.updateServiceLimit(requestParameters.updateServiceLimitRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Buys units of a wallet service, or schedules the quantity of the service for the next period. The mode comes  from `productQuantityType`. With `Add`, the call buys the units immediately and pays for them from the portal  wallet. With `Set`, the call charges nothing and changes the quantity from the next period. With `Set`, an  empty quantity cancels a change that was scheduled earlier. With a zero quantity, the portal does not renew the  service at the next period. The call returns 400 for `Renew` and `Sub`. If the portal has no billing customer,  the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. An `Add` call spends money. Do not repeat an `Add` call. Each call buys  the units again. You can repeat a `Set` call with the same body. With `Add`, the call needs a wallet  sub-account or a bonus in the accounting currency. A bonus counts only until it ends. Without either, the call  returns 404. A wallet that was never topped up has no sub-account. If the bonus cannot be read, the call goes  on. If the wallet balance cannot be read, the call returns 404. The wallet money and the bonus balance together must cover the price. The bonus is spent first. If the  billing service declines the purchase, fails, or cannot be reached, the call returns 402. The call returns 402  for an add-on if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows.  A trial plan passes this check. The call returns 400  if the quantity is below the minimum of the service. By default, the minimum is 100 units for disk storage and  10 for Docs Connect Dev Pack. With `Add`, the minimum for admins is the number  of admins the portal already has. With `Add`, the call checks the minimum only while the portal does not have  the service yet. With `Add`, an empty or zero quantity also returns 400. The admins plan has two products,  the monthly `adminwallet` and the yearly `adminwalletyear`. With `Add`, a request for one returns 400 while  the portal has the other. A plan whose period has ended does not count. For this check, the call asks the  billing service for the current plans. If the billing service answers that request with an error or cannot  be reached, the call returns 402. The call buys nothing then. If  another purchase of an admins plan is still running for the portal, the call returns 409. It buys nothing  then, so you can repeat it. While Docs Connect is active, a  request for Docs Connect Dev Pack returns 400. To move to Docs Connect Dev Pack, use  `POST api/2.0/settings/docscloud/switchtodevpack`. While Docs Connect Dev Pack is active, `Set` with Docs  Connect schedules the return to it. The return happens at the next period and needs a quantity above zero. In  this case, `Add` with Docs Connect returns 400. With `Add`, the call returns `true`. With `Set`, it returns  `true`, or `false` if the portal does not have the service or cannot save the change. By default, the limit  is 10 calls a minute per user. More calls return 429. To get the price first, use  `PUT api/2.0/portal/payment/calculatewallet`.
         * @summary Change a wallet service quantity
         * @param {PaymentApiUpdateWalletPaymentRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateWalletPayment operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-wallet-payment/
         * @throws {RequiredError}
         */
        updateWalletPayment(requestParameters: PaymentApiUpdateWalletPaymentRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<BooleanWrapper> {
            return localVarFp.updateWalletPayment(requestParameters.walletQuantityRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for applyPromoCode operation in PaymentApi.
 * @export
 * @interface PaymentApiApplyPromoCodeRequest
 */
export interface PaymentApiApplyPromoCodeRequest {
    /**
     * 
     * @type {ApplyPromoCodeRequestDto}
     * @memberof PaymentApiApplyPromoCode
     */
    readonly applyPromoCodeRequestDto?: ApplyPromoCodeRequestDto
}

/**
 * Request parameters for calculateWalletPayment operation in PaymentApi.
 * @export
 * @interface PaymentApiCalculateWalletPaymentRequest
 */
export interface PaymentApiCalculateWalletPaymentRequest {
    /**
     * 
     * @type {WalletQuantityRequestDto}
     * @memberof PaymentApiCalculateWalletPayment
     */
    readonly walletQuantityRequestDto?: WalletQuantityRequestDto
}

/**
 * Request parameters for changeTenantWalletServiceState operation in PaymentApi.
 * @export
 * @interface PaymentApiChangeTenantWalletServiceStateRequest
 */
export interface PaymentApiChangeTenantWalletServiceStateRequest {
    /**
     * 
     * @type {ChangeWalletServiceStateRequestDto}
     * @memberof PaymentApiChangeTenantWalletServiceState
     */
    readonly changeWalletServiceStateRequestDto?: ChangeWalletServiceStateRequestDto
}

/**
 * Request parameters for createCustomerMonthlyUsageReport operation in PaymentApi.
 * @export
 * @interface PaymentApiCreateCustomerMonthlyUsageReportRequest
 */
export interface PaymentApiCreateCustomerMonthlyUsageReportRequest {
    /**
     * 
     * @type {CustomerMonthlyUsageReportRequestDto}
     * @memberof PaymentApiCreateCustomerMonthlyUsageReport
     */
    readonly customerMonthlyUsageReportRequestDto?: CustomerMonthlyUsageReportRequestDto
}

/**
 * Request parameters for createCustomerOperationsReport operation in PaymentApi.
 * @export
 * @interface PaymentApiCreateCustomerOperationsReportRequest
 */
export interface PaymentApiCreateCustomerOperationsReportRequest {
    /**
     * 
     * @type {CustomerOperationsReportRequestDto}
     * @memberof PaymentApiCreateCustomerOperationsReport
     */
    readonly customerOperationsReportRequestDto?: CustomerOperationsReportRequestDto
}

/**
 * Request parameters for createCustomerServiceUsageReport operation in PaymentApi.
 * @export
 * @interface PaymentApiCreateCustomerServiceUsageReportRequest
 */
export interface PaymentApiCreateCustomerServiceUsageReportRequest {
    /**
     * 
     * @type {CustomerServiceUsageReportRequestDto}
     * @memberof PaymentApiCreateCustomerServiceUsageReport
     */
    readonly customerServiceUsageReportRequestDto?: CustomerServiceUsageReportRequestDto
}

/**
 * Request parameters for createServiceLimit operation in PaymentApi.
 * @export
 * @interface PaymentApiCreateServiceLimitRequest
 */
export interface PaymentApiCreateServiceLimitRequest {
    /**
     * 
     * @type {CreateServiceLimitRequestDto}
     * @memberof PaymentApiCreateServiceLimit
     */
    readonly createServiceLimitRequestDto?: CreateServiceLimitRequestDto
}

/**
 * Request parameters for deleteServiceLimit operation in PaymentApi.
 * @export
 * @interface PaymentApiDeleteServiceLimitRequest
 */
export interface PaymentApiDeleteServiceLimitRequest {
    /**
     * The ID of the service limit, as returned in `id` by the operation that created it or by the reads of limits.
     * @type {number}
     * @memberof PaymentApiDeleteServiceLimit
     */
    readonly id: number
}

/**
 * Request parameters for getAccountingServicePrices operation in PaymentApi.
 * @export
 * @interface PaymentApiGetAccountingServicePricesRequest
 */
export interface PaymentApiGetAccountingServicePricesRequest {
    /**
     * The service whose price list is read, named the way the billing catalogue names it, such as `ai-tools` or  `backup`. Take the value from the `serviceName` field of `GET api/2.0/portal/payment/walletservices`.
     * @type {string}
     * @memberof PaymentApiGetAccountingServicePrices
     */
    readonly serviceName: string

    /**
     * Whether the answer is narrowed to the prices in force at the moment of the call. Leaving it false also  returns the retired and the not yet started ones, which is what pricing a movement recorded in the past  needs.
     * @type {boolean}
     * @memberof PaymentApiGetAccountingServicePrices
     */
    readonly active?: boolean
}

/**
 * Request parameters for getCheckoutSetupUrl operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCheckoutSetupUrlRequest
 */
export interface PaymentApiGetCheckoutSetupUrlRequest {
    /**
     * The absolute address the setup page sends the user back to when attaching a payment method is abandoned. It  has to be a well-formed URL and must be reachable by that user rather than by the portal.
     * @type {string}
     * @memberof PaymentApiGetCheckoutSetupUrl
     */
    readonly backUrl: string

    /**
     * The absolute address the setup page sends the user to once the payment provider has stored the payment  method. Reaching it means a method is now on file, which `GET api/2.0/portal/payment/customerinfo` confirms;  nothing has been charged.
     * @type {string}
     * @memberof PaymentApiGetCheckoutSetupUrl
     */
    readonly successUrl: string
}

/**
 * Request parameters for getCustomerBalance operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCustomerBalanceRequest
 */
export interface PaymentApiGetCustomerBalanceRequest {
    /**
     * Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
     * @type {boolean}
     * @memberof PaymentApiGetCustomerBalance
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getCustomerDeposits operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCustomerDepositsRequest
 */
export interface PaymentApiGetCustomerDepositsRequest {
    /**
     * The beginning of the period, inclusive, as an ISO 8601 timestamp. A value with neither `Z` nor an offset is  read in the portal time zone, not in the caller\'s; defaults to the portal creation date.
     * @type {string}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly startDate?: string

    /**
     * The end of the period, inclusive, as an ISO 8601 timestamp. A value with neither `Z` nor an offset is read in  the portal time zone, not in the caller\'s; defaults to the moment the call is made.
     * @type {string}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly endDate?: string

    /**
     * The outcome to keep. A top-up that is still being settled is reported as pending and may change later, while  the other outcomes are final; every outcome is reported when this is omitted.
     * @type {OperationStatus}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly status?: OperationStatus

    /**
     * Who started the top-ups to keep: a portal user, or the portal itself, by the automatic top-up or to renew a  subscription. Top-ups of both kinds are reported when this is omitted.
     * @type {DepositInitiator}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly initiator?: DepositInitiator

    /**
     * The metadata pairs a top-up must all carry to be reported, passed as `metadata[key]=value`. A top-up the portal  made on its own carries the key `details`. Its value is a display text that can change, so a filter by it may  stop matching. To find the portal\'s own top-ups, use `initiator`. An omitted map keeps every top-up.
     * @type {{ [key: string]: string; }}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly metadata?: { [key: string]: string; }

    /**
     * The number of top-ups to skip before the first one returned, for walking through a long history page by page.  Counted after the filters are applied, and starts at 0 when omitted.
     * @type {number}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly offset?: number

    /**
     * The maximum number of top-ups returned in one page. Defaults to 25 when omitted; the answer echoes the window  back next to `totalQuantity`, `totalPage` and `currentPage`, so the next `offset` can be computed without  counting the items.
     * @type {number}
     * @memberof PaymentApiGetCustomerDeposits
     */
    readonly limit?: number
}

/**
 * Request parameters for getCustomerInfo operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCustomerInfoRequest
 */
export interface PaymentApiGetCustomerInfoRequest {
    /**
     * Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
     * @type {boolean}
     * @memberof PaymentApiGetCustomerInfo
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getCustomerMonthlyUsage operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCustomerMonthlyUsageRequest
 */
export interface PaymentApiGetCustomerMonthlyUsageRequest {
    /**
     * The beginning of the reported period, inclusive. The months are cut in the portal time zone rather than in  UTC, so spending at the turn of a month falls where the portal sees it; defaults to the portal creation date.
     * @type {string}
     * @memberof PaymentApiGetCustomerMonthlyUsage
     */
    readonly startDate?: string

    /**
     * The end of the reported period, inclusive. Cut in the portal time zone in the same way as `startDate`, and  defaults to the moment the call is made.
     * @type {string}
     * @memberof PaymentApiGetCustomerMonthlyUsage
     */
    readonly endDate?: string
}

/**
 * Request parameters for getCustomerOperations operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCustomerOperationsRequest
 */
export interface PaymentApiGetCustomerOperationsRequest {
    /**
     * The number of movements to skip before the first one returned, for walking through a long history page by  page. Counted after the filters and the ordering are applied, and starts at 0 when omitted.
     * @type {number}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly offset?: number

    /**
     * The maximum number of movements returned in one page. Defaults to 25 when omitted; the answer echoes the  window back next to `totalQuantity`, `totalPage` and `currentPage`, so the next `offset` can be computed  without counting the items.
     * @type {number}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly limit?: number

    /**
     * The wallet services whose movements are kept, named the way the billing catalogue names them - `backup`,  `ai-tools`, `ai-search`, `disk-storage`, `docscloud`. Take the values from the `serviceName` field of  `GET api/2.0/portal/payment/walletservices`; the match ignores case, a name this installation does not sell  fails the call with 404, and an omitted list keeps every service. A bare string is accepted in place of an  array for backward compatibility.
     * @type {Array<string>}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly serviceName?: Array<string>

    /**
     * The beginning of the reported period, inclusive. Read in the portal time zone rather than in UTC, so a  movement at the edge of the period falls where the portal sees it; defaults to the portal creation date.
     * @type {string}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly startDate?: string

    /**
     * The end of the reported period, inclusive. Read in the portal time zone rather than in UTC, and defaults to  the moment the call is made.
     * @type {string}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly endDate?: string

    /**
     * The participant whose movements are kept - the account the accounting service records as the cause of a  movement. A movement caused by a portal user carries that user ID here, and one caused by the portal itself  carries the customer name; surrounding whitespace is trimmed, and an omitted value keeps every participant.
     * @type {string}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly participantName?: string

    /**
     * Whether movements that add money to the wallet - top-ups, bonus credits and corrections in the portal\'s  favour - are kept. Both directions are reported when neither this nor `debit` is given.
     * @type {boolean}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly credit?: boolean

    /**
     * Whether movements that take money out of the wallet - the charges of the wallet services, expired bonuses and  refunds of wallet money to the customer - are kept. Both directions are reported when neither this nor  `credit` is given.
     * @type {boolean}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly debit?: boolean

    /**
     * The kind of movement to keep, which says what caused the money to move rather than how it ended. Every kind  is reported when it is omitted.
     * @type {OperationType}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly type?: OperationType

    /**
     * The outcome to keep. A movement that is still being settled is reported as pending and may change later,  while the other outcomes are final; every outcome is reported when this is omitted.
     * @type {OperationStatus}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly status?: OperationStatus

    /**
     * The name of the field the movements are sorted by, spelled as the accounting service names it, such as  `StartDate` or `ServiceName`. Surrounding whitespace is trimmed, and the accounting service applies its own  ordering when this is omitted.
     * @type {string}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly orderBy?: string

    /**
     * The direction the field named in `orderBy` is sorted in. Newest or largest first is what the accounting  service does by default, so leaving this out sorts the same way as asking for descending explicitly.
     * @type {OperationOrderType}
     * @memberof PaymentApiGetCustomerOperations
     */
    readonly orderType?: OperationOrderType
}

/**
 * Request parameters for getCustomerServiceUsage operation in PaymentApi.
 * @export
 * @interface PaymentApiGetCustomerServiceUsageRequest
 */
export interface PaymentApiGetCustomerServiceUsageRequest {
    /**
     * The wallet services whose consumption is added up, named the way the billing catalogue names them -  `backup`, `ai-tools`, `ai-search`, `disk-storage`, `docscloud`. Take the values from the `serviceName` field  of `GET api/2.0/portal/payment/walletservices`; the match ignores case, a name this installation does not  sell fails the call with 404, and an omitted list covers every service.
     * @type {Array<string>}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly serviceName?: Array<string>

    /**
     * The participant whose consumption is added up - the account the accounting service records as the consumer.  Consumption caused by a portal user carries that user ID here; surrounding whitespace is trimmed, and an  omitted value covers every participant.
     * @type {string}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly participantName?: string

    /**
     * The outcome to keep. Consumption that is still being settled is reported as pending and may change later,  while the other outcomes are final; every outcome is counted when this is omitted.
     * @type {OperationStatus}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly status?: OperationStatus

    /**
     * The beginning of the reported period, inclusive. Read in the portal time zone rather than in UTC, and  defaults to the portal creation date.
     * @type {string}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly startDate?: string

    /**
     * The end of the reported period, inclusive. Read in the portal time zone rather than in UTC, and defaults to  the moment the call is made.
     * @type {string}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly endDate?: string

    /**
     * The usage annotations a wallet service records alongside its consumption, as the key and value pairs that  must all match for a record to be counted, passed as `metadata[key]=value`. The keys are chosen by the service  that writes them, so read them off the `metadata` of the records already returned rather than guessing; an  omitted map counts every record.
     * @type {{ [key: string]: string; }}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly metadata?: { [key: string]: string; }

    /**
     * The number of per-service totals to skip before the first one returned. Counted after the filters and the  ordering are applied, and starts at 0 when omitted.
     * @type {number}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly offset?: number

    /**
     * The maximum number of per-service totals returned in one page. Defaults to 25 when omitted; the answer echoes  the window back with its paging information, so the next `offset` can be computed without counting the items.
     * @type {number}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly limit?: number

    /**
     * The name of the field the per-service totals are sorted by, spelled as the accounting service names it, such  as `ServiceName` or `StartDate`. Surrounding whitespace is trimmed, and the accounting service applies its  own ordering when this is omitted.
     * @type {string}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly orderBy?: string

    /**
     * The direction the field named in `orderBy` is sorted in. Newest or largest first is what the accounting  service does by default, so leaving this out sorts the same way as asking for descending explicitly.
     * @type {OperationOrderType}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly orderType?: OperationOrderType

    /**
     * Whether the AI consumption paid with the portal\'s own provider keys - `ai-tools-byok`, `ai-search-byok` - is  added into the total of its AI service instead of being a total of its own.
     * @type {boolean}
     * @memberof PaymentApiGetCustomerServiceUsage
     */
    readonly mergeByok?: boolean
}

/**
 * Request parameters for getDepositInvoice operation in PaymentApi.
 * @export
 * @interface PaymentApiGetDepositInvoiceRequest
 */
export interface PaymentApiGetDepositInvoiceRequest {
    /**
     * The ID of the top-up, taken from the `id` field of `GET api/2.0/portal/payment/customer/deposits`.
     * @type {number}
     * @memberof PaymentApiGetDepositInvoice
     */
    readonly id: number
}

/**
 * Request parameters for getParticipantServiceLimits operation in PaymentApi.
 * @export
 * @interface PaymentApiGetParticipantServiceLimitsRequest
 */
export interface PaymentApiGetParticipantServiceLimitsRequest {
    /**
     * The number of limits to skip before the first one returned, counted in the sort order of the list.
     * @type {number}
     * @memberof PaymentApiGetParticipantServiceLimits
     */
    readonly offset?: number

    /**
     * The largest number of limits one page holds.
     * @type {number}
     * @memberof PaymentApiGetParticipantServiceLimits
     */
    readonly limit?: number

    /**
     * The field the list is sorted by: the user a limit applies to, or the moment it was created.
     * @type {ServiceLimitOrderBy}
     * @memberof PaymentApiGetParticipantServiceLimits
     */
    readonly orderBy?: ServiceLimitOrderBy

    /**
     * The direction the field named in `orderBy` is sorted in.
     * @type {OperationOrderType}
     * @memberof PaymentApiGetParticipantServiceLimits
     */
    readonly orderType?: OperationOrderType
}

/**
 * Request parameters for getPaymentAccount operation in PaymentApi.
 * @export
 * @interface PaymentApiGetPaymentAccountRequest
 */
export interface PaymentApiGetPaymentAccountRequest {
    /**
     * The absolute address the billing account page should offer as its way back. It is appended to the returned  portal-relative address as a query parameter rather than followed here, and omitting it yields the bare  address of the page.
     * @type {string}
     * @memberof PaymentApiGetPaymentAccount
     */
    readonly backUrl?: string
}

/**
 * Request parameters for getPaymentQuotas operation in PaymentApi.
 * @export
 * @interface PaymentApiGetPaymentQuotasRequest
 */
export interface PaymentApiGetPaymentQuotasRequest {
    /**
     * Which side of the catalogue is listed: `true` keeps the services paid out of the portal wallet, `false` keeps  the subscription plans, and omitting it keeps both.
     * @type {boolean}
     * @memberof PaymentApiGetPaymentQuotas
     */
    readonly wallet?: boolean

    /**
     * Which layer of the catalogue is listed: `true` keeps the add-ons that extend a plan, `false` keeps the plans  themselves, and omitting it keeps both.
     * @type {boolean}
     * @memberof PaymentApiGetPaymentQuotas
     */
    readonly additional?: boolean
}

/**
 * Request parameters for getPaymentUrl operation in PaymentApi.
 * @export
 * @interface PaymentApiGetPaymentUrlRequest
 */
export interface PaymentApiGetPaymentUrlRequest {
    /**
     * 
     * @type {PaymentUrlRequestDto}
     * @memberof PaymentApiGetPaymentUrl
     */
    readonly paymentUrlRequestDto?: PaymentUrlRequestDto
}

/**
 * Request parameters for getQuotaPaymentInformation operation in PaymentApi.
 * @export
 * @interface PaymentApiGetQuotaPaymentInformationRequest
 */
export interface PaymentApiGetQuotaPaymentInformationRequest {
    /**
     * Whether the answer is fetched from the billing service instead of the portal cache. The cached copy is what a  start-up needs and costs nothing; asking for a fresh one makes a remote call, so use it right after a  purchase or a top-up and not on every read.
     * @type {boolean}
     * @memberof PaymentApiGetQuotaPaymentInformation
     */
    readonly refresh?: boolean
}

/**
 * Request parameters for getServiceLimit operation in PaymentApi.
 * @export
 * @interface PaymentApiGetServiceLimitRequest
 */
export interface PaymentApiGetServiceLimitRequest {
    /**
     * The ID of the service limit, as returned in `id` by the operation that created it or by the reads of limits.
     * @type {number}
     * @memberof PaymentApiGetServiceLimit
     */
    readonly id: number
}

/**
 * Request parameters for getWalletService operation in PaymentApi.
 * @export
 * @interface PaymentApiGetWalletServiceRequest
 */
export interface PaymentApiGetWalletServiceRequest {
    /**
     * The service to look up, given by its catalogue name. A service this installation does not sell answers 404,  and the whole catalogue is `GET api/2.0/portal/payment/walletservices`.
     * @type {TenantWalletService}
     * @memberof PaymentApiGetWalletService
     */
    readonly service: TenantWalletService
}

/**
 * Request parameters for moveSubscriptionToWallet operation in PaymentApi.
 * @export
 * @interface PaymentApiMoveSubscriptionToWalletRequest
 */
export interface PaymentApiMoveSubscriptionToWalletRequest {
    /**
     * 
     * @type {QuantityRequestDto}
     * @memberof PaymentApiMoveSubscriptionToWallet
     */
    readonly quantityRequestDto?: QuantityRequestDto
}

/**
 * Request parameters for sendPaymentRequest operation in PaymentApi.
 * @export
 * @interface PaymentApiSendPaymentRequestRequest
 */
export interface PaymentApiSendPaymentRequestRequest {
    /**
     * 
     * @type {SalesRequestDto}
     * @memberof PaymentApiSendPaymentRequest
     */
    readonly salesRequestDto?: SalesRequestDto
}

/**
 * Request parameters for setParticipantServiceLimits operation in PaymentApi.
 * @export
 * @interface PaymentApiSetParticipantServiceLimitsRequest
 */
export interface PaymentApiSetParticipantServiceLimitsRequest {
    /**
     * 
     * @type {SetParticipantServiceLimitsRequestDto}
     * @memberof PaymentApiSetParticipantServiceLimits
     */
    readonly setParticipantServiceLimitsRequestDto?: SetParticipantServiceLimitsRequestDto
}

/**
 * Request parameters for setRestrictedAiModels operation in PaymentApi.
 * @export
 * @interface PaymentApiSetRestrictedAiModelsRequest
 */
export interface PaymentApiSetRestrictedAiModelsRequest {
    /**
     * 
     * @type {SetRestrictedAiModelsRequestDto}
     * @memberof PaymentApiSetRestrictedAiModels
     */
    readonly setRestrictedAiModelsRequestDto?: SetRestrictedAiModelsRequestDto
}

/**
 * Request parameters for setTenantWalletSettings operation in PaymentApi.
 * @export
 * @interface PaymentApiSetTenantWalletSettingsRequest
 */
export interface PaymentApiSetTenantWalletSettingsRequest {
    /**
     * 
     * @type {TenantWalletSettingsRequestDto}
     * @memberof PaymentApiSetTenantWalletSettings
     */
    readonly tenantWalletSettingsRequestDto?: TenantWalletSettingsRequestDto
}

/**
 * Request parameters for topUpDeposit operation in PaymentApi.
 * @export
 * @interface PaymentApiTopUpDepositRequest
 */
export interface PaymentApiTopUpDepositRequest {
    /**
     * 
     * @type {TopUpDepositRequestDto}
     * @memberof PaymentApiTopUpDeposit
     */
    readonly topUpDepositRequestDto?: TopUpDepositRequestDto
}

/**
 * Request parameters for updatePayment operation in PaymentApi.
 * @export
 * @interface PaymentApiUpdatePaymentRequest
 */
export interface PaymentApiUpdatePaymentRequest {
    /**
     * 
     * @type {QuantityRequestDto}
     * @memberof PaymentApiUpdatePayment
     */
    readonly quantityRequestDto?: QuantityRequestDto
}

/**
 * Request parameters for updateServiceLimit operation in PaymentApi.
 * @export
 * @interface PaymentApiUpdateServiceLimitRequest
 */
export interface PaymentApiUpdateServiceLimitRequest {
    /**
     * 
     * @type {UpdateServiceLimitRequestDto}
     * @memberof PaymentApiUpdateServiceLimit
     */
    readonly updateServiceLimitRequestDto?: UpdateServiceLimitRequestDto
}

/**
 * Request parameters for updateWalletPayment operation in PaymentApi.
 * @export
 * @interface PaymentApiUpdateWalletPaymentRequest
 */
export interface PaymentApiUpdateWalletPaymentRequest {
    /**
     * 
     * @type {WalletQuantityRequestDto}
     * @memberof PaymentApiUpdateWalletPayment
     */
    readonly walletQuantityRequestDto?: WalletQuantityRequestDto
}

/**
 * PaymentApi - object-oriented interface
 * @export
 * @class PaymentApi
 * @extends {BaseAPI}
 */
export class PaymentApi extends BaseAPI {
    /**
     * Redeems a promo code for the portal and credits its bonus money to the bonus balance. Requires the payer of the  portal, whatever the payer\'s role. The payer is the portal user whose email is the email of the billing customer.  Other callers get 403, including the owner and DocSpace admins who do not pay. The call also returns 403 if the  installation has no billing service. The call returns 404 if billing does not know the portal as a customer or  does not answer. The billing customer needs a payment method set that has not expired.  Without one, the call returns 402 with the message `payment_method_required`. To attach one, use `GET  api/2.0/portal/payment/checkoutsetupurl`. The call changes data. A repeated call returns 400 if the billing  service does not accept the same code twice. If the billing service refuses the code, the call returns 400 and  credits nothing. The error message is then the billing reason code, such as `promo_not_found` or `promo_expired`.  The call removes spaces around `promoCode`, then returns 400 if it is empty or too long. The answer says whether  the bonus is credited already (`status` Completed) or later (Pending). To see the bonus, use `GET  api/2.0/portal/payment/customer/goodwill`. A pending bonus appears there later. If the billing service cannot be  reached or fails while it redeems the code, the call returns 402. After 402 or another server error, the bonus  may be credited all the same. So read the bonus balance before you try the same code again. By default, the limit  is 10 calls a minute per user. More calls return 429.
     * @summary Redeem a promo code
     * @param {PortalPaymentApiApplyPromoCodeRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public applyPromoCode(requestParameters: PaymentApiApplyPromoCodeRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).applyPromoCode(requestParameters.applyPromoCodeRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the price of a wallet service purchase without making it. Use it to show the amount before the user  confirms the purchase. The call returns 400 if `productQuantityType` is not `Add` or the quantity is not above  zero. It also returns 400 if the product is not a wallet service. The call returns 404 without a billing  customer. The call needs a wallet sub-account or a bonus in the accounting currency. A bonus counts only until it  ends. Without either, the call returns 404. If the bonus cannot be read, the call goes on. If the wallet  balance cannot be read, the call returns 404, also for up to 10 minutes after that. Requires a DocSpace  admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The call is read-only and buys  nothing, so you can repeat it. To make the purchase, use `PUT api/2.0/portal/payment/updatewallet`. The price  is for the moment of the call and is not reserved. So it can change before the purchase. If the billing  service fails, the call returns 200 with an empty body.
     * @summary Calculate the wallet payment amount
     * @param {PortalPaymentApiCalculateWalletPaymentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public calculateWalletPayment(requestParameters: PaymentApiCalculateWalletPaymentRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).calculateWalletPayment(requestParameters.walletQuantityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns one wallet service on or off for the portal. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. AI tools must be on before you turn on AI search. If it is not, the call returns 403. Turning  off AI tools also turns off AI search. If AI is turned off for the portal, turning on an AI service  returns 403. The call changes data, and you can repeat it with the same body. The call returns all wallet services  that are on after the change. If `service` is not a wallet service, the call returns 400. Turning a service on  does not buy it. To buy units, use `PUT api/2.0/portal/payment/updatewallet`.
     * @summary Switch a wallet service
     * @param {PortalPaymentApiChangeTenantWalletServiceStateRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public changeTenantWalletServiceState(requestParameters: PaymentApiChangeTenantWalletServiceStateRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).changeTenantWalletServiceState(requestParameters.changeWalletServiceStateRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that builds the wallet spending per calendar month as an `xlsx` file. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The call queues the job and returns it. The file is  not ready when the response arrives. The body takes only the period, `startDate` and `endDate`. An empty body  covers the time from the creation of the portal until now. The call cuts the months in the portal time zone,  as `GET api/2.0/portal/payment/customer/usage/monthly` does. Repeat  `GET api/2.0/portal/payment/customer/usage/monthly/report` until `isCompleted` is true. Then take the file  from `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller.  The file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/monthly/report`.  If the build fails, the job ends with `error` filled in. The body has no service filter. For a report per  service, use `POST api/2.0/portal/payment/customer/usage/report`.
     * @summary Start the monthly usage report
     * @param {PortalPaymentApiCreateCustomerMonthlyUsageReportRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public createCustomerMonthlyUsageReport(requestParameters: PaymentApiCreateCustomerMonthlyUsageReportRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).createCustomerMonthlyUsageReport(requestParameters.customerMonthlyUsageReportRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that builds the history of the wallet movements as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/operations`. An empty  body covers the time from the creation of the portal until now. If `serviceName` has a name that the  installation does not sell, the call returns 404. The file marks the AI services paid with the portal\'s own  provider keys, `ai-tools-byok` and `ai-search-byok`, as BYOK. A file built with a name in `serviceName` has  the debit columns and no credit columns. Top-ups and bonus credits are not movements of a service. To see  them, build the file without `serviceName`. Repeat  `GET api/2.0/portal/payment/customer/operationsreport` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/operationsreport`. If the  build fails, the job ends with `error` filled in.
     * @summary Start the operations report
     * @param {PortalPaymentApiCreateCustomerOperationsReportRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public createCustomerOperationsReport(requestParameters: PaymentApiCreateCustomerOperationsReportRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).createCustomerOperationsReport(requestParameters.customerOperationsReportRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts a job that builds the usage of the wallet services as an `xlsx` file. If the portal has no billing  customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call queues the job and returns it. The file is not ready when  the response arrives. The body takes the filters of `GET api/2.0/portal/payment/customer/usage`, except  `mergeByok`. An empty body covers the time from the creation of the portal until now. If `serviceName` has a  name that the installation does not sell, the call returns 404. In the file, `ai-tools-byok` and  `ai-search-byok`, paid with the portal\'s own provider keys, stay separate totals marked BYOK. Repeat  `GET api/2.0/portal/payment/customer/usage/report` until `isCompleted` is true. Then take the file from  `resultFileUrl` or `resultFileId`. The portal saves the file in the My documents section of the caller. The  file counts against the portal storage. Each user has one report of this kind at a time. While it runs, a  repeated call returns the running job. After `isCompleted` becomes true, a repeated call starts a new job that  builds a new file. To stop a running job, use `DELETE api/2.0/portal/payment/customer/usage/report`. If the  build fails, the job ends with `error` filled in. This report does not affect the operations report. To get  the history of the movements, use `POST api/2.0/portal/payment/customer/operationsreport`.
     * @summary Start the service usage report
     * @param {PortalPaymentApiCreateCustomerServiceUsageReportRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public createCustomerServiceUsageReport(requestParameters: PaymentApiCreateCustomerServiceUsageReportRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).createCustomerServiceUsageReport(requestParameters.customerServiceUsageReportRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Creates a spending limit on the AI services, which are AI tools and AI search together. The `scope` field sets  whom the limit applies to. The scope `Total` is for the portal as a whole, and `Global` is for every user  separately. The scope `Custom` is for the user in `userId`. Only `Custom` takes `userId`, and other cases return  400. A personal limit applies to its user instead of the limit for every user. The AI services also check the  limit of the portal. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call changes  data. The call returns 400 if neither `amountValue` nor `quantityValue` is set. With both, the AI services stop  when either is reached. The accounting service can also reject a threshold with 400. An example is a quantity  for services with different units. If the user does not exist, the call returns 404. A second limit of the same  scope or for the same user returns 409. So a repeated call returns 409. To change a limit, use `PUT  api/2.0/portal/payment/servicelimit`. The update call cannot change the scope, the user, or the period later.
     * @summary Create a service limit
     * @param {PortalPaymentApiCreateServiceLimitRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public createServiceLimit(requestParameters: PaymentApiCreateServiceLimitRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).createServiceLimit(requestParameters.createServiceLimitRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes one spending limit on the AI services. This can be the limit of the portal, the limit for every user,  or a personal limit. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The call cannot  be undone. To keep the settings of a limit, turn it off with `PUT api/2.0/portal/payment/servicelimit`  instead. To get a deleted limit back, create a new one with `POST api/2.0/portal/payment/servicelimit`. After  a personal limit is deleted, the limit for every user applies to that user. The call returns 404 if the portal  has no AI service limit with this ID. A repeated call returns 404. The response has no body. If `id` is zero  or negative, the call returns 400.
     * @summary Delete a service limit
     * @param {PortalPaymentApiDeleteServiceLimitRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public deleteServiceLimit(requestParameters: PaymentApiDeleteServiceLimitRequest, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).deleteServiceLimit(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns off every personal spending limit on the AI services. Each user then falls back to the limit for every  user, if it is set. The limit of the portal and the limit for every user do not change. If the portal has no  billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The turned-off limits stop restricting their users  immediately. The portal keeps them, so you can turn each one back on with  `PUT api/2.0/portal/payment/servicelimit`. The call changes data, and a repeated call turns off nothing more.  The call returns the number of limits that it turned off, or 0 if none was in force. To turn off the limit of  one user, use `PUT api/2.0/portal/payment/servicelimit` with `enabled` set to false.
     * @summary Disable the user service limits
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public disableParticipantServiceLimits(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).disableParticipantServiceLimits(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the price list of one wallet service as the accounting service keeps it. Requires a DocSpace admin.  Other callers get 403. It also returns 403 if the installation has no billing or accounting service. The call  is read-only. By default, the list also has retired prices and prices that have not started yet. With  `active=true`, the list has only the prices in force now. A service without prices returns an empty list. The  amounts are in the currency of the service, which the records do not name. The installation caches the list  for all portals for up to an hour. So a change in the accounting service can take an hour to appear. To read  the current prices that the customer sees, use `GET api/2.0/portal/payment/quotas`. If `serviceName` is too  long, the call returns 400. If the accounting service knows no service with this name, the call returns 404. If  it does not answer or fails, the call returns 502.
     * @summary Get the service prices from the accounting service
     * @param {PortalPaymentApiGetAccountingServicePricesRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getAccountingServicePrices(requestParameters: PaymentApiGetAccountingServicePricesRequest, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getAccountingServicePrices(requestParameters.serviceName, requestParameters.active, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the wallet services that run on the portal now. The list has the active add-ons of the plan and the  services that an admin turned on by hand. It also has the Docs Connect trial, which the wallet does not pay  for. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The portal does not need a billing customer. The call is read-only. A subscription service  can have its limit and its usage. For Docs Connect, these are the editor seats and the active editors. For  disk storage, these are the bought units and the used units. An item without a limit is a service whose usage  is not counted this way. The call returns 400 if the Docs Connect service does not know the active Docs  Connect subscription. To read all services that the portal can buy, use  `GET api/2.0/portal/payment/walletservices`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
     * @summary Get the active wallet services
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getActiveServices(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getActiveServices(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the prices of the AI features that the portal pays for from its wallet. The list covers chat models,  embedding models, image models, and web search providers. Requires a DocSpace admin. Other callers get 403. It  also returns 403 if the installation has no billing service or no AI gateway. The call is read-only. Token  prices are per million tokens, and all prices are in the `currency` of the answer. Each entry has the model ID  that the AI operations take. The list does not show what the portal spent. To read the spending, use  `GET api/2.0/portal/payment/customer/usage`. To read the models that the portal bars, use  `GET api/2.0/portal/payment/ai-model/restrictions`. If the billing service has no customer for the portal or  does not answer, the call returns 402. If the AI gateway does not answer or fails, the call returns 502.
     * @summary Get AI model prices
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getAiPrices(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getAiPrices(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the URL of the hosted page that attaches a payment method to the billing account of the portal. Use it  before a wallet top-up or an automatic top-up. Requires a DocSpace admin. Other callers get 403. The call also  returns 403 if the installation has no billing service. The payer is the portal user whose email is the email  of the billing customer. If the portal has a billing customer with an email, only the payer can call it. Other  admins get 403. If the portal already has a payment method, the call returns an empty result. The call is  read-only. The payment provider stores the payment method when the user completes the page. After this,  `GET api/2.0/portal/payment/customerinfo` reports the method as set. The URL carries the email of the caller  and the language of the request. It also carries a currency that the call picks from the IP address of the  caller. The page redirects to `successUrl` or `backUrl` when the user finishes or cancels. If `backUrl` or  `successUrl` is missing, invalid, or too long, the call returns 400. The page buys nothing. To buy a plan, use  `PUT api/2.0/portal/payment/url`.
     * @summary Get the checkout setup page URL
     * @param {PortalPaymentApiGetCheckoutSetupUrlRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCheckoutSetupUrl(requestParameters: PaymentApiGetCheckoutSetupUrlRequest, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCheckoutSetupUrl(requestParameters.backUrl, requestParameters.successUrl, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the money in the portal wallet as the accounting service has it. The answer has a sub-account with its  amount for each currency and the last credit movement. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns an empty result. The call is read-only. The wallet services spend this balance, and `POST  api/2.0/portal/payment/deposit` adds to it. The bonus money is not in this balance: to read it, use `GET  api/2.0/portal/payment/customer/goodwill`. To list the movements, use `GET  api/2.0/portal/payment/customer/operations`. Each call reads the balance from the accounting service, so it is  current right after a top-up too. Only a failed read is cached. A read fails if the service cannot be reached,  answers with an error, or does not know the portal. Then the call returns an empty result for 10 minutes. Use  `refresh=true` to read it again immediately.
     * @summary Get the customer balance
     * @param {PortalPaymentApiGetCustomerBalanceRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerBalance(requestParameters: PaymentApiGetCustomerBalanceRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerBalance(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a page of the top-ups of the portal wallet. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The caller does not have to be the payer. The  call is read-only. The call returns an empty result if the portal has no billing customer or no wallet yet. The  result is also empty if the billing service did not answer when the customer was read. The  filters `status`, `initiator`, and `metadata` are optional. A top-up must match all of them and the period.  The call skips a `metadata` pair whose value is empty or blank. If nothing matches, `collection` is empty. By  default, `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. The call returns 400 if `offset` or `limit` is out of range. If the accounting service rejects  the request or does not answer, the call returns 402. If its answer cannot be read, the call returns 500. A later  retry may succeed. A top-up with `hasInvoice`  true has an invoice. To open it, use `GET api/2.0/portal/payment/customer/deposits/{id}/invoice`. To get the  full history with charges and refunds, use `GET api/2.0/portal/payment/customer/operations`.
     * @summary Get the wallet top-ups
     * @param {PortalPaymentApiGetCustomerDepositsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerDeposits(requestParameters: PaymentApiGetCustomerDepositsRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerDeposits(requestParameters.startDate, requestParameters.endDate, requestParameters.status, requestParameters.initiator, requestParameters.metadata, requestParameters.offset, requestParameters.limit, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the bonus balance of the portal, which the accounting service keeps apart from the wallet. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service. The  call is read-only. Each call reads the balance from the accounting service, so a new bonus shows up immediately.  The account part has a sub-account with its amount for each currency. That amount may still include a credit  that has ended, until the accounting service writes it off. A purchase counts only the rest of the credits in  `lots` that have not ended, up to that amount. If the portal has no billing customer, the  call returns an empty result. It also returns an empty result if the accounting service cannot be read. So treat  an empty result as nothing to show, not as zero. To read the money paid into the wallet, use `GET api/2.0/portal/payment/customer/balance`.
     * @summary Get the bonus balance
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerGoodwill(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerGoodwill(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the billing customer of the portal. It has the billing email, whether a payment method is stored, and  the payer. The payer is the portal user whose email is the billing email. Requires a DocSpace admin. Other  callers get 403. The call is read-only. The call returns an empty result if the installation has no billing  service. It also returns an empty result if the portal has no billing customer. If no portal user has the  billing email, `payer` is empty. Then nobody can call the operations that only the payer can call. By default,  the call reads the customer from the cache. With `refresh=true`, it reads the customer from the billing  provider. Use it right after a payment method is attached.
     * @summary Get the customer information
     * @param {PortalPaymentApiGetCustomerInfoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerInfo(requestParameters: PaymentApiGetCustomerInfoRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerInfo(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the spending of the portal wallet, added up per calendar month. Use it to draw a spending chart.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. If the portal has no billing customer, the call returns an empty result. The call is read-only. The  call cuts the months in the portal time zone. Months without spending are not listed. To list the movements of  a month, use `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/monthly/report`.
     * @summary Get the customer monthly usage
     * @param {PortalPaymentApiGetCustomerMonthlyUsageRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerMonthlyUsage(requestParameters: PaymentApiGetCustomerMonthlyUsageRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerMonthlyUsage(requestParameters.startDate, requestParameters.endDate, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the `xlsx` monthly usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/monthly/report`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the monthly usage report of the caller, not the  operations or service usage reports. An empty result means that the caller has no monthly usage report. Either  none was started, or the job was stopped or removed. Starting a new report removes the completed job. So read  the file link from the first answer with `isCompleted` true.
     * @summary Get the monthly usage report status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerMonthlyUsageReport(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerMonthlyUsageReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a page of the money movements of the portal wallet and its bonus balance. The movements are top-ups,  service charges, refunds, corrections, bonus credits, and bonus expirations. A movement keeps its whole amount  in `credit` or `debit`, and `sources` gives the part on the bonus. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. If the portal has no billing customer, the call returns an empty result.  The call is read-only. All filters are optional. If `serviceName` has a name that the installation does not  sell, the call returns 404. If neither `credit` nor `debit` is set, the list has both directions. AI usage  paid with the portal\'s own provider keys has the service names `ai-tools-byok` and `ai-search-byok`. The  `serviceName` filter accepts them. Such a movement looks like its AI service, with `byok` set. By default,  `offset` is 0 and `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and  `currentPage`. To get the same data as a file, use `POST api/2.0/portal/payment/customer/operationsreport`. To  get the totals per service, use `GET api/2.0/portal/payment/customer/usage`.
     * @summary Get the wallet operations
     * @param {PortalPaymentApiGetCustomerOperationsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerOperations(requestParameters: PaymentApiGetCustomerOperationsRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerOperations(requestParameters.offset, requestParameters.limit, requestParameters.serviceName, requestParameters.startDate, requestParameters.endDate, requestParameters.participantName, requestParameters.credit, requestParameters.debit, requestParameters.type, requestParameters.status, requestParameters.orderBy, requestParameters.orderType, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the `xlsx` operations report that the caller started with  `POST api/2.0/portal/payment/customer/operationsreport`. This is the call to poll. Repeat it until  `isCompleted` is true. While the build runs, `percentage` shows its progress. When the file is ready,  `resultFileId`, `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of  the caller. If the build fails, `error` is filled in. If the portal has no billing customer, the call  returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. It returns only the operations report of the caller, not the service  usage or monthly usage reports. An empty result means that the caller has no operations report. Either none  was started, or the job was stopped or removed. Starting a new report removes the completed job. So read the  file link from the first answer with `isCompleted` true.
     * @summary Get the operations report status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerOperationsReport(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerOperationsReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the consumption and the cost of each wallet service of the portal, added up per service. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  If the portal has no billing customer, the call returns an empty result. The call is read-only. All filters  are optional. The call skips a `metadata` pair whose value is empty or blank. If `serviceName` has a name that  the installation does not sell, the call returns 404. The amounts use the unit of each service. For AI tools,  the unit is tokens, not AI credits. AI usage paid with the  portal\'s own provider keys has totals of its own, `ai-tools-byok` and `ai-search-byok`. They have the title of  their AI service and `byok` set, and `serviceName` accepts these names. With `mergeByok=true`, the call adds  them to the totals of their AI services. To list the charges behind the totals, use  `GET api/2.0/portal/payment/customer/operations`. To get the same figures as a file, use  `POST api/2.0/portal/payment/customer/usage/report`.
     * @summary Get the customer service usage
     * @param {PortalPaymentApiGetCustomerServiceUsageRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerServiceUsage(requestParameters: PaymentApiGetCustomerServiceUsageRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerServiceUsage(requestParameters.serviceName, requestParameters.participantName, requestParameters.status, requestParameters.startDate, requestParameters.endDate, requestParameters.metadata, requestParameters.offset, requestParameters.limit, requestParameters.orderBy, requestParameters.orderType, requestParameters.mergeByok, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the state of the `xlsx` service usage report that the caller started with  `POST api/2.0/portal/payment/customer/usage/report`. This is the call to poll. Repeat it until `isCompleted`  is true. While the build runs, `percentage` shows its progress. When the file is ready, `resultFileId`,  `resultFileName`, and `resultFileUrl` point to it. The file is in the My documents section of the caller. If  the build fails, `error` is filled in. If the portal has no billing customer, the call returns 404. Requires a  DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service.  The call is read-only. It returns only the service usage report of the caller, not the operations or monthly  usage reports. An empty result means that the caller has no service usage report. Either none was started, or  the job was stopped or removed. Starting a new report removes the completed job. So read the file link from  the first answer with `isCompleted` true.
     * @summary Get the service usage report status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getCustomerServiceUsageReport(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getCustomerServiceUsageReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the address of the invoice page for one top-up of the portal wallet. The address is absolute and leads  to the billing provider. A top-up has an invoice only if `hasInvoice` is true. Requires a DocSpace admin.  Other callers get 403. The call also returns 403 if the installation has no billing service. The caller does  not have to be the payer. The call is read-only. Do not store the address. Request it right before the user  opens the invoice. The call returns 404 for an unknown top-up, a top-up without an invoice, or no billing  customer. If the billing or accounting service rejects the request or does not answer, the call returns 402. A  later retry may succeed.
     * @summary Get the top-up invoice
     * @param {PortalPaymentApiGetDepositInvoiceRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getDepositInvoice(requestParameters: PaymentApiGetDepositInvoiceRequest, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getDepositInvoice(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the spending limit on the AI services for every user. It applies to each user separately, if the user  has no personal limit in force. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if  the installation has no billing service. The call is read-only. The answer has no spending, since each user has  their own. To read the spending of each user, use `GET api/2.0/portal/payment/servicelimit/participants`. The  `periodEnd` field shows when the current period ends for everyone, and is null for a lifetime limit. If the  limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Global`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
     * @summary Get the global service limit
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getGlobalServiceLimit(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getGlobalServiceLimit(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether the portal wallet has a top-up that is not finished yet. Call it before the payer tops up the  wallet, to warn about an earlier top-up. It returns those top-ups in `deposits`, oldest first, each with its  amount before tax. The list is empty when no top-up is open. Only the payer can call it. Other callers get 403.  The payer is the portal user whose email is the email of the billing customer. The call also returns 403 if the  installation has no billing service. The call is read-only. It asks the billing service on every call, so the  answer is current. The call blocks nothing. A top-up with `POST api/2.0/portal/payment/deposit` works whatever this call returns. The call  returns 404 if the portal has no billing customer. It also returns 404 if the billing service did not answer  when the customer was read. If the billing service cannot check the top-ups, the call returns 402. It also  returns 402 for a top-up status this version does not know. A later retry may succeed. By default, the limit is  10 calls a minute per user. More calls return 429.
     * @summary Get the open top-up status
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getOpenDeposit(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getOpenDeposit(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns a page of the spending limits on the AI services that apply to the portal users. Each item has what  the user spent in the current period and what is left. Requires a DocSpace admin. Other callers get 403. The  call also returns 403 if the installation has no billing service. If the portal has no billing customer, the  call returns 404. The call is read-only. If the portal has no limits, the page is empty. A personal limit wins  over the limit for every user. An item with the scope `Custom` is a personal limit. An item with the scope  `Global` is the limit for every user. Its ID repeats for each user that it applies to. The list has no  turned-off limits. A user who has not used the AI services yet can be missing. By default, `offset` is 0 and  `limit` is 25. The answer repeats them next to `totalQuantity`, `totalPage`, and `currentPage`. By default,  the newest limits come first. The call returns 400 if `offset`, `limit`, `orderBy`, or `orderType` is out of  range.
     * @summary Get the user service limits
     * @param {PortalPaymentApiGetParticipantServiceLimitsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getParticipantServiceLimits(requestParameters: PaymentApiGetParticipantServiceLimitsRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getParticipantServiceLimits(requestParameters.offset, requestParameters.limit, requestParameters.orderBy, requestParameters.orderType, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the address of the portal page where the payer manages the billing account. The page shows the payment  method, the invoices, and the receipts. The address is relative to the portal root. The call adds `backUrl` to  the address as a query parameter. If the portal has no billing customer, the call returns an empty result to  any caller. The payer is the portal user whose email is the email of the billing customer. Otherwise, only the  payer or the portal owner can call it. Other callers get 403. The call also returns 403 if the installation  has no billing service. The call is read-only. If `backUrl` is not a valid URL or is too long, the call  returns 400. The page buys nothing. To buy a plan, use `PUT api/2.0/portal/payment/url`. To attach a payment  method, use `GET api/2.0/portal/payment/checkoutsetupurl`.
     * @summary Get the billing account page
     * @param {PortalPaymentApiGetPaymentAccountRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getPaymentAccount(requestParameters: PaymentApiGetPaymentAccountRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getPaymentAccount(requestParameters.backUrl, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the currencies of the plan prices for the portal. The first item is always the default currency, USD.  The second item, if any, is the currency of the region of the request. The call finds that region from the IP  address of the caller or the language of the portal owner. If no product has a price in the currency of that  region, the list has only the first item. Requires the EditPortalSettings permission, which the portal owner  and DocSpace admins have. Other callers get 403. The call is read-only. The wallet uses other currencies, the  accounting currencies. To read them with the balance, use `GET api/2.0/portal/payment/customer/balance`.
     * @summary Get the billing currencies
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getPaymentCurrencies(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getPaymentCurrencies(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the quotas that the portal can buy: the paid plans and the wallet services. Each quota has its price,  features, and limits, so you can build a pricing page from the list. Requires the EditPortalSettings  permission, which the portal owner and DocSpace admins have. Other callers get 403. The call is read-only. The  list has only the visible quotas, the newest first. The filters `wallet` and `additional` narrow the list, and  an omitted filter keeps both kinds. If the portal is on a non-profit quota, `additional=false` returns only  that quota. The list does not mark the current quota of the portal. To read it, use  `GET api/2.0/portal/payment/quota`.
     * @summary Get the purchasable quotas
     * @param {PortalPaymentApiGetPaymentQuotasRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getPaymentQuotas(requestParameters: PaymentApiGetPaymentQuotasRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getPaymentQuotas(requestParameters.wallet, requestParameters.additional, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Starts the purchase of a monthly paid plan for the portal and returns the URL of the hosted checkout page.  Nothing is bought until the buyer completes that page. The plan becomes active after the payment provider  confirms the payment. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the  installation has no billing service. The call itself is read-only, so you can repeat it. If the portal already  has a paid plan, the call returns an empty result. If the billing service fails, the call also returns an empty  result. Repeated calls then return it for up to 10 minutes. To change a paid plan, use  `PUT api/2.0/portal/payment/update`. The URL carries the email of the caller and the language of the request.  It also carries a currency that the call picks from the IP address of the caller. The page redirects to  `successUrl` or `backUrl` when the buyer finishes or cancels. Take a monthly plan for `quantity` from  `GET api/2.0/portal/payment/quotas`. The call returns 400 if `quantity` holds more than one product or a  quantity of zero or less. It also returns 400 for a yearly plan or a wallet service. To buy wallet services,  use `PUT api/2.0/portal/payment/updatewallet`. The call returns 402 if the portal already exceeds a limit of  the requested plan. These limits cover admins, users, rooms, AI agents, and storage.
     * @summary Get the payment page URL
     * @param {PortalPaymentApiGetPaymentUrlRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getPaymentUrl(requestParameters: PaymentApiGetPaymentUrlRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getPaymentUrl(requestParameters.paymentUrlRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the price of one unit of each product that the portal can buy. The keys are the product names that  `quantity` takes in the purchase operations. Requires the EditPortalSettings permission, which the portal  owner and DocSpace admins have. Other callers get 403. The call is read-only. All prices are in one currency,  which the call picks from the IP address of the caller. If no product has a price in that currency, the call  uses EUR in Europe and USD elsewhere. A product without a price in the chosen currency has the price 0. So 0  means that the product has no price, not that it is free. To read the currencies of the portal, use  `GET api/2.0/portal/payment/currencies`. To read the current plan with its limits and usage, use  `GET api/2.0/portal/payment/quota`.
     * @summary Get the product prices
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getPortalPrices(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getPortalPrices(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the quota of the portal, paid or free, with the limits of its features and their usage. Any signed-in  user can call it, except a guest. A guest gets 403. The call is read-only. By default, the call reads the plan  from the cache. With `refresh=true`, it reads the plan from the billing service, so use it right after a  purchase. The answer depends on the user type of the caller. A DocSpace admin or the portal owner gets the  price, the due date, and all features. A room admin gets only the `manager`, `room`, `total_size`, and  `statistic` features. A user gets only the `total_size` feature. For a room admin and a user, `price` is an  empty object and `dueDate` is missing. If the plan has the `statistic` feature or the installation is  standalone, every caller gets `usersQuota`, `roomsQuota`, `aiAgentsQuota`, and `tenantCustomQuota`. To read the  quotas that the portal can buy, use `GET api/2.0/portal/payment/quotas`.
     * @summary Get the current plan and limits
     * @param {PortalPaymentApiGetQuotaPaymentInformationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getQuotaPaymentInformation(requestParameters: PaymentApiGetQuotaPaymentInformationRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getQuotaPaymentInformation(requestParameters.refresh, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the AI chat models that no user of the portal can pick. Requires a DocSpace admin. Other callers  get 403. The call is read-only. If the installation has no billing service or AI tools is off, the call returns an  empty set. That answer looks the same as a portal without restrictions. An empty `models` means that every  model of `GET api/2.0/portal/payment/ai-prices` is allowed. The call returns 402 if AI tools is on but the  billing service has no customer or fails. To replace the set, use  `PUT api/2.0/portal/payment/ai-model/restrictions`. If the AI gateway does not answer or fails, the call returns  502.
     * @summary Get restricted AI models
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getRestrictedAiModels(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getRestrictedAiModels(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one spending limit on the AI services of the portal by its ID. A limit applies to the portal as a  whole, to every user, or to one user. Requires a DocSpace admin. Other callers get 403. The call also returns  403 if the installation has no billing service. The call is read-only. The answer has the scope, thresholds,  period, and state of the limit, but no spending. To read the spending of the portal, use  `GET api/2.0/portal/payment/servicelimit/total`. To read the spending of each user, use  `GET api/2.0/portal/payment/servicelimit/participants`. The call returns 404 if the portal has no billing  customer or no AI service limit with this ID. If `id` is zero or negative, the call returns 400.
     * @summary Get a service limit
     * @param {PortalPaymentApiGetServiceLimitRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getServiceLimit(requestParameters: PaymentApiGetServiceLimitRequest, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getServiceLimit(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the unused part of the current paid subscription period of the portal, in money. This is the credit  that `POST api/2.0/portal/payment/subscription/movetowallet` moves to the wallet. If the portal has no billing  customer, the call returns 404. The payer is the portal user whose email is the email of the billing customer.  Only the payer can call it. Other callers get 403. The call also returns 403 if the installation has no  billing service. The call is read-only. If the plan is a trial, the call returns 402. It also returns 402 if  the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It also returns 402 if  the billing service fails or cannot be reached. If the paid plan has no subscription, the call returns 404. If  the paid plan is a wallet product or has no product ID, the call returns 400. The figures are for the moment  of the call, so they change between calls.
     * @summary Get the subscription balance information
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getSubscriptionBalanceInfo(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getSubscriptionBalanceInfo(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the wallet services that an admin turned on for the portal by hand. The services that the plan pays  for are not listed. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. The portal does not need a billing customer. The call is read-only. If no  service was turned on, `enabledServices` is empty. To read the services that run on the portal, use  `GET api/2.0/portal/payment/activeservices`. To change one entry, use  `POST api/2.0/portal/payment/servicestate`.
     * @summary Get the wallet service settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getTenantWalletServiceSettings(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getTenantWalletServiceSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the automatic top-up settings of the portal wallet. Requires a DocSpace admin. Other callers get 403.  The portal does not need a billing customer or a billing service. The call is read-only. If the portal never set  up the top-up, the call returns the defaults. Then `enabled` is false, `currency` is null, and `minBalance` and  `upToBalance` are 0. These zeros are out of range for `POST api/2.0/portal/payment/topupsettings`. So send real  values instead of the defaults. Until the portal first saves the settings, `lastModified` is  `0001-01-01T00:00:00`. The portal sets `lowBalanceThreshold` and `lowBalanceNotified`. You cannot set them. A  save with `enabled` true clears `lowBalanceNotified`, and one with false resets `lowBalanceThreshold`.
     * @summary Get the auto top-up settings
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getTenantWalletSettings(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getTenantWalletSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the spending limit on the AI services for the portal as a whole. The spending of all users counts  towards this limit. The answer also has the spending in the current period and what is left. What is left  already subtracts the expected cost of AI operations that still run. Requires a DocSpace admin. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call is read-only. The AI  services check this limit together with the limits of the users. So a user can reach it before their own limit.  If the limit is not set or was deleted, the call returns 200 with a null `response`. To create it, use `POST  api/2.0/portal/payment/servicelimit` with the scope `Total`. A turned-off limit is returned with `enabled`  false. If the portal has no billing customer, the call returns 404.
     * @summary Get the portal service limit
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getTotalServiceLimit(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getTotalServiceLimit(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns one wallet service by its name. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. The call returns 404 if the installation  does not sell the service. It also returns 404 for AI tools and AI search while AI is turned off for the  portal. If `service` is empty or is not a wallet service, the call returns 400. The item has the fields of an  item of `GET api/2.0/portal/payment/walletservices`. Unlike that list, it does not group the variants of a  service in `innerServices`. The price is in the currency of the request.
     * @summary Get a wallet service
     * @param {PortalPaymentApiGetWalletServiceRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getWalletService(requestParameters: PaymentApiGetWalletServiceRequest, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getWalletService(requestParameters.service, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns every service that the portal can pay for from its wallet. The services are extra admins, disk  storage, backup, AI tools, AI search, and Docs Connect. Each item has the price of a unit, the unit, and  whether the service is turned on. Requires the EditPortalSettings permission, which the portal owner and  DocSpace admins have. Other callers get 403. The call is read-only. Variants of one service form a group. The  visible variant holds the others in `innerServices`. If AI is turned off for the portal, the list has no AI  services. To read the services that run on the portal, use `GET api/2.0/portal/payment/activeservices`. To  read one service, use `GET api/2.0/portal/payment/walletservice`. To turn a service on or off, use  `POST api/2.0/portal/payment/servicestate`.
     * @summary Get wallet services
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public getWalletServices(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).getWalletServices(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Ends the paid subscription of the portal and moves the portal to the wallet. First, the call adds the unused  balance of the period to the wallet. If the wallet and the bonus balance fall short, it tops up the wallet from  the payment method. Then it buys the requested admins as a wallet service and spends the bonus first. To read  the credit beforehand, use `GET api/2.0/portal/payment/subscription/balance`. The payer is the user with the  email of the billing customer. Only the payer can call it. Other callers get 403. The call spends money and  cannot be undone. Do not repeat it. It returns `true` if it bought the admins. If the purchase fails, it returns  `false` with 200. The portal then stays on the wallet with the moved money. To buy the admins after that, use  `Add` in `PUT api/2.0/portal/payment/updatewallet`. With a delayed payment method, the wallet and the bonus must  already cover the price. By default, the limit is 10 calls a minute per user. More calls return 429. The call  returns 403 if the installation has no billing service or the customer has no payment method. It returns 404 if  the portal has no billing customer or its paid plan has no subscription. The call returns 400 if `quantity`  names a product other than `adminwallet` or `adminwalletyear`. These are the monthly and the yearly admins  plans. A monthly subscription moves to `adminwallet` only, and a yearly one to `adminwalletyear` only. If  the plan does not have the period of the subscription, the call returns 400. The call also returns 400 for  zero admins or fewer than the portal already has. It also returns 400 if the paid plan is a wallet product.  The call returns 402 if the plan  is a trial or the balance cannot be moved. It also returns 402 if the tariff is restricted, as `restricted` of  `GET api/2.0/portal/tariff` shows. Two errors come after the subscription has ended. If the wallet and  the bonus still fall short after the top-up, the call returns 402. If the wallet balance cannot be read, the  call returns 404.
     * @summary Move the subscription to the wallet
     * @param {PortalPaymentApiMoveSubscriptionToWalletRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public moveSubscriptionToWallet(requestParameters: PaymentApiMoveSubscriptionToWalletRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).moveSubscriptionToWallet(requestParameters.quantityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends a message from the portal to the ONLYOFFICE sales team. Use it to ask for a quote, an invoice, or a plan  that cannot be bought online. The team sends the answer to `email`. Requires a DocSpace admin. Other callers  get 403. The call queues an email and changes no plan, quota, or payment. Do not repeat it. Each call sends  the message again. The response has no body. The call returns 400 if `email` is not a valid address or a field  is empty. By default, the limit is 10 calls a minute per user. More calls return 429.
     * @summary Contact the sales team
     * @param {PortalPaymentApiSendPaymentRequestRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public sendPaymentRequest(requestParameters: PaymentApiSendPaymentRequestRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).sendPaymentRequest(requestParameters.salesRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the same personal spending limit on the AI services for each listed portal user. It replaces the personal  limit that a user already has and turns it on. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call returns 400 if neither `amountValue` nor `quantityValue` is set. If a user in `userIds` does  not exist, the call returns 404. The call changes data. A user listed twice gets one limit. The call returns  400 for an empty list or more than 1000 users. So split a larger group into several calls. Unlike  `PUT api/2.0/portal/payment/servicelimit`, this call sets the whole limit. So a threshold that you leave out  is removed. The period can change. A lifetime limit that stays lifetime keeps its count. Each personal limit  applies instead of the limit for every user. The AI services also check the limit of the portal. You can  repeat the call with the same body. The accounting service can reject a threshold with 400. The call returns  the number of personal limits that it set. To list them, use  `GET api/2.0/portal/payment/servicelimit/participants`.
     * @summary Set the user service limits
     * @param {PortalPaymentApiSetParticipantServiceLimitsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public setParticipantServiceLimits(requestParameters: PaymentApiSetParticipantServiceLimitsRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).setParticipantServiceLimits(requestParameters.setParticipantServiceLimitsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Replaces the whole set of AI chat models that are barred on the portal. To bar one more model, send it together  with the models already barred. To lift a restriction, leave the model out. An empty set lifts all restrictions.  First, read the current set from `GET api/2.0/portal/payment/ai-model/restrictions`. Take the model IDs from  `GET api/2.0/portal/payment/ai-prices`. If the portal has no billing customer, the call returns 404. AI tools  must be on, and you turn it on with `POST api/2.0/portal/payment/servicestate`. While AI tools is off, the call  returns 403. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the installation has no  billing service or no AI gateway. The call changes data, and you can repeat it with the same body. The set  applies from the next AI request. The AI gateway applies the new set from the next AI request, also in open  conversations. The call returns the stored set. If `models` is missing or has a null entry, the call returns  400. If the billing service does not answer, the call returns 402. If the AI gateway does not answer or fails,  the call returns 502.
     * @summary Set restricted AI models
     * @param {PortalPaymentApiSetRestrictedAiModelsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public setRestrictedAiModels(requestParameters: PaymentApiSetRestrictedAiModelsRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).setRestrictedAiModels(requestParameters.setRestrictedAiModelsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns the automatic top-up of the portal wallet on or off and sets its thresholds. While it is on, the portal  charges the payment method when the balance falls below `minBalance`. The charge brings the balance up to  `upToBalance` in `currency`. If the portal has no billing customer or no wallet balance, the call returns 404.  To create the balance, top up the wallet once with `POST api/2.0/portal/payment/deposit`. The payer is the  portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The body replaces all stored  settings, and an omitted body resets them to the defaults. The call returns 400 if `minBalance` or  `upToBalance` is missing or out of range. It also returns 400 if `upToBalance` is not greater than  `minBalance`. If the wallet has no sub-account in `currency`, the call returns 400 and keeps the stored  settings. The call accepts `lowBalanceThreshold`, `lowBalanceNotified`, and `lastModified` but ignores  them. The call changes data but charges nothing. You can repeat it with the same body. Turning the top-up on  also resets the low-balance warning. The call returns the settings as the portal saved them.
     * @summary Set the auto top-up settings
     * @param {PortalPaymentApiSetTenantWalletSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public setTenantWalletSettings(requestParameters: PaymentApiSetTenantWalletSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).setTenantWalletSettings(requestParameters.tenantWalletSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stops the `xlsx` monthly usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/monthly/report` can still return the job for a short time. You can repeat  the call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or service usage reports. A finished report keeps its file in My documents.
     * @summary Terminate the monthly usage report
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public terminateCustomerMonthlyUsageReport(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).terminateCustomerMonthlyUsageReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stops the `xlsx` operations report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/operationsreport` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the service  usage or monthly usage reports. A finished report keeps its file in My documents.
     * @summary Terminate the operations report
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public terminateCustomerOperationsReport(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).terminateCustomerOperationsReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Stops the `xlsx` service usage report that the caller has running and removes its job. Use it for a report with  wrong filters or a report that is no longer needed. If the portal has no billing customer, the call returns 404.  Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing  service. The call queues a stop request for the worker that builds the file. So `GET  api/2.0/portal/payment/customer/usage/report` can still return the job for a short time. You can repeat the  call. It also deletes a finished report job. Without a job, it does nothing. The response has no body. A 200  response means that the stop was requested, not that a report was stopped. The call does not stop the operations  or monthly usage reports. A finished report keeps its file in My documents.
     * @summary Terminate the service usage report
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public terminateCustomerServiceUsageReport(options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).terminateCustomerServiceUsageReport(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Charges the payment method of the portal and adds the amount to the portal wallet. The wallet services are  paid from this balance. If the portal has no billing customer, the call returns 404. It also returns 404 if the  billing service did not answer when the customer was read. Nothing is charged then. If the customer has no  payment method, the call returns 403. To attach one, use `GET api/2.0/portal/payment/checkoutsetupurl`. The  payer is the portal user whose email is the email of the billing customer. Only the payer can call it. Other  callers get 403. The call also returns 403 if the installation has no billing service. The call spends money.  Do not repeat it. Each call charges the payment method again. The call returns `true` if the payment provider  accepted the charge, and `false` if it declined it. If the billing service rejects the request, fails, or does not  answer, the call returns 402. If the answer cannot be read, the call returns 500. Then the charge may still have  gone through. After a 402, a 500, or a timeout, check the balance before you repeat the call. With a delayed  payment method, the balance shows the money only after the transfer settles. To find a top-up that is still  open, use `GET api/2.0/portal/payment/deposit/open`. The call returns 400 if `currency`  is not a supported accounting currency or `amount` is out of range. To read the new balance, use  `GET api/2.0/portal/payment/customer/balance`. By default, the limit is 10 calls a minute per user. More calls  return 429.
     * @summary Top up the wallet
     * @param {PortalPaymentApiTopUpDepositRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public topUpDeposit(requestParameters: PaymentApiTopUpDepositRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).topUpDeposit(requestParameters.topUpDepositRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the number of admins that the paid plan of the portal covers. The payment provider bills the  difference to the payment method on file. The portal needs a plan bought with  `PUT api/2.0/portal/payment/url`. If the portal has no billing customer, the call returns 404. The payer is  the portal user whose email is the email of the billing customer. Only the payer can call it. Other callers  get 403. The call also returns 403 if the installation has no billing service. The call spends money. If the  provider accepted the change, a repeated call with the same quantity returns 400. The call returns `true` if  the provider accepted the change. It returns `false` if the provider declined it, or if the call failed or  timed out. After a failure the change may still be applied, so check the plan before you repeat the call. On  a priced plan, `quantity` must name the current plan from `GET api/2.0/portal/payment/quota`. The call  returns 400 for more than one product, another plan, or a wallet service. It returns 402 if the portal  already exceeds a limit of the plan in the new quantity. By default, the limit is 10 calls a minute per user.  More calls return 429. To buy wallet services, use `PUT api/2.0/portal/payment/updatewallet`.
     * @summary Change the subscription quantity
     * @param {PortalPaymentApiUpdatePaymentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public updatePayment(requestParameters: PaymentApiUpdatePaymentRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).updatePayment(requestParameters.quantityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the thresholds of a spending limit on the AI services, or turns it off and on with `enabled`. If the  portal has no billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call  also returns 403 if the installation has no billing service. The call changes data, but only in the fields that  you send. An omitted threshold keeps its value, so you cannot remove a threshold here. To remove one, delete the  limit with `DELETE api/2.0/portal/payment/servicelimit/{id}`. Then create it again with `POST  api/2.0/portal/payment/servicelimit`. This is also the way to change the scope or the user. `PUT  api/2.0/portal/payment/servicelimit/participants` can change the period of a personal limit. A turned-off limit  stops restricting the AI services immediately. A new threshold applies from the next AI operation. If it is  below the spending, the AI services stop until the period ends. You can repeat the call with the same body. The  call returns 404 if the portal has no AI service limit with this ID. The accounting service can reject a  threshold with 400. An example is a quantity for services with different units.
     * @summary Update a service limit
     * @param {PortalPaymentApiUpdateServiceLimitRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public updateServiceLimit(requestParameters: PaymentApiUpdateServiceLimitRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).updateServiceLimit(requestParameters.updateServiceLimitRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Buys units of a wallet service, or schedules the quantity of the service for the next period. The mode comes  from `productQuantityType`. With `Add`, the call buys the units immediately and pays for them from the portal  wallet. With `Set`, the call charges nothing and changes the quantity from the next period. With `Set`, an  empty quantity cancels a change that was scheduled earlier. With a zero quantity, the portal does not renew the  service at the next period. The call returns 400 for `Renew` and `Sub`. If the portal has no billing customer,  the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the  installation has no billing service. An `Add` call spends money. Do not repeat an `Add` call. Each call buys  the units again. You can repeat a `Set` call with the same body. With `Add`, the call needs a wallet  sub-account or a bonus in the accounting currency. A bonus counts only until it ends. Without either, the call  returns 404. A wallet that was never topped up has no sub-account. If the bonus cannot be read, the call goes  on. If the wallet balance cannot be read, the call returns 404. The wallet money and the bonus balance together must cover the price. The bonus is spent first. If the  billing service declines the purchase, fails, or cannot be reached, the call returns 402. The call returns 402  for an add-on if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows.  A trial plan passes this check. The call returns 400  if the quantity is below the minimum of the service. By default, the minimum is 100 units for disk storage and  10 for Docs Connect Dev Pack. With `Add`, the minimum for admins is the number  of admins the portal already has. With `Add`, the call checks the minimum only while the portal does not have  the service yet. With `Add`, an empty or zero quantity also returns 400. The admins plan has two products,  the monthly `adminwallet` and the yearly `adminwalletyear`. With `Add`, a request for one returns 400 while  the portal has the other. A plan whose period has ended does not count. For this check, the call asks the  billing service for the current plans. If the billing service answers that request with an error or cannot  be reached, the call returns 402. The call buys nothing then. If  another purchase of an admins plan is still running for the portal, the call returns 409. It buys nothing  then, so you can repeat it. While Docs Connect is active, a  request for Docs Connect Dev Pack returns 400. To move to Docs Connect Dev Pack, use  `POST api/2.0/settings/docscloud/switchtodevpack`. While Docs Connect Dev Pack is active, `Set` with Docs  Connect schedules the return to it. The return happens at the next period and needs a quantity above zero. In  this case, `Add` with Docs Connect returns 400. With `Add`, the call returns `true`. With `Set`, it returns  `true`, or `false` if the portal does not have the service or cannot save the change. By default, the limit  is 10 calls a minute per user. More calls return 429. To get the price first, use  `PUT api/2.0/portal/payment/calculatewallet`.
     * @summary Change a wallet service quantity
     * @param {PortalPaymentApiUpdateWalletPaymentRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PaymentApi
     */
    public updateWalletPayment(requestParameters: PaymentApiUpdateWalletPaymentRequest = {}, options?: RawAxiosRequestConfig) {
        return PaymentApiFp(this.configuration).updateWalletPayment(requestParameters.walletQuantityRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

