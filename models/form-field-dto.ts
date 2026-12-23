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
import type { FormFieldType } from './form-field-type';

/**
 * One field of a PDF form, described the way `POST api/2.0/docs/fillForm` takes its value.
 */
export interface FormFieldDto {
    /**
     * The key the form author gave the field: the key of its value in the `fields` of a fill.
     */
    'key': string | null;
    /**
     * What kind of field it is, which decides what value it takes.
     */
    'type': FormFieldType;
    /**
     * True when a fill can set the field; false for a picture, a signature, a button, a kind the portal does not know,  a field that a PDF from another editor marks read-only, and a field with a blank key.
     */
    'fillable'?: boolean;
    /**
     * The role the field belongs to; null for a field of no role and for every field of a PDF without the ONLYOFFICE  form layer.
     */
    'role'?: string | null;
    /**
     * True when the field is the caller\'s to fill: the form is filled without assigned roles, or the field belongs to  the caller\'s role whose turn it is. With no turn of the caller\'s roles, a field of any of them.
     */
    'mine'?: boolean;
    /**
     * True when a submission needs a value in the field.
     */
    'required': boolean;
    /**
     * The hint the form author wrote for the field, which tells what to enter; null when there is none.
     */
    'tip'?: string | null;
    /**
     * The text an empty field shows; null when there is none.
     */
    'placeholder'?: string | null;
    /**
     * The names a list or a group of radio buttons offers, one of which is the value; null for other kinds. A PDF  without the ONLYOFFICE form layer lists every item it stores, which may include the hint an empty list shows.
     */
    'options'?: Array<string> | null;
    /**
     * The display format of a date field, such as `dd.MM.yyyy`; null for other kinds.
     */
    'format'?: string | null;
    /**
     * The most characters a text field takes; null when it has no limit.
     */
    'maxLength'?: number | null;
    /**
     * The number of parts of a field made of several parts, whose value is the parts joined by dots; null for other  kinds.
     */
    'parts'?: number | null;
    /**
     * The value the field holds now: text as shown, a date in its display format, `true` or `false` for a check box,  the chosen name for a list or radio buttons. Null when the field is empty, for a picture or a signature, and for  every field when the caller may not copy the file or its room puts a watermark on it.
     */
    'value'?: string | null;
}



