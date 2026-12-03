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
import type { EmployeeDto } from './employee-dto';
// May contain unused imports in some cases
// @ts-ignore
import type { WebPluginBaseDto } from './web-plugin-base-dto';

/**
 * @type WebPluginDto
 * One web plugin available to the caller: its manifest, where to load it from, and the state kept for it.
 * @export
 */
export type WebPluginDto = WebPluginBaseDto &  {
    /**
     * The settings string saved for the plugin, by the portal or, for a personal plugin, by its owner. Only the  plugin knows its shape. It is empty until `PUT api/2.0/settings/webplugins/{name}` saves one, and the settings  of a personal plugin are returned to its owner only.
     * @type {string}
     * @memberof WebPluginDto
     */
    'settings': string | null;
};


