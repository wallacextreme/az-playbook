var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l=`modulepreload`,u=function(e){return`/az-playbook/`+e},d={},f={},p=function(e){return e.pathname.endsWith(`.css`)},m=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=u(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=p(i);return m(d,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?f[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:l,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete f[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(f[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},g=!0;function _(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await h(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/az-playbook/sw.js`,{scope:`/az-playbook/`,type:`classic`})).catch(e=>{s?.(e)})))return;if(u=()=>{c?.messageSkipWaiting()},g)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`/az-playbook/sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,g||u?.()}}function v(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function y(e){if(typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e)){let[t,n,r]=e.split(`-`);return`${r}/${n}/${t}`}let t=typeof e==`string`?new Date(e):e;return Number.isNaN(t.getTime())?String(e):new Intl.DateTimeFormat(`pt-BR`,{day:`2-digit`,month:`2-digit`,year:`numeric`}).format(t)}function b(e=new Date){return new Intl.DateTimeFormat(`pt-BR`,{hour:`2-digit`,minute:`2-digit`}).format(e)}function x(e){let t=Number.isFinite(e)?e:0;return new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`}).format(t)}function S(e){let t=e.replace(/[^\d.,-]/g,``).trim();if(!t)return 0;let n=t.lastIndexOf(`,`),r=t.lastIndexOf(`.`),i=t;i=n>r?t.replace(/\./g,``).replace(`,`,`.`):n===-1&&r!==-1&&/\.\d{3}$/.test(t)?t.replace(/\./g,``):t.replace(/,/g,``);let a=Number(i);return Number.isFinite(a)?a:0}function C(e){let t=e<0,n=Math.floor(Math.abs(e)/1e3),r=Math.floor(n/60),i=n%60,a=`${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`;return t?`-${a}`:a}function ee(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function te(e){let t=e.replace(/\D/g,``),n=t.startsWith(`55`)&&t.length>=12?t.slice(2):t;return n.length===11?`(${n.slice(0,2)}) ${n.slice(2,7)}-${n.slice(7)}`:n.length===10?`(${n.slice(0,2)}) ${n.slice(2,6)}-${n.slice(6)}`:e}function w(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function ne(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().trim()}var re={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},ie=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=ie(e);r.appendChild(t)}),r},ae=(e,t={})=>ie([`svg`,{...re,...t},e]),oe=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},se=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},ce=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},le=e=>{let t=ce(e);return t.charAt(0).toUpperCase()+t.slice(1)},ue=e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),de=e=>typeof e==`string`?e.split(` `).filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class==`string`?e.class.split(` `).filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],et=(e,{nameAttr:t,icons:n,attrs:r})=>{let i=e.getAttribute(t);if(i==null)return;let a=n[le(i)];if(!a)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let o=ue(e),s=se(o)||se(r)?{}:{"aria-hidden":`true`},c={...re,"data-lucide":i,...s,...r,...o},l=de(o),u=de(r),d=oe(`lucide`,`lucide-${i}`,...l,...u);d&&Object.assign(c,{class:d});let f=ae(a,c);return e.parentNode?.replaceChild(f,e)},tt=[[`path`,{d:`M8 3 4 7l4 4`}],[`path`,{d:`M4 7h16`}],[`path`,{d:`m16 21 4-4-4-4`}],[`path`,{d:`M20 17H4`}]],nt=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],rt=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],it=[[`path`,{d:`m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526`}],[`circle`,{cx:`12`,cy:`8`,r:`6`}]],at=[[`path`,{d:`M20 6 9 17l-5-5`}]],ot=[[`path`,{d:`m9 18 6-6-6-6`}]],st=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16 9-5.5 5.5L8 12`}]],ct=[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}],[`path`,{d:`m9 14 2 2 4-4`}]],lt=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],ut=[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`}]],dt=[[`ellipse`,{cx:`12`,cy:`5`,rx:`9`,ry:`3`}],[`path`,{d:`M3 5v14a9 3 0 0 0 18 0V5`}],[`path`,{d:`M3 12a9 3 0 0 0 18 0`}]],en=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],tn=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],T=[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`}],[`path`,{d:`M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1`}],[`path`,{d:`M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1`}]],nn=[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`}]],rn=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],E=[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`}]],an=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],on=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],sn=[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}],[`path`,{d:`m15 5 4 4`}]],cn=[[`path`,{d:`M13 2a9 9 0 0 1 9 9`}],[`path`,{d:`M13 6a5 5 0 0 1 5 5`}],[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`}]],ln=[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`}]],un=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],dn=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],er=[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`}],[`path`,{d:`M8 16H3v5`}]],tr=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],nr=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],rr=[[`path`,{d:`M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z`}],[`path`,{d:`M20.7 3.3 9.34 14.66`}]],ir=[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],ar=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`m9 12 2 2 4-4`}]],or=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`M12 8v4`}],[`path`,{d:`M12 16h.01`}]],sr=[[`path`,{d:`M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344`}],[`path`,{d:`m9 11 3 3L22 4`}]],cr=[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`}]],lr=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],ur=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`circle`,{cx:`12`,cy:`12`,r:`6`}],[`circle`,{cx:`12`,cy:`12`,r:`2`}]],dr=[[`line`,{x1:`10`,x2:`14`,y1:`2`,y2:`2`}],[`line`,{x1:`12`,x2:`15`,y1:`14`,y2:`11`}],[`circle`,{cx:`12`,cy:`14`,r:`8`}]],ei=[[`path`,{d:`M10 11v6`}],[`path`,{d:`M14 11v6`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`}],[`path`,{d:`M3 6h18`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`}]],ti=[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`}],[`path`,{d:`M12 9v4`}],[`path`,{d:`M12 17h.01`}]],ni=[[`path`,{d:`M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`}],[`path`,{d:`M15 18H9`}],[`path`,{d:`M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`}],[`circle`,{cx:`17`,cy:`18`,r:`2`}],[`circle`,{cx:`7`,cy:`18`,r:`2`}]],ri=[[`path`,{d:`M12 3v12`}],[`path`,{d:`m17 8-5-5-5 5`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}]],ii=[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}]],ai=[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`}],[`path`,{d:`m2 2 20 20`}]],oi=[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`}]],D=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],si=[[`path`,{d:`M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z`}]],ci=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>et(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>ci({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>et(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}},li={AlertTriangle:ti,ArrowLeftRight:tt,ArrowRight:nt,ArrowUpRight:rt,Award:it,Check:at,CheckCircle2:st,CheckSquare:sr,ChevronRight:ot,ClipboardCheck:ct,Clock:lt,Copy:ut,Database:dt,Download:en,ExternalLink:tn,FileJson:T,Flame:nn,Layers:rn,MessageCircle:E,Moon:an,Pause:on,Pencil:sn,Phone:ln,PhoneCall:cn,Play:un,Plus:dn,RefreshCw:er,RotateCcw:tr,Search:nr,Send:rr,Settings:ir,ShieldAlert:or,ShieldCheck:ar,Star:cr,Sun:lr,Target:ur,Timer:dr,Trash2:ei,Truck:ni,Upload:ri,Users:ii,WifiOff:ai,Wrench:oi,X:D,Zap:si};function O(e,t=`h-4 w-4`){return`<i data-lucide="${e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).replace(/([A-Z])([A-Z][a-z])/g,`$1-$2`).toLowerCase()}" class="${t}" aria-hidden="true"></i>`}function k(e=document){ci({icons:li,root:e instanceof Document?document:e,attrs:{"stroke-width":`2`}})}var ui=`az_playbook_theme`,A={route:`home`,theme:function(){try{let e=localStorage.getItem(ui);if(e===`light`||e===`dark`)return e}catch{}return`dark`}(),selectedClient:null,quoteCrossSellDraft:[],whatsappInitialTab:`builder`,routineInitialTab:`alignment`,comboConfig:null,searchQuery:``},di=new Map;function ea(e,t){let n=di.get(e);return n||(n=new Set,di.set(e,n)),n.add(t),()=>{n?.delete(t)}}function ta(e){di.get(e)?.forEach(e=>e())}function na(e){A.theme=e;try{localStorage.setItem(ui,e)}catch{}let t=document.documentElement;e===`dark`?t.classList.add(`dark`):t.classList.remove(`dark`);let n=document.querySelector(`meta[name="theme-color"]`);n&&n.setAttribute(`content`,e===`dark`?`#111318`:`#F3F4F6`),ta(`theme`)}function j(e){A.route=e,ta(`route`),window.scrollTo({top:0,behavior:`instant`})}function ra(e){A.selectedClient=e,ta(`client`)}function ia(e){A.quoteCrossSellDraft.some(t=>t.id===e.id)||(A.quoteCrossSellDraft.push(e),ta(`quoteDraft`))}var aa=null;function oa(){if(aa&&document.body.contains(aa))return aa;let e=document.createElement(`div`);return e.id=`az-toast-root`,e.className=`pointer-events-none fixed inset-x-3 top-16 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-5 sm:top-20 sm:items-end`,e.setAttribute(`aria-live`,`polite`),document.body.appendChild(e),aa=e,e}function M(e,t=`success`,n=2600){let r=oa(),i={success:{bg:`border-emerald-500/50 bg-emerald-600 text-white shadow-lg shadow-emerald-950/30`,iconName:`CheckCircle2`},warning:{bg:`border-amber-400/60 bg-amber-500 text-slate-950 shadow-lg shadow-amber-950/30`,iconName:`AlertTriangle`},error:{bg:`border-red-400/60 bg-red-600 text-white shadow-lg shadow-red-950/30`,iconName:`ShieldAlert`},info:{bg:`border-slate-500/50 bg-slate-900 text-slate-100 shadow-lg dark:border-[#3A455A] dark:bg-[#1E2634]`,iconName:`Zap`}}[t],a=document.createElement(`div`);a.className=`pointer-events-auto flex w-full max-w-sm items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${i.bg}`,a.innerHTML=`${O(i.iconName,`h-4 w-4 shrink-0`)}<span>${w(e)}</span>`,r.appendChild(a),k(a),window.setTimeout(()=>{a.classList.add(`opacity-0`,`-translate-y-2`),window.setTimeout(()=>a.remove(),220)},n)}var sa=[{route:`home`,label:`Modo Combate`,shortLabel:`Combate`,iconName:`Zap`,mobileVisible:!0},{route:`calls`,label:`Ligações 10/10 & RAC`,shortLabel:`10/10`,iconName:`PhoneCall`,mobileVisible:!0},{route:`whatsapp`,label:`Central WhatsApp`,shortLabel:`WhatsApp`,iconName:`MessageCircle`,mobileVisible:!0},{route:`cross-sell`,label:`Venda Agregada`,shortLabel:`Agregada`,iconName:`Layers`,mobileVisible:!0},{route:`objections`,label:`Objeções & Crises`,shortLabel:`Objeções`,iconName:`ShieldAlert`,mobileVisible:!0},{route:`routine`,label:`Alinhamento & Logística`,shortLabel:`Rotina`,iconName:`ClipboardCheck`,mobileVisible:!0},{route:`combo`,label:`Combo & Configurações`,shortLabel:`Combo`,iconName:`Settings`,mobileVisible:!1}];function N(e){let t=navigator.onLine,n=A.comboConfig?.azCommandUrl?.trim()??``,r=A.quoteCrossSellDraft.length;e.innerHTML=`
    <div class="min-h-dvh bg-slate-100 text-slate-900 dark:bg-[#0E1116] dark:text-slate-100">
      <!-- Desktop Sidebar -->
      <aside class="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-300 bg-white lg:flex dark:border-[#262D3A] dark:bg-[#11151C]">
        <div class="flex h-16 items-center gap-3 border-b border-slate-200 px-5 dark:border-[#262D3A]">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 font-black tracking-tight text-white shadow-sm">AZ</div>
          <div class="min-w-0">
            <p class="truncate text-sm font-black tracking-tight text-slate-900 dark:text-white">AZ-PLAYBOOK</p>
            <p class="truncate text-[10px] font-semibold uppercase tracking-wider text-orange-500">Copiloto Tático B2B</p>
          </div>
        </div>

        <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Navegação principal">
          ${sa.map(e=>{let t=A.route===e.route;return`
              <button
                type="button"
                data-nav-route="${e.route}"
                class="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${t?`bg-orange-500 text-white shadow-sm shadow-orange-500/20`:`text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1C2330]`}"
              >
                <span class="flex items-center gap-3">
                  ${O(e.iconName,`h-4 w-4 shrink-0`)}
                  <span class="truncate">${w(e.label)}</span>
                </span>
                ${e.route===`whatsapp`&&r>0?`<span class="inline-flex h-5 min-w-5 items-center justify-center rounded-full ${t?`bg-white text-orange-600`:`bg-emerald-500 text-white`} px-1.5 text-[10px] font-bold">${r}</span>`:``}
              </button>
            `}).join(``)}
        </nav>

        <div class="border-t border-slate-200 p-3 dark:border-[#262D3A]">
          <div class="mb-2 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-medium text-slate-600 dark:bg-[#161B22] dark:text-slate-400">
            <span class="h-2 w-2 rounded-full ${t?`bg-emerald-500`:`bg-amber-500`}"></span>
            <span data-network-label>${t?`Offline-First Pronto`:`Operando Offline`}</span>
          </div>
          <p class="px-1 text-[10px] text-slate-400 dark:text-slate-500">
            100% local (IndexedDB) • LGPD • Zero nuvem
          </p>
        </div>
      </aside>

      <!-- Main Column -->
      <div class="flex min-h-dvh flex-col lg:pl-64">
        <!-- Sticky Top Header -->
        <header class="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-slate-300/90 bg-white/95 px-3 backdrop-blur sm:px-5 lg:h-16 dark:border-[#262D3A] dark:bg-[#11151C]/95">
          <div class="flex min-w-0 items-center gap-2.5 lg:hidden">
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-xs font-black text-white">AZ</div>
            <div class="min-w-0">
              <p class="truncate text-xs font-black tracking-tight text-slate-900 dark:text-white">AZ-PLAYBOOK</p>
              <p class="flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                <span class="h-1.5 w-1.5 rounded-full ${t?`bg-emerald-500`:`bg-amber-500`}"></span>
                <span data-network-label-mobile>${t?`Offline Pronto`:`Modo Offline`}</span>
              </p>
            </div>
          </div>

          <div class="hidden min-w-0 lg:block">
            <p class="truncate text-sm font-bold text-slate-900 dark:text-white">
              ${w(sa.find(e=>e.route===A.route)?.label??`AZ-PLAYBOOK`)}
            </p>
          </div>

          <div class="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              data-open-az-command
              title="Abrir AZ-COMMAND"
              class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200 dark:hover:border-orange-500 dark:hover:text-orange-400"
            >
              ${O(`ExternalLink`,`h-3.5 w-3.5`)}
              <span class="hidden sm:inline">Abrir AZ-COMMAND</span>
              <span class="sm:hidden">CMD</span>
            </button>

            <button
              type="button"
              data-nav-route="combo"
              title="Sincronizar Combo (JSON)"
              class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border ${A.route===`combo`?`border-orange-500 bg-orange-500/15 text-orange-500`:`border-slate-300 bg-slate-50 text-slate-700 hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200`} px-2.5 py-1.5 text-xs font-semibold transition"
            >
              ${O(`ArrowLeftRight`,`h-3.5 w-3.5`)}
              <span class="hidden md:inline">Sync Combo</span>
            </button>

            <button
              type="button"
              data-toggle-theme
              aria-label="Alternar tema claro ou escuro"
              class="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-slate-700 transition hover:bg-slate-200 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200 dark:hover:bg-[#252E3F]"
            >
              ${O(A.theme===`dark`?`Sun`:`Moon`,`h-4 w-4`)}
            </button>
          </div>
        </header>

        <!-- Dynamic View Container -->
        <main id="view-root" class="main-bottom-pad mx-auto w-full max-w-6xl flex-1 px-3 py-4 sm:px-5 lg:py-6"></main>
      </div>

      <!-- Fixed Mobile Bottom Navigation -->
      <nav
        class="pb-safe-nav fixed inset-x-0 bottom-0 z-30 border-t border-slate-300 bg-white/95 backdrop-blur lg:hidden dark:border-[#262D3A] dark:bg-[#11151C]/95"
        aria-label="Navegação inferior"
      >
        <div class="grid grid-cols-6 gap-0.5 px-1 pt-1">
          ${sa.filter(e=>e.mobileVisible).map(e=>{let t=A.route===e.route;return`
                <button
                  type="button"
                  data-nav-route="${e.route}"
                  class="relative flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-bold transition ${t?`bg-orange-500/15 text-orange-600 dark:text-orange-400`:`text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100`}"
                >
                  ${O(e.iconName,`h-5 w-5`)}
                  <span class="truncate">${w(e.shortLabel)}</span>
                  ${e.route===`whatsapp`&&r>0?`<span class="absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white">${r}</span>`:``}
                </button>
              `}).join(``)}
        </div>
      </nav>
    </div>
  `,e.querySelectorAll(`[data-nav-route]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.navRoute;t&&j(t)})}),e.querySelector(`[data-toggle-theme]`)?.addEventListener(`click`,()=>{na(A.theme===`dark`?`light`:`dark`)}),e.querySelector(`[data-open-az-command]`)?.addEventListener(`click`,()=>{if(n){try{let e=new URL(n);if(e.protocol===`http:`||e.protocol===`https:`){window.open(e.toString(),`_blank`,`noopener,noreferrer`);return}}catch{}M(`URL do AZ-COMMAND inválida. Ajuste em Combo & Configurações.`,`warning`),j(`combo`)}else M(`Configure a URL do AZ-COMMAND para troca rápida.`,`info`),j(`combo`)}),k(e);let i=e.querySelector(`#view-root`);if(!i)throw Error(`Falha ao inicializar container principal #view-root`);return i}var P=c(o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self,n.Dexie=i())})(n,(function(){var e=function(t,n){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])},e(t,n)};function t(t,n){if(typeof n!=`function`&&n!==null)throw TypeError(`Class extends value `+String(n)+` is not a constructor or null`);e(t,n);function r(){this.constructor=t}t.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}var n=function(){return(n=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function r(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))}var i=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,a=Object.keys,o=Array.isArray;typeof Promise<`u`&&!i.Promise&&(i.Promise=Promise);function s(e,t){return typeof t==`object`&&a(t).forEach(function(n){e[n]=t[n]}),e}var c=Object.getPrototypeOf,l={}.hasOwnProperty;function u(e,t){return l.call(e,t)}function d(e,t){typeof t==`function`&&(t=t(c(e))),(typeof Reflect>`u`?a:Reflect.ownKeys)(t).forEach(function(n){p(e,n,t[n])})}var f=Object.defineProperty;function p(e,t,n,r){f(e,t,s(n&&u(n,`get`)&&typeof n.get==`function`?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},r))}function m(e){return{from:function(t){return e.prototype=Object.create(t.prototype),p(e.prototype,`constructor`,e),{extend:d.bind(null,e.prototype)}}}}var h=Object.getOwnPropertyDescriptor;function g(e,t){var n=h(e,t),r;return n||(r=c(e))&&g(r,t)}var _=[].slice;function v(e,t,n){return _.call(e,t,n)}function y(e,t){return t(e)}function b(e){if(!e)throw Error(`Assertion Failed`)}function x(e){i.setImmediate?setImmediate(e):setTimeout(e,0)}function S(e,t){if(typeof t==`string`&&u(e,t))return e[t];if(!t)return e;if(typeof t!=`string`){for(var n=[],r=0,i=t.length;r<i;++r){var a=S(e,t[r]);n.push(a)}return n}var o=t.indexOf(`.`);if(o!==-1){var s=e[t.substr(0,o)];return s==null?void 0:S(s,t.substr(o+1))}}function C(e,t,n){if(e&&t!==void 0&&!(`isFrozen`in Object&&Object.isFrozen(e))){if(typeof t!=`string`&&`length`in t){b(typeof n!=`string`&&`length`in n);for(var r=0,i=t.length;r<i;++r)C(e,t[r],n[r])}else{var a=t.indexOf(`.`);if(a!==-1){var s=t.substr(0,a),c=t.substr(a+1);if(c===``)n===void 0?o(e)&&!isNaN(parseInt(s))?e.splice(s,1):delete e[s]:e[s]=n;else{var l=e[s];if(!l||!u(e,s)){if(n===void 0)return;l=e[s]={}}C(l,c,n)}}else n===void 0?o(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}}function ee(e){var t={};for(var n in e)u(e,n)&&(t[n]=e[n]);return t}var te=[].concat;function w(e){return te.apply([],e)}var ne=`BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`.split(`,`).concat(w([8,16,32,64].map(function(e){return[`Int`,`Uint`,`Float`].map(function(t){return t+e+`Array`})}))).filter(function(e){return i[e]}),re=new Set(ne.map(function(e){return i[e]}));function ie(e){var t={};for(var n in e)if(u(e,n)){var r=e[n];t[n]=!r||typeof r!=`object`||re.has(r.constructor)?r:ie(r)}return t}var ae=null;function oe(e){ae=new WeakMap;var t=se(e);return ae=null,t}function se(e){if(!e||typeof e!=`object`)return e;var t=ae.get(e);if(t)return t;if(o(e)){t=[],ae.set(e,t);for(var n=0,r=e.length;n<r;++n)t.push(se(e[n]))}else if(re.has(e.constructor))t=e;else{var i=c(e);for(var a in t=i===Object.prototype?{}:Object.create(i),ae.set(e,t),e)u(e,a)&&(t[a]=se(e[a]))}return t}var ce={}.toString;function le(e){return ce.call(e).slice(8,-1)}var ue=typeof Symbol<`u`?Symbol.iterator:`@@iterator`,de=typeof ue==`symbol`?function(e){var t;return e!=null&&(t=e[ue])&&t.apply(e)}:function(){return null};function et(e,t){var n=e.indexOf(t);return n>=0&&e.splice(n,1),n>=0}var tt={};function nt(e){var t,n,r,i;if(arguments.length===1){if(o(e))return e.slice();if(this===tt&&typeof e==`string`)return[e];if(i=de(e)){for(n=[];!(r=i.next()).done;)n.push(r.value);return n}if(e==null)return[e];if(typeof(t=e.length)==`number`){for(n=Array(t);t--;)n[t]=e[t];return n}return[e]}for(t=arguments.length,n=Array(t);t--;)n[t]=arguments[t];return n}var rt=typeof Symbol<`u`?function(e){return e[Symbol.toStringTag]===`AsyncFunction`}:function(){return!1},it=[`Modify`,`Bulk`,`OpenFailed`,`VersionChange`,`Schema`,`Upgrade`,`InvalidTable`,`MissingAPI`,`NoSuchDatabase`,`InvalidArgument`,`SubTransaction`,`Unsupported`,`Internal`,`DatabaseClosed`,`PrematureCommit`,`ForeignAwait`],at=[`Unknown`,`Constraint`,`Data`,`TransactionInactive`,`ReadOnly`,`Version`,`NotFound`,`InvalidState`,`InvalidAccess`,`Abort`,`Timeout`,`QuotaExceeded`,`Syntax`,`DataClone`],ot=it.concat(at),st={VersionChanged:`Database version changed by other database connection`,DatabaseClosed:`Database has been closed`,Abort:`Transaction aborted`,TransactionInactive:`Transaction has already completed or failed`,MissingAPI:`IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`};function ct(e,t){this.name=e,this.message=t}m(ct).from(Error).extend({toString:function(){return this.name+`: `+this.message}});function lt(e,t){return e+`. Errors: `+Object.keys(t).map(function(e){return t[e].toString()}).filter(function(e,t,n){return n.indexOf(e)===t}).join(`
`)}function ut(e,t,n,r){this.failures=t,this.failedKeys=r,this.successCount=n,this.message=lt(e,t)}m(ut).from(ct);function dt(e,t){this.name=`BulkError`,this.failures=Object.keys(t).map(function(e){return t[e]}),this.failuresByPos=t,this.message=lt(e,this.failures)}m(dt).from(ct);var en=ot.reduce(function(e,t){return e[t]=t+`Error`,e},{}),tn=ct,T=ot.reduce(function(e,t){var n=t+`Error`;function r(e,r){this.name=n,e?typeof e==`string`?(this.message=`${e}${r?`
 `+r:``}`,this.inner=r||null):typeof e==`object`&&(this.message=`${e.name} ${e.message}`,this.inner=e):(this.message=st[t]||n,this.inner=null)}return m(r).from(tn),e[t]=r,e},{});T.Syntax=SyntaxError,T.Type=TypeError,T.Range=RangeError;var nn=at.reduce(function(e,t){return e[t+`Error`]=T[t],e},{}),rn=ot.reduce(function(e,t){return[`Syntax`,`Type`,`Range`].indexOf(t)===-1&&(e[t+`Error`]=T[t]),e},{});rn.ModifyError=ut,rn.DexieError=ct,rn.BulkError=dt;function E(){}function an(e){return e}function on(e,t){return e==null||e===an?t:function(n){return t(e(n))}}function sn(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function cn(e,t){return e===E?t:function(){var n=e.apply(this,arguments);n!==void 0&&(arguments[0]=n);var r=this.onsuccess,i=this.onerror;this.onsuccess=null,this.onerror=null;var a=t.apply(this,arguments);return r&&(this.onsuccess=this.onsuccess?sn(r,this.onsuccess):r),i&&(this.onerror=this.onerror?sn(i,this.onerror):i),a===void 0?n:a}}function ln(e,t){return e===E?t:function(){e.apply(this,arguments);var n=this.onsuccess,r=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?sn(n,this.onsuccess):n),r&&(this.onerror=this.onerror?sn(r,this.onerror):r)}}function un(e,t){return e===E?t:function(){var n=e.apply(this,arguments);s(arguments[0],n);var r=this.onsuccess,i=this.onerror;this.onsuccess=null,this.onerror=null;var a=t.apply(this,arguments);return r&&(this.onsuccess=this.onsuccess?sn(r,this.onsuccess):r),i&&(this.onerror=this.onerror?sn(i,this.onerror):i),n===void 0?a===void 0?void 0:a:s(n,a)}}function dn(e,t){return e===E?t:function(){return t.apply(this,arguments)!==!1&&e.apply(this,arguments)}}function er(e,t){return e===E?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then==`function`){for(var r=this,i=arguments.length,a=Array(i);i--;)a[i]=arguments[i];return n.then(function(){return t.apply(r,a)})}return t.apply(this,arguments)}}var tr=typeof location<`u`&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function nr(e,t){tr=e}var rr={},ir=100,ar=typeof Promise>`u`?[]:(function(){var e=Promise.resolve();if(typeof crypto>`u`||!crypto.subtle)return[e,c(e),e];var t=crypto.subtle.digest(`SHA-512`,new Uint8Array([0]));return[t,c(t),e]})(),or=ar[0],sr=ar[1],cr=ar[2],lr=sr&&sr.then,ur=or&&or.constructor,dr=!!cr,ei=function(e,t){si.push([e,t]),ni&&=(queueMicrotask(j),!1)},ti=!0,ni=!0,ri=[],ii=[],ai=an,oi={id:`global`,global:!0,ref:0,unhandleds:[],onunhandled:E,pgp:!1,env:{},finalize:E},D=oi,si=[],ci=0,li=[];function O(e){if(typeof this!=`object`)throw TypeError(`Promises must be constructed via new`);this._listeners=[],this._lib=!1;var t=this._PSD=D;if(typeof e!=`function`){if(e!==rr)throw TypeError(`Not a function`);this._state=arguments[1],this._value=arguments[2],this._state===!1&&di(this,this._value)}else this._state=null,this._value=null,++t.ref,A(this,e)}var k={get:function(){var e=D,t=da;function n(n,r){var i=this,a=!e.global&&(e!==D||t!==da),o=a&&!ro(),s=new O(function(t,s){ta(i,new ui(lo(n,e,a,o),lo(r,e,a,o),t,s,e))});return this._consoleTask&&(s._consoleTask=this._consoleTask),s}return n.prototype=rr,n},set:function(e){p(this,`then`,e&&e.prototype===rr?k:{get:function(){return e},set:k.set})}};d(O.prototype,{then:k,_then:function(e,t){ta(this,new ui(null,null,e,t,D))},catch:function(e){if(arguments.length===1)return this.then(null,e);var t=arguments[0],n=arguments[1];return typeof t==`function`?this.then(null,function(e){return e instanceof t?n(e):sa(e)}):this.then(null,function(e){return e&&e.name===t?n(e):sa(e)})},finally:function(e){return this.then(function(t){return O.resolve(e()).then(function(){return t})},function(t){return O.resolve(e()).then(function(){return sa(t)})})},timeout:function(e,t){var n=this;return e<1/0?new O(function(r,i){var a=setTimeout(function(){return i(new T.Timeout(t))},e);n.then(r,i).finally(clearTimeout.bind(null,a))}):this}}),typeof Symbol<`u`&&Symbol.toStringTag&&p(O.prototype,Symbol.toStringTag,`Dexie.Promise`),oi.env=co();function ui(e,t,n,r,i){this.onFulfilled=typeof e==`function`?e:null,this.onRejected=typeof t==`function`?t:null,this.resolve=n,this.reject=r,this.psd=i}d(O,{all:function(){var e=nt.apply(null,arguments).map(io);return new O(function(t,n){e.length===0&&t([]);var r=e.length;e.forEach(function(i,a){return O.resolve(i).then(function(n){e[a]=n,--r||t(e)},n)})})},resolve:function(e){return e instanceof O?e:e&&typeof e.then==`function`?new O(function(t,n){e.then(t,n)}):new O(rr,!0,e)},reject:sa,race:function(){var e=nt.apply(null,arguments).map(io);return new O(function(t,n){e.map(function(e){return O.resolve(e).then(t,n)})})},PSD:{get:function(){return D},set:function(e){return D=e}},totalEchoes:{get:function(){return da}},newPSD:to,usePSD:F,scheduler:{get:function(){return ei},set:function(e){ei=e}},rejectionMapper:{get:function(){return ai},set:function(e){ai=e}},follow:function(e,t){return new O(function(n,r){return to(function(t,n){var r=D;r.unhandleds=[],r.onunhandled=n,r.finalize=sn(function(){var e=this;oa(function(){e.unhandleds.length===0?t():n(e.unhandleds[0])})},r.finalize),e()},t,n,r)})}}),ur&&(ur.allSettled&&p(O,`allSettled`,function(){var e=nt.apply(null,arguments).map(io);return new O(function(t){e.length===0&&t([]);var n=e.length,r=Array(n);e.forEach(function(e,i){return O.resolve(e).then(function(e){return r[i]={status:`fulfilled`,value:e}},function(e){return r[i]={status:`rejected`,reason:e}}).then(function(){return--n||t(r)})})})}),ur.any&&typeof AggregateError<`u`&&p(O,`any`,function(){var e=nt.apply(null,arguments).map(io);return new O(function(t,n){e.length===0&&n(AggregateError([]));var r=e.length,i=Array(r);e.forEach(function(e,a){return O.resolve(e).then(function(e){return t(e)},function(e){i[a]=e,--r||n(AggregateError(i))})})})}),ur.withResolvers&&(O.withResolvers=ur.withResolvers));function A(e,t){try{t(function(t){if(e._state===null){if(t===e)throw TypeError(`A promise cannot be resolved with itself.`);var n=e._lib&&ra();t&&typeof t.then==`function`?A(e,function(e,n){t instanceof O?t._then(e,n):t.then(e,n)}):(e._state=!0,e._value=t,ea(e)),n&&ia()}},di.bind(null,e))}catch(t){di(e,t)}}function di(e,t){if(ii.push(t),e._state===null){var n=e._lib&&ra();t=ai(t),e._state=!1,e._value=t,function(e){ri.some(function(t){return t._value===e._value})||ri.push(e)}(e),ea(e),n&&ia()}}function ea(e){var t=e._listeners;e._listeners=[];for(var n=0,r=t.length;n<r;++n)ta(e,t[n]);var i=e._PSD;--i.ref||i.finalize(),ci===0&&(++ci,ei(function(){--ci===0&&aa()},[]))}function ta(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++ci,ei(na,[n,e,t])}}function na(e,t,n){try{var r,i=t._value;!t._state&&ii.length&&(ii=[]),r=tr&&t._consoleTask?t._consoleTask.run(function(){return e(i)}):e(i),!t._state&&ii.indexOf(i)===-1&&M(t),n.resolve(r)}catch(e){n.reject(e)}finally{--ci===0&&aa(),--n.psd.ref||n.psd.finalize()}}function j(){F(oi,function(){ra()&&ia()})}function ra(){var e=ti;return ni=ti=!1,e}function ia(){var e,t,n;do for(;si.length>0;)for(e=si,si=[],n=e.length,t=0;t<n;++t){var r=e[t];r[0].apply(null,r[1])}while(si.length>0);ni=ti=!0}function aa(){var e=ri;ri=[],e.forEach(function(e){e._PSD.onunhandled.call(null,e._value,e)});for(var t=li.slice(0),n=t.length;n;)t[--n]()}function oa(e){function t(){e(),li.splice(li.indexOf(t),1)}li.push(t),++ci,ei(function(){--ci===0&&aa()},[])}function M(e){for(var t=ri.length;t;)if(ri[--t]._value===e._value){ri.splice(t,1);return}}function sa(e){return new O(rr,!1,e)}function N(e,t){var n=D;return function(){var r=ra(),i=D;try{return so(n,!0),e.apply(this,arguments)}catch(e){t&&t(e)}finally{so(i,!1),r&&ia()}}}var P={awaits:0,echoes:0,id:0},ca=0,la=[],ua=0,da=0,eo=0;function to(e,t,n,r){var i=D,a=Object.create(i);a.parent=i,a.ref=0,a.global=!1,a.id=++eo,oi.env,a.env=dr?{Promise:O,PromiseProp:{value:O,configurable:!0,writable:!0},all:O.all,race:O.race,allSettled:O.allSettled,any:O.any,resolve:O.resolve,reject:O.reject}:{},t&&s(a,t),++i.ref,a.finalize=function(){--this.parent.ref||this.parent.finalize()};var o=F(a,e,n,r);return a.ref===0&&a.finalize(),o}function no(){return P.id||=++ca,++P.awaits,P.echoes+=ir,P.id}function ro(){return P.awaits?(--P.awaits===0&&(P.id=0),P.echoes=P.awaits*ir,!0):!1}(``+lr).indexOf(`[native code]`)===-1&&(no=ro=E);function io(e){return P.echoes&&e&&e.constructor===ur?(no(),e.then(function(e){return ro(),e},function(e){return ro(),I(e)})):e}function ao(e){++da,P.echoes&&--P.echoes!==0||(P.echoes=P.awaits=P.id=0),la.push(D),so(e,!0)}function oo(){var e=la[la.length-1];la.pop(),so(e,!1)}function so(e,t){var n=D;if((t?P.echoes&&(!ua++||e!==D):ua&&(!--ua||e!==D))&&queueMicrotask(t?ao.bind(null,e):oo),e!==D&&(D=e,n===oi&&(oi.env=co()),dr)){var r=oi.env.Promise,a=e.env;(n.global||e.global)&&(Object.defineProperty(i,"Promise",a.PromiseProp),r.all=a.all,r.race=a.race,r.resolve=a.resolve,r.reject=a.reject,a.allSettled&&(r.allSettled=a.allSettled),a.any&&(r.any=a.any))}}function co(){var e=i.Promise;return dr?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(i,`Promise`),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function F(e,t,n,r,i){var a=D;try{return so(e,!0),t(n,r,i)}finally{so(a,!1)}}function lo(e,t,n,r){return typeof e==`function`?function(){var i=D;n&&no(),so(t,!0);try{return e.apply(this,arguments)}finally{so(i,!1),r&&queueMicrotask(ro)}}:e}function uo(e){Promise===ur&&P.echoes===0?ua===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}var I=O.reject;function es(e,t,n,r){if(!e.idbdb||!e._state.openComplete&&!D.letThrough&&!e._vip){if(e._state.openComplete)return I(new T.DatabaseClosed(e._state.dbOpenError));if(!e._state.isBeingOpened){if(!e._state.autoOpen)return I(new T.DatabaseClosed);e.open().catch(E)}return e._state.dbReadyPromise.then(function(){return es(e,t,n,r)})}var i=e._createTransaction(t,n,e._dbSchema);try{i.create(),e._state.PR1398_maxLoop=3}catch(i){return i.name===en.InvalidState&&e.isOpen()&&--e._state.PR1398_maxLoop>0?(console.warn(`Dexie: Need to reopen db`),e.close({disableAutoOpen:!1}),e.open().then(function(){return es(e,t,n,r)})):I(i)}return i._promise(t,function(e,t){return to(function(){return D.trans=i,r(e,t,i)})}).then(function(e){if(t===`readwrite`)try{i.idbtrans.commit()}catch{}return t===`readonly`?e:i._completion.then(function(){return e})})}var ts=`4.4.7`,ns=`￿`,rs=-1/0,is=`Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,as=`String expected.`,os=1e3,ss=`__dbnames`,cs=`readonly`,ls=`readwrite`;function us(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var ds={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function ec(e){return typeof e==`string`&&!/\./.test(e)?function(t){return t[e]===void 0&&e in t&&(t=oe(t),delete t[e]),t}:function(e){return e}}function tc(){throw T.Type(`Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`)}function L(e,t){try{var n=ic(e),r=ic(t);if(n!==r)return n===`Array`?1:r===`Array`?-1:n===`binary`?1:r===`binary`?-1:n===`string`?1:r===`string`?-1:n===`Date`?1:r===`Date`?-1:NaN;switch(n){case`number`:case`Date`:case`string`:return e>t?1:e<t?-1:0;case`binary`:return rc(ac(e),ac(t));case`Array`:return nc(e,t)}}catch{}return NaN}function nc(e,t){for(var n=e.length,r=t.length,i=n<r?n:r,a=0;a<i;++a){var o=L(e[a],t[a]);if(o!==0)return o}return n===r?0:n<r?-1:1}function rc(e,t){for(var n=e.length,r=t.length,i=n<r?n:r,a=0;a<i;++a)if(e[a]!==t[a])return e[a]<t[a]?-1:1;return n===r?0:n<r?-1:1}function ic(e){var t=typeof e;if(t!==`object`)return t;if(ArrayBuffer.isView(e))return`binary`;var n=le(e);return n===`ArrayBuffer`?`binary`:n}function ac(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function oc(e,t,n){var r=e.schema.yProps;return r?(t&&n.numFailures>0&&(t=t.filter(function(e,t){return!n.failures[t]})),Promise.all(r.map(function(n){var r=n.updatesTable;return t?e.db.table(r).where(`k`).anyOf(t).delete():e.db.table(r).clear()})).then(function(){return n})):n}var sc=function(){function e(e){this[`@@propmod`]=e}return e.prototype.execute=function(e){var t=this[`@@propmod`];if(t.add!==void 0){var n=t.add;if(o(n))return r(r([],o(e)?e:[],!0),n,!0).sort();if(typeof n==`number`)return(Number(e)||0)+n;if(typeof n==`bigint`)try{return BigInt(e)+n}catch{return BigInt(0)+n}throw TypeError(`Invalid term ${n}`)}if(t.remove!==void 0){var i=t.remove;if(o(i))return o(e)?e.filter(function(e){return!i.includes(e)}).sort():[];if(typeof i==`number`)return Number(e)-i;if(typeof i==`bigint`)try{return BigInt(e)-i}catch{return BigInt(0)-i}throw TypeError(`Invalid subtrahend ${i}`)}var a=t.replacePrefix?.[0];return a&&typeof e==`string`&&e.startsWith(a)?t.replacePrefix[1]+e.substring(a.length):e},e}();function cc(e,t){for(var n=a(t),r=n.length,i=!1,o=0;o<r;++o){var s=n[o],c=t[s],l=S(e,s);c instanceof sc?(C(e,s,c.execute(l)),i=!0):l!==c&&(C(e,s,c),i=!0)}return i}var lc=function(){function e(){}return e.prototype._trans=function(e,t,n){var r=this._tx||D.trans,i=this.name,a=tr&&typeof console<`u`&&console.createTask&&console.createTask(`Dexie: ${e===`readonly`?`read`:`write`} ${this.name}`);function o(e,n,r){if(!r.schema[i])throw new T.NotFound(`Table `+i+` not part of transaction`);return t(r.idbtrans,r)}var s=ra();try{var c=r&&r.db._novip===this.db._novip?r===D.trans?r._promise(e,o,n):to(function(){return r._promise(e,o,n)},{trans:r,transless:D.transless||D}):es(this.db,e,[this.name],o);return a&&(c._consoleTask=a,c=c.catch(function(e){return console.trace(e),I(e)})),c}finally{s&&ia()}},e.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?I(new T.Type(`Invalid argument to Table.get()`)):this._trans(`readonly`,function(t){return n.core.get({trans:t,key:e}).then(function(e){return n.hook.reading.fire(e)})}).then(t)},e.prototype.where=function(e){if(typeof e==`string`)return new this.db.WhereClause(this,e);if(o(e))return new this.db.WhereClause(this,`[${e.join(`+`)}]`);var t=a(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(e){if(e.compound&&t.every(function(t){return e.keyPath.indexOf(t)>=0})){for(var n=0;n<t.length;++n)if(t.indexOf(e.keyPath[n])===-1)return!1;return!0}return!1}).sort(function(e,t){return e.keyPath.length-t.keyPath.length})[0];if(n&&this.db._maxKey!==ns){var r=n.keyPath.slice(0,t.length);return this.where(r).equals(r.map(function(t){return e[t]}))}!n&&tr&&console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`);var i=this.schema.idxByName;function s(e,t){return L(e,t)===0}var c=t.reduce(function(t,n){var r=t[0],a=t[1],c=i[n],l=e[n];return[r||c,r||!c?us(a,c&&c.multi?function(e){var t=S(e,n);return o(t)&&t.some(function(e){return s(l,e)})}:function(e){return s(l,S(e,n))}):a]},[null,null]),l=c[0],u=c[1];return l?this.where(l.name).equals(e[l.keyPath]).filter(u):n?this.filter(u):this.where(t).equals(``)},e.prototype.filter=function(e){return this.toCollection().and(e)},e.prototype.count=function(e){return this.toCollection().count(e)},e.prototype.offset=function(e){return this.toCollection().offset(e)},e.prototype.limit=function(e){return this.toCollection().limit(e)},e.prototype.each=function(e){return this.toCollection().each(e)},e.prototype.toArray=function(e){return this.toCollection().toArray(e)},e.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},e.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,o(e)?`[${e.join(`+`)}]`:e))},e.prototype.reverse=function(){return this.toCollection().reverse()},e.prototype.mapToClass=function(e){var n=this,r=n.db,i=n.name;this.schema.mappedClass=e,e.prototype instanceof tc&&(e=function(e){t(n,e);function n(){return e!==null&&e.apply(this,arguments)||this}return Object.defineProperty(n.prototype,"db",{get:function(){return r},enumerable:!1,configurable:!0}),n.prototype.table=function(){return i},n}(e));for(var a=new Set,o=e.prototype;o;o=c(o))Object.getOwnPropertyNames(o).forEach(function(e){return a.add(e)});var s=function(t){if(!t)return t;var n=Object.create(e.prototype);for(var r in t)if(!a.has(r))try{n[r]=t[r]}catch{}return n};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=s,this.hook(`reading`,s),e},e.prototype.defineClass=function(){return this.mapToClass(function(e){s(this,e)})},e.prototype.add=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=ec(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`add`,keys:t==null?null:[t],values:[o]})}).then(function(e){return e.numFailures?O.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{C(e,a,t)}catch{}return t})},e.prototype.upsert=function(e,t){var n=this,r=this.schema.primKey.keyPath;return this._trans(`readwrite`,function(i){return n.core.get({trans:i,key:e}).then(function(a){var o=a??{};return cc(o,t),r&&C(o,r,e),n.core.mutate({trans:i,type:`put`,values:[o],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(e){return e.numFailures?O.reject(e.failures[0]):!!a})})})},e.prototype.update=function(e,t){if(typeof e==`object`&&!o(e)){var n=S(e,this.schema.primKey.keyPath);return n===void 0?I(new T.InvalidArgument(`Given object does not contain its primary key`)):this.where(`:id`).equals(n).modify(t)}return this.where(`:id`).equals(e).modify(t)},e.prototype.put=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=ec(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`put`,values:[o],keys:t==null?null:[t]})}).then(function(e){return e.numFailures?O.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{C(e,a,t)}catch{}return t})},e.prototype.delete=function(e){var t=this;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:[e]}).then(function(n){return oc(t,[e],n)}).then(function(e){return e.numFailures?O.reject(e.failures[0]):void 0})})},e.prototype.clear=function(){var e=this;return this._trans(`readwrite`,function(t){return e.core.mutate({trans:t,type:`deleteRange`,range:ds}).then(function(t){return oc(e,null,t)})}).then(function(e){return e.numFailures?O.reject(e.failures[0]):void 0})},e.prototype.bulkGet=function(e){var t=this;return this._trans(`readonly`,function(n){return t.core.getMany({keys:e,trans:n}).then(function(e){return e.map(function(e){return t.hook.reading.fire(e)})})})},e.prototype.bulkAdd=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0;n||=i?void 0:t;var a=n?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,s=n.keyPath;if(s&&i)throw new T.InvalidArgument(`bulkAdd(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new T.InvalidArgument(`Arguments objects and keys must have the same length`);var c=e.length,l=s&&o?e.map(ec(s)):e;return r.core.mutate({trans:t,type:`add`,keys:i,values:l,wantResults:a}).then(function(e){var t=e.numFailures,n=e.results,i=e.lastResult,o=e.failures,s=a?n:i;if(t===0)return s;throw new dt(`${r.name}.bulkAdd(): ${t} of ${c} operations failed`,o)})})},e.prototype.bulkPut=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0;n||=i?void 0:t;var a=n?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,s=n.keyPath;if(s&&i)throw new T.InvalidArgument(`bulkPut(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new T.InvalidArgument(`Arguments objects and keys must have the same length`);var c=e.length,l=s&&o?e.map(ec(s)):e;return r.core.mutate({trans:t,type:`put`,keys:i,values:l,wantResults:a}).then(function(e){var t=e.numFailures,n=e.results,i=e.lastResult,o=e.failures,s=a?n:i;if(t===0)return s;throw new dt(`${r.name}.bulkPut(): ${t} of ${c} operations failed`,o)})})},e.prototype.bulkUpdate=function(e){var t=this,n=e.map(function(e){return e.key}),r=e.map(function(e){return e.changes}),i=[];return this._trans(`readwrite`,function(a){var o=t.core;return o.getMany({trans:a,keys:n,cache:`clone`}).then(function(s){var c=o.schema.primaryKey,l=c.outbound,u=c.extractKey,d=[],f=[];e.forEach(function(e,t){var n=e.key,r=e.changes,a=s[t];if(a){for(var o=0,c=Object.keys(r);o<c.length;o++){var p=c[o];C(a,p,r[p])}if(!l&&L(u(a),n)!==0)throw new T.Constraint(`Cannot update primary key in bulkUpdate()`);i.push(t),d.push(n),f.push(a)}});var p=d.length;return o.mutate({trans:a,type:`put`,keys:d,values:f,updates:{keys:n,changeSpecs:r}}).then(function(e){var n=e.numFailures,r=e.failures;if(n===0)return p;for(var a=0,o=Object.keys(r);a<o.length;a++){var s=o[a],c=i[Number(s)];if(c!=null){var l=r[s];delete r[s],r[c]=l}}throw new dt(`${t.name}.bulkUpdate(): ${n} of ${p} operations failed`,r)})})})},e.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:e}).then(function(n){return oc(t,e,n)})}).then(function(e){var r=e.numFailures,i=e.lastResult,a=e.failures;if(r===0)return i;throw new dt(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`,a)})},e}();function uc(e){var t={},n=function(n,r){if(r){for(var i=arguments.length,a=Array(i-1);--i;)a[i-1]=arguments[i];return t[n].subscribe.apply(null,a),e}if(typeof n==`string`)return t[n]};n.addEventType=s;for(var r=1,i=arguments.length;r<i;++r)s(arguments[r]);return n;function s(e,r,i){if(typeof e==`object`)return c(e);r||=dn,i||=E;var a={subscribers:[],fire:i,subscribe:function(e){a.subscribers.indexOf(e)===-1&&(a.subscribers.push(e),a.fire=r(a.fire,e))},unsubscribe:function(e){a.subscribers=a.subscribers.filter(function(t){return t!==e}),a.fire=a.subscribers.reduce(r,i)}};return t[e]=n[e]=a,a}function c(e){a(e).forEach(function(t){var n=e[t];if(o(n))s(t,e[t][0],e[t][1]);else if(n===`asap`)var r=s(t,an,function(){for(var e=arguments.length,t=Array(e);e--;)t[e]=arguments[e];r.subscribers.forEach(function(e){x(function(){e.apply(null,t)})})});else throw new T.InvalidArgument(`Invalid event config`)})}}function dc(e,t){return m(t).from({prototype:e}),t}function el(e){return dc(lc.prototype,function(t,n,r){this.db=e,this._tx=r,this.name=t,this.schema=n,this.hook=e._allTables[t]?e._allTables[t].hook:uc(null,{creating:[cn,E],reading:[on,an],updating:[un,E],deleting:[ln,E]})})}function tl(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function nl(e,t){e.filter=us(e.filter,t)}function rl(e,t,n){var r=e.replayFilter;e.replayFilter=r?function(){return us(r(),t())}:t,e.justLimit=n&&!r}function il(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(!n)throw new T.Schema(`KeyPath `+e.index+` on object store `+t.name+` is not indexed`);return n}function al(e,t,n){var r=il(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir===`prev`,unique:!!e.unique,query:{index:r,range:e.range}})}function ol(e,t,n,r){var i=e.replayFilter?us(e.filter,e.replayFilter()):e.filter;if(e.or){var a={},o=function(e,n,r){if(!i||i(n,r,function(e){return n.stop(e)},function(e){return n.fail(e)})){var o=n.primaryKey,s=``+o;s===`[object ArrayBuffer]`&&(s=``+new Uint8Array(o)),u(a,s)||(a[s]=!0,t(e,n,r))}};return Promise.all([e.or._iterate(o,n),sl(al(e,r,n),e.algorithm,o,!e.keysOnly&&e.valueMapper)])}return sl(al(e,r,n),us(e.algorithm,i),t,!e.keysOnly&&e.valueMapper)}function sl(e,t,n,r){var i=N(r?function(e,t,i){return n(r(e),t,i)}:n);return e.then(function(e){if(e)return e.start(function(){var n=function(){return e.continue()};(!t||t(e,function(e){return n=e},function(t){e.stop(t),n=E},function(t){e.fail(t),n=E}))&&i(e.value,e,function(e){return n=e}),n()})})}var cl=function(){function e(){}return e.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,I.bind(null,n.error)):n.table._trans(`readonly`,e).then(t)},e.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,I.bind(null,t.error)):t.table._trans(`readwrite`,e,`locked`)},e.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=us(t.algorithm,e)},e.prototype._iterate=function(e,t){return ol(this._ctx,e,t,this._ctx.table.core)},e.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&s(n,e),t._ctx=n,t},e.prototype.raw=function(){return this._ctx.valueMapper=null,this},e.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return ol(t,e,n,t.table.core)})},e.prototype.count=function(e){var t=this;return this._read(function(e){var n=t._ctx,r=n.table.core;if(tl(n,!0))return r.count({trans:e,query:{index:il(n,r.schema),range:n.range}}).then(function(e){return Math.min(e,n.limit)});var i=0;return ol(n,function(){return++i,!1},e,r).then(function(){return i})}).then(e)},e.prototype.sortBy=function(e,t){var n=e.split(`.`).reverse(),r=n[0],i=n.length-1;function a(e,t){return t?a(e[n[t]],t-1):e[r]}var o=this._ctx.dir===`next`?1:-1;function s(e,t){return L(a(e,i),a(t,i))*o}return this.toArray(function(e){return e.slice().sort(s)}).then(t)},e.prototype.toArray=function(e){var t=this;return this._read(function(e){var n=t._ctx;if(tl(n,!0)&&n.limit>0){var r=n.valueMapper,i=il(n,n.table.core.schema);return n.table.core.query({trans:e,limit:n.limit,values:!0,direction:n.dir===`prev`?`prev`:void 0,query:{index:i,range:n.range}}).then(function(e){var t=e.result;return r?t.map(r):t})}var a=[];return ol(n,function(e){return a.push(e)},e,n.table.core).then(function(){return a})},e)},e.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,tl(t)?rl(t,function(){var t=e;return function(e,n){return t===0?!0:t===1?(--t,!1):(n(function(){e.advance(t),t=0}),!1)}}):rl(t,function(){var t=e;return function(){return--t<0}})),this},e.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),rl(this._ctx,function(){var t=e;return function(e,n,r){return--t<=0&&n(r),t>=0}},!0),this},e.prototype.until=function(e,t){return nl(this._ctx,function(n,r,i){return!e(n.value)||(r(i),t)}),this},e.prototype.first=function(e){return this.limit(1).toArray(function(e){return e[0]}).then(e)},e.prototype.last=function(e){return this.reverse().first(e)},e.prototype.filter=function(e){return nl(this._ctx,function(t){return e(t.value)}),function(e,t){e.isMatch=us(e.isMatch,t)}(this._ctx,e),this},e.prototype.and=function(e){return this.filter(e)},e.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},e.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir===`prev`?`next`:`prev`,this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},e.prototype.desc=function(){return this.reverse()},e.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.key,n)})},e.prototype.eachUniqueKey=function(e){return this._ctx.unique=`unique`,this.eachKey(e)},e.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.primaryKey,n)})},e.prototype.keys=function(e){var t=this._ctx;t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.key)}).then(function(){return n}).then(e)},e.prototype.primaryKeys=function(e){var t=this._ctx;if(tl(t,!0)&&t.limit>0)return this._read(function(e){var n=il(t,t.table.core.schema);return t.table.core.query({trans:e,values:!1,limit:t.limit,direction:t.dir===`prev`?`prev`:void 0,query:{index:n,range:t.range}})}).then(function(e){return e.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.primaryKey)}).then(function(){return n}).then(e)},e.prototype.uniqueKeys=function(e){return this._ctx.unique=`unique`,this.keys(e)},e.prototype.firstKey=function(e){return this.limit(1).keys(function(e){return e[0]}).then(e)},e.prototype.lastKey=function(e){return this.reverse().firstKey(e)},e.prototype.distinct=function(){var e=this._ctx,t=e.index&&e.table.schema.idxByName[e.index];if(!t||!t.multi)return this;var n={};return nl(this._ctx,function(e){var t=e.primaryKey.toString(),r=u(n,t);return n[t]=!0,!r}),this},e.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(r){var i=typeof e==`function`?e:function(t){return cc(t,e)},o=n.table.core,s=o.schema.primaryKey,c=s.outbound,l=s.extractKey,u=200,d=t.db._options.modifyChunkSize;d&&(u=typeof d==`object`?d[o.name]||d[`*`]||200:d);var f=[],p=0,m=[],h=function(e,t){var n=t.failures,r=t.numFailures;p+=e-r;for(var i=0,o=a(n);i<o.length;i++){var s=o[i];f.push(n[s])}},g=e===R;return t.clone().primaryKeys().then(function(t){var a=tl(n)&&n.limit===1/0&&(typeof e!=`function`||g)&&{index:n.index,range:n.range},s=function(d){var f=Math.min(u,t.length-d),p=t.slice(d,d+f);return(g?Promise.resolve([]):o.getMany({trans:r,keys:p,cache:`immutable`})).then(function(m){var _=[],v=[],y=c?[]:null,b=g?p:[];if(!g)for(var x=0;x<f;++x){var S=m[x],C={value:oe(S),primKey:t[d+x]};i.call(C,C.value,C)!==!1&&(C.value==null?b.push(t[d+x]):!c&&L(l(S),l(C.value))!==0?(b.push(t[d+x]),_.push(C.value)):(v.push(C.value),c&&y.push(t[d+x])))}return Promise.resolve(_.length>0&&o.mutate({trans:r,type:`add`,values:_}).then(function(e){for(var t in e.failures)b.splice(parseInt(t),1);h(_.length,e)})).then(function(){return(v.length>0||a&&typeof e==`object`)&&o.mutate({trans:r,type:`put`,keys:y,values:v,criteria:a,changeSpec:typeof e!=`function`&&e,isAdditionalChunk:d>0}).then(function(e){return h(v.length,e)})}).then(function(){return(b.length>0||a&&g)&&o.mutate({trans:r,type:`delete`,keys:b,criteria:a,isAdditionalChunk:d>0}).then(function(e){return oc(n.table,b,e)}).then(function(e){return h(b.length,e)})}).then(function(){return t.length>d+f&&s(d+u)})})};return s(0).then(function(){if(f.length>0)throw new ut(`Error modifying one or more objects`,f,p,m);return t.length})})})},e.prototype.delete=function(){var e=this._ctx,t=e.range;return tl(e)&&!e.table.schema.yProps&&(e.isPrimKey||t.type===3)?this._write(function(n){var r=e.table.core.schema.primaryKey,i=t;return e.table.core.count({trans:n,query:{index:r,range:i}}).then(function(t){return e.table.core.mutate({trans:n,type:`deleteRange`,range:i}).then(function(e){var n=e.failures,r=e.numFailures;if(r)throw new ut(`Could not delete some values`,Object.keys(n).map(function(e){return n[e]}),t-r);return t-r})})}):this.modify(R)},e}(),R=function(e,t){return t.value=null};function ll(e){return dc(cl.prototype,function(t,n){this.db=e;var r=ds,i=null;if(n)try{r=n()}catch(e){i=e}var a=t._ctx,o=a.table,s=o.hook.reading.fire;this._ctx={table:o,index:a.index,isPrimKey:!a.index||o.schema.primKey.keyPath&&a.index===o.schema.primKey.name,range:r,keysOnly:!1,dir:`next`,unique:``,algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:i,or:a.or,valueMapper:s===an?null:s}})}function ul(e,t){return e<t?-1:e===t?0:1}function dl(e,t){return e>t?-1:e===t?0:1}function z(e,t,n){var r=e instanceof iu?new e.Collection(e):e;return r._ctx.error=n?new n(t):TypeError(t),r}function B(e){var t=new e.Collection(e,function(){return ru(``)});return t._addAlgorithm(function(){return!1}),t}function eu(e,t,n,r,i,a){for(var o=Math.min(e.length,r.length),s=-1,c=0;c<o;++c){var l=t[c];if(l!==r[c])return i(e[c],n[c])<0?e.substr(0,c)+n[c]+n.substr(c+1):i(e[c],r[c])<0?e.substr(0,c)+r[c]+n.substr(c+1):s>=0?e.substr(0,s)+t[s]+n.substr(s+1):null;i(e[c],l)<0&&(s=c)}return o<r.length&&a===`next`?e+n.substr(e.length):o<e.length&&a===`prev`?e.substr(0,n.length):s<0?null:e.substr(0,s)+r[s]+n.substr(s+1)}function tu(e,t,n,r){var i,a,o,s,c,l,u,d=n.length;if(!n.every(function(e){return typeof e==`string`}))return z(e,as);function f(e){i=e===`next`?function(e){return e.toUpperCase()}:function(e){return e.toLowerCase()},a=e===`next`?function(e){return e.toLowerCase()}:function(e){return e.toUpperCase()},o=e===`next`?ul:dl;var t=n.map(function(e){return{lower:a(e),upper:i(e)}}).sort(function(e,t){return o(e.lower,t.lower)});s=t.map(function(e){return e.upper}),c=t.map(function(e){return e.lower}),l=e,u=e===`next`?``:r}f(`next`);var p=new e.Collection(e,function(){return nu(s[0],c[d-1]+r)});p._ondirectionchange=function(e){f(e)};var m=0;return p._addAlgorithm(function(e,n,r){var i=e.key;if(typeof i!=`string`)return!1;var f=a(i);if(t(f,c,m))return!0;for(var p=null,h=m;h<d;++h){var g=eu(i,f,s[h],c[h],o,l);g===null&&p===null?m=h+1:(p===null||o(p,g)>0)&&(p=g)}return n(p===null?r:function(){e.continue(p+u)}),!1}),p}function nu(e,t,n,r){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:r}}function ru(e){return{type:1,lower:e,upper:e}}var iu=function(){function e(){}return Object.defineProperty(e.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),e.prototype.between=function(e,t,n,r){n=n!==!1,r=r===!0;try{return this._cmp(e,t)>0||this._cmp(e,t)===0&&(n||r)&&!(n&&r)?B(this):new this.Collection(this,function(){return nu(e,t,!n,!r)})}catch{return z(this,is)}},e.prototype.equals=function(e){return e==null?z(this,is):new this.Collection(this,function(){return ru(e)})},e.prototype.above=function(e){return e==null?z(this,is):new this.Collection(this,function(){return nu(e,void 0,!0)})},e.prototype.aboveOrEqual=function(e){return e==null?z(this,is):new this.Collection(this,function(){return nu(e,void 0,!1)})},e.prototype.below=function(e){return e==null?z(this,is):new this.Collection(this,function(){return nu(void 0,e,!1,!0)})},e.prototype.belowOrEqual=function(e){return e==null?z(this,is):new this.Collection(this,function(){return nu(void 0,e)})},e.prototype.startsWith=function(e){return typeof e==`string`?this.between(e,e+ns,!0,!0):z(this,as)},e.prototype.startsWithIgnoreCase=function(e){return e===``?this.startsWith(e):tu(this,function(e,t){return e.indexOf(t[0])===0},[e],ns)},e.prototype.equalsIgnoreCase=function(e){return tu(this,function(e,t){return e===t[0]},[e],``)},e.prototype.anyOfIgnoreCase=function(){var e=nt.apply(tt,arguments);return e.length===0?B(this):tu(this,function(e,t){return t.indexOf(e)!==-1},e,``)},e.prototype.startsWithAnyOfIgnoreCase=function(){var e=nt.apply(tt,arguments);return e.length===0?B(this):tu(this,function(e,t){return t.some(function(t){return e.indexOf(t)===0})},e,ns)},e.prototype.anyOf=function(){var e=this,t=nt.apply(tt,arguments),n=this._cmp;try{t.sort(n)}catch{return z(this,is)}if(t.length===0)return B(this);var r=new this.Collection(this,function(){return nu(t[0],t[t.length-1])});r._ondirectionchange=function(r){n=r===`next`?e._ascending:e._descending,t.sort(n)};var i=0;return r._addAlgorithm(function(e,r,a){for(var o=e.key;n(o,t[i])>0;)if(++i===t.length)return r(a),!1;return n(o,t[i])===0||(r(function(){e.continue(t[i])}),!1)}),r},e.prototype.notEqual=function(e){return this.inAnyRange([[rs,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},e.prototype.noneOf=function(){var e=nt.apply(tt,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return z(this,is)}var t=e.reduce(function(e,t){return e?e.concat([[e[e.length-1][1],t]]):[[rs,t]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},e.prototype.inAnyRange=function(e,t){var n=this,r=this._cmp,i=this._ascending,a=this._descending,o=this._min,s=this._max;if(e.length===0)return B(this);if(!e.every(function(e){return e[0]!==void 0&&e[1]!==void 0&&i(e[0],e[1])<=0}))return z(this,`First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,T.InvalidArgument);var c=!t||t.includeLowers!==!1,l=t&&t.includeUppers===!0;function u(e,t){for(var n=0,i=e.length;n<i;++n){var a=e[n];if(r(t[0],a[1])<0&&r(t[1],a[0])>0){a[0]=o(a[0],t[0]),a[1]=s(a[1],t[1]);break}}return n===i&&e.push(t),e}var d=i;function f(e,t){return d(e[0],t[0])}var p;try{(p=e.reduce(u,[])).sort(f)}catch{return z(this,is)}var m=0,h=l?function(e){return i(e,p[m][1])>0}:function(e){return i(e,p[m][1])>=0},g=c?function(e){return a(e,p[m][0])>0}:function(e){return a(e,p[m][0])>=0},_=h,v=new this.Collection(this,function(){return nu(p[0][0],p[p.length-1][1],!c,!l)});return v._ondirectionchange=function(e){e===`next`?(_=h,d=i):(_=g,d=a),p.sort(f)},v._addAlgorithm(function(e,t,r){for(var a=e.key;_(a);)if(++m===p.length)return t(r),!1;return!h(a)&&!g(a)||(n._cmp(a,p[m][1])===0||n._cmp(a,p[m][0])===0||t(function(){d===i?e.continue(p[m][0]):e.continue(p[m][1])}),!1)}),v},e.prototype.startsWithAnyOf=function(){var e=nt.apply(tt,arguments);return e.every(function(e){return typeof e==`string`})?e.length===0?B(this):this.inAnyRange(e.map(function(e){return[e,e+ns]})):z(this,`startsWithAnyOf() only works with strings`)},e}();function au(e){return dc(iu.prototype,function(t,n,r){if(this.db=e,this._ctx={table:t,index:n===`:id`?null:n,or:r},this._cmp=this._ascending=L,this._descending=function(e,t){return L(t,e)},this._max=function(e,t){return L(e,t)>0?e:t},this._min=function(e,t){return L(e,t)<0?e:t},this._IDBKeyRange=e._deps.IDBKeyRange,!this._IDBKeyRange)throw new T.MissingAPI})}function ou(e){return N(function(t){return su(t),e(t.target.error),!1})}function su(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var cu=`storagemutated`,V=`x-storagemutated-1`,lu=uc(null,cu),uu=function(){function e(){}return e.prototype._lock=function(){return b(!D.global),++this._reculock,this._reculock===1&&!D.global&&(D.lockOwnerFor=this),this},e.prototype._unlock=function(){if(b(!D.global),--this._reculock===0)for(D.global||(D.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var e=this._blockedFuncs.shift();try{F(e[1],e[0])}catch{}}return this},e.prototype._locked=function(){return this._reculock&&D.lockOwnerFor!==this},e.prototype.create=function(e){var t=this;if(!this.mode)return this;var n=this.db.idbdb,r=this.db._state.dbOpenError;if(b(!this.idbtrans),!e&&!n)switch(r&&r.name){case`DatabaseClosedError`:throw new T.DatabaseClosed(r);case`MissingAPIError`:throw new T.MissingAPI(r.message,r);default:throw new T.OpenFailed(r)}if(!this.active)throw new T.TransactionInactive;return b(this._completion._state===null),e=this.idbtrans=e||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):n.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),e.onerror=N(function(n){su(n),t._reject(e.error)}),e.onabort=N(function(n){su(n),t.active&&t._reject(new T.Abort(e.error)),t.active=!1,t.on(`abort`).fire(n)}),e.oncomplete=N(function(){t.active=!1,t._resolve(),`mutatedParts`in e&&lu.storagemutated.fire(e.mutatedParts)}),this},e.prototype._promise=function(e,t,n){var r=this;if(e===`readwrite`&&this.mode!==`readwrite`)return I(new T.ReadOnly(`Transaction is readonly`));if(!this.active)return I(new T.TransactionInactive);if(this._locked())return new O(function(i,a){r._blockedFuncs.push([function(){r._promise(e,t,n).then(i,a)},D])});if(n)return to(function(){var e=new O(function(e,n){r._lock();var i=t(e,n,r);i&&i.then&&i.then(e,n)});return e.finally(function(){return r._unlock()}),e._lib=!0,e});var i=new O(function(e,n){var i=t(e,n,r);i&&i.then&&i.then(e,n)});return i._lib=!0,i},e.prototype._root=function(){return this.parent?this.parent._root():this},e.prototype.waitFor=function(e){var t=this._root(),n=O.resolve(e);if(t._waitingFor)t._waitingFor=t._waitingFor.then(function(){return n});else{t._waitingFor=n,t._waitingQueue=[];var r=t.idbtrans.objectStore(t.storeNames[0]);(function e(){for(++t._spinCount;t._waitingQueue.length;)t._waitingQueue.shift()();t._waitingFor&&(r.get(-1/0).onsuccess=e)})()}var i=t._waitingFor;return new O(function(e,r){n.then(function(n){return t._waitingQueue.push(N(e.bind(null,n)))},function(e){return t._waitingQueue.push(N(r.bind(null,e)))}).finally(function(){t._waitingFor===i&&(t._waitingFor=null)})})},e.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new T.Abort))},e.prototype.table=function(e){var t=this._memoizedTables||={};if(u(t,e))return t[e];var n=this.schema[e];if(!n)throw new T.NotFound(`Table `+e+` not part of transaction`);var r=new this.db.Table(e,n,this);return r.core=this.db.core.table(e),t[e]=r,r},e}();function du(e){return dc(uu.prototype,function(t,n,r,i,a){var o=this;t!==`readonly`&&n.forEach(function(e){var t=r[e]?.yProps;t&&(n=n.concat(t.map(function(e){return e.updatesTable})))}),this.db=e,this.mode=t,this.storeNames=n,this.schema=r,this.chromeTransactionDurability=i,this.idbtrans=null,this.on=uc(this,`complete`,`error`,`abort`),this.parent=a||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new O(function(e,t){o._resolve=e,o._reject=t}),this._completion.then(function(){o.active=!1,o.on.complete.fire()},function(e){var t=o.active;return o.active=!1,o.on.error.fire(e),o.parent?o.parent._reject(e):t&&o.idbtrans&&o.idbtrans.abort(),I(e)})})}function ed(e,t,n,r,i,a,o,s){return{name:e,keyPath:t,unique:n,multi:r,auto:i,compound:a,src:(n&&!o?`&`:``)+(r?`*`:``)+(i?`++`:``)+td(t),type:s}}function td(e){return typeof e==`string`?e:e?`[`+[].join.call(e,`+`)+`]`:``}function nd(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:function(e,t){return e.reduce(function(e,n,r){var i=t(n,r);return i&&(e[i[0]]=i[1]),e},{})}(n,function(e){return[e.name,e]})}}function rd(e){return e.length===1?e[0]:e}var H=function(e){try{return e.only([[]]),H=function(){return[[]]},[[]]}catch{return H=function(){return ns},ns}};function id(e){return e==null?function(){}:typeof e==`string`?function(e){return e.split(`.`).length===1?function(t){return t[e]}:function(t){return S(t,e)}}(e):function(t){return S(t,e)}}function ad(e){return[].slice.call(e)}var od=0;function sd(e){return e==null?`:id`:typeof e==`string`?e:`[${e.join(`+`)}]`}function cd(e,t,n){function r(e){if(e.type===3)return null;if(e.type===4)throw Error(`Cannot convert never type to IDBKeyRange`);var n=e.lower,r=e.upper,i=e.lowerOpen,a=e.upperOpen;return n===void 0?r===void 0?null:t.upperBound(r,!!a):r===void 0?t.lowerBound(n,!!i):t.bound(n,r,!!i,!!a)}function i(e){var t=e.name;return{name:t,schema:e,mutate:function(e){var n=e.trans,i=e.type,a=e.keys,o=e.values,s=e.range;return new Promise(function(e,c){e=N(e);var l=n.objectStore(t),u=l.keyPath==null,d=i===`put`||i===`add`;if(!d&&i!==`delete`&&i!==`deleteRange`)throw Error(`Invalid operation type: `+i);var f=(a||o||{length:1}).length;if(a&&o&&a.length!==o.length)throw Error(`Given keys array must have same length as given values array.`);if(f===0)return e({numFailures:0,failures:{},results:[],lastResult:void 0});var p,m=[],h=[],g=0,_=function(e){++g,su(e)};if(i===`deleteRange`){if(s.type===4)return e({numFailures:g,failures:h,results:[],lastResult:void 0});s.type===3?m.push(p=l.clear()):m.push(p=l.delete(r(s)))}else{var v=d?u?[o,a]:[o,null]:[a,null],y=v[0],b=v[1];if(d)for(var x=0;x<f;++x)m.push(p=b&&b[x]!==void 0?l[i](y[x],b[x]):l[i](y[x])),p.onerror=_;else for(var x=0;x<f;++x)m.push(p=l[i](y[x])),p.onerror=_}var S=function(t){var n=t.target.result;m.forEach(function(e,t){return e.error!=null&&(h[t]=e.error)}),e({numFailures:g,failures:h,results:i===`delete`?a:m.map(function(e){return e.result}),lastResult:n})};p.onerror=function(e){_(e),S(e)},p.onsuccess=S})},getMany:function(e){var n=e.trans,r=e.keys;return new Promise(function(e,i){e=N(e);for(var a=n.objectStore(t),o=r.length,s=Array(o),c=0,l=0,u,d=function(t){var n=t.target;s[n._pos]=n.result,++l===c&&e(s)},f=ou(i),p=0;p<o;++p)r[p]!=null&&(u=a.get(r[p]),u._pos=p,u.onsuccess=d,u.onerror=f,++c);c===0&&e(s)})},get:function(e){var n=e.trans,r=e.key;return new Promise(function(e,i){e=N(e);var a=n.objectStore(t).get(r);a.onsuccess=function(t){return e(t.target.result)},a.onerror=ou(i)})},query:function(e,n){return function(i){return new Promise(function(a,o){a=N(a);var s=i.trans,c=i.values,l=i.limit,u=i.query,d=i.direction??`next`,f=l===1/0?void 0:l,p=u.index,m=u.range,h=s.objectStore(t),g=p.isPrimaryKey?h:h.index(p.name),_=r(m);if(l===0)return a({result:[]});if(n){var v={query:_,count:f,direction:d},y=c?g.getAll(v):g.getAllKeys(v);y.onsuccess=function(e){return a({result:e.target.result})},y.onerror=ou(o)}else if(e&&d===`next`){var y=c?g.getAll(_,f):g.getAllKeys(_,f);y.onsuccess=function(e){return a({result:e.target.result})},y.onerror=ou(o)}else{var b=0,x=c||!(`openKeyCursor`in g)?g.openCursor(_,d):g.openKeyCursor(_,d),S=[];x.onsuccess=function(){var e=x.result;if(!e||(S.push(c?e.value:e.primaryKey),++b===l))return a({result:S});e.continue()},x.onerror=ou(o)}})}}(c,l),openCursor:function(e){var n=e.trans,i=e.values,a=e.query,o=e.reverse,s=e.unique;return new Promise(function(e,c){e=N(e);var l=a.index,u=a.range,d=n.objectStore(t),f=l.isPrimaryKey?d:d.index(l.name),p=o?s?`prevunique`:`prev`:s?`nextunique`:`next`,m=i||!(`openKeyCursor`in f)?f.openCursor(r(u),p):f.openKeyCursor(r(u),p);m.onerror=ou(c),m.onsuccess=N(function(t){var r=m.result;if(!r)e(null);else{r.___id=++od,r.done=!1;var i=r.continue.bind(r),a=r.continuePrimaryKey;a&&=a.bind(r);var o=r.advance.bind(r),s=function(){throw Error(`Cursor not started`)},l=function(){throw Error(`Cursor not stopped`)};r.trans=n,r.stop=r.continue=r.continuePrimaryKey=r.advance=s,r.fail=N(c),r.next=function(){var e=this,t=1;return this.start(function(){return t--?e.continue():e.stop()}).then(function(){return e})},r.start=function(e){var t=new Promise(function(e,t){e=N(e),m.onerror=ou(t),r.fail=t,r.stop=function(t){r.stop=r.continue=r.continuePrimaryKey=r.advance=l,e(t)}}),n=function(){if(m.result)try{e()}catch(e){r.fail(e)}else r.done=!0,r.start=function(){throw Error(`Cursor behind last entry`)},r.stop()};return m.onsuccess=N(function(e){m.onsuccess=n,n()}),r.continue=i,r.continuePrimaryKey=a,r.advance=o,n(),t},e(r)}},c)})},count:function(e){var n=e.query,i=e.trans,a=n.index,o=n.range;return new Promise(function(e,n){var s=i.objectStore(t),c=a.isPrimaryKey?s:s.index(a.name),l=r(o),u=l?c.count(l):c.count();u.onsuccess=N(function(t){return e(t.target.result)}),u.onerror=ou(n)})}}}var a=function(e,t){var n=ad(e.objectStoreNames),r=n.length>0?t.objectStore(n[0]):{};return{schema:{name:e.name,tables:n.map(function(e){return t.objectStore(e)}).map(function(e){var t=e.keyPath,n=e.autoIncrement,r=o(t),i=t==null,a={},s={name:e.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:i,compound:r,keyPath:t,autoIncrement:n,unique:!0,extractKey:id(t)},indexes:ad(e.indexNames).map(function(t){return e.index(t)}).map(function(e){var t=e.name,n=e.unique,r=e.multiEntry,i=e.keyPath,s={name:t,compound:o(i),keyPath:i,unique:n,multiEntry:r,extractKey:id(i)};return a[sd(i)]=s,s}),getIndexByKeyPath:function(e){return a[sd(e)]}};return a[`:id`]=s.primaryKey,t!=null&&(a[sd(t)]=s.primaryKey),s})},hasGetAll:n.length>0&&`getAll`in r&&!(typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:`getAllRecords`in r}}(e,n),s=a.schema,c=a.hasGetAll,l=a.hasIdb3Features,u=s.tables.map(function(e){return i(e)}),d={};return u.forEach(function(e){return d[e.name]=e}),{stack:`dbcore`,transaction:e.transaction.bind(e),table:function(e){if(!d[e])throw Error(`Table '${e}' not found`);return d[e]},MIN_KEY:-1/0,MAX_KEY:H(t),schema:s}}function ld(e,t,r,i){var a=r.IDBKeyRange;return r.indexedDB,{dbcore:function(e,t){return t.reduce(function(e,t){var r=t.create;return n(n({},e),r(e))},e)}(cd(t,a,i),e.dbcore)}}function ud(e,t){var n=t.db;e.core=ld(e._middlewares,n,e._deps,t).dbcore,e.tables.forEach(function(t){var n=t.name;e.core.schema.tables.some(function(e){return e.name===n})&&(t.core=e.core.table(n),e[n]instanceof e.Table&&(e[n].core=t.core))})}function dd(e,t,n,r){n.forEach(function(n){var i=r[n];t.forEach(function(t){var r=g(t,n);(!r||`value`in r&&r.value===void 0)&&(t===e.Transaction.prototype||t instanceof e.Transaction?p(t,n,{get:function(){return this.table(n)},set:function(e){f(this,n,{value:e,writable:!0,configurable:!0,enumerable:!0})}}):t[n]=new e.Table(n,i))})})}function ef(e,t){t.forEach(function(t){for(var n in t)t[n]instanceof e.Table&&delete t[n]})}function tf(e,t){return e._cfg.version-t._cfg.version}function nf(e,t,n,r){var i=e._dbSchema;n.objectStoreNames.contains(`$meta`)&&!i.$meta&&(i.$meta=nd(`$meta`,G(``)[0],[]),e._storeNames.push(`$meta`));var o=e._createTransaction(`readwrite`,e._storeNames,i);o.create(n),o._completion.catch(r);var s=o._reject.bind(o),c=D.transless||D;to(function(){if(D.trans=o,D.transless=c,t===0)a(i).forEach(function(e){sf(n,e,i[e].primKey,i[e].indexes)}),ud(e,n),O.follow(function(){return e.on.populate.fire(o)}).catch(s);else return ud(e,n),function(e,t,n){return t.storeNames.includes(`$meta`)?t.table(`$meta`).get(`version`).then(function(e){return e??n}):O.resolve(n)}(e,o,t).then(function(t){return af(e,t,o,n)}).catch(s)})}function rf(e,t){cf(e._dbSchema,t),t.db.version%10==0&&!t.objectStoreNames.contains(`$meta`)&&t.db.createObjectStore(`$meta`).add(Math.ceil(t.db.version/10-1),`version`);var n=uf(e,e.idbdb,t);W(e,e._dbSchema,t);for(var r=of(n,e._dbSchema),i=function(e){if(e.change.length||e.recreate)return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`),{value:void 0};var n=t.objectStore(e.name);e.add.forEach(function(t){tr&&console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`),lf(n,t)})},a=0,o=r.change;a<o.length;a++){var s=i(o[a]);if(typeof s==`object`)return s.value}}function af(e,t,n,r){var i=[],o=e._versions,s=e._dbSchema=uf(e,e.idbdb,r),c=o.filter(function(e){return e._cfg.version>=t});if(c.length===0)return O.resolve();c.forEach(function(o){i.push(function(){var i=s,c=o._cfg.dbschema;W(e,i,r),W(e,c,r),s=e._dbSchema=c;var l=of(i,c);l.add.forEach(function(e){sf(r,e[0],e[1].primKey,e[1].indexes)}),l.change.forEach(function(e){if(e.recreate)throw new T.Upgrade(`Not yet support for changing primary key`);var t=r.objectStore(e.name);e.add.forEach(function(e){return lf(t,e)}),e.change.forEach(function(e){t.deleteIndex(e.name),lf(t,e)}),e.del.forEach(function(e){return t.deleteIndex(e)})});var u=o._cfg.contentUpgrade;if(u&&o._cfg.version>t){ud(e,r),n._memoizedTables={};var d=ee(c);l.del.forEach(function(e){d[e]=i[e]}),ef(e,[e.Transaction.prototype]),dd(e,[e.Transaction.prototype],a(d),d),n.schema=d;var f=rt(u);f&&no();var p,m=O.follow(function(){if((p=u(n))&&f){var e=ro.bind(null,null);p.then(e,e)}});return p&&typeof p.then==`function`?O.resolve(p):m.then(function(){return p})}}),i.push(function(t){(function(e,t){[].slice.call(t.db.objectStoreNames).forEach(function(n){return e[n]==null&&t.db.deleteObjectStore(n)})})(o._cfg.dbschema,t),ef(e,[e.Transaction.prototype]),dd(e,[e.Transaction.prototype],e._storeNames,e._dbSchema),n.schema=e._dbSchema}),i.push(function(t){e.idbdb.objectStoreNames.contains(`$meta`)&&(Math.ceil(e.idbdb.version/10)===o._cfg.version?(e.idbdb.deleteObjectStore(`$meta`),delete e._dbSchema.$meta,e._storeNames=e._storeNames.filter(function(e){return e!==`$meta`})):t.objectStore(`$meta`).put(o._cfg.version,`version`))})});function l(){return i.length?O.resolve(i.shift()(n.idbtrans)).then(l):O.resolve()}return l().then(function(){cf(s,r)})}function of(e,t){var n={del:[],add:[],change:[]},r;for(r in e)t[r]||n.del.push(r);for(r in t){var i=e[r],a=t[r];if(!i)n.add.push([r,a]);else{var o={name:r,def:a,recreate:!1,del:[],add:[],change:[]};if(``+(i.primKey.keyPath||``)!=``+(a.primKey.keyPath||``)||i.primKey.auto!==a.primKey.auto)o.recreate=!0,n.change.push(o);else{var s=i.idxByName,c=a.idxByName,l=void 0;for(l in s)c[l]||o.del.push(l);for(l in c){var u=s[l],d=c[l];u?u.src!==d.src&&o.change.push(d):o.add.push(d)}(o.del.length>0||o.add.length>0||o.change.length>0)&&n.change.push(o)}}}return n}function sf(e,t,n,r){var i=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});return r.forEach(function(e){return lf(i,e)}),i}function cf(e,t){a(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(tr&&console.debug(`Dexie: Creating missing table`,n),sf(t,n,e[n].primKey,e[n].indexes))})}function lf(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function uf(e,t,n){var r={};return v(t.objectStoreNames,0).forEach(function(e){for(var t=n.objectStore(e),i=t.keyPath,a=ed(td(i),i||``,!0,!1,!!t.autoIncrement,i&&typeof i!=`string`,!0),o=[],s=0;s<t.indexNames.length;++s){var c=t.index(t.indexNames[s]);i=c.keyPath;var l=ed(c.name,i,!!c.unique,!!c.multiEntry,!1,i&&typeof i!=`string`,!1);o.push(l)}r[e]=nd(e,a,o)}),r}function U(e,t,n){e.verno=t.version/10;var r=e._dbSchema=uf(e,t,n);e._storeNames=v(t.objectStoreNames,0),dd(e,[e._allTables],a(r),r)}function df(e,t){var n=of(uf(e,e.idbdb,t),e._dbSchema);return!(n.add.length||n.change.some(function(e){return e.add.length||e.change.length}))}function W(e,t,n){for(var r=n.db.objectStoreNames,a=0;a<r.length;++a){var o=r[a],s=n.objectStore(o);e._hasGetAll=`getAll`in s;for(var c=0;c<s.indexNames.length;++c){var l=s.indexNames[c],u=s.index(l).keyPath,d=typeof u==`string`?u:`[`+v(u).join(`+`)+`]`;if(t[o]){var f=t[o].idxByName[d];f&&(f.name=l,delete t[o].idxByName[d],t[o].idxByName[l]=f)}}}typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&i.WorkerGlobalScope&&i instanceof i.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function G(e){return e.split(`,`).map(function(e,t){var n=e.split(`:`),r=n[1]?.trim();e=n[0].trim();var i=e.replace(/([&*]|\+\+)/g,``),a=/^\[/.test(i)?i.match(/^\[(.*)\]$/)[1].split(`+`):i;return ed(i,a||null,/\&/.test(e),/\*/.test(e),/\+\+/.test(e),o(a),t===0,r)})}var ep=function(){function e(){}return e.prototype._createTableSchema=function(e,t,n){return nd(e,t,n)},e.prototype._parseIndexSyntax=function(e){return G(e)},e.prototype._parseStoresSpec=function(e,t){var n=this;a(e).forEach(function(r){if(e[r]!==null){var i=n._parseIndexSyntax(e[r]),a=i.shift();if(!a)throw new T.Schema(`Invalid schema for table `+r+`: `+e[r]);if(a.unique=!0,a.multi)throw new T.Schema(`Primary key cannot be multiEntry*`);i.forEach(function(e){if(e.auto)throw new T.Schema(`Only primary key can be marked as autoIncrement (++)`);if(!e.keyPath)throw new T.Schema(`Index must have a name and cannot be an empty string`)}),t[r]=n._createTableSchema(r,a,i)}})},e.prototype.stores=function(e){var t=this.db;this._cfg.storesSource=this._cfg.storesSource?s(this._cfg.storesSource,e):e;var n=t._versions,r={},i={};return n.forEach(function(e){s(r,e._cfg.storesSource),i=e._cfg.dbschema={},e._parseStoresSpec(r,i)}),t._dbSchema=i,ef(t,[t._allTables,t,t.Transaction.prototype]),dd(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],a(i),i),t._storeNames=a(i),this},e.prototype.upgrade=function(e){return this._cfg.contentUpgrade=er(this._cfg.contentUpgrade||E,e),this},e}(),tp=function(){if(typeof FinalizationRegistry<`u`&&typeof WeakRef<`u`){var e=new Set,t=new FinalizationRegistry(function(t){e.delete(t)}),n=function(){return Array.from(e).map(function(e){return e.deref()}).filter(function(e){return e!==void 0})},r=function(n){var r=new WeakRef(n._novip);if(e.add(r),t.register(n._novip,r,r),e.size>n._options.maxConnections){var i=e.values().next().value;e.delete(i),t.unregister(i)}},i=function(n){if(n)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===n._novip){e.delete(a),t.unregister(a);return}i=r.next()}};return{toArray:n,add:r,remove:i}}var a=[],n=function(){return a},r=function(e){a.push(e._novip)},i=function(e){if(e){var t=a.indexOf(e._novip);t!==-1&&a.splice(t,1)}};return{toArray:n,add:r,remove:i}}();function np(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new sg(ss,{addons:[],indexedDB:e,IDBKeyRange:t})).version(1).stores({dbnames:`name`}),n.table(`dbnames`)}function rp(e){return e&&typeof e.databases==`function`}function K(e){var t=e.indexedDB,n=e.IDBKeyRange;return rp(t)?Promise.resolve(t.databases()).then(function(e){return e.map(function(e){return e.name}).filter(function(e){return e!==ss})}):np(t,n).toCollection().primaryKeys()}function ip(e,t){var n=e.indexedDB,r=e.IDBKeyRange;!rp(n)&&t!==ss&&np(n,r).delete(t).catch(E)}function ap(e){return to(function(){return D.letThrough=!0,e()})}function op(){if(navigator.userAgentData||!/Safari\//.test(navigator.userAgent)||/Chrom(e|ium)\//.test(navigator.userAgent)||!indexedDB.databases)return Promise.resolve();var e;return new Promise(function(t){var n=function(){return indexedDB.databases().finally(t)};e=setInterval(n,100),n()}).finally(function(){return clearInterval(e)})}var sp;function cp(e){return!(`from`in e)}var q=function(e,t){if(this)s(this,arguments.length?{d:1,from:e,to:arguments.length>1?t:e}:{d:0});else{var n=new q;return e&&`d`in e&&s(n,e),n}};d(q.prototype,(sp={add:function(e){return up(this,e),this},addKey:function(e){return lp(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(e){return lp(t,e,e)}),this},hasKey:function(e){var t=em(this).next(e).value;return t&&L(t.from,e)<=0&&L(t.to,e)>=0}},sp[ue]=function(){return em(this)},sp));function lp(e,t,n){var r=L(t,n);if(!isNaN(r)){if(r>0)throw RangeError();if(cp(e))return s(e,{from:t,to:n,d:1});var i=e.l,a=e.r;if(L(n,e.from)<0)return i?lp(i,t,n):e.l={from:t,to:n,d:1,l:null,r:null},tm(e);if(L(t,e.to)>0)return a?lp(a,t,n):e.r={from:t,to:n,d:1,l:null,r:null},tm(e);L(t,e.from)<0&&(e.from=t,e.l=null,e.d=a?a.d+1:1),L(n,e.to)>0&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1);var o=!e.r;i&&!e.l&&up(e,i),a&&o&&up(e,a)}}function up(e,t){function n(e,t){var r=t.from,i=t.to,a=t.l,o=t.r;lp(e,r,i),a&&n(e,a),o&&n(e,o)}cp(t)||n(e,t)}function dp(e,t){var n=em(t),r=n.next();if(r.done)return!1;for(var i=r.value,a=em(e),o=a.next(i.from),s=o.value;!r.done&&!o.done;){if(L(s.from,i.to)<=0&&L(s.to,i.from)>=0)return!0;L(i.from,s.from)<0?i=(r=n.next(s.from)).value:s=(o=a.next(i.from)).value}return!1}function em(e){var t=cp(e)?null:{s:0,n:e};return{next:function(e){for(var n=arguments.length>0;t;)switch(t.s){case 0:if(t.s=1,n)for(;t.n.l&&L(e,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!n||L(e,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function tm(e){var t=(e.r?.d||0)-(e.l?.d||0),r=t>1?`r`:t<-1?`l`:``;if(r){var i=r===`r`?`l`:`r`,a=n({},e),o=e[r];e.from=o.from,e.to=o.to,e[r]=o[r],a[r]=o[i],e[i]=a,a.d=nm(a)}e.d=nm(e)}function nm(e){var t=e.r,n=e.l;return(t?n?Math.max(t.d,n.d):t.d:n?n.d:0)+1}function rm(e,t){return a(t).forEach(function(n){e[n]?up(e[n],t[n]):e[n]=ie(t[n])}),e}function J(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&dp(t[n],e[n])})}var Y={},im={},am=!1;function X(e,t){rm(im,e),am||(am=!0,setTimeout(function(){am=!1;var e=im;im={},Z(e,!1)},0))}function Z(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var r=0,i=Object.values(Y);r<i.length;r++){var a=i[r];om(a,e,n,t)}else for(var o in e){var s=/^idb\:\/\/(.*)\/(.*)\//.exec(o);if(s){var a=Y[`idb://${s[1]}/${s[2]}`];a&&om(a,e,n,t)}}n.forEach(function(e){return e()})}function om(e,t,n,r){for(var i=[],a=0,o=Object.entries(e.queries.query);a<o.length;a++){for(var s=o[a],c=s[0],l=s[1],u=[],d=0,f=l;d<f.length;d++){var p=f[d];J(t,p.obsSet)?p.subscribers.forEach(function(e){return n.add(e)}):r&&u.push(p)}r&&i.push([c,u])}if(r)for(var m=0,h=i;m<h.length;m++){var g=h[m],c=g[0],u=g[1];e.queries.query[c]=u}}function sm(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?I(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var r=t.openCanceller,a=Math.round(e.verno*10),o=!1;function s(){if(t.openCanceller!==r)throw new T.DatabaseClosed(`db.open() was cancelled`)}var c=t.dbReadyResolve,l=null,u=!1,d=function(){return new O(function(r,i){if(s(),!n)throw new T.MissingAPI;var c=e.name,f=t.autoSchema||!a?n.open(c):n.open(c,a);if(!f)throw new T.MissingAPI;f.onerror=ou(i),f.onblocked=N(e._fireOnBlocked),f.onupgradeneeded=N(function(r){if(l=f.transaction,t.autoSchema&&!e._options.allowEmptyDB){f.onerror=su,l.abort(),f.result.close();var a=n.deleteDatabase(c);a.onsuccess=a.onerror=N(function(){i(new T.NoSuchDatabase(`Database ${c} doesnt exist`))})}else{l.onerror=ou(i);var s=r.oldVersion>2**62?0:r.oldVersion;u=s<1,e.idbdb=f.result,o&&rf(e,l),nf(e,s/10,l,i)}},i),f.onsuccess=N(function(){l=null;var n=e.idbdb=f.result,i=v(n.objectStoreNames);if(i.length>0)try{var s=n.transaction(rd(i),`readonly`);if(t.autoSchema)U(e,n,s);else if(W(e,e._dbSchema,s),!df(e,s)&&!o)return console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`),n.close(),a=n.version+1,o=!0,r(d());ud(e,s)}catch{}tp.add(e),n.onversionchange=N(function(n){t.vcFired=!0,e.on(`versionchange`).fire(n)}),n.onclose=N(function(){e.close({disableAutoOpen:!1})}),u&&function(e,t){var n=e.indexedDB,r=e.IDBKeyRange;!rp(n)&&t!==ss&&np(n,r).put({name:t}).catch(E)}(e._deps,c),r()},i)}).catch(function(e){switch(e?.name){case`UnknownError`:if(t.PR1398_maxLoop>0)return t.PR1398_maxLoop--,console.warn(`Dexie: Workaround for Chrome UnknownError on open()`),d();break;case`VersionError`:if(a>0)return a=0,d()}return O.reject(e)})},f=typeof navigator<`u`&&!!n&&n===i.indexedDB;return O.race([r,(f?op():O.resolve()).then(d)]).then(function(){return s(),t.onReadyBeingFired=[],O.resolve(ap(function(){return e.on.ready.fire(e.vip)})).then(function n(){if(t.onReadyBeingFired.length>0){var r=t.onReadyBeingFired.reduce(er,E);return t.onReadyBeingFired=[],O.resolve(ap(function(){return r(e.vip)})).then(n)}})}).finally(function(){t.openCanceller===r&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(n){t.dbOpenError=n;try{l&&l.abort()}catch{}return r===t.openCanceller&&e._close(),I(n)}).finally(function(){t.openComplete=!0,c()}).then(function(){if(u){var t={};e.tables.forEach(function(n){n.schema.indexes.forEach(function(r){r.name&&(t[`idb://${e.name}/${n.name}/${r.name}`]=new q(-1/0,[[[]]]))}),t[`idb://${e.name}/${n.name}/`]=t[`idb://${e.name}/${n.name}/:dels`]=new q(-1/0,[[[]]])}),lu(cu).fire(t),Z(t,!0)}return e})}function cm(e){var t=function(t){return e.next(t)},n=function(t){return e.throw(t)},r=a(t),i=a(n);function a(e){return function(t){var n=e(t),a=n.value;return n.done?a:!a||typeof a.then!=`function`?o(a)?Promise.all(a).then(r,i):r(a):a.then(r,i)}}return a(t)()}function lm(e,t,n){var r=arguments.length;if(r<2)throw new T.InvalidArgument(`Too few arguments`);for(var i=Array(r-1);--r;)i[r-1]=arguments[r];return n=i.pop(),[e,w(i),n]}function um(e,t,n,r,i){return O.resolve().then(function(){var a=D.transless||D,o=e._createTransaction(t,n,e._dbSchema,r);o.explicit=!0;var s={trans:o,transless:a};if(r)o.idbtrans=r.idbtrans;else try{o.create(),o.idbtrans._explicit=!0,e._state.PR1398_maxLoop=3}catch(r){return r.name===en.InvalidState&&e.isOpen()&&--e._state.PR1398_maxLoop>0?(console.warn(`Dexie: Need to reopen db`),e.close({disableAutoOpen:!1}),e.open().then(function(){return um(e,t,n,null,i)})):I(r)}var c=rt(i);c&&no();var l,u=O.follow(function(){if(l=i.call(o,o)){if(c){var e=ro.bind(null,null);l.then(e,e)}else typeof l.next==`function`&&typeof l.throw==`function`&&(l=cm(l))}},s);return(l&&typeof l.then==`function`?O.resolve(l).then(function(e){return o.active?e:I(new T.PrematureCommit(`Transaction committed too early. See http://bit.ly/2kdckMn`))}):u.then(function(){return l})).then(function(e){return r&&o._resolve(),o._completion.then(function(){return e})}).catch(function(e){return o._reject(e),I(e)})})}function dm(e,t,n){for(var r=o(e)?e.slice():[e],i=0;i<n;++i)r.push(t);return r}var eh={stack:`dbcore`,name:`VirtualIndexMiddleware`,level:1,create:function(e){return n(n({},e),{table:function(t){var r=e.table(t),i=r.schema,a=Object.create(null),o=[];function s(e,t,r){var i=sd(e),c=a[i]=a[i]||[],l=e==null?0:typeof e==`string`?1:e.length,u=t>0,d=n(n({},r),{name:u?`${i}(virtual-from:${r.name})`:r.name,lowLevelIndex:r,isVirtual:u,keyTail:t,keyLength:l,extractKey:id(e),unique:!u&&r.unique});return c.push(d),d.isPrimaryKey||o.push(d),l>1&&s(l===2?e[0]:e.slice(0,l-1),t+1,r),c.sort(function(e,t){return e.keyTail-t.keyTail}),d}var c=s(i.primaryKey.keyPath,0,i.primaryKey);a[`:id`]=[c];for(var l=0,u=i.indexes;l<u.length;l++){var d=u[l];s(d.keyPath,0,d)}function f(t,n){return{type:t.type===1?2:t.type,lower:dm(t.lower,t.lowerOpen?e.MAX_KEY:e.MIN_KEY,n),lowerOpen:!0,upper:dm(t.upper,t.upperOpen?e.MIN_KEY:e.MAX_KEY,n),upperOpen:!0}}function p(e){var t=e.query.index;return t.isVirtual?n(n({},e),{query:{index:t.lowLevelIndex,range:f(e.query.range,t.keyTail)}}):e}return n(n({},r),{schema:n(n({},i),{primaryKey:c,indexes:o,getIndexByKeyPath:function(e){var t=a[sd(e)];return t&&t[0]}}),count:function(e){return r.count(p(e))},query:function(e){return r.query(p(e))},openCursor:function(t){var n=t.query.index,i=n.keyTail,a=n.isVirtual,o=n.keyLength;if(!a)return r.openCursor(t);function s(n){return Object.create(n,{continue:{value:function(r){r==null?t.unique?n.continue(n.key.slice(0,o).concat(t.reverse?e.MIN_KEY:e.MAX_KEY,i)):n.continue():n.continue(dm(r,t.reverse?e.MAX_KEY:e.MIN_KEY,i))}},continuePrimaryKey:{value:function(t,r){n.continuePrimaryKey(dm(t,e.MAX_KEY,i),r)}},primaryKey:{get:function(){return n.primaryKey}},key:{get:function(){var e=n.key;return o===1?e[0]:e.slice(0,o)}},value:{get:function(){return n.value}}})}return r.openCursor(p(t)).then(function(e){return e&&s(e)})}})}})}};function th(e,t,n,r){return n||={},r||=``,a(e).forEach(function(i){if(!u(t,i))n[r+i]=void 0;else{var a=e[i],o=t[i];if(typeof a==`object`&&typeof o==`object`&&a&&o){var s=le(a);s===le(o)?s===`Object`?th(a,o,n,r+i+`.`):a!==o&&(n[r+i]=t[i]):n[r+i]=t[i]}else a!==o&&(n[r+i]=t[i])}}),a(t).forEach(function(i){u(e,i)||(n[r+i]=t[i])}),n}function nh(e,t){return t.type===`delete`?t.keys:t.keys||t.values.map(e.extractKey)}var rh={stack:`dbcore`,name:`HooksMiddleware`,level:2,create:function(e){return n(n({},e),{table:function(t){var i=e.table(t),a=i.schema.primaryKey;return n(n({},i),{mutate:function(e){var o=D.trans,s=o.table(t).hook,c=s.deleting,l=s.creating,d=s.updating;switch(e.type){case`add`:if(l.fire===E)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`put`:if(l.fire===E&&d.fire===E)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`delete`:if(c.fire===E)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`deleteRange`:if(c.fire===E)break;return o._promise(`readwrite`,function(){return p(e)},!0)}return i.mutate(e);function f(e){var t=D.trans,o=e.keys||nh(a,e);if(!o)throw Error(`Keys missing`);return(e=e.type===`add`||e.type===`put`?n(n({},e),{keys:o}):n({},e)).type!==`delete`&&(e.values=r([],e.values,!0)),e.keys&&(e.keys=r([],e.keys,!0)),function(e,t,n){return t.type===`add`?Promise.resolve([]):e.getMany({trans:t.trans,keys:n,cache:`immutable`})}(i,e,o).then(function(n){var r=o.map(function(r,i){var o=n[i],s={onerror:null,onsuccess:null};if(e.type===`delete`)c.fire.call(s,r,o,t);else if(e.type===`add`||o===void 0){var f=l.fire.call(s,r,e.values[i],t);r==null&&f!=null&&(r=f,e.keys[i]=r,a.outbound||C(e.values[i],a.keyPath,r))}else{var p=th(o,e.values[i]),m=d.fire.call(s,p,r,o,t);if(m){var h=e.values[i];Object.keys(m).forEach(function(e){u(h,e)?h[e]=m[e]:C(h,e,m[e])})}}return s});return i.mutate(e).then(function(t){for(var i=t.failures,a=t.results,s=t.numFailures,c=t.lastResult,l=0;l<o.length;++l){var u=a?a[l]:o[l],d=r[l];u==null?d.onerror&&d.onerror(i[l]):d.onsuccess&&d.onsuccess(e.type===`put`&&n[l]?e.values[l]:u)}return{failures:i,results:a,numFailures:s,lastResult:c}}).catch(function(e){return r.forEach(function(t){return t.onerror&&t.onerror(e)}),Promise.reject(e)})})}function p(e){return m(e.trans,e.range,1e4)}function m(e,t,r){return i.query({trans:e,values:!1,query:{index:a,range:t},limit:r}).then(function(i){var a=i.result;return f({type:`delete`,keys:a,trans:e}).then(function(i){return i.numFailures>0?Promise.reject(i.failures[0]):a.length<r?{failures:[],numFailures:0,lastResult:void 0}:m(e,n(n({},t),{lower:a[a.length-1],lowerOpen:!0}),r)})})}}})}})}};function ih(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var r=[],i=0,a=0;i<t.keys.length&&a<e.length;++i)L(t.keys[i],e[a])===0&&(r.push(n?oe(t.values[i]):t.values[i]),++a);return r.length===e.length?r:null}catch{return null}}var ah={stack:`dbcore`,level:-1,create:function(e){return{table:function(t){var r=e.table(t);return n(n({},r),{getMany:function(e){if(!e.cache)return r.getMany(e);var t=ih(e.keys,e.trans._cache,e.cache===`clone`);return t?O.resolve(t):r.getMany(e).then(function(t){return e.trans._cache={keys:e.keys,values:e.cache===`clone`?oe(t):t},t})},mutate:function(e){return e.type!==`add`&&(e.trans._cache=null),r.mutate(e)}})}}}};function oh(e,t){return e.trans.mode===`readonly`&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!==`disabled`&&!t.schema.primaryKey.outbound}function sh(e,t){switch(e){case`query`:return t.values&&!t.unique;case`get`:case`getMany`:case`count`:case`openCursor`:return!1}}var ch={stack:`dbcore`,level:0,name:`Observability`,create:function(e){var t=e.schema.name,r=new q(e.MIN_KEY,e.MAX_KEY);return n(n({},e),{transaction:function(t,n,r){if(D.subscr&&n!==`readonly`)throw new T.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${D.querier}`);return e.transaction(t,n,r)},table:function(i){var s=e.table(i),c=s.schema,l=c.primaryKey,u=c.indexes,d=l.extractKey,f=l.outbound,p=l.autoIncrement&&u.filter(function(e){return e.compound&&e.keyPath.includes(l.keyPath)}),m=n(n({},s),{mutate:function(n){var a=n.trans,u=n.mutatedParts||={},d=function(e){var n=`idb://${t}/${i}/${e}`;return u[n]||(u[n]=new q)},f=d(``),m=d(`:dels`),h=n.type,g=n.type===`deleteRange`?[n.range]:n.type===`delete`?[n.keys]:n.values.length<50?[nh(l,n).filter(function(e){return e!=null}),n.values]:[],_=g[0],v=g[1],y=n.trans._cache;if(o(_)){f.addKeys(_);var b=h===`delete`||_.length===v.length?ih(_,y):null;b||m.addKeys(_),(b||v)&&lh(d,c,b,v)}else if(_){var x={from:_.lower??e.MIN_KEY,to:_.upper??e.MAX_KEY};m.add(x),f.add(x)}else f.add(r),m.add(r),c.indexes.forEach(function(e){return d(e.name).add(r)});return s.mutate(n).then(function(e){return _&&(n.type===`add`||n.type===`put`)&&(f.addKeys(e.results),p&&p.forEach(function(t){for(var r=n.values.map(function(e){return t.extractKey(e)}),i=t.keyPath.findIndex(function(e){return e===l.keyPath}),a=0,o=e.results.length;a<o;++a)r[a][i]=e.results[a];d(t.name).addKeys(r)})),a.mutatedParts=rm(a.mutatedParts||{},u),e})}}),h=function(t){var n=t.query,r=n.index,i=n.range;return[r,new q(i.lower??e.MIN_KEY,i.upper??e.MAX_KEY)]},g={get:function(e){return[l,new q(e.key)]},getMany:function(e){return[l,new q().addKeys(e.keys)]},count:h,query:h,openCursor:h};return a(g).forEach(function(e){m[e]=function(a){var o=D.subscr,c=!!o,l=oh(D,s)&&sh(e,a)?a.obsSet={}:o;if(c){var u=function(e){var n=`idb://${t}/${i}/${e}`;return l[n]||(l[n]=new q)},p=u(``),m=u(`:dels`),h=g[e](a),_=h[0],v=h[1];if(e===`query`&&_.isPrimaryKey&&!a.values?m.add(v):u(_.name||``).add(v),!_.isPrimaryKey){if(e===`count`)m.add(r);else{var y=e===`query`&&f&&a.values&&s.query(n(n({},a),{values:!1}));return s[e].apply(this,arguments).then(function(t){if(e===`query`){if(f&&a.values)return y.then(function(e){var n=e.result;return p.addKeys(n),t});var n=a.values?t.result.map(d):t.result;a.values?p.addKeys(n):m.addKeys(n)}else if(e===`openCursor`){var r=t,i=a.values;return r&&Object.create(r,{key:{get:function(){return m.addKey(r.primaryKey),r.key}},primaryKey:{get:function(){var e=r.primaryKey;return m.addKey(e),e}},value:{get:function(){return i&&p.addKey(r.primaryKey),r.value}}})}return t})}}}return s[e].apply(this,arguments)}}),m}})}};function lh(e,t,n,r){t.indexes.forEach(function(t){var i=e(t.name||``);function a(e){return e==null?null:t.extractKey(e)}var s=function(e){return t.multiEntry&&o(e)?e.forEach(function(e){return i.addKey(e)}):i.addKey(e)};(n||r).forEach(function(e,t){var i=n&&a(n[t]),o=r&&a(r[t]);L(i,o)!==0&&(i!=null&&s(i),o!=null&&s(o))})})}function uh(e,t,r){if(r.numFailures===0)return t;if(t.type===`deleteRange`)return null;var i=t.keys?t.keys.length:`values`in t&&t.values?t.values.length:1;if(r.numFailures===i)return null;var a=n({},t);return o(a.keys)&&(a.keys=a.keys.filter(function(e,t){return!(t in r.failures)})),`values`in a&&o(a.values)&&(a.values=a.values.filter(function(e,t){return!(t in r.failures)})),a}function dh(e,t){return function(e,t){return t.lower===void 0?!0:t.lowerOpen?L(e,t.lower)>0:L(e,t.lower)>=0}(e,t)&&function(e,t){return t.upper===void 0?!0:t.upperOpen?L(e,t.upper)<0:L(e,t.upper)<=0}(e,t)}function eg(e,t,n,r,i,a){if(!n||n.length===0)return e;var s=t.query.index,c=s.multiEntry,l=t.query.range,u=r.schema.primaryKey.extractKey,d=s.extractKey,f=(s.lowLevelIndex||s).extractKey,p=n.reduce(function(e,n){var r=e,i=[];if(n.type===`add`||n.type===`put`)for(var a=new q,s=n.values.length-1;s>=0;--s){var f=n.values[s],p=u(f);if(!a.hasKey(p)){var m=d(f);(c&&o(m)?m.some(function(e){return dh(e,l)}):dh(m,l))&&(a.addKey(p),i.push(f))}}switch(n.type){case`add`:var h=new q().addKeys(t.values?e.map(function(e){return u(e)}):e);r=e.concat(t.values?i.filter(function(e){var t=u(e);return!h.hasKey(t)&&(h.addKey(t),!0)}):i.map(function(e){return u(e)}).filter(function(e){return!h.hasKey(e)&&(h.addKey(e),!0)}));break;case`put`:var g=new q().addKeys(n.values.map(function(e){return u(e)}));r=e.filter(function(e){return!g.hasKey(t.values?u(e):e)}).concat(t.values?i:i.map(function(e){return u(e)}));break;case`delete`:var _=new q().addKeys(n.keys);r=e.filter(function(e){return!_.hasKey(t.values?u(e):e)});break;case`deleteRange`:var v=n.range;r=e.filter(function(e){return!dh(u(e),v)})}return r},e);if(p===e)return e;var m=function(e,t){return L(f(e),f(t))||L(u(e),u(t))};return p.sort(t.direction===`prev`||t.direction===`prevunique`?function(e,t){return m(t,e)}:m),t.limit&&t.limit<1/0&&(p.length>t.limit?p.length=t.limit:e.length===t.limit&&p.length<t.limit&&(i.dirty=!0)),a?Object.freeze(p):p}function tg(e,t){return L(e.lower,t.lower)===0&&L(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function ng(e,t,n,r){if(e===void 0)return t===void 0?0:-1;if(t===void 0)return 1;var i=L(e,t);if(i===0){if(n&&r)return 0;if(n)return 1;if(r)return-1}return i}function rg(e,t,n,r){if(e===void 0)return t===void 0?0:1;if(t===void 0)return-1;var i=L(e,t);if(i===0){if(n&&r)return 0;if(n)return-1;if(r)return 1}return i}function ig(e,t){return ng(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&rg(e.upper,t.upper,e.upperOpen,t.upperOpen)>=0}function Q(e,t,n,r){var i=Y[`idb://${e}/${t}`];if(!i)return[];var a=i.queries[n];if(!a)return[null,!1,i,null];var o=a[(r.query?r.query.index.name:null)||``];if(!o)return[null,!1,i,null];switch(n){case`query`:var s=r.direction??`next`,c=o.find(function(e){return e.req.limit===r.limit&&e.req.values===r.values&&(e.req.direction??`next`)===s&&tg(e.req.query.range,r.query.range)});return c?[c,!0,i,o]:[o.find(function(e){return(`limit`in e.req?e.req.limit:1/0)>=r.limit&&(e.req.direction??`next`)===s&&(!r.values||e.req.values)&&ig(e.req.query.range,r.query.range)}),!1,i,o];case`count`:var l=o.find(function(e){return tg(e.req.query.range,r.query.range)});return[l,!!l,i,o]}}function $(e,t,n,r){e.subscribers.add(n),r.addEventListener(`abort`,function(){e.subscribers.delete(n),e.subscribers.size===0&&function(e,t){setTimeout(function(){e.subscribers.size===0&&et(t,e)},3e3)}(e,t)})}var ag={stack:`dbcore`,level:0,name:`Cache`,create:function(e){var t=e.schema.name;return n(n({},e),{transaction:function(n,r,i){var a=e.transaction(n,r,i);if(r===`readwrite`){var o=new AbortController,s=o.signal,c=function(i){return function(){if(o.abort(),r===`readwrite`){for(var s=new Set,c=0,l=n;c<l.length;c++){var u=l[c],d=Y[`idb://${t}/${u}`];if(d){var f=e.table(u),p=d.optimisticOps.filter(function(e){return e.trans===a});if(a._explicit&&i&&a.mutatedParts)for(var m=0,h=Object.values(d.queries.query);m<h.length;m++)for(var g=h[m],_=0,v=g.slice();_<v.length;_++){var y=v[_];J(y.obsSet,a.mutatedParts)&&(et(g,y),y.subscribers.forEach(function(e){return s.add(e)}))}else if(p.length>0){d.optimisticOps=d.optimisticOps.filter(function(e){return e.trans!==a});for(var b=0,x=Object.values(d.queries.query);b<x.length;b++)for(var g=x[b],S=0,C=g.slice();S<C.length;S++){var y=C[S];if(y.res!=null&&a.mutatedParts){if(i&&!y.dirty){var ee=Object.isFrozen(y.res),te=eg(y.res,y.req,p,f,y,ee);y.dirty?(et(g,y),y.subscribers.forEach(function(e){return s.add(e)})):te!==y.res&&(y.res=te,y.promise=O.resolve({result:te}))}else y.dirty&&et(g,y),y.subscribers.forEach(function(e){return s.add(e)})}}}}}s.forEach(function(e){return e()})}}};a.addEventListener(`abort`,c(!1),{signal:s}),a.addEventListener(`error`,c(!1),{signal:s}),a.addEventListener(`complete`,c(!0),{signal:s})}return a},table:function(r){var i=e.table(r),a=i.schema.primaryKey;return n(n({},i),{mutate:function(e){var o=D.trans;if(a.outbound||o.db._options.cache===`disabled`||o.explicit||o.idbtrans.mode!==`readwrite`)return i.mutate(e);var s=Y[`idb://${t}/${r}`];if(!s)return i.mutate(e);var c=i.mutate(e);return(e.type===`add`||e.type===`put`)&&(e.values.length>=50||nh(a,e).some(function(e){return e==null}))?c.then(function(t){var r=uh(s,n(n({},e),{values:e.values.map(function(e,r){if(t.failures[r])return e;var i=a.keyPath?.includes(`.`)?oe(e):n({},e);return C(i,a.keyPath,t.results[r]),i})}),t);s.optimisticOps.push(r),queueMicrotask(function(){return e.mutatedParts&&X(e.mutatedParts)})}):(s.optimisticOps.push(e),e.mutatedParts&&X(e.mutatedParts),c.then(function(t){if(t.numFailures>0){et(s.optimisticOps,e);var n=uh(s,e,t);n&&s.optimisticOps.push(n),e.mutatedParts&&X(e.mutatedParts)}}),c.catch(function(){et(s.optimisticOps,e),e.mutatedParts&&X(e.mutatedParts)})),c},query:function(e){if(!oh(D,i)||!sh(`query`,e))return i.query(e);var n=D.trans?.db._options.cache===`immutable`,a=D,o=a.requery,s=a.signal,c=Q(t,r,`query`,e),l=c[0],u=c[1],d=c[2],f=c[3];if(l&&u)l.obsSet=e.obsSet;else{var p=i.query(e).then(function(e){var t=e.result;if(l&&(l.res=t),n){for(var r=0,i=t.length;r<i;++r)Object.freeze(t[r]);Object.freeze(t)}return e}).catch(function(e){return f&&l&&et(f,l),Promise.reject(e)});l={obsSet:e.obsSet,promise:p,subscribers:new Set,type:`query`,req:e,dirty:!1},f?f.push(l):(f=[l],d||=Y[`idb://${t}/${r}`]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}},d.queries.query[e.query.index.name||``]=f)}return $(l,f,o,s),l.promise.then(function(t){var r=eg(t.result,e,d?.optimisticOps,i,l,n);return{result:n?r:oe(r)}})}})}})}};function og(e,t){return new Proxy(e,{get:function(e,n,r){return n===`db`?t:Reflect.get(e,n,r)}})}var sg=function(){function e(t,r){var i=this;this._middlewares={},this.verno=0;var a=e.dependencies;this._options=r=n({addons:e.addons,autoOpen:!0,indexedDB:a.indexedDB,IDBKeyRange:a.IDBKeyRange,cache:`cloned`,maxConnections:os},r),this._deps={indexedDB:r.indexedDB,IDBKeyRange:r.IDBKeyRange};var o=r.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var s={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:E,dbReadyPromise:null,cancelOpen:E,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:r.autoOpen};s.dbReadyPromise=new O(function(e){s.dbReadyResolve=e}),s.openCanceller=new O(function(e,t){s.cancelOpen=t}),this._state=s,this.name=t,this.on=uc(this,`populate`,`blocked`,`versionchange`,`close`,{ready:[er,E]}),this.once=function(e,t){var n=function(){var r=[...arguments];i.on(e).unsubscribe(n),t.apply(i,r)};return i.on(e,n)},this.on.ready.subscribe=y(this.on.ready.subscribe,function(t){return function(n,r){e.vip(function(){var e=i._state;if(e.openComplete)e.dbOpenError||O.resolve().then(n),r&&t(n);else if(e.onReadyBeingFired)e.onReadyBeingFired.push(n),r&&t(n);else{t(n);var a=i;r||t(function e(){a.on.ready.unsubscribe(n),a.on.ready.unsubscribe(e)})}})}}),this.Collection=ll(this),this.Table=el(this),this.Transaction=du(this),this.Version=function(e){return dc(ep.prototype,function(t){this.db=e,this._cfg={version:t,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}(this),this.WhereClause=au(this),this.on(`versionchange`,function(e){e.newVersion>0?console.warn(`Another connection wants to upgrade database '${i.name}'. Closing db now to resume the upgrade.`):console.warn(`Another connection wants to delete database '${i.name}'. Closing db now to resume the delete request.`),i.close({disableAutoOpen:!1})}),this.on(`blocked`,function(e){!e.newVersion||e.newVersion<e.oldVersion?console.warn(`Dexie.delete('${i.name}') was blocked`):console.warn(`Upgrade '${i.name}' blocked by other connection holding version ${e.oldVersion/10}`)}),this._maxKey=H(r.IDBKeyRange),this._createTransaction=function(e,t,n,r){return new i.Transaction(e,t,n,i._options.chromeTransactionDurability,r)},this._fireOnBlocked=function(e){i.on(`blocked`).fire(e),tp.toArray().filter(function(e){return e.name===i.name&&e!==i&&!e._state.vcFired}).map(function(t){return t.on(`versionchange`).fire(e)})},this.use(ah),this.use(ag),this.use(ch),this.use(eh),this.use(rh);var c=new Proxy(this,{get:function(e,t,n){if(t===`_vip`)return!0;if(t===`table`)return function(e){return og(i.table(e),c)};var r=Reflect.get(e,t,n);return r instanceof lc?og(r,c):t===`tables`?r.map(function(e){return og(e,c)}):t===`_createTransaction`?function(){return og(r.apply(this,arguments),c)}:r}});this.vip=c,o.forEach(function(e){return e(i)})}return e.prototype.version=function(e){if(isNaN(e)||e<.1)throw new T.Type(`Given version is not a positive number`);if(e=Math.round(e*10)/10,this.idbdb||this._state.isBeingOpened)throw new T.Schema(`Cannot add version when database is open`);this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(t){return t._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(tf),n.stores({}),this._state.autoSchema=!1,n)},e.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||D.letThrough||this._vip)?e():new O(function(e,n){if(t._state.openComplete)return n(new T.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen){n(new T.DatabaseClosed);return}t.open().catch(E)}t._state.dbReadyPromise.then(e,n)}).then(e)},e.prototype.use=function(e){var t=e.stack,n=e.create,r=e.level,i=e.name;i&&this.unuse({stack:t,name:i});var a=this._middlewares[t]||(this._middlewares[t]=[]);return a.push({stack:t,create:n,level:r??10,name:i}),a.sort(function(e,t){return e.level-t.level}),this},e.prototype.unuse=function(e){var t=e.stack,n=e.name,r=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(e){return r?e.create!==r:n?e.name!==n:!1})),this},e.prototype.open=function(){var e=this;return F(oi,function(){return sm(e)})},e.prototype._close=function(){this.on.close.fire(new CustomEvent(`close`));var e=this._state;if(tp.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new O(function(t){e.dbReadyResolve=t}),e.openCanceller=new O(function(t,n){e.cancelOpen=n}))},e.prototype.close=function(e){var t=(e===void 0?{disableAutoOpen:!0}:e).disableAutoOpen,n=this._state;t?(n.isBeingOpened&&n.cancelOpen(new T.DatabaseClosed),this._close(),n.autoOpen=!1,n.dbOpenError=new T.DatabaseClosed):(this._close(),n.autoOpen=this._options.autoOpen||n.isBeingOpened,n.openComplete=!1,n.dbOpenError=null)},e.prototype.delete=function(e){var t=this;e===void 0&&(e={disableAutoOpen:!0});var n=arguments.length>0&&typeof arguments[0]!=`object`,r=this._state;return new O(function(i,a){var o=function(){t.close(e);var n=t._deps.indexedDB.deleteDatabase(t.name);n.onsuccess=N(function(){ip(t._deps,t.name),i()}),n.onerror=ou(a),n.onblocked=t._fireOnBlocked};if(n)throw new T.InvalidArgument(`Invalid closeOptions argument to db.delete()`);r.isBeingOpened?r.dbReadyPromise.then(o):o()})},e.prototype.backendDB=function(){return this.idbdb},e.prototype.isOpen=function(){return this.idbdb!==null},e.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name===`DatabaseClosedError`},e.prototype.hasFailed=function(){return this._state.dbOpenError!==null},e.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(e.prototype,"tables",{get:function(){var e=this;return a(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),e.prototype.transaction=function(){var e=lm.apply(this,arguments);return this._transaction.apply(this,e)},e.prototype._transaction=function(e,t,n){var r=this,i=D.trans;i&&i.db===this&&e.indexOf(`!`)===-1||(i=null);var a=e.indexOf(`?`)!==-1;e=e.replace(`!`,``).replace(`?`,``);var o,s;try{if(s=t.map(function(e){var t=e instanceof r.Table?e.name:e;if(typeof t!=`string`)throw TypeError(`Invalid table argument to Dexie.transaction(). Only Table or String are allowed`);return t}),e==`r`||e===cs)o=cs;else if(e==`rw`||e==ls)o=ls;else throw new T.InvalidArgument(`Invalid transaction mode: `+e);if(i){if(i.mode===cs&&o===ls){if(a)i=null;else throw new T.SubTransaction(`Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`)}i&&s.forEach(function(e){if(i&&i.storeNames.indexOf(e)===-1){if(a)i=null;else throw new T.SubTransaction(`Table `+e+` not included in parent transaction.`)}}),a&&i&&!i.active&&(i=null)}}catch(e){return i?i._promise(null,function(t,n){n(e)}):I(e)}var c=um.bind(null,this,o,s,i,n);return i?i._promise(o,c,`lock`):D.trans?F(D.transless,function(){return r._whenReady(c)}):this._whenReady(c)},e.prototype.table=function(e){if(!u(this._allTables,e))throw new T.InvalidTable(`Table ${e} does not exist`);return this._allTables[e]},e}(),cg=typeof Symbol<`u`&&`observable`in Symbol?Symbol.observable:`@@observable`,lg=function(){function e(e){this._subscribe=e}return e.prototype.subscribe=function(e,t,n){return this._subscribe(!e||typeof e==`function`?{next:e,error:t,complete:n}:e)},e.prototype[cg]=function(){return this},e}(),ug;try{ug={indexedDB:i.indexedDB||i.mozIndexedDB||i.webkitIndexedDB||i.msIndexedDB,IDBKeyRange:i.IDBKeyRange||i.webkitIDBKeyRange}}catch{ug={indexedDB:null,IDBKeyRange:null}}function dg(e){var t=!1,n,r=new lg(function(r){var i=rt(e);function a(t){var n=ra();try{i&&no();var r=to(e,t);return i&&(r=r.finally(ro)),r}finally{n&&ia()}}var o=!1,s,c={},l={},u={get closed(){return o},unsubscribe:function(){o||(o=!0,s&&s.abort(),d&&lu.storagemutated.unsubscribe(m))}};r.start&&r.start(u);var d=!1,f=function(){return uo(h)};function p(){return J(l,c)}var m=function(e){rm(c,e),p()&&f()},h=function(){if(!o&&ug.indexedDB){c={};var i={};s&&s.abort(),s=new AbortController;var u={subscr:i,signal:s.signal,requery:f,querier:e,trans:null},h=a(u);d||=(lu.storagemutated.subscribe(m),!0),Promise.resolve(h).then(function(e){t=!0,n=e,o||u.signal.aborted||(p()?f():(l=i,p()?f():(c={},uo(function(){return!o&&r.next&&r.next(e)}))))},function(e){o||u.signal.aborted||(t=!1,[`DatabaseClosedError`,`AbortError`].includes(e?.name)||o||uo(function(){o||r.error&&r.error(e)}))})}};return setTimeout(f,0),u});return r.hasValue=function(){return t},r.getValue=function(){return n},r}var e_=sg;d(e_,n(n({},rn),{delete:function(e){return new e_(e,{addons:[]}).delete()},exists:function(e){return new e_(e,{addons:[]}).open().then(function(e){return e.close(),!0}).catch(`NoSuchDatabaseError`,function(){return!1})},getDatabaseNames:function(e){try{return K(e_.dependencies).then(e)}catch{return I(new T.MissingAPI)}},defineClass:function(){return function(e){s(this,e)}},ignoreTransaction:function(e){return D.trans?F(D.transless||oi,e):e()},vip:ap,async:function(e){return function(){try{var t=cm(e.apply(this,arguments));return!t||typeof t.then!=`function`?O.resolve(t):t}catch(e){return I(e)}}},spawn:function(e,t,n){try{var r=cm(e.apply(n,t||[]));return!r||typeof r.then!=`function`?O.resolve(r):r}catch(e){return I(e)}},currentTransaction:{get:function(){return D.trans||null}},waitFor:function(e,t){var n=O.resolve(typeof e==`function`?e_.ignoreTransaction(e):e).timeout(t||6e4);return D.trans?D.trans.waitFor(n):n},Promise:O,debug:{get:function(){return tr},set:function(e){nr(e)}},derive:m,extend:s,props:d,override:y,Events:uc,on:lu,liveQuery:dg,extendObservabilitySet:rm,getByKeyPath:S,setByKeyPath:C,delByKeyPath:function(e,t){typeof t==`string`?C(e,t,void 0):`length`in t&&[].map.call(t,function(t){C(e,t,void 0)})},shallowClone:ee,deepClone:oe,getObjectDiff:th,cmp:L,asap:x,minKey:rs,addons:[],connections:{get:tp.toArray},errnames:en,dependencies:ug,cache:Y,semVer:ts,version:ts.split(`.`).map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/10**(n*2)})})),e_.maxKey=H(e_.dependencies.IDBKeyRange),typeof dispatchEvent<`u`&&typeof addEventListener<`u`&&(lu(cu,function(e){if(!n_){var t=new CustomEvent(V,{detail:e});n_=!0,dispatchEvent(t),n_=!1}}),addEventListener(V,function(e){var t=e.detail;n_||t_(t)}));function t_(e){var t=n_;try{n_=!0,lu.storagemutated.fire(e),Z(e,!0)}finally{n_=t}}var n_=!1,r_,i_=function(){};return typeof BroadcastChannel<`u`&&(i_=function(){r_=new BroadcastChannel(V),r_.onmessage=function(e){return e.data&&t_(e.data)}},i_(),typeof r_.unref==`function`&&r_.unref(),lu(cu,function(e){n_||r_.postMessage(e)})),typeof addEventListener<`u`&&(addEventListener(`pagehide`,function(e){if(!sg.disableBfCache&&e.persisted){tr&&console.debug(`Dexie: handling persisted pagehide`),r_?.close();for(var t=0,n=tp.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener(`pageshow`,function(e){!sg.disableBfCache&&e.persisted&&(tr&&console.debug(`Dexie: handling persisted pageshow`),i_(),t_({all:new q(-1/0,[[]])}))})),O.rejectionMapper=function(e,t){if(!e||e instanceof ct||e instanceof TypeError||e instanceof SyntaxError||!e.name||!nn[e.name])return e;var n=new nn[e.name](t||e.message,e);return`stack`in e&&p(n,`stack`,{get:function(){return this.inner.stack}}),n},nr(tr),n(sg,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:os,Dexie:sg,Entity:tc,PropModification:sc,RangeSet:q,add:function(e){return new sc({add:e})},cmp:L,default:sg,liveQuery:dg,mergeRanges:up,rangesOverlap:dp,remove:function(e){return new sc({remove:e})},replacePrefix:function(e,t){return new sc({replacePrefix:[e,t]})}}),{default:sg}),sg}))}))(),1),ca=Symbol.for(`Dexie`),la=globalThis[ca]||(globalThis[ca]=P.default);if(P.default.semVer!==la.semVer)throw Error(`Two different versions of Dexie loaded in the same app: ${P.default.semVer} and ${la.semVer}`);var{liveQuery:ua,mergeRanges:da,rangesOverlap:eo,RangeSet:to,cmp:no,Entity:ro,PropModification:io,replacePrefix:ao,add:oo,remove:so,DexieYProvider:co}=la,F=new class extends la{callScripts;whatsappTemplates;crossSellMatrix;objections;alignmentSessions;logisticsProtocols;activeFollowUps;comboSyncConfig;callLogs;constructor(){super(`az-playbook-db`),this.version(1).stores({callScripts:`id, category, isFavorite`,whatsappTemplates:`id, category, usageCount`,crossSellMatrix:`id, category, *keywords`,objections:`id, category, *keywords`,alignmentSessions:`id, date, shift`,logisticsProtocols:`id, type`,activeFollowUps:`id, type, status, deadlineAt`,comboSyncConfig:`id`,callLogs:`id, date, category, outcome`})}},lo=[{id:`call-1010-elevador`,category:`ROTINA_10_10`,title:`Rotina 10/10 — Sondagem de Elevador (Ativa)`,isFavorite:!0,steps:[{phase:`Abertura`,durationSec:10,text:`Fala {{contato}}, tudo certo? Aqui é {{coordenador}} da {{loja}}. Te pego em 1 minutinho só pra ver o giro de hoje da {{oficina}}.`},{phase:`Gancho`,durationSec:20,text:`Tô fechando a rota do motoboy agora cedo e já deixei nosso estoque de linha leve — freio, suspensão e revisão — pronto pra saída expressa no seu bairro.`},{phase:`Sondagem de Elevador`,durationSec:20,text:`O que já entrou no elevador hoje ou tá agendado pra tarde que ainda falta peça? Se já tiver foto do documento ou chassi, me manda que confirmo aplicação sem erro.`},{phase:`Fechamento`,durationSec:15,text:`Perfeito, {{contato}}! Me manda a placa ou código no WhatsApp que te devolvo o orçamento em menos de 3 minutos. Posso contar com a gente nessa janela?`}],tips:[`Ligue preferencialmente entre 08h15–09h30 (abertura do elevador) ou 13h30–15h00 (virada da tarde).`,`Não pergunte "tá precisando de algo?" — pergunte "o que entrou no elevador hoje?".`,`Se o cliente pedir retorno, já crave horário e crie alerta no Radar de SLAs.`]},{id:`call-1010-reposicao`,category:`ROTINA_10_10`,title:`Rotina 10/10 — Reposição de Curva A`,isFavorite:!1,steps:[{phase:`Abertura`,durationSec:10,text:`Bom dia {{contato}}, {{coordenador}} da {{loja}}! Passo rápido pra não travar seu box.`},{phase:`Gancho`,durationSec:20,text:`Como hoje tem saída rápida aí pra região da {{oficina}}, vale repor aquele kit que sempre gira — óleo, filtros, pastilhas ou lâmpadas — sem pagar frete extra depois.`},{phase:`Sondagem de Elevador`,durationSec:20,text:`Qual desses itens de giro rápido tá baixo na prateleira ou saindo mais nessa semana?`},{phase:`Fechamento`,durationSec:15,text:`Separo aqui junto com a rota da manhã? Me diz a quantidade no Zap que já te mando o resumo fechado.`}],tips:[`Use o gancho de "mesmo motoboy" para eliminar objeção de frete e aumentar ticket médio.`,`Tenha em mente 2 marcas de confiança (primeira linha e alternativa homologada).`]},{id:`call-rac-recuperacao`,category:`RAC_COMP_NEGATIVO`,title:`Recuperação RAC — Oficina em Queda / Sumiu`,isFavorite:!0,steps:[{phase:`Abertura`,durationSec:10,text:`Olá {{contato}}, tudo bem? {{coordenador}} da {{loja}}. Notei que faz alguns dias que a {{oficina}} não cota com a gente e quis te ligar pessoalmente.`},{phase:`Gancho`,durationSec:20,text:`Meu compromisso aqui é garantir entrega no prazo e peça certa na primeira vez. Queria saber direto de você: falhamos em preço, prazo ou alguma peça errada na última compra?`},{phase:`Sondagem de Elevador`,durationSec:20,text:`Se eu te colocar na prioridade da rota hoje e acompanhar pessoalmente sua próxima cotação, o que tá parado aí na oficina pra gente testar agora?`},{phase:`Fechamento`,durationSec:15,text:`Me dá uma chance nessa próxima cotação: me chama no Zap com a placa/chassi e eu mesmo garanto o orçamento em até 3 minutos e saída expressa.`}],tips:[`Escute sem se defender! Se houve erro antigo, assuma, agradeça o toque e mostre o ajuste feito.`,`Não ofereça desconto logo na abertura — primeiro descubra o motivo real da queda.`,`Registre o motivo exato nas observações para o AZ-COMMAND.`]},{id:`call-rac-winback`,category:`RAC_COMP_NEGATIVO`,title:`Recuperação RAC — Cotação Perdida Recente`,isFavorite:!1,steps:[{phase:`Abertura`,durationSec:10,text:`Fala {{contato}}, {{coordenador}} da {{loja}}. Vi que te passamos um orçamento recente pra {{oficina}} e não fechamos.`},{phase:`Gancho`,durationSec:20,text:`Não tô ligando pra te pressionar, só pra calibrar nosso atendimento: foi diferença de marca, prazo de entrega ou condição comercial?`},{phase:`Sondagem de Elevador`,durationSec:20,text:`Hoje a gente tá com pronta entrega forte em freio, correia e suspensão. Já tem algum serviço engatilhado pra essa semana onde a gente consegue ser competitivo?`},{phase:`Fechamento`,durationSec:15,text:`Combinado, {{contato}}! Da próxima vez, me avisa se o preço travar que a gente avalia uma alternativa homologada na mesma linha antes de perder o serviço.`}],tips:[`Descobrir se o cliente comparou marca diferente (ex.: primeira linha vs segunda linha) salva muitas vendas.`]},{id:`call-prospeccao`,category:`PROSPECCAO`,title:`Prospecção Nova — Segundo Fornecedor Ágil`,isFavorite:!1,steps:[{phase:`Abertura`,durationSec:10,text:`Bom dia {{contato}}! Sou {{coordenador}}, da {{loja}}. Sei que a correria de oficina é grande, prometo ser objetivo: 40 segundos.`},{phase:`Gancho`,durationSec:20,text:`Atendemos oficinas aqui perto da {{oficina}} com orçamento em até 3 minutos no WhatsApp e confirmação técnica por chassi pra não deixar carro parado no elevador.`},{phase:`Sondagem de Elevador`,durationSec:20,text:`Não quero trocar seu fornecedor principal — quero ser seu plano B mais rápido quando faltar peça ou atrasar entrega. Hoje qual linha mais dá dor de cabeça pra achar rápido?`},{phase:`Fechamento`,durationSec:15,text:`Posso salvar seu WhatsApp pra te mandar nosso contato direto de balcão? Quando pintar uma urgência, faz um teste com a gente sem compromisso.`}],tips:[`Posicionar-se como "plano B mais rápido" reduz resistência imediata de oficinas fiéis.`,`Após a ligação, envie o contato formatado no WhatsApp para gravar seu nome na agenda.`]},{id:`call-pos-venda`,category:`POS_VENDA`,title:`Pós-Venda Rápido — Confirmação de Entrega e Qualidade`,isFavorite:!1,steps:[{phase:`Abertura`,durationSec:10,text:`Fala {{contato}}, {{coordenador}} da {{loja}}! Só passando rapidinho pra saber se a entrega de {{peca}} chegou certinha aí na {{oficina}}.`},{phase:`Gancho`,durationSec:20,text:`A aplicação bateu 100% na montagem? Nosso foco é evitar retrabalho e carro travando elevador.`},{phase:`Sondagem de Elevador`,durationSec:20,text:`Aproveitando que o motoboy roda aí por perto à tarde, precisou complementar algum item desse serviço — junta, fluido, parafuso ou filtro?`},{phase:`Fechamento`,durationSec:15,text:`Show de bola, {{contato}}! Qualquer dúvida técnica ou garantia, é só me chamar direto. Bom trabalho aí no box!`}],tips:[`Ligue 1 a 2 horas após a entrega ou na manhã seguinte em pedidos grandes.`,`Pós-venda gera confiança e quase sempre revela uma peça extra para o mesmo carro.`]}],uo=[{id:`zap-sla-1`,category:`SLA_3MIN`,title:`Trava de SLA — Recebido em < 3 min`,usageCount:0,body:`Fala {{contato}}! Já recebi sua cotação de *{{peca}}* aqui na {{loja}} ✅
Estou validando aplicação OEM e estoque físico agora mesmo. Em até *3 minutos* te mando opções de marca, valor e prazo do motoboy!`},{id:`zap-sla-2`,category:`SLA_3MIN`,title:`Trava de SLA — Fila Curta com Compromisso`,usageCount:0,body:`Oi {{contato}}, bom atendimento por aqui! Seu pedido da {{oficina}} já está na fila prioritária.
Estou checando disponibilidade da peça *{{peca}}* pra te responder certinho em poucos minutos, sem te deixar no escuro.`},{id:`zap-tech-1`,category:`CONFIRMACAO_TECNICA`,title:`Validação Técnica — Zero Erro na 1ª Vez`,usageCount:0,body:`Pra acertarmos *de primeira* e não travar o carro no elevador da {{oficina}}, me confirma esses dados rapidinho, {{contato}}:
• *Ano / Modelo:*
• *Motorização / Válvulas:* (ex: 1.0 8V / 1.6 16V)
• *Sistema:* (com/sem ABS, ar ou direção?)
• *Chassi ou Placa:* (ou foto do doc/peça antiga)

Assim já travo a aplicação exata! 🔧`},{id:`zap-orc-1`,category:`ORCAMENTO`,title:`Orçamento Estruturado — Padrão Balcão B2B`,usageCount:0,body:`*ORÇAMENTO — {{loja}}*
Cliente: {{oficina}} ({{contato}})

• *Peça:* {{peca}}
• *Marca:* {{marca}}
• *Valor:* {{valor}}
• *Prazo Motoboy:* {{prazo}}

Aplicação conferida. Confirmando agora, já libero na próxima saída! 🚀`},{id:`zap-fup-1`,category:`FOLLOWUP_20MIN`,title:`Follow-up 20 min — Janela do Motoboy`,usageCount:0,body:`E aí {{contato}}, conseguiu confirmar com o cliente final o orçamento de *{{peca}}* ({{valor}})?
Nosso próximo motoboy sai rumo à região da {{oficina}} em *{{horario}}*. Se aprovar antes, já encaixo nessa rota sem atraso! 🏍️`},{id:`zap-fup-2`,category:`FOLLOWUP_20MIN`,title:`Follow-up Leve — Reserva de Estoque`,usageCount:0,body:`Fala {{contato}}! Passei só pra avisar que ainda estou segurando a peça *{{peca}}* pra {{oficina}}.
Quer que eu mantenha separada pro serviço de hoje ou libero o estoque?`},{id:`zap-atraso-1`,category:`ATRASO_ENTREGA`,title:`Aviso Proativo — Atraso de Motoboy`,usageCount:0,body:`{{contato}}, estou te avisando *antes* de estourar o prazo pra você não ficar sem posição aí na {{oficina}}: nosso motoboy pegou trânsito/imprevisto na rota anterior.
Novo horário estimado para entrega de *{{peca}}*: *{{prazo}}*.
Qualquer urgência maior no elevador, me avisa agora que aciono alternativa expressa!`},{id:`zap-troca-1`,category:`TROCA_CRISE`,title:`Troca Expressa — Peça Errada / Divergência`,usageCount:0,body:`{{contato}}, peço desculpas pela divergência em *{{peca}}*! Já estou priorizando a solução agora pra não prender seu box.
• Peça correta confirmada e já separada no balcão.
• Estou despachando o motoboy em *troca simultânea* (leva a certa e recolhe a errada na mesma viagem).
• Previsão de chegada: *{{prazo}}*.
Estou acompanhando pessoalmente até você me confirmar o OK na montagem!`},{id:`zap-camp-1`,category:`CAMPANHA`,title:`Campanha Giro Rápido — Rota da Manhã`,usageCount:0,body:`Bom dia {{contato}}! Tudo certo na {{oficina}}?
Hoje estamos com saída expressa e condição especial na linha de *Revisão e Freio* (pastilhas, discos, óleo e filtros) com garantia de procedência.
Tem carro entrando no elevador hoje? Manda a placa que respondo em até 3 min! ⚡`},{id:`zap-camp-2`,category:`CAMPANHA`,title:`Reativação RAC — Check-in Direto`,usageCount:0,body:`Fala {{contato}}, aqui é {{coordenador}} da {{loja}}! Faz uns dias que não te vejo cotando com a gente.
Estamos com estoque reforçado e atendimento rápido por chassi/placa. Me manda a próxima cotação da {{oficina}} pra gente mostrar agilidade na entrega!`}],I=[{id:`cs-pastilha-freio`,mainPart:`Pastilha de Freio`,category:`FREIO`,keywords:[`freio`,`pastilha`,`lona`,`chiado`,`disco`,`frenagem`],relatedItems:[`Disco de Freio`,`Sensor de Desgaste`,`Fluido de Freio DOT4`,`Lubrificante/Graxa de Guia`,`Kit Reparo da Pinça`],technicalReason:`Disco vitrificado ou empenado destrói a pastilha nova em semanas e gera chiado/vibração; fluido velho perde ponto de ebulição e compromete garantia e segurança.`,pitchPhrase:`Como vai trocar a pastilha, já confere disco e fluido DOT4 — evita chiado, retorno em garantia e o carro já sai com frenagem 100%. Quer incluir no mesmo motoboy?`},{id:`cs-correia-dentada`,mainPart:`Kit Correia Dentada`,category:`MOTOR`,keywords:[`correia`,`dentada`,`tensor`,`bomba agua`,`sincronismo`,`motor`],relatedItems:[`Bomba D'água`,`Correia Poly-V (Acessórios)`,`Tensor da Poly-V`,`Aditivo de Radiador`,`Retentores de Comando/Virabrequim`],technicalReason:`Mão de obra já desmontou toda a frente do motor. Se a bomba d'água vazar ou a Poly-V arrebentar depois, pode contaminar ou pular dente na correia nova — perda total da garantia.`,pitchPhrase:`Como já vai abrir o sincronismo, a recomendação técnica é levar bomba d'água, Poly-V e aditivo junto — aproveita a mesma mão de obra e blinda o motor contra retorno.`},{id:`cs-amortecedor`,mainPart:`Amortecedor`,category:`SUSPENSAO`,keywords:[`amortecedor`,`suspensao`,`coxim`,`batente`,`coifa`,`mola`,`torre`],relatedItems:[`Kit Batente e Coifa`,`Coxim do Amortecedor com Rolamento`,`Bieleta`,`Parafusos de Fixação`],technicalReason:`Fabricantes invalidam a garantia do amortecedor novo se montado com batente, coifa ou coxim ressecado/estourado, pois poeira e impacto danificam haste e retentor.`,pitchPhrase:`Pra garantir a cobertura total do fabricante no amortecedor, precisa trocar kit batente/coifa e coxim junto. Já separo o kit completo pra não travar o alinhamento?`},{id:`cs-oleo-motor`,mainPart:`Óleo do Motor`,category:`REVISAO`,keywords:[`oleo`,`lubrificante`,`filtro`,`revisao`,`troca de oleo`,`5w30`,`5w40`,`0w20`],relatedItems:[`Filtro de Óleo`,`Filtro de Ar do Motor`,`Filtro de Combustível`,`Filtro de Cabine (Ar-Condicionado)`,`Anel de Vedação do Bujão`],technicalReason:`Óleo novo com filtro velho contamina imediatamente o lubrificante e reduz a vida útil; trocar o anel do bujão evita vazamento pós-revisão.`,pitchPhrase:`Junto do óleo já fecho o combo dos 4 filtros + anel do bujão com saída única? Aumenta a qualidade da revisão aí na oficina e fecha o serviço completo.`},{id:`cs-bateria`,mainPart:`Bateria Automotiva`,category:`ELETRICA`,keywords:[`bateria`,`partida`,`eletrica`,`alternador`,`polo`,`terminal`,`amperes`],relatedItems:[`Terminal/Conector de Bateria`,`Cabo Terra / Negativo`,`Spray Limpa Contato`,`Protetor de Polos / Graxa Dielétrica`,`Regulador de Voltagem (se fuga)`],technicalReason:`Terminal oxidado ou folgado gera mau contato, queda de tensão e sobrecarga no alternador, podendo queimar a bateria nova e anular garantia por sulfatação/carga irregular.`,pitchPhrase:`Vale mandar terminal novo e limpa contato junto da bateria? Elimina mau contato, garante partida forte e protege a garantia.`},{id:`cs-kit-embreagem`,mainPart:`Kit Embreagem`,category:`EMBREAGEM`,keywords:[`embreagem`,`platô`,`plato`,`disco embreagem`,`colar`,`atuador`,`cambio`],relatedItems:[`Atuador Hidráulico / Rolamento`,`Cabo de Embreagem`,`Garfo / Guia do Rolamento`,`Retentor do Volante (Traseiro)`,`Óleo de Câmbio`],technicalReason:`Com o câmbio fora do carro, retentor traseiro ressecado ou atuador cansado vaza direto no disco novo, gerando patinação e perda imediata da garantia.`,pitchPhrase:`Já que vai baixar o câmbio pra embreagem, te mando retentor do volante, atuador/cabo e óleo de câmbio pra ficar zerado sem risco de abrir tudo de novo?`},{id:`cs-velas-cabos`,mainPart:`Velas de Ignição`,category:`MOTOR`,keywords:[`vela`,`ignicao`,`cabo de vela`,`bobina`,`falhando`,`consumo`],relatedItems:[`Jogo de Cabos de Vela`,`Bobina de Ignição`,`Limpa TBI / Corpo de Borboleta`,`Junta da Tampa de Válvulas (se óleo no poço)`],technicalReason:`Vela nova trabalhando com cabo ressecado ou bobina com fuga de centelha queima prematuramente e mantém falha de ignição e consumo elevado.`,pitchPhrase:`Pra resolver a falha de vez e não forçar a bobina, quer conferir os cabos de vela e levar um limpa TBI na mesma entrega?`},{id:`cs-bomba-combustivel`,mainPart:`Bomba de Combustível`,category:`MOTOR`,keywords:[`bomba`,`combustivel`,`refil`,`pre filtro`,`sensor nivel`,`flange`,`tanque`],relatedItems:[`Pré-filtro da Bomba`,`Filtro de Combustível Externo`,`Anel de Vedação da Flange`,`Conector/Chicote Interno`,`Sensor de Nível (Boia)`],technicalReason:`Quase toda queima prematura de bomba nova vem de pré-filtro/filtro saturado ou conector derretido por resistência elétrica — condição obrigatória de garantia.`,pitchPhrase:`Pra não perder a garantia do refil da bomba, é essencial trocar pré-filtro, filtro externo e revisar o conector. Já incluo o kit de montagem completo?`},{id:`cs-radiador-mangueiras`,mainPart:`Radiador / Mangueiras`,category:`ARREFECIMENTO`,keywords:[`radiador`,`mangueira`,`arrefecimento`,`aditivo`,`reservatorio`,`valvula termostatica`,`aquecimento`],relatedItems:[`Aditivo Concentrado + Água Desmineralizada`,`Válvula Termostática`,`Reservatório de Expansão e Tampa`,`Abraçadeiras Novas`,`Sensor de Temperatura`],technicalReason:`Água da torneira causa corrosão e cavitação; tampa sem vedação ou termostática travada gera sobrepressão que estoura o radiador e as mangueiras novas.`,pitchPhrase:`Sistema de arrefecimento trabalha em conjunto: fechando radiador/mangueira, já vai aditivo, água desmineralizada, tampa e válvula termostática pra blindar o motor?`},{id:`cs-pivo-terminal`,mainPart:`Pivô / Terminal de Direção`,category:`SUSPENSAO`,keywords:[`pivo`,`terminal`,`direcao`,`axial`,`bieleta`,`folga`,`alinhamento`,`bandeja`],relatedItems:[`Barra Axial`,`Coifa da Caixa de Direção`,`Bieleta`,`Buchas da Bandeja`,`Porcas Travantes`],technicalReason:`Ao abrir a dianteira para alinhar, qualquer folga residual em axial ou bucha come pneu novo irregularmente e obriga novo alinhamento e retorno à oficina.`,pitchPhrase:`Como o carro já vai pro alinhamento, quer checar barra axial, coifa da caixa e bieletas? Assim o serviço sai firme e o cliente não volta reclamando de barulho.`},{id:`cs-lampadas-farol`,mainPart:`Lâmpadas / Farol`,category:`ELETRICA`,keywords:[`lampada`,`farol`,`h4`,`h7`,`h1`,`lanterna`,`soquete`,`eletrica`,`iluminacao`],relatedItems:[`Par da Lâmpada (trocar os dois lados)`,`Soquete/Conector Cerâmico`,`Fusíveis Lâmina/Mini`,`Palhetas do Limpador`],technicalReason:`Trocar só uma lâmpada causa diferença de tonalidade/foco e a outra costuma queimar logo em seguida; soquete derretido queima o bulbo novo por superaquecimento.`,pitchPhrase:`Te mando o *par* da lâmpada + soquete cerâmico pra igualar o foco e não queimar de novo? Ainda dá pra aproveitar e mandar palheta nova se estiver ressecada.`},{id:`cs-discos-cubo`,mainPart:`Disco de Freio / Cubo de Roda`,category:`FREIO`,keywords:[`disco`,`cubo`,`rolamento`,`roda`,`empenamento`,`vibracao`,`abs`],relatedItems:[`Pastilha de Freio Nova`,`Rolamento de Roda`,`Parafusos/Prisioneiros de Roda`,`Graxa para Rolamento (quando aplicável)`,`Sensor ABS`],technicalReason:`Montar disco novo com pastilha usada marca a pista nova e causa vibração; folga no cubo ou rolamento roncando gera empenamento aparente no pedal.`,pitchPhrase:`Disco/cubo novo pede pastilha zero e checagem do rolamento pra não empenar nem vibrar pedal. Quer que eu orce o pacote de freio completo?`},{id:`cs-junta-cabecote`,mainPart:`Junta do Cabeçote`,category:`MOTOR`,keywords:[`junta`,`cabecote`,`retifica`,`parafuso cabecote`,`agua no oleo`,`motor`],relatedItems:[`Jogo de Parafusos do Cabeçote`,`Kit Retentores de Válvula / Junta Coletor`,`Óleo + Filtro Novos`,`Aditivo + Água Desmineralizada`,`Válvula Termostática`],technicalReason:`Parafusos de cabeçote trabalham com estiramento plástico (uso único) e fluido contaminado após queima precisa ser descartado integralmente na montagem.`,pitchPhrase:`No pacote de cabeçote, já separo os parafusos novos, jogo superior, óleo/filtro e arrefecimento completo pra evitar retorno depois da retífica?`},{id:`cs-alternador-partida`,mainPart:`Alternador / Motor de Partida`,category:`ELETRICA`,keywords:[`alternador`,`motor de partida`,`arranque`,`regulador`,`escova`,`polia`,`roda livre`],relatedItems:[`Correia Poly-V`,`Polia Roda Livre do Alternador`,`Regulador de Voltagem / Porta-escovas`,`Terminais de Carga`,`Bateria (se teste reprovar)`],technicalReason:`Polia roda livre travada ou Poly-V ressecada destrói rolamento do alternador novo e gera ruído na correia em poucos dias.`,pitchPhrase:`Aproveitando que vai mexer no alternador/arranque, já confere a correia Poly-V e a polia roda livre — evita ruído e protege a peça elétrica nova.`}],es=[{id:`obj-preco-1`,category:`PRECO`,triggerPhrase:`No concorrente tá R$ 20 mais barato!`,rootCause:`Comparação pura de etiqueta sem avaliar marca, garantia, prazo de entrega ou risco de peça errada travando o elevador.`,responseScript:`Entendo, {{contato}}! Só pra gente comparar maçã com maçã: é a *mesma marca/linha* e com entrega imediata aí na {{oficina}}? Uma peça que atrasa 2 horas ou vem errada custa bem mais que R$ 20 de elevador parado.`,counterOffer:`Se precisar ajustar no bolso do seu cliente final, tenho opção de segunda linha homologada com garantia e saída no mesmo motoboy — ou mantenho a primeira linha e melhoro o pacote se levar o item complementar.`,keywords:[`caro`,`barato`,`concorrente`,`preco`,`valor`,`diferenca`]},{id:`obj-preco-2`,category:`PRECO`,triggerPhrase:`Achei caro, tá acima do mercado.`,rootCause:`Cliente quer âncora de segurança ou está com cliente final sensível a preço na ponta.`,responseScript:`Justo você conferir, {{contato}}! Nessa peça tô te passando linha homologada com garantia total e confirmação por chassi pra não ter dor de cabeça. Qual é a faixa de orçamento que seu cliente aprovou?`,counterOffer:`Apresente 2 opções: (1) Primeira linha original/OEM e (2) Alternativa homologada de custo menor — devolve o controle da escolha ao mecânico.`,keywords:[`caro`,`acima`,`mercado`,`salgado`,`preco`]},{id:`obj-tempo-1`,category:`TEMPO`,triggerPhrase:`Tô na correria agora, não posso falar.`,rootCause:`Oficina com elevador cheio ou telefone tocando. Insistir no discurso gera rejeição.`,responseScript:`Tranquilo, {{contato}}, zero atraso! Me manda só a placa ou foto do documento no WhatsApp quando respirar — te devolvo o orçamento pronto em até 3 minutos.`,counterOffer:`Combine horário exato de retorno rápido (ex.: "Te chamo no Zap às 13h45?") e crie um alerta no Radar de SLAs.`,keywords:[`correria`,`tempo`,`ocupado`,`depois`,`agora nao`,`pressa`]},{id:`obj-concorrente-1`,category:`CONCORRENTE`,triggerPhrase:`Já tenho fornecedor fixo, compro tudo lá.`,rootCause:`Zona de conforto, crédito/prazo antigo ou relacionamento consolidado — não adianta atacar o concorrente.`,responseScript:`Excelente, parceiro bom tem que valorizar mesmo! Não quero tirar sua conta principal — só quero ser seu *plano B mais rápido* quando faltar estoque ou atrasar entrega na {{oficina}}.`,counterOffer:`Peça apenas um teste sem compromisso numa urgência ou cotação de difícil aplicação por chassi.`,keywords:[`fornecedor`,`fixo`,`fiel`,`ja tenho`,`compro la`,`parceiro`]},{id:`obj-concorrente-2`,category:`CONCORRENTE`,triggerPhrase:`Eles me dão mais prazo no boleto.`,rootCause:`Necessidade de fluxo de caixa na oficina (não necessariamente preço menor).`,responseScript:`Faz total sentido olhar fluxo de caixa, {{contato}}! Em cima do seu giro mensal aqui com a gente, consigo analisar uma faixa de prazo progressiva ou concentrar seus itens de giro num pedido só pra aliviar o caixa.`,counterOffer:`Leve para alinhamento com gerente após confirmar histórico/volume mínimo — nunca prometa prazo sem aprovação.`,keywords:[`prazo`,`boleto`,`cartao`,`pagamento`,`faturar`]},{id:`obj-desconto-1`,category:`DESCONTO`,triggerPhrase:`Faz um descontinho aí pra fechar agora?`,rootCause:`Hábito de negociação do balcão. Dar desconto sem contrapartida corrói margem e desvaloriza o preço.`,responseScript:`{{contato}}, meu preço unitário já tá no limite pra manter pronta entrega e motoboy rápido. O que consigo negociar é no *combo do serviço*!`,counterOffer:`Troque desconto por volume ou venda agregada: "Se levar disco + fluido junto da pastilha, consigo segurar X% no pacote" ou bonifique taxa/prioridade de entrega.`,keywords:[`desconto`,`descontinho`,`abaixa`,`tira`,`margem`,`fechar`]},{id:`obj-desconto-2`,category:`DESCONTO`,triggerPhrase:`Se não baixar mais, vou fechar fora.`,rootCause:`Pressão de fechamento ou blefe para testar piso de margem.`,responseScript:`Quero muito te atender, {{contato}}, mas baixar abaixo da margem compromete a entrega expressa e o suporte de garantia que você usa quando precisa. Vamos conferir se a outra cotação é a mesma marca?`,counterOffer:`Ofereça marca alternativa homologada dentro da faixa desejada ou frete priorizado no combo.`,keywords:[`baixar`,`fechar fora`,`perder`,`desconto`,`margem`]},{id:`obj-peca-errada-1`,category:`PECA_ERRADA`,triggerPhrase:`Vocês mandaram a peça errada e meu carro tá travando o elevador!`,rootCause:`Prejuízo direto de hora/box parado e quebra de confiança. Não discuta de quem foi a culpa durante a crise.`,responseScript:`{{contato}}, te entendo 100% e peço desculpas pelo transtorno! Minha prioridade agora é *liberar seu elevador*: me manda foto da peça antiga/etiqueta que já separo a correta e mando o motoboy em troca simultânea agora.`,counterOffer:`Acione o protocolo de Troca Expressa na aba Logística, dê horário real de chegada e só investigue causa raiz (interno vs pedido) depois do cliente atendido.`,keywords:[`errada`,`erro`,`trocada`,`nao serviu`,`aplicacao`,`elevador`,`garantia`]},{id:`obj-atraso-1`,category:`ATRASO`,triggerPhrase:`Cadê meu motoboy? Tá atrasado!`,rootCause:`Falta de previsibilidade impede o mecânico de responder ao cliente final dele.`,responseScript:`{{contato}}, já estou confirmando a localização exata com nosso motoboy agora e em menos de 2 minutos te retorno com o horário real de chegada na {{oficina}}. Não vou te deixar sem posição!`,counterOffer:`Se passar do SLA crítico, avalie segundo motoboy/Uber Flash para pedido prioritário e registre no fechamento do dia.`,keywords:[`atraso`,`atrasado`,`motoboy`,`cade`,`demora`,`entrega`,`prazo`]},{id:`obj-rac-1`,category:`COMP_NEGATIVO`,triggerPhrase:`Parei de comprar porque da última vez deu problema e ninguém resolveu.`,rootCause:`Quebra de confiança por pós-venda mal conduzido (oficina em RAC / comp negativo).`,responseScript:`Obrigado por falar na lata, {{contato}}! Não vou dar desculpa — se falhamos naquele atendimento, foi erro nosso. Hoje estou acompanhando pessoalmente as contas prioritárias e quero te provar na prática que ajustamos o processo.`,counterOffer:`Convide para uma cotação-teste acompanhada do início ao fim por você (SLA < 3 min + conferência dupla de aplicação + pós-venda).`,keywords:[`problema`,`parei`,`sumiu`,`rac`,`insatisfeito`,`reclamacao`,`negativo`]},{id:`obj-rac-2`,category:`COMP_NEGATIVO`,triggerPhrase:`Meu movimento caiu muito, não tá entrando carro.`,rootCause:`Sazonalidade real ou perda de serviços rápidos — oportunidade de manter relacionamento leve.`,responseScript:`Sei como o mês oscila, {{contato}}. Não precisa forçar compra agora — deixa que te mantenho nos contatos diretos de oferta rápida de giro (óleo, filtros, freio) pra quando pintar orçamento você ganhar margem.`,counterOffer:`Agende próximo toque em 7 dias na Rotina 10/10 e envie campanha útil de giro rápido sem pressão.`,keywords:[`caiu`,`movimento`,`fraco`,`devagar`,`sem carro`,`rac`]},{id:`obj-orc-sumiu`,category:`TEMPO`,triggerPhrase:`Vou ver com o cliente e te retorno (e some).`,rootCause:`Falta de urgência de decisão ou cliente comparando preços em paralelo.`,responseScript:`Fechado, {{contato}}! Já te mando o orçamento bem limpinho pra você só encaminhar se precisar. Nosso próximo motoboy sai em {{horario}} — se aprovar antes, já entra na rota.`,counterOffer:`Crie imediatamente um Follow-up de 20 min no Radar de SLAs com horário da próxima saída do motoboy.`,keywords:[`cliente`,`ver com`,`retorno`,`sumiu`,`followup`,`orcamento`]}],ts=[{id:`log-roteirizacao`,type:`ROTEIRIZACAO`,title:`Checklist de Despacho Sem Erro & Roteirização`,checklistSteps:[`Conferir número da peça (OEM/fabricante) x pedido e etiqueta do cliente.`,`Validar lado (LE/LD), quantidade de peças/jogos e itens agregados no mesmo pacote.`,`Conferir nota/romaneio, forma de pagamento (boleto/pix/dinheiro/maquininha) e troco se aplicável.`,`Embalar itens frágeis (elétrica, vidro, óleo) separando vazamentos e fixando etiqueta visível.`,`Agrupar entregas por corredor/bairro (evitar zigue-zague) respeitando urgências de elevador.`,`Registrar horário de saída do motoboy e criar SLA "Entrega em Rota" no Radar se pedido crítico.`],customerMessageTemplate:`Fala {{contato}}! Seu pedido de *{{peca}}* já passou na conferência técnica e *saiu para entrega* agora com nosso motoboy 🏍️
Previsão de chegada na {{oficina}}: *{{prazo}}*. Qualquer dúvida me chama aqui!`},{id:`log-sla-urgencia`,type:`SLA_URGENCIA`,title:`Protocolo SLA de Urgência (Carro no Elevador)`,checklistSteps:[`Confirmar com o cliente se o carro já está desmontado no elevador (prioridade máxima).`,`Fazer dupla checagem de estoque físico na prateleira ANTES de prometer prazo.`,`Identificar próximo motoboy disponível ou cotar app expresso se a rota demorar > 35 min.`,`Sinalizar pacote com fita/aviso "URGENTE — ELEVADOR".`,`Enviar horário real estimado no WhatsApp e acionar alerta no Radar de SLAs.`],customerMessageTemplate:`{{contato}}, marquei o pedido de *{{peca}}* como *URGÊNCIA DE ELEVADOR* aqui na {{loja}}! Já confirmei no estoque físico e estou priorizando a saída imediata.
Previsão real de entrega: *{{prazo}}*.`},{id:`log-crise-peca-errada`,type:`CRISE_PECA_ERRADA`,title:`Troca Expressa — Peça Errada (Gestão de Crise)`,checklistSteps:[`Acolher o cliente sem culpar ninguém: prioridade absoluta é destravar o elevador.`,`Solicitar foto da peça antiga + etiqueta enviada + chassi/placa para validação dupla.`,`Separar imediatamente a peça correta no balcão e conferir fisicamente (furo, plugue, medida).`,`Despachar motoboy em "Troca Simultânea": entrega a certa e recolhe a errada na mesma viagem.`,`Avisar o coordenador e registrar no Fechamento do Dia (causa raiz: erro de catálogo, separação ou pedido).`,`Fazer pós-venda 30 minutos após entrega confirmando montagem OK.`],customerMessageTemplate:`{{contato}}, peço desculpas pela divergência em *{{peca}}*. Já conferi a peça correta no estoque e despachei *troca expressa simultânea* (o motoboy leva a certa e retira a errada na mesma viagem).
Previsão de chegada na {{oficina}}: *{{prazo}}*. Estou acompanhando pessoalmente!`},{id:`log-atraso-motoboy`,type:`ATRASO_MOTOBOY`,title:`Aviso Proativo de Atraso de Motoboy`,checklistSteps:[`Monitorar saída: se atrasar mais de 10 min da janela prevista, NÃO espere o cliente cobrar.`,`Ligar para o motoboy e obter localização real + novo ETA honesto.`,`Avisar o cliente imediatamente no WhatsApp com novo prazo realista.`,`Se o atraso passar de 25 min em pedido crítico, oferecer alternativa expressa (2º motoboy / Uber Flash).`,`Confirmar chegada efetiva e agradecer a paciência.`],customerMessageTemplate:`{{contato}}, te avisando de forma transparente *antes* de estourar o prazo: nosso motoboy pegou trânsito/imprevisto na rota anterior.
Nova previsão real de *{{peca}}* na {{oficina}}: *{{prazo}}*. Se estiver urgente no elevador, me avisa agora que mando por app expresso!`},{id:`log-reversa`,type:`LOGISTICA_REVERSA`,title:`Logística Reversa — Devolução & Garantia Limpa`,checklistSteps:[`Verificar estado da embalagem original, peça limpa (sem graxa excessiva se devolução) e ausência de marcas de montagem.`,`Confirmar número da NF/romaneio e data da compra dentro do prazo de devolução.`,`Em caso de garantia técnica, preencher ficha de defeito + foto/laudo da oficina.`,`Emitir protocolo de coleta e agendar retirada junto da próxima rota do bairro.`,`Garantir baixa financeira/crédito ao cliente e comunicar conclusão no WhatsApp.`],customerMessageTemplate:`Oi {{contato}}! Registrei sua solicitação de devolução/garantia de *{{peca}}* da {{oficina}}.
Vou coletar junto da próxima rota (*{{prazo}}*). Por favor, deixe a peça na *embalagem original* com a nota/romaneio pra agilizar a baixa/crédito pra você!`}],ns={id:`default`,azCommandUrl:`https://wallacextreme.github.io/az-command/`,defaultCoordinatorName:`Coordenador`,defaultStoreName:`AZ Autopeças B2B`,importedPriorityClients:[{id:`sample-cli-1`,name:`Auto Center São Jorge (Exemplo)`,contactName:`Marcos`,phone:`11999990001`,status:`RAC_INATIVO`,lastPurchaseDate:`2026-11-28`,monthlyAvg:8400,notes:`Exemplo local — substitua importando o JSON do AZ-COMMAND.`},{id:`sample-cli-2`,name:`Oficina Mecânica Progresso (Exemplo)`,contactName:`Ricardo`,phone:`11999990002`,status:`EM_QUEDA`,lastPurchaseDate:`2026-12-10`,monthlyAvg:6200,notes:`Exemplo local — foco em freio e suspensão.`},{id:`sample-cli-3`,name:`Box Turbo Serviços Automotivos (Exemplo)`,contactName:`Aline`,phone:`11999990003`,status:`ATIVO`,lastPurchaseDate:`2026-12-19`,monthlyAvg:9800,notes:`Exemplo local — rotina 10/10 pela manhã.`}]};async function rs(){let[e,t,n,r,i,a]=await Promise.all([F.callScripts.count(),F.whatsappTemplates.count(),F.crossSellMatrix.count(),F.objections.count(),F.logisticsProtocols.count(),F.comboSyncConfig.get(`default`)]),o=[];e===0&&o.push(F.callScripts.bulkPut(lo)),t===0&&o.push(F.whatsappTemplates.bulkPut(uo)),n===0&&o.push(F.crossSellMatrix.bulkPut(I)),r===0&&o.push(F.objections.bulkPut(es)),i===0&&o.push(F.logisticsProtocols.bulkPut(ts)),a||o.push(F.comboSyncConfig.put(ns)),o.length>0&&await Promise.all(o)}async function is(){await F.transaction(`rw`,[F.callScripts,F.whatsappTemplates,F.crossSellMatrix,F.objections,F.logisticsProtocols],async()=>{await Promise.all([F.callScripts.clear(),F.whatsappTemplates.clear(),F.crossSellMatrix.clear(),F.objections.clear(),F.logisticsProtocols.clear()]),await Promise.all([F.callScripts.bulkPut(lo),F.whatsappTemplates.bulkPut(uo),F.crossSellMatrix.bulkPut(I),F.objections.bulkPut(es),F.logisticsProtocols.bulkPut(ts)])})}function as(e){let t=typeof crypto<`u`&&typeof crypto.randomUUID==`function`?crypto.randomUUID().slice(0,8):Math.random().toString(36).slice(2,10);return`${e}-${Date.now().toString(36)}-${t}`}async function os(){return(await F.callScripts.toArray()).sort((e,t)=>Number(t.isFavorite)-Number(e.isFavorite)||e.title.localeCompare(t.title,`pt-BR`))}async function ss(e){await F.callScripts.put(e)}async function cs(e){await F.callScripts.delete(e)}async function ls(){return F.whatsappTemplates.toArray()}async function us(e){await F.whatsappTemplates.put(e)}async function ds(e){await F.whatsappTemplates.delete(e)}async function ec(e){let t=await F.whatsappTemplates.get(e);t&&await F.whatsappTemplates.update(e,{usageCount:t.usageCount+1})}async function tc(){return(await F.crossSellMatrix.toArray()).sort((e,t)=>e.mainPart.localeCompare(t.mainPart,`pt-BR`))}async function L(e){await F.crossSellMatrix.put(e)}async function nc(e){await F.crossSellMatrix.delete(e)}async function rc(){return F.objections.toArray()}async function ic(e){await F.objections.put(e)}async function ac(e){await F.objections.delete(e)}async function oc(){return F.logisticsProtocols.toArray()}async function sc(){return(await F.alignmentSessions.toArray()).sort((e,t)=>t.date.localeCompare(e.date)||t.shift.localeCompare(e.shift))}async function cc(e){await F.alignmentSessions.put(e)}async function lc(e){return(await F.callLogs.where(`date`).equals(e).toArray()).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function uc(e){await F.callLogs.put(e)}async function dc(){return(await F.activeFollowUps.toArray()).filter(e=>e.status!==`CONCLUIDO`).sort((e,t)=>e.deadlineAt-t.deadlineAt)}async function el(){return(await F.activeFollowUps.toArray()).sort((e,t)=>t.createdAt-e.createdAt)}async function tl(e){let t=Date.now(),n=e.durationMinutes??{SLA_WHATSAPP_3MIN:3,FOLLOWUP_ORCAMENTO_20MIN:20,ENTREGA_EM_ROTA:45}[e.type],r={id:as(`sla`),clientName:e.clientName.trim()||`Cliente Balcão`,phone:e.phone.trim(),partSummary:e.partSummary.trim()||`Cotação em andamento`,type:e.type,createdAt:t,deadlineAt:t+n*6e4,status:`PENDENTE`};return await F.activeFollowUps.put(r),r}async function nl(e,t){await F.activeFollowUps.update(e,{status:t})}async function rl(){return await F.comboSyncConfig.get(`default`)||(await F.comboSyncConfig.put(ns),ns)}async function il(e){await F.comboSyncConfig.put({...e,id:`default`})}var al=`az_playbook_alignment_timer_v1`,ol=300,sl=null,cl=[],R={durationSec:10,remainingSec:10,running:!1,startedAt:null},ll=null;function ul(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e,n=t.createOscillator(),r=t.createGain();n.type=`sine`,n.frequency.value=660,r.gain.value=.08,n.connect(r),r.connect(t.destination),n.start(),n.stop(t.currentTime+.18)}catch{}}function dl(){try{let e=localStorage.getItem(al);if(!e)return{remainingSec:ol,running:!1,startedAt:null};let t=JSON.parse(e),n=typeof t.remainingSec==`number`&&Number.isFinite(t.remainingSec)?Math.max(0,t.remainingSec):ol,r=!!t.running&&typeof t.startedAt==`number`;return{remainingSec:n,running:r,startedAt:r?t.startedAt??Date.now():null}}catch{return{remainingSec:ol,running:!1,startedAt:null}}}function z(e){try{localStorage.setItem(al,JSON.stringify(e))}catch{}}function B(){let e=dl();if(!e.running||e.startedAt===null)return e.remainingSec;let t=Math.floor((Date.now()-e.startedAt)/1e3);return Math.max(0,e.remainingSec-t)}function eu(){return dl().running?B()>0:!1}function tu(){let e=B(),t=eu();document.querySelectorAll(`[data-alignment-clock]`).forEach(n=>{n.textContent=ee(e),n.classList.toggle(`text-red-500`,e===0),n.classList.toggle(`text-amber-500`,e>0&&e<=60),n.classList.toggle(`text-emerald-600`,e>60&&t)})}function nu(){R={...R,running:!1,startedAt:null}}function ru(){if(!R.running||R.startedAt===null)return R.remainingSec;let e=Math.floor((Date.now()-R.startedAt)/1e3);return Math.max(0,R.durationSec-e)}async function iu(){return cl=await dc(),au(),cl}function au(){let e=Date.now(),t=new Map;cl.forEach(e=>t.set(e.id,e)),document.querySelectorAll(`[data-sla-countdown]`).forEach(n=>{let r=n.dataset.slaCountdown;if(!r)return;let i=t.get(r);i&&(n.textContent=C(i.deadlineAt-e))}),document.querySelectorAll(`[data-sla-card]`).forEach(n=>{let r=n.dataset.slaCard;if(!r)return;let i=t.get(r);if(!i)return;let a=i.deadlineAt-e,o=a<=0,s=!o&&a<=6e4;n.classList.toggle(`animate-crisis-pulse`,o),n.classList.toggle(`border-red-500`,o),n.classList.toggle(`border-amber-500`,s)})}async function ou(){let e=Date.now(),t=!1;for(let n of cl)n.status===`PENDENTE`&&n.deadlineAt<=e&&(n.status=`ATRASADO`,t=!0,await nl(n.id,`ATRASADO`),ul(),ll?.(n));if(au(),t&&document.querySelectorAll(`[data-sla-status-badge]`).forEach(e=>{let t=e.dataset.slaStatusBadge,n=cl.find(e=>e.id===t);n&&n.status===`ATRASADO`&&(e.textContent=`ATRASADO`,e.className=`inline-flex items-center rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-red-600 dark:text-red-300`)}),dl().running){let e=B();tu(),e===0&&(z({remainingSec:0,running:!1,startedAt:null}),ul())}if(R.running){let e=ru();R.remainingSec=e,R.onTick?.(e),e===0&&(R.running=!1,R.startedAt=null)}}var su=null,cu=null;function V(){su=null}function lu(e){return ne(e).split(/[^a-z0-9]+/).filter(e=>e.length>=2)}function uu(e,t,n){if(Math.abs(e.length-t.length)>n)return n+1;let r=Array(t.length+1),i=Array(t.length+1);for(let e=0;e<=t.length;e+=1)r[e]=e;for(let a=1;a<=e.length;a+=1){i[0]=a;let o=i[0];for(let n=1;n<=t.length;n+=1){let s=e[a-1]===t[n-1]?0:1,c=Math.min(r[n]+1,i[n-1]+1,r[n-1]+s);i[n]=c,c<o&&(o=c)}if(o>n)return n+1;for(let e=0;e<=t.length;e+=1)r[e]=i[e]}return r[t.length]}function du(e,t,n){let r=ne(e.title),i=t.map(ne),a=ne(`${e.title} ${e.subtitle} ${n} ${t.join(` `)}`);return{item:e,titleNorm:r,keywordsNorm:i,bodyNorm:a,tokens:Array.from(new Set(lu(a)))}}async function ed(){return su||(cu||=(async()=>{let[e,t,n,r,i]=await Promise.all([os(),ls(),tc(),rc(),oc()]),a=[];return r.forEach(e=>{a.push(du({id:e.id,type:`objection`,badge:`Objeção • ${e.category}`,title:e.triggerPhrase,subtitle:e.responseScript,copyText:e.responseScript},[...e.keywords,e.category],`${e.rootCause} ${e.counterOffer}`))}),n.forEach(e=>{a.push(du({id:e.id,type:`cross-sell`,badge:`Agregada • ${e.category}`,title:`${e.mainPart} → ${e.relatedItems.slice(0,3).join(`, `)}`,subtitle:e.pitchPhrase,copyText:e.pitchPhrase},[...e.keywords,e.category,...e.relatedItems],e.technicalReason))}),t.forEach(e=>{a.push(du({id:e.id,type:`whatsapp`,badge:`WhatsApp • ${e.category}`,title:e.title,subtitle:e.body.replace(/\n/g,` `),copyText:e.body},[e.category,`whatsapp`,`zap`],e.body))}),e.forEach(e=>{let t=e.steps.map(e=>`${e.phase}: ${e.text}`).join(`
`);a.push(du({id:e.id,type:`call`,badge:`Ligação • ${e.category}`,title:e.title,subtitle:e.steps[0]?.text??``,copyText:t},[e.category,`ligacao`,`10/10`,`1010`,`roteiro`,`script`],`${t} ${e.tips.join(` `)}`))}),i.forEach(e=>{a.push(du({id:e.id,type:`logistics`,badge:`Logística • ${e.type}`,title:e.title,subtitle:e.customerMessageTemplate.replace(/\n/g,` `),copyText:e.customerMessageTemplate},[e.type,`logistica`,`motoboy`,`entrega`,`troca`,`atraso`],e.checklistSteps.join(` `)))}),su=a,cu=null,a})())}async function td(e,t=24){let n=ne(e);if(!n)return[];let r=await ed(),i=lu(n),a=[];for(let e of r){let t=0;if(e.titleNorm.includes(n)&&(t+=100),e.bodyNorm.includes(n)&&(t+=45),e.keywordsNorm.some(e=>e.includes(n)||n.includes(e))&&(t+=70),i.length>0){let n=0;for(let r of i){if(e.titleNorm.includes(r)){t+=30,n+=1;continue}if(e.keywordsNorm.some(e=>e.startsWith(r)||e.includes(r))){t+=24,n+=1;continue}if(e.bodyNorm.includes(r)){t+=14,n+=1;continue}let i=r.length>=7?2:+(r.length>=4);i>0&&e.tokens.some(e=>uu(r,e,i)<=i)&&(t+=10,n+=1)}n===i.length&&i.length>1&&(t+=25)}t>0&&a.push({...e.item,score:t})}return a.sort((e,t)=>t.score-e.score||e.title.localeCompare(t.title,`pt-BR`)),a.slice(0,t)}var nd=`az-ecosystem-v1`,rd=`az-playbook-backup-v1`;function H(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function id(e,t,n=``){for(let n of t){let t=e[n];if(typeof t==`string`&&t.trim())return t.trim();if(typeof t==`number`&&Number.isFinite(t))return String(t)}return n}function ad(e,t){for(let n of t){let t=e[n];if(typeof t==`number`&&Number.isFinite(t))return t;if(typeof t==`string`){let e=Number(t.replace(`,`,`.`));if(Number.isFinite(e))return e}}}function od(e){let t=e.toUpperCase().replace(/[\s-]+/g,`_`);return t.includes(`RAC`)||t.includes(`INATIV`)||t.includes(`SUMIU`)||t.includes(`NEGATIV`)?`RAC_INATIVO`:t.includes(`QUEDA`)||t.includes(`RISCO`)||t.includes(`ALERTA`)?`EM_QUEDA`:t.includes(`PROSP`)||t.includes(`LEAD`)?`PROSPECT`:`ATIVO`}function sd(e){return H(e.payload)&&Array.isArray(e.payload.clients)?e.payload.clients:H(e.data)&&Array.isArray(e.data.clients)?e.data.clients:H(e.tables)&&Array.isArray(e.tables.clients)?e.tables.clients:Array.isArray(e.clients)?e.clients:null}function cd(e){let t=(H(e.payload)?e.payload:e).todayTargets;if(!H(t))return;let n=ad(t,[`dailyRevenueGoal`]),r=ad(t,[`dailyRevenueSoFar`]),i=ad(t,[`callsDoneToday`]);if(n===void 0&&r===void 0&&i===void 0)return;let a=typeof e.exportedAt==`string`&&e.exportedAt.length>=10?e.exportedAt.slice(0,10):void 0;return{dailyRevenueGoal:n??0,dailyRevenueSoFar:r??0,callsDoneToday:i??0,syncedDate:a}}var ld={RAC_INATIVO:0,EM_QUEDA:1,PROSPECT:2,ATIVO:3};function ud(e){let t;try{t=JSON.parse(e)}catch{throw Error(`JSON inválido. Verifique se o arquivo exportado do AZ-COMMAND está íntegro.`)}if(!H(t))throw Error(`Formato não reconhecido: esperado um objeto JSON.`);let n=sd(t);if(!n)throw Error(`Lista "clients" não encontrada no arquivo (esperado em payload.clients, data.clients, tables.clients ou clients).`);let r=[];if(n.forEach((e,t)=>{if(!H(e))return;let n=id(e,[`name`,`oficina`,`razaoSocial`,`fantasyName`,`nomeFantasia`,`nome`]);if(!n)return;let i=id(e,[`contactName`,`contato`,`buyerName`,`responsavel`],`Responsável`),a=id(e,[`phoneWhatsApp`,`phone`,`telefone`,`whatsapp`,`celular`]),o=od(id(e,[`status`,`classification`,`situacao`,`racStatus`],`ATIVO`)),s=id(e,[`id`,`code`,`codigo`],`cmd-${t+1}`),c=id(e,[`region`,`regiao`,`bairro`])||void 0,l=function(e){let t=e.toUpperCase().trim();if(t===`A`||t===`B`||t===`C`)return t}(id(e,[`tier`,`curva`])),u=ad(e,[`monthlyGoal`,`metaMensal`]),d=ad(e,[`lastMonthRevenue`]),f=ad(e,[`currentMonthRevenue`]),p=ad(e,[`compDeltaPct`]),m=id(e,[`lastPurchaseDate`,`ultimaCompra`,`lastOrderDate`])||void 0,h=ad(e,[`monthlyAvg`,`mediaMensal`,`avgMonthly`,`ticketMedio`])??d,g=id(e,[`notes`,`observacoes`,`obs`])||void 0;r.push({id:s,name:n,contactName:i,phone:a,status:o,region:c,tier:l,monthlyGoal:u,lastMonthRevenue:d,currentMonthRevenue:f,compDeltaPct:p,lastPurchaseDate:m,monthlyAvg:h,notes:g})}),r.length===0)throw Error(`Nenhuma oficina válida encontrada dentro da lista "clients".`);r.sort((e,t)=>ld[e.status]-ld[t.status]||e.name.localeCompare(t.name,`pt-BR`));let i=typeof t.schema==`string`?t.schema:nd;return{clients:r,todayTargets:cd(t),emQuedaCount:r.filter(e=>e.status===`EM_QUEDA`).length,racInativoCount:r.filter(e=>e.status===`RAC_INATIVO`).length,sourceSchema:i}}var dd={ROTINA_10_10:`ROTINA_10_10`,RAC_COMP_NEGATIVO:`RAC_RECUPERACAO`,PROSPECCAO:`PROSPECCAO`,POS_VENDA:`POS_VENDA`},ef={ORCAMENTO_ABERTO:`ORCAMENTO_GERADO`,PEDIDO_FECHADO:`VENDA_FECHADA`,RECUPERADO_RAC:`ORCAMENTO_GERADO`,SEM_DEMANDA_HOJE:`SEM_DEMANDA_HOJE`,RETORNAR:`REAGENDADO`,NAO_ATENDEU:`NAO_ATENDEU`};function tf(e){return{...e.clientId&&e.clientId.trim()?{clientId:e.clientId}:{},clientName:e.clientName,date:e.createdAt||e.date,type:dd[e.category],outcome:ef[e.outcome],notes:e.notes}}function nf(e){let t=e.metricsSnapshot,n=Math.max(0,Math.round((t.metaDia-t.realizado)*100)/100),r=t.nextDayPriorities.map(e=>e.trim()).filter(Boolean),i=[];t.errorsCount>0&&i.push(`${t.errorsCount} erro(s)/troca(s)`),t.cashChecked||i.push(`caixa pendente de conferência`),t.quotesOpen>0&&i.push(`${t.quotesOpen} orçamento(s) em aberto`);let a=[`Ligações 10/10: ${t.callsDone}/10`,`Orçamentos fechados: ${t.quotesClosed}`,`Venda agregada: ${t.crossSellPct}%`,`SLA entrega: ${t.deliverySlaPct}%`].join(` • `);return{date:e.date,shift:e.shift,revenueSoFar:Math.round(t.realizado*100)/100,gapToGoal:n,priorityClients:r,blockers:i.join(` • `),actionPlan:a}}async function rf(e){let[t,n]=await Promise.all([lc(e),sc()]),r=n.filter(t=>t.date===e);return{schema:nd,source:`AZ-PLAYBOOK`,exportedAt:new Date().toISOString(),payload:{calls:t.map(tf),quotes:[],sales:[],racPlans:[],huddles:r.map(nf)}}}function af(e){let t={...e,id:e.id||as(`call`)};return{schema:nd,source:`AZ-PLAYBOOK`,exportedAt:new Date().toISOString(),payload:{calls:[tf(t)],quotes:[],sales:[],racPlans:[],huddles:[]}}}async function of(){let[e,t,n,r,i,a,o,s,c]=await Promise.all([os(),ls(),tc(),rc(),sc(),oc(),el(),rl(),F.callLogs.toArray()]);return{schema:rd,exportedAt:new Date().toISOString(),data:{callScripts:e,whatsappTemplates:t,crossSellMatrix:n,objections:r,alignmentSessions:i,logisticsProtocols:a,activeFollowUps:o,comboSyncConfig:s,callLogs:c}}}async function sf(e){let t;try{t=JSON.parse(e)}catch{throw Error(`JSON de backup inválido.`)}if(!H(t)||!H(t.data))throw Error(`Arquivo não corresponde a um backup válido do AZ-PLAYBOOK.`);let n=t.data,r=Array.isArray(n.callScripts)?n.callScripts:null,i=Array.isArray(n.whatsappTemplates)?n.whatsappTemplates:null,a=Array.isArray(n.crossSellMatrix)?n.crossSellMatrix:null,o=Array.isArray(n.objections)?n.objections:null,s=Array.isArray(n.alignmentSessions)?n.alignmentSessions:null,c=Array.isArray(n.logisticsProtocols)?n.logisticsProtocols:null,l=Array.isArray(n.activeFollowUps)?n.activeFollowUps:null,u=Array.isArray(n.callLogs)?n.callLogs:null,d=H(n.comboSyncConfig)?n.comboSyncConfig:null,f=0;return await F.transaction(`rw`,[F.callScripts,F.whatsappTemplates,F.crossSellMatrix,F.objections,F.alignmentSessions,F.logisticsProtocols,F.activeFollowUps,F.comboSyncConfig,F.callLogs],async()=>{r&&(await F.callScripts.clear(),await F.callScripts.bulkPut(r),f+=r.length),i&&(await F.whatsappTemplates.clear(),await F.whatsappTemplates.bulkPut(i),f+=i.length),a&&(await F.crossSellMatrix.clear(),await F.crossSellMatrix.bulkPut(a),f+=a.length),o&&(await F.objections.clear(),await F.objections.bulkPut(o),f+=o.length),s&&(await F.alignmentSessions.clear(),await F.alignmentSessions.bulkPut(s),f+=s.length),c&&(await F.logisticsProtocols.clear(),await F.logisticsProtocols.bulkPut(c),f+=c.length),l&&(await F.activeFollowUps.clear(),await F.activeFollowUps.bulkPut(l),f+=l.length),u&&(await F.callLogs.clear(),await F.callLogs.bulkPut(u),f+=u.length),d&&(await F.comboSyncConfig.put({...d,id:`default`}),f+=1)}),V(),{totalRecords:f}}function cf(e,t){let n=new Blob([JSON.stringify(t,null,2)],{type:`application/json;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=e,document.body.appendChild(i),i.click(),document.body.removeChild(i),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}var lf=/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;function uf(e,t){let n=e.toLowerCase();if(n===`nome`){let e=t.nome||t.contato;return e&&e.trim()?e.trim():void 0}if(n===`contato`){let e=t.contato||t.nome;return e&&e.trim()?e.trim():void 0}let r={oficina:t.oficina,peca:t.peca,marca:t.marca,valor:t.valor,prazo:t.prazo,aplicacao:t.aplicacao,coordenador:t.coordenador,loja:t.loja,horario:t.horario}[n];return r&&r.trim()?r.trim():void 0}function U(e,t){return e.replace(lf,(e,n)=>uf(n,t)??e)}function df(e,t){let n=``,r=0,i=new RegExp(lf.source,`g`),a=i.exec(e);for(;a!==null;){n+=w(e.slice(r,a.index));let o=a[1],s=uf(o,t);n+=s?`<span class="font-semibold text-emerald-700 dark:text-emerald-300">${w(s)}</span>`:`<span class="inline-flex items-center rounded-md bg-orange-500/20 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-orange-700 dark:text-orange-300">{{${w(o)}}}</span>`,r=i.lastIndex,a=i.exec(e)}return(n+=w(e.slice(r))).replace(/\n/g,`<br />`)}async function W(e){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText==`function`)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,`true`),t.style.position=`fixed`,t.style.left=`-9999px`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return document.body.removeChild(t),n}catch{return!1}}function G(e,t){let n=function(e){let t=e.replace(/\D/g,``);return t?t.startsWith(`55`)&&t.length>=12?t:t.length===10||t.length===11?`55${t}`:t:``}(e),r=encodeURIComponent(t);return n?`https://wa.me/${n}?text=${r}`:`https://wa.me/?text=${r}`}function ep(e){let t=[],n=e.storeName.trim()||`AZ Autopeças B2B`;if(t.push(`*ORÇAMENTO — ${n}*`),e.clientName.trim()||e.contactName.trim()){let n=[e.clientName.trim(),e.contactName.trim()?`(${e.contactName.trim()})`:``].filter(Boolean).join(` `);t.push(`Cliente: ${n}`)}return t.push(``),t.push(`• *Peça:* ${e.partName.trim()||`[definir peça]`}`),e.brand.trim()&&t.push(`• *Marca:* ${e.brand.trim()}`),e.applicationConfirmed.trim()&&t.push(`• *Aplicação confirmada:* ${e.applicationConfirmed.trim()}`),t.push(`• *Valor:* ${e.priceValue>0?x(e.priceValue):`[informar valor]`}`),t.push(`• *Prazo motoboy:* ${e.deliveryEta.trim()||`[ex: 40 min na próxima rota]`}`),e.crossSellNotes.length>0&&(t.push(``),t.push(`*Recomendação técnica (protege garantia):*`),e.crossSellNotes.forEach(e=>{t.push(`+ ${e}`)})),t.push(``),t.push(`Confirmando agora, já separo no balcão e libero na próxima saída! 🚀`),t.join(`
`)}var tp=[{id:`mid-meta`,label:`Conferência prévia da meta do dia vs realizado da manhã.`},{id:`mid-1010`,label:`Revisar quantas ligações 10/10 já foram feitas (meta mínima: 5 pela manhã).`},{id:`mid-sla`,label:`Checar SLA de WhatsApp (< 3 min) e orçamentos parados sem follow-up de 20 min.`},{id:`mid-perguntas`,label:`Perguntar a cada vendedor: "Qual maior cotação aberta agora? Onde travou?"`},{id:`mid-motoboy`,label:`Checar com motoboys: rotas atrasadas, retornos ou trocas pendentes.`},{id:`mid-prioridade`,label:`Definir a PRIORIDADE ÚNICA da tarde (1 foco claro para bater a meta).`}],np=[{id:`end-placar`,label:`Fechar placar final do dia (meta x realizado, conversão e venda agregada).`},{id:`end-erros`,label:`Revisar perdas, devoluções e erros de peça (anotar causa raiz sem culpar pessoas).`},{id:`end-caixa`,label:`Conferir caixa comercial, comprovantes PIX/cartão e recebimentos de motoboys.`},{id:`end-logistica`,label:`Dar baixa final em todas as entregas, trocas expressas e garantias em aberto.`},{id:`end-reconhecimento`,label:`Fazer 1 reconhecimento positivo real da equipe (atitude, venda agregada ou agilidade).`},{id:`end-top3`,label:`Definir as 3 primeiras oficinas prioritárias para ligar às 08h15 de amanhã.`}],rp=null,K=`MEIO_DIA`,ip={MEIO_DIA:{},FIM_DIA:{}},ap=new Map;function op(e,t,n,r,i){let a=e===`MEIO_DIA`?`MEIO DO DIA (Virada de Turno)`:`FIM DO DIA (Fechamento)`,o=n.metaDia-n.realizado,s=n.metaDia>0?Math.round(n.realizado/n.metaDia*100):0,c=n.nextDayPriorities.filter(e=>e.trim()),l=[`*ALINHAMENTO ${a} — ${r}*`,`Data: ${y(t)} | Duração: ${ee(i)}`,``,`*Placar Comercial:*`,`• Meta Dia: ${x(n.metaDia)}`,`• Realizado: ${x(n.realizado)} (${s}%)${o>0?` • Falta: ${x(o)}`:` • META BATIDA!`}`,`• Ligações 10/10: ${n.callsDone}/10`,`• Orçamentos: ${n.quotesClosed} fechado(s) / ${n.quotesOpen} aberto(s)`,`• Venda Agregada: ${n.crossSellPct}% | SLA Entrega: ${n.deliverySlaPct}%`,`• Erros/Trocas: ${n.errorsCount} | Caixa Conferido: ${n.cashChecked?`SIM ✅`:`PENDENTE ⚠️`}`];return c.length>0&&(l.push(``),l.push(e===`MEIO_DIA`?`*Prioridade da Tarde:*`:`*Top 3 Oficinas às 08h15 de Amanhã:*`),c.forEach((e,t)=>l.push(`${t+1}. ${e}`))),l.join(`
`)}async function sp(e){rp||=A.routineInitialTab;let t=v(),[n,r,i,a]=await Promise.all([sc(),lc(t),oc(),rl()]);A.comboConfig=a;let o=B(),s=eu(),c=n.find(e=>e.date===t&&e.shift===K)??null,l=c?{...c.checklistState,...ip[K]}:ip[K],u=a.todayTargets?.syncedDate===t?a.todayTargets:void 0,d=c?.metricsSnapshot??{metaDia:u?.dailyRevenueGoal||12e3,realizado:u?.dailyRevenueSoFar||0,callsDone:Math.max(r.length,u?.callsDoneToday??0),quotesOpen:0,quotesClosed:0,crossSellPct:0,deliverySlaPct:95,errorsCount:0,cashChecked:!1,nextDayPriorities:[``,``,``]},f=K===`MEIO_DIA`?tp:np,p=Math.max(0,300-o),m=op(K,t,d,a.defaultStoreName,p);if(e.innerHTML=`
    <div class="space-y-4">
      <!-- Sub Tabs -->
      <div class="grid grid-cols-2 gap-2 rounded-2xl border border-slate-300 bg-white p-1.5 dark:border-[#262D3A] dark:bg-[#161B22]">
        <button
          type="button"
          data-routine-tab="alignment"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${rp===`alignment`?`bg-orange-500 text-white shadow-sm`:`text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1C2330]`}"
        >
          ${O(`ClipboardCheck`,`h-4 w-4`)} Alinhamento 5 min
        </button>
        <button
          type="button"
          data-routine-tab="logistics"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${rp===`logistics`?`bg-orange-500 text-white shadow-sm`:`text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1C2330]`}"
        >
          ${O(`Truck`,`h-4 w-4`)} Logística &amp; Motoboys
        </button>
      </div>

      ${rp===`alignment`?`
      <!-- Persistent 5-Minute Timer -->
      <section class="az-card p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-wider text-orange-500">Cronômetro Objetivo</p>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Alinhamento Diário de 5 Minutos</h1>
          </div>
          <div class="flex items-center gap-2">
            <span data-alignment-clock class="rounded-xl bg-slate-900 px-4 py-2 font-mono text-2xl font-black tabular-nums ${o===0?`text-red-500`:o<=60?`text-amber-500`:s?`text-emerald-400`:`text-white`} dark:bg-[#0B0E13]">
              ${ee(o)}
            </span>
            <button type="button" data-timer-toggle class="az-btn-primary !min-h-[44px] !px-3.5 text-xs">
              ${O(s?`Pause`:`Play`,`h-4 w-4`)} ${s?`Pausar`:`Iniciar`}
            </button>
            <button type="button" data-timer-reset class="az-btn-secondary !min-h-[44px] !px-3" title="Reiniciar 5 min">
              ${O(`RotateCcw`,`h-4 w-4`)}
            </button>
          </div>
        </div>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <button type="button" data-shift="MEIO_DIA" class="min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition ${K===`MEIO_DIA`?`border-orange-500 bg-orange-500/15 text-orange-600 dark:text-orange-300`:`border-slate-300 bg-slate-50 text-slate-600 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300`}">
            Meio do Dia (Virada)
          </button>
          <button type="button" data-shift="FIM_DIA" class="min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition ${K===`FIM_DIA`?`border-orange-500 bg-orange-500/15 text-orange-600 dark:text-orange-300`:`border-slate-300 bg-slate-50 text-slate-600 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300`}">
            Fim do Dia (Fechamento)
          </button>
        </div>
      </section>

      <!-- Checklist -->
      <section class="az-card p-4">
        <h2 class="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Checklist — ${K===`MEIO_DIA`?`Meio do Dia (Virada de Turno)`:`Fim do Dia (Fechamento)`}
        </h2>
        <div class="space-y-2">
          ${f.map(e=>`
              <label class="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm transition hover:border-orange-500 has-[:checked]:border-emerald-500/50 has-[:checked]:bg-emerald-500/10 dark:border-[#2A3342] dark:bg-[#11151C]">
                <input type="checkbox" data-check-id="${e.id}" ${l[e.id]?`checked`:``} class="h-5 w-5 shrink-0 accent-emerald-500" />
                <span class="text-slate-800 dark:text-slate-100">${w(e.label)}</span>
              </label>
            `).join(``)}
        </div>
      </section>

      <!-- Metrics Snapshot & Report Generator -->
      <section class="az-card p-4">
        <h2 class="mb-3 text-sm font-bold text-slate-900 dark:text-white">Placar do Dia &amp; Gerador de Reporte</h2>
        <form data-metrics-form class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Meta Dia (R$)</label>
            <input type="number" step="50" name="metaDia" value="${d.metaDia}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Realizado (R$)</label>
            <input type="number" step="50" name="realizado" value="${d.realizado}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Ligações 10/10</label>
            <input type="number" min="0" name="callsDone" value="${d.callsDone}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Erros / Trocas</label>
            <input type="number" min="0" name="errorsCount" value="${d.errorsCount}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Orç. Abertos</label>
            <input type="number" min="0" name="quotesOpen" value="${d.quotesOpen}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Orç. Fechados</label>
            <input type="number" min="0" name="quotesClosed" value="${d.quotesClosed}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Venda Agreg. (%)</label>
            <input type="number" min="0" max="100" name="crossSellPct" value="${d.crossSellPct}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">SLA Entrega (%)</label>
            <input type="number" min="0" max="100" name="deliverySlaPct" value="${d.deliverySlaPct}" class="az-input" />
          </div>

          <div class="col-span-2 sm:col-span-4">
            <label class="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-[#2A3342] dark:bg-[#11151C] dark:text-slate-200">
              <input type="checkbox" name="cashChecked" ${d.cashChecked?`checked`:``} class="h-4 w-4 accent-emerald-500" />
              Caixa comercial conferido (PIX, cartão, dinheiro e baixa de motoboy)
            </label>
          </div>

          <div class="col-span-2 sm:col-span-4">
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              ${K===`MEIO_DIA`?`Prioridade única da tarde (e apoios)`:`Top 3 Oficinas das 08h15 de amanhã`}
            </label>
            <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input type="text" name="prio0" value="${w(d.nextDayPriorities[0]??``)}" placeholder="1. Ex: Auto Center São Jorge" class="az-input text-xs" />
              <input type="text" name="prio1" value="${w(d.nextDayPriorities[1]??``)}" placeholder="2. Ex: Oficina Progresso" class="az-input text-xs" />
              <input type="text" name="prio2" value="${w(d.nextDayPriorities[2]??``)}" placeholder="3. Ex: Box Turbo" class="az-input text-xs" />
            </div>
          </div>
        </form>

        <div class="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Reporte Automático para o Gerente (WhatsApp)</p>
          <pre data-report-preview class="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-slate-800 dark:text-slate-100">${w(m)}</pre>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" data-save-alignment class="az-btn-primary flex-1 text-xs">
              ${O(`CheckCircle2`,`h-4 w-4`)} Salvar Sessão
            </button>
            <button type="button" data-copy-report class="az-btn-secondary flex-1 text-xs">
              ${O(`Copy`,`h-4 w-4`)} Copiar Reporte
            </button>
            <button type="button" data-export-huddle class="az-btn-secondary text-xs">
              ${O(`Download`,`h-4 w-4`)} JSON
            </button>
          </div>
        </div>
      </section>

      ${n.length>0?`
            <section class="az-card p-4">
              <h2 class="mb-2.5 text-sm font-bold text-slate-900 dark:text-white">Histórico de Alinhamentos (${n.length})</h2>
              <div class="space-y-2">
                ${n.slice(0,6).map(e=>`
                    <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-[#11151C]">
                      <div>
                        <span class="font-bold text-slate-900 dark:text-white">${y(e.date)}</span>
                        <span class="text-slate-500"> • ${e.shift===`MEIO_DIA`?`Meio do Dia`:`Fim do Dia`}</span>
                        <span class="text-emerald-600 dark:text-emerald-400"> • ${x(e.metricsSnapshot.realizado)}</span>
                      </div>
                      <button type="button" data-copy-hist="${w(e.id)}" class="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:text-slate-300">
                        Copiar
                      </button>
                    </div>
                  `).join(``)}
              </div>
            </section>
          `:``}
    `:function(){let e=A.selectedClient,t={contato:e?.contactName||void 0,nome:e?.contactName||void 0,oficina:e?.name||void 0,loja:a.defaultStoreName,prazo:`35 min`};return`
      <section class="grid grid-cols-1 gap-3 lg:grid-cols-2">
        ${i.map(n=>{let r=n.type===`CRISE_PECA_ERRADA`||n.type===`ATRASO_MOTOBOY`,i=ap.get(n.id)??{},a=U(n.customerMessageTemplate,t);return`
              <article class="az-card flex flex-col justify-between gap-3 p-4 ${r?`border-red-500/40`:``}">
                <div class="space-y-2.5">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${r?`bg-red-500/20 text-red-600 dark:text-red-300`:`bg-orange-500/15 text-orange-600 dark:text-orange-300`}">${w(n.type)}</span>
                      <h2 class="mt-1 text-sm font-black text-slate-900 dark:text-white">${w(n.title)}</h2>
                    </div>
                    <button type="button" data-log-reset="${w(n.id)}" class="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-semibold text-slate-500 hover:text-orange-500 dark:border-[#303949] dark:text-slate-400">
                      Zerar
                    </button>
                  </div>

                  <div class="space-y-1.5">
                    ${n.checklistSteps.map((e,t)=>`
                        <label class="flex min-h-[42px] cursor-pointer items-start gap-2.5 rounded-xl bg-slate-50 px-3 py-2 text-xs has-[:checked]:bg-emerald-500/10 dark:bg-[#11151C]">
                          <input type="checkbox" data-log-check="${w(n.id)}:${t}" ${i[t]?`checked`:``} class="mt-0.5 h-4 w-4 shrink-0 accent-emerald-500" />
                          <span class="text-slate-700 dark:text-slate-200">${w(e)}</span>
                        </label>
                      `).join(``)}
                  </div>

                  <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
                    <p class="mb-1 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Mensagem Pronta ao Cliente</p>
                    <p class="text-xs leading-relaxed text-slate-800 dark:text-slate-100">${df(n.customerMessageTemplate,t)}</p>
                  </div>
                </div>

                <div class="flex gap-2">
                  <button type="button" data-log-copy="${w(n.id)}" class="az-btn-secondary flex-1 text-xs">
                    ${O(`Copy`,`h-4 w-4`)} Copiar Aviso
                  </button>
                  <a href="${w(G(e?.phone??``,a))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp text-xs">
                    ${O(`MessageCircle`,`h-4 w-4`)} Zap
                  </a>
                </div>
              </article>
            `}).join(``)}
      </section>
    `}()}
    </div>
  `,e.querySelectorAll(`[data-routine-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{rp=t.dataset.routineTab===`logistics`?`logistics`:`alignment`,A.routineInitialTab=rp,sp(e)})}),rp===`alignment`){let r=e.querySelector(`[data-metrics-form]`),i=e.querySelector(`[data-report-preview]`),o=()=>{if(!r)return d;let e=new FormData(r);return{metaDia:Number(e.get(`metaDia`)??0),realizado:Number(e.get(`realizado`)??0),callsDone:Number(e.get(`callsDone`)??0),quotesOpen:Number(e.get(`quotesOpen`)??0),quotesClosed:Number(e.get(`quotesClosed`)??0),crossSellPct:Number(e.get(`crossSellPct`)??0),deliverySlaPct:Number(e.get(`deliverySlaPct`)??0),errorsCount:Number(e.get(`errorsCount`)??0),cashChecked:e.get(`cashChecked`)===`on`,nextDayPriorities:[String(e.get(`prio0`)??``).trim(),String(e.get(`prio1`)??``).trim(),String(e.get(`prio2`)??``).trim()]}},s=()=>{if(!i)return;let e=Math.max(0,300-B());i.textContent=op(K,t,o(),a.defaultStoreName,e)};r?.addEventListener(`input`,s),r?.addEventListener(`change`,s),e.querySelector(`[data-timer-toggle]`)?.addEventListener(`click`,()=>{eu()?(z({remainingSec:B(),running:!1,startedAt:null}),tu()):function(){let e=B();z({remainingSec:e<=0?ol:e,running:!0,startedAt:Date.now()}),tu()}(),sp(e)}),e.querySelector(`[data-timer-reset]`)?.addEventListener(`click`,()=>{z({remainingSec:ol,running:!1,startedAt:null}),tu(),sp(e)}),e.querySelectorAll(`[data-shift]`).forEach(t=>{t.addEventListener(`click`,()=>{K=t.dataset.shift===`FIM_DIA`?`FIM_DIA`:`MEIO_DIA`,sp(e)})}),e.querySelectorAll(`[data-check-id]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.checkId;t&&(ip[K][t]=e.checked)})});let c=()=>{let e=o(),n=Math.max(0,300-B()),r=op(K,t,e,a.defaultStoreName,n);return{id:`${t}-${K}`,date:t,shift:K,checklistState:{...l},metricsSnapshot:e,generatedReport:r,durationSeconds:n}};e.querySelector(`[data-save-alignment]`)?.addEventListener(`click`,async()=>{await cc(c()),M(`Alinhamento salvo no IndexedDB!`,`success`),sp(e)}),e.querySelector(`[data-copy-report]`)?.addEventListener(`click`,async()=>{let e=await W(c().generatedReport);M(e?`Reporte copiado para WhatsApp!`:`Falha ao copiar.`,e?`success`:`error`)}),e.querySelector(`[data-export-huddle]`)?.addEventListener(`click`,()=>{let e=c();cf(`az-huddle-${e.id}.json`,function(e){return{schema:nd,source:`AZ-PLAYBOOK`,exportedAt:new Date().toISOString(),payload:{calls:[],quotes:[],sales:[],racPlans:[],huddles:[nf(e)]}}}(e)),M(`Snapshot dailyHuddles (az-ecosystem-v1) exportado!`,`success`)}),e.querySelectorAll(`[data-copy-hist]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=n.find(t=>t.id===e.dataset.copyHist);if(!t)return;let r=await W(t.generatedReport);M(r?`Reporte histórico copiado!`:`Falha ao copiar.`,r?`success`:`error`)})})}else e.querySelectorAll(`[data-log-check]`).forEach(e=>{e.addEventListener(`change`,()=>{let[t,n]=(e.dataset.logCheck??``).split(`:`);if(!t)return;let r=Number(n),i=ap.get(t)??{};i[r]=e.checked,ap.set(t,i)})}),e.querySelectorAll(`[data-log-reset]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.logReset;n&&ap.delete(n),M(`Checklist reiniciado para novo despacho.`,`info`),sp(e)})}),e.querySelectorAll(`[data-log-copy]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=i.find(t=>t.id===e.dataset.logCopy);if(!t)return;let n=A.selectedClient,r=await W(U(t.customerMessageTemplate,{contato:n?.contactName||void 0,nome:n?.contactName||void 0,oficina:n?.name||void 0,loja:a.defaultStoreName,prazo:`35 min`}));M(r?`Aviso de logística copiado!`:`Falha ao copiar.`,r?`success`:`error`)})});k(e)}var cp=null,q=null;function lp(){q&&=(window.removeEventListener(`keydown`,q),null),cp&&=(cp.remove(),null),document.body.style.overflow=``}function up(e){lp();let t=document.createElement(`div`);t.className=`fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-[2px] sm:items-center sm:p-4`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-label`,e.title),t.innerHTML=`
    <div data-modal-panel class="flex max-h-[90dvh] w-full ${e.wide?`sm:max-w-2xl`:`sm:max-w-lg`} flex-col rounded-t-3xl border border-slate-300 bg-white shadow-2xl sm:rounded-2xl dark:border-[#303949] dark:bg-[#161B22]">
      <div class="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-[#262D3A]">
        <div class="min-w-0">
          <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">${w(e.title)}</h2>
          ${e.subtitle?`<p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">${w(e.subtitle)}</p>`:``}
        </div>
        <button type="button" data-modal-close class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#252E3F] dark:hover:text-white" aria-label="Fechar">
          ${O(`X`,`h-5 w-5`)}
        </button>
      </div>
      <div data-modal-body class="overflow-y-auto px-5 py-4">
        ${e.bodyHtml}
      </div>
    </div>
  `,document.body.appendChild(t),document.body.style.overflow=`hidden`,cp=t,k(t),t.querySelector(`[data-modal-close]`)?.addEventListener(`click`,lp),t.addEventListener(`click`,e=>{e.target===t&&lp()}),q=e=>{e.key===`Escape`&&lp()},window.addEventListener(`keydown`,q);let n=t.querySelector(`[data-modal-panel]`);n&&e.onMount&&e.onMount(n,lp)}function dp(e){up({title:e.title,bodyHtml:`
      <p class="text-sm text-slate-600 dark:text-slate-300">${w(e.message)}</p>
      <div class="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" data-confirm-cancel class="az-btn-secondary w-full sm:w-auto">Cancelar</button>
        <button type="button" data-confirm-ok class="${e.danger?`az-btn-danger`:`az-btn-primary`} w-full sm:w-auto">
          ${w(e.confirmLabel??`Confirmar`)}
        </button>
      </div>
    `,onMount:(t,n)=>{t.querySelector(`[data-confirm-cancel]`)?.addEventListener(`click`,n),t.querySelector(`[data-confirm-ok]`)?.addEventListener(`click`,async()=>{n(),await e.onConfirm()})}})}var em={ROTINA_10_10:`Oficina Ativa (10/10)`,RAC_COMP_NEGATIVO:`Recuperação RAC`,PROSPECCAO:`Prospecção Nova`,POS_VENDA:`Pós-Venda`},tm={ORCAMENTO_ABERTO:`Orçamento Aberto`,PEDIDO_FECHADO:`Pedido Fechado`,RECUPERADO_RAC:`Recuperado RAC`,SEM_DEMANDA_HOJE:`Sem Demanda Hoje`,RETORNAR:`Retornar Depois`,NAO_ATENDEU:`Não Atendeu`},nm=`ROTINA_10_10`,rm=null,J=0,Y=!1,im=0;function am(e,t){let n=e??{id:``,category:nm,title:``,isFavorite:!1,steps:[{phase:`Abertura`,durationSec:10,text:`Fala {{contato}}, aqui é {{coordenador}} da {{loja}}.`},{phase:`Gancho`,durationSec:20,text:``},{phase:`Sondagem de Elevador`,durationSec:20,text:``},{phase:`Fechamento`,durationSec:15,text:``}],tips:[]};up({title:e?`Editar Roteiro de Ligação`:`Novo Roteiro de Ligação`,subtitle:`Variáveis: {{contato}}, {{oficina}}, {{coordenador}}, {{loja}}, {{peca}}`,wide:!0,bodyHtml:`
      <form data-script-form class="space-y-3">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Categoria</label>
            <select name="category" class="az-input">
              ${Object.keys(em).map(e=>`<option value="${e}" ${n.category===e?`selected`:``}>${em[e]}</option>`).join(``)}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Título</label>
            <input type="text" name="title" value="${w(n.title)}" required placeholder="Ex: Retorno Pós-Campanha" class="az-input" />
          </div>
        </div>

        <div class="space-y-2">
          ${n.steps.map((e,t)=>`
              <div class="az-card-subtle p-3 space-y-2">
                <div class="grid grid-cols-3 gap-2">
                  <input type="text" name="stepPhase${t}" value="${w(e.phase)}" placeholder="Fase" class="az-input col-span-2 !min-h-[38px] text-xs font-semibold" />
                  <input type="number" name="stepDur${t}" value="${e.durationSec}" min="5" max="180" class="az-input !min-h-[38px] text-xs" />
                </div>
                <textarea name="stepText${t}" rows="2" class="az-input text-xs" placeholder="Texto do passo com variáveis...">${w(e.text)}</textarea>
              </div>
            `).join(``)}
        </div>

        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Dicas (uma por linha)</label>
          <textarea name="tips" rows="2" class="az-input text-xs" placeholder="Ex: Ligue entre 08h15 e 09h30.">${w(n.tips.join(`
`))}</textarea>
        </div>

        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-sc-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Roteiro</button>
        </div>
      </form>
    `,onMount:(r,i)=>{r.querySelector(`[data-sc-cancel]`)?.addEventListener(`click`,i),r.querySelector(`[data-script-form]`)?.addEventListener(`submit`,async r=>{r.preventDefault();let a=new FormData(r.currentTarget),o=String(a.get(`category`)),s=String(a.get(`title`)??``).trim(),c=n.steps.map((e,t)=>({phase:String(a.get(`stepPhase${t}`)??`Passo ${t+1}`).trim(),durationSec:Math.max(5,Number(a.get(`stepDur${t}`)??15)),text:String(a.get(`stepText${t}`)??``).trim()})),l=String(a.get(`tips`)??``).split(`
`).map(e=>e.trim()).filter(Boolean),u={id:e?.id||as(`call-script`),category:o,title:s,isFavorite:e?.isFavorite??!1,steps:c,tips:l};await ss(u),V(),nm=o,rm=u.id,i(),M(`Roteiro salvo no IndexedDB!`,`success`),t()})}})}async function X(e){let[t,n,r]=await Promise.all([os(),lc(v()),rl()]);A.comboConfig=r;let i=t.filter(e=>e.category===nm),a=i.find(e=>e.id===rm)??i[0]??null;rm=a?a.id:null,a&&J>=a.steps.length&&(J=0);let o=A.selectedClient,s=o?.name??``,c=o?.contactName??``,l=o?.phone??``,u=n.length,d=Math.min(100,Math.round(u/10*100)),f=()=>({oficina:s||void 0,contato:c||void 0,nome:c||void 0,coordenador:r.defaultCoordinatorName,loja:r.defaultStoreName});e.innerHTML=`
    <div class="space-y-4">
      <!-- Progress 10/10 + Best Time Banner -->
      <section class="az-card p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Roteiro Guiado — Rotina 10/10 &amp; RAC</h1>
            <p class="mt-0.5 flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
              ${O(`Clock`,`h-3.5 w-3.5`)} Melhores janelas: <strong>08h15–09h30</strong> e <strong>13h30–15h00</strong>
            </p>
          </div>
          <div class="flex items-center gap-2">
            <div class="rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-right">
              <p class="text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">Meta Diária</p>
              <p class="text-lg font-black leading-tight text-slate-900 dark:text-white">${u}<span class="text-xs font-semibold text-slate-500">/10</span></p>
            </div>
            <button type="button" data-new-script class="az-btn-primary !min-h-[44px] !px-3 text-xs">
              ${O(`Plus`,`h-4 w-4`)} Novo
            </button>
          </div>
        </div>
        <div class="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#262D3A]">
          <div class="h-full rounded-full ${u>=10?`bg-emerald-500`:`bg-orange-500`} transition-all" style="width:${d}%"></div>
        </div>
      </section>

      <!-- Office Selector (AZ-COMMAND Sync) -->
      <section class="az-card p-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Oficina da Carteira (AZ-COMMAND)
            </label>
            <select data-client-select class="az-input">
              <option value="">— Digitar manualmente —</option>
              ${r.importedPriorityClients.map(e=>{let t=e.status===`RAC_INATIVO`?`[RAC]`:e.status===`EM_QUEDA`?`[QUEDA]`:`[${e.status}]`;return`<option value="${w(e.id)}" ${o?.id===e.id?`selected`:``}>${t} ${w(e.name)} (${w(e.contactName)})</option>`}).join(``)}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Contato ({{contato}})</label>
            <input type="text" data-ctx-contact value="${w(c)}" placeholder="Ex: Marcos" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">WhatsApp</label>
            <input type="tel" data-ctx-phone value="${w(l)}" placeholder="11999999999" class="az-input" />
          </div>
        </div>
        <div class="mt-2.5">
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Nome da Oficina ({{oficina}})</label>
          <input type="text" data-ctx-office value="${w(s)}" placeholder="Ex: Auto Center São Jorge" class="az-input" />
        </div>
      </section>

      <!-- Scenario Tabs -->
      <div class="az-scroll-x flex items-center gap-2 pb-1">
        ${Object.keys(em).map(e=>`
            <button
              type="button"
              data-call-cat="${e}"
              class="min-h-[42px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${nm===e?`bg-orange-500 text-white shadow-sm`:`border border-slate-300 bg-white text-slate-700 hover:border-orange-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200`}"
            >${em[e]}</button>
          `).join(``)}
      </div>

      <!-- Script selector pills when category has > 1 -->
      ${i.length>1?`
            <div class="flex flex-wrap gap-2">
              ${i.map(e=>`
                  <button
                    type="button"
                    data-select-script="${w(e.id)}"
                    class="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${a?.id===e.id?`border-orange-500 bg-orange-500/15 text-orange-600 dark:text-orange-300`:`border-slate-300 bg-white text-slate-600 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-300`}"
                  >
                    ${e.isFavorite?O(`Star`,`h-3.5 w-3.5 text-amber-500`):``}
                    ${w(e.title)}
                  </button>
                `).join(``)}
            </div>
          `:``}

      <!-- Active "Em Ligação" Guided Mode -->
      ${a?`
            <section class="az-card p-4">
              <div class="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 class="text-base font-bold text-slate-900 dark:text-white">${w(a.title)}</h2>
                  <p class="text-xs text-slate-500 dark:text-slate-400">
                    ${a.steps.length} passos • Total sugerido: ${a.steps.reduce((e,t)=>e+t.durationSec,0)}s
                  </p>
                </div>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-fav-script class="az-btn-secondary !min-h-[38px] !px-2.5" title="Favoritar">
                    ${O(`Star`,`h-4 w-4 ${a.isFavorite?`text-amber-500`:``}`)}
                  </button>
                  <button type="button" data-edit-script class="az-btn-secondary !min-h-[38px] !px-2.5" title="Editar roteiro">
                    ${O(`Pencil`,`h-4 w-4`)}
                  </button>
                  <button type="button" data-del-script class="az-btn-secondary !min-h-[38px] !px-2.5 text-red-500" title="Excluir roteiro">
                    ${O(`Trash2`,`h-4 w-4`)}
                  </button>
                </div>
              </div>

              <!-- Call Mode Controls -->
              <div class="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
                <div class="flex items-center gap-3">
                  <span data-step-clock class="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-lg font-black tabular-nums text-white dark:bg-[#0B0E13]">
                    ${ee(a.steps[J]?.durationSec??10)}
                  </span>
                  <div>
                    <p class="text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">
                      ${Y?`EM LIGAÇÃO`:`MODO GUIADO`} • Passo ${J+1}/${a.steps.length}
                    </p>
                    <p class="text-sm font-bold text-slate-900 dark:text-white">${w(a.steps[J]?.phase??``)}</p>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" data-call-start class="az-btn-primary !min-h-[42px] text-xs">
                    ${O(Y?`RefreshCw`:`Play`,`h-4 w-4`)} ${Y?`Reiniciar Passo`:`Iniciar Ligação`}
                  </button>
                  <button type="button" data-call-next class="az-btn-secondary !min-h-[42px] text-xs">
                    Próximo Passo ${O(`ChevronRight`,`h-4 w-4`)}
                  </button>
                </div>
              </div>

              <!-- 4 Timed Steps -->
              <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                ${a.steps.map((e,t)=>{let n=t===J;return`
                      <div
                        data-step-card="${t}"
                        class="cursor-pointer rounded-xl border p-3.5 transition ${n?`border-orange-500 bg-orange-500/5 ring-2 ring-orange-500/20`:`border-slate-200 bg-slate-50 opacity-85 hover:opacity-100 dark:border-[#2A3342] dark:bg-[#11151C]`}"
                      >
                        <div class="mb-1.5 flex items-center justify-between gap-2">
                          <span class="text-xs font-black uppercase tracking-wide ${n?`text-orange-600 dark:text-orange-400`:`text-slate-500 dark:text-slate-400`}">
                            ${t+1}. ${w(e.phase)}
                          </span>
                          <span class="rounded-md bg-slate-200 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-[#262D3A] dark:text-slate-200">
                            ${e.durationSec}s
                          </span>
                        </div>
                        <p data-step-body="${t}" class="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                          ${df(e.text,f())}
                        </p>
                      </div>
                    `}).join(``)}
              </div>

              <div class="mt-3 flex flex-wrap gap-2">
                <button type="button" data-copy-script class="az-btn-secondary flex-1 !min-h-[42px] text-xs">
                  ${O(`Copy`,`h-4 w-4`)} Copiar Roteiro Completo
                </button>
                <a data-wa-script href="${w(G(l,U(a.steps.map(e=>e.text).join(`

`),f())))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[42px] text-xs">
                  ${O(`MessageCircle`,`h-4 w-4`)} Enviar Resumo Zap
                </a>
              </div>

              ${a.tips.length>0?`
                    <div class="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#262D3A] dark:bg-[#11151C]">
                      <p class="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                        ${O(`Zap`,`h-3.5 w-3.5 text-amber-500`)} Dicas Táticas
                      </p>
                      <ul class="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                        ${a.tips.map(e=>`<li>• ${w(e)}</li>`).join(``)}
                      </ul>
                    </div>
                  `:``}
            </section>
          `:`<div class="az-card p-6 text-center text-sm text-slate-500">Nenhum roteiro nesta categoria. Clique em "Novo" para criar.</div>`}

      <!-- Save Call Outcome Form -->
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-bold text-slate-900 dark:text-white">Registrar Resultado da Ligação</h2>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Compatível com a tabela <code>calls</code> do AZ-COMMAND.</p>
          </div>
          ${n.length>0?`<button type="button" data-export-last-call class="az-btn-secondary !min-h-[38px] !px-3 text-xs">${O(`Download`,`h-3.5 w-3.5`)} Exportar Última (JSON)</button>`:``}
        </div>
        <form data-log-call-form class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Resultado</label>
            <select name="outcome" class="az-input">
              ${Object.keys(tm).map(e=>`<option value="${e}">${tm[e]}</option>`).join(``)}
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Observação Rápida</label>
            <input type="text" name="notes" placeholder="Ex: Cotou kit embreagem Gol G6 — aguardando cliente final." class="az-input" />
          </div>
          <div class="sm:col-span-3 flex flex-wrap justify-end gap-2">
            <button type="submit" class="az-btn-primary w-full sm:w-auto">
              ${O(`CheckCircle2`,`h-4 w-4`)} Salvar Ligação (+1 no 10/10)
            </button>
          </div>
        </form>

        ${n.length>0?`
              <div class="mt-4 space-y-2 border-t border-slate-200 pt-3 dark:border-[#262D3A]">
                <p class="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Registradas Hoje (${n.length})</p>
                ${n.slice(0,6).map(e=>`
                    <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-[#11151C]">
                      <div class="min-w-0">
                        <span class="font-bold text-slate-900 dark:text-slate-100">${w(e.clientName)}</span>
                        <span class="text-slate-500"> • ${w(tm[e.outcome])}</span>
                        ${e.notes?`<p class="truncate text-slate-500 dark:text-slate-400">${w(e.notes)}</p>`:``}
                      </div>
                      <button type="button" data-export-call="${w(e.id)}" class="rounded-lg border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:text-slate-300">
                        JSON
                      </button>
                    </div>
                  `).join(``)}
              </div>
            `:``}
      </section>
    </div>
  `;let p=e.querySelector(`[data-ctx-contact]`),m=e.querySelector(`[data-ctx-office]`),h=e.querySelector(`[data-ctx-phone]`),g=e.querySelector(`[data-client-select]`),_=()=>{if(!a)return;let t={oficina:m?.value.trim()||void 0,contato:p?.value.trim()||void 0,nome:p?.value.trim()||void 0,coordenador:r.defaultCoordinatorName,loja:r.defaultStoreName};a.steps.forEach((n,r)=>{let i=e.querySelector(`[data-step-body="${r}"]`);i&&(i.innerHTML=df(n.text,t))});let n=e.querySelector(`[data-wa-script]`);n&&(n.href=G(h?.value??``,U(a.steps.map(e=>e.text).join(`

`),t)))};p?.addEventListener(`input`,_),m?.addEventListener(`input`,_),h?.addEventListener(`input`,_),g?.addEventListener(`change`,()=>{let e=g.value,t=r.importedPriorityClients.find(t=>t.id===e)??null;ra(t),m&&(m.value=t?.name??``),p&&(p.value=t?.contactName??``),h&&(h.value=t?.phone??``),_()}),e.querySelectorAll(`[data-call-cat]`).forEach(t=>{t.addEventListener(`click`,()=>{nm=t.dataset.callCat,rm=null,J=0,nu(),Y=!1,X(e)})}),e.querySelectorAll(`[data-select-script]`).forEach(t=>{t.addEventListener(`click`,()=>{rm=t.dataset.selectScript??null,J=0,nu(),Y=!1,X(e)})});let y=e.querySelector(`[data-step-clock]`),b=t=>{if(!a)return;J=t;let n=a.steps[t];n&&(Y=!0,im===0&&(im=Date.now()),function(e,t){R={durationSec:e,remainingSec:e,running:!0,startedAt:Date.now(),onTick:t},t?.(e)}(n.durationSec,e=>{y&&(y.textContent=ee(e),y.classList.toggle(`text-red-400`,e===0))}),e.querySelectorAll(`[data-step-card]`).forEach(e=>{let n=Number(e.dataset.stepCard)===t;e.classList.toggle(`border-orange-500`,n),e.classList.toggle(`ring-2`,n),e.classList.toggle(`ring-orange-500/20`,n)}))};e.querySelector(`[data-call-start]`)?.addEventListener(`click`,()=>{b(J),M(`Passo ${J+1} cronometrado!`,`info`)}),e.querySelector(`[data-call-next]`)?.addEventListener(`click`,()=>{if(!a)return;let t=(J+1)%a.steps.length;J=t,Y?b(t):X(e)}),e.querySelectorAll(`[data-step-card]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=Number(t.dataset.stepCard);J=n,Y?b(n):X(e)})}),e.querySelector(`[data-copy-script]`)?.addEventListener(`click`,async()=>{if(!a)return;let e={oficina:m?.value.trim()||void 0,contato:p?.value.trim()||void 0,nome:p?.value.trim()||void 0,coordenador:r.defaultCoordinatorName,loja:r.defaultStoreName},t=await W(U(a.steps.map(e=>`[${e.phase} - ${e.durationSec}s]
${e.text}`).join(`

`),e));M(t?`Roteiro copiado!`:`Falha ao copiar.`,t?`success`:`error`)}),e.querySelector(`[data-new-script]`)?.addEventListener(`click`,()=>{am(null,()=>void X(e))}),e.querySelector(`[data-edit-script]`)?.addEventListener(`click`,()=>{a&&am(a,()=>void X(e))}),e.querySelector(`[data-fav-script]`)?.addEventListener(`click`,async()=>{a&&(await ss({...a,isFavorite:!a.isFavorite}),M(a.isFavorite?`Removido dos favoritos.`:`Roteiro favoritado!`,`info`),X(e))}),e.querySelector(`[data-del-script]`)?.addEventListener(`click`,()=>{a&&dp({title:`Excluir roteiro?`,message:`Remover "${a.title}" do seu playbook local?`,confirmLabel:`Excluir`,danger:!0,onConfirm:async()=>{a&&(await cs(a.id),V(),rm=null,M(`Roteiro excluído.`,`info`),X(e))}})}),e.querySelector(`[data-log-call-form]`)?.addEventListener(`submit`,async t=>{t.preventDefault();let r=new FormData(t.currentTarget),i=String(r.get(`outcome`)??`ORCAMENTO_ABERTO`),a=String(r.get(`notes`)??``).trim(),s=im>0?Math.max(5,Math.round((Date.now()-im)/1e3)):65;await uc({id:as(`call`),clientId:o?.id,clientName:m?.value.trim()||`Oficina Balcão`,contactName:p?.value.trim()||`Responsável`,phone:h?.value.trim()||``,category:nm,outcome:i,notes:a,durationSeconds:s,createdAt:new Date().toISOString(),date:v()}),nu(),Y=!1,J=im=0,M(`Ligação salva! Progresso: ${n.length+1}/10`,`success`),X(e)}),e.querySelector(`[data-export-last-call]`)?.addEventListener(`click`,()=>{let e=n[0];e&&(cf(`az-call-${e.date}-${e.id}.json`,af(e)),M(`JSON compatível com AZ-COMMAND exportado!`,`success`))}),e.querySelectorAll(`[data-export-call]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.exportCall,r=n.find(e=>e.id===t);r&&(cf(`az-call-${r.date}-${r.id}.json`,af(r)),M(`Ligação exportada em JSON!`,`success`))})}),k(e)}var Z=null;async function om(e){let t=await rl();A.comboConfig=t;let n=t.importedPriorityClients.filter(e=>e.status===`EM_QUEDA`).length,r=t.importedPriorityClients.filter(e=>e.status===`RAC_INATIVO`).length;e.innerHTML=`
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
            ${O(`ArrowLeftRight`,`h-5 w-5`)}
          </span>
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Configurações &amp; Combo (${nd})</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">Integração 100% offline via JSON entre AZ-COMMAND e AZ-PLAYBOOK.</p>
          </div>
        </div>

        <form data-combo-config-form class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="sm:col-span-3">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              URL do AZ-COMMAND (para botão de troca rápida no topo)
            </label>
            <input type="url" name="azCommandUrl" value="${w(t.azCommandUrl)}" placeholder="https://seu-az-command.exemplo ou http://localhost:5173" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Nome da Loja ({{loja}})</label>
            <input type="text" name="defaultStoreName" value="${w(t.defaultStoreName)}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Coordenador / Vendedor ({{coordenador}})</label>
            <input type="text" name="defaultCoordinatorName" value="${w(t.defaultCoordinatorName)}" class="az-input" />
          </div>
          <div class="flex items-end">
            <button type="submit" class="az-btn-primary w-full text-xs">
              ${O(`Check`,`h-4 w-4`)} Salvar Configurações
            </button>
          </div>
        </form>
      </section>

      <!-- Import Clients from AZ-COMMAND -->
      <section class="az-card p-4">
        <div class="mb-3">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Importar Carteira do AZ-COMMAND</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Aceita o backup JSON do AZ-COMMAND (<code>clients</code>, <code>data.clients</code> ou <code>tables.clients</code>) destacando oficinas <strong>EM_QUEDA</strong> e <strong>RAC_INATIVO</strong>.
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <label class="az-btn-secondary w-full cursor-pointer sm:w-fit text-xs">
            ${O(`Upload`,`h-4 w-4`)} Escolher arquivo JSON do AZ-COMMAND
            <input type="file" accept=".json,application/json" data-cmd-file class="hidden" />
          </label>

          <details class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#2A3342] dark:bg-[#11151C]">
            <summary class="cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300">Ou colar o conteúdo JSON manualmente</summary>
            <textarea data-cmd-paste rows="4" class="az-input mt-2 font-mono text-xs" placeholder='{"schema":"az-ecosystem-v1","clients":[{"name":"Oficina Exemplo","contactName":"João","phone":"11999990000","status":"RAC_INATIVO"}]}'></textarea>
            <button type="button" data-cmd-parse-paste class="az-btn-secondary mt-2 text-xs">Analisar JSON Colado</button>
          </details>

          ${Z?`
                <div class="rounded-xl border border-orange-500/40 bg-orange-500/10 p-3.5">
                  <p class="text-sm font-bold text-slate-900 dark:text-white">
                    Prévia pronta: ${Z.clients.length} oficina(s) detectada(s)
                  </p>
                  <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    RAC Inativo: <strong class="text-red-500">${Z.racInativoCount}</strong> •
                    Em Queda: <strong class="text-amber-500">${Z.emQuedaCount}</strong> •
                    Schema: <code>${w(Z.sourceSchema)}</code>
                    ${Z.todayTargets?` • Metas do dia detectadas!`:``}
                  </p>
                  <div class="mt-3 flex flex-wrap gap-2">
                    <button type="button" data-cmd-confirm-import class="az-btn-primary text-xs">
                      ${O(`CheckCircle2`,`h-4 w-4`)} Confirmar Importação
                    </button>
                    <button type="button" data-cmd-cancel-import class="az-btn-secondary text-xs">Cancelar</button>
                  </div>
                </div>
              `:``}
        </div>

        <div class="mt-4 border-t border-slate-200 pt-3 dark:border-[#262D3A]">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-slate-800 dark:text-slate-100">
              Carteira Ativa Local (${t.importedPriorityClients.length})
            </span>
            <span class="text-slate-500 dark:text-slate-400">
              ${r} RAC • ${n} Em Queda
              ${t.lastImportedAt?` • Importado em ${function(e){let t=new Date(e);return Number.isNaN(t.getTime())?``:new Intl.DateTimeFormat(`pt-BR`,{day:`2-digit`,month:`2-digit`,hour:`2-digit`,minute:`2-digit`}).format(t)}(t.lastImportedAt)}`:``}
            </span>
          </div>
          <div class="max-h-60 space-y-1.5 overflow-y-auto pr-1">
            ${t.importedPriorityClients.map(e=>`
                <div class="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-[#11151C]">
                  <div class="min-w-0">
                    <p class="truncate font-bold text-slate-900 dark:text-white">
                      ${e.tier?`<span class="mr-1 rounded bg-orange-500/15 px-1 py-0.5 text-[9px] font-black text-orange-600 dark:text-orange-300">${w(e.tier)}</span>`:``}${w(e.name)}
                    </p>
                    <p class="truncate text-slate-500 dark:text-slate-400">
                      ${w(e.contactName)}${e.phone?` • ${w(te(e.phone))}`:``}${e.region?` • ${w(e.region)}`:``}${typeof e.compDeltaPct==`number`?` • Comp: ${e.compDeltaPct>0?`+`:``}${e.compDeltaPct}%`:``}
                    </p>
                  </div>
                  <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${e.status===`RAC_INATIVO`?`bg-red-500/20 text-red-600 dark:text-red-300`:e.status===`EM_QUEDA`?`bg-amber-500/20 text-amber-700 dark:text-amber-300`:`bg-emerald-500/15 text-emerald-700 dark:text-emerald-300`}">${w(e.status)}</span>
                </div>
              `).join(``)}
          </div>
        </div>
      </section>

      <!-- Export Daily Activities & Full Backup -->
      <section class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div class="az-card p-4">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Exportar Dia para AZ-COMMAND</h2>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Gera pacote JSON <code>${nd}</code> com <code>calls</code> e <code>dailyHuddles</code> concluídos na data.
          </p>
          <div class="mt-3 flex flex-wrap gap-2">
            <input type="date" data-export-date value="${v()}" class="az-input flex-1 !min-w-[140px]" />
            <button type="button" data-export-daily class="az-btn-primary text-xs">
              ${O(`FileJson`,`h-4 w-4`)} Exportar Dia
            </button>
          </div>
        </div>

        <div class="az-card p-4">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Backup Completo do AZ-PLAYBOOK</h2>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Exporta ou restaura todas as 9 tabelas locais (scripts, templates, matriz, objeções, sessões e histórico).
          </p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" data-backup-export class="az-btn-secondary flex-1 text-xs">
              ${O(`Download`,`h-4 w-4`)} Baixar Backup
            </button>
            <label class="az-btn-secondary flex-1 cursor-pointer text-xs">
              ${O(`Upload`,`h-4 w-4`)} Restaurar
              <input type="file" accept=".json,application/json" data-backup-restore class="hidden" />
            </label>
          </div>
        </div>
      </section>

      <!-- Factory Reset -->
      <section class="az-card flex flex-wrap items-center justify-between gap-3 border-amber-500/30 p-4">
        <div>
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Restaurar Conteúdo Padrão de Fábrica</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">Recarrega os seeds originais de scripts, templates, venda agregada, objeções e logística (não apaga suas ligações).</p>
        </div>
        <button type="button" data-reset-seeds class="az-btn-secondary text-xs text-amber-600 dark:text-amber-400">
          ${O(`RotateCcw`,`h-4 w-4`)} Restaurar Seeds
        </button>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500 dark:border-[#262D3A] dark:bg-[#11151C] dark:text-slate-400">
        <p class="flex items-center gap-2 font-bold text-slate-700 dark:text-slate-200">
          ${O(`ShieldCheck`,`h-4 w-4 text-emerald-500`)} Privacidade &amp; LGPD (Zero Custo)
        </p>
        <p class="mt-1">
          Todos os dados ficam exclusivamente no IndexedDB do seu dispositivo. Sem backend pago, sem nuvem externa e sem telemetria.
        </p>
      </section>
    </div>
  `,e.querySelector(`[data-combo-config-form]`)?.addEventListener(`submit`,async n=>{n.preventDefault();let r=new FormData(n.currentTarget),i={...t,azCommandUrl:String(r.get(`azCommandUrl`)??``).trim(),defaultStoreName:String(r.get(`defaultStoreName`)??``).trim()||`AZ Autopeças B2B`,defaultCoordinatorName:String(r.get(`defaultCoordinatorName`)??``).trim()||`Coordenador`};await il(i),A.comboConfig=i,M(`Configurações do combo salvas!`,`success`),om(e)});let i=t=>{try{Z=ud(t),M(`${Z.clients.length} oficinas encontradas. Confirme a importação.`,`info`),om(e)}catch(e){M(e instanceof Error?e.message:`Erro ao ler JSON.`,`error`,4e3)}};e.querySelector(`[data-cmd-file]`)?.addEventListener(`change`,async e=>{let t=e.currentTarget.files?.[0];if(!t)return;let n=await t.text();i(n)}),e.querySelector(`[data-cmd-parse-paste]`)?.addEventListener(`click`,()=>{let t=e.querySelector(`[data-cmd-paste]`);t?.value.trim()?i(t.value):M(`Cole um JSON antes de analisar.`,`warning`)}),e.querySelector(`[data-cmd-confirm-import]`)?.addEventListener(`click`,async()=>{if(!Z)return;let n={...t,importedPriorityClients:Z.clients,...Z.todayTargets?{todayTargets:Z.todayTargets}:{},lastImportedAt:Date.now()};await il(n),A.comboConfig=n,Z=null,M(`Carteira do AZ-COMMAND importada com sucesso!`,`success`),om(e)}),e.querySelector(`[data-cmd-cancel-import]`)?.addEventListener(`click`,()=>{Z=null,om(e)}),e.querySelector(`[data-export-daily]`)?.addEventListener(`click`,async()=>{let t=e.querySelector(`[data-export-date]`)?.value||v(),n=await rf(t);cf(`az-playbook-sync-${t}.json`,n),M(`Pacote do dia (${n.payload.calls.length} ligações, ${n.payload.huddles.length} alinhamentos) exportado!`,`success`)}),e.querySelector(`[data-backup-export]`)?.addEventListener(`click`,async()=>{let e=await of();cf(`az-playbook-backup-${v()}.json`,e),M(`Backup completo salvo!`,`success`)}),e.querySelector(`[data-backup-restore]`)?.addEventListener(`change`,async t=>{let n=t.currentTarget.files?.[0];if(n)try{let t=await sf(await n.text());A.comboConfig=await rl(),M(`Backup restaurado (${t.totalRecords} registros)!`,`success`),om(e)}catch(e){M(e instanceof Error?e.message:`Falha ao restaurar backup.`,`error`,4e3)}}),e.querySelector(`[data-reset-seeds]`)?.addEventListener(`click`,()=>{dp({title:`Restaurar seeds de fábrica?`,message:`Isso substituirá scripts, templates WhatsApp, matriz de venda agregada, objeções e protocolos logísticos pelos originais.`,confirmLabel:`Restaurar Seeds`,danger:!0,onConfirm:async()=>{await is(),V(),M(`Conteúdo padrão restaurado!`,`success`),om(e)}})}),k(e)}var sm=[{id:`ALL`,label:`Todos`},{id:`FREIO`,label:`Freio`},{id:`MOTOR`,label:`Motor`},{id:`REVISAO`,label:`Revisão`},{id:`SUSPENSAO`,label:`Suspensão`},{id:`ELETRICA`,label:`Elétrica`},{id:`ARREFECIMENTO`,label:`Arrefecimento`},{id:`EMBREAGEM`,label:`Embreagem`}],cm=`ALL`,lm=``;function um(e,t){let n=e??{id:``,mainPart:``,keywords:[],category:`FREIO`,relatedItems:[],technicalReason:``,pitchPhrase:``};up({title:e?`Editar Combo de Venda Agregada`:`Novo Combo de Venda Agregada`,subtitle:`Salvo localmente no IndexedDB.`,bodyHtml:`
      <form data-cs-form class="space-y-3">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peça Principal</label>
            <input type="text" name="mainPart" value="${w(n.mainPart)}" required placeholder="Ex: Caixa de Direção" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Sistema</label>
            <select name="category" class="az-input">
              ${sm.filter(e=>e.id!==`ALL`).map(e=>`<option value="${e.id}" ${n.category===e.id?`selected`:``}>${e.label}</option>`).join(``)}
            </select>
          </div>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peças Complementares (separadas por vírgula)</label>
          <input type="text" name="relatedItems" value="${w(n.relatedItems.join(`, `))}" required placeholder="Ex: Fluido ATF, Coifas, Terminais" class="az-input" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Palavras-chave (vírgula)</label>
          <input type="text" name="keywords" value="${w(n.keywords.join(`, `))}" placeholder="Ex: direcao, hidraulica, vazamento" class="az-input" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Argumento Técnico (proteção de garantia)</label>
          <textarea name="technicalReason" rows="2" required class="az-input text-xs">${w(n.technicalReason)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Frase Pronta (Balcão / WhatsApp)</label>
          <textarea name="pitchPhrase" rows="2" required class="az-input text-xs">${w(n.pitchPhrase)}</textarea>
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-cs-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Combo</button>
        </div>
      </form>
    `,onMount:(n,r)=>{n.querySelector(`[data-cs-cancel]`)?.addEventListener(`click`,r),n.querySelector(`[data-cs-form]`)?.addEventListener(`submit`,async n=>{n.preventDefault();let i=new FormData(n.currentTarget),a=String(i.get(`mainPart`)??``).trim(),o=String(i.get(`category`)),s=String(i.get(`relatedItems`)??``).split(`,`).map(e=>e.trim()).filter(Boolean),c=String(i.get(`keywords`)??``).split(`,`).map(e=>e.trim()).filter(Boolean),l=c.length>0?c:[ne(a)];await L({id:e?.id||as(`cs`),mainPart:a,category:o,relatedItems:s,keywords:l,technicalReason:String(i.get(`technicalReason`)??``).trim(),pitchPhrase:String(i.get(`pitchPhrase`)??``).trim()}),V(),r(),M(`Combo de venda agregada salvo!`,`success`),t()})}})}function dm(e,t,n){if(t!==`ALL`&&e.category!==t)return!1;let r=ne(n);return!r||ne(`${e.mainPart} ${e.category} ${e.keywords.join(` `)} ${e.relatedItems.join(` `)} ${e.technicalReason}`).includes(r)}async function eh(e){let t=await tc(),n=t.filter(e=>dm(e,cm,lm));e.innerHTML=`
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Matriz de Venda Agregada (Cross-Sell Técnico)</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">${t.length} combos técnicos prontos • Protege garantia e aumenta ticket médio.</p>
          </div>
          <button type="button" data-new-cs class="az-btn-primary !min-h-[40px] !px-3 text-xs">
            ${O(`Plus`,`h-4 w-4`)} Novo Combo
          </button>
        </div>

        <div class="relative">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            ${O(`Search`,`h-4 w-4`)}
          </span>
          <input type="search" data-cs-search value="${w(lm)}" placeholder="Buscar peça principal: pastilha, correia, embreagem, óleo..." class="az-input !pl-10" />
        </div>

        <div class="az-scroll-x mt-3 flex items-center gap-1.5 pb-0.5">
          ${sm.map(e=>`
              <button
                type="button"
                data-cs-cat="${e.id}"
                class="min-h-[38px] shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${cm===e.id?`bg-orange-500 text-white`:`border border-slate-300 bg-slate-50 text-slate-700 hover:border-orange-500 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300`}"
              >${e.label}</button>
            `).join(``)}
        </div>
      </section>

      <section data-cs-list class="grid grid-cols-1 gap-3 md:grid-cols-2">
        ${th(n)}
      </section>
    </div>
  `;let r=()=>{e.querySelectorAll(`[data-cs-copy]`).forEach(e=>{e.addEventListener(`click`,async()=>{let n=t.find(t=>t.id===e.dataset.csCopy);if(!n)return;let r=await W(n.pitchPhrase);M(r?`Frase de venda agregada copiada!`:`Falha ao copiar.`,r?`success`:`error`)})}),e.querySelectorAll(`[data-cs-add-quote]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=t.find(t=>t.id===e.dataset.csAddQuote);n&&(ia(n),M(`"${n.mainPart}" enviado ao Orçamento WhatsApp!`,`success`),A.whatsappInitialTab=`builder`,j(`whatsapp`))})}),e.querySelectorAll(`[data-cs-edit]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=t.find(e=>e.id===n.dataset.csEdit);r&&um(r,()=>void eh(e))})}),e.querySelectorAll(`[data-cs-del]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=t.find(e=>e.id===n.dataset.csDel);r&&dp({title:`Excluir combo?`,message:`Remover o combo "${r.mainPart}"?`,confirmLabel:`Excluir`,danger:!0,onConfirm:async()=>{await nc(r.id),V(),M(`Combo removido.`,`info`),eh(e)}})})}),k(e)};e.querySelector(`[data-new-cs]`)?.addEventListener(`click`,()=>{um(null,()=>void eh(e))}),e.querySelectorAll(`[data-cs-cat]`).forEach(t=>{t.addEventListener(`click`,()=>{cm=t.dataset.csCat??`ALL`,eh(e)})});let i=e.querySelector(`[data-cs-list]`);e.querySelector(`[data-cs-search]`)?.addEventListener(`input`,e=>{lm=e.currentTarget.value,i&&(i.innerHTML=th(t.filter(e=>dm(e,cm,lm))),r())}),r()}function th(e){return e.length===0?`<div class="az-card col-span-full p-6 text-center text-sm text-slate-500 dark:text-slate-400">Nenhum combo encontrado para esse filtro.</div>`:e.map(e=>`
      <article class="az-card flex flex-col justify-between gap-3 p-4">
        <div class="space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="rounded-md bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">
                ${w(e.category)}
              </span>
              <h2 class="mt-1 text-base font-black text-slate-900 dark:text-white">${w(e.mainPart)}</h2>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-cs-edit="${w(e.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white" title="Editar">
                ${O(`Pencil`,`h-4 w-4`)}
              </button>
              <button type="button" data-cs-del="${w(e.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-500" title="Excluir">
                ${O(`Trash2`,`h-4 w-4`)}
              </button>
            </div>
          </div>

          <div>
            <p class="mb-1 text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Peças Complementares</p>
            <div class="flex flex-wrap gap-1.5">
              ${e.relatedItems.map(e=>`<span class="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">+ ${w(e)}</span>`).join(``)}
            </div>
          </div>

          <div class="rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 dark:bg-[#11151C] dark:text-slate-300">
            <span class="font-bold text-slate-800 dark:text-slate-100">Por que protege a garantia: </span>
            ${w(e.technicalReason)}
          </div>

          <div class="rounded-xl border border-orange-500/25 bg-orange-500/5 p-2.5 text-xs italic text-slate-800 dark:text-slate-100">
            "${w(e.pitchPhrase)}"
          </div>
        </div>

        <div class="flex flex-col gap-2 sm:flex-row">
          <button type="button" data-cs-copy="${w(e.id)}" class="az-btn-secondary flex-1 text-xs">
            ${O(`Copy`,`h-4 w-4`)} Copiar Frase
          </button>
          <button type="button" data-cs-add-quote="${w(e.id)}" class="az-btn-whatsapp flex-1 text-xs">
            ${O(`MessageCircle`,`h-4 w-4`)} Adicionar ao Orçamento
          </button>
        </div>
      </article>
    `).join(``)}var nh={SLA_WHATSAPP_3MIN:{label:`SLA WhatsApp (3 min)`,short:`SLA Zap 3m`,defaultMin:3},FOLLOWUP_ORCAMENTO_20MIN:{label:`Follow-up Orçamento (20 min)`,short:`Follow-up 20m`,defaultMin:20},ENTREGA_EM_ROTA:{label:`Entrega em Rota`,short:`Entrega Rota`,defaultMin:45}};function rh(e,t){let n=A.selectedClient,r=t?.clientName??n?.name??``,i=t?.phone??n?.phone??``,a=t?.partSummary??``,o=t?.type??`SLA_WHATSAPP_3MIN`;up({title:`Novo Alerta no Radar de SLAs`,subtitle:`Contagem regressiva em tempo real salva offline.`,bodyHtml:`
      <form data-sla-form class="space-y-3.5">
        <div>
          <label class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Tipo de SLA</label>
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
            ${Object.keys(nh).map(e=>`
                <label class="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-500/10 has-[:checked]:text-orange-600 dark:border-[#303949] dark:text-slate-200 dark:has-[:checked]:text-orange-300">
                  <input type="radio" name="type" value="${e}" data-default-min="${nh[e].defaultMin}" ${e===o?`checked`:``} class="accent-orange-500" />
                  <span>${nh[e].short}</span>
                </label>
              `).join(``)}
          </div>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Oficina / Cliente</label>
            <input type="text" name="clientName" value="${w(r)}" placeholder="Ex: Oficina Progresso" class="az-input" required />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">WhatsApp (opcional)</label>
            <input type="tel" name="phone" value="${w(i)}" placeholder="11999999999" class="az-input" />
          </div>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peça / Resumo</label>
            <input type="text" name="partSummary" value="${w(a)}" placeholder="Ex: Pastilha dianteira Onix 1.0" class="az-input" required />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Prazo (min)</label>
            <input type="number" name="minutes" min="1" max="240" value="${nh[o].defaultMin}" class="az-input" required />
          </div>
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-sla-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">
            ${O(`Timer`,`h-4 w-4`)} Ativar Alerta SLA
          </button>
        </div>
      </form>
    `,onMount:(t,n)=>{let r=t.querySelector(`[data-sla-form]`),i=t.querySelector(`input[name="minutes"]`);t.querySelectorAll(`input[name="type"]`).forEach(e=>{e.addEventListener(`change`,()=>{i&&e.dataset.defaultMin&&(i.value=e.dataset.defaultMin)})}),t.querySelector(`[data-sla-cancel]`)?.addEventListener(`click`,n),r?.addEventListener(`submit`,async t=>{t.preventDefault();let i=new FormData(r),a=String(i.get(`type`)??`SLA_WHATSAPP_3MIN`),o=String(i.get(`clientName`)??``),s=String(i.get(`phone`)??``),c=String(i.get(`partSummary`)??``),l=Math.max(1,Number(i.get(`minutes`)??nh[a].defaultMin));await tl({clientName:o,phone:s,partSummary:c,type:a,durationMinutes:l}),await iu(),n(),M(`Alerta "${nh[a].short}" ativado (${l} min).`,`success`),e()})}})}function ih(e){let t=Date.now(),n=e.filter(e=>e.deadlineAt<=t||e.status===`ATRASADO`).length;return`
    <section class="az-card p-4" aria-label="Radar de SLAs Ativos">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-xl ${n>0?`bg-red-500/20 text-red-500`:`bg-orange-500/15 text-orange-500`}">
            ${O(`Timer`,`h-4 w-4`)}
          </div>
          <div>
            <h2 class="text-sm font-bold text-slate-900 dark:text-slate-100">Radar de SLAs Ativos</h2>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">
              ${e.length===0?`Nenhum SLA pendente agora`:`${e.length} ativo(s)${n>0?` • ${n} atrasado(s)`:``}`}
            </p>
          </div>
        </div>
        <button type="button" data-sla-new class="az-btn-primary !min-h-[40px] !px-3 !py-1.5 text-xs">
          ${O(`Plus`,`h-4 w-4`)} Novo SLA
        </button>
      </div>

      ${e.length===0?`
            <div class="grid grid-cols-3 gap-2">
              <button type="button" data-sla-quick="SLA_WHATSAPP_3MIN" class="az-card-subtle flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center transition hover:border-orange-500">
                <span class="text-xs font-bold text-orange-500">+ 3 min</span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">SLA Zap</span>
              </button>
              <button type="button" data-sla-quick="FOLLOWUP_ORCAMENTO_20MIN" class="az-card-subtle flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center transition hover:border-orange-500">
                <span class="text-xs font-bold text-amber-500">+ 20 min</span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">Follow-up</span>
              </button>
              <button type="button" data-sla-quick="ENTREGA_EM_ROTA" class="az-card-subtle flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center transition hover:border-orange-500">
                <span class="text-xs font-bold text-emerald-500">+ 45 min</span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">Entrega</span>
              </button>
            </div>
          `:`
            <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              ${e.map(e=>{let n=e.deadlineAt-t,r=n<=0||e.status===`ATRASADO`,i=!r&&n<=6e4,a=nh[e.type],o=G(e.phone,e.type===`FOLLOWUP_ORCAMENTO_20MIN`?`E aí! Conseguiu confirmar o orçamento de *${e.partSummary}* pra ${e.clientName}? Nosso próximo motoboy já vai sair!`:e.type===`ENTREGA_EM_ROTA`?`Olá! Passando pra confirmar a previsão de entrega de *${e.partSummary}* na ${e.clientName}. Qualquer urgência me chama aqui!`:`Já estou finalizando sua cotação de *${e.partSummary}* pra ${e.clientName}. Já te mando os valores em seguida!`);return`
                    <article data-sla-card="${w(e.id)}" class="flex flex-col justify-between gap-2 rounded-xl border p-3 transition ${r?`animate-crisis-pulse border-red-500 bg-red-500/10`:i?`border-amber-500 bg-amber-500/10`:`border-slate-200 bg-slate-50 dark:border-[#2A3342] dark:bg-[#11151C]`}">
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">${w(a.short)}</span>
                            <span data-sla-status-badge="${w(e.id)}" class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${r?`bg-red-500/20 text-red-600 dark:text-red-300`:`bg-emerald-500/15 text-emerald-700 dark:text-emerald-300`}">${r?`ATRASADO`:`NO PRAZO`}</span>
                          </div>
                          <p class="mt-1 truncate text-sm font-bold text-slate-900 dark:text-slate-100">${w(e.clientName)}</p>
                          <p class="truncate text-xs text-slate-600 dark:text-slate-400">${w(e.partSummary)}</p>
                        </div>
                        <div data-sla-countdown="${w(e.id)}" class="shrink-0 rounded-lg bg-slate-900 px-2.5 py-1.5 font-mono text-sm font-bold tabular-nums text-white dark:bg-[#0B0E13]">
                          ${C(n)}
                        </div>
                      </div>
                      <div class="flex items-center gap-2">
                        <button type="button" data-sla-done="${w(e.id)}" class="az-btn-secondary flex-1 !min-h-[40px] !py-1.5 text-xs">
                          ${O(`Check`,`h-4 w-4 text-emerald-500`)} Concluir
                        </button>
                        <a href="${w(o)}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[40px] !px-3 !py-1.5 text-xs">
                          ${O(`MessageCircle`,`h-4 w-4`)} Zap
                        </a>
                      </div>
                    </article>
                  `}).join(``)}
            </div>
          `}
    </section>
  `}function ah(e,t){e.querySelector(`[data-sla-new]`)?.addEventListener(`click`,()=>{rh(t)}),e.querySelectorAll(`[data-sla-quick]`).forEach(e=>{e.addEventListener(`click`,()=>{rh(t,{type:e.dataset.slaQuick??`SLA_WHATSAPP_3MIN`})})}),e.querySelectorAll(`[data-sla-done]`).forEach(e=>{e.addEventListener(`click`,async()=>{let n=e.dataset.slaDone;n&&(await nl(n,`CONCLUIDO`),await iu(),M(`SLA concluído!`,`success`),t())})}),k(e)}var oh={objection:()=>j(`objections`),"cross-sell":()=>j(`cross-sell`),whatsapp:()=>{A.whatsappInitialTab=`SLA_3MIN`,j(`whatsapp`)},call:()=>j(`calls`),logistics:()=>{A.routineInitialTab=`logistics`,j(`routine`)}};function sh(e,t){return t.trim()?e.length===0?`
      <div class="mt-3 rounded-xl border border-dashed border-slate-300 px-4 py-5 text-center text-sm text-slate-500 dark:border-[#303949] dark:text-slate-400">
        Nenhum resultado encontrado para "<strong class="text-slate-700 dark:text-slate-200">${w(t)}</strong>". Tente termos como <em>caro</em>, <em>pastilha</em>, <em>atraso</em> ou <em>10/10</em>.
      </div>
    `:`
    <div class="mt-3 space-y-2">
      <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        ${e.length} resultado(s) instantâneo(s)
      </p>
      <div class="grid grid-cols-1 gap-2 md:grid-cols-2">
        ${e.map((e,t)=>`
            <article class="az-card-subtle flex flex-col justify-between gap-2 p-3">
              <div class="min-w-0">
                <span class="inline-flex items-center rounded-md bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">
                  ${w(e.badge)}
                </span>
                <p class="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">${w(e.title)}</p>
                <p class="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">${w(e.subtitle)}</p>
              </div>
              <div class="flex flex-wrap items-center gap-1.5 pt-1">
                <button type="button" data-sr-copy="${t}" class="az-btn-secondary flex-1 !min-h-[38px] !px-2.5 !py-1 text-xs">
                  ${O(`Copy`,`h-3.5 w-3.5`)} Copiar
                </button>
                <a href="${w(G(A.selectedClient?.phone??``,U(e.copyText,{contato:A.selectedClient?.contactName,oficina:A.selectedClient?.name,loja:A.comboConfig?.defaultStoreName,coordenador:A.comboConfig?.defaultCoordinatorName})))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[38px] !px-2.5 !py-1 text-xs">
                  ${O(`MessageCircle`,`h-3.5 w-3.5`)} Zap
                </a>
                <button type="button" data-sr-open="${t}" class="az-btn-primary !min-h-[38px] !px-2.5 !py-1 text-xs">
                  ${O(`ArrowUpRight`,`h-3.5 w-3.5`)} Abrir
                </button>
              </div>
            </article>
          `).join(``)}
      </div>
    </div>
  `:``}async function ch(e){let[t,n,r]=await Promise.all([iu(),lc(v()),rl()]);A.comboConfig=r;let i=r.importedPriorityClients.slice(0,6),a=n.length,o=Math.min(100,Math.round(a/10*100)),s=A.searchQuery,c=s.trim()?await td(s):[];e.innerHTML=`
    <div class="space-y-4">
      <!-- Hero Instant Global Search -->
      <section class="az-card p-4">
        <div class="mb-2.5 flex items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black tracking-tight text-slate-900 sm:text-lg dark:text-white">
              Modo Combate — Acesso em 1 Toque
            </h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Busque objeções, venda agregada, templates Zap, scripts 10/10 e logística em &lt; 100ms.
            </p>
          </div>
          <div class="hidden items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-600 sm:flex dark:text-orange-300">
            ${O(`PhoneCall`,`h-3.5 w-3.5`)} ${a}/10 hoje
          </div>
        </div>

        <div class="relative">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            ${O(`Search`,`h-5 w-5`)}
          </span>
          <input
            type="search"
            data-global-search
            value="${w(s)}"
            placeholder='Buscar agora: "caro", "pastilha", "atraso", "10/10"...'
            class="az-input !min-h-[50px] !pl-11 !pr-11 text-sm font-medium sm:text-base"
            autocomplete="off"
          />
          <button
            type="button"
            data-search-clear
            class="${s?``:`hidden`} absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white"
            aria-label="Limpar busca"
          >
            ${O(`X`,`h-4 w-4`)}
          </button>
        </div>

        <div class="az-scroll-x mt-2.5 flex items-center gap-1.5 pb-0.5">
          ${[`caro`,`pastilha`,`atraso`,`10/10`,`peca errada`,`correia`,`desconto`,`rac`].map(e=>`
              <button
                type="button"
                data-search-chip="${e}"
                class="min-h-[34px] shrink-0 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300 dark:hover:border-orange-500 dark:hover:text-orange-400"
              >${e}</button>
            `).join(``)}
        </div>

        <div data-search-results>${sh(c,s)}</div>
      </section>

      <!-- Live SLA Radar -->
      <div data-home-sla-wrap>${ih(t)}</div>

      <!-- Counter Quick Actions + Daily 10/10 Meter -->
      <section class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <button type="button" data-quick-route="calls" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-orange-500 active:scale-[0.98]">
          <div class="flex w-full items-center justify-between">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">${O(`PhoneCall`,`h-4 w-4`)}</span>
            <span class="text-xs font-black text-orange-500">${a}/10</span>
          </div>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Rotina 10/10</p>
            <div class="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-[#262D3A]">
              <div class="h-full rounded-full bg-orange-500" style="width:${o}%"></div>
            </div>
          </div>
        </button>

        <button type="button" data-quick-wa="builder" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-emerald-500 active:scale-[0.98]">
          <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">${O(`Send`,`h-4 w-4`)}</span>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Orçamento Zap</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400">Meta SLA &lt; 3 min</p>
          </div>
        </button>

        <button type="button" data-quick-routine="logistics" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-red-500 active:scale-[0.98]">
          <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-red-500/15 text-red-500">${O(`Truck`,`h-4 w-4`)}</span>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Crise / Troca</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400">Motoboy &amp; protocolo</p>
          </div>
        </button>

        <button type="button" data-quick-routine="alignment" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-amber-500 active:scale-[0.98]">
          <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">${O(`ClipboardCheck`,`h-4 w-4`)}</span>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Alinhamento 5m</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400">Meio e fim do dia</p>
          </div>
        </button>
      </section>

      <!-- Priority Workshops / RAC from AZ-COMMAND -->
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
              ${O(`Target`,`h-4 w-4`)}
            </span>
            <div>
              <h2 class="text-sm font-bold text-slate-900 dark:text-slate-100">Oficinas Prioritárias / RAC (AZ-COMMAND)</h2>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">
                ${r.importedPriorityClients.length} oficina(s) na lista local • Destaque para RAC Inativo e Em Queda.
              </p>
            </div>
          </div>
          <button type="button" data-quick-route="combo" class="az-btn-secondary !min-h-[38px] !px-3 !py-1.5 text-xs">
            ${O(`Upload`,`h-3.5 w-3.5`)} Importar JSON
          </button>
        </div>

        ${i.length===0?`<p class="text-xs text-slate-500 dark:text-slate-400">Nenhuma oficina importada ainda. Use "Importar JSON" em Combo & Configurações.</p>`:`
              <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                ${i.map((e,t)=>{var n;return`
                    <article class="az-card-subtle flex flex-col justify-between gap-2.5 p-3">
                      <div>
                        <div class="flex items-start justify-between gap-2">
                          <p class="truncate text-sm font-bold text-slate-900 dark:text-slate-100">${w(e.name)}</p>
                          ${(n=e.status)===`RAC_INATIVO`?`<span class="rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-red-600 dark:text-red-300">RAC Inativo</span>`:n===`EM_QUEDA`?`<span class="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">Em Queda</span>`:n===`PROSPECT`?`<span class="rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">Prospect</span>`:`<span class="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Ativo</span>`}
                        </div>
                        <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          ${w(e.contactName)}${e.phone?` • ${w(te(e.phone))}`:``}${typeof e.compDeltaPct==`number`?` • <span class="font-semibold ${e.compDeltaPct<0?`text-red-500`:`text-emerald-500`}">${e.compDeltaPct>0?`+`:``}${e.compDeltaPct}%</span>`:``}
                        </p>
                      </div>
                      <div class="flex items-center gap-2">
                        <button type="button" data-cli-call="${t}" class="az-btn-primary flex-1 !min-h-[40px] !py-1.5 text-xs">
                          ${O(`PhoneCall`,`h-3.5 w-3.5`)} Ligar
                        </button>
                        <a href="${w(G(e.phone,`Fala ${e.contactName}, tudo certo na ${e.name}? Aqui é ${r.defaultCoordinatorName} da ${r.defaultStoreName}.`))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[40px] !px-3 !py-1.5 text-xs">
                          ${O(`MessageCircle`,`h-3.5 w-3.5`)} Zap
                        </a>
                      </div>
                    </article>
                  `}).join(``)}
              </div>
            `}
      </section>
    </div>
  `;let l=c,u=e.querySelector(`[data-global-search]`),d=e.querySelector(`[data-search-clear]`),f=e.querySelector(`[data-search-results]`),p=()=>{f&&(f.querySelectorAll(`[data-sr-copy]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=Number(e.dataset.srCopy),n=l[t];if(!n)return;let i=await W(U(n.copyText,{contato:A.selectedClient?.contactName,oficina:A.selectedClient?.name,loja:r.defaultStoreName,coordenador:r.defaultCoordinatorName}));M(i?`Texto copiado para a área de transferência!`:`Não foi possível copiar.`,i?`success`:`error`)})}),f.querySelectorAll(`[data-sr-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.srOpen),n=l[t];n&&oh[n.type]()})}),k(f))},m=async e=>{A.searchQuery=e,d?.classList.toggle(`hidden`,!e),f&&(e.trim()?(l=await td(e),f.innerHTML=sh(l,e),p()):(l=[],f.innerHTML=``))};u?.addEventListener(`input`,()=>{m(u.value)}),d?.addEventListener(`click`,()=>{u&&(u.value=``,u.focus()),m(``)}),e.querySelectorAll(`[data-search-chip]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.searchChip??``;u&&(u.value=t),m(t)})}),p();let h=e.querySelector(`[data-home-sla-wrap]`),g=async()=>{if(!h)return;let e=await iu();h.innerHTML=ih(e),ah(h,()=>{g()})};h&&ah(h,()=>{g()}),e.querySelectorAll(`[data-quick-route]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.quickRoute;(t===`calls`||t===`combo`)&&j(t)})}),e.querySelector(`[data-quick-wa="builder"]`)?.addEventListener(`click`,()=>{A.whatsappInitialTab=`builder`,j(`whatsapp`)}),e.querySelectorAll(`[data-quick-routine]`).forEach(e=>{e.addEventListener(`click`,()=>{A.routineInitialTab=e.dataset.quickRoutine===`logistics`?`logistics`:`alignment`,j(`routine`)})}),e.querySelectorAll(`[data-cli-call]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.cliCall),n=i[t];n&&(ra(n),j(`calls`))})}),k(e)}var lh=[{id:`ALL`,label:`Todas`},{id:`PRECO`,label:`Preço`},{id:`TEMPO`,label:`Sem Tempo`},{id:`CONCORRENTE`,label:`Fornecedor Fixo`},{id:`DESCONTO`,label:`Desconto`},{id:`PECA_ERRADA`,label:`Peça Errada`},{id:`ATRASO`,label:`Atraso`},{id:`COMP_NEGATIVO`,label:`Oficina Sumiu / RAC`}],uh=`ALL`,dh=``;function eg(e,t){let n=e??{id:``,category:`PRECO`,triggerPhrase:``,rootCause:``,responseScript:``,counterOffer:``,keywords:[]};up({title:e?`Editar Objeção / Crise`:`Nova Objeção / Crise`,subtitle:`Variáveis suportadas: {{contato}}, {{oficina}}, {{horario}}.`,wide:!0,bodyHtml:`
      <form data-obj-form class="space-y-3">
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Tipo</label>
          <select name="category" class="az-input">
            ${lh.filter(e=>e.id!==`ALL`).map(e=>`<option value="${e.id}" ${n.category===e.id?`selected`:``}>${e.label}</option>`).join(``)}
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">O que o cliente disse</label>
          <input type="text" name="triggerPhrase" value="${w(n.triggerPhrase)}" required class="az-input" placeholder='Ex: "Frete tá caro pra uma peça só."' />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">O que está por trás</label>
          <textarea name="rootCause" rows="2" required class="az-input text-xs">${w(n.rootCause)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Resposta Pronta</label>
          <textarea name="responseScript" rows="3" required class="az-input text-xs">${w(n.responseScript)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Contrapartida / Próximo Passo</label>
          <textarea name="counterOffer" rows="2" required class="az-input text-xs">${w(n.counterOffer)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Palavras-chave (vírgula)</label>
          <input type="text" name="keywords" value="${w(n.keywords.join(`, `))}" class="az-input" placeholder="frete, taxa, entrega" />
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-obj-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Objeção</button>
        </div>
      </form>
    `,onMount:(n,r)=>{n.querySelector(`[data-obj-cancel]`)?.addEventListener(`click`,r),n.querySelector(`[data-obj-form]`)?.addEventListener(`submit`,async n=>{n.preventDefault();let i=new FormData(n.currentTarget),a=String(i.get(`category`)),o=String(i.get(`triggerPhrase`)??``).trim(),s=String(i.get(`keywords`)??``).split(`,`).map(e=>e.trim()).filter(Boolean);await ic({id:e?.id||as(`obj`),category:a,triggerPhrase:o,rootCause:String(i.get(`rootCause`)??``).trim(),responseScript:String(i.get(`responseScript`)??``).trim(),counterOffer:String(i.get(`counterOffer`)??``).trim(),keywords:s.length>0?s:[ne(a)]}),V(),r(),M(`Objeção salva no IndexedDB!`,`success`),t()})}})}function tg(e,t,n){if(t!==`ALL`&&e.category!==t)return!1;let r=ne(n);return!r||ne(`${e.triggerPhrase} ${e.rootCause} ${e.responseScript} ${e.counterOffer} ${e.keywords.join(` `)} ${e.category}`).includes(r)}async function ng(e){let[t,n]=await Promise.all([rc(),rl()]);A.comboConfig=n;let r=A.selectedClient,i={contato:r?.contactName||void 0,nome:r?.contactName||void 0,oficina:r?.name||void 0,loja:n.defaultStoreName,coordenador:n.defaultCoordinatorName,horario:b(new Date(Date.now()+15e5))},a=t.filter(e=>tg(e,uh,dh)),o=e=>e.length===0?`<div class="az-card col-span-full p-6 text-center text-sm text-slate-500 dark:text-slate-400">Nenhuma objeção encontrada.</div>`:e.map(e=>{let t=e.category===`PECA_ERRADA`||e.category===`ATRASO`,n=lh.find(t=>t.id===e.category)?.label??e.category,a=U(e.responseScript,i);return`
          <article class="az-card flex flex-col justify-between gap-3 p-4 ${t?`border-red-500/40`:``}">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <span class="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${t?`bg-red-500/20 text-red-600 dark:text-red-300`:e.category===`COMP_NEGATIVO`?`bg-amber-500/20 text-amber-700 dark:text-amber-300`:`bg-orange-500/15 text-orange-600 dark:text-orange-300`}">${w(n)}</span>
                <div class="flex items-center gap-1">
                  <button type="button" data-obj-edit="${w(e.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white" title="Editar">
                    ${O(`Pencil`,`h-4 w-4`)}
                  </button>
                  <button type="button" data-obj-del="${w(e.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-500" title="Excluir">
                    ${O(`Trash2`,`h-4 w-4`)}
                  </button>
                </div>
              </div>

              <!-- 1. What client said -->
              <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#2A3342] dark:bg-[#11151C]">
                <p class="text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">O que o cliente disse</p>
                <p class="mt-0.5 text-sm font-black text-slate-900 dark:text-white">"${w(e.triggerPhrase)}"</p>
              </div>

              <!-- 2. Root cause -->
              <div class="px-1">
                <p class="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">O que está por trás</p>
                <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-300">${w(e.rootCause)}</p>
              </div>

              <!-- 3. Ready response -->
              <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
                <p class="text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Resposta Pronta</p>
                <p class="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-100">${df(e.responseScript,i)}</p>
              </div>

              <!-- 4. Counter-offer -->
              <div class="rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
                <p class="text-[10px] font-bold uppercase tracking-wide text-orange-700 dark:text-orange-300">Contrapartida / Próximo Passo</p>
                <p class="mt-0.5 text-xs font-medium text-slate-800 dark:text-slate-100">${w(e.counterOffer)}</p>
              </div>
            </div>

            <div class="flex gap-2">
              <button type="button" data-obj-copy="${w(e.id)}" class="az-btn-secondary flex-1 text-xs">
                ${O(`Copy`,`h-4 w-4`)} Copiar Resposta
              </button>
              <a href="${w(G(r?.phone??``,a))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp text-xs">
                ${O(`MessageCircle`,`h-4 w-4`)} Zap
              </a>
            </div>
          </article>
        `}).join(``);e.innerHTML=`
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Banco de Objeções &amp; Gestão de Crises</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">${t.length} respostas prontas para ligação, balcão e WhatsApp.</p>
          </div>
          <button type="button" data-new-obj class="az-btn-primary !min-h-[40px] !px-3 text-xs">
            ${O(`Plus`,`h-4 w-4`)} Nova Objeção
          </button>
        </div>

        <div class="relative">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            ${O(`Search`,`h-4 w-4`)}
          </span>
          <input type="search" data-obj-search value="${w(dh)}" placeholder="Buscar: caro, desconto, atraso, errada, boleto..." class="az-input !pl-10" />
        </div>

        <div class="az-scroll-x mt-3 flex items-center gap-1.5 pb-0.5">
          ${lh.map(e=>`
              <button
                type="button"
                data-obj-filter="${e.id}"
                class="min-h-[38px] shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${uh===e.id?`bg-orange-500 text-white`:`border border-slate-300 bg-slate-50 text-slate-700 hover:border-orange-500 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300`}"
              >${e.label}</button>
            `).join(``)}
        </div>
      </section>

      <section data-obj-list class="grid grid-cols-1 gap-3 lg:grid-cols-2">
        ${o(a)}
      </section>
    </div>
  `;let s=()=>{e.querySelectorAll(`[data-obj-copy]`).forEach(e=>{e.addEventListener(`click`,async()=>{let n=t.find(t=>t.id===e.dataset.objCopy);if(!n)return;let r=await W(U(n.responseScript,i));M(r?`Resposta copiada!`:`Falha ao copiar.`,r?`success`:`error`)})}),e.querySelectorAll(`[data-obj-edit]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=t.find(e=>e.id===n.dataset.objEdit);r&&eg(r,()=>void ng(e))})}),e.querySelectorAll(`[data-obj-del]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=t.find(e=>e.id===n.dataset.objDel);r&&dp({title:`Excluir objeção?`,message:`Remover "${r.triggerPhrase}"?`,confirmLabel:`Excluir`,danger:!0,onConfirm:async()=>{await ac(r.id),V(),M(`Objeção removida.`,`info`),ng(e)}})})}),k(e)};e.querySelector(`[data-new-obj]`)?.addEventListener(`click`,()=>{eg(null,()=>void ng(e))}),e.querySelectorAll(`[data-obj-filter]`).forEach(t=>{t.addEventListener(`click`,()=>{uh=t.dataset.objFilter??`ALL`,ng(e)})});let c=e.querySelector(`[data-obj-list]`);e.querySelector(`[data-obj-search]`)?.addEventListener(`input`,e=>{dh=e.currentTarget.value,c&&(c.innerHTML=o(t.filter(e=>tg(e,uh,dh))),s())}),s()}var rg=[{id:`builder`,label:`Montador Orçamento`},{id:`SLA_3MIN`,label:`Trava SLA <3m`},{id:`CONFIRMACAO_TECNICA`,label:`Validação Técnica`},{id:`FOLLOWUP_20MIN`,label:`Follow-up 20m`},{id:`CRISE`,label:`Entrega & Crise`},{id:`CAMPANHA`,label:`Campanhas`}],ig={SLA_3MIN:`Trava de SLA (< 3 min)`,CONFIRMACAO_TECNICA:`Validação Técnica`,ORCAMENTO:`Orçamento`,FOLLOWUP_20MIN:`Follow-up 20 min`,ATRASO_ENTREGA:`Atraso de Entrega`,TROCA_CRISE:`Troca / Crise`,CAMPANHA:`Campanha / RAC`},Q=null,$={partName:``,brand:``,applicationConfirmed:``,priceRaw:``,deliveryEta:`40 min na próxima rota`};function ag(e,t){let n=e??{id:``,category:Q&&Q!==`builder`&&Q!==`CRISE`?Q:`SLA_3MIN`,title:``,body:``,usageCount:0};up({title:e?`Editar Template WhatsApp`:`Novo Template WhatsApp`,subtitle:`Use {{contato}}, {{oficina}}, {{peca}}, {{marca}}, {{valor}}, {{prazo}}, {{horario}}, {{loja}}`,bodyHtml:`
      <form data-wa-tpl-form class="space-y-3">
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Momento / Categoria</label>
          <select name="category" class="az-input">
            ${Object.keys(ig).map(e=>`<option value="${e}" ${n.category===e?`selected`:``}>${ig[e]}</option>`).join(``)}
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Título</label>
          <input type="text" name="title" value="${w(n.title)}" required placeholder="Ex: Confirmação rápida de chassi" class="az-input" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Mensagem</label>
          <textarea name="body" rows="6" required class="az-input text-sm" placeholder="Fala {{contato}}! ...">${w(n.body)}</textarea>
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-tpl-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Template</button>
        </div>
      </form>
    `,onMount:(n,r)=>{n.querySelector(`[data-tpl-cancel]`)?.addEventListener(`click`,r),n.querySelector(`[data-wa-tpl-form]`)?.addEventListener(`submit`,async n=>{n.preventDefault();let i=new FormData(n.currentTarget),a=String(i.get(`category`));await us({id:e?.id||as(`zap`),category:a,title:String(i.get(`title`)??``).trim(),body:String(i.get(`body`)??``).trim(),usageCount:e?.usageCount??0}),V(),r(),M(`Template WhatsApp salvo!`,`success`),t()})}})}async function og(e){let t=await tc();up({title:`Puxar Venda Agregada`,subtitle:`Selecione o combo técnico para anexar ao orçamento.`,wide:!0,bodyHtml:`
      <div class="space-y-2">
        ${t.map(e=>{let t=A.quoteCrossSellDraft.some(t=>t.id===e.id);return`
              <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#2A3342] dark:bg-[#11151C]">
                <div class="min-w-0">
                  <p class="text-sm font-bold text-slate-900 dark:text-white">${w(e.mainPart)}</p>
                  <p class="truncate text-xs text-slate-500 dark:text-slate-400">${w(e.relatedItems.join(`, `))}</p>
                </div>
                <button type="button" data-pick-cs="${w(e.id)}" class="${t?`az-btn-secondary`:`az-btn-primary`} shrink-0 !min-h-[38px] !px-3 text-xs">
                  ${t?`Incluído`:`+ Incluir`}
                </button>
              </div>
            `}).join(``)}
      </div>
    `,onMount:(n,r)=>{n.querySelectorAll(`[data-pick-cs]`).forEach(n=>{n.addEventListener(`click`,()=>{let i=t.find(e=>e.id===n.dataset.pickCs);i&&(ia(i),M(`${i.mainPart} anexado ao orçamento!`,`success`),r(),e())})})}})}function sg(){return b(new Date(Date.now()+15e5))}async function cg(e){Q||=A.whatsappInitialTab;let[t,n]=await Promise.all([ls(),rl()]);A.comboConfig=n;let r=A.selectedClient,i=r?.name??``,a=r?.contactName??``,o=r?.phone??``,s=()=>({oficina:i||void 0,contato:a||void 0,nome:a||void 0,peca:$.partName||void 0,marca:$.brand||void 0,valor:S($.priceRaw)>0?`R$ ${$.priceRaw}`:void 0,prazo:$.deliveryEta||void 0,aplicacao:$.applicationConfirmed||void 0,coordenador:n.defaultCoordinatorName,loja:n.defaultStoreName,horario:sg()}),c=()=>ep({storeName:n.defaultStoreName,clientName:i,contactName:a,partName:$.partName,brand:$.brand,applicationConfirmed:$.applicationConfirmed,priceValue:S($.priceRaw),deliveryEta:$.deliveryEta,crossSellNotes:A.quoteCrossSellDraft.map(e=>`${e.mainPart}: ${e.relatedItems.slice(0,3).join(`, `)}`)}),l=t.filter(e=>Q===`CRISE`?e.category===`ATRASO_ENTREGA`||e.category===`TROCA_CRISE`:Q===`builder`?e.category===`ORCAMENTO`:e.category===Q);e.innerHTML=`
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Central WhatsApp — SLA &lt; 3 min</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">1 toque para copiar ou abrir direto no <code>wa.me/55...</code></p>
          </div>
          <button type="button" data-new-wa-tpl class="az-btn-primary !min-h-[40px] !px-3 text-xs">
            ${O(`Plus`,`h-4 w-4`)} Novo Template
          </button>
        </div>

        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <select data-wa-client-select class="az-input">
            <option value="">Oficina rápida (AZ-COMMAND)</option>
            ${n.importedPriorityClients.map(e=>`<option value="${w(e.id)}" ${r?.id===e.id?`selected`:``}>${w(e.name)}</option>`).join(``)}
          </select>
          <input type="text" data-wa-contact value="${w(a)}" placeholder="Contato ({{contato}})" class="az-input" />
          <input type="tel" data-wa-phone value="${w(o)}" placeholder="WhatsApp 11999999999" class="az-input" />
        </div>
      </section>

      <!-- Tabs -->
      <div class="az-scroll-x flex items-center gap-2 pb-1">
        ${rg.map(e=>`
            <button
              type="button"
              data-wa-tab="${e.id}"
              class="min-h-[42px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${Q===e.id?`bg-emerald-600 text-white shadow-sm`:`border border-slate-300 bg-white text-slate-700 hover:border-emerald-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200`}"
            >${e.label}</button>
          `).join(``)}
      </div>

      <!-- Structured Quote Builder -->
      ${Q===`builder`?`
            <section class="az-card p-4">
              <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-sm font-bold text-slate-900 dark:text-white">Montador de Orçamento Estruturado</h2>
                <button type="button" data-pick-crosssell class="az-btn-secondary !min-h-[38px] !px-3 text-xs text-orange-600 dark:text-orange-400">
                  ${O(`Layers`,`h-3.5 w-3.5`)} Puxar Venda Agregada
                </button>
              </div>

              <div class="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <div class="space-y-3">
                  <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Oficina / Cliente</label>
                    <input type="text" data-q-office value="${w(i)}" placeholder="Ex: Oficina Progresso" class="az-input" />
                  </div>
                  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peça</label>
                      <input type="text" data-q-part value="${w($.partName)}" placeholder="Ex: Kit Pastilha Dianteira" class="az-input" />
                    </div>
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Marca</label>
                      <input type="text" data-q-brand value="${w($.brand)}" placeholder="Ex: Cobreq / Fras-le" class="az-input" />
                    </div>
                  </div>
                  <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Aplicação Confirmada</label>
                    <input type="text" data-q-app value="${w($.applicationConfirmed)}" placeholder="Ex: Onix 1.0 8V 2018 c/ ABS (chassi OK)" class="az-input" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Valor (R$)</label>
                      <input type="text" inputmode="decimal" data-q-price value="${w($.priceRaw)}" placeholder="149,90" class="az-input" />
                    </div>
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Prazo Motoboy</label>
                      <input type="text" data-q-eta value="${w($.deliveryEta)}" placeholder="40 min" class="az-input" />
                    </div>
                  </div>

                  ${A.quoteCrossSellDraft.length>0?`
                        <div class="rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
                          <div class="mb-2 flex items-center justify-between">
                            <span class="text-xs font-bold text-orange-600 dark:text-orange-300">Venda Agregada Anexada (${A.quoteCrossSellDraft.length})</span>
                            <button type="button" data-q-clear-cs class="text-[11px] font-semibold text-slate-500 hover:text-red-500">Limpar</button>
                          </div>
                          <div class="flex flex-wrap gap-1.5">
                            ${A.quoteCrossSellDraft.map(e=>`
                                <span class="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 dark:bg-[#161B22] dark:text-slate-100">
                                  ${w(e.mainPart)}
                                  <button type="button" data-q-rm-cs="${w(e.id)}" class="text-slate-400 hover:text-red-500" aria-label="Remover">&times;</button>
                                </span>
                              `).join(``)}
                          </div>
                        </div>
                      `:``}
                </div>

                <!-- Live Preview -->
                <div class="flex flex-col justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5">
                  <div>
                    <p class="mb-2 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Prévia da Mensagem</p>
                    <pre data-q-preview class="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-800 dark:text-slate-100">${w(c())}</pre>
                  </div>
                  <div class="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button type="button" data-q-copy class="az-btn-secondary flex-1 text-xs">
                      ${O(`Copy`,`h-4 w-4`)} Copiar
                    </button>
                    <a data-q-wa href="${w(G(o,c()))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp flex-1 text-xs">
                      ${O(`MessageCircle`,`h-4 w-4`)} Abrir WhatsApp
                    </a>
                  </div>
                  <button type="button" data-q-create-fup class="az-btn-primary mt-2 w-full text-xs">
                    ${O(`Timer`,`h-4 w-4`)} Criar Alerta Follow-up 20 min no Radar
                  </button>
                </div>
              </div>
            </section>
          `:``}

      <!-- Templates List -->
      <section class="grid grid-cols-1 gap-3 md:grid-cols-2">
        ${l.map(e=>`
            <article class="az-card flex flex-col justify-between gap-3 p-4">
              <div>
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                      ${ig[e.category]}
                    </span>
                    <h3 class="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">${w(e.title)}</h3>
                  </div>
                  <div class="flex items-center gap-1">
                    <button type="button" data-edit-tpl="${w(e.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white" title="Editar">
                      ${O(`Pencil`,`h-4 w-4`)}
                    </button>
                    <button type="button" data-del-tpl="${w(e.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-500" title="Excluir">
                      ${O(`Trash2`,`h-4 w-4`)}
                    </button>
                  </div>
                </div>
                <div data-tpl-preview="${w(e.id)}" class="mt-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-[#11151C] dark:text-slate-200">
                  ${df(e.body,s())}
                </div>
                <p class="mt-1.5 text-[10px] text-slate-400">Copiado/usado: ${e.usageCount}x</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" data-copy-tpl="${w(e.id)}" class="az-btn-secondary flex-1 text-xs">
                  ${O(`Copy`,`h-4 w-4`)} Copiar${e.category===`FOLLOWUP_20MIN`?` + SLA 20m`:``}
                </button>
                <a data-wa-tpl="${w(e.id)}" href="${w(G(o,U(e.body,s())))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp text-xs">
                  ${O(`MessageCircle`,`h-4 w-4`)} WhatsApp
                </a>
              </div>
            </article>
          `).join(``)}
      </section>
    </div>
  `;let u=e.querySelector(`[data-wa-client-select]`),d=e.querySelector(`[data-wa-contact]`),f=e.querySelector(`[data-wa-phone]`),p=e.querySelector(`[data-q-office]`),m=()=>{let t=d?.value.trim()||``,r=f?.value.trim()||``,a=p?.value.trim()||i,o={oficina:a||void 0,contato:t||void 0,nome:t||void 0,peca:$.partName||void 0,marca:$.brand||void 0,valor:S($.priceRaw)>0?`R$ ${$.priceRaw}`:void 0,prazo:$.deliveryEta||void 0,aplicacao:$.applicationConfirmed||void 0,coordenador:n.defaultCoordinatorName,loja:n.defaultStoreName,horario:sg()},s=e.querySelector(`[data-q-preview]`),c=e.querySelector(`[data-q-wa]`);if(s){let e=ep({storeName:n.defaultStoreName,clientName:a,contactName:t,partName:$.partName,brand:$.brand,applicationConfirmed:$.applicationConfirmed,priceValue:S($.priceRaw),deliveryEta:$.deliveryEta,crossSellNotes:A.quoteCrossSellDraft.map(e=>`${e.mainPart}: ${e.relatedItems.slice(0,3).join(`, `)}`)});s.textContent=e,c&&(c.href=G(r,e))}l.forEach(t=>{let n=e.querySelector(`[data-tpl-preview="${t.id}"]`);n&&(n.innerHTML=df(t.body,o));let i=e.querySelector(`[data-wa-tpl="${t.id}"]`);i&&(i.href=G(r,U(t.body,o)))})};u?.addEventListener(`change`,()=>{let e=n.importedPriorityClients.find(e=>e.id===u.value)??null;ra(e),d&&(d.value=e?.contactName??``),f&&(f.value=e?.phone??``),p&&(p.value=e?.name??``),m()}),d?.addEventListener(`input`,m),f?.addEventListener(`input`,m),p?.addEventListener(`input`,m),e.querySelector(`[data-q-part]`)?.addEventListener(`input`,e=>{$.partName=e.currentTarget.value,m()}),e.querySelector(`[data-q-brand]`)?.addEventListener(`input`,e=>{$.brand=e.currentTarget.value,m()}),e.querySelector(`[data-q-app]`)?.addEventListener(`input`,e=>{$.applicationConfirmed=e.currentTarget.value,m()}),e.querySelector(`[data-q-price]`)?.addEventListener(`input`,e=>{$.priceRaw=e.currentTarget.value,m()}),e.querySelector(`[data-q-eta]`)?.addEventListener(`input`,e=>{$.deliveryEta=e.currentTarget.value,m()}),e.querySelector(`[data-pick-crosssell]`)?.addEventListener(`click`,()=>{og(()=>void cg(e))}),e.querySelector(`[data-q-clear-cs]`)?.addEventListener(`click`,()=>{A.quoteCrossSellDraft=[],ta(`quoteDraft`),cg(e)}),e.querySelectorAll(`[data-q-rm-cs]`).forEach(t=>{t.addEventListener(`click`,()=>{t.dataset.qRmCs&&function(e){A.quoteCrossSellDraft=A.quoteCrossSellDraft.filter(t=>t.id!==e),ta(`quoteDraft`)}(t.dataset.qRmCs),cg(e)})}),e.querySelector(`[data-q-copy]`)?.addEventListener(`click`,async()=>{let t=await W(e.querySelector(`[data-q-preview]`)?.textContent??c());M(t?`Orçamento estruturado copiado!`:`Falha ao copiar.`,t?`success`:`error`)}),e.querySelector(`[data-q-create-fup]`)?.addEventListener(`click`,async()=>{await tl({clientName:p?.value.trim()||i||`Cliente Balcão`,phone:f?.value.trim()||o,partSummary:$.partName||`Orçamento enviado`,type:`FOLLOWUP_ORCAMENTO_20MIN`,durationMinutes:20}),await iu(),M(`Alerta de Follow-up 20 min criado no Radar!`,`success`)}),e.querySelectorAll(`[data-wa-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{Q=t.dataset.waTab??`builder`,A.whatsappInitialTab=Q,cg(e)})}),e.querySelector(`[data-new-wa-tpl]`)?.addEventListener(`click`,()=>{ag(null,()=>void cg(e))}),e.querySelectorAll(`[data-edit-tpl]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=t.find(e=>e.id===n.dataset.editTpl);r&&ag(r,()=>void cg(e))})}),e.querySelectorAll(`[data-del-tpl]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=t.find(e=>e.id===n.dataset.delTpl);r&&dp({title:`Excluir template?`,message:`Remover "${r.title}"?`,confirmLabel:`Excluir`,danger:!0,onConfirm:async()=>{await ds(r.id),V(),M(`Template excluído.`,`info`),cg(e)}})})}),e.querySelectorAll(`[data-copy-tpl]`).forEach(r=>{r.addEventListener(`click`,async()=>{let s=t.find(e=>e.id===r.dataset.copyTpl);if(!s)return;let c=await W(U(s.body,{oficina:p?.value.trim()||i||void 0,contato:d?.value.trim()||a||void 0,nome:d?.value.trim()||a||void 0,peca:$.partName||void 0,marca:$.brand||void 0,valor:S($.priceRaw)>0?`R$ ${$.priceRaw}`:void 0,prazo:$.deliveryEta||void 0,coordenador:n.defaultCoordinatorName,loja:n.defaultStoreName,horario:sg()}));await ec(s.id),s.category===`FOLLOWUP_20MIN`?(await tl({clientName:p?.value.trim()||i||`Cliente Balcão`,phone:f?.value.trim()||o,partSummary:$.partName||s.title,type:`FOLLOWUP_ORCAMENTO_20MIN`,durationMinutes:20}),await iu(),M(`Copiado + alerta de 20 min criado no Radar!`,`success`)):M(c?`Mensagem copiada!`:`Falha ao copiar.`,c?`success`:`error`),cg(e)})}),e.querySelectorAll(`[data-wa-tpl]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.waTpl;t&&ec(t)})}),k(e)}var lg=null,ug=0;async function dg(){if(!lg)return;++ug;let e=N(lg);switch(A.route){case`home`:await ch(e);break;case`calls`:await X(e);break;case`whatsapp`:await cg(e);break;case`cross-sell`:await eh(e);break;case`objections`:await ng(e);break;case`routine`:await sp(e);break;case`combo`:await om(e);break;default:await ch(e)}}function e_(){let e=navigator.onLine;document.querySelectorAll(`[data-network-label]`).forEach(t=>{t.textContent=e?`Offline-First Pronto`:`Operando Offline`}),document.querySelectorAll(`[data-network-label-mobile]`).forEach(t=>{t.textContent=e?`Offline Pronto`:`Modo Offline`})}(async function(){if(na(A.theme),lg=document.getElementById(`app`)){try{await rs(),A.comboConfig=await rl()}catch(e){console.error(`Erro ao inicializar IndexedDB:`,e),M(`Erro ao carregar banco local (IndexedDB).`,`error`,5e3)}(function(e){ll=e})(e=>{M(`SLA estourou: ${e.clientName} (${e.partSummary})`,`error`,5e3)}),sl===null&&(iu(),sl=window.setInterval(()=>{ou()},1e3)),ea(`route`,()=>{dg()}),ea(`theme`,()=>{dg()}),ea(`quoteDraft`,()=>{}),window.addEventListener(`online`,()=>{e_(),M(`Conexão restabelecida.`,`info`)}),window.addEventListener(`offline`,()=>{e_(),M(`Sem internet — operando 100% offline!`,`warning`)}),_({immediate:!0,onOfflineReady(){M(`AZ-PLAYBOOK pronto para uso 100% offline!`,`success`)},onNeedRefresh(){M(`Nova versão disponível. Atualize para carregar.`,`info`,4e3)}}),await dg()}})();