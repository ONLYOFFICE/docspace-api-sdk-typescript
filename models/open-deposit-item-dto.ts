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
import type { ApiDateTime } from './api-date-time';
// May contain unused imports in some cases
// @ts-ignore
import type { OpenDepositStatus } from './open-deposit-status';

/**
 * One wallet top-up that is not finished yet: how much it is for, what the bank charges, and where the payer can see it.
 */
export interface OpenDepositItemDto {
    /**
     * The identifier of the top-up\'s invoice at the payment provider, for support and for reconciliation with the  bank statement.
     */
    'id'?: string | null;
    /**
     * The state of this one top-up: `Processing` while the bank settles it, `ActionRequired` while it waits for the  payer.
     */
    'status'?: OpenDepositStatus;
    /**
     * The amount the top-up adds to the wallet, before tax, in `currency`. Show this amount to the payer rather than  `chargedAmount`.
     */
    'amount'?: number;
    /**
     * The currency of `amount`, as an upper-case three-letter ISO 4217 code.
     */
    'currency'?: string | null;
    /**
     * What the bank actually charges for the top-up, with tax, in `chargedCurrency`. It differs from `amount` for a  taxed or a SEPA payment, and is meant for reconciliation rather than for display.
     */
    'chargedAmount'?: number;
    /**
     * The currency of `chargedAmount`, as an upper-case three-letter ISO 4217 code. A SEPA transfer is charged in  `EUR` whatever `currency` is.
     */
    'chargedCurrency'?: string | null;
    /**
     * When the top-up\'s invoice was created, as an ISO 8601 timestamp that carries its own offset: that of the  portal\'s time zone, written as `Z` for a portal in UTC.
     */
    'created'?: ApiDateTime;
    /**
     * The provider\'s page of the invoice, where the payer can see the payment and, when `status` is `ActionRequired`,  finish it.
     */
    'url'?: string | null;
}



