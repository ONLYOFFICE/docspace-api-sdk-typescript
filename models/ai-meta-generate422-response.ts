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
import type { AiMetaGenerate422ResponseAnyOf } from './ai-meta-generate422-response-any-of';
// May contain unused imports in some cases
// @ts-ignore
import type { AiMetaGenerate422ResponseAnyOfSkippedInner } from './ai-meta-generate422-response-any-of-skipped-inner';

export interface AiMetaGenerate422Response {
    /**
     * The error message, ready to be shown to the caller.
     */
    'error': string;
    /**
     * The entries that were left out, each with the reason.
     */
    'skipped': Array<AiMetaGenerate422ResponseAnyOfSkippedInner>;
}

