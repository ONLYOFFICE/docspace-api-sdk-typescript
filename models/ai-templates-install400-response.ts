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
import type { AiTemplatesInstall400ResponseAnyOf } from './ai-templates-install400-response-any-of';
// May contain unused imports in some cases
// @ts-ignore
import type { AiTemplatesInstall400ResponseAnyOfAgent } from './ai-templates-install400-response-any-of-agent';
// May contain unused imports in some cases
// @ts-ignore
import type { AiTemplatesInstall400ResponseAnyOfSkillSetsInner } from './ai-templates-install400-response-any-of-skill-sets-inner';
// May contain unused imports in some cases
// @ts-ignore
import type { AiTemplatesInstall400ResponseAnyOfUnconfirmed } from './ai-templates-install400-response-any-of-unconfirmed';

export interface AiTemplatesInstall400Response {
    /**
     * The error message, ready to be shown to the caller.
     */
    'error': string;
    /**
     * The Instructions rooms made before the failure, for skill sets.
     */
    'skillSets': Array<AiTemplatesInstall400ResponseAnyOfSkillSetsInner>;
    /**
     * The Knowledge rooms made before the failure, for knowledge bases.
     */
    'knowledgeBases': Array<AiTemplatesInstall400ResponseAnyOfSkillSetsInner>;
    'agent'?: AiTemplatesInstall400ResponseAnyOfAgent;
    'unconfirmed'?: AiTemplatesInstall400ResponseAnyOfUnconfirmed;
    /**
     * `installIncomplete`: the rooms listed exist and were not undone, and the `unconfirmed` room may exist.
     */
    'warning': AiTemplatesInstall400ResponseWarningEnum;
}

export const AiTemplatesInstall400ResponseWarningEnum = {
    InstallIncomplete: 'installIncomplete',
} as const;

export type AiTemplatesInstall400ResponseWarningEnum = typeof AiTemplatesInstall400ResponseWarningEnum[keyof typeof AiTemplatesInstall400ResponseWarningEnum];


