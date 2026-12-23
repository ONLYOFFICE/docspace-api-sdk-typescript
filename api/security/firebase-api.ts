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
import type { FirebaseDeviceWrapper } from '../../models';
// @ts-ignore
import type { FirebaseRequestDto } from '../../models';
/**
 * FirebaseApi - axios parameter creator
 * @export
 */
export const FirebaseApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Registers a mobile device of the calling user for push notifications of the Documents app. First get the  device\'s Firebase token on the device. The call stores the token with the initial `isSubscribed` state. Any  signed-in user can call it, including a guest. Each registration belongs to the caller and the current portal.  The call changes data, and you can repeat it with the same body. If the token is already registered, the call  returns the stored registration unchanged. It then ignores `isSubscribed`. To turn an existing registration on  or off, use `PUT api/2.0/settings/push/docsubscribe`. In the response, `application` is always `doc`. Only a  subscribed device gets room activity messages, such as an invitation to a room or a new document. The  installation also needs Firebase credentials to send them. If `firebaseDeviceToken` is longer than 255  characters, the call returns 400.
         * @summary Register a push device
         * @param {FirebaseRequestDto} [firebaseRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for docRegisterPusnNotificationDevice operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/doc-register-pusn-notification-device/
         */
        docRegisterPusnNotificationDevice: async (firebaseRequestDto?: FirebaseRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/push/docregisterdevice`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(firebaseRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the push subscription of one registered device of the calling user in the Documents app. Send the  device\'s Firebase token with `isSubscribed` true to turn notifications on, or false to turn them off. First  register the device with `POST api/2.0/settings/push/docregisterdevice`. Any signed-in user can call it,  including a guest. The call matches only registrations of the caller on the current portal. It changes only  the subscription state, never the token. The call changes data, and you can repeat it with the same body. It  returns the updated registration. An empty response means that no registration of the caller has this token.  Then nothing changes, so register the device and call again. A device that is turned off keeps its token but  gets no messages. Other devices of the same account do not change. The kinds of notification an account gets  are a separate setting, returned by `GET api/2.0/settings/notification/{type}`. If the request body cannot be  read, the call returns 400.
         * @summary Set push subscription
         * @param {FirebaseRequestDto} [firebaseRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for subscribeDocumentsPushNotification operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/subscribe-documents-push-notification/
         */
        subscribeDocumentsPushNotification: async (firebaseRequestDto?: FirebaseRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/settings/push/docsubscribe`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(firebaseRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * FirebaseApi - functional programming interface
 * @export
 */
export const FirebaseApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = FirebaseApiAxiosParamCreator(configuration)
    return {
        /**
         * Registers a mobile device of the calling user for push notifications of the Documents app. First get the  device\'s Firebase token on the device. The call stores the token with the initial `isSubscribed` state. Any  signed-in user can call it, including a guest. Each registration belongs to the caller and the current portal.  The call changes data, and you can repeat it with the same body. If the token is already registered, the call  returns the stored registration unchanged. It then ignores `isSubscribed`. To turn an existing registration on  or off, use `PUT api/2.0/settings/push/docsubscribe`. In the response, `application` is always `doc`. Only a  subscribed device gets room activity messages, such as an invitation to a room or a new document. The  installation also needs Firebase credentials to send them. If `firebaseDeviceToken` is longer than 255  characters, the call returns 400.
         * @summary Register a push device
         * @param {FirebaseRequestDto} [firebaseRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for docRegisterPusnNotificationDevice operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/doc-register-pusn-notification-device/
         */
        async docRegisterPusnNotificationDevice(firebaseRequestDto?: FirebaseRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FirebaseDeviceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.docRegisterPusnNotificationDevice(firebaseRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FirebaseApi.docRegisterPusnNotificationDevice']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the push subscription of one registered device of the calling user in the Documents app. Send the  device\'s Firebase token with `isSubscribed` true to turn notifications on, or false to turn them off. First  register the device with `POST api/2.0/settings/push/docregisterdevice`. Any signed-in user can call it,  including a guest. The call matches only registrations of the caller on the current portal. It changes only  the subscription state, never the token. The call changes data, and you can repeat it with the same body. It  returns the updated registration. An empty response means that no registration of the caller has this token.  Then nothing changes, so register the device and call again. A device that is turned off keeps its token but  gets no messages. Other devices of the same account do not change. The kinds of notification an account gets  are a separate setting, returned by `GET api/2.0/settings/notification/{type}`. If the request body cannot be  read, the call returns 400.
         * @summary Set push subscription
         * @param {FirebaseRequestDto} [firebaseRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for subscribeDocumentsPushNotification operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/subscribe-documents-push-notification/
         */
        async subscribeDocumentsPushNotification(firebaseRequestDto?: FirebaseRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FirebaseDeviceWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.subscribeDocumentsPushNotification(firebaseRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['FirebaseApi.subscribeDocumentsPushNotification']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * FirebaseApi - factory interface
 * @export
 */
export const FirebaseApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = FirebaseApiFp(configuration)
    return {
        /**
         * Registers a mobile device of the calling user for push notifications of the Documents app. First get the  device\'s Firebase token on the device. The call stores the token with the initial `isSubscribed` state. Any  signed-in user can call it, including a guest. Each registration belongs to the caller and the current portal.  The call changes data, and you can repeat it with the same body. If the token is already registered, the call  returns the stored registration unchanged. It then ignores `isSubscribed`. To turn an existing registration on  or off, use `PUT api/2.0/settings/push/docsubscribe`. In the response, `application` is always `doc`. Only a  subscribed device gets room activity messages, such as an invitation to a room or a new document. The  installation also needs Firebase credentials to send them. If `firebaseDeviceToken` is longer than 255  characters, the call returns 400.
         * @summary Register a push device
         * @param {FirebaseApiDocRegisterPusnNotificationDeviceRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for docRegisterPusnNotificationDevice operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/doc-register-pusn-notification-device/
         * @throws {RequiredError}
         */
        docRegisterPusnNotificationDevice(requestParameters: FirebaseApiDocRegisterPusnNotificationDeviceRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FirebaseDeviceWrapper> {
            return localVarFp.docRegisterPusnNotificationDevice(requestParameters.firebaseRequestDto, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the push subscription of one registered device of the calling user in the Documents app. Send the  device\'s Firebase token with `isSubscribed` true to turn notifications on, or false to turn them off. First  register the device with `POST api/2.0/settings/push/docregisterdevice`. Any signed-in user can call it,  including a guest. The call matches only registrations of the caller on the current portal. It changes only  the subscription state, never the token. The call changes data, and you can repeat it with the same body. It  returns the updated registration. An empty response means that no registration of the caller has this token.  Then nothing changes, so register the device and call again. A device that is turned off keeps its token but  gets no messages. Other devices of the same account do not change. The kinds of notification an account gets  are a separate setting, returned by `GET api/2.0/settings/notification/{type}`. If the request body cannot be  read, the call returns 400.
         * @summary Set push subscription
         * @param {FirebaseApiSubscribeDocumentsPushNotificationRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for subscribeDocumentsPushNotification operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/subscribe-documents-push-notification/
         * @throws {RequiredError}
         */
        subscribeDocumentsPushNotification(requestParameters: FirebaseApiSubscribeDocumentsPushNotificationRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<FirebaseDeviceWrapper> {
            return localVarFp.subscribeDocumentsPushNotification(requestParameters.firebaseRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for docRegisterPusnNotificationDevice operation in FirebaseApi.
 * @export
 * @interface FirebaseApiDocRegisterPusnNotificationDeviceRequest
 */
export interface FirebaseApiDocRegisterPusnNotificationDeviceRequest {
    /**
     * 
     * @type {FirebaseRequestDto}
     * @memberof FirebaseApiDocRegisterPusnNotificationDevice
     */
    readonly firebaseRequestDto?: FirebaseRequestDto
}

/**
 * Request parameters for subscribeDocumentsPushNotification operation in FirebaseApi.
 * @export
 * @interface FirebaseApiSubscribeDocumentsPushNotificationRequest
 */
export interface FirebaseApiSubscribeDocumentsPushNotificationRequest {
    /**
     * 
     * @type {FirebaseRequestDto}
     * @memberof FirebaseApiSubscribeDocumentsPushNotification
     */
    readonly firebaseRequestDto?: FirebaseRequestDto
}

/**
 * FirebaseApi - object-oriented interface
 * @export
 * @class FirebaseApi
 * @extends {BaseAPI}
 */
export class FirebaseApi extends BaseAPI {
    /**
     * Registers a mobile device of the calling user for push notifications of the Documents app. First get the  device\'s Firebase token on the device. The call stores the token with the initial `isSubscribed` state. Any  signed-in user can call it, including a guest. Each registration belongs to the caller and the current portal.  The call changes data, and you can repeat it with the same body. If the token is already registered, the call  returns the stored registration unchanged. It then ignores `isSubscribed`. To turn an existing registration on  or off, use `PUT api/2.0/settings/push/docsubscribe`. In the response, `application` is always `doc`. Only a  subscribed device gets room activity messages, such as an invitation to a room or a new document. The  installation also needs Firebase credentials to send them. If `firebaseDeviceToken` is longer than 255  characters, the call returns 400.
     * @summary Register a push device
     * @param {SecurityFirebaseApiDocRegisterPusnNotificationDeviceRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FirebaseApi
     */
    public docRegisterPusnNotificationDevice(requestParameters: FirebaseApiDocRegisterPusnNotificationDeviceRequest = {}, options?: RawAxiosRequestConfig) {
        return FirebaseApiFp(this.configuration).docRegisterPusnNotificationDevice(requestParameters.firebaseRequestDto, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the push subscription of one registered device of the calling user in the Documents app. Send the  device\'s Firebase token with `isSubscribed` true to turn notifications on, or false to turn them off. First  register the device with `POST api/2.0/settings/push/docregisterdevice`. Any signed-in user can call it,  including a guest. The call matches only registrations of the caller on the current portal. It changes only  the subscription state, never the token. The call changes data, and you can repeat it with the same body. It  returns the updated registration. An empty response means that no registration of the caller has this token.  Then nothing changes, so register the device and call again. A device that is turned off keeps its token but  gets no messages. Other devices of the same account do not change. The kinds of notification an account gets  are a separate setting, returned by `GET api/2.0/settings/notification/{type}`. If the request body cannot be  read, the call returns 400.
     * @summary Set push subscription
     * @param {SecurityFirebaseApiSubscribeDocumentsPushNotificationRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof FirebaseApi
     */
    public subscribeDocumentsPushNotification(requestParameters: FirebaseApiSubscribeDocumentsPushNotificationRequest = {}, options?: RawAxiosRequestConfig) {
        return FirebaseApiFp(this.configuration).subscribeDocumentsPushNotification(requestParameters.firebaseRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

