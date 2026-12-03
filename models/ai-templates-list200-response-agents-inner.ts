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
 * An agent of the catalog.
 */
export interface AiTemplatesList200ResponseAgentsInner {
    /**
     * The template\'s id: its path in the catalog.
     */
    'id': string;
    'kind': AiTemplatesList200ResponseAgentsInnerKindEnum;
    'name': string;
    'description': string;
    /**
     * The category the template is listed under.
     */
    'category': string;
    /**
     * The colour the room is drawn in, six hexadecimal digits without `#`, as `POST api/2.0/files/rooms` takes it.
     */
    'color'?: string;
    /**
     * The id of the built-in room cover drawn on the room, one of `GET api/2.0/files/rooms/covers`.
     */
    'cover'?: string;
    /**
     * The agent\'s instructions to the chat.
     */
    'instructions': string;
    /**
     * The ids of the skill set templates the agent is linked to.
     */
    'skills': Array<string>;
    /**
     * The ids of the knowledge base templates the agent is linked to.
     */
    'knowledges': Array<string>;
}

export const AiTemplatesList200ResponseAgentsInnerKindEnum = {
    Agent: 'agent',
} as const;

export type AiTemplatesList200ResponseAgentsInnerKindEnum = typeof AiTemplatesList200ResponseAgentsInnerKindEnum[keyof typeof AiTemplatesList200ResponseAgentsInnerKindEnum];


