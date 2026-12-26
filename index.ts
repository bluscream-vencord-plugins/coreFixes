/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import ExitSounds from "@equicordplugins/exitSounds";
import { Logger } from "@utils/Logger";
import { sleep } from "@utils/misc";
import definePlugin from "@utils/types";

const logger = new Logger("CoreFixes");

const PATTERNS = {
    disconnectTimeoutMs: 1500
};

let originalOnDisconnect: typeof ExitSounds.onDisconnect | undefined;

export default definePlugin({
    name: "CoreFixes",
    description: "Stops ExitSounds from blocking voice disconnects when its sound request is slow or fails.",
    authors: [
        { name: "Bluscream", id: 467777925790564352n },
        { name: "Claude Opus 5.5", id: 0n }
    ],

    start() {
        const original = originalOnDisconnect = ExitSounds.onDisconnect;
        ExitSounds.onDisconnect = () => Promise.race([
            original.call(ExitSounds).catch(error => logger.warn("ExitSounds failed, disconnecting anyway", error)),
            sleep(PATTERNS.disconnectTimeoutMs)
        ]);
    },

    stop() {
        if (originalOnDisconnect) ExitSounds.onDisconnect = originalOnDisconnect;
        originalOnDisconnect = undefined;
    }
});
