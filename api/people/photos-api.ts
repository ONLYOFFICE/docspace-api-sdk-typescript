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
import type { FileUploadResultWrapper } from '../../models';
// @ts-ignore
import type { ThumbnailsDataWrapper } from '../../models';
// @ts-ignore
import type { ThumbnailsRequest } from '../../models';
// @ts-ignore
import type { UpdatePhotoMemberRequest } from '../../models';
/**
 * PhotosApi - axios parameter creator
 * @export
 */
export const PhotosApiAxiosParamCreator = function (configuration?: Configuration) {
    
    
    return {
        /**
         * Crops the avatar of your own profile and rebuilds all its thumbnail sizes.  This is the second step of changing an avatar by hand.  With `tmpFile`, the call crops the temporary image from `POST api/2.0/people/{userId}/photo` with `autosave`  off. Then it makes the result the main photo and deletes the temporary file.  Without `tmpFile`, the call crops the current photo of the profile again.  A `width` and `height` of 0 keep the whole image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call changes data and replaces the previous crop.  You can repeat it without `tmpFile` and with new coordinates.  A repeated call with the same `tmpFile` returns 404.  The call returns the URLs of every size, as `GET api/2.0/people/{userId}/photo` does.  If no user has the ID or no temporary file has the name in `tmpFile`, the call returns 404. If `tmpFile` is  empty or not an image, the call returns 400. A too large image also returns 400.
         * @summary Create photo thumbnails
         * @param {string} userId The profile whose avatar is cropped, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
         * @param {ThumbnailsRequest} thumbnailsRequest The crop rectangle, and optionally the temporary image to crop.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createMemberPhotoThumbnails operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-member-photo-thumbnails/
         */
        createMemberPhotoThumbnails: async (userId: string, thumbnailsRequest: ThumbnailsRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('createMemberPhotoThumbnails', 'userId', userId)
            // verify required parameter 'thumbnailsRequest' is not null or undefined
            assertParamExists('createMemberPhotoThumbnails', 'thumbnailsRequest', thumbnailsRequest)

            const localVarPath = `/api/2.0/people/{userId}/photo/thumbnails`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(thumbnailsRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Deletes the avatar of your own profile, so the profile shows the default image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call deletes the stored image and all its sizes, and this cannot be undone.  You can repeat the call, even when the profile has no avatar.  It returns the URLs of every size, which now point to the default image.  To set a new avatar, use `POST api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook even when the profile had no avatar.
         * @summary Delete a user photo
         * @param {string} userId The profile whose avatar the operation addresses, taken from the route. Either the ID of the account or its  user name is accepted. Reading a photo works for any account the caller may see, while deleting one only  works for the calling account itself.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-photo/
         */
        deleteMemberPhoto: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('deleteMemberPhoto', 'userId', userId)

            const localVarPath = `/api/2.0/people/{userId}/photo`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
         * Returns the URLs of the avatar of a profile in every size the portal keeps.  Any signed-in user can call it for an account they can see.  If the caller cannot see the account, the call returns 403.  A guest sees only the accounts related to them.  The call is read-only.  A profile without its own avatar gets the URLs of the default image.  The URLs change with the avatar. Request them again before each use.  To change the avatar, use `POST api/2.0/people/{userId}/photo` for a file or  `PUT api/2.0/people/{userId}/photo` for a URL.  To delete it, use `DELETE api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.
         * @summary Get a user photo
         * @param {string} userId The profile whose avatar the operation addresses, taken from the route. Either the ID of the account or its  user name is accepted. Reading a photo works for any account the caller may see, while deleting one only  works for the calling account itself.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-member-photo/
         */
        getMemberPhoto: async (userId: string, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('getMemberPhoto', 'userId', userId)

            const localVarPath = `/api/2.0/people/{userId}/photo`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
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
         * Sets the avatar of your own profile from an image that the portal downloads from the URL in `files`.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The URL is absolute or relative to the portal.  It must use HTTPS. Only a request that came over HTTP may pass an HTTP URL.  The call changes data and replaces the avatar and all its sizes.  You can repeat it with the same body.  If `files` is the URL the profile already uses, the call keeps the current image.  To send the image bytes, use `POST api/2.0/people/{userId}/photo`.  To delete the avatar, use `DELETE api/2.0/people/{userId}/photo`.  If `files` is empty, the call returns 400.  It also returns 403 if the portal refuses the URL or the server behind it returns an error.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook on every call, even when `files` is the current avatar.
         * @summary Update a user photo
         * @param {string} userId The profile whose avatar is replaced, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
         * @param {UpdatePhotoMemberRequest} updatePhotoMemberRequest The address of the image to use as the new avatar.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member-photo/
         */
        updateMemberPhoto: async (userId: string, updatePhotoMemberRequest: UpdatePhotoMemberRequest, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('updateMemberPhoto', 'userId', userId)
            // verify required parameter 'updatePhotoMemberRequest' is not null or undefined
            assertParamExists('updateMemberPhoto', 'updatePhotoMemberRequest', updatePhotoMemberRequest)

            const localVarPath = `/api/2.0/people/{userId}/photo`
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
            localVarRequestOptions.data = serializeDataIfNeeded(updatePhotoMemberRequest, localVarRequestOptions, configuration)

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        /**
         * Uploads an image as the avatar of your own profile, or as a temporary file.  With `autosave` set to true, the image immediately becomes the avatar.  The call builds all its sizes and returns their URLs in `data`.  Each URL has a `hash` parameter that changes with the avatar. So an app can cache these URLs.  With `autosave` false, the call only saves a temporary file and returns it in `data`.  Pass this value as `tmpFile` to `POST api/2.0/people/{userId}/photo/thumbnails` to choose the crop.  The profile does not change until that call succeeds.  Any signed-in user can call it for their own profile only.  A call for another profile gets 200 with `success` set to false.  With `autosave` true, the call changes data. You can repeat it with the same file.  The image must be PNG or JPEG and fit the image size limit.  The call reports every error in the body, with the status 200.  It sets `success` to false and puts the reason in `message`.  This covers a missing file, a wrong format, and a too large image.  So check `success`, not the status.  Raises the `user.updated` webhook only when `autosave` is true and the image is saved to the profile.
         * @summary Upload a user photo
         * @param {string} userId The profile whose avatar is uploaded, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
         * @param {File} file The image itself, sent as a multipart form field. It has to be a raster format the portal can read and stay  within the portal limit on image size; sending no file makes the operation answer with `success` false rather  than an error status.
         * @param {boolean} [autosave] Set it to true to make the uploaded image the avatar right away. With the default false the image is only  stored as a temporary file whose name comes back in `data`, and it has to be passed to  `POST api/2.0/people/{userId}/photo/thumbnails` to take effect.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-member-photo/
         */
        uploadMemberPhoto: async (userId: string, file: File, autosave?: boolean, options: RawAxiosRequestConfig = {}): Promise<RequestArgs> => {
            // verify required parameter 'userId' is not null or undefined
            assertParamExists('uploadMemberPhoto', 'userId', userId)
            // verify required parameter 'file' is not null or undefined
            assertParamExists('uploadMemberPhoto', 'file', file)

            const localVarPath = `/api/2.0/people/{userId}/photo`
                .replace(`{${"userId"}}`, encodeURIComponent(String(userId)));
            // use dummy base URL string because the URL constructor only accepts absolute URLs.
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }

            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options};
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            const localVarFormParams = new ((configuration && configuration.formDataCtor) || FormData)();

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


            if (file !== undefined) { 
                localVarFormParams.append('file', file as any);
            }
    
            if (autosave !== undefined) { 
                localVarFormParams.append('autosave', String(autosave) as any);
            }
    
    
            localVarHeaderParameter['Content-Type'] = 'multipart/form-data';
    
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = {...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers};
            localVarRequestOptions.data = localVarFormParams;

            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    }
};

/**
 * PhotosApi - functional programming interface
 * @export
 */
export const PhotosApiFp = function(configuration?: Configuration) {
    const localVarAxiosParamCreator = PhotosApiAxiosParamCreator(configuration)
    return {
        /**
         * Crops the avatar of your own profile and rebuilds all its thumbnail sizes.  This is the second step of changing an avatar by hand.  With `tmpFile`, the call crops the temporary image from `POST api/2.0/people/{userId}/photo` with `autosave`  off. Then it makes the result the main photo and deletes the temporary file.  Without `tmpFile`, the call crops the current photo of the profile again.  A `width` and `height` of 0 keep the whole image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call changes data and replaces the previous crop.  You can repeat it without `tmpFile` and with new coordinates.  A repeated call with the same `tmpFile` returns 404.  The call returns the URLs of every size, as `GET api/2.0/people/{userId}/photo` does.  If no user has the ID or no temporary file has the name in `tmpFile`, the call returns 404. If `tmpFile` is  empty or not an image, the call returns 400. A too large image also returns 400.
         * @summary Create photo thumbnails
         * @param {string} userId The profile whose avatar is cropped, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
         * @param {ThumbnailsRequest} thumbnailsRequest The crop rectangle, and optionally the temporary image to crop.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for createMemberPhotoThumbnails operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-member-photo-thumbnails/
         */
        async createMemberPhotoThumbnails(userId: string, thumbnailsRequest: ThumbnailsRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThumbnailsDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.createMemberPhotoThumbnails(userId, thumbnailsRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PhotosApi.createMemberPhotoThumbnails']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Deletes the avatar of your own profile, so the profile shows the default image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call deletes the stored image and all its sizes, and this cannot be undone.  You can repeat the call, even when the profile has no avatar.  It returns the URLs of every size, which now point to the default image.  To set a new avatar, use `POST api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook even when the profile had no avatar.
         * @summary Delete a user photo
         * @param {string} userId The profile whose avatar the operation addresses, taken from the route. Either the ID of the account or its  user name is accepted. Reading a photo works for any account the caller may see, while deleting one only  works for the calling account itself.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for deleteMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-photo/
         */
        async deleteMemberPhoto(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThumbnailsDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.deleteMemberPhoto(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PhotosApi.deleteMemberPhoto']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Returns the URLs of the avatar of a profile in every size the portal keeps.  Any signed-in user can call it for an account they can see.  If the caller cannot see the account, the call returns 403.  A guest sees only the accounts related to them.  The call is read-only.  A profile without its own avatar gets the URLs of the default image.  The URLs change with the avatar. Request them again before each use.  To change the avatar, use `POST api/2.0/people/{userId}/photo` for a file or  `PUT api/2.0/people/{userId}/photo` for a URL.  To delete it, use `DELETE api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.
         * @summary Get a user photo
         * @param {string} userId The profile whose avatar the operation addresses, taken from the route. Either the ID of the account or its  user name is accepted. Reading a photo works for any account the caller may see, while deleting one only  works for the calling account itself.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for getMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-member-photo/
         */
        async getMemberPhoto(userId: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThumbnailsDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.getMemberPhoto(userId, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PhotosApi.getMemberPhoto']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Sets the avatar of your own profile from an image that the portal downloads from the URL in `files`.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The URL is absolute or relative to the portal.  It must use HTTPS. Only a request that came over HTTP may pass an HTTP URL.  The call changes data and replaces the avatar and all its sizes.  You can repeat it with the same body.  If `files` is the URL the profile already uses, the call keeps the current image.  To send the image bytes, use `POST api/2.0/people/{userId}/photo`.  To delete the avatar, use `DELETE api/2.0/people/{userId}/photo`.  If `files` is empty, the call returns 400.  It also returns 403 if the portal refuses the URL or the server behind it returns an error.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook on every call, even when `files` is the current avatar.
         * @summary Update a user photo
         * @param {string} userId The profile whose avatar is replaced, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
         * @param {UpdatePhotoMemberRequest} updatePhotoMemberRequest The address of the image to use as the new avatar.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for updateMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member-photo/
         */
        async updateMemberPhoto(userId: string, updatePhotoMemberRequest: UpdatePhotoMemberRequest, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<ThumbnailsDataWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateMemberPhoto(userId, updatePhotoMemberRequest, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PhotosApi.updateMemberPhoto']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        /**
         * Uploads an image as the avatar of your own profile, or as a temporary file.  With `autosave` set to true, the image immediately becomes the avatar.  The call builds all its sizes and returns their URLs in `data`.  Each URL has a `hash` parameter that changes with the avatar. So an app can cache these URLs.  With `autosave` false, the call only saves a temporary file and returns it in `data`.  Pass this value as `tmpFile` to `POST api/2.0/people/{userId}/photo/thumbnails` to choose the crop.  The profile does not change until that call succeeds.  Any signed-in user can call it for their own profile only.  A call for another profile gets 200 with `success` set to false.  With `autosave` true, the call changes data. You can repeat it with the same file.  The image must be PNG or JPEG and fit the image size limit.  The call reports every error in the body, with the status 200.  It sets `success` to false and puts the reason in `message`.  This covers a missing file, a wrong format, and a too large image.  So check `success`, not the status.  Raises the `user.updated` webhook only when `autosave` is true and the image is saved to the profile.
         * @summary Upload a user photo
         * @param {string} userId The profile whose avatar is uploaded, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
         * @param {File} file The image itself, sent as a multipart form field. It has to be a raster format the portal can read and stay  within the portal limit on image size; sending no file makes the operation answer with `success` false rather  than an error status.
         * @param {boolean} [autosave] Set it to true to make the uploaded image the avatar right away. With the default false the image is only  stored as a temporary file whose name comes back in `data`, and it has to be passed to  `POST api/2.0/people/{userId}/photo/thumbnails` to take effect.
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         * REST API Reference for uploadMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-member-photo/
         */
        async uploadMemberPhoto(userId: string, file: File, autosave?: boolean, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FileUploadResultWrapper>> {
            const localVarAxiosArgs = await localVarAxiosParamCreator.uploadMemberPhoto(userId, file, autosave, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['PhotosApi.uploadMemberPhoto']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    }
};

/**
 * PhotosApi - factory interface
 * @export
 */
export const PhotosApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    const localVarFp = PhotosApiFp(configuration)
    return {
        /**
         * Crops the avatar of your own profile and rebuilds all its thumbnail sizes.  This is the second step of changing an avatar by hand.  With `tmpFile`, the call crops the temporary image from `POST api/2.0/people/{userId}/photo` with `autosave`  off. Then it makes the result the main photo and deletes the temporary file.  Without `tmpFile`, the call crops the current photo of the profile again.  A `width` and `height` of 0 keep the whole image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call changes data and replaces the previous crop.  You can repeat it without `tmpFile` and with new coordinates.  A repeated call with the same `tmpFile` returns 404.  The call returns the URLs of every size, as `GET api/2.0/people/{userId}/photo` does.  If no user has the ID or no temporary file has the name in `tmpFile`, the call returns 404. If `tmpFile` is  empty or not an image, the call returns 400. A too large image also returns 400.
         * @summary Create photo thumbnails
         * @param {PhotosApiCreateMemberPhotoThumbnailsRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for createMemberPhotoThumbnails operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/create-member-photo-thumbnails/
         * @throws {RequiredError}
         */
        createMemberPhotoThumbnails(requestParameters: PhotosApiCreateMemberPhotoThumbnailsRequest, options?: RawAxiosRequestConfig): AxiosPromise<ThumbnailsDataWrapper> {
            return localVarFp.createMemberPhotoThumbnails(requestParameters.userId, requestParameters.thumbnailsRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Deletes the avatar of your own profile, so the profile shows the default image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call deletes the stored image and all its sizes, and this cannot be undone.  You can repeat the call, even when the profile has no avatar.  It returns the URLs of every size, which now point to the default image.  To set a new avatar, use `POST api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook even when the profile had no avatar.
         * @summary Delete a user photo
         * @param {PhotosApiDeleteMemberPhotoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for deleteMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/delete-member-photo/
         * @throws {RequiredError}
         */
        deleteMemberPhoto(requestParameters: PhotosApiDeleteMemberPhotoRequest, options?: RawAxiosRequestConfig): AxiosPromise<ThumbnailsDataWrapper> {
            return localVarFp.deleteMemberPhoto(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Returns the URLs of the avatar of a profile in every size the portal keeps.  Any signed-in user can call it for an account they can see.  If the caller cannot see the account, the call returns 403.  A guest sees only the accounts related to them.  The call is read-only.  A profile without its own avatar gets the URLs of the default image.  The URLs change with the avatar. Request them again before each use.  To change the avatar, use `POST api/2.0/people/{userId}/photo` for a file or  `PUT api/2.0/people/{userId}/photo` for a URL.  To delete it, use `DELETE api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.
         * @summary Get a user photo
         * @param {PhotosApiGetMemberPhotoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for getMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/get-member-photo/
         * @throws {RequiredError}
         */
        getMemberPhoto(requestParameters: PhotosApiGetMemberPhotoRequest, options?: RawAxiosRequestConfig): AxiosPromise<ThumbnailsDataWrapper> {
            return localVarFp.getMemberPhoto(requestParameters.userId, options).then((request) => request(axios, basePath));
        },
        /**
         * Sets the avatar of your own profile from an image that the portal downloads from the URL in `files`.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The URL is absolute or relative to the portal.  It must use HTTPS. Only a request that came over HTTP may pass an HTTP URL.  The call changes data and replaces the avatar and all its sizes.  You can repeat it with the same body.  If `files` is the URL the profile already uses, the call keeps the current image.  To send the image bytes, use `POST api/2.0/people/{userId}/photo`.  To delete the avatar, use `DELETE api/2.0/people/{userId}/photo`.  If `files` is empty, the call returns 400.  It also returns 403 if the portal refuses the URL or the server behind it returns an error.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook on every call, even when `files` is the current avatar.
         * @summary Update a user photo
         * @param {PhotosApiUpdateMemberPhotoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for updateMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/update-member-photo/
         * @throws {RequiredError}
         */
        updateMemberPhoto(requestParameters: PhotosApiUpdateMemberPhotoRequest, options?: RawAxiosRequestConfig): AxiosPromise<ThumbnailsDataWrapper> {
            return localVarFp.updateMemberPhoto(requestParameters.userId, requestParameters.updatePhotoMemberRequest, options).then((request) => request(axios, basePath));
        },
        /**
         * Uploads an image as the avatar of your own profile, or as a temporary file.  With `autosave` set to true, the image immediately becomes the avatar.  The call builds all its sizes and returns their URLs in `data`.  Each URL has a `hash` parameter that changes with the avatar. So an app can cache these URLs.  With `autosave` false, the call only saves a temporary file and returns it in `data`.  Pass this value as `tmpFile` to `POST api/2.0/people/{userId}/photo/thumbnails` to choose the crop.  The profile does not change until that call succeeds.  Any signed-in user can call it for their own profile only.  A call for another profile gets 200 with `success` set to false.  With `autosave` true, the call changes data. You can repeat it with the same file.  The image must be PNG or JPEG and fit the image size limit.  The call reports every error in the body, with the status 200.  It sets `success` to false and puts the reason in `message`.  This covers a missing file, a wrong format, and a too large image.  So check `success`, not the status.  Raises the `user.updated` webhook only when `autosave` is true and the image is saved to the profile.
         * @summary Upload a user photo
         * @param {PhotosApiUploadMemberPhotoRequest} requestParameters Request parameters.
         * @param {*} [options] Override http request option.
         * REST API Reference for uploadMemberPhoto operation
         * @see https://api.onlyoffice.com/docspace/api-backend/usage-api/upload-member-photo/
         * @throws {RequiredError}
         */
        uploadMemberPhoto(requestParameters: PhotosApiUploadMemberPhotoRequest, options?: RawAxiosRequestConfig): AxiosPromise<FileUploadResultWrapper> {
            return localVarFp.uploadMemberPhoto(requestParameters.userId, requestParameters.file, requestParameters.autosave, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * Request parameters for createMemberPhotoThumbnails operation in PhotosApi.
 * @export
 * @interface PhotosApiCreateMemberPhotoThumbnailsRequest
 */
export interface PhotosApiCreateMemberPhotoThumbnailsRequest {
    /**
     * The profile whose avatar is cropped, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
     * @type {string}
     * @memberof PhotosApiCreateMemberPhotoThumbnails
     */
    readonly userId: string

    /**
     * The crop rectangle, and optionally the temporary image to crop.
     * @type {ThumbnailsRequest}
     * @memberof PhotosApiCreateMemberPhotoThumbnails
     */
    readonly thumbnailsRequest: ThumbnailsRequest
}

/**
 * Request parameters for deleteMemberPhoto operation in PhotosApi.
 * @export
 * @interface PhotosApiDeleteMemberPhotoRequest
 */
export interface PhotosApiDeleteMemberPhotoRequest {
    /**
     * The profile whose avatar the operation addresses, taken from the route. Either the ID of the account or its  user name is accepted. Reading a photo works for any account the caller may see, while deleting one only  works for the calling account itself.
     * @type {string}
     * @memberof PhotosApiDeleteMemberPhoto
     */
    readonly userId: string
}

/**
 * Request parameters for getMemberPhoto operation in PhotosApi.
 * @export
 * @interface PhotosApiGetMemberPhotoRequest
 */
export interface PhotosApiGetMemberPhotoRequest {
    /**
     * The profile whose avatar the operation addresses, taken from the route. Either the ID of the account or its  user name is accepted. Reading a photo works for any account the caller may see, while deleting one only  works for the calling account itself.
     * @type {string}
     * @memberof PhotosApiGetMemberPhoto
     */
    readonly userId: string
}

/**
 * Request parameters for updateMemberPhoto operation in PhotosApi.
 * @export
 * @interface PhotosApiUpdateMemberPhotoRequest
 */
export interface PhotosApiUpdateMemberPhotoRequest {
    /**
     * The profile whose avatar is replaced, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
     * @type {string}
     * @memberof PhotosApiUpdateMemberPhoto
     */
    readonly userId: string

    /**
     * The address of the image to use as the new avatar.
     * @type {UpdatePhotoMemberRequest}
     * @memberof PhotosApiUpdateMemberPhoto
     */
    readonly updatePhotoMemberRequest: UpdatePhotoMemberRequest
}

/**
 * Request parameters for uploadMemberPhoto operation in PhotosApi.
 * @export
 * @interface PhotosApiUploadMemberPhotoRequest
 */
export interface PhotosApiUploadMemberPhotoRequest {
    /**
     * The profile whose avatar is uploaded, taken from the route. Either the ID of the account or its user name is  accepted, and it has to be the calling account, because a profile photo can only be changed by its owner.
     * @type {string}
     * @memberof PhotosApiUploadMemberPhoto
     */
    readonly userId: string

    /**
     * The image itself, sent as a multipart form field. It has to be a raster format the portal can read and stay  within the portal limit on image size; sending no file makes the operation answer with `success` false rather  than an error status.
     * @type {File}
     * @memberof PhotosApiUploadMemberPhoto
     */
    readonly file: File

    /**
     * Set it to true to make the uploaded image the avatar right away. With the default false the image is only  stored as a temporary file whose name comes back in `data`, and it has to be passed to  `POST api/2.0/people/{userId}/photo/thumbnails` to take effect.
     * @type {boolean}
     * @memberof PhotosApiUploadMemberPhoto
     */
    readonly autosave?: boolean
}

/**
 * PhotosApi - object-oriented interface
 * @export
 * @class PhotosApi
 * @extends {BaseAPI}
 */
export class PhotosApi extends BaseAPI {
    /**
     * Crops the avatar of your own profile and rebuilds all its thumbnail sizes.  This is the second step of changing an avatar by hand.  With `tmpFile`, the call crops the temporary image from `POST api/2.0/people/{userId}/photo` with `autosave`  off. Then it makes the result the main photo and deletes the temporary file.  Without `tmpFile`, the call crops the current photo of the profile again.  A `width` and `height` of 0 keep the whole image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call changes data and replaces the previous crop.  You can repeat it without `tmpFile` and with new coordinates.  A repeated call with the same `tmpFile` returns 404.  The call returns the URLs of every size, as `GET api/2.0/people/{userId}/photo` does.  If no user has the ID or no temporary file has the name in `tmpFile`, the call returns 404. If `tmpFile` is  empty or not an image, the call returns 400. A too large image also returns 400.
     * @summary Create photo thumbnails
     * @param {PeoplePhotosApiCreateMemberPhotoThumbnailsRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PhotosApi
     */
    public createMemberPhotoThumbnails(requestParameters: PhotosApiCreateMemberPhotoThumbnailsRequest, options?: RawAxiosRequestConfig) {
        return PhotosApiFp(this.configuration).createMemberPhotoThumbnails(requestParameters.userId, requestParameters.thumbnailsRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Deletes the avatar of your own profile, so the profile shows the default image.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The call deletes the stored image and all its sizes, and this cannot be undone.  You can repeat the call, even when the profile has no avatar.  It returns the URLs of every size, which now point to the default image.  To set a new avatar, use `POST api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook even when the profile had no avatar.
     * @summary Delete a user photo
     * @param {PeoplePhotosApiDeleteMemberPhotoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PhotosApi
     */
    public deleteMemberPhoto(requestParameters: PhotosApiDeleteMemberPhotoRequest, options?: RawAxiosRequestConfig) {
        return PhotosApiFp(this.configuration).deleteMemberPhoto(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Returns the URLs of the avatar of a profile in every size the portal keeps.  Any signed-in user can call it for an account they can see.  If the caller cannot see the account, the call returns 403.  A guest sees only the accounts related to them.  The call is read-only.  A profile without its own avatar gets the URLs of the default image.  The URLs change with the avatar. Request them again before each use.  To change the avatar, use `POST api/2.0/people/{userId}/photo` for a file or  `PUT api/2.0/people/{userId}/photo` for a URL.  To delete it, use `DELETE api/2.0/people/{userId}/photo`.  If no user has the ID, the call returns 404.
     * @summary Get a user photo
     * @param {PeoplePhotosApiGetMemberPhotoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PhotosApi
     */
    public getMemberPhoto(requestParameters: PhotosApiGetMemberPhotoRequest, options?: RawAxiosRequestConfig) {
        return PhotosApiFp(this.configuration).getMemberPhoto(requestParameters.userId, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Sets the avatar of your own profile from an image that the portal downloads from the URL in `files`.  Any signed-in user can call it for their own profile only.  A call for another profile returns 403, even from a DocSpace admin.  The URL is absolute or relative to the portal.  It must use HTTPS. Only a request that came over HTTP may pass an HTTP URL.  The call changes data and replaces the avatar and all its sizes.  You can repeat it with the same body.  If `files` is the URL the profile already uses, the call keeps the current image.  To send the image bytes, use `POST api/2.0/people/{userId}/photo`.  To delete the avatar, use `DELETE api/2.0/people/{userId}/photo`.  If `files` is empty, the call returns 400.  It also returns 403 if the portal refuses the URL or the server behind it returns an error.  If no user has the ID, the call returns 404.  Raises the `user.updated` webhook on every call, even when `files` is the current avatar.
     * @summary Update a user photo
     * @param {PeoplePhotosApiUpdateMemberPhotoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PhotosApi
     */
    public updateMemberPhoto(requestParameters: PhotosApiUpdateMemberPhotoRequest, options?: RawAxiosRequestConfig) {
        return PhotosApiFp(this.configuration).updateMemberPhoto(requestParameters.userId, requestParameters.updatePhotoMemberRequest, options).then((request) => request(this.axios, this.basePath));
    }

    /**
     * Uploads an image as the avatar of your own profile, or as a temporary file.  With `autosave` set to true, the image immediately becomes the avatar.  The call builds all its sizes and returns their URLs in `data`.  Each URL has a `hash` parameter that changes with the avatar. So an app can cache these URLs.  With `autosave` false, the call only saves a temporary file and returns it in `data`.  Pass this value as `tmpFile` to `POST api/2.0/people/{userId}/photo/thumbnails` to choose the crop.  The profile does not change until that call succeeds.  Any signed-in user can call it for their own profile only.  A call for another profile gets 200 with `success` set to false.  With `autosave` true, the call changes data. You can repeat it with the same file.  The image must be PNG or JPEG and fit the image size limit.  The call reports every error in the body, with the status 200.  It sets `success` to false and puts the reason in `message`.  This covers a missing file, a wrong format, and a too large image.  So check `success`, not the status.  Raises the `user.updated` webhook only when `autosave` is true and the image is saved to the profile.
     * @summary Upload a user photo
     * @param {PeoplePhotosApiUploadMemberPhotoRequest} requestParameters Request parameters.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PhotosApi
     */
    public uploadMemberPhoto(requestParameters: PhotosApiUploadMemberPhotoRequest, options?: RawAxiosRequestConfig) {
        return PhotosApiFp(this.configuration).uploadMemberPhoto(requestParameters.userId, requestParameters.file, requestParameters.autosave, options).then((request) => request(this.axios, this.basePath));
    }
}

