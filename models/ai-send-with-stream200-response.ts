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
import type { AiChatEvent } from './ai-chat-event';
// May contain unused imports in some cases
// @ts-ignore
import type { AiStreamErrorEvent } from './ai-stream-error-event';

export interface AiSendWithStream200Response {
    /**
     * Emitted once per `sendWithStream` call, immediately after the user message has been persisted by storage and before the assistant stream starts. Carries the storage-assigned `id` and `createdAt`. The UI uses it to render the user bubble — no client-side optimistic placeholder is needed, which keeps the runtime tree free of phantom nodes from index-fallback ids.
     */
    'type': AiSendWithStream200ResponseTypeEnum;
    /**
     * A generic text; it never carries the cause.
     */
    'message': string;
    /**
     * The storage identifier of that message.
     */
    'messageId'?: string;
    /**
     * Client `id` of a queued message (see `QueuedMessages`) that was stored: the consumer takes it out of its queue and shows it in the thread. Absent for the round\'s own `userMessage`.
     */
    'clientMessageId'?: string;
    /**
     * The zero-based position of the pending tool call within the message.
     */
    'idx'?: number;
    /**
     * The thread the event belongs to.
     */
    'threadId'?: string;
    /**
     * The tool runs without asking the user, as the user\'s tool permission mode decides: under `ask` never - the always-allow list, `requireApproval` and the annotations are all ignored; under `auto` a tool on the always-allow list, one with `requireApproval: false`, or one annotated `readOnlyHint: true` or `destructiveHint: false`; under `allow` every tool.
     */
    'autoAllow'?: boolean;
    /**
     * The tool is run by the service itself: the client must not run it, only ask for approval (unless `autoAllow`) and approve or deny the call - an approval needs no `result`.
     */
    'serverExecuted'?: boolean;
    /**
     * Set for the call a round was opened with through `SendStreamInput.seedCall`: no tool list names it, so the consumer runs the host\'s own function for it, without an approval dialog or tool middleware.
     */
    'hostCall'?: boolean;
    /**
     * The generated thread title.
     */
    'title'?: string;
    /**
     * The profile that generated the title, when one was used.
     */
    'profileId'?: string;
}

export const AiSendWithStream200ResponseTypeEnum = {
    UserMessageStored: 'user-message-stored',
    MessageStart: 'message-start',
    MessageDelta: 'message-delta',
    MessageEnd: 'message-end',
    MessageIncomplete: 'message-incomplete',
    ToolCallPending: 'tool-call-pending',
    ThreadTitle: 'thread-title',
    ContextCompacted: 'context-compacted',
    Error: 'error',
} as const;

export type AiSendWithStream200ResponseTypeEnum = typeof AiSendWithStream200ResponseTypeEnum[keyof typeof AiSendWithStream200ResponseTypeEnum];


