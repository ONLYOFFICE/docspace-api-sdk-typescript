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

/**
 * One bonus credit of the portal not spent in full: how much was credited, how much is left, and until when.
 */
export interface GoodwillLotDto {
    /**
     * The ID of the accounting operation that credited the bonus; it tells apart two credits of the same amount and  date.
     */
    'operationId'?: number;
    /**
     * The amount credited, in `currency`. It does not fall as the bonus is spent; `remaining` does.
     */
    'amount'?: number;
    /**
     * The part of `amount` that is left to spend, in `currency`.
     */
    'remaining'?: number;
    /**
     * The three-character ISO 4217 currency symbol of `amount` and `remaining`.
     */
    'currency'?: string | null;
    /**
     * The date and time the bonus was credited. It carries its own offset.
     */
    'date'?: ApiDateTime;
    /**
     * The date and time after which whatever is left of the bonus can no longer be spent. It carries its own offset.  Null for a bonus that never expires.
     */
    'expiresAt'?: ApiDateTime;
}

