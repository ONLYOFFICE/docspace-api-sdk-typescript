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
import type { AiSummaryModelDto } from './ai-summary-model-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { AiSummaryRoomDto } from './ai-summary-room-dto';

/**
 * What an AI project works with: its own chat model and the rooms linked to it.
 */
export interface AiSummaryDto {
    /**
     * The chat model chosen for the project itself. Null when the project has no model of its own and chats with the  portal\'s default one, and also when the model chosen for it is no longer available, so that the project chats  with the default one as well. While the list of available models cannot be read, a model of its own is reported  with a null `name`, whether it is still available or not.
     */
    'model'?: AiSummaryModelDto;
    /**
     * The Instructions rooms linked to the project, all of them, sorted by title and then by ID. Empty when no  Instructions room is linked.
     */
    'skillSets'?: Array<AiSummaryRoomDto> | null;
    /**
     * The Knowledge rooms linked to the project, all of them, sorted by title and then by ID. Empty when no Knowledge  room is linked.
     */
    'knowledgeBases'?: Array<AiSummaryRoomDto> | null;
}

