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
import type { CreateWebhooksConfigRequestDto } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { UpdateWebhooksConfigRequestDto } from '../../models';
// @ts-ignore
import type { WebhookGroupStatus } from '../../models';
// @ts-ignore
import type { WebhookRetryRequestDto } from '../../models';
// @ts-ignore
import type { WebhookTrigger } from '../../models';
// @ts-ignore
import type { WebhookTriggerArrayWrapper } from '../../models';
// @ts-ignore
import type { WebhooksConfigWithStatusArrayWrapper } from '../../models';
// @ts-ignore
import type { WebhooksConfigWrapper } from '../../models';
// @ts-ignore
import type { WebhooksLogArrayWrapper } from '../../models';
// @ts-ignore
import type { WebhooksLogWrapper } from '../../models';
/**
 * WebhooksApi - axios parameter creator
 * @export
 */
export const WebhooksApiAxiosParamCreator = function (configuration?: Configuration) {
    let fields: string | undefined;
    
    return {
        withFields: (f: string) => {
            fields = f;
        },
        /**
         * Creates a webhook subscription of the portal. The portal then posts a signed JSON payload to `uri` when a  subscribed event happens. Any signed-in user can call it, except a guest. A guest gets 403. If the portal  restricts the developer tools, only DocSpace admins can call it. Other callers then get 403. The call changes  data. A repeated call with the same `name` and `uri` returns 400. The response never contains the secret key.  Before saving, the call sends a HEAD request to `uri` and does not follow redirects. If you leave out `ssl`, it  is `true` for an `https` address and `false` for an `http` one. If `triggers` is 0, the subscription gets every  event that the role of its creator allows. To find the triggers your role allows, use  `GET api/2.0/settings/webhook/triggers`. A subscription delivers only while it is on, and only events that its  creator can see. The call returns 400 if `name` or `uri` is empty, a value is too long, or `uri` is not allowed.  It also returns 400 if `uri` answers the HEAD request with an error code. It also returns 400 if `secretKey`  breaks the password rules or your role does not allow a trigger. For user or group events, `targetId` must name  a user or group that you can see. If it does not, the call returns 400.
         * @summary Create a webhook
         * @param {CreateWebhooksConfigRequestDto} [createWebhooksConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-webhook/
         */
        createWebhook: async (createWebhooksConfigRequestDto?: CreateWebhooksConfigRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhook`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(createWebhooksConfigRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Turns a webhook subscription on or off and keeps its other parameters. The call reads only `id` and `enabled`  from the body. The schema still requires `name` and `uri`, but the call ignores their values. To change other  fields, use `PUT api/2.0/settings/webhook`. Any signed-in user can call it, except a guest. A guest gets 403.  The portal owner and DocSpace admins can switch any subscription. Other users can switch only the subscriptions  they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace  admins get 403 too. The call changes data. You can repeat it with the same body. If no subscription has this  `id`, the call returns 404 before the access check. Turning a subscription off checks nothing. Turning it on  checks the stored values again. The call sends a HEAD request to the stored address. It checks the stored secret  against the current password rules. It checks the stored triggers against the current role of the subscription\'s  creator. If any of these checks fails, the call returns 400. So you cannot turn on a subscription whose address  no longer answers. A deleted `targetId` is not checked. Update the subscription first.
         * @summary Switch a webhook on or off
         * @param {UpdateWebhooksConfigRequestDto} [updateWebhooksConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for enableWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/enable-webhook/
         */
        enableWebhook: async (updateWebhooksConfigRequestDto?: UpdateWebhooksConfigRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhook/enable`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateWebhooksConfigRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Returns the webhook subscriptions of the portal, each with the outcome of its last delivery. Any signed-in  user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools, only DocSpace  admins can call it. Other callers then get 403. To read this setting, use  `GET api/2.0/settings/devtoolsaccess`. The portal owner and DocSpace admins see every subscription. Other  users see only the subscriptions they created. The call is read-only. The response never contains the secret  key. The list has no paging and no fixed order. An empty list means that the caller has no subscriptions. To  create a subscription, use `POST api/2.0/settings/webhook`. To read single deliveries, use  `GET api/2.0/settings/webhooks/log`.
         * @summary Get the portal webhooks
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantWebhooks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-webhooks/
         */
        getTenantWebhooks: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhook`;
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
         * Returns the events that a webhook subscription can listen to. Any signed-in user can call it, including a guest.  The developer tools restriction does not apply here. The call is read-only. The list is the same for every  portal and has no paging. It shows user, group, file, folder, room, form, agent, skill set, and knowledge base  events, in this order. To build `triggers`, add the `id` values of the wanted events. The entry `*` has the  value 0 and means every event that the role of the creator allows. Use it alone. The `available` field shows  whether your role can subscribe to the event. The list also includes the events that your role cannot use. The  portal refuses such an event when you create or change a subscription.
         * @summary Get the webhook triggers
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebhookTriggers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhook-triggers/
         */
        getWebhookTriggers: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhook/triggers`;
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
         * Returns the delivery log of the portal webhooks, newest first. Each record is one delivery of an event.  Automatic retries update the same record. A manual retry adds a new record with the same `eventId`. Any  signed-in user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools,  only DocSpace admins can call it. Other callers then get 403. Users who are not DocSpace admins see only the  deliveries of their own subscriptions. For them, the call replaces `userId` with their own ID. The call is  read-only. The call pages with `startIndex` and `count`, up to 100 records a page. The response gives the  number of matching records in `total`. All filters combine with AND. A `groupStatus` or `trigger` of 0 means  no filter. To get every record of one event, filter by its `eventId`. With the `id` of a manual retry record  as `eventId`, the call returns only that record. If `count` is out of its range, the call returns 400.
         * @summary Get the webhook delivery log
         * @param {string} [deliveryFrom] The earliest delivery moment a record may carry. Records of attempts still on their way have no delivery  moment yet and fall outside any bound set here.
         * @param {string} [deliveryTo] The latest delivery moment a record may carry. All the filters combine with AND, so it narrows whatever the  other ones already kept.
         * @param {string} [hookUri] The subscription target address, matched in full rather than as a prefix. Filtering by `configId` is the  reliable way to pick one subscription, since several may share an address.
         * @param {number} [configId] The subscription whose deliveries are kept, by the `id` that `GET api/2.0/settings/webhook` reports.
         * @param {number} [eventId] One event, by the `eventId` of its delivery records, which is also the `event.id` the receiver got.
         * @param {WebhookGroupStatus} [groupStatus] The classes of answered status to keep, as a bitmask; 0 keeps every record whatever the target answered.
         * @param {string} [userId] The member whose subscriptions the records belong to, by portal user ID - who created the subscription, not  who caused the event. For a caller who is not a DocSpace administrator it is overwritten with the caller own  ID, so such a caller never sees another member deliveries whatever is sent here.
         * @param {WebhookTrigger} [trigger] The single event kind to keep; 0 keeps every kind. It names one trigger rather than a mask of several, unlike  the `triggers` a subscription is created with.
         * @param {number} [count] How many records one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them; the number of records matching the filter comes back as `total` beside the page.
         * @param {number} [startIndex] How many matching records to skip before the page begins, counting from the newest. Advance it by `count` to  walk back through the log.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebhooksLogs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhooks-logs/
         */
        getWebhooksLogs: async (deliveryFrom?: string, deliveryTo?: string, hookUri?: string, configId?: number, eventId?: number, groupStatus?: WebhookGroupStatus, userId?: string, trigger?: WebhookTrigger, count?: number, startIndex?: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhooks/log`;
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

            if (deliveryFrom !== undefined) {
                localVarQueryParameter['deliveryFrom'] = (deliveryFrom as any instanceof Date) ?
                    (deliveryFrom as any).toISOString() :
                    deliveryFrom;
            }

            if (deliveryTo !== undefined) {
                localVarQueryParameter['deliveryTo'] = (deliveryTo as any instanceof Date) ?
                    (deliveryTo as any).toISOString() :
                    deliveryTo;
            }

            if (hookUri !== undefined) {
                localVarQueryParameter['hookUri'] = hookUri;
            }

            if (configId !== undefined) {
                localVarQueryParameter['configId'] = configId;
            }

            if (eventId !== undefined) {
                localVarQueryParameter['eventId'] = eventId;
            }

            if (groupStatus !== undefined) {
                localVarQueryParameter['groupStatus'] = groupStatus;
            }

            if (userId !== undefined) {
                localVarQueryParameter['userId'] = userId;
            }

            if (trigger !== undefined) {
                localVarQueryParameter['trigger'] = trigger;
            }

            if (count !== undefined) {
                localVarQueryParameter['count'] = count;
            }

            if (startIndex !== undefined) {
                localVarQueryParameter['startIndex'] = startIndex;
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
         * Deletes a webhook subscription of the portal by its `id`. The portal then stops queueing its events. Any  signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can delete  any subscription. Other users can delete only the subscriptions they created and get 403 for others. If the  portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call cannot be  undone. A repeated call returns 404. The response returns the subscription as it was before the deletion,  without the secret key. To restore a subscription, create it again with `POST api/2.0/settings/webhook`. It  then gets a new `id`, and you must send the secret key again. To pause deliveries and keep the settings, use  `PUT api/2.0/settings/webhook/enable`. If no subscription has this `id`, the call returns 404.
         * @summary Remove a webhook
         * @param {number} id The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for removeWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-webhook/
         */
        removeWebhook: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('removeWebhook', 'id', id)

            const localVarPath = `/api/2.0/settings/webhook/{id}`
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
         * Sends one past webhook delivery again. The path `id` is a delivery record from  `GET api/2.0/settings/webhooks/log`, not a subscription. Any signed-in user can call it, except a guest. A  guest gets 403. The portal owner and DocSpace admins can retry any delivery. Other users can retry only  deliveries of their own subscriptions and get 403 for others. If the portal restricts the developer tools,  users who are not DocSpace admins get 403 too. The call queues work. It returns a new delivery record with its  own `id`, the old `eventId`, and the caller in `retriedBy`. The old record keeps its outcome. Each call queues  a new delivery and stops the deliveries queued earlier for the event. The receiver gets the same event ID in a  body that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with  `eventId` set to the returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means  success, and an empty one means that the portal gave up. On the default schedule, the portal tries six more  times over about 18 hours. The call is rate limited. More calls return 429. If `id` is 0, the call  returns 400. If no delivery record has this `id`, the call returns 404. It returns 409 and queues nothing for  an event being sent now, a disabled subscription, or an outdated record.
         * @summary Retry a webhook delivery
         * @param {number} id The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for retryWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhook/
         */
        retryWebhook: async (id: number, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'id' is not null or undefined
            assertParamExists('retryWebhook', 'id', id)

            const localVarPath = `/api/2.0/settings/webhook/{id}/retry`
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
         * Sends several past webhook deliveries again. The body lists delivery records from  `GET api/2.0/settings/webhooks/log` in `ids`. Any signed-in user can call it, except a guest. A guest  gets 403. If the portal restricts the developer tools, only DocSpace admins can call it. Other callers then  get 403. The call queues work. For each record, it queues a new delivery of the same event and returns the new  record. Each new record has its own `id`, the old `eventId`, and the caller in `retriedBy`. Each call also  stops the deliveries queued earlier for these events. The call retries each event once and skips other records  of the same event. It also skips unknown records and records that it cannot queue now. Users who are not  DocSpace admins can retry only records of their own subscriptions. The call skips other records for them. So  compare the response with `ids`. An empty `ids` queues nothing. Each receiver gets the same event ID in a body  that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with `eventId` set  to each returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means success, and an  empty one means that the portal gave up. The call is rate limited. More calls return 429. If `ids` has more  than 100 records, the call returns 400. To learn why the call skipped a record, use  `PUT api/2.0/settings/webhook/{id}/retry`.
         * @summary Retry webhook deliveries
         * @param {WebhookRetryRequestDto} [webhookRetryRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for retryWebhooks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhooks/
         */
        retryWebhooks: async (webhookRetryRequestDto?: WebhookRetryRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhook/retry`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(webhookRetryRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes all parameters of a webhook subscription that the body names by `id`. The call overwrites every stored  field with the body. So a left-out `enabled`, `triggers`, or `targetId` becomes `false`, 0, or empty. First  read the current values with `GET api/2.0/settings/webhook`. Then send back the values that must stay. Two  fields are exceptions. An empty `secretKey` keeps the stored secret. A left-out `ssl` keeps the stored  setting. So pass `ssl` when you move the target between `http` and `https`. Any signed-in user can call it,  except a guest. A guest gets 403. The portal owner and DocSpace admins can change any subscription. Other  users can change only the subscriptions they created and get 403 for others. If the portal restricts the  developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with  the same body. A missing `name` or `uri` returns 400 before any other check. If no subscription has this `id`,  the call returns 404 before the access check. Then the call checks the body as `POST api/2.0/settings/webhook`  does. It checks the triggers against the role of the subscription\'s creator, not of the caller. If a check  fails, the call returns 400. To turn a subscription on or off only, use `PUT api/2.0/settings/webhook/enable`.
         * @summary Update a webhook
         * @param {UpdateWebhooksConfigRequestDto} [updateWebhooksConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-webhook/
         */
        updateWebhook: async (updateWebhooksConfigRequestDto?: UpdateWebhooksConfigRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/webhook`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateWebhooksConfigRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * WebhooksApi - functional programming interface
 * @export
 */
export const WebhooksApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = WebhooksApiAxiosParamCreator(configuration)
    return {
        /**
         * Creates a webhook subscription of the portal. The portal then posts a signed JSON payload to `uri` when a  subscribed event happens. Any signed-in user can call it, except a guest. A guest gets 403. If the portal  restricts the developer tools, only DocSpace admins can call it. Other callers then get 403. The call changes  data. A repeated call with the same `name` and `uri` returns 400. The response never contains the secret key.  Before saving, the call sends a HEAD request to `uri` and does not follow redirects. If you leave out `ssl`, it  is `true` for an `https` address and `false` for an `http` one. If `triggers` is 0, the subscription gets every  event that the role of its creator allows. To find the triggers your role allows, use  `GET api/2.0/settings/webhook/triggers`. A subscription delivers only while it is on, and only events that its  creator can see. The call returns 400 if `name` or `uri` is empty, a value is too long, or `uri` is not allowed.  It also returns 400 if `uri` answers the HEAD request with an error code. It also returns 400 if `secretKey`  breaks the password rules or your role does not allow a trigger. For user or group events, `targetId` must name  a user or group that you can see. If it does not, the call returns 400.
         * @summary Create a webhook
         * @param {CreateWebhooksConfigRequestDto} [createWebhooksConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-webhook/
         */
        async createWebhook(createWebhooksConfigRequestDto?: CreateWebhooksConfigRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksConfigWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createWebhook(createWebhooksConfigRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.createWebhook']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns a webhook subscription on or off and keeps its other parameters. The call reads only `id` and `enabled`  from the body. The schema still requires `name` and `uri`, but the call ignores their values. To change other  fields, use `PUT api/2.0/settings/webhook`. Any signed-in user can call it, except a guest. A guest gets 403.  The portal owner and DocSpace admins can switch any subscription. Other users can switch only the subscriptions  they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace  admins get 403 too. The call changes data. You can repeat it with the same body. If no subscription has this  `id`, the call returns 404 before the access check. Turning a subscription off checks nothing. Turning it on  checks the stored values again. The call sends a HEAD request to the stored address. It checks the stored secret  against the current password rules. It checks the stored triggers against the current role of the subscription\'s  creator. If any of these checks fails, the call returns 400. So you cannot turn on a subscription whose address  no longer answers. A deleted `targetId` is not checked. Update the subscription first.
         * @summary Switch a webhook on or off
         * @param {UpdateWebhooksConfigRequestDto} [updateWebhooksConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for enableWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/enable-webhook/
         */
        async enableWebhook(updateWebhooksConfigRequestDto?: UpdateWebhooksConfigRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksConfigWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.enableWebhook(updateWebhooksConfigRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.enableWebhook']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the webhook subscriptions of the portal, each with the outcome of its last delivery. Any signed-in  user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools, only DocSpace  admins can call it. Other callers then get 403. To read this setting, use  `GET api/2.0/settings/devtoolsaccess`. The portal owner and DocSpace admins see every subscription. Other  users see only the subscriptions they created. The call is read-only. The response never contains the secret  key. The list has no paging and no fixed order. An empty list means that the caller has no subscriptions. To  create a subscription, use `POST api/2.0/settings/webhook`. To read single deliveries, use  `GET api/2.0/settings/webhooks/log`.
         * @summary Get the portal webhooks
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getTenantWebhooks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-webhooks/
         */
        async getTenantWebhooks(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksConfigWithStatusArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getTenantWebhooks(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.getTenantWebhooks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the events that a webhook subscription can listen to. Any signed-in user can call it, including a guest.  The developer tools restriction does not apply here. The call is read-only. The list is the same for every  portal and has no paging. It shows user, group, file, folder, room, form, agent, skill set, and knowledge base  events, in this order. To build `triggers`, add the `id` values of the wanted events. The entry `*` has the  value 0 and means every event that the role of the creator allows. Use it alone. The `available` field shows  whether your role can subscribe to the event. The list also includes the events that your role cannot use. The  portal refuses such an event when you create or change a subscription.
         * @summary Get the webhook triggers
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebhookTriggers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhook-triggers/
         */
        async getWebhookTriggers(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhookTriggerArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWebhookTriggers(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.getWebhookTriggers']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the delivery log of the portal webhooks, newest first. Each record is one delivery of an event.  Automatic retries update the same record. A manual retry adds a new record with the same `eventId`. Any  signed-in user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools,  only DocSpace admins can call it. Other callers then get 403. Users who are not DocSpace admins see only the  deliveries of their own subscriptions. For them, the call replaces `userId` with their own ID. The call is  read-only. The call pages with `startIndex` and `count`, up to 100 records a page. The response gives the  number of matching records in `total`. All filters combine with AND. A `groupStatus` or `trigger` of 0 means  no filter. To get every record of one event, filter by its `eventId`. With the `id` of a manual retry record  as `eventId`, the call returns only that record. If `count` is out of its range, the call returns 400.
         * @summary Get the webhook delivery log
         * @param {string} [deliveryFrom] The earliest delivery moment a record may carry. Records of attempts still on their way have no delivery  moment yet and fall outside any bound set here.
         * @param {string} [deliveryTo] The latest delivery moment a record may carry. All the filters combine with AND, so it narrows whatever the  other ones already kept.
         * @param {string} [hookUri] The subscription target address, matched in full rather than as a prefix. Filtering by `configId` is the  reliable way to pick one subscription, since several may share an address.
         * @param {number} [configId] The subscription whose deliveries are kept, by the `id` that `GET api/2.0/settings/webhook` reports.
         * @param {number} [eventId] One event, by the `eventId` of its delivery records, which is also the `event.id` the receiver got.
         * @param {WebhookGroupStatus} [groupStatus] The classes of answered status to keep, as a bitmask; 0 keeps every record whatever the target answered.
         * @param {string} [userId] The member whose subscriptions the records belong to, by portal user ID - who created the subscription, not  who caused the event. For a caller who is not a DocSpace administrator it is overwritten with the caller own  ID, so such a caller never sees another member deliveries whatever is sent here.
         * @param {WebhookTrigger} [trigger] The single event kind to keep; 0 keeps every kind. It names one trigger rather than a mask of several, unlike  the `triggers` a subscription is created with.
         * @param {number} [count] How many records one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them; the number of records matching the filter comes back as `total` beside the page.
         * @param {number} [startIndex] How many matching records to skip before the page begins, counting from the newest. Advance it by `count` to  walk back through the log.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getWebhooksLogs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhooks-logs/
         */
        async getWebhooksLogs(deliveryFrom?: string, deliveryTo?: string, hookUri?: string, configId?: number, eventId?: number, groupStatus?: WebhookGroupStatus, userId?: string, trigger?: WebhookTrigger, count?: number, startIndex?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksLogArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getWebhooksLogs(deliveryFrom, deliveryTo, hookUri, configId, eventId, groupStatus, userId, trigger, count, startIndex, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.getWebhooksLogs']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes a webhook subscription of the portal by its `id`. The portal then stops queueing its events. Any  signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can delete  any subscription. Other users can delete only the subscriptions they created and get 403 for others. If the  portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call cannot be  undone. A repeated call returns 404. The response returns the subscription as it was before the deletion,  without the secret key. To restore a subscription, create it again with `POST api/2.0/settings/webhook`. It  then gets a new `id`, and you must send the secret key again. To pause deliveries and keep the settings, use  `PUT api/2.0/settings/webhook/enable`. If no subscription has this `id`, the call returns 404.
         * @summary Remove a webhook
         * @param {number} id The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for removeWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-webhook/
         */
        async removeWebhook(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksConfigWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.removeWebhook(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.removeWebhook']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends one past webhook delivery again. The path `id` is a delivery record from  `GET api/2.0/settings/webhooks/log`, not a subscription. Any signed-in user can call it, except a guest. A  guest gets 403. The portal owner and DocSpace admins can retry any delivery. Other users can retry only  deliveries of their own subscriptions and get 403 for others. If the portal restricts the developer tools,  users who are not DocSpace admins get 403 too. The call queues work. It returns a new delivery record with its  own `id`, the old `eventId`, and the caller in `retriedBy`. The old record keeps its outcome. Each call queues  a new delivery and stops the deliveries queued earlier for the event. The receiver gets the same event ID in a  body that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with  `eventId` set to the returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means  success, and an empty one means that the portal gave up. On the default schedule, the portal tries six more  times over about 18 hours. The call is rate limited. More calls return 429. If `id` is 0, the call  returns 400. If no delivery record has this `id`, the call returns 404. It returns 409 and queues nothing for  an event being sent now, a disabled subscription, or an outdated record.
         * @summary Retry a webhook delivery
         * @param {number} id The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for retryWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhook/
         */
        async retryWebhook(id: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksLogWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.retryWebhook(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.retryWebhook']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sends several past webhook deliveries again. The body lists delivery records from  `GET api/2.0/settings/webhooks/log` in `ids`. Any signed-in user can call it, except a guest. A guest  gets 403. If the portal restricts the developer tools, only DocSpace admins can call it. Other callers then  get 403. The call queues work. For each record, it queues a new delivery of the same event and returns the new  record. Each new record has its own `id`, the old `eventId`, and the caller in `retriedBy`. Each call also  stops the deliveries queued earlier for these events. The call retries each event once and skips other records  of the same event. It also skips unknown records and records that it cannot queue now. Users who are not  DocSpace admins can retry only records of their own subscriptions. The call skips other records for them. So  compare the response with `ids`. An empty `ids` queues nothing. Each receiver gets the same event ID in a body  that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with `eventId` set  to each returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means success, and an  empty one means that the portal gave up. The call is rate limited. More calls return 429. If `ids` has more  than 100 records, the call returns 400. To learn why the call skipped a record, use  `PUT api/2.0/settings/webhook/{id}/retry`.
         * @summary Retry webhook deliveries
         * @param {WebhookRetryRequestDto} [webhookRetryRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for retryWebhooks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhooks/
         */
        async retryWebhooks(webhookRetryRequestDto?: WebhookRetryRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksLogArrayWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.retryWebhooks(webhookRetryRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.retryWebhooks']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes all parameters of a webhook subscription that the body names by `id`. The call overwrites every stored  field with the body. So a left-out `enabled`, `triggers`, or `targetId` becomes `false`, 0, or empty. First  read the current values with `GET api/2.0/settings/webhook`. Then send back the values that must stay. Two  fields are exceptions. An empty `secretKey` keeps the stored secret. A left-out `ssl` keeps the stored  setting. So pass `ssl` when you move the target between `http` and `https`. Any signed-in user can call it,  except a guest. A guest gets 403. The portal owner and DocSpace admins can change any subscription. Other  users can change only the subscriptions they created and get 403 for others. If the portal restricts the  developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with  the same body. A missing `name` or `uri` returns 400 before any other check. If no subscription has this `id`,  the call returns 404 before the access check. Then the call checks the body as `POST api/2.0/settings/webhook`  does. It checks the triggers against the role of the subscription\'s creator, not of the caller. If a check  fails, the call returns 400. To turn a subscription on or off only, use `PUT api/2.0/settings/webhook/enable`.
         * @summary Update a webhook
         * @param {UpdateWebhooksConfigRequestDto} [updateWebhooksConfigRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-webhook/
         */
        async updateWebhook(updateWebhooksConfigRequestDto?: UpdateWebhooksConfigRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<WebhooksConfigWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateWebhook(updateWebhooksConfigRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['WebhooksApi.updateWebhook']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * WebhooksApi - factory interface
 * @export
 */
export const WebhooksApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = WebhooksApiFp(configuration)
    return {
        /**
         * Creates a webhook subscription of the portal. The portal then posts a signed JSON payload to `uri` when a  subscribed event happens. Any signed-in user can call it, except a guest. A guest gets 403. If the portal  restricts the developer tools, only DocSpace admins can call it. Other callers then get 403. The call changes  data. A repeated call with the same `name` and `uri` returns 400. The response never contains the secret key.  Before saving, the call sends a HEAD request to `uri` and does not follow redirects. If you leave out `ssl`, it  is `true` for an `https` address and `false` for an `http` one. If `triggers` is 0, the subscription gets every  event that the role of its creator allows. To find the triggers your role allows, use  `GET api/2.0/settings/webhook/triggers`. A subscription delivers only while it is on, and only events that its  creator can see. The call returns 400 if `name` or `uri` is empty, a value is too long, or `uri` is not allowed.  It also returns 400 if `uri` answers the HEAD request with an error code. It also returns 400 if `secretKey`  breaks the password rules or your role does not allow a trigger. For user or group events, `targetId` must name  a user or group that you can see. If it does not, the call returns 400.
         * @summary Create a webhook
         * @param {WebhooksApiCreateWebhookRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-webhook/
         * @throws {RequiredError}
         */
        createWebhook(requestParameters: WebhooksApiCreateWebhookRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksConfigWrapper> {
            return localVarFp.createWebhook(requestParameters.createWebhooksConfigRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Turns a webhook subscription on or off and keeps its other parameters. The call reads only `id` and `enabled`  from the body. The schema still requires `name` and `uri`, but the call ignores their values. To change other  fields, use `PUT api/2.0/settings/webhook`. Any signed-in user can call it, except a guest. A guest gets 403.  The portal owner and DocSpace admins can switch any subscription. Other users can switch only the subscriptions  they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace  admins get 403 too. The call changes data. You can repeat it with the same body. If no subscription has this  `id`, the call returns 404 before the access check. Turning a subscription off checks nothing. Turning it on  checks the stored values again. The call sends a HEAD request to the stored address. It checks the stored secret  against the current password rules. It checks the stored triggers against the current role of the subscription\'s  creator. If any of these checks fails, the call returns 400. So you cannot turn on a subscription whose address  no longer answers. A deleted `targetId` is not checked. Update the subscription first.
         * @summary Switch a webhook on or off
         * @param {WebhooksApiEnableWebhookRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for enableWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/enable-webhook/
         * @throws {RequiredError}
         */
        enableWebhook(requestParameters: WebhooksApiEnableWebhookRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksConfigWrapper> {
            return localVarFp.enableWebhook(requestParameters.updateWebhooksConfigRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the webhook subscriptions of the portal, each with the outcome of its last delivery. Any signed-in  user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools, only DocSpace  admins can call it. Other callers then get 403. To read this setting, use  `GET api/2.0/settings/devtoolsaccess`. The portal owner and DocSpace admins see every subscription. Other  users see only the subscriptions they created. The call is read-only. The response never contains the secret  key. The list has no paging and no fixed order. An empty list means that the caller has no subscriptions. To  create a subscription, use `POST api/2.0/settings/webhook`. To read single deliveries, use  `GET api/2.0/settings/webhooks/log`.
         * @summary Get the portal webhooks
         * @param {*} [options] Override http request option.
         * REST API Reference for getTenantWebhooks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-tenant-webhooks/
         * @throws {RequiredError}
         */
        getTenantWebhooks(options?: RawAxiosRequestConfig): AxiosPromise<WebhooksConfigWithStatusArrayWrapper> {
            return localVarFp.getTenantWebhooks(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the events that a webhook subscription can listen to. Any signed-in user can call it, including a guest.  The developer tools restriction does not apply here. The call is read-only. The list is the same for every  portal and has no paging. It shows user, group, file, folder, room, form, agent, skill set, and knowledge base  events, in this order. To build `triggers`, add the `id` values of the wanted events. The entry `*` has the  value 0 and means every event that the role of the creator allows. Use it alone. The `available` field shows  whether your role can subscribe to the event. The list also includes the events that your role cannot use. The  portal refuses such an event when you create or change a subscription.
         * @summary Get the webhook triggers
         * @param {*} [options] Override http request option.
         * REST API Reference for getWebhookTriggers operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhook-triggers/
         * @throws {RequiredError}
         */
        getWebhookTriggers(options?: RawAxiosRequestConfig): AxiosPromise<WebhookTriggerArrayWrapper> {
            return localVarFp.getWebhookTriggers(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the delivery log of the portal webhooks, newest first. Each record is one delivery of an event.  Automatic retries update the same record. A manual retry adds a new record with the same `eventId`. Any  signed-in user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools,  only DocSpace admins can call it. Other callers then get 403. Users who are not DocSpace admins see only the  deliveries of their own subscriptions. For them, the call replaces `userId` with their own ID. The call is  read-only. The call pages with `startIndex` and `count`, up to 100 records a page. The response gives the  number of matching records in `total`. All filters combine with AND. A `groupStatus` or `trigger` of 0 means  no filter. To get every record of one event, filter by its `eventId`. With the `id` of a manual retry record  as `eventId`, the call returns only that record. If `count` is out of its range, the call returns 400.
         * @summary Get the webhook delivery log
         * @param {WebhooksApiGetWebhooksLogsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getWebhooksLogs operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-webhooks-logs/
         * @throws {RequiredError}
         */
        getWebhooksLogs(requestParameters: WebhooksApiGetWebhooksLogsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksLogArrayWrapper> {
            return localVarFp.getWebhooksLogs(requestParameters.deliveryFrom, requestParameters.deliveryTo, requestParameters.hookUri, requestParameters.configId, requestParameters.eventId, requestParameters.groupStatus, requestParameters.userId, requestParameters.trigger, requestParameters.count, requestParameters.startIndex, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes a webhook subscription of the portal by its `id`. The portal then stops queueing its events. Any  signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can delete  any subscription. Other users can delete only the subscriptions they created and get 403 for others. If the  portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call cannot be  undone. A repeated call returns 404. The response returns the subscription as it was before the deletion,  without the secret key. To restore a subscription, create it again with `POST api/2.0/settings/webhook`. It  then gets a new `id`, and you must send the secret key again. To pause deliveries and keep the settings, use  `PUT api/2.0/settings/webhook/enable`. If no subscription has this `id`, the call returns 404.
         * @summary Remove a webhook
         * @param {WebhooksApiRemoveWebhookRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for removeWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/remove-webhook/
         * @throws {RequiredError}
         */
        removeWebhook(requestParameters: WebhooksApiRemoveWebhookRequest, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksConfigWrapper> {
            return localVarFp.removeWebhook(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends one past webhook delivery again. The path `id` is a delivery record from  `GET api/2.0/settings/webhooks/log`, not a subscription. Any signed-in user can call it, except a guest. A  guest gets 403. The portal owner and DocSpace admins can retry any delivery. Other users can retry only  deliveries of their own subscriptions and get 403 for others. If the portal restricts the developer tools,  users who are not DocSpace admins get 403 too. The call queues work. It returns a new delivery record with its  own `id`, the old `eventId`, and the caller in `retriedBy`. The old record keeps its outcome. Each call queues  a new delivery and stops the deliveries queued earlier for the event. The receiver gets the same event ID in a  body that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with  `eventId` set to the returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means  success, and an empty one means that the portal gave up. On the default schedule, the portal tries six more  times over about 18 hours. The call is rate limited. More calls return 429. If `id` is 0, the call  returns 400. If no delivery record has this `id`, the call returns 404. It returns 409 and queues nothing for  an event being sent now, a disabled subscription, or an outdated record.
         * @summary Retry a webhook delivery
         * @param {WebhooksApiRetryWebhookRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for retryWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhook/
         * @throws {RequiredError}
         */
        retryWebhook(requestParameters: WebhooksApiRetryWebhookRequest, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksLogWrapper> {
            return localVarFp.retryWebhook(requestParameters.id, options).then((request) => request(axios, basePath));
        },
        /**
         * Sends several past webhook deliveries again. The body lists delivery records from  `GET api/2.0/settings/webhooks/log` in `ids`. Any signed-in user can call it, except a guest. A guest  gets 403. If the portal restricts the developer tools, only DocSpace admins can call it. Other callers then  get 403. The call queues work. For each record, it queues a new delivery of the same event and returns the new  record. Each new record has its own `id`, the old `eventId`, and the caller in `retriedBy`. Each call also  stops the deliveries queued earlier for these events. The call retries each event once and skips other records  of the same event. It also skips unknown records and records that it cannot queue now. Users who are not  DocSpace admins can retry only records of their own subscriptions. The call skips other records for them. So  compare the response with `ids`. An empty `ids` queues nothing. Each receiver gets the same event ID in a body  that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with `eventId` set  to each returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means success, and an  empty one means that the portal gave up. The call is rate limited. More calls return 429. If `ids` has more  than 100 records, the call returns 400. To learn why the call skipped a record, use  `PUT api/2.0/settings/webhook/{id}/retry`.
         * @summary Retry webhook deliveries
         * @param {WebhooksApiRetryWebhooksRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for retryWebhooks operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/retry-webhooks/
         * @throws {RequiredError}
         */
        retryWebhooks(requestParameters: WebhooksApiRetryWebhooksRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksLogArrayWrapper> {
            return localVarFp.retryWebhooks(requestParameters.webhookRetryRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes all parameters of a webhook subscription that the body names by `id`. The call overwrites every stored  field with the body. So a left-out `enabled`, `triggers`, or `targetId` becomes `false`, 0, or empty. First  read the current values with `GET api/2.0/settings/webhook`. Then send back the values that must stay. Two  fields are exceptions. An empty `secretKey` keeps the stored secret. A left-out `ssl` keeps the stored  setting. So pass `ssl` when you move the target between `http` and `https`. Any signed-in user can call it,  except a guest. A guest gets 403. The portal owner and DocSpace admins can change any subscription. Other  users can change only the subscriptions they created and get 403 for others. If the portal restricts the  developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with  the same body. A missing `name` or `uri` returns 400 before any other check. If no subscription has this `id`,  the call returns 404 before the access check. Then the call checks the body as `POST api/2.0/settings/webhook`  does. It checks the triggers against the role of the subscription\'s creator, not of the caller. If a check  fails, the call returns 400. To turn a subscription on or off only, use `PUT api/2.0/settings/webhook/enable`.
         * @summary Update a webhook
         * @param {WebhooksApiUpdateWebhookRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateWebhook operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-webhook/
         * @throws {RequiredError}
         */
        updateWebhook(requestParameters: WebhooksApiUpdateWebhookRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<WebhooksConfigWrapper> {
            return localVarFp.updateWebhook(requestParameters.updateWebhooksConfigRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for createWebhook operation in WebhooksApi.
 * @export
 * @interface WebhooksApiCreateWebhookRequest
 */
export interface WebhooksApiCreateWebhookRequest {
    /**
     * 
     * @type {CreateWebhooksConfigRequestDto}
     * @memberof WebhooksApiCreateWebhook
     */
    readonly createWebhooksConfigRequestDto?: CreateWebhooksConfigRequestDto
}

/**
 * Request parameters for enableWebhook operation in WebhooksApi.
 * @export
 * @interface WebhooksApiEnableWebhookRequest
 */
export interface WebhooksApiEnableWebhookRequest {
    /**
     * 
     * @type {UpdateWebhooksConfigRequestDto}
     * @memberof WebhooksApiEnableWebhook
     */
    readonly updateWebhooksConfigRequestDto?: UpdateWebhooksConfigRequestDto
}

/**
 * Request parameters for getWebhooksLogs operation in WebhooksApi.
 * @export
 * @interface WebhooksApiGetWebhooksLogsRequest
 */
export interface WebhooksApiGetWebhooksLogsRequest {
    /**
     * The earliest delivery moment a record may carry. Records of attempts still on their way have no delivery  moment yet and fall outside any bound set here.
     * @type {string}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly deliveryFrom?: string

    /**
     * The latest delivery moment a record may carry. All the filters combine with AND, so it narrows whatever the  other ones already kept.
     * @type {string}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly deliveryTo?: string

    /**
     * The subscription target address, matched in full rather than as a prefix. Filtering by `configId` is the  reliable way to pick one subscription, since several may share an address.
     * @type {string}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly hookUri?: string

    /**
     * The subscription whose deliveries are kept, by the `id` that `GET api/2.0/settings/webhook` reports.
     * @type {number}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly configId?: number

    /**
     * One event, by the `eventId` of its delivery records, which is also the `event.id` the receiver got.
     * @type {number}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly eventId?: number

    /**
     * The classes of answered status to keep, as a bitmask; 0 keeps every record whatever the target answered.
     * @type {WebhookGroupStatus}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly groupStatus?: WebhookGroupStatus

    /**
     * The member whose subscriptions the records belong to, by portal user ID - who created the subscription, not  who caused the event. For a caller who is not a DocSpace administrator it is overwritten with the caller own  ID, so such a caller never sees another member deliveries whatever is sent here.
     * @type {string}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly userId?: string

    /**
     * The single event kind to keep; 0 keeps every kind. It names one trigger rather than a mask of several, unlike  the `triggers` a subscription is created with.
     * @type {WebhookTrigger}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly trigger?: WebhookTrigger

    /**
     * How many records one page may hold. The maximum is also the default, so a client that wants shorter pages has  to ask for them; the number of records matching the filter comes back as `total` beside the page.
     * @type {number}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly count?: number

    /**
     * How many matching records to skip before the page begins, counting from the newest. Advance it by `count` to  walk back through the log.
     * @type {number}
     * @memberof WebhooksApiGetWebhooksLogs
     */
    readonly startIndex?: number
}

/**
 * Request parameters for removeWebhook operation in WebhooksApi.
 * @export
 * @interface WebhooksApiRemoveWebhookRequest
 */
export interface WebhooksApiRemoveWebhookRequest {
    /**
     * The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
     * @type {number}
     * @memberof WebhooksApiRemoveWebhook
     */
    readonly id: number
}

/**
 * Request parameters for retryWebhook operation in WebhooksApi.
 * @export
 * @interface WebhooksApiRetryWebhookRequest
 */
export interface WebhooksApiRetryWebhookRequest {
    /**
     * The identifier of the object the operation acts on, as the listing operation of that kind of object reports  it. It has to match the shape the route declares - a GUID where the route is typed as one - since a value of  another shape does not match the route at all and is answered as not found.
     * @type {number}
     * @memberof WebhooksApiRetryWebhook
     */
    readonly id: number
}

/**
 * Request parameters for retryWebhooks operation in WebhooksApi.
 * @export
 * @interface WebhooksApiRetryWebhooksRequest
 */
export interface WebhooksApiRetryWebhooksRequest {
    /**
     * 
     * @type {WebhookRetryRequestDto}
     * @memberof WebhooksApiRetryWebhooks
     */
    readonly webhookRetryRequestDto?: WebhookRetryRequestDto
}

/**
 * Request parameters for updateWebhook operation in WebhooksApi.
 * @export
 * @interface WebhooksApiUpdateWebhookRequest
 */
export interface WebhooksApiUpdateWebhookRequest {
    /**
     * 
     * @type {UpdateWebhooksConfigRequestDto}
     * @memberof WebhooksApiUpdateWebhook
     */
    readonly updateWebhooksConfigRequestDto?: UpdateWebhooksConfigRequestDto
}

/**
 * WebhooksApi - object-oriented interface
 * @export
 * @class WebhooksApi
 * @extends {BaseAPI}
 */
export class WebhooksApi extends BaseAPI {
    /**
     * Creates a webhook subscription of the portal. The portal then posts a signed JSON payload to `uri` when a  subscribed event happens. Any signed-in user can call it, except a guest. A guest gets 403. If the portal  restricts the developer tools, only DocSpace admins can call it. Other callers then get 403. The call changes  data. A repeated call with the same `name` and `uri` returns 400. The response never contains the secret key.  Before saving, the call sends a HEAD request to `uri` and does not follow redirects. If you leave out `ssl`, it  is `true` for an `https` address and `false` for an `http` one. If `triggers` is 0, the subscription gets every  event that the role of its creator allows. To find the triggers your role allows, use  `GET api/2.0/settings/webhook/triggers`. A subscription delivers only while it is on, and only events that its  creator can see. The call returns 400 if `name` or `uri` is empty, a value is too long, or `uri` is not allowed.  It also returns 400 if `uri` answers the HEAD request with an error code. It also returns 400 if `secretKey`  breaks the password rules or your role does not allow a trigger. For user or group events, `targetId` must name  a user or group that you can see. If it does not, the call returns 400.
     * @summary Create a webhook
     * @param {SettingsWebhooksApiCreateWebhookRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public createWebhook(requestParameters: WebhooksApiCreateWebhookRequest = {}, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).createWebhook(requestParameters.createWebhooksConfigRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns a webhook subscription on or off and keeps its other parameters. The call reads only `id` and `enabled`  from the body. The schema still requires `name` and `uri`, but the call ignores their values. To change other  fields, use `PUT api/2.0/settings/webhook`. Any signed-in user can call it, except a guest. A guest gets 403.  The portal owner and DocSpace admins can switch any subscription. Other users can switch only the subscriptions  they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace  admins get 403 too. The call changes data. You can repeat it with the same body. If no subscription has this  `id`, the call returns 404 before the access check. Turning a subscription off checks nothing. Turning it on  checks the stored values again. The call sends a HEAD request to the stored address. It checks the stored secret  against the current password rules. It checks the stored triggers against the current role of the subscription\'s  creator. If any of these checks fails, the call returns 400. So you cannot turn on a subscription whose address  no longer answers. A deleted `targetId` is not checked. Update the subscription first.
     * @summary Switch a webhook on or off
     * @param {SettingsWebhooksApiEnableWebhookRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public enableWebhook(requestParameters: WebhooksApiEnableWebhookRequest = {}, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).enableWebhook(requestParameters.updateWebhooksConfigRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the webhook subscriptions of the portal, each with the outcome of its last delivery. Any signed-in  user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools, only DocSpace  admins can call it. Other callers then get 403. To read this setting, use  `GET api/2.0/settings/devtoolsaccess`. The portal owner and DocSpace admins see every subscription. Other  users see only the subscriptions they created. The call is read-only. The response never contains the secret  key. The list has no paging and no fixed order. An empty list means that the caller has no subscriptions. To  create a subscription, use `POST api/2.0/settings/webhook`. To read single deliveries, use  `GET api/2.0/settings/webhooks/log`.
     * @summary Get the portal webhooks
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public getTenantWebhooks(options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).getTenantWebhooks(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the events that a webhook subscription can listen to. Any signed-in user can call it, including a guest.  The developer tools restriction does not apply here. The call is read-only. The list is the same for every  portal and has no paging. It shows user, group, file, folder, room, form, agent, skill set, and knowledge base  events, in this order. To build `triggers`, add the `id` values of the wanted events. The entry `*` has the  value 0 and means every event that the role of the creator allows. Use it alone. The `available` field shows  whether your role can subscribe to the event. The list also includes the events that your role cannot use. The  portal refuses such an event when you create or change a subscription.
     * @summary Get the webhook triggers
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public getWebhookTriggers(options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).getWebhookTriggers(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the delivery log of the portal webhooks, newest first. Each record is one delivery of an event.  Automatic retries update the same record. A manual retry adds a new record with the same `eventId`. Any  signed-in user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools,  only DocSpace admins can call it. Other callers then get 403. Users who are not DocSpace admins see only the  deliveries of their own subscriptions. For them, the call replaces `userId` with their own ID. The call is  read-only. The call pages with `startIndex` and `count`, up to 100 records a page. The response gives the  number of matching records in `total`. All filters combine with AND. A `groupStatus` or `trigger` of 0 means  no filter. To get every record of one event, filter by its `eventId`. With the `id` of a manual retry record  as `eventId`, the call returns only that record. If `count` is out of its range, the call returns 400.
     * @summary Get the webhook delivery log
     * @param {SettingsWebhooksApiGetWebhooksLogsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public getWebhooksLogs(requestParameters: WebhooksApiGetWebhooksLogsRequest = {}, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).getWebhooksLogs(requestParameters.deliveryFrom, requestParameters.deliveryTo, requestParameters.hookUri, requestParameters.configId, requestParameters.eventId, requestParameters.groupStatus, requestParameters.userId, requestParameters.trigger, requestParameters.count, requestParameters.startIndex, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes a webhook subscription of the portal by its `id`. The portal then stops queueing its events. Any  signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can delete  any subscription. Other users can delete only the subscriptions they created and get 403 for others. If the  portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call cannot be  undone. A repeated call returns 404. The response returns the subscription as it was before the deletion,  without the secret key. To restore a subscription, create it again with `POST api/2.0/settings/webhook`. It  then gets a new `id`, and you must send the secret key again. To pause deliveries and keep the settings, use  `PUT api/2.0/settings/webhook/enable`. If no subscription has this `id`, the call returns 404.
     * @summary Remove a webhook
     * @param {SettingsWebhooksApiRemoveWebhookRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public removeWebhook(requestParameters: WebhooksApiRemoveWebhookRequest, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).removeWebhook(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends one past webhook delivery again. The path `id` is a delivery record from  `GET api/2.0/settings/webhooks/log`, not a subscription. Any signed-in user can call it, except a guest. A  guest gets 403. The portal owner and DocSpace admins can retry any delivery. Other users can retry only  deliveries of their own subscriptions and get 403 for others. If the portal restricts the developer tools,  users who are not DocSpace admins get 403 too. The call queues work. It returns a new delivery record with its  own `id`, the old `eventId`, and the caller in `retriedBy`. The old record keeps its outcome. Each call queues  a new delivery and stops the deliveries queued earlier for the event. The receiver gets the same event ID in a  body that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with  `eventId` set to the returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means  success, and an empty one means that the portal gave up. On the default schedule, the portal tries six more  times over about 18 hours. The call is rate limited. More calls return 429. If `id` is 0, the call  returns 400. If no delivery record has this `id`, the call returns 404. It returns 409 and queues nothing for  an event being sent now, a disabled subscription, or an outdated record.
     * @summary Retry a webhook delivery
     * @param {SettingsWebhooksApiRetryWebhookRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public retryWebhook(requestParameters: WebhooksApiRetryWebhookRequest, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).retryWebhook(requestParameters.id, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sends several past webhook deliveries again. The body lists delivery records from  `GET api/2.0/settings/webhooks/log` in `ids`. Any signed-in user can call it, except a guest. A guest  gets 403. If the portal restricts the developer tools, only DocSpace admins can call it. Other callers then  get 403. The call queues work. For each record, it queues a new delivery of the same event and returns the new  record. Each new record has its own `id`, the old `eventId`, and the caller in `retriedBy`. Each call also  stops the deliveries queued earlier for these events. The call retries each event once and skips other records  of the same event. It also skips unknown records and records that it cannot queue now. Users who are not  DocSpace admins can retry only records of their own subscriptions. The call skips other records for them. So  compare the response with `ids`. An empty `ids` queues nothing. Each receiver gets the same event ID in a body  that the portal signs again. To learn the outcome, poll `GET api/2.0/settings/webhooks/log` with `eventId` set  to each returned `id`. Repeat it until `nextAttemptOn` is empty. Then a set `delivery` means success, and an  empty one means that the portal gave up. The call is rate limited. More calls return 429. If `ids` has more  than 100 records, the call returns 400. To learn why the call skipped a record, use  `PUT api/2.0/settings/webhook/{id}/retry`.
     * @summary Retry webhook deliveries
     * @param {SettingsWebhooksApiRetryWebhooksRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public retryWebhooks(requestParameters: WebhooksApiRetryWebhooksRequest = {}, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).retryWebhooks(requestParameters.webhookRetryRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes all parameters of a webhook subscription that the body names by `id`. The call overwrites every stored  field with the body. So a left-out `enabled`, `triggers`, or `targetId` becomes `false`, 0, or empty. First  read the current values with `GET api/2.0/settings/webhook`. Then send back the values that must stay. Two  fields are exceptions. An empty `secretKey` keeps the stored secret. A left-out `ssl` keeps the stored  setting. So pass `ssl` when you move the target between `http` and `https`. Any signed-in user can call it,  except a guest. A guest gets 403. The portal owner and DocSpace admins can change any subscription. Other  users can change only the subscriptions they created and get 403 for others. If the portal restricts the  developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with  the same body. A missing `name` or `uri` returns 400 before any other check. If no subscription has this `id`,  the call returns 404 before the access check. Then the call checks the body as `POST api/2.0/settings/webhook`  does. It checks the triggers against the role of the subscription\'s creator, not of the caller. If a check  fails, the call returns 400. To turn a subscription on or off only, use `PUT api/2.0/settings/webhook/enable`.
     * @summary Update a webhook
     * @param {SettingsWebhooksApiUpdateWebhookRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof WebhooksApi
     */
    public updateWebhook(requestParameters: WebhooksApiUpdateWebhookRequest = {}, options?: RawAxiosRequestConfig) {
        return WebhooksApiFp(this.configuration).updateWebhook(requestParameters.updateWebhooksConfigRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

