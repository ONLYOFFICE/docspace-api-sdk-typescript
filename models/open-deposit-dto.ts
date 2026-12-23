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
import type { OpenDepositItemDto } from './open-deposit-item-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { OpenDepositStatus } from './open-deposit-status';

/**
 * Whether the portal has a wallet top-up that is not finished yet, and the top-ups themselves.
 */
export interface OpenDepositDto {
    /**
     * The state of the wallet top-ups that are not finished yet. When one waits for the payer and another is in the  bank, it is `ActionRequired`.
     */
    'status'?: OpenDepositStatus;
    /**
     * The top-ups that are not finished yet, oldest first. It is empty when none is open, which is when `status` is  `None`.
     */
    'deposits'?: Array<OpenDepositItemDto> | null;
}



