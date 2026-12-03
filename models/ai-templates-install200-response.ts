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
import type { AiTemplatesInstall200ResponseSkillSetsInner } from './ai-templates-install200-response-skill-sets-inner';

export interface AiTemplatesInstall200Response {
    'kind': AiTemplatesInstall200ResponseKindEnum;
    /**
     * The Instructions rooms made for an agent\'s skill sets; empty for the other kinds.
     */
    'skillSets': Array<AiTemplatesInstall200ResponseSkillSetsInner>;
    /**
     * The Knowledge rooms made for an agent\'s knowledge bases; empty for the other kinds.
     */
    'knowledgeBases': Array<AiTemplatesInstall200ResponseSkillSetsInner>;
    /**
     * What was skipped: `modelNotSaved` when the agent could not be given the portal\'s chat model, `modelUnconfirmed` when the write of that model got no usable answer (a timeout, a dropped connection, a 5xx) and the model may be stored, `instructionsNotSaved` for every agent, as its instructions are not installed yet.
     */
    'warnings': Array<string>;
    /**
     * The id of the template the room was made from.
     */
    'templateId': string;
    /**
     * The ID of the new room.
     */
    'id': string;
    /**
     * The title the room was created with.
     */
    'title': string;
}

export const AiTemplatesInstall200ResponseKindEnum = {
    Agent: 'agent',
    SkillSet: 'skillSet',
    KnowledgeBase: 'knowledgeBase',
} as const;

export type AiTemplatesInstall200ResponseKindEnum = typeof AiTemplatesInstall200ResponseKindEnum[keyof typeof AiTemplatesInstall200ResponseKindEnum];


