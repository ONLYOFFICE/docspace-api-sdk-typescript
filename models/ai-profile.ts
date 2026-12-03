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
import type { AiBuiltinProviderType } from './ai-builtin-provider-type';
// May contain unused imports in some cases
// @ts-ignore
import type { AiProviderType } from './ai-provider-type';
// May contain unused imports in some cases
// @ts-ignore
import type { AiReasoningSupport } from './ai-reasoning-support';

/**
 * Complete AI provider + model configuration saved by the user. Profiles are the primary way users save and reuse provider configurations.
 */
export interface AiProfile {
    /**
     * Unique profile identifier (UUID).
     */
    'id': string;
    /**
     * User-defined profile display name.
     */
    'name': string;
    /**
     * The provider type of the profile. `external` sends every request through a transport the embedding application supplies while parsing the answers with the provider named in `basedOn`.
     */
    'providerType': AiProviderType;
    /**
     * Selects the response-format parser used by the `external` provider. Ignored for any other `providerType`.  Supported values are `openai`, `anthropic`, `mistral` and `openrouter`. Remaining values (`genai`, `stabilityai`, …) are accepted by the type but not yet implemented; passing one raises an error at request time.
     */
    'basedOn'?: AiBuiltinProviderType;
    /**
     * Base URL of the provider API.
     */
    'baseUrl': string;
    /**
     * API key or token. Optional for local providers.
     */
    'key'?: string;
    /**
     * Extra HTTP headers sent with every request to this provider. Merged into the SDK client\'s default headers; an explicit `Authorization` here wins over the one derived from `key`. Honoured by the OpenAI-family providers.
     */
    'headers'?: { [key: string]: string; };
    /**
     * Selected model ID within this provider.
     */
    'modelId': string;
    /**
     * Whether extended thinking is enabled for this profile\'s model.
     */
    'reasoning'?: boolean;
    /**
     * What the model can do with extended thinking, as the provider\'s catalogue reported it when the profile was saved; the effort choices in the chat follow it. When absent, the abilities are taken from the model ID.
     */
    'reasoningSupport'?: AiReasoningSupport;
    /**
     * Size of the selected model\'s context window in tokens, as the provider\'s catalogue reported it at save time (see `Model.contextWindow`). The engine\'s history compaction measures the thread against it; when absent the id-based table answers, and when that has no row either, `CompactionOptions.defaultContextWindow`. Hosts persist it with the rest of the profile.
     */
    'contextWindow'?: number;
    /**
     * Bitmask of capabilities supported by the selected model.
     */
    'capabilities'?: number;
    /**
     * Result of the live tool-capability probe performed at create time and on changes to `modelId` / `providerType` / `baseUrl`. `undefined` means the probe has never run for this profile (legacy record).
     */
    'canUseTool'?: boolean;
    /**
     * Result of the live Responses-API probe (parallel to `canUseTool`). `true` means the model speaks `/v1/responses` and the OpenAI provider must route through `client.responses.create` — required for gpt-5+ reasoning models that reject `reasoning_effort` together with `tools` on `/v1/chat/completions`. Probed at create time and whenever `modelId` / `providerType` / `baseUrl` change. `undefined` means the probe never ran (legacy record) — readers treat that as `false`.
     */
    'useResponsesApi'?: boolean;
    /**
     * Whether the provider took a tool sent with `strict: true` in the profile probe. Then tools with a closed schema go out strict. `undefined` (never probed) means no strict.
     */
    'strictTools'?: boolean;
    /**
     * Whether this profile uses a cloud-hosted provider (e.g. ONLYOFFICE DocSpace).
     */
    'isCloudProvider'?: boolean;
    /**
     * Whether the chat client sends this profile\'s provider requests through the portal\'s proxy instead of directly. Has no effect when no proxy is configured.
     */
    'useProxy'?: boolean;
    /**
     * Creation timestamp (ms since epoch). Used to sort the AI models list newest-first.
     */
    'createdAt'?: number;
}



