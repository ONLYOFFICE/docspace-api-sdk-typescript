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
import type { KnowledgeBaseSkipReason } from './knowledge-base-skip-reason';

/**
 * A file of the source room and whether a knowledge base made from the room would take it.
 */
export interface KnowledgeBaseSourceFileDto {
    /**
     * The ID of the file in the room.
     */
    'id': number;
    /**
     * The title of the file, with its extension.
     */
    'title': string | null;
    /**
     * `None` when the knowledge base would take the file; otherwise the one reason it would leave the file out,  the first that applies in this order: `NoAccess` (the calling account may read it but may not copy or download  files of the room), `UnsupportedFormat` (a knowledge base does not index the format), `TooLarge` (over the size  limit of a knowledge base).
     */
    'reason': KnowledgeBaseSkipReason;
}



