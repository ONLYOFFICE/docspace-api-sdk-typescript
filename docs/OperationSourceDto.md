# OperationSourceDto

The part of an amount - of one wallet movement, or of a service\'s usage total - that fell on one sub-account of the  portal: the money paid into the wallet, or the bonuses.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**subAccount** | **number** | The sub-account the part fell on, by its number in the accounting service. To tell bonuses from the money paid  into the wallet, read `isBonus` rather than comparing this number. | [optional] [default to undefined]
**isBonus** | **boolean** | Whether the part fell on the bonuses credited to the portal; `false` means it fell on the money paid into the  wallet. | [optional] [default to undefined]
**amount** | **number** | The part of the amount on that sub-account, in the `currency` of the movement or of the usage total it belongs  to. Always zero or more. On a movement, its `credit` and `debit` tell whether the money came in or went out. A  usage total is always money spent. | [optional] [default to undefined]

## Example

```typescript
import { OperationSourceDto } from '@onlyoffice/docspace-api-sdk';

const instance: OperationSourceDto = {
    subAccount,
    isBonus,
    amount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
