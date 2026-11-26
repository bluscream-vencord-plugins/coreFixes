/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import ExitSounds from "@equicordplugins/exitSounds";
import { sleep } from "@utils/misc";
import definePlugin from "@utils/types";

const PATTERNS = {
    toastModule: "queuedToastsMap:new Map",
    toastShow: /(?<=key:\i\+\+\};)/,
    /** The string Equicord's showToast finder looks for, which Discord's toast function no longer contains. */
    toastNeedle: 'void".currentToastMap.has(";',
    disconnectTimeoutMs: 1500
};

let originalOnDisconnect: typeof ExitSounds.onDisconnect | undefined;

export default definePlugin({
    name: "CoreFixes",
    description: "Fixes Equicord's toasts, which throw and break whatever showed them, and stops ExitSounds from blocking voice disconnects.",
    authors: [
        { name: "Bluscream", id: 467777925790564352n },
        { name: "Claude Opus 5.5", id: 0n }
    ],

    patches: [
        {
            find: PATTERNS.toastModule,
            replacement: {
                match: PATTERNS.toastShow,
                replace: PATTERNS.toastNeedle
            }
        }
    ],

    start() {
        const original = originalOnDisconnect = ExitSounds.onDisconnect;
        ExitSounds.onDisconnect = () => Promise.race([
            original.call(ExitSounds).catch(() => undefined),
            sleep(PATTERNS.disconnectTimeoutMs)
        ]);
    },

    stop() {
        if (originalOnDisconnect) ExitSounds.onDisconnect = originalOnDisconnect;
        originalOnDisconnect = undefined;
    }
});
