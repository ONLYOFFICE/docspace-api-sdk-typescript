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

// May contain unused imports in some cases
// @ts-ignore
import type { AiErrorResponse } from './ai-error-response';
// May contain unused imports in some cases
// @ts-ignore
import type { AiMetaGenerate402Response } from './ai-meta-generate402-response';

export interface AiMetaGenerate502Response {
    /**
     * The error message, ready to be shown to the caller.
     */
    'error': string;
    /**
     * Stable classification of the failure: `rate_limit`, `insufficient_funds`, `auth`, `model_not_found`, `timeout`, `network`, `bad_request`, `server`, `unknown`, or a provider-specific code relayed as it came.
     */
    'code': string;
    /**
     * The provider\'s own error message, cut to 500 characters. Absent when the failure never reached the provider, or was a timeout.
     */
    'providerMessage'?: string;
}

