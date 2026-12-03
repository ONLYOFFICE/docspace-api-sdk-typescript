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
 * The wallet services an administrator switched on for the portal by hand.
 */
export interface TenantWalletServiceSettingsDto {
    /**
     * The list of the enabled wallet services.
     */
    'enabledServices'?: Array<TenantWalletServiceSettingsDtoEnabledServicesEnum> | null;
    /**
     * The date and time when the wallet services settings were last modified.
     */
    'lastModified'?: string;
}

export const TenantWalletServiceSettingsDtoEnabledServicesEnum = {
    AdminYear: -19,
    AISearch: -18,
    DocsCloudDevPack: -16,
    DocsCloud: -15,
    Admin: -14,
    AITools: -13,
    Backup: -12,
    Storage: -11,
} as const;

export type TenantWalletServiceSettingsDtoEnabledServicesEnum = typeof TenantWalletServiceSettingsDtoEnabledServicesEnum[keyof typeof TenantWalletServiceSettingsDtoEnabledServicesEnum];


