import { MODULE_ID } from "./const.js";

export function debugLog(data, context = "") {
    if (getSetting("debug-mode")) console.log(`PF2E-RPG-#s: ${context}`, data);
}

export function getSetting(settingID) {
    return game.settings.get(MODULE_ID, settingID);
}

export async function setSetting(settingID, value) {
    return game.settings.set(MODULE_ID, settingID, value);
}

export function doSomethingOnDamageApply() {
    return (
        getSetting("shake-enabled") ||
        getSetting("dmg-shake-directional-enabled") ||
        getSetting("dmg-on-apply-or-roll") === "apply"
    );
}

export function localize(str, options = {}) {
    return game.i18n.format(`${MODULE_ID}.${str}`, options);
}

/**
 *
 * @param {*} data {desc: "name + hint connection + choices"}
 */
export function registerSetting(data) {
    const category = data.category ? `${data.category}.` : "";
    const settingData = {
        name: data.desc ? localize(`module-settings.${category}${data.desc}.name`) : "",
        hint: data.desc ? localize(`module-settings.${category}${data.desc}.hint`) : "",
        scope: data.scope,
        config: data.config,
        default: data.default,
        type: data.type,
        onChange: data?.onChange,
    };
    if (data.requiresReload) settingData.requiresReload = data.requiresReload;
    if (data.filePicker) settingData.filePicker = data.filePicker;
    if (data.choices)
        settingData.choices = data.choices.reduce(
            (obj, current) => ({
                ...obj,
                [current]: localize(`module-settings.${category}${data.desc}.choices.${current}`),
            }),
            {}
        );

    game.settings.register(MODULE_ID, data.id, settingData);
}

export function averageTokenPosition(tokens) {
    const it = tokens
        .map((t) => t.center)
        .reduce(
            (tot, cur) => {
                tot.x += cur.x;
                tot.y += cur.y;
                return tot;
            },
            { x: 0, y: 0 }
        );

    return { x: it.x / tokens.length, y: it.y / tokens.length };
}

export function gengaAPI() {
    return game.genga.api;
}
