# OpenDepositDto

Whether the portal has a wallet top-up that is not finished yet, and the top-ups themselves.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**OpenDepositStatus**](OpenDepositStatus.md) | The state of the wallet top-ups that are not finished yet. When one waits for the payer and another is in the  bank, it is `ActionRequired`. | [optional] [default to undefined]
**deposits** | [**Array&lt;OpenDepositItemDto&gt;**](OpenDepositItemDto.md) | The top-ups that are not finished yet, oldest first. It is empty when none is open, which is when `status` is  `None`. | [optional] [default to undefined]

## Example

```typescript
import { OpenDepositDto } from '@onlyoffice/docspace-api-sdk';

const instance: OpenDepositDto = {
    status,
    deposits,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
