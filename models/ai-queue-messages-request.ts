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
import type { AiQueueMessagesRequestMessagesInner } from './ai-queue-messages-request-messages-inner';

export interface AiQueueMessagesRequest {
    /**
     * The `queueId` of the running round\'s request: `send-with-stream`, `approve-tool-call` or `deny-tool-call`.
     */
    'queueId': string;
    /**
     * The messages queued since the round\'s request left, oldest first. Each is a user message with text or an attachment, at most 5 file and 5 image parts.
     */
    'messages': Array<AiQueueMessagesRequestMessagesInner>;
}

