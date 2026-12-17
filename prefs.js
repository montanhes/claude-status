import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {ExtensionPreferences, gettext as _} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class ClaudeStatusPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({title: _('Refresh')});

        const key = settings.settings_schema.get_key('refresh-interval');
        const [, bounds] = key.get_range().deepUnpack();
        const [min, max] = bounds.deepUnpack();

        const intervalRow = new Adw.SpinRow({
            title: _('Refresh interval (minutes)'),
            subtitle: _('How often usage and service status are refreshed'),
            adjustment: new Gtk.Adjustment({
                lower: min,
                upper: max,
                step_increment: 1,
                page_increment: 5,
            }),
        });
        settings.bind('refresh-interval', intervalRow, 'value', Gio.SettingsBindFlags.DEFAULT);

        group.add(intervalRow);
        page.add(group);

        const panelGroup = new Adw.PreferencesGroup({title: _('Top bar')});
        const colorsRow = new Adw.SwitchRow({
            title: _('Color figures in the top bar'),
            subtitle: _('Yellow from 50%, red from 80%'),
        });
        settings.bind('panel-colors', colorsRow, 'active', Gio.SettingsBindFlags.DEFAULT);

        panelGroup.add(colorsRow);
        page.add(panelGroup);
        window.add(page);
    }
}
