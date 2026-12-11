/* @ds-bundle: {"format": 4, "namespace": "WhisperFlow", "components": [{"name": "Button"}, {"name": "ShortcutKey"}, {"name": "Card"}, {"name": "ModeCard"}, {"name": "ListRow"}, {"name": "NavItem"}, {"name": "UsageMeter"}, {"name": "Badge"}, {"name": "TutorialCard"}, {"name": "Icon"}]} */
(function () {
  var React = window.React, h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  var PATHS = {
    home: ['M3 11l9-8 9 8', 'M5 10v10h14V10'],
    history: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5', 'M12 7v5l3 2'],
    apps: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
    settings: ['M4 6h8', 'M18 6h2', 'M12 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M4 12h2', 'M12 12h8', 'M6 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M4 18h10', 'M18 18h2', 'M14 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
    mic: ['M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3'],
    command: ['M4 6l6 6-6 6', 'M13 18h7'],
    gift: ['M3 8h18v4H3z', 'M12 8v13', 'M5 12v8h14v-8', 'M12 8c-2 0-4-1-4-3s3-2 4 1c1-3 4-3 4-1s-2 3-4 3z'],
    building: ['M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16', 'M14 10h5a1 1 0 0 1 1 1v10', 'M8 8h2', 'M8 12h2', 'M8 16h2', 'M3 21h18'],
    play: ['M7 4l13 8-13 8z'],
    chevronLeft: ['M15 6l-6 6 6 6'],
    chevronRight: ['M9 6l6 6-6 6'],
    chevronDown: ['M6 9l6 6 6-6']
  };
  function Icon(p) {
    var size = p.size || 20, d = PATHS[p.name] || [];
    return h('svg', { className: cx('wf-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
      d.map(function (x, i) { return h('path', { key: i, d: x }); }));
  }
  function Button(p) {
    return h('button', { type: 'button', className: cx('wf-btn', p.variant && 'wf-btn--' + p.variant), onClick: p.onClick, disabled: p.disabled },
      p.icon ? h(Icon, { name: p.icon, size: 16 }) : null, p.children);
  }
  function ShortcutKey(p) { return h('kbd', { className: 'wf-key' }, p.children); }
  function Card(p) { return h('div', { className: cx('wf-card', p.padded && 'wf-card--pad', p.className) }, p.children); }
  function ModeCard(p) {
    return h('div', { className: 'wf-card wf-card--pad wf-mode' },
      h('div', { className: 'wf-mode__head' }, h(Icon, { name: p.icon, size: 20 }), p.title),
      h('div', { className: 'wf-mode__body' }, p.children));
  }
  function ListRow(p) {
    return h('div', { className: 'wf-row' },
      h('div', { className: 'wf-row__tile' }, h(Icon, { name: p.icon, size: 22 })),
      h('div', { className: 'wf-row__body' },
        h('div', { className: 'wf-row__title' }, p.title),
        h('div', { className: 'wf-row__desc' }, p.description)),
      p.action || null);
  }
  function NavItem(p) {
    return h('button', { type: 'button', className: cx('wf-nav', p.active && 'wf-nav--active'), onClick: p.onClick, 'aria-current': p.active ? 'page' : undefined },
      h(Icon, { name: p.icon, size: 20 }), p.label);
  }
  function Badge(p) { return h('span', { className: cx('wf-badge', p.tone === 'accent' && 'wf-badge--accent') }, p.children); }
  function UsageMeter(p) {
    var rows = p.rows || [];
    return h('div', { className: 'wf-usage' },
      h('div', { className: 'wf-usage__title' }, p.title),
      rows.map(function (r, i) { return h('div', { key: i, className: 'wf-usage__row' }, h('span', null, r.label), h('span', null, r.value)); }),
      h('div', { className: 'wf-usage__bar' }, h('i', { style: { width: Math.round((p.progress || 0) * 100) + '%' } })),
      h('div', { className: 'wf-usage__foot' }, h('span', null, p.resetText), p.plan ? h(Badge, null, p.plan) : null));
  }
  var WAVES = { a: [10, 22, 32, 18, 26, 12], b: [14, 28, 20, 34, 16, 24], c: [20, 12, 30, 22, 34, 14] };
  function TutorialCard(p) {
    var tone = p.tone || 'a';
    return h('div', { className: cx('wf-tut', 'wf-tut--' + tone), tabIndex: 0 },
      p.tag ? h(Badge, { tone: 'accent' }, p.tag) : null,
      p.duration ? h('span', { className: 'wf-tut__time' }, p.duration) : null,
      h('h3', null, p.title), h('p', null, p.description),
      h('div', { className: 'wf-tut__wave' }, WAVES[tone].map(function (x, i) { return h('i', { key: i, style: { height: x } }); })),
      h('div', { className: 'wf-tut__play' }, h(Icon, { name: 'play', size: 16 })));
  }
  window.WhisperFlow = { Icon: Icon, Button: Button, ShortcutKey: ShortcutKey, Card: Card, ModeCard: ModeCard, ListRow: ListRow, NavItem: NavItem, Badge: Badge, UsageMeter: UsageMeter, TutorialCard: TutorialCard };
})();
