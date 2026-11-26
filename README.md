# CoreFixes

Equicord user plugin: fixes two Equicord bugs without editing Equicord's own files.

| Fix | What it does |
| --- | --- |
| Toasts | Equicord's `showToast` looks for a string Discord's toast code no longer has, so every toast throws and breaks whatever showed it. This plugin adds that string back into Discord's toast function, so all plugins' toasts work again. |
| ExitSounds | ExitSounds waits for its sound request before letting you leave voice, so a slow or failing request blocks the disconnect. This plugin gives the request at most 1.5 seconds and ignores its errors. |

Once Equicord fixes these itself, the plugin does nothing and can be removed.

## Install

```sh
cd src/userplugins
git clone https://github.com/bluscream-vencord-plugins/coreFixes
```

Rebuild Equicord, enable CoreFixes and reload Discord.
