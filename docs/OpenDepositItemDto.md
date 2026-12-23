# OpenDepositItemDto

One wallet top-up that is not finished yet: how much it is for, what the bank charges, and where the payer can see it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | The identifier of the top-up\'s invoice at the payment provider, for support and for reconciliation with the  bank statement. | [optional] [default to undefined]
**status** | [**OpenDepositStatus**](OpenDepositStatus.md) | The state of this one top-up: `Processing` while the bank settles it, `ActionRequired` while it waits for the  payer. | [optional] [default to undefined]
**amount** | **number** | The amount the top-up adds to the wallet, before tax, in `currency`. Show this amount to the payer rather than  `chargedAmount`. | [optional] [default to undefined]
**currency** | **string** | The currency of `amount`, as an upper-case three-letter ISO 4217 code. | [optional] [default to undefined]
**chargedAmount** | **number** | What the bank actually charges for the top-up, with tax, in `chargedCurrency`. It differs from `amount` for a  taxed or a SEPA payment, and is meant for reconciliation rather than for display. | [optional] [default to undefined]
**chargedCurrency** | **string** | The currency of `chargedAmount`, as an upper-case three-letter ISO 4217 code. A SEPA transfer is charged in  `EUR` whatever `currency` is. | [optional] [default to undefined]
**created** | [**ApiDateTime**](ApiDateTime.md) | When the top-up\'s invoice was created, as an ISO 8601 timestamp that carries its own offset: that of the  portal\'s time zone, written as `Z` for a portal in UTC. | [optional] [default to undefined]
**url** | **string** | The provider\'s page of the invoice, where the payer can see the payment and, when `status` is `ActionRequired`,  finish it. | [optional] [default to undefined]

## Example

```typescript
import { OpenDepositItemDto } from '@onlyoffice/docspace-api-sdk';

const instance: OpenDepositItemDto = {
    id,
    status,
    amount,
    currency,
    chargedAmount,
    chargedCurrency,
    created,
    url,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
