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
 * The OAuth provider configuration for portal provisioning.
 */
export interface ProvisionProviderDto {
    /**
     * The provider name.
     */
    'name': string;
    /**
     * The OAuth client ID.
     */
    'clientId': string;
    /**
     * The OAuth client secret.
     */
    'clientSecret': string;
    /**
     * The base URL of the provider instance.
     */
    'baseUrl'?: string | null;
    /**
     * The OAuth redirect URI registered on the provider side.
     */
    'redirectUri'?: string | null;
    /**
     * The domain to add to the portal\'s Content Security Policy whitelist.
     */
    'cspDomain'?: string | null;
}

