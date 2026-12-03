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
import type { BalanceDto } from './balance-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { GoodwillLotDto } from './goodwill-lot-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { SubAccountDto } from './sub-account-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { TransactionInfoDto } from './transaction-info-dto';

/**
 * @type GoodwillBalanceDto
 * The bonus balance of the portal - the bonus money credited to it, which the accounting service holds on a goodwill  account of its own rather than on the wallet - with the bonus credits not spent in full. The amount of a  sub-account may still include a credit that has ended, until the accounting service writes it off.
 * @export
 */
export type GoodwillBalanceDto = BalanceDto &  {
    /**
     * The bonus credits not spent in full, in the order they are spent. A credit may stay here after its `expiresAt`  until the accounting service writes it off, and is no longer spent then. An empty list means no bonus is left;  null means the accounting service sent no list of credits, and only the sub-account amounts are known.
     * @type {Array<GoodwillLotDto>}
     * @memberof GoodwillBalanceDto
     */
    'lots'?: Array<GoodwillLotDto> | null;
};


