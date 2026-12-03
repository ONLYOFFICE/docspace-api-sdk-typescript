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
import type { StringWrapper } from '../../models';
/**
 * OAuth2Api - axios parameter creator
 * @export
 */
export const OAuth2ApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Issues a JWT that identifies the caller to the identity service. That service stores the OAuth2 apps of the  installation. Any signed-in user can call it, including a guest. The token always describes the caller, never  another user. The installation signs it with its own key, and it expires after five minutes. The token  carries the user ID, name, and email, and the portal ID and address. It also says if the caller is a DocSpace  admin or a guest. Last, it says if the developer tools setting opens OAuth2 apps to all users. Send the token  to the identity service in the `x-signature` header. This API does not accept it instead of the token of  `POST api/2.0/authentication`. The call is read-only and returns the token as a plain string. Request a new  token before each exchange instead of storing it.
         * @summary Generate JWT token
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for generateJwtToken operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-jwt-token/
         */
        generateJwtToken: async (options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/security/oauth2/token`;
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
    }
};

/**
 * OAuth2Api - functional programming interface
 * @export
 */
export const OAuth2ApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = OAuth2ApiAxiosParamCreator(configuration)
    return {
        /**
         * Issues a JWT that identifies the caller to the identity service. That service stores the OAuth2 apps of the  installation. Any signed-in user can call it, including a guest. The token always describes the caller, never  another user. The installation signs it with its own key, and it expires after five minutes. The token  carries the user ID, name, and email, and the portal ID and address. It also says if the caller is a DocSpace  admin or a guest. Last, it says if the developer tools setting opens OAuth2 apps to all users. Send the token  to the identity service in the `x-signature` header. This API does not accept it instead of the token of  `POST api/2.0/authentication`. The call is read-only and returns the token as a plain string. Request a new  token before each exchange instead of storing it.
         * @summary Generate JWT token
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for generateJwtToken operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-jwt-token/
         */
        async generateJwtToken(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.generateJwtToken(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['OAuth2Api.generateJwtToken']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * OAuth2Api - factory interface
 * @export
 */
export const OAuth2ApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = OAuth2ApiFp(configuration)
    return {
        /**
         * Issues a JWT that identifies the caller to the identity service. That service stores the OAuth2 apps of the  installation. Any signed-in user can call it, including a guest. The token always describes the caller, never  another user. The installation signs it with its own key, and it expires after five minutes. The token  carries the user ID, name, and email, and the portal ID and address. It also says if the caller is a DocSpace  admin or a guest. Last, it says if the developer tools setting opens OAuth2 apps to all users. Send the token  to the identity service in the `x-signature` header. This API does not accept it instead of the token of  `POST api/2.0/authentication`. The call is read-only and returns the token as a plain string. Request a new  token before each exchange instead of storing it.
         * @summary Generate JWT token
         * @param {*} [options] Override http request option.
         * REST API Reference for generateJwtToken operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/generate-jwt-token/
         * @throws {RequiredError}
         */
        generateJwtToken(options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.generateJwtToken(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * OAuth2Api - object-oriented interface
 * @export
 * @class OAuth2Api
 * @extends {BaseAPI}
 */
export class OAuth2Api extends BaseAPI {
    /**
     * Issues a JWT that identifies the caller to the identity service. That service stores the OAuth2 apps of the  installation. Any signed-in user can call it, including a guest. The token always describes the caller, never  another user. The installation signs it with its own key, and it expires after five minutes. The token  carries the user ID, name, and email, and the portal ID and address. It also says if the caller is a DocSpace  admin or a guest. Last, it says if the developer tools setting opens OAuth2 apps to all users. Send the token  to the identity service in the `x-signature` header. This API does not accept it instead of the token of  `POST api/2.0/authentication`. The call is read-only and returns the token as a plain string. Request a new  token before each exchange instead of storing it.
     * @summary Generate JWT token
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof OAuth2Api
     */
    public generateJwtToken(options?: RawAxiosRequestConfig) {
        return OAuth2ApiFp(this.configuration).generateJwtToken(options).then((request) => request(this.axios, this.basePath));
    }
}

