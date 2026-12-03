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
import type { AiEditorToolsCallRequestKnowledgeRoomIdsInner } from './ai-editor-tools-call-request-knowledge-room-ids-inner';

export interface AiEditorToolsCallRequest {
    /**
     * Name of the tool to run, as listed by the tools endpoint. A name that is unknown or excluded from the editor is rejected with 400.
     */
    'name': string;
    /**
     * Arguments for the tool, shaped by that tool\'s own input schema. Treated as empty when it is not an object.
     */
    'arguments'?: { [key: string]: any; };
    /**
     * Room the call is scoped to. Left out for a portal-wide call.
     */
    'entityId'?: string;
    /**
     * Knowledge rooms the editor\'s chat has connected, the same ones it passed to the tools endpoint. They scope the knowledge search: without them that tool is not known here and its call is rejected with 400. Values that are not positive integer ids are skipped, duplicates count once, and only the first 20 are read.
     */
    'knowledgeRoomIds'?: Array<AiEditorToolsCallRequestKnowledgeRoomIdsInner>;
}

