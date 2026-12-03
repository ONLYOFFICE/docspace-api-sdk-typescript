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


export interface AiSkillsGenerate200Response {
    /**
     * The skill\'s title: the one given, or the one the model chose.
     */
    'title': string;
    /**
     * The skill\'s name as written in the frontmatter; the file is saved as `<name>.md`.
     */
    'name': string;
    /**
     * The whole Markdown file, frontmatter included. Nothing is saved.
     */
    'content': string;
}

