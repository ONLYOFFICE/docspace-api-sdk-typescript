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
 * The state kept for an installed web plugin: whether it runs, and its own settings blob.
 */
export interface WebPluginRequest {
    /**
     * Whether the plugin runs: for the whole portal, or for its owner alone when it is a personal plugin.
     */
    'enabled'?: boolean;
    /**
     * The configuration the plugin reads at run time, as a JSON document serialised into a string. Its shape is  defined by the plugin and not by the portal. It replaces whatever was stored rather than merging into it, so  send `{}` when there is nothing to keep.
     */
    'settings': string | null;
}

