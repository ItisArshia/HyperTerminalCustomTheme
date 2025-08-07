"use strict";

module.exports = {
  config: {
    updateChannel: 'stable',
    fontSize: 14,
    fontFamily: '"SF Mono", Menlo, "DejaVu Sans Mono", Consolas, "Lucida Console", monospace',
    fontWeight: 'normal',
    fontWeightBold: 'bold',
    lineHeight: 1.1,
    letterSpacing: 0,
    cursorColor: 'rgba(255,255,255,0.7)',
    cursorAccentColor: '#000',
    cursorShape: 'BEAM',
    cursorBlink: true,
    foregroundColor: '#c5c8c6',
    backgroundColor: '#1e1e1e',
    selectionColor: 'rgba(255,255,255,0.2)',
    borderColor: '#333',
    css: '',
    termCSS: '',
    workingDirectory: '',
    showHamburgerMenu: '',
    showWindowControls: '',
    padding: '16px 20px',
    colors: {
      black: '#1d1f21',
      red: '#cc342b',
      green: '#198844',
      yellow: '#fba922',
      blue: '#3971ed',
      magenta: '#a36ac7',
      cyan: '#3971ed',
      white: '#c5c8c6',
      lightBlack: '#969896',
      lightRed: '#cc342b',
      lightGreen: '#198844',
      lightYellow: '#fba922',
      lightBlue: '#3971ed',
      lightMagenta: '#a36ac7',
      lightCyan: '#3971ed',
      lightWhite: '#ffffff',
    },
    shell: '', // Optionally use WSL or zsh here
    shellArgs: ['--login'],
    env: {},
    bell: 'SOUND',
    copyOnSelect: false,
    defaultSSHApp: true,
    quickEdit: false,
    macOptionSelectionMode: 'vertical',
    webGLRenderer: false,
    webLinksActivationKey: '',
    disableLigatures: false,
  },

  plugins: [
    "hyper-snazzy",
    "hyper-search",
    "hyper-tab-icons",
    "hyper-font-ligatures"
  ],

  localPlugins: [],

  keymaps: {
    // Add custom keymaps if needed
  }
};
