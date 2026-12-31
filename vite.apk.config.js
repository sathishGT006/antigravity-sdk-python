import base from './vite.config.js';
export default {...(typeof base==='function'?base({}):base),base:'./',build:{outDir:'dist',emptyOutDir:true,modulePreload:false,rollupOptions:{output:{format:'iife'}}}};
