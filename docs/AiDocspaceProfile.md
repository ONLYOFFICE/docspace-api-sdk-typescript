# AiDocspaceProfile


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**byokProvider** | **string** | BYOK provider id when the profile runs on the portal\'s own provider key. | [optional] [default to undefined]
**id** | **string** | Unique profile identifier (UUID). | [default to undefined]
**name** | **string** | User-defined profile display name. | [default to undefined]
**providerType** | [**AiProviderType**](AiProviderType.md) | The provider type of the profile. `external` sends every request through a transport the embedding application supplies while parsing the answers with the provider named in `basedOn`. | [default to undefined]
**basedOn** | [**AiBuiltinProviderType**](AiBuiltinProviderType.md) | Selects the response-format parser used by the `external` provider. Ignored for any other `providerType`.  Supported values are `openai`, `anthropic`, `mistral` and `openrouter`. Remaining values (`genai`, `stabilityai`, …) are accepted by the type but not yet implemented; passing one raises an error at request time. | [optional] [default to undefined]
**baseUrl** | **string** | Base URL of the provider API. | [default to undefined]
**key** | **string** | API key or token. Optional for local providers. | [optional] [default to undefined]
**headers** | **{ [key: string]: string; }** | Extra HTTP headers sent with every request to this provider. Merged into the SDK client\'s default headers; an explicit `Authorization` here wins over the one derived from `key`. Honoured by the OpenAI-family providers. | [optional] [default to undefined]
**modelId** | **string** | Selected model ID within this provider. | [default to undefined]
**reasoning** | **boolean** | Whether extended thinking is enabled for this profile\'s model. | [optional] [default to undefined]
**reasoningSupport** | [**AiReasoningSupport**](AiReasoningSupport.md) | What the model can do with extended thinking, as the provider\'s catalogue reported it when the profile was saved; the effort choices in the chat follow it. When absent, the abilities are taken from the model ID. | [optional] [default to undefined]
**contextWindow** | **number** | Size of the selected model\'s context window in tokens, as the provider\'s catalogue reported it at save time (see `Model.contextWindow`). The engine\'s history compaction measures the thread against it; when absent the id-based table answers, and when that has no row either, `CompactionOptions.defaultContextWindow`. Hosts persist it with the rest of the profile. | [optional] [default to undefined]
**capabilities** | **number** | Bitmask of capabilities supported by the selected model. | [optional] [default to undefined]
**canUseTool** | **boolean** | Result of the live tool-capability probe performed at create time and on changes to `modelId` / `providerType` / `baseUrl`. `undefined` means the probe has never run for this profile (legacy record). | [optional] [default to undefined]
**useResponsesApi** | **boolean** | Result of the live Responses-API probe (parallel to `canUseTool`). `true` means the model speaks `/v1/responses` and the OpenAI provider must route through `client.responses.create` — required for gpt-5+ reasoning models that reject `reasoning_effort` together with `tools` on `/v1/chat/completions`. Probed at create time and whenever `modelId` / `providerType` / `baseUrl` change. `undefined` means the probe never ran (legacy record) — readers treat that as `false`. | [optional] [default to undefined]
**strictTools** | **boolean** | Whether the provider took a tool sent with `strict: true` in the profile probe. Then tools with a closed schema go out strict. `undefined` (never probed) means no strict. | [optional] [default to undefined]
**isCloudProvider** | **boolean** | Whether this profile uses a cloud-hosted provider (e.g. ONLYOFFICE DocSpace). | [optional] [default to undefined]
**useProxy** | **boolean** | Whether the chat client sends this profile\'s provider requests through the portal\'s proxy instead of directly. Has no effect when no proxy is configured. | [optional] [default to undefined]
**createdAt** | **number** | Creation timestamp (ms since epoch). Used to sort the AI models list newest-first. | [optional] [default to undefined]

## Example

```typescript
import { AiDocspaceProfile } from '@onlyoffice/docspace-api-sdk';

const instance: AiDocspaceProfile = {
    byokProvider,
    id,
    name,
    providerType,
    basedOn,
    baseUrl,
    key,
    headers,
    modelId,
    reasoning,
    reasoningSupport,
    contextWindow,
    capabilities,
    canUseTool,
    useResponsesApi,
    strictTools,
    isCloudProvider,
    useProxy,
    createdAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
