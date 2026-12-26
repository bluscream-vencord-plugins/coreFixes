# CoreFixes

Equicord user plugin: fixes Equicord bugs without editing Equicord's own files.

| Fix | What it does |
| --- | --- |
| ExitSounds | ExitSounds waits for its sound request before letting you leave voice, so a slow or failing request blocks the disconnect. This plugin gives the request at most 1.5 seconds and ignores its errors. |

The toast fix this plugin used to carry is gone, because Equicord's own `showToast` finder matches Discord again.

Once Equicord fixes this itself, the plugin does nothing and can be removed.

## Install

```sh
cd src/userplugins
git clone https://github.com/bluscream-vencord-plugins/coreFixes
```

Rebuild Equicord, enable CoreFixes and reload Discord.
