# Claude Status

GNOME Shell extension showing [Claude Code](https://claude.com/claude-code) usage (`/usage`) in the top bar: current session (5h) and weekly percentage, with countdown to reset. When your plan has a separate weekly Fable limit, it is shown too.

![Panel](screenshots/panel.png)

Clicking the panel opens a detailed dropdown, including live [Claude status](https://status.claude.com) (operational / degraded / outage):

![Dropdown](screenshots/dropdown.png)

## Requirements

- GNOME Shell 45 to 50
- [Claude Code](https://claude.com/claude-code) installed and authenticated, with the `claude` binary available in the login shell `PATH` (`bash -lc`)

## How it works

Every 5 minutes by default the extension runs `claude -p "/usage"` in the background, parses the output (session and weekly percentage plus reset time), and updates the panel. If the output has a `Current week (Fable)` line, the panel gains an `F` segment and the dropdown a third card; otherwise both stay hidden. It also polls `status.claude.com` on the same interval and shows a color-coded indicator (green/yellow/orange/red) in the dropdown, linking out to the status page on click.

If a `/usage` call fails or times out (25s watchdog), it retries with exponential backoff (15s, 30s, 45s... capped at 120s, up to 5 attempts) instead of leaving stale data on screen. No data is sent to third parties; everything runs locally through the Claude Code CLI itself, aside from the status page check.

## Settings

The refresh interval is adjustable from 1 to 60 minutes (default 5). Figures in the top bar turn yellow from 50% and red from 80%, like the dropdown cards; this coloring can be switched off. Open the settings from the gear button in the dropdown header, or with `gnome-extensions prefs claude-status@oakz.org`. A change takes effect immediately, without reloading the extension.

## Installation

```bash
git clone https://github.com/montanhes/claude-status.git ~/.local/share/gnome-shell/extensions/claude-status@oakz.org
glib-compile-schemas ~/.local/share/gnome-shell/extensions/claude-status@oakz.org/schemas/
gnome-extensions enable claude-status@oakz.org
```

On Wayland, new extensions are only picked up after logout/login (GNOME Shell doesn't hot-reload). After logging back in, run the `gnome-extensions enable` command above.

## Packaging (EGO submission)

Run `./pack.sh` to build the `.shell-extension.zip` in `dist/`. It uses `gnome-extensions pack` with explicit `--extra-source`/`--podir`, so the archive only ever contains runtime files (`extension.js`, `prefs.js`, `metadata.json`, `stylesheet.css`, `icons/`, `schemas/`, compiled `locale/*.mo`). Never zip the repo directory directly — that pulls in `.git/`, `.gitignore`, `screenshots/`, and `po/*.po`, which trip EGO-P-005/P-006 in review (checked with `shexli`).

## Localization

UI strings are translated via gettext. Currently available: English (default), Portuguese (pt_BR), Spanish, French, and German. Translations follow the system locale automatically.

## Structure

- `metadata.json` — extension metadata (uuid, version, shell compatibility)
- `extension.js` — core logic: panel, `/usage` parsing, dropdown, status.claude.com polling, retry/backoff handling
- `prefs.js` — settings window (refresh interval)
- `schemas/` — GSettings schema for the extension settings
- `stylesheet.css` — styling for the dropdown cards and status indicator
- `icons/` — panel icon
- `po/` — translation files (`.po`) and template (`.pot`)

## License

MIT
