'use strict';
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => 0); const F = window.F = new Felulet(); F.indul();
