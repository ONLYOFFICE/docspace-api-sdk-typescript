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
import type { EmployeeType } from './employee-type';
// May contain unused imports in some cases
// @ts-ignore
import type { WebPluginBaseDto } from './web-plugin-base-dto';

/**
 * @type MemberWebPluginDto
 * A member\'s personal web plugin as an administrator sees it, with the type of the member who installed it. It  carries no `settings`: those belong to the member.
 * @export
 */
export type MemberWebPluginDto = WebPluginBaseDto &  {
    /**
     * The type of the member in `createBy`, as of the request, and guest for a member who has been deleted. The  portal owner is a DocSpace admin here; `createByIsOwner` tells the owner apart.
     * @type {EmployeeType}
     * @memberof MemberWebPluginDto
     */
    'createByType': EmployeeType;
    /**
     * Whether the member in `createBy` is the portal owner: true for the owner\'s own personal plugins, false for  every other member\'s, DocSpace admins included.
     * @type {boolean}
     * @memberof MemberWebPluginDto
     */
    'createByIsOwner': boolean;
};


