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


/**
 * [None - No top-up is open, Processing - The bank still processes the money of an earlier top-up, ActionRequired - An earlier top-up waits for the payer to confirm or fix the payment]
 */

export const OpenDepositStatus = {
    None: 'None',
    Processing: 'Processing',
    ActionRequired: 'ActionRequired',
} as const;

export type OpenDepositStatus = typeof OpenDepositStatus[keyof typeof OpenDepositStatus];



