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
import type { ChangeEmailRequest } from '../../models';
// @ts-ignore
import type { EmployeeFullWrapper } from '../../models';
// @ts-ignore
import type { ErrorApiResponse } from '../../models';
// @ts-ignore
import type { StringWrapper } from '../../models';
// @ts-ignore
import type { UpdateMemberRequestDto } from '../../models';
/**
 * EmailApi - axios parameter creator
 * @export
 */
export const EmailApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Sets a new email address for an account. This is the last step of an email change. Sign the request with the  confirmation token from the emailed link. An expired token, or the token of an earlier link, returns 401. The  account must be `Active`. Otherwise the call returns 403. Only the portal owner can change the address of the portal owner. If no account  has the ID, the call returns 404. Pass the address in `email`, or encrypted in `encEmail` as the link has it.  The call returns 400 if the address is empty or malformed. The call changes data. You can repeat it with the  same body and token. It saves a new address in lowercase and marks the account `Activated`. An address equal to  the current one changes nothing. To send the link, use `POST api/2.0/people/email`.
         * @summary Change a user email
         * @param {string} userId The ID of the account whose address is set, taken from the route. It has to match the account the  confirmation token was issued for, and the account has to be active.
         * @param {ChangeEmailRequest} changeEmailRequest The new address, in plain text or in the encrypted form the confirmation link carries.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeUserEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-user-email/
         */
        changeUserEmail: async (userId: string, changeEmailRequest: ChangeEmailRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('changeUserEmail', 'userId', userId)
            // verify required parameter 'changeEmailRequest' is not null or undefined
            assertParamExists('changeUserEmail', 'changeEmailRequest', changeEmailRequest)

            const localVarPath = `/api/2.0/people/{userId}/email`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(changeEmailRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Changes the email address of an account, or sends a link that confirms the change. If the caller is not a  DocSpace admin, the call emails a link to the new address. The address changes only when they follow the link  to `PUT api/2.0/people/{userId}/email`. A DocSpace admin changes the address of any account immediately. The  call then marks the account not activated, ends its sessions, and emails it activation instructions. If a  DocSpace admin changes the address back to one that recently got activation instructions, the call sends  nothing. The link of that email still works. Any signed-in user can call it for their own account. Another  account requires a DocSpace admin, and other callers get 403. Only the portal owner can change the address of  the portal owner. The same applies to another DocSpace admin. If the account does not exist, is disabled, or  is a pending invitation, the call returns 404. The call returns 400 if the address is empty or malformed. It  also returns 400 if any account has the address, even this one. The call changes data. A repeated call by a  DocSpace admin returns 400. For other callers, each call emails a new link, and the earlier link stops working.  The portal limits the rate of these calls. It returns a message for the user with the address.
         * @summary Send instructions to change email
         * @param {UpdateMemberRequestDto} [updateMemberRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendEmailChangeInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-email-change-instructions/
         */
        sendEmailChangeInstructions: async (updateMemberRequestDto?: UpdateMemberRequestDto, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {

            const localVarPath = `/api/2.0/people/email`;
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
            localVarRequestOptions.data = serializeDataIfNeeded(updateMemberRequestDto, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * EmailApi - functional programming interface
 * @export
 */
export const EmailApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = EmailApiAxiosParamCreator(configuration)
    return {
        /**
         * Sets a new email address for an account. This is the last step of an email change. Sign the request with the  confirmation token from the emailed link. An expired token, or the token of an earlier link, returns 401. The  account must be `Active`. Otherwise the call returns 403. Only the portal owner can change the address of the portal owner. If no account  has the ID, the call returns 404. Pass the address in `email`, or encrypted in `encEmail` as the link has it.  The call returns 400 if the address is empty or malformed. The call changes data. You can repeat it with the  same body and token. It saves a new address in lowercase and marks the account `Activated`. An address equal to  the current one changes nothing. To send the link, use `POST api/2.0/people/email`.
         * @summary Change a user email
         * @param {string} userId The ID of the account whose address is set, taken from the route. It has to match the account the  confirmation token was issued for, and the account has to be active.
         * @param {ChangeEmailRequest} changeEmailRequest The new address, in plain text or in the encrypted form the confirmation link carries.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for changeUserEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-user-email/
         */
        async changeUserEmail(userId: string, changeEmailRequest: ChangeEmailRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EmployeeFullWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.changeUserEmail(userId, changeEmailRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EmailApi.changeUserEmail']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Changes the email address of an account, or sends a link that confirms the change. If the caller is not a  DocSpace admin, the call emails a link to the new address. The address changes only when they follow the link  to `PUT api/2.0/people/{userId}/email`. A DocSpace admin changes the address of any account immediately. The  call then marks the account not activated, ends its sessions, and emails it activation instructions. If a  DocSpace admin changes the address back to one that recently got activation instructions, the call sends  nothing. The link of that email still works. Any signed-in user can call it for their own account. Another  account requires a DocSpace admin, and other callers get 403. Only the portal owner can change the address of  the portal owner. The same applies to another DocSpace admin. If the account does not exist, is disabled, or  is a pending invitation, the call returns 404. The call returns 400 if the address is empty or malformed. It  also returns 400 if any account has the address, even this one. The call changes data. A repeated call by a  DocSpace admin returns 400. For other callers, each call emails a new link, and the earlier link stops working.  The portal limits the rate of these calls. It returns a message for the user with the address.
         * @summary Send instructions to change email
         * @param {UpdateMemberRequestDto} [updateMemberRequestDto] 
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for sendEmailChangeInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-email-change-instructions/
         */
        async sendEmailChangeInstructions(updateMemberRequestDto?: UpdateMemberRequestDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<StringWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sendEmailChangeInstructions(updateMemberRequestDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EmailApi.sendEmailChangeInstructions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * EmailApi - factory interface
 * @export
 */
export const EmailApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = EmailApiFp(configuration)
    return {
        /**
         * Sets a new email address for an account. This is the last step of an email change. Sign the request with the  confirmation token from the emailed link. An expired token, or the token of an earlier link, returns 401. The  account must be `Active`. Otherwise the call returns 403. Only the portal owner can change the address of the portal owner. If no account  has the ID, the call returns 404. Pass the address in `email`, or encrypted in `encEmail` as the link has it.  The call returns 400 if the address is empty or malformed. The call changes data. You can repeat it with the  same body and token. It saves a new address in lowercase and marks the account `Activated`. An address equal to  the current one changes nothing. To send the link, use `POST api/2.0/people/email`.
         * @summary Change a user email
         * @param {EmailApiChangeUserEmailRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for changeUserEmail operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/change-user-email/
         * @throws {RequiredError}
         */
        changeUserEmail(requestParameters: EmailApiChangeUserEmailRequest, options?: RawAxiosRequestConfig): AxiosPromise<EmployeeFullWrapper> {
            return localVarFp.changeUserEmail(requestParameters.userId, requestParameters.changeEmailRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Changes the email address of an account, or sends a link that confirms the change. If the caller is not a  DocSpace admin, the call emails a link to the new address. The address changes only when they follow the link  to `PUT api/2.0/people/{userId}/email`. A DocSpace admin changes the address of any account immediately. The  call then marks the account not activated, ends its sessions, and emails it activation instructions. If a  DocSpace admin changes the address back to one that recently got activation instructions, the call sends  nothing. The link of that email still works. Any signed-in user can call it for their own account. Another  account requires a DocSpace admin, and other callers get 403. Only the portal owner can change the address of  the portal owner. The same applies to another DocSpace admin. If the account does not exist, is disabled, or  is a pending invitation, the call returns 404. The call returns 400 if the address is empty or malformed. It  also returns 400 if any account has the address, even this one. The call changes data. A repeated call by a  DocSpace admin returns 400. For other callers, each call emails a new link, and the earlier link stops working.  The portal limits the rate of these calls. It returns a message for the user with the address.
         * @summary Send instructions to change email
         * @param {EmailApiSendEmailChangeInstructionsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for sendEmailChangeInstructions operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/send-email-change-instructions/
         * @throws {RequiredError}
         */
        sendEmailChangeInstructions(requestParameters: EmailApiSendEmailChangeInstructionsRequest = {}, options?: RawAxiosRequestConfig): AxiosPromise<StringWrapper> {
            return localVarFp.sendEmailChangeInstructions(requestParameters.updateMemberRequestDto, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for changeUserEmail operation in EmailApi.
 * @export
 * @interface EmailApiChangeUserEmailRequest
 */
export interface EmailApiChangeUserEmailRequest {
    /**
     * The ID of the account whose address is set, taken from the route. It has to match the account the  confirmation token was issued for, and the account has to be active.
     * @type {string}
     * @memberof EmailApiChangeUserEmail
     */
    readonly userId: string

    /**
     * The new address, in plain text or in the encrypted form the confirmation link carries.
     * @type {ChangeEmailRequest}
     * @memberof EmailApiChangeUserEmail
     */
    readonly changeEmailRequest: ChangeEmailRequest
}

/**
 * Request parameters for sendEmailChangeInstructions operation in EmailApi.
 * @export
 * @interface EmailApiSendEmailChangeInstructionsRequest
 */
export interface EmailApiSendEmailChangeInstructionsRequest {
    /**
     * 
     * @type {UpdateMemberRequestDto}
     * @memberof EmailApiSendEmailChangeInstructions
     */
    readonly updateMemberRequestDto?: UpdateMemberRequestDto
}

/**
 * EmailApi - object-oriented interface
 * @export
 * @class EmailApi
 * @extends {BaseAPI}
 */
export class EmailApi extends BaseAPI {
    /**
     * Sets a new email address for an account. This is the last step of an email change. Sign the request with the  confirmation token from the emailed link. An expired token, or the token of an earlier link, returns 401. The  account must be `Active`. Otherwise the call returns 403. Only the portal owner can change the address of the portal owner. If no account  has the ID, the call returns 404. Pass the address in `email`, or encrypted in `encEmail` as the link has it.  The call returns 400 if the address is empty or malformed. The call changes data. You can repeat it with the  same body and token. It saves a new address in lowercase and marks the account `Activated`. An address equal to  the current one changes nothing. To send the link, use `POST api/2.0/people/email`.
     * @summary Change a user email
     * @param {PeopleEmailApiChangeUserEmailRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof EmailApi
     */
    public changeUserEmail(requestParameters: EmailApiChangeUserEmailRequest, options?: RawAxiosRequestConfig) {
        return EmailApiFp(this.configuration).changeUserEmail(requestParameters.userId, requestParameters.changeEmailRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Changes the email address of an account, or sends a link that confirms the change. If the caller is not a  DocSpace admin, the call emails a link to the new address. The address changes only when they follow the link  to `PUT api/2.0/people/{userId}/email`. A DocSpace admin changes the address of any account immediately. The  call then marks the account not activated, ends its sessions, and emails it activation instructions. If a  DocSpace admin changes the address back to one that recently got activation instructions, the call sends  nothing. The link of that email still works. Any signed-in user can call it for their own account. Another  account requires a DocSpace admin, and other callers get 403. Only the portal owner can change the address of  the portal owner. The same applies to another DocSpace admin. If the account does not exist, is disabled, or  is a pending invitation, the call returns 404. The call returns 400 if the address is empty or malformed. It  also returns 400 if any account has the address, even this one. The call changes data. A repeated call by a  DocSpace admin returns 400. For other callers, each call emails a new link, and the earlier link stops working.  The portal limits the rate of these calls. It returns a message for the user with the address.
     * @summary Send instructions to change email
     * @param {PeopleEmailApiSendEmailChangeInstructionsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof EmailApi
     */
    public sendEmailChangeInstructions(requestParameters: EmailApiSendEmailChangeInstructionsRequest = {}, options?: RawAxiosRequestConfig) {
        return EmailApiFp(this.configuration).sendEmailChangeInstructions(requestParameters.updateMemberRequestDto, options).then((request) => request(this.axios, this.basePath));
    }
}

