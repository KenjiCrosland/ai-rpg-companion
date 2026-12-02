import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './style.css';
// The parchment tokens and paper-grain texture, as the production entries load them (src/entries/base.js).
// Without these every --par-* token is empty on the dev server, so a panel shows no surface and a menu
// is see-through (found 2026-12-13 on the sheet bar's Export menu).
import '@/parchment/tokens.css';
import '@/parchment/texture.css';
import App from './App.vue';
import { initDevControls } from './util/dev-ai-controls.mjs';
import { initDevTestControls } from './util/dev-test-controls.mjs';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.mount('#app');

// Initialize dev controls for AI provider switching
initDevControls();

// Initialize dev controls for seeding manual-test data
initDevTestControls();