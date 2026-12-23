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
 * [0 - Other, 1 - Text, 2 - Complex, 3 - Check box, 4 - Radio button, 5 - Combo box, 6 - Drop-down list, 7 - Date, 8 - Picture, 9 - Signature]
 */

export const FormFieldType = {
    Other: 0,
    Text: 1,
    Complex: 2,
    CheckBox: 3,
    RadioButton: 4,
    ComboBox: 5,
    DropDown: 6,
    Date: 7,
    Picture: 8,
    Signature: 9,
} as const;

export type FormFieldType = typeof FormFieldType[keyof typeof FormFieldType];



