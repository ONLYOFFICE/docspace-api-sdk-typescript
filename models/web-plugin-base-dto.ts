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

/**
 * The fields every web plugin answer shares: the manifest, where to load the plugin from, and its state.
 */
export interface WebPluginBaseDto {
    /**
     * The plugin\'s manifest name, which is what the other operations of this group address it by; the operations  on a member\'s plugin take the member\'s `createBy.id` with it. A name is unique among the installation-wide  and portal plugins and among the personal plugins of one member: an installation-wide plugin wins the name  over a portal one, and a portal plugin over a member\'s personal one.
     */
    'name': string | null;
    /**
     * The plugin\'s own version from its manifest. It is part of the `hash` of `url`, and  `PUT api/2.0/settings/webplugins/{name}/refresh` compares it to find a plugin replaced in storage.
     */
    'version': string | null;
    /**
     * The oldest portal version the plugin declares it works with. It is a claim from the manifest and is not  enforced, so a plugin can be loaded on an older portal and simply misbehave; compare it with the `version`  of `GET api/2.0/settings`.
     */
    'minDocSpaceVersion'?: string | null;
    /**
     * The plugin\'s description from its manifest, in the language the manifest was written in. The translations  of it are in `descriptionLocale`.
     */
    'description': string | null;
    /**
     * The licence the plugin is published under, as its manifest states it. Nothing checks it.
     */
    'license': string | null;
    /**
     * Who wrote the plugin, as its manifest states it - not the portal member who uploaded it, who is  `createBy`.
     */
    'author': string | null;
    /**
     * The plugin\'s own page, for a person to read more about it. It is an http or https address, left out when the  manifest names none or an address of another kind.
     */
    'homePage': string | null;
    /**
     * The global the plugin registers itself under in the browser once its script has run, which is how a  client reaches it. It is distinct from `name`, the identifier the portal uses.
     */
    'pluginName': string | null;
    /**
     * Which parts of the interface the plugin hooks into, as one comma-separated string rather than a list.
     */
    'scopes': string | null;
    /**
     * The plugin\'s icon, as a path inside the `assets` folder of the package. Resolve it against `assets/` in the  directory `url` points into. It is left out when the manifest names none or anything but a plain path inside  the package.
     */
    'image': string | null;
    /**
     * The portal member who uploaded the plugin, and for a personal plugin the member who owns it. For a plugin that  ships with the installation it is an empty profile, since no member put it there.
     */
    'createBy': EmployeeDto;
    /**
     * When the plugin was uploaded. It stays at its zero value for a plugin that ships with the installation.
     */
    'createOn': string;
    /**
     * Whether the plugin is switched on. It is the state this portal stored, so an installation-wide plugin can be on  for one portal and off for another; for a personal plugin it is the state stored for its owner, by the owner or  by an administrator.
     */
    'enabled': boolean;
    /**
     * Whether the plugin is installation-wide and serves every portal of the installation, whether it ships with  the installation or a self-hosted installation uploaded it with `system`.
     */
    'system': boolean;
    /**
     * Whether the plugin is a member\'s personal plugin rather than a portal or installation-wide one. Its owner  addresses it with `personal=true`.
     */
    'personal': boolean;
    /**
     * The address of the plugin\'s script, which a client loads to run it. It ends in a `hash` query built from the  upload time and `version`, so it changes with every upload and every new version, and a browser never runs a  copy cached from an earlier one; a plugin whose manifest carries no upload time takes it from `version` alone,  and one with neither has no `hash`.  The files of a personal plugin are served to its owner only.
     */
    'url': string | null;
    /**
     * The absolute address of the plugin\'s stylesheet, empty for a plugin that ships none.
     */
    'cssUrl': string | null;
    /**
     * The domains the plugin\'s manifest declares for the Content Security Policy, comma-separated as the manifest  lists them, and an empty string for a plugin that declares none.
     */
    'cspDomains': string | null;
    /**
     * The plugin\'s name translated, keyed by culture name. A culture that is missing falls back to `name`, and  the whole map is empty for a plugin that ships no translations.
     */
    'nameLocale'?: { [key: string]: string | null; };
    /**
     * The plugin\'s description translated, keyed the same way as `nameLocale` and falling back to  `description`.
     */
    'descriptionLocale'?: { [key: string]: string | null; };
    /**
     * How the script at `url` is to be loaded - as an ES module or as a classic script. It is empty for a  plugin whose manifest does not say, which a client treats as a classic script.
     */
    'runtime'?: string | null;
}

