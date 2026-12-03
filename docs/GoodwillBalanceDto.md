# GoodwillBalanceDto

The bonus balance of the portal - the bonus money credited to it, which the accounting service holds on a goodwill  account of its own rather than on the wallet - with the bonus credits not spent in full. The amount of a  sub-account may still include a credit that has ended, until the accounting service writes it off.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**accountNumber** | **number** | The account number. | [optional] [default to undefined]
**subAccountNumber** | **number** | The sub-account number. | [optional] [default to undefined]
**accountName** | **string** | The account name. | [optional] [default to undefined]
**accountCurrency** | **string** | The account currency. | [optional] [default to undefined]
**subAccounts** | [**Array&lt;SubAccountDto&gt;**](SubAccountDto.md) | A list of sub-accounts. | [optional] [default to undefined]
**lastCredit** | [**TransactionInfoDto**](TransactionInfoDto.md) | The most recent credit transaction applied to the account. | [optional] [default to undefined]
**lots** | [**Array&lt;GoodwillLotDto&gt;**](GoodwillLotDto.md) | The bonus credits not spent in full, in the order they are spent. A credit may stay here after its `expiresAt`  until the accounting service writes it off, and is no longer spent then. An empty list means no bonus is left;  null means the accounting service sent no list of credits, and only the sub-account amounts are known. | [optional] [default to undefined]

## Example

```typescript
import { GoodwillBalanceDto } from '@onlyoffice/docspace-api-sdk';

const instance: GoodwillBalanceDto = {
    accountNumber,
    subAccountNumber,
    accountName,
    accountCurrency,
    subAccounts,
    lastCredit,
    lots,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
