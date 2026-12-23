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
import type { AiActionArgs } from './ai-action-args';
// May contain unused imports in some cases
// @ts-ignore
import type { AiThreadMessageLike } from './ai-thread-message-like';

/**
 * Shared body of the two streaming send endpoints (`sendWithStream` and its OpenAI-framed twin) — the `Chat` action is implied, so there is no `actionType`.
 */
export interface AiSendStreamBody {
    /**
     * Target thread; a new one is created (with an auto title) when omitted.
     */
    'threadId'?: string;
    /**
     * The user turn to send.
     */
    'userMessage': AiThreadMessageLike;
    /**
     * Per-request options of the round: extra tools, reasoning, a prompt override and the connected context.
     */
    'actionArgs'?: AiActionArgs;
    /**
     * Optional entity (room) scope for profile resolution.
     */
    'entityId'?: string;
    /**
     * The folder or room the user is in. Tools run against it and the model is told it is the user\'s location; falls back to `entityId` when omitted.
     */
    'contextEntityId'?: string;
    /**
     * Session-level profile override for this request only.
     */
    'profileId'?: string;
    /**
     * The messages the user queued while a reply ran, as they stood when this request left, oldest first. Each is a user message with a client `id` of 1 to 64 letters, digits, `-` or `_`, and text or an attachment within the limit. The round stores them right after its user message.
     */
    'queuedMessages'?: Array<AiThreadMessageLike>;
    /**
     * Names the round for `POST api/2.0/ai/ai/queue-messages`, which hands it the messages the user queues while it runs. Opens no queue on `send-with-stream-openai`, whose stream reports no stored user message. One that a running round of the caller still holds is refused with 409.
     */
    'queueId'?: string;
}

