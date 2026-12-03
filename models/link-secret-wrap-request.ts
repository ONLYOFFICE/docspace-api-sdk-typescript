/* tslint:disable */
/* eslint-disable */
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


/**
 * The secret of an external link of an item in a private room, wrapped by a manager\'s browser for one user who manages  the room\'s links.
 */
export interface LinkSecretWrapRequest {
    /**
     * The room owner or a room manager the wrap is made for. Obtain the managers with `GET api/2.0/files/rooms/{id}/share`.
     */
    'userId'?: string;
    /**
     * The id of that user\'s public key the secret is wrapped for, as `GET api/2.0/privacyroom/{roomId}/access` lists it.
     */
    'publicKeyId'?: string;
    /**
     * The secret of the link wrapped for that public key by the browser.
     */
    'wrap'?: string | null;
}

