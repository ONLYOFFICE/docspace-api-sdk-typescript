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
import type { NotificationChannelStatusWrapper } from '../../models';
// @ts-ignore
import type { NotificationSettingsRequestDto } from '../../models';
// @ts-ignore
import type { NotificationSettingsWrapper } from '../../models';
// @ts-ignore
import type { NotificationType } from '../../models';
// @ts-ignore
import type { RoomsNotificationSettingsWrapper } from '../../models';
// @ts-ignore
import type { RoomsNotificationsSettingsRequestDto } from '../../models';
/**
 * NotificationsApi - axios parameter creator
 * @export
 */
export const NotificationsApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Returns the channels this installation can use to deliver notifications, each with `isEnabled`. The channel  names are `email.sender` for letters and `telegram.sender` for Telegram messages. The list describes the  installation and the portal, so every user gets the same answer. Any signed-in user can call it, including a  guest. The call is read-only. A channel appears only if the notification service configures a sender with that  name. An empty list means the configuration names no channel this build supports. The call always reports  `email.sender` as enabled when it is listed. It reports `telegram.sender` as enabled only while the portal  stores a Telegram bot name and token. To store them, use `POST api/2.0/settings/authservice`. An enabled  channel says nothing about the caller. To get Telegram messages, a user also connects their own Telegram  account. To get the link, use `GET api/2.0/settings/telegram/link`. To check the result, use  `GET api/2.0/settings/telegram/check`. To read which kinds of notification a user receives, use  `GET api/2.0/settings/notification/{type}`.
         * @summary Get notification channels
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getNotificationChannels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-notification-channels/
         */
        getNotificationChannels: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/notification/channels`;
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
         * Returns whether one kind of notification is turned on for the calling user. Set the kind in the route `type`.  Kinds 0 and 1 are the new-item badges and the room activity letters. Kinds 2 and 3 are the daily feed digest  and the tips letters. Any signed-in user can call it, including a guest. The call is read-only and reads only  the caller\'s own settings. Badges are on by default. Kinds 1, 2, and 3 are off until  `POST api/2.0/settings/notification` turns them on. The call returns 400 if `type` is not one of these kinds.  To list the muted rooms, use `GET api/2.0/settings/notification/rooms`. To list the delivery channels, use  `GET api/2.0/settings/notification/channels`.
         * @summary Check notification availability
         * @param {NotificationType} type The kind of notification being asked about. A value outside the defined set fails the call rather than  falling back to a default.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-notification-settings/
         */
        getNotificationSettings: async (type: NotificationType, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'type' is not null or undefined
            assertParamExists('getNotificationSettings', 'type', type)

            const localVarPath = `/api/2.0/settings/notification/{type}`
                .replace(`{${"type"}}`, encodeURIComponent(String(type)));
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
         * Returns the IDs of the rooms the calling user has muted, as `disabledRooms`. Any signed-in user can call it,  including a guest. The call is read-only and reads only the caller\'s own list. An empty list means no room is  muted. The list is in the order the rooms were added, without paging. It holds the IDs as  `POST api/2.0/settings/notification/rooms` stored them. So it can hold numeric portal room IDs and string IDs  of third-party rooms. An ID stays in the list after its room is deleted. For a muted room, the portal leaves  its activity out of the hourly room digest and the daily feed. It also skips that room\'s immediate letters.  The Files responses hide its new-item counters. Muting a room changes nothing for its other members. To turn  whole kinds of notification on or off, use `POST api/2.0/settings/notification`.
         * @summary Get muted rooms
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-notification-settings/
         */
        getRoomsNotificationSettings: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/notification/rooms`;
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
         * Turns one kind of notification on or off for the calling user. Kinds 0 and 1 of `type` are the new-item badges  and the room activity letters. Kinds 2 and 3 are the daily feed digest and the tips letters. Any signed-in  user can call it, including a guest. It changes data only in the caller\'s own settings. You can repeat it  with the same body. With badges off, the Files responses show `new` as 0 and mark files as muted. With room  activity off, the hourly room digest and immediate room letters, such as mentions, stop. Turning off  kind 2 or 3 stops the daily digest or the tips letters. The call returns the request as sent, not the stored  state. If `type` is not one of these kinds, the call stores nothing but still returns it. So check the result  with `GET api/2.0/settings/notification/{type}`. The call returns 400 if the body cannot be read or has no  `type`. To mute a single room, use `POST api/2.0/settings/notification/rooms`.
         * @summary Set notification status
         * @param {NotificationSettingsRequestDto} [notificationSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-notification-settings/
         */
        setNotificationSettings: async (notificationSettingsRequestDto?: NotificationSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/notification`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(notificationSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Mutes or unmutes one room for the calling user. Set `mute` to true to mute the room, or to false to unmute it.  Any signed-in user can call it, including a guest. It changes data only in the caller\'s own list. One call  changes one room. A repeated call with the same body changes nothing. Name the room in `roomsId`, as a numeric  portal room ID or a string ID of a third-party room. The call checks neither that the room exists nor that the  caller can access it. So it stores a mistyped ID as sent. For a muted room, the portal leaves its activity out  of the hourly room digest and the daily feed. It also skips that room\'s immediate letters. The Files responses  hide its new-item counters. They stop offering the `mute` action on rooms when badges, room activity, and the  daily feed are all off. This call still works then. It returns the whole updated list, like  `GET api/2.0/settings/notification/rooms`.
         * @summary Mute or unmute a room
         * @param {RoomsNotificationsSettingsRequestDto} [roomsNotificationsSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRoomsNotificationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-rooms-notification-status/
         */
        setRoomsNotificationStatus: async (roomsNotificationsSettingsRequestDto?: RoomsNotificationsSettingsRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/notification/rooms`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(roomsNotificationsSettingsRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * NotificationsApi - functional programming interface
 * @export
 */
export const NotificationsApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = NotificationsApiAxiosParamCreator(configuration)
    return {
        /**
         * Returns the channels this installation can use to deliver notifications, each with `isEnabled`. The channel  names are `email.sender` for letters and `telegram.sender` for Telegram messages. The list describes the  installation and the portal, so every user gets the same answer. Any signed-in user can call it, including a  guest. The call is read-only. A channel appears only if the notification service configures a sender with that  name. An empty list means the configuration names no channel this build supports. The call always reports  `email.sender` as enabled when it is listed. It reports `telegram.sender` as enabled only while the portal  stores a Telegram bot name and token. To store them, use `POST api/2.0/settings/authservice`. An enabled  channel says nothing about the caller. To get Telegram messages, a user also connects their own Telegram  account. To get the link, use `GET api/2.0/settings/telegram/link`. To check the result, use  `GET api/2.0/settings/telegram/check`. To read which kinds of notification a user receives, use  `GET api/2.0/settings/notification/{type}`.
         * @summary Get notification channels
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getNotificationChannels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-notification-channels/
         */
        async getNotificationChannels(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<NotificationChannelStatusWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getNotificationChannels(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['NotificationsApi.getNotificationChannels']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns whether one kind of notification is turned on for the calling user. Set the kind in the route `type`.  Kinds 0 and 1 are the new-item badges and the room activity letters. Kinds 2 and 3 are the daily feed digest  and the tips letters. Any signed-in user can call it, including a guest. The call is read-only and reads only  the caller\'s own settings. Badges are on by default. Kinds 1, 2, and 3 are off until  `POST api/2.0/settings/notification` turns them on. The call returns 400 if `type` is not one of these kinds.  To list the muted rooms, use `GET api/2.0/settings/notification/rooms`. To list the delivery channels, use  `GET api/2.0/settings/notification/channels`.
         * @summary Check notification availability
         * @param {NotificationType} type The kind of notification being asked about. A value outside the defined set fails the call rather than  falling back to a default.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-notification-settings/
         */
        async getNotificationSettings(type: NotificationType, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<NotificationSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getNotificationSettings(type, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['NotificationsApi.getNotificationSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the IDs of the rooms the calling user has muted, as `disabledRooms`. Any signed-in user can call it,  including a guest. The call is read-only and reads only the caller\'s own list. An empty list means no room is  muted. The list is in the order the rooms were added, without paging. It holds the IDs as  `POST api/2.0/settings/notification/rooms` stored them. So it can hold numeric portal room IDs and string IDs  of third-party rooms. An ID stays in the list after its room is deleted. For a muted room, the portal leaves  its activity out of the hourly room digest and the daily feed. It also skips that room\'s immediate letters.  The Files responses hide its new-item counters. Muting a room changes nothing for its other members. To turn  whole kinds of notification on or off, use `POST api/2.0/settings/notification`.
         * @summary Get muted rooms
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getRoomsNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-notification-settings/
         */
        async getRoomsNotificationSettings(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomsNotificationSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getRoomsNotificationSettings(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['NotificationsApi.getRoomsNotificationSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Turns one kind of notification on or off for the calling user. Kinds 0 and 1 of `type` are the new-item badges  and the room activity letters. Kinds 2 and 3 are the daily feed digest and the tips letters. Any signed-in  user can call it, including a guest. It changes data only in the caller\'s own settings. You can repeat it  with the same body. With badges off, the Files responses show `new` as 0 and mark files as muted. With room  activity off, the hourly room digest and immediate room letters, such as mentions, stop. Turning off  kind 2 or 3 stops the daily digest or the tips letters. The call returns the request as sent, not the stored  state. If `type` is not one of these kinds, the call stores nothing but still returns it. So check the result  with `GET api/2.0/settings/notification/{type}`. The call returns 400 if the body cannot be read or has no  `type`. To mute a single room, use `POST api/2.0/settings/notification/rooms`.
         * @summary Set notification status
         * @param {NotificationSettingsRequestDto} [notificationSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-notification-settings/
         */
        async setNotificationSettings(notificationSettingsRequestDto?: NotificationSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<NotificationSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setNotificationSettings(notificationSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['NotificationsApi.setNotificationSettings']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Mutes or unmutes one room for the calling user. Set `mute` to true to mute the room, or to false to unmute it.  Any signed-in user can call it, including a guest. It changes data only in the caller\'s own list. One call  changes one room. A repeated call with the same body changes nothing. Name the room in `roomsId`, as a numeric  portal room ID or a string ID of a third-party room. The call checks neither that the room exists nor that the  caller can access it. So it stores a mistyped ID as sent. For a muted room, the portal leaves its activity out  of the hourly room digest and the daily feed. It also skips that room\'s immediate letters. The Files responses  hide its new-item counters. They stop offering the `mute` action on rooms when badges, room activity, and the  daily feed are all off. This call still works then. It returns the whole updated list, like  `GET api/2.0/settings/notification/rooms`.
         * @summary Mute or unmute a room
         * @param {RoomsNotificationsSettingsRequestDto} [roomsNotificationsSettingsRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for setRoomsNotificationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-rooms-notification-status/
         */
        async setRoomsNotificationStatus(roomsNotificationsSettingsRequestDto?: RoomsNotificationsSettingsRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<RoomsNotificationSettingsWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.setRoomsNotificationStatus(roomsNotificationsSettingsRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['NotificationsApi.setRoomsNotificationStatus']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * NotificationsApi - factory interface
 * @export
 */
export const NotificationsApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = NotificationsApiFp(configuration)
    return {
        /**
         * Returns the channels this installation can use to deliver notifications, each with `isEnabled`. The channel  names are `email.sender` for letters and `telegram.sender` for Telegram messages. The list describes the  installation and the portal, so every user gets the same answer. Any signed-in user can call it, including a  guest. The call is read-only. A channel appears only if the notification service configures a sender with that  name. An empty list means the configuration names no channel this build supports. The call always reports  `email.sender` as enabled when it is listed. It reports `telegram.sender` as enabled only while the portal  stores a Telegram bot name and token. To store them, use `POST api/2.0/settings/authservice`. An enabled  channel says nothing about the caller. To get Telegram messages, a user also connects their own Telegram  account. To get the link, use `GET api/2.0/settings/telegram/link`. To check the result, use  `GET api/2.0/settings/telegram/check`. To read which kinds of notification a user receives, use  `GET api/2.0/settings/notification/{type}`.
         * @summary Get notification channels
         * @param {*} [options] Override http request option.
         * REST API Reference for getNotificationChannels operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-notification-channels/
         * @throws {RequiredError}
         */
        getNotificationChannels(options?: RawAxiosRequestConfig): AxiosPromise<NotificationChannelStatusWrapper> {
            return localVarFp.getNotificationChannels(options).then((request) => request(axios, basePath));
        },
        /**
         * Returns whether one kind of notification is turned on for the calling user. Set the kind in the route `type`.  Kinds 0 and 1 are the new-item badges and the room activity letters. Kinds 2 and 3 are the daily feed digest  and the tips letters. Any signed-in user can call it, including a guest. The call is read-only and reads only  the caller\'s own settings. Badges are on by default. Kinds 1, 2, and 3 are off until  `POST api/2.0/settings/notification` turns them on. The call returns 400 if `type` is not one of these kinds.  To list the muted rooms, use `GET api/2.0/settings/notification/rooms`. To list the delivery channels, use  `GET api/2.0/settings/notification/channels`.
         * @summary Check notification availability
         * @param {NotificationsApiGetNotificationSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-notification-settings/
         * @throws {RequiredError}
         */
        getNotificationSettings(requestParameters: NotificationsApiGetNotificationSettingsRequest, options?: RawAxiosRequestConfig): AxiosPromise<NotificationSettingsWrapper> {
            return localVarFp.getNotificationSettings(requestParameters.type, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the IDs of the rooms the calling user has muted, as `disabledRooms`. Any signed-in user can call it,  including a guest. The call is read-only and reads only the caller\'s own list. An empty list means no room is  muted. The list is in the order the rooms were added, without paging. It holds the IDs as  `POST api/2.0/settings/notification/rooms` stored them. So it can hold numeric portal room IDs and string IDs  of third-party rooms. An ID stays in the list after its room is deleted. For a muted room, the portal leaves  its activity out of the hourly room digest and the daily feed. It also skips that room\'s immediate letters.  The Files responses hide its new-item counters. Muting a room changes nothing for its other members. To turn  whole kinds of notification on or off, use `POST api/2.0/settings/notification`.
         * @summary Get muted rooms
         * @param {*} [options] Override http request option.
         * REST API Reference for getRoomsNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-rooms-notification-settings/
         * @throws {RequiredError}
         */
        getRoomsNotificationSettings(options?: RawAxiosRequestConfig): AxiosPromise<RoomsNotificationSettingsWrapper> {
            return localVarFp.getRoomsNotificationSettings(options).then((request) => request(axios, basePath));
        },
        /**
         * Turns one kind of notification on or off for the calling user. Kinds 0 and 1 of `type` are the new-item badges  and the room activity letters. Kinds 2 and 3 are the daily feed digest and the tips letters. Any signed-in  user can call it, including a guest. It changes data only in the caller\'s own settings. You can repeat it  with the same body. With badges off, the Files responses show `new` as 0 and mark files as muted. With room  activity off, the hourly room digest and immediate room letters, such as mentions, stop. Turning off  kind 2 or 3 stops the daily digest or the tips letters. The call returns the request as sent, not the stored  state. If `type` is not one of these kinds, the call stores nothing but still returns it. So check the result  with `GET api/2.0/settings/notification/{type}`. The call returns 400 if the body cannot be read or has no  `type`. To mute a single room, use `POST api/2.0/settings/notification/rooms`.
         * @summary Set notification status
         * @param {NotificationsApiSetNotificationSettingsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setNotificationSettings operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-notification-settings/
         * @throws {RequiredError}
         */
        setNotificationSettings(requestParameters: NotificationsApiSetNotificationSettingsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<NotificationSettingsWrapper> {
            return localVarFp.setNotificationSettings(requestParameters.notificationSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Mutes or unmutes one room for the calling user. Set `mute` to true to mute the room, or to false to unmute it.  Any signed-in user can call it, including a guest. It changes data only in the caller\'s own list. One call  changes one room. A repeated call with the same body changes nothing. Name the room in `roomsId`, as a numeric  portal room ID or a string ID of a third-party room. The call checks neither that the room exists nor that the  caller can access it. So it stores a mistyped ID as sent. For a muted room, the portal leaves its activity out  of the hourly room digest and the daily feed. It also skips that room\'s immediate letters. The Files responses  hide its new-item counters. They stop offering the `mute` action on rooms when badges, room activity, and the  daily feed are all off. This call still works then. It returns the whole updated list, like  `GET api/2.0/settings/notification/rooms`.
         * @summary Mute or unmute a room
         * @param {NotificationsApiSetRoomsNotificationStatusRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for setRoomsNotificationStatus operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/set-rooms-notification-status/
         * @throws {RequiredError}
         */
        setRoomsNotificationStatus(requestParameters: NotificationsApiSetRoomsNotificationStatusRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<RoomsNotificationSettingsWrapper> {
            return localVarFp.setRoomsNotificationStatus(requestParameters.roomsNotificationsSettingsRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for getNotificationSettings operation in NotificationsApi.
 * @export
 * @interface NotificationsApiGetNotificationSettingsRequest
 */
export interface NotificationsApiGetNotificationSettingsRequest {
    /**
     * The kind of notification being asked about. A value outside the defined set fails the call rather than  falling back to a default.
     * @type {NotificationType}
     * @memberof NotificationsApiGetNotificationSettings
     */
    readonly type: NotificationType
}

/**
 * Request parameters for setNotificationSettings operation in NotificationsApi.
 * @export
 * @interface NotificationsApiSetNotificationSettingsRequest
 */
export interface NotificationsApiSetNotificationSettingsRequest {
    /**
     * 
     * @type {NotificationSettingsRequestDto}
     * @memberof NotificationsApiSetNotificationSettings
     */
    readonly notificationSettingsRequestDto?: NotificationSettingsRequestDto
}

/**
 * Request parameters for setRoomsNotificationStatus operation in NotificationsApi.
 * @export
 * @interface NotificationsApiSetRoomsNotificationStatusRequest
 */
export interface NotificationsApiSetRoomsNotificationStatusRequest {
    /**
     * 
     * @type {RoomsNotificationsSettingsRequestDto}
     * @memberof NotificationsApiSetRoomsNotificationStatus
     */
    readonly roomsNotificationsSettingsRequestDto?: RoomsNotificationsSettingsRequestDto
}

/**
 * NotificationsApi - object-oriented interface
 * @export
 * @class NotificationsApi
 * @extends {BaseAPI}
 */
export class NotificationsApi extends BaseAPI {
    /**
     * Returns the channels this installation can use to deliver notifications, each with `isEnabled`. The channel  names are `email.sender` for letters and `telegram.sender` for Telegram messages. The list describes the  installation and the portal, so every user gets the same answer. Any signed-in user can call it, including a  guest. The call is read-only. A channel appears only if the notification service configures a sender with that  name. An empty list means the configuration names no channel this build supports. The call always reports  `email.sender` as enabled when it is listed. It reports `telegram.sender` as enabled only while the portal  stores a Telegram bot name and token. To store them, use `POST api/2.0/settings/authservice`. An enabled  channel says nothing about the caller. To get Telegram messages, a user also connects their own Telegram  account. To get the link, use `GET api/2.0/settings/telegram/link`. To check the result, use  `GET api/2.0/settings/telegram/check`. To read which kinds of notification a user receives, use  `GET api/2.0/settings/notification/{type}`.
     * @summary Get notification channels
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof NotificationsApi
     */
    public getNotificationChannels(options?: RawAxiosRequestConfig) {
        return NotificationsApiFp(this.configuration).getNotificationChannels(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns whether one kind of notification is turned on for the calling user. Set the kind in the route `type`.  Kinds 0 and 1 are the new-item badges and the room activity letters. Kinds 2 and 3 are the daily feed digest  and the tips letters. Any signed-in user can call it, including a guest. The call is read-only and reads only  the caller\'s own settings. Badges are on by default. Kinds 1, 2, and 3 are off until  `POST api/2.0/settings/notification` turns them on. The call returns 400 if `type` is not one of these kinds.  To list the muted rooms, use `GET api/2.0/settings/notification/rooms`. To list the delivery channels, use  `GET api/2.0/settings/notification/channels`.
     * @summary Check notification availability
     * @param {SettingsNotificationsApiGetNotificationSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof NotificationsApi
     */
    public getNotificationSettings(requestParameters: NotificationsApiGetNotificationSettingsRequest, options?: RawAxiosRequestConfig) {
        return NotificationsApiFp(this.configuration).getNotificationSettings(requestParameters.type, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the IDs of the rooms the calling user has muted, as `disabledRooms`. Any signed-in user can call it,  including a guest. The call is read-only and reads only the caller\'s own list. An empty list means no room is  muted. The list is in the order the rooms were added, without paging. It holds the IDs as  `POST api/2.0/settings/notification/rooms` stored them. So it can hold numeric portal room IDs and string IDs  of third-party rooms. An ID stays in the list after its room is deleted. For a muted room, the portal leaves  its activity out of the hourly room digest and the daily feed. It also skips that room\'s immediate letters.  The Files responses hide its new-item counters. Muting a room changes nothing for its other members. To turn  whole kinds of notification on or off, use `POST api/2.0/settings/notification`.
     * @summary Get muted rooms
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof NotificationsApi
     */
    public getRoomsNotificationSettings(options?: RawAxiosRequestConfig) {
        return NotificationsApiFp(this.configuration).getRoomsNotificationSettings(options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Turns one kind of notification on or off for the calling user. Kinds 0 and 1 of `type` are the new-item badges  and the room activity letters. Kinds 2 and 3 are the daily feed digest and the tips letters. Any signed-in  user can call it, including a guest. It changes data only in the caller\'s own settings. You can repeat it  with the same body. With badges off, the Files responses show `new` as 0 and mark files as muted. With room  activity off, the hourly room digest and immediate room letters, such as mentions, stop. Turning off  kind 2 or 3 stops the daily digest or the tips letters. The call returns the request as sent, not the stored  state. If `type` is not one of these kinds, the call stores nothing but still returns it. So check the result  with `GET api/2.0/settings/notification/{type}`. The call returns 400 if the body cannot be read or has no  `type`. To mute a single room, use `POST api/2.0/settings/notification/rooms`.
     * @summary Set notification status
     * @param {SettingsNotificationsApiSetNotificationSettingsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof NotificationsApi
     */
    public setNotificationSettings(requestParameters: NotificationsApiSetNotificationSettingsRequest = {}, options?: RawAxiosRequestConfig) {
        return NotificationsApiFp(this.configuration).setNotificationSettings(requestParameters.notificationSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Mutes or unmutes one room for the calling user. Set `mute` to true to mute the room, or to false to unmute it.  Any signed-in user can call it, including a guest. It changes data only in the caller\'s own list. One call  changes one room. A repeated call with the same body changes nothing. Name the room in `roomsId`, as a numeric  portal room ID or a string ID of a third-party room. The call checks neither that the room exists nor that the  caller can access it. So it stores a mistyped ID as sent. For a muted room, the portal leaves its activity out  of the hourly room digest and the daily feed. It also skips that room\'s immediate letters. The Files responses  hide its new-item counters. They stop offering the `mute` action on rooms when badges, room activity, and the  daily feed are all off. This call still works then. It returns the whole updated list, like  `GET api/2.0/settings/notification/rooms`.
     * @summary Mute or unmute a room
     * @param {SettingsNotificationsApiSetRoomsNotificationStatusRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof NotificationsApi
     */
    public setRoomsNotificationStatus(requestParameters: NotificationsApiSetRoomsNotificationStatusRequest = {}, options?: RawAxiosRequestConfig) {
        return NotificationsApiFp(this.configuration).setRoomsNotificationStatus(requestParameters.roomsNotificationsSettingsRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

