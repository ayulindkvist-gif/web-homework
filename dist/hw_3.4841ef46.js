// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"huHYX":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "1d23b73e4841ef46";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"3Aj1C":[function(require,module,exports,__globalThis) {
var _habitListJs = require("./habitList.js");
var _habitFormJs = require("./habitForm.js");
var _profileJs = require("./profile.js");
var _notificationsJs = require("./notifications.js");
var _dragDropJs = require("./dragDrop.js");
function initNavigation() {
    const screenRadios = document.querySelectorAll('.screen-radio');
    const navLinks = document.querySelectorAll('.top-navigation__link, .bottom-navigation__link');
    screenRadios.forEach((radio)=>{
        radio.addEventListener('change', ()=>{
            updateActiveNavLinks();
        });
    });
    function updateActiveNavLinks() {
        const activeScreen = document.querySelector('.screen-radio:checked');
        if (!activeScreen) return;
        navLinks.forEach((link)=>{
            const linkFor = link.getAttribute('for');
            if (linkFor === activeScreen.id) link.classList.add('active');
            else link.classList.remove('active');
        });
    }
    updateActiveNavLinks();
}
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e)=>{
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === '1') document.getElementById('screen-dashboard').checked = true;
        else if (e.key === '2') {
            document.getElementById('screen-form').checked = true;
            window.dispatchEvent(new CustomEvent('openHabitForm'));
        } else if (e.key === '3') document.getElementById('screen-profile').checked = true;
        else if (e.key === 'Escape') document.getElementById('screen-dashboard').checked = true;
    });
}
function init() {
    initNavigation();
    (0, _habitListJs.initHabitList)();
    (0, _habitFormJs.initHabitForm)();
    (0, _profileJs.initProfile)();
    initKeyboardShortcuts();
    (0, _notificationsJs.initNotifications)();
    (0, _dragDropJs.initDragDrop)();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

},{"./habitList.js":"eFA4n","./habitForm.js":"fTeSq","./profile.js":"4gWdG","./notifications.js":"blbje","./dragDrop.js":"2z96e"}],"eFA4n":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "renderHabitList", ()=>renderHabitList);
parcelHelpers.export(exports, "initHabitList", ()=>initHabitList);
var _storeJs = require("./store.js");
var _iconsJs = require("./icons.js");
var _notificationsJs = require("./notifications.js");
const categoryClasses = {
    health: 'habit-item__icon--health',
    productivity: 'habit-item__icon--productivity',
    mindfulness: 'habit-item__icon--mindfulness'
};
function createHabitElement(habit) {
    const article = document.createElement('article');
    article.className = `habit-item${habit.completedToday ? ' habit-item--completed' : ''}`;
    article.dataset.id = habit.id;
    const progressPercent = Math.round(habit.currentProgress / habit.targetProgress * 100);
    const categoryClass = categoryClasses[habit.category] || 'habit-item__icon--health';
    const checkboxWrapper = document.createElement('div');
    checkboxWrapper.className = 'habit-item__checkbox-wrapper';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `habit-${habit.id}`;
    checkbox.className = 'habit-item__checkbox';
    if (habit.completedToday) checkbox.checked = true;
    const checkboxLabel = document.createElement('label');
    checkboxLabel.htmlFor = `habit-${habit.id}`;
    checkboxLabel.className = 'habit-item__checkbox-label';
    checkboxWrapper.appendChild(checkbox);
    checkboxWrapper.appendChild(checkboxLabel);
    const iconWrapper = document.createElement('div');
    iconWrapper.className = `habit-item__icon ${categoryClass}`;
    const iconSvg = (0, _iconsJs.createIconElement)(habit.icon, 'icon');
    if (iconSvg) iconWrapper.appendChild(iconSvg);
    const content = document.createElement('div');
    content.className = 'habit-item__content';
    const title = document.createElement('h3');
    title.className = 'habit-item__title';
    title.textContent = habit.title;
    const category = document.createElement('p');
    category.className = 'habit-item__category';
    category.textContent = habit.categoryName;
    const progress = document.createElement('div');
    progress.className = 'habit-item__progress';
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    const progressFill = document.createElement('div');
    progressFill.className = 'progress-bar__fill';
    progressFill.style.width = `${progressPercent}%`;
    progressBar.appendChild(progressFill);
    const progressText = document.createElement('span');
    progressText.className = 'habit-item__progress-text';
    progressText.textContent = `${habit.currentProgress}/${habit.targetProgress} \u{434}\u{43D}\u{435}\u{439}`;
    progress.appendChild(progressBar);
    progress.appendChild(progressText);
    content.appendChild(title);
    content.appendChild(category);
    content.appendChild(progress);
    const editBtn = document.createElement('button');
    editBtn.className = 'habit-item__edit';
    editBtn.setAttribute('aria-label', "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C");
    editBtn.dataset.edit = habit.id;
    const editIcon = (0, _iconsJs.createIconElement)('icons/edit.svg', 'icon');
    if (editIcon) editBtn.appendChild(editIcon);
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'habit-item__delete';
    deleteBtn.setAttribute('aria-label', "\u0423\u0434\u0430\u043B\u0438\u0442\u044C");
    deleteBtn.dataset.delete = habit.id;
    const deleteSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    deleteSvg.setAttribute('width', '20');
    deleteSvg.setAttribute('height', '20');
    deleteSvg.setAttribute('viewBox', '0 0 24 24');
    deleteSvg.setAttribute('fill', 'none');
    deleteSvg.setAttribute('stroke', 'currentColor');
    deleteSvg.setAttribute('stroke-width', '2');
    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path1.setAttribute('d', 'M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2');
    deleteSvg.appendChild(path1);
    deleteBtn.appendChild(deleteSvg);
    article.appendChild(checkboxWrapper);
    article.appendChild(iconWrapper);
    article.appendChild(content);
    article.appendChild(editBtn);
    article.appendChild(deleteBtn);
    return article;
}
function updateStats() {
    const stats = (0, _storeJs.store).getStats();
    const statValues = document.querySelectorAll('.stat-card__value');
    if (statValues.length >= 3) {
        statValues[0].textContent = stats.completedToday;
        statValues[1].textContent = stats.maxStreak;
        statValues[2].textContent = stats.activeHabits;
    }
}
function renderHabitList(filter = 'all') {
    const container = document.querySelector('.habit-list');
    if (!container) return;
    let habits = (0, _storeJs.store).getHabits();
    if (filter === 'active') habits = habits.filter((h)=>!h.completedToday);
    else if (filter === 'completed') habits = habits.filter((h)=>h.completedToday);
    container.innerHTML = '';
    if (habits.length === 0) {
        container.innerHTML = `
            <div class="habit-list__empty">
                <p>\u{41D}\u{435}\u{442} \u{43F}\u{440}\u{438}\u{432}\u{44B}\u{447}\u{435}\u{43A} \u{434}\u{43B}\u{44F} \u{43E}\u{442}\u{43E}\u{431}\u{440}\u{430}\u{436}\u{435}\u{43D}\u{438}\u{44F}</p>
            </div>
        `;
        return;
    }
    habits.forEach((habit)=>{
        container.appendChild(createHabitElement(habit));
    });
    updateStats();
}
function initHabitList() {
    const container = document.querySelector('.habit-list');
    const filtersContainer = document.querySelector('.filters__group');
    if (container) container.addEventListener('click', async (e)=>{
        const checkbox = e.target.closest('.habit-item__checkbox');
        if (checkbox) {
            const article = checkbox.closest('.habit-item');
            if (!article) return;
            const id = parseInt(article.dataset.id);
            if (isNaN(id)) return;
            const habit = (0, _storeJs.store).getHabitById(id);
            const wasCompleted = habit?.completedToday;
            (0, _storeJs.store).toggleHabitCompletion(id);
            if (!wasCompleted && habit) await (0, _notificationsJs.notifyHabitCompleted)(habit);
            return;
        }
        const editBtn = e.target.closest('[data-edit]');
        if (editBtn) {
            const id = parseInt(editBtn.dataset.edit);
            if (isNaN(id)) return;
            (0, _storeJs.store).setEditingHabit(id);
            document.getElementById('screen-form').checked = true;
            window.dispatchEvent(new CustomEvent('openHabitForm'));
            return;
        }
        const deleteBtn = e.target.closest('[data-delete]');
        if (deleteBtn) {
            const id = parseInt(deleteBtn.dataset.delete);
            if (isNaN(id)) return;
            const modalToggle = document.getElementById('modal-delete-toggle');
            const confirmBtn = document.querySelector('.modal__confirm');
            if (modalToggle && confirmBtn) {
                confirmBtn.dataset.habitId = id;
                modalToggle.checked = true;
            }
        }
    });
    if (filtersContainer) filtersContainer.addEventListener('change', (e)=>{
        if (e.target.name === 'filter') renderHabitList(e.target.value);
    });
    (0, _storeJs.store).subscribe(()=>{
        const activeFilter = document.querySelector('input[name="filter"]:checked');
        renderHabitList(activeFilter ? activeFilter.value : 'all');
    });
    const modalToggle = document.getElementById('modal-delete-toggle');
    const confirmBtn = document.querySelector('.modal__confirm');
    const cancelBtn = document.querySelector('.modal__cancel');
    if (confirmBtn) confirmBtn.addEventListener('click', ()=>{
        const id = parseInt(confirmBtn.dataset.habitId);
        if (!isNaN(id) && id) {
            (0, _storeJs.store).deleteHabit(id);
            if (modalToggle) modalToggle.checked = false;
        }
    });
    if (cancelBtn && modalToggle) cancelBtn.addEventListener('click', ()=>{
        modalToggle.checked = false;
    });
    if (modalToggle) modalToggle.addEventListener('change', (e)=>{
        if (!e.target.checked) {
            if (confirmBtn) delete confirmBtn.dataset.habitId;
        }
    });
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay && modalToggle) modalOverlay.addEventListener('click', (e)=>{
        if (e.target === modalOverlay) modalToggle.checked = false;
    });
    renderHabitList();
}

},{"./store.js":"3VneP","./icons.js":"c2BNn","./notifications.js":"blbje","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3VneP":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "store", ()=>store);
const STORAGE_KEYS = {
    HABITS: 'habitTracker_habits',
    PROFILE: 'habitTracker_profile',
    SETTINGS: 'habitTracker_settings'
};
const defaultHabits = [
    {
        id: 1,
        title: "\u0423\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u0437\u0430\u0440\u044F\u0434\u043A\u0430",
        icon: 'icons/dumbbell.svg',
        category: 'health',
        categoryName: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: false,
        currentProgress: 15,
        targetProgress: 20
    },
    {
        id: 2,
        title: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u043D\u0438\u0433",
        icon: 'icons/book-open.svg',
        category: 'productivity',
        categoryName: "\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435",
        frequency: 'daily',
        reminder: true,
        note: "\u041C\u0438\u043D\u0438\u043C\u0443\u043C 30 \u043C\u0438\u043D\u0443\u0442 \u0432 \u0434\u0435\u043D\u044C",
        completedToday: false,
        currentProgress: 18,
        targetProgress: 20
    },
    {
        id: 3,
        title: "\u041C\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u044F",
        icon: 'icons/leaf.svg',
        category: 'mindfulness',
        categoryName: "\u041E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E\u0441\u0442\u044C",
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: false,
        currentProgress: 13,
        targetProgress: 20
    },
    {
        id: 4,
        title: "\u0417\u0434\u043E\u0440\u043E\u0432\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435",
        icon: 'icons/utensils.svg',
        category: 'health',
        categoryName: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: true,
        currentProgress: 20,
        targetProgress: 20
    },
    {
        id: 5,
        title: "\u041F\u0438\u0442\u044C \u0432\u043E\u0434\u0443 (2 \u043B\u0438\u0442\u0440\u0430)",
        icon: 'icons/tint.svg',
        category: 'health',
        categoryName: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
        frequency: 'daily',
        reminder: true,
        note: '',
        completedToday: false,
        currentProgress: 9,
        targetProgress: 20
    },
    {
        id: 6,
        title: "\u0420\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C",
        icon: 'icons/bullseye.svg',
        category: 'productivity',
        categoryName: "\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435",
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: false,
        currentProgress: 6,
        targetProgress: 20
    }
];
const defaultProfile = {
    name: "\u0418\u0432\u0430\u043D \u0418\u0432\u0430\u043D\u043E\u0432",
    email: 'ivan.ivanov@example.com',
    phone: '+7 (999) 123-45-67',
    motto: "\u041A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u2014 \u044D\u0442\u043E \u043D\u043E\u0432\u0430\u044F \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u0441\u0442\u0430\u0442\u044C \u043B\u0443\u0447\u0448\u0435!",
    goal: '',
    registrationDate: "15 \u044F\u043D\u0432\u0430\u0440\u044F 2024",
    activeDays: 156,
    level: "\u042D\u043A\u0441\u043F\u0435\u0440\u0442"
};
const defaultSettings = {
    dailyReminders: true,
    weeklyReport: true,
    achievements: false,
    emailNotifications: true,
    pushNotifications: true,
    autoComplete: true,
    showPercent: true,
    showMotivation: true,
    publicProfile: true,
    publicStats: false,
    allowFriends: false
};
class Store {
    constructor(){
        this.habits = this.load(STORAGE_KEYS.HABITS) || [
            ...defaultHabits
        ];
        this.profile = this.load(STORAGE_KEYS.PROFILE) || {
            ...defaultProfile
        };
        this.settings = this.load(STORAGE_KEYS.SETTINGS) || {
            ...defaultSettings
        };
        this.listeners = [];
        this.editingHabitId = null;
    }
    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    }
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Failed to save to localStorage');
        }
    }
    subscribe(listener) {
        this.listeners.push(listener);
        return ()=>{
            this.listeners = this.listeners.filter((l)=>l !== listener);
        };
    }
    notify() {
        this.listeners.forEach((listener)=>listener());
    }
    getHabits() {
        return this.habits;
    }
    getHabitById(id) {
        return this.habits.find((h)=>h.id === id);
    }
    addHabit(habit) {
        const newHabit = {
            ...habit,
            id: Date.now() + Math.floor(Math.random() * 1000),
            completedToday: false,
            currentProgress: 0,
            targetProgress: 20
        };
        this.habits.push(newHabit);
        this.save(STORAGE_KEYS.HABITS, this.habits);
        this.notify();
        return newHabit;
    }
    updateHabit(id, updates) {
        const index = this.habits.findIndex((h)=>h.id === id);
        if (index !== -1) {
            this.habits[index] = {
                ...this.habits[index],
                ...updates
            };
            this.save(STORAGE_KEYS.HABITS, this.habits);
            this.notify();
        }
    }
    deleteHabit(id) {
        this.habits = this.habits.filter((h)=>h.id !== id);
        this.save(STORAGE_KEYS.HABITS, this.habits);
        this.notify();
    }
    reorderHabits(draggedId, targetId, insertBefore) {
        const draggedIndex = this.habits.findIndex((h)=>h.id === draggedId);
        const targetIndex = this.habits.findIndex((h)=>h.id === targetId);
        if (draggedIndex === -1 || targetIndex === -1) return;
        const [draggedHabit] = this.habits.splice(draggedIndex, 1);
        let newIndex = this.habits.findIndex((h)=>h.id === targetId);
        if (!insertBefore) newIndex++;
        this.habits.splice(newIndex, 0, draggedHabit);
        this.save(STORAGE_KEYS.HABITS, this.habits);
        this.notify();
    }
    toggleHabitCompletion(id) {
        const habit = this.getHabitById(id);
        if (habit) {
            const wasCompleted = habit.completedToday;
            habit.completedToday = !wasCompleted;
            if (!wasCompleted && habit.currentProgress < habit.targetProgress) habit.currentProgress++;
            this.save(STORAGE_KEYS.HABITS, this.habits);
            this.notify();
        }
    }
    setEditingHabit(id) {
        this.editingHabitId = id;
    }
    getEditingHabit() {
        return this.editingHabitId ? this.getHabitById(this.editingHabitId) : null;
    }
    clearEditingHabit() {
        this.editingHabitId = null;
    }
    getStats() {
        const completedToday = this.habits.filter((h)=>h.completedToday).length;
        const maxStreak = this.habits.length > 0 ? Math.max(...this.habits.map((h)=>h.currentProgress)) : 0;
        const activeHabits = this.habits.length;
        return {
            completedToday,
            maxStreak,
            activeHabits
        };
    }
    getProfile() {
        return this.profile;
    }
    updateProfile(updates) {
        this.profile = {
            ...this.profile,
            ...updates
        };
        this.save(STORAGE_KEYS.PROFILE, this.profile);
        this.notify();
    }
    getSettings() {
        return this.settings;
    }
    updateSettings(updates) {
        this.settings = {
            ...this.settings,
            ...updates
        };
        this.save(STORAGE_KEYS.SETTINGS, this.settings);
        this.notify();
    }
    resetAllData() {
        this.habits = [
            ...defaultHabits
        ];
        this.profile = {
            ...defaultProfile
        };
        this.settings = {
            ...defaultSettings
        };
        localStorage.removeItem(STORAGE_KEYS.HABITS);
        localStorage.removeItem(STORAGE_KEYS.PROFILE);
        localStorage.removeItem(STORAGE_KEYS.SETTINGS);
        this.notify();
    }
}
const store = new Store();

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"c2BNn":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "icons", ()=>icons);
parcelHelpers.export(exports, "createIconElement", ()=>createIconElement);
const icons = {
    'icons/dumbbell.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    'icons/book-open.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    'icons/leaf.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    'icons/edit.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
    'icons/utensils.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3z"></path><path d="M21 15v6"></path></svg>`,
    'icons/tint.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
    'icons/bullseye.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>`,
    'icons/trophy.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`,
    'icons/home.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
    'icons/user.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    'icons/plus-circle.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`,
    'icons/camera.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`
};
function createIconElement(iconPath, className = 'icon') {
    const svgString = icons[iconPath] || icons['icons/edit.svg'];
    if (!svgString) return null;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = svgString.trim();
    const svg = tempDiv.firstElementChild;
    if (svg && svg.tagName === 'svg') {
        const clonedSvg = svg.cloneNode(true);
        clonedSvg.setAttribute('class', className);
        clonedSvg.setAttribute('width', '100%');
        clonedSvg.setAttribute('height', '100%');
        clonedSvg.setAttribute('aria-hidden', 'true');
        return clonedSvg;
    }
    return null;
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"blbje":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "notificationService", ()=>notificationService);
parcelHelpers.export(exports, "initNotifications", ()=>initNotifications);
parcelHelpers.export(exports, "notifyHabitCompleted", ()=>notifyHabitCompleted);
parcelHelpers.export(exports, "testNotification", ()=>testNotification);
var _storeJs = require("./store.js");
class NotificationService {
    constructor(){
        this.isSupported = 'Notification' in window;
        this.permission = this.isSupported ? Notification.permission : 'denied';
        this.reminderIntervals = new Map();
    }
    checkSupport() {
        if (!this.isSupported) {
            console.warn("Notification API \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");
            return false;
        }
        return true;
    }
    async requestPermission() {
        if (!this.checkSupport()) return 'denied';
        if (this.permission === 'granted') return 'granted';
        try {
            this.permission = await Notification.requestPermission();
            return this.permission;
        } catch (error) {
            console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043D\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F:", error);
            return 'denied';
        }
    }
    getPermissionStatus() {
        if (!this.isSupported) return 'unsupported';
        return Notification.permission;
    }
    async sendNotification(title, options = {}) {
        if (!this.checkSupport()) return null;
        if (Notification.permission !== 'granted') {
            const permission = await this.requestPermission();
            if (permission !== 'granted') {
                console.warn("\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043D\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E");
                return null;
            }
        }
        try {
            const defaultOptions = {
                icon: '/icons/trophy.svg',
                badge: '/icons/trophy.svg',
                tag: options.tag || `habit-tracker-${Date.now()}`,
                requireInteraction: false,
                silent: false,
                ...options
            };
            const notification = new Notification(title, defaultOptions);
            notification.onclick = ()=>{
                window.focus();
                notification.close();
                if (options.onClick) options.onClick();
            };
            notification.onerror = (error)=>{
                console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F:", error);
            };
            return notification;
        } catch (error) {
            console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F:", error);
            return null;
        }
    }
    async sendHabitReminder(habit) {
        const settings = (0, _storeJs.store).getSettings();
        if (!settings.pushNotifications) return null;
        return this.sendNotification(`\u{41D}\u{430}\u{43F}\u{43E}\u{43C}\u{438}\u{43D}\u{430}\u{43D}\u{438}\u{435}: ${habit.title}`, {
            body: habit.note || "\u041F\u043E\u0440\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0443!",
            tag: `habit-${habit.id}-${Date.now()}`,
            data: {
                habitId: habit.id
            },
            onClick: ()=>{
                document.getElementById('screen-dashboard').checked = true;
            }
        });
    }
    async sendCompletionNotification(habit) {
        const settings = (0, _storeJs.store).getSettings();
        if (!settings.pushNotifications) return null;
        const messages = [
            "\u041E\u0442\u043B\u0438\u0447\u043D\u043E! \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0439 \u0432 \u0442\u043E\u043C \u0436\u0435 \u0434\u0443\u0445\u0435!",
            "\u041C\u043E\u043B\u043E\u0434\u0435\u0446! \u0415\u0449\u0451 \u043E\u0434\u0438\u043D \u0448\u0430\u0433 \u043A \u0446\u0435\u043B\u0438!",
            "\u0421\u0443\u043F\u0435\u0440! \u041F\u0440\u0438\u0432\u044B\u0447\u043A\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430!",
            "\u041F\u0440\u0435\u043A\u0440\u0430\u0441\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430!"
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        return this.sendNotification(`\u{2713} ${habit.title}`, {
            body: randomMessage,
            tag: `habit-complete-${habit.id}-${Date.now()}`
        });
    }
    async sendStreakNotification(streak) {
        const settings = (0, _storeJs.store).getSettings();
        if (!settings.achievements || !settings.pushNotifications) return null;
        return this.sendNotification("\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0441\u0435\u0440\u0438\u0438!", {
            body: `\u{412}\u{44B} \u{434}\u{43E}\u{441}\u{442}\u{438}\u{433}\u{43B}\u{438} \u{441}\u{435}\u{440}\u{438}\u{438} \u{432} ${streak} \u{434}\u{43D}\u{435}\u{439}! \u{41F}\u{440}\u{43E}\u{434}\u{43E}\u{43B}\u{436}\u{430}\u{439}\u{442}\u{435}!`,
            tag: `streak-notification-${Date.now()}`
        });
    }
    async sendDailyReminder() {
        const settings = (0, _storeJs.store).getSettings();
        if (!settings.dailyReminders || !settings.pushNotifications) return null;
        const habits = (0, _storeJs.store).getHabits();
        const incompleteHabits = habits.filter((h)=>!h.completedToday && h.reminder);
        if (incompleteHabits.length === 0) return this.sendNotification('Habit Tracker', {
            body: "\u0412\u0441\u0435 \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0438 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u044B!",
            tag: 'daily-reminder'
        });
        return this.sendNotification('Habit Tracker', {
            body: `\u{423} \u{432}\u{430}\u{441} ${incompleteHabits.length} \u{43D}\u{435}\u{432}\u{44B}\u{43F}\u{43E}\u{43B}\u{43D}\u{435}\u{43D}\u{43D}\u{44B}\u{445} \u{43F}\u{440}\u{438}\u{432}\u{44B}\u{447}\u{435}\u{43A} \u{43D}\u{430} \u{441}\u{435}\u{433}\u{43E}\u{434}\u{43D}\u{44F}`,
            tag: 'daily-reminder'
        });
    }
    startPeriodicReminders(intervalMinutes = 60) {
        this.stopPeriodicReminders();
        const intervalId = setInterval(()=>{
            const settings = (0, _storeJs.store).getSettings();
            if (settings.dailyReminders && settings.pushNotifications) this.sendDailyReminder();
        }, intervalMinutes * 60000);
        this.reminderIntervals.set('daily', intervalId);
    }
    stopPeriodicReminders() {
        this.reminderIntervals.forEach((intervalId)=>{
            clearInterval(intervalId);
        });
        this.reminderIntervals.clear();
    }
    getStatusMessage() {
        if (!this.isSupported) return {
            status: 'unsupported',
            message: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435"
        };
        switch(Notification.permission){
            case 'granted':
                return {
                    status: 'granted',
                    message: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B"
                };
            case 'denied':
                return {
                    status: 'denied',
                    message: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u044B. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0438\u0445 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430"
                };
            default:
                return {
                    status: 'default',
                    message: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"
                };
        }
    }
}
const notificationService = new NotificationService();
function initNotifications() {
    const settings = (0, _storeJs.store).getSettings();
    if (settings.pushNotifications && notificationService.getPermissionStatus() === 'granted') notificationService.startPeriodicReminders();
}
async function notifyHabitCompleted(habit) {
    return notificationService.sendCompletionNotification(habit);
}
async function testNotification() {
    return notificationService.sendNotification("\u0422\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435", {
        body: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E!",
        tag: `test-${Date.now()}`
    });
}

},{"./store.js":"3VneP","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"fTeSq":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initHabitForm", ()=>initHabitForm);
var _storeJs = require("./store.js");
const categoryNames = {
    health: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
    productivity: "\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435",
    mindfulness: "\u041E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E\u0441\u0442\u044C"
};
function getFormData(form) {
    const formData = new FormData(form);
    const iconInput = form.querySelector('input[name="habit-icon"]:checked');
    const categoryInput = form.querySelector('input[name="habit-category"]:checked');
    const reminderInput = form.querySelector('input[name="reminder"]');
    const noteInput = form.querySelector('#habit-note');
    const nameInput = form.querySelector('#habit-name');
    return {
        title: formData.get('habit-name') || (nameInput ? nameInput.value : ''),
        icon: iconInput ? iconInput.value : 'icons/dumbbell.svg',
        category: categoryInput ? categoryInput.value : 'health',
        categoryName: categoryInput ? categoryNames[categoryInput.value] : "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435",
        frequency: formData.get('frequency') || 'daily',
        reminder: reminderInput ? reminderInput.checked : false,
        note: noteInput ? noteInput.value : ''
    };
}
function populateForm(habit) {
    const form = document.querySelector('.habit-form');
    if (!form || !habit) return;
    const nameInput = form.querySelector('#habit-name');
    if (nameInput) nameInput.value = habit.title;
    const iconInput = form.querySelector(`input[name="habit-icon"][value="${habit.icon}"]`);
    if (iconInput) iconInput.checked = true;
    const categoryInput = form.querySelector(`input[name="habit-category"][value="${habit.category}"]`);
    if (categoryInput) {
        categoryInput.checked = true;
        updateDropdownDisplay(habit.category);
    }
    const frequencyInput = form.querySelector(`input[name="frequency"][value="${habit.frequency}"]`);
    if (frequencyInput) frequencyInput.checked = true;
    const reminderInput = form.querySelector('input[name="reminder"]');
    if (reminderInput) reminderInput.checked = habit.reminder;
    const noteInput = form.querySelector('#habit-note');
    if (noteInput) noteInput.value = habit.note || '';
    updateFormHeader(true);
}
function resetForm() {
    const form = document.querySelector('.habit-form');
    if (!form) return;
    form.reset();
    form.classList.remove('submitted');
    const inputs = form.querySelectorAll('.form-input, .form-select');
    inputs.forEach((input)=>{
        input.classList.remove('touched');
    });
    const dropdownToggle = form.querySelector('#dropdown-toggle');
    if (dropdownToggle) dropdownToggle.checked = false;
    const selectedText = form.querySelector('.custom-dropdown__selected-text');
    if (selectedText) {
        selectedText.textContent = '';
        selectedText.style.display = 'none';
    }
    const placeholder = form.querySelector('.custom-dropdown__selected--placeholder');
    if (placeholder) placeholder.style.display = '';
    (0, _storeJs.store).clearEditingHabit();
    updateFormHeader(false);
}
function updateFormHeader(isEditing) {
    const header = document.querySelector('#form .dashboard-header');
    if (!header) return;
    const title = header.querySelector('.header__title');
    const subtitle = header.querySelector('.header__subtitle');
    if (title) title.textContent = isEditing ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0443" : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443";
    if (subtitle) subtitle.textContent = isEditing ? "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0438" : "\u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043D\u043E\u0432\u0443\u044E \u043F\u043E\u043B\u0435\u0437\u043D\u0443\u044E \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0443";
}
function updateDropdownDisplay(category) {
    const form = document.querySelector('.habit-form');
    if (!form) return;
    const dropdown = form.querySelector('.custom-dropdown');
    if (!dropdown) return;
    const placeholder = dropdown.querySelector('.custom-dropdown__selected--placeholder');
    const selectedText = dropdown.querySelector('.custom-dropdown__selected-text');
    if (!placeholder || !selectedText) return;
    if (category && categoryNames[category]) {
        placeholder.style.display = 'none';
        selectedText.textContent = categoryNames[category];
        selectedText.style.display = 'inline';
    } else {
        placeholder.style.display = '';
        selectedText.style.display = 'none';
        selectedText.textContent = '';
    }
}
function initHabitForm() {
    const form = document.querySelector('.habit-form');
    if (!form) return;
    const nameInput = form.querySelector('#habit-name');
    if (nameInput) nameInput.addEventListener('blur', ()=>{
        nameInput.classList.add('touched');
    });
    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        form.classList.add('submitted');
        const categoryInput = form.querySelector('input[name="habit-category"]:checked');
        if (!nameInput.value.trim()) {
            nameInput.classList.add('touched');
            nameInput.focus();
            return;
        }
        if (!categoryInput) {
            const dropdownToggle = form.querySelector('#dropdown-toggle');
            if (dropdownToggle) dropdownToggle.checked = true;
            return;
        }
        const habitData = getFormData(form);
        const editingHabit = (0, _storeJs.store).getEditingHabit();
        if (editingHabit) (0, _storeJs.store).updateHabit(editingHabit.id, habitData);
        else (0, _storeJs.store).addHabit(habitData);
        resetForm();
        document.getElementById('screen-dashboard').checked = true;
    });
    const cancelBtn = form.querySelector('.btn--secondary');
    if (cancelBtn) cancelBtn.addEventListener('click', ()=>{
        resetForm();
    });
    const categoryOptions = form.querySelectorAll('.custom-dropdown__option input[type="radio"]');
    categoryOptions.forEach((option)=>{
        option.addEventListener('change', (e)=>{
            updateDropdownDisplay(e.target.value);
            const dropdownToggle = form.querySelector('#dropdown-toggle');
            if (dropdownToggle) dropdownToggle.checked = false;
        });
    });
    window.addEventListener('openHabitForm', ()=>{
        const editingHabit = (0, _storeJs.store).getEditingHabit();
        if (editingHabit) populateForm(editingHabit);
        else resetForm();
    });
    const addButtons = document.querySelectorAll('label[for="screen-form"]');
    addButtons.forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            if (!btn.closest('.habit-item')) {
                (0, _storeJs.store).clearEditingHabit();
                setTimeout(()=>{
                    resetForm();
                }, 0);
            }
        });
    });
}

},{"./store.js":"3VneP","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"4gWdG":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initProfile", ()=>initProfile);
var _storeJs = require("./store.js");
var _iconsJs = require("./icons.js");
var _notificationsJs = require("./notifications.js");
function populateProfileForm() {
    const profile = (0, _storeJs.store).getProfile();
    const form = document.querySelector('.profile-form');
    if (!form) return;
    const nameInput = form.querySelector('#profile-name');
    if (nameInput) nameInput.value = profile.name;
    const emailInput = form.querySelector('#profile-email');
    if (emailInput) emailInput.value = profile.email;
    const phoneInput = form.querySelector('#profile-phone');
    if (phoneInput) phoneInput.value = profile.phone;
    const mottoInput = form.querySelector('#profile-motto');
    if (mottoInput) mottoInput.value = profile.motto;
    const goalInput = form.querySelector('#profile-goal');
    if (goalInput) goalInput.value = profile.goal;
    updateAccountStats();
}
function updateAccountStats() {
    const profile = (0, _storeJs.store).getProfile();
    const stats = (0, _storeJs.store).getStats();
    const statValues = document.querySelectorAll('.account-stat-value');
    if (statValues.length >= 3) {
        statValues[0].textContent = profile.registrationDate;
        statValues[1].textContent = `${profile.activeDays} \u{434}\u{43D}\u{435}\u{439}`;
        const trophyIcon = (0, _iconsJs.createIconElement)('icons/trophy.svg', 'account-stat-trophy icon');
        statValues[2].textContent = profile.level;
        if (trophyIcon) {
            statValues[2].appendChild(document.createTextNode(' '));
            statValues[2].appendChild(trophyIcon);
        }
    }
}
function populateSettings() {
    const settings = (0, _storeJs.store).getSettings();
    const settingsSection = document.querySelectorAll('.settings-section');
    const settingsMap = [
        [
            'dailyReminders',
            'weeklyReport',
            'achievements',
            'emailNotifications',
            'pushNotifications'
        ],
        [
            'autoComplete',
            'showPercent',
            'showMotivation'
        ],
        [
            'publicProfile',
            'publicStats',
            'allowFriends'
        ]
    ];
    settingsSection.forEach((section, sectionIndex)=>{
        if (sectionIndex >= settingsMap.length) return;
        const checkboxes = section.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach((checkbox, checkboxIndex)=>{
            const settingKey = settingsMap[sectionIndex][checkboxIndex];
            if (settingKey && settings[settingKey] !== undefined) {
                checkbox.checked = settings[settingKey];
                checkbox.dataset.setting = settingKey;
            }
        });
    });
}
function initProfile() {
    const profileForm = document.querySelector('.profile-form');
    if (!profileForm) return;
    profileForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const nameInput = profileForm.querySelector('#profile-name');
        const emailInput = profileForm.querySelector('#profile-email');
        if (!nameInput.value.trim()) {
            nameInput.focus();
            return;
        }
        if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
            emailInput.focus();
            return;
        }
        const phoneInput = profileForm.querySelector('#profile-phone');
        const mottoInput = profileForm.querySelector('#profile-motto');
        const goalInput = profileForm.querySelector('#profile-goal');
        const profileData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput ? phoneInput.value : '',
            motto: mottoInput ? mottoInput.value : '',
            goal: goalInput ? goalInput.value : ''
        };
        (0, _storeJs.store).updateProfile(profileData);
        showNotification("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D");
    });
    const resetBtn = profileForm.querySelector('.btn--danger');
    if (resetBtn) resetBtn.addEventListener('click', ()=>{
        if (confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B? \u0412\u0441\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u0443\u0434\u0443\u0442 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u043A \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u043C \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F\u043C.")) {
            (0, _storeJs.store).resetAllData();
            populateProfileForm();
            populateSettings();
            showNotification("\u0412\u0441\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B");
        }
    });
    const settingsSections = document.querySelectorAll('.settings-section .settings-group');
    settingsSections.forEach((group)=>{
        group.addEventListener('change', async (e)=>{
            if (e.target.type === 'checkbox' && e.target.dataset.setting) {
                const setting = e.target.dataset.setting;
                if (setting === 'pushNotifications' && e.target.checked) {
                    const permission = await (0, _notificationsJs.notificationService).requestPermission();
                    if (permission !== 'granted') {
                        e.target.checked = false;
                        showNotification("\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430");
                        return;
                    }
                }
                (0, _storeJs.store).updateSettings({
                    [setting]: e.target.checked
                });
                if (setting === 'pushNotifications' && e.target.checked) await (0, _notificationsJs.testNotification)();
            }
        });
    });
    const phoneInput = profileForm.querySelector('#profile-phone');
    if (phoneInput) phoneInput.addEventListener('input', (e)=>{
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value[0] === '7' || value[0] === '8') value = value.substring(1);
            let formatted = '+7';
            if (value.length > 0) formatted += ' (' + value.substring(0, 3);
            if (value.length >= 3) formatted += ') ' + value.substring(3, 6);
            if (value.length >= 6) formatted += '-' + value.substring(6, 8);
            if (value.length >= 8) formatted += '-' + value.substring(8, 10);
            e.target.value = formatted;
        }
    });
    const testNotificationBtn = document.getElementById('test-notification-btn');
    if (testNotificationBtn) testNotificationBtn.addEventListener('click', async ()=>{
        const permission = await (0, _notificationsJs.notificationService).requestPermission();
        if (permission === 'granted') {
            await (0, _notificationsJs.testNotification)();
            showNotification("\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E!");
        } else showNotification("\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430");
    });
    (0, _storeJs.store).subscribe(()=>{
        populateProfileForm();
        populateSettings();
    });
    populateProfileForm();
    populateSettings();
}
function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(()=>{
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(()=>notification.remove(), 300);
    }, 2000);
}

},{"./store.js":"3VneP","./icons.js":"c2BNn","./notifications.js":"blbje","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"2z96e":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "dragDropManager", ()=>dragDropManager);
parcelHelpers.export(exports, "initDragDrop", ()=>initDragDrop);
var _storeJs = require("./store.js");
class DragDropManager {
    constructor(){
        this.isSupported = this.checkDragDropSupport();
        this.draggedElement = null;
        this.draggedId = null;
        this.placeholder = null;
        this.container = null;
    }
    checkDragDropSupport() {
        const div = document.createElement('div');
        return 'draggable' in div && 'ondragstart' in div && 'ondrop' in div;
    }
    init(containerSelector) {
        if (!this.isSupported) {
            console.warn("Drag and Drop API \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");
            return false;
        }
        this.container = document.querySelector(containerSelector);
        if (!this.container) {
            console.warn("\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u0434\u043B\u044F Drag and Drop \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
            return false;
        }
        this.createPlaceholder();
        this.bindContainerEvents();
        return true;
    }
    createPlaceholder() {
        this.placeholder = document.createElement('div');
        this.placeholder.className = 'habit-item habit-item--placeholder';
        this.placeholder.innerHTML = "<span>\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0441\u044E\u0434\u0430</span>";
    }
    makeItemDraggable(element) {
        if (!this.isSupported || !element) return;
        element.setAttribute('draggable', 'true');
        element.classList.add('habit-item--draggable');
        element.addEventListener('dragstart', (e)=>this.handleDragStart(e));
        element.addEventListener('dragend', (e)=>this.handleDragEnd(e));
        element.addEventListener('dragover', (e)=>this.handleDragOver(e));
        element.addEventListener('dragenter', (e)=>this.handleDragEnter(e));
        element.addEventListener('dragleave', (e)=>this.handleDragLeave(e));
        element.addEventListener('drop', (e)=>this.handleDrop(e));
        element.addEventListener('touchstart', (e)=>this.handleTouchStart(e), {
            passive: false
        });
        element.addEventListener('touchmove', (e)=>this.handleTouchMove(e), {
            passive: false
        });
        element.addEventListener('touchend', (e)=>this.handleTouchEnd(e));
    }
    handleDragStart(e) {
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem) return;
        this.draggedElement = habitItem;
        this.draggedId = parseInt(habitItem.dataset.id);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', this.draggedId);
        requestAnimationFrame(()=>{
            habitItem.classList.add('habit-item--dragging');
        });
        this.container.classList.add('habit-list--dragging');
    }
    handleDragEnd(e) {
        if (this.draggedElement) this.draggedElement.classList.remove('habit-item--dragging');
        this.container.classList.remove('habit-list--dragging');
        document.querySelectorAll('.habit-item--drag-over').forEach((el)=>{
            el.classList.remove('habit-item--drag-over');
        });
        if (this.placeholder.parentNode) this.placeholder.remove();
        this.draggedElement = null;
        this.draggedId = null;
    }
    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem || habitItem === this.draggedElement || habitItem === this.placeholder) return;
        const rect = habitItem.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        if (e.clientY < midY) habitItem.parentNode.insertBefore(this.placeholder, habitItem);
        else habitItem.parentNode.insertBefore(this.placeholder, habitItem.nextSibling);
    }
    handleDragEnter(e) {
        e.preventDefault();
        const habitItem = e.target.closest('.habit-item');
        if (habitItem && habitItem !== this.draggedElement && habitItem !== this.placeholder) habitItem.classList.add('habit-item--drag-over');
    }
    handleDragLeave(e) {
        const habitItem = e.target.closest('.habit-item');
        if (habitItem) habitItem.classList.remove('habit-item--drag-over');
    }
    handleDrop(e) {
        e.preventDefault();
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem || habitItem === this.draggedElement) return;
        const targetId = parseInt(habitItem.dataset.id);
        if (isNaN(targetId) || isNaN(this.draggedId)) return;
        const rect = habitItem.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        const insertBefore = e.clientY < midY;
        (0, _storeJs.store).reorderHabits(this.draggedId, targetId, insertBefore);
        this.showReorderFeedback();
    }
    handleTouchStart(e) {
        if (e.touches.length !== 1) return;
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem) return;
        if (e.target.closest('.habit-item__checkbox') || e.target.closest('.habit-item__edit') || e.target.closest('.habit-item__delete')) return;
        this.touchStartTime = Date.now();
        this.touchStartY = e.touches[0].clientY;
        this.touchStartX = e.touches[0].clientX;
        this.touchElement = habitItem;
        this.longPressTimer = setTimeout(()=>{
            this.startTouchDrag(habitItem, e.touches[0]);
        }, 500);
    }
    handleTouchMove(e) {
        if (!this.draggedElement) {
            const deltaY = Math.abs(e.touches[0].clientY - this.touchStartY);
            const deltaX = Math.abs(e.touches[0].clientX - this.touchStartX);
            if (deltaY > 10 || deltaX > 10) clearTimeout(this.longPressTimer);
            return;
        }
        e.preventDefault();
        const touch = e.touches[0];
        const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
        const habitItem = elementBelow?.closest('.habit-item');
        if (habitItem && habitItem !== this.draggedElement && habitItem !== this.placeholder) {
            const rect = habitItem.getBoundingClientRect();
            const midY = rect.top + rect.height / 2;
            if (touch.clientY < midY) habitItem.parentNode.insertBefore(this.placeholder, habitItem);
            else habitItem.parentNode.insertBefore(this.placeholder, habitItem.nextSibling);
        }
    }
    handleTouchEnd(e) {
        clearTimeout(this.longPressTimer);
        if (!this.draggedElement) return;
        let reordered = false;
        if (this.placeholder.parentNode) {
            const items = Array.from(this.container.querySelectorAll('.habit-item:not(.habit-item--placeholder)'));
            const placeholderIndex = Array.from(this.container.children).indexOf(this.placeholder);
            const targetItem = items.find((item)=>{
                const itemIndex = Array.from(this.container.children).indexOf(item);
                return itemIndex === placeholderIndex + 1 || itemIndex === placeholderIndex - 1;
            });
            if (targetItem) {
                const targetId = parseInt(targetItem.dataset.id);
                if (!isNaN(targetId) && !isNaN(this.draggedId)) {
                    const insertBefore = Array.from(this.container.children).indexOf(this.placeholder) < Array.from(this.container.children).indexOf(targetItem);
                    (0, _storeJs.store).reorderHabits(this.draggedId, targetId, insertBefore);
                    reordered = true;
                }
            }
            this.placeholder.remove();
        }
        this.draggedElement.classList.remove('habit-item--dragging');
        this.container.classList.remove('habit-list--dragging');
        this.draggedElement = null;
        this.draggedId = null;
        this.touchElement = null;
        if (reordered) this.showReorderFeedback();
    }
    startTouchDrag(element, touch) {
        this.draggedElement = element;
        const id = parseInt(element.dataset.id);
        if (isNaN(id)) return;
        this.draggedId = id;
        element.classList.add('habit-item--dragging');
        this.container.classList.add('habit-list--dragging');
        navigator.vibrate?.(50);
    }
    bindContainerEvents() {
        this.container.addEventListener('dragover', (e)=>{
            e.preventDefault();
        });
        this.container.addEventListener('drop', (e)=>{
            e.preventDefault();
        });
    }
    showReorderFeedback() {
        const toast = document.createElement('div');
        toast.className = 'drag-feedback-toast';
        toast.textContent = "\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D";
        document.body.appendChild(toast);
        setTimeout(()=>{
            toast.classList.add('drag-feedback-toast--hide');
            setTimeout(()=>toast.remove(), 300);
        }, 1500);
    }
    updateDraggableItems() {
        if (!this.isSupported || !this.container) return;
        const items = this.container.querySelectorAll('.habit-item:not(.habit-item--placeholder)');
        items.forEach((item)=>{
            if (!item.hasAttribute('draggable')) this.makeItemDraggable(item);
        });
    }
    getStatus() {
        return {
            isSupported: this.isSupported,
            message: this.isSupported ? "\u041F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u0439\u0442\u0435 \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0438 \u0434\u043B\u044F \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u0440\u044F\u0434\u043A\u0430" : "\u041F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435"
        };
    }
}
const dragDropManager = new DragDropManager();
function initDragDrop() {
    const initialized = dragDropManager.init('.habit-list');
    const dragHint = document.getElementById('drag-hint');
    if (initialized) {
        const observer = new MutationObserver((mutations)=>{
            mutations.forEach((mutation)=>{
                mutation.addedNodes.forEach((node)=>{
                    if (node.nodeType === 1 && node.classList?.contains('habit-item')) dragDropManager.makeItemDraggable(node);
                });
            });
        });
        const container = document.querySelector('.habit-list');
        if (container) observer.observe(container, {
            childList: true
        });
        dragDropManager.updateDraggableItems();
        if (dragHint) dragHint.style.display = '';
    } else if (dragHint) dragHint.style.display = 'none';
    return initialized;
}

},{"./store.js":"3VneP","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["huHYX","3Aj1C"], "3Aj1C", "parcelRequire79b0", {})

//# sourceMappingURL=hw_3.4841ef46.js.map
