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
import type { PromoCodeStatus } from './promo-code-status';

/**
 * The bonus a redeemed promo code credits to the portal.
 */
export interface PromoCodeDto {
    /**
     * Whether the bonus is on the bonus balance already or is credited later.
     */
    'status'?: PromoCodeStatus;
    /**
     * How much bonus money the code credits, in `currency`.
     */
    'amount'?: number;
    /**
     * The three-letter ISO 4217 code of `amount`, in upper case.
     */
    'currency'?: string | null;
    /**
     * The moment the bonus expires; whatever is left of it can no longer be spent after that. It carries its own  offset. Null for a bonus that never expires.
     */
    'expiresAt'?: ApiDateTime;
}



