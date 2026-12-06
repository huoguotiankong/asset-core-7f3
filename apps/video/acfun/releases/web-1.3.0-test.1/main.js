/* Tiankong ACFun·网页版 Local-First Test 1.3.0-test.1 (Build 13001) — 100% local, zero GitHub runtime dependency. */

(function(){

/* module: apps/video/acfun/next/acfun_next_core_v100_a1.js */
/** ACFun Next 1.0.0-alpha1 - clean core */
var ACFunNext = {
    name: 'ACFun',
    version: '1.0.0-alpha1',
    buildNumber: 10001,
    build: '2026.08.23-v1.0.0-alpha1',
    runtimeMode: 'clean-next',
    appVersion: '1.9.7',
    channel: 'acfan',
    userMark: 'acfun',
    h5Base: 'https://ac001dhzh5.d24m42dh.work/home',
    webBase: 'https://ac6688.a10hkxu0.work/',
    imageCdn: 'https://cdn.ukaim.com/',
    configUrls: [
        'https://tc-jp-alijs-1375272368.cos.ap-tokyo.myqcloud.com/acfun.json',
        'https://d3q70k4zzxh07f.cloudfront.net/acfun.json'
    ],
    staticApiHosts: [
        'https://sjacfanapi.sexbar.site',
        'https://api2.uszim.com',
        'https://acg.imscc.cc',
        'https://acapp.sexbar.site'
    ],
    ua: 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/122.0 Mobile Safari/537.36',
    repoAsset: 'https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/acfun/assets/',
    cacheSchema: 'acf-next-a1',

    s: function(v, d) {
        if (v === undefined || v === null) return d === undefined ? '' : String(d);
        var x = String(v);
        if (x === 'null' || x === 'undefined') return d === undefined ? '' : String(d);
        return x;
    },
    n: function(v) {
        var s = this.s(v);
        return /^-?\d+$/.test(s) ? Number(s) : s;
    },
    clean: function(v) {
        return this.s(v).replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    },
    html: function(v) {
        return this.clean(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
    },
    pick: function(o, keys, d) {
        o = o || {};
        for (var i = 0; i < keys.length; i++) {
            var v = o[keys[i]];
            if (v !== undefined && v !== null && v !== '' && v !== 'null' && v !== 'undefined') return v;
        }
        return d === undefined ? '' : d;
    },
    deep: function(o, keys, depth) {
        if (o === undefined || o === null || depth > 9) return '';
        if (typeof o !== 'object') return '';
        var wanted = {}, i, k, v;
        for (i = 0; i < keys.length; i++) wanted[String(keys[i]).toLowerCase()] = 1;
        if (!Array.isArray(o)) {
            for (k in o) {
                if (wanted[String(k).toLowerCase()] && o[k] !== undefined && o[k] !== null && o[k] !== '') return o[k];
            }
        }
        if (Array.isArray(o)) {
            for (i = 0; i < o.length; i++) {
                v = this.deep(o[i], keys, depth + 1);
                if (v !== '' && v !== null && v !== undefined) return v;
            }
        } else {
            for (k in o) {
                if (o[k] && typeof o[k] === 'object') {
                    v = this.deep(o[k], keys, depth + 1);
                    if (v !== '' && v !== null && v !== undefined) return v;
                }
            }
        }
        return '';
    },
    first: function(v) {
        if (v === undefined || v === null) return '';
        if (typeof v === 'string' || typeof v === 'number') return this.s(v);
        if (Array.isArray(v)) {
            for (var i = 0; i < v.length; i++) {
                var a = this.first(v[i]);
                if (a) return a;
            }
            return '';
        }
        if (typeof v === 'object') {
            var ks = ['url','path','src','image','img','cover','videoUrl','playUrl','audioUrl'];
            for (var j = 0; j < ks.length; j++) {
                if (v[ks[j]] !== undefined) {
                    var b = this.first(v[ks[j]]);
                    if (b) return b;
                }
            }
        }
        return '';
    },
    arr: function(v) {
        if (Array.isArray(v)) return v;
        if (!v || typeof v !== 'object') return [];
        var keys = ['list','items','records','rows','dataList','videoList','videos','content','resultList','stationList','stations','classTypeList','comicsBaseList','comicsList','fictionList','dynamicList','categoryList','tagList','chapterList','chapters'];
        var i, k, a;
        for (i = 0; i < keys.length; i++) if (Array.isArray(v[keys[i]])) return v[keys[i]];
        for (i = 0; i < keys.length; i++) {
            if (v[keys[i]] && typeof v[keys[i]] === 'object') {
                a = this.arr(v[keys[i]]);
                if (a.length) return a;
            }
        }
        for (k in v) {
            if (Array.isArray(v[k]) && v[k].length) return v[k];
        }
        return [];
    },
    merge: function(a, b) {
        var out = {}, k;
        for (k in (a || {})) out[k] = a[k];
        for (k in (b || {})) if (b[k] !== undefined && b[k] !== null && b[k] !== '') out[k] = b[k];
        return out;
    },
    uniq: function(rows, keyFn) {
        var out = [], seen = {}, i, k;
        for (i = 0; i < (rows || []).length; i++) {
            k = this.s(keyFn(rows[i]));
            if (!k || seen[k]) continue;
            seen[k] = 1;
            out.push(rows[i]);
        }
        return out;
    },
    fmtNum: function(v) {
        var n = Number(v);
        if (!isFinite(n)) return this.s(v);
        if (n >= 100000000) return (n / 100000000).toFixed(n >= 1000000000 ? 0 : 1) + '亿';
        if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 0 : 1) + '万';
        return String(n);
    },
    icon: function(name) {
        return this.repoAsset + name + '.svg';
    },
    page: function(path, params) {
        var u = 'hiker://page/' + path + '?rule=ACFun&simple=true';
        params = params || {};
        for (var k in params) {
            if (params[k] === undefined || params[k] === null || params[k] === '') continue;
            u += '&' + encodeURIComponent(k) + '=' + encodeURIComponent(this.s(params[k]));
        }
        return u;
    },
    param: function(k) {
        try { return this.s(getParam(k, '')); } catch (e) { return ''; }
    },
    pageNo: function() {
        try { return Math.max(1, Number(MY_PAGE || 1) || 1); } catch (e) { return 1; }
    },

    cacheKey: function(k) { return 'acfun_next_cache|' + this.cacheSchema + '|' + k; },
    cacheRead: function(k, freshMs, staleMs) {
        var raw = getItem(this.cacheKey(k), ''), obj = null, age = 1e18;
        if (!raw) return {hit:false, fresh:false, stale:false, data:null, age:age};
        try { obj = JSON.parse(raw); } catch (e) { return {hit:false, fresh:false, stale:false, data:null, age:age}; }
        if (!obj || obj.schema !== this.cacheSchema || obj.data === undefined) return {hit:false, fresh:false, stale:false, data:null, age:age};
        age = Date.now() - Number(obj.ts || 0);
        return {hit:true, fresh:age <= Number(freshMs || 0), stale:age <= Number(staleMs || freshMs || 0), data:obj.data, age:age};
    },
    cacheWrite: function(k, data) {
        if (data === undefined || data === null) return false;
        if (Array.isArray(data) && !data.length) return false;
        try {
            setItem(this.cacheKey(k), JSON.stringify({schema:this.cacheSchema, ts:Date.now(), data:data}));
            return true;
        } catch (e) { return false; }
    },
    cacheClearPrefix: function(prefix) {
        var keys = ['featured','lifan','anime','video','comic','short','community','fiction','audio','search','detail'];
        for (var i = 0; i < keys.length; i++) {
            if (!prefix || keys[i].indexOf(prefix) === 0) {
                try { clearItem(this.cacheKey(keys[i])); } catch (e) {}
            }
        }
    },

    listRead: function(key) {
        try {
            var x = JSON.parse(getItem(key, '[]'));
            return Array.isArray(x) ? x : [];
        } catch (e) { return []; }
    },
    listWrite: function(key, rows, max) {
        try { setItem(key, JSON.stringify((rows || []).slice(0, max || 300))); return true; } catch (e) { return false; }
    },
    upsert: function(rows, item) {
        var out = [item], id = this.s(item && item.id), i;
        for (i = 0; i < (rows || []).length; i++) if (this.s(rows[i] && rows[i].id) !== id) out.push(rows[i]);
        return out;
    },
    favoriteList: function() { return this.listRead('acfun_next_favorites'); },
    historyList: function() { return this.listRead('acfun_next_history'); },
    isFavorite: function(id) {
        var a = this.favoriteList();
        for (var i = 0; i < a.length; i++) if (this.s(a[i].id) === this.s(id)) return true;
        return false;
    },
    toggleFavorite: function(item) {
        var a = this.favoriteList(), id = this.s(item.id), out = [], removed = false;
        for (var i = 0; i < a.length; i++) {
            if (this.s(a[i].id) === id) { removed = true; continue; }
            out.push(a[i]);
        }
        if (!removed) out.unshift(item);
        this.listWrite('acfun_next_favorites', out, 500);
        return !removed;
    },
    addHistory: function(item) {
        this.listWrite('acfun_next_history', this.upsert(this.historyList(), item), 300);
    },

    setDiag: function(k, v) {
        try { setItem('acfun_next_diag|' + k, this.s(v).slice(0, 6000)); } catch (e) {}
    },
    getDiag: function(k) {
        try { return getItem('acfun_next_diag|' + k, ''); } catch (e) { return ''; }
    }
};


/* module: apps/video/acfun/next/acfun_next_protocol_v100_a1.js */
/** ACFun Next 1.0.0-alpha1 - protocol/auth/request */
(function(){
if (typeof ACFunNext !== 'object') throw new Error('ACFunNext core missing');
var A = ACFunNext;

A.safeJson = function(v) {
    if (v === undefined || v === null) return null;
    if (typeof v === 'object') return v;
    var s = String(v).trim();
    if (!s) return null;
    try { return JSON.parse(s); } catch (e) { return null; }
};
A.md5 = function(text) {
    try {
        var md = java.security.MessageDigest.getInstance('MD5');
        var bytes = md.digest(new java.lang.String(String(text || '')).getBytes('UTF-8'));
        var sb = new java.lang.StringBuilder();
        for (var i = 0; i < bytes.length; i++) {
            var v = bytes[i] & 255;
            if (v < 16) sb.append('0');
            sb.append(java.lang.Integer.toHexString(v));
        }
        return String(sb.toString());
    } catch (e) { return ''; }
};
A.deviceId = function() {
    var d = getItem('acfun_next_device_id', '');
    if (d) return d;
    d = A.md5(String(Date.now()) + '-' + String(Math.random()) + '-acfun-next');
    if (!d) d = 'hk' + String(Date.now()) + String(Math.floor(Math.random() * 1000000));
    setItem('acfun_next_device_id', d);
    return d;
};
A.headers = function(noAuth, origin) {
    var ts = String(Date.now()), sub = ts.length >= 8 ? ts.substring(3, 8) : ts;
    var base = origin || getItem('acfun_next_good_host', '') || A.staticApiHosts[0];
    var h = {
        'User-Agent': A.ua,
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json;charset=UTF-8',
        'deviceId': A.deviceId(),
        't': ts,
        's': A.md5(sub),
        'User-Mark': A.userMark,
        'Origin': base,
        'Referer': base.replace(/\/+$/, '') + '/'
    };
    var token = getItem('acfun_next_token', '');
    if (!noAuth && token) h.aut = token;
    return h;
};
A.aesDecrypt = function(src) {
    src = A.s(src).trim();
    if (!src) return '';
    var token = A.s(getItem('acfun_next_token', ''));
    if (token.length < 18) throw new Error('响应需要令牌才能解密');
    var secret = token.substring(2, 18);
    try {
        var keyBytes = new java.lang.String(secret).getBytes('UTF-8');
        var key = new javax.crypto.spec.SecretKeySpec(keyBytes, 'AES');
        var iv = new javax.crypto.spec.IvParameterSpec(keyBytes);
        var cipher = javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
        cipher.init(javax.crypto.Cipher.DECRYPT_MODE, key, iv);
        var enc = java.util.Base64.getDecoder().decode(src.replace(/\s+/g, ''));
        return String(new java.lang.String(cipher.doFinal(enc), 'UTF-8'));
    } catch (e) { throw new Error('encData AES解密失败: ' + A.s(e.message || e)); }
};
A.decodeEnvelope = function(jr) {
    if (!jr || typeof jr !== 'object') return jr;
    if (jr.encData !== undefined && jr.encData !== null && A.s(jr.encData).trim()) {
        var plain = A.aesDecrypt(jr.encData), val = A.safeJson(plain);
        jr.data = val === null ? plain : val;
    }
    return jr;
};
A.storeSession = function(jr) {
    if (!jr || typeof jr !== 'object') return;
    var t = A.deep(jr, ['token','userToken','accessToken'], 0);
    if (typeof t === 'string' && t.length > 16) setItem('acfun_next_token', t);
    var img = A.deep(jr, ['imgDomain','imageDomain','cdnDomain'], 0);
    if (typeof img === 'string' && /^https?:\/\//i.test(img)) setItem('acfun_next_img_domain', img.replace(/\/+$/, ''));
};
A.payload = function(raw) {
    var jr = A.safeJson(raw);
    if (!jr) return null;
    A.storeSession(jr);
    jr = A.decodeEnvelope(jr);
    if (jr.data !== undefined) return jr.data;
    if (jr.result !== undefined && typeof jr.result !== 'string') return jr.result;
    if (jr.rows !== undefined) return jr.rows;
    return jr;
};
A.normalizeHost = function(u) {
    u = A.s(u).trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) return '';
    var m = u.match(/^(https?:\/\/[^/?#]+)/i);
    return m ? m[1].replace(/\/+$/, '') : '';
};
A.extractConfigHosts = function(root) {
    var out = [], seen = {}, wanted = {baseurl:1, apiurl:1, apidomain:1, apihost:1, apibaseuri:1, host:1}, count = 0;
    function add(v) {
        if (typeof v !== 'string') return;
        var h = A.normalizeHost(v);
        if (!h || /\.work$/i.test(h) || seen[h]) return;
        seen[h] = 1; out.push(h);
    }
    function walk(v, depth) {
        if (!v || depth > 7 || count++ > 1200) return;
        if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) walk(v[i], depth + 1); return; }
        if (typeof v !== 'object') return;
        for (var k in v) {
            if (wanted[String(k).toLowerCase()]) {
                if (Array.isArray(v[k])) for (var j = 0; j < v[k].length; j++) add(v[k][j]);
                else add(v[k]);
            }
        }
        for (var k2 in v) if (v[k2] && typeof v[k2] === 'object') walk(v[k2], depth + 1);
    }
    walk(root, 0);
    return out;
};
A.remoteConfig = function(force) {
    var c = A.cacheRead('protocol-config', 6 * 3600 * 1000, 7 * 86400 * 1000);
    if (!force && c.fresh && c.data) return c.data;
    var last = '';
    for (var i = 0; i < A.configUrls.length; i++) {
        try {
            var raw = fetch(A.configUrls[i] + '?_acf=' + Date.now(), {timeout:1800, headers:{'User-Agent':A.ua,'Accept':'application/json,*/*','Cache-Control':'no-cache','X-Config-Channel':A.channel}});
            var j = A.safeJson(raw);
            if (j) { A.cacheWrite('protocol-config', j); return j; }
        } catch (e) { last = A.s(e.message || e); }
    }
    A.setDiag('config_error', last);
    return c.hit ? c.data : {};
};
A.apiHosts = function(forceConfig) {
    var out = [], seen = {};
    function add(h) { h = A.normalizeHost(h); if (!h || /\.work$/i.test(h) || seen[h]) return; seen[h] = 1; out.push(h); }
    add(getItem('acfun_next_manual_host', ''));
    add(getItem('acfun_next_good_host', ''));
    var cfg = A.remoteConfig(!!forceConfig), hs = A.extractConfigHosts(cfg);
    for (var i = 0; i < hs.length; i++) add(hs[i]);
    for (var j = 0; j < A.staticApiHosts.length; j++) add(A.staticApiHosts[j]);
    return out.slice(0, 8);
};
A.isAuthCode = function(code) {
    code = Number(code);
    return code === 301 || code === 302 || code === 401 || code === 403 || code === 1001 || code === 1003;
};
A.rawRequest = function(host, path, params, opt) {
    opt = opt || {}; params = params || {};
    var p = A.s(path).replace(/^\/+/, ''), method = A.s(opt.method || 'GET').toUpperCase();
    var url = host.replace(/\/+$/, '') + '/api/' + p, target = url;
    var options = {timeout:Number(opt.timeout || 2200), headers:A.headers(!!opt.noAuth, host), method:method, withStatusCode:true};
    if (method === 'GET') target = buildUrl(url, params); else options.body = JSON.stringify(params);
    var got = fetch(target, options), wrap = A.safeJson(got);
    if (!wrap) return {ok:false, error:'EMPTY_WRAPPER', url:target, status:0};
    var status = Number(wrap.statusCode || wrap.status || 0), body = wrap.body !== undefined ? wrap.body : got;
    body = body === undefined || body === null ? '' : String(body);
    if (status < 200 || status >= 300) return {ok:false, error:'HTTP_' + status, url:target, status:status, body:body};
    if (!body.trim()) return {ok:false, error:'EMPTY_BODY', url:target, status:status};
    var jr = A.safeJson(body);
    if (!jr) return {ok:false, error:'NON_JSON', url:target, status:status, body:body};
    A.storeSession(jr);
    var code = jr.code !== undefined ? Number(jr.code) : (jr.statusCode !== undefined ? Number(jr.statusCode) : NaN);
    if (A.isAuthCode(code)) return {ok:false, auth:true, error:'AUTH_' + code, url:target, status:status, json:jr, body:body};
    if (!isNaN(code) && code !== 0 && code !== 200) {
        var msg = A.s(jr.message || jr.msg || jr.error || '');
        return {ok:false, business:true, error:'CODE_' + code + (msg ? '_' + msg : ''), url:target, status:status, json:jr, body:body};
    }
    return {ok:true, url:target, status:status, json:jr, body:body};
};
A.ensureTraveler = function(force) {
    if (!force && getItem('acfun_next_token', '')) return true;
    var last = Number(getItem('acfun_next_traveler_ts', '0'));
    if (!force && last && Date.now() - last < 90000) return false;
    setItem('acfun_next_traveler_ts', String(Date.now()));
    var hosts = A.apiHosts(false), did = A.deviceId(), bodies = [
        {deviceId:did, chCode:A.channel},
        {deviceId:did, chCode:A.channel, code:'', bza:'bza'},
        {deviceId:did, chCode:A.channel, ttb:'A'}
    ], errs = [];
    for (var h = 0; h < hosts.length; h++) {
        for (var b = 0; b < bodies.length; b++) {
            try {
                var r = A.rawRequest(hosts[h], 'user/traveler/', bodies[b], {method:'POST', noAuth:true, timeout:2600});
                if (r.ok) {
                    A.storeSession(r.json);
                    if (getItem('acfun_next_token', '')) {
                        setItem('acfun_next_good_host', hosts[h]);
                        A.setDiag('traveler', 'OK ' + hosts[h]);
                        return true;
                    }
                }
                errs.push(hosts[h] + ' ' + (r.error || 'token missing'));
            } catch (e) { errs.push(hosts[h] + ' ' + A.s(e.message || e)); }
        }
    }
    A.setDiag('traveler_error', errs.slice(-12).join('\n'));
    return false;
};
A.api = function(path, params, opt) {
    opt = opt || {}; params = params || {};
    var isTraveler = /^user\/traveler\/?$/i.test(A.s(path));
    if (!opt.noAuth && !isTraveler) A.ensureTraveler(false);
    var hosts = A.apiHosts(false), errs = [], authSeen = false, i, r;
    for (i = 0; i < hosts.length; i++) {
        try {
            r = A.rawRequest(hosts[i], path, params, opt);
            if (r.ok) {
                setItem('acfun_next_good_host', hosts[i]);
                A.setDiag('last_api', (opt.method || 'GET') + ' ' + r.url + ' HTTP ' + r.status);
                var data = A.payload(r.body);
                if (data !== null && data !== undefined) return data;
                errs.push(hosts[i] + ' EMPTY_DATA');
            } else {
                if (r.auth) authSeen = true;
                errs.push(hosts[i] + ' ' + r.error);
            }
        } catch (e) { errs.push(hosts[i] + ' ' + A.s(e.message || e)); }
    }
    if (authSeen && !opt.noAuth && !opt.__retriedAuth && !isTraveler) {
        setItem('acfun_next_token', '');
        setItem('acfun_next_traveler_ts', '0');
        if (A.ensureTraveler(true)) {
            var opt2 = A.merge(opt, {__retriedAuth:true});
            return A.api(path, params, opt2);
        }
    }
    A.setDiag('api_error', A.s(path) + '\n' + errs.slice(-12).join('\n'));
    throw new Error('接口失败 ' + A.s(path) + ': ' + errs.slice(-4).join(' | '));
};
A.tryApi = function(path, params, methods, opt) {
    methods = methods || ['GET']; opt = opt || {};
    var errs = [];
    for (var i = 0; i < methods.length; i++) {
        try { return A.api(path, params, A.merge(opt, {method:methods[i]})); }
        catch (e) { errs.push(methods[i] + ':' + A.s(e.message || e)); }
    }
    throw new Error(errs.join(' | '));
};
})();


/* module: apps/video/acfun/next/acfun_next_provider_v100_a1.js */
/** ACFun Next 1.0.0-alpha1 - provider/model adapters */
(function(){
if (typeof ACFunNext !== 'object' || typeof ACFunNext.api !== 'function') throw new Error('ACFunNext protocol missing');
var A = ACFunNext;

A.mediaLike = function(v) {
    var s = A.s(v).trim();
    return !!s && (/\.(?:m3u8|mp4|m4v|flv|ts)(?:[?#]|$)/i.test(s) || /^(?:jpc|jpd|hls|video|media)\//i.test(s) || /\/api\/m3u8\//i.test(s));
};
A.mediaPath = function(root) {
    root = root || {};
    var known = ['videoUrl','playUrl','videoUri','m3u8Url','m3u8','playPath','sourcePath'], generic = ['path','url'];
    var containers = [root], i, j, v;
    if (root.video && typeof root.video === 'object') containers.push(root.video);
    if (root.videoInfo && typeof root.videoInfo === 'object') containers.push(root.videoInfo);
    if (root.content && typeof root.content === 'object') containers.push(root.content);
    for (i = 0; i < containers.length; i++) {
        for (j = 0; j < known.length; j++) { v = A.first(containers[i][known[j]]); if (v) return v; }
        for (j = 0; j < generic.length; j++) { v = A.first(containers[i][generic[j]]); if (A.mediaLike(v)) return v; }
    }
    for (j = 0; j < known.length; j++) { v = A.first(A.deep(root, [known[j]], 0)); if (v) return v; }
    for (j = 0; j < generic.length; j++) { v = A.first(A.deep(root, [generic[j]], 0)); if (A.mediaLike(v)) return v; }
    return '';
};
A.videoInfo = function(x) {
    x = x || {};
    var v = x.video || x.videoInfo || x.content || x;
    if (v.video && typeof v.video === 'object') v = v.video;
    var u = x.user || x.userInfo || x.blogger || v.user || v.userInfo || {};
    var id = A.pick(v, ['videoId','id','vid','lsjVideoId'], A.pick(x, ['videoId','id','vid'], A.deep(x, ['videoId','lsjVideoId'], 0)));
    var title = A.pick(v, ['videoTitle','title','name','video_title'], A.pick(x, ['videoTitle','title','name'], '未命名视频'));
    var cover = A.first(A.pick(v, ['videoCover','coverImg','videoCoverImg','generatedCoverImg','templateCoverImg','defaultVideoPoster','cover','coverUrl','img','image','poster'], ''));
    if (!cover) cover = A.first(A.deep(x, ['videoCover','coverImg','generatedCoverImg','templateCoverImg','defaultVideoPoster','coverUrl'], 0));
    var author = A.pick(u, ['nickname','nickName','name','username','userName'], A.pick(v, ['authorName','author','userName','nickname'], ''));
    return {
        kind:'video', id:A.s(id), title:A.s(title || '未命名视频'), img:A.s(cover), author:A.s(author),
        duration:A.s(A.pick(v, ['duration','videoDuration','playTime','video_duration'], A.deep(x, ['duration','videoDuration'], 0))),
        watch:A.s(A.pick(v, ['watchNum','viewNum','playNum','fakeWatchNum','statisticsTimes'], A.deep(x, ['watchNum','viewNum','statisticsTimes'], 0))),
        like:A.s(A.pick(v, ['likeNum','likes','favoriteNum','likeCount'], A.deep(x, ['likeNum','likeCount'], 0))),
        uri:A.mediaPath(x), desc:A.s(A.pick(v, ['description','desc','introduction','videoDesc'], '')), raw:x
    };
};
A.comicInfo = function(x) {
    x = x || {};
    var id = A.pick(x, ['comicsId','comicId','id','comic_id'], A.deep(x, ['comicsId','comicId'], 0));
    var title = A.pick(x, ['comicsTitle','comicTitle','title','name','comic_title'], A.deep(x, ['comicsTitle','comicTitle'], 0) || '未命名漫画');
    var cover = A.first(A.pick(x, ['coverImg','comicsCover','comicCover','verticalCover','cover','img','image','poster'], ''));
    if (!cover) cover = A.first(A.deep(x, ['coverImg','comicsCover','comicCover','verticalCover'], 0));
    return {kind:'comic', id:A.s(id), title:A.s(title), img:A.s(cover), author:A.s(A.pick(x, ['authorName','author','nickName','nickname'], '')), desc:A.s(A.pick(x, ['subTitle','subtitle','description','desc','info','introduction'], '')), raw:x};
};
A.fictionInfo = function(x, mode) {
    x = x || {};
    var id = A.pick(x, ['fictionId','bookId','novelId','id'], A.deep(x, ['fictionId','bookId'], 0));
    var title = A.pick(x, ['fictionTitle','bookTitle','bookName','novelTitle','title','name'], A.deep(x, ['fictionTitle','bookTitle'], 0) || '未命名');
    var cover = A.first(A.pick(x, ['fictionImg','fictionCover','fictionCoverImg','coverImg','verticalImg','cover','poster','img'], ''));
    if (!cover) cover = A.first(A.deep(x, ['fictionImg','fictionCover','fictionCoverImg','verticalImg'], 0));
    return {kind:mode === 'audio' ? 'audio' : 'fiction', id:A.s(id), title:A.s(title), img:A.s(cover), author:A.s(A.pick(x, ['authorName','author','nickName','nickname'], '')), desc:A.s(A.pick(x, ['description','desc','info','introduction'], '')), raw:x};
};
A.dynamicInfo = function(x) {
    x = x || {};
    var u = x.user || x.userInfo || x.blogger || {};
    var id = A.pick(x, ['dynamicId','postId','id'], A.deep(x, ['dynamicId','postId'], 0));
    var text = A.pick(x, ['dynamicContent','content','contentText','text','title'], A.deep(x, ['dynamicContent','contentText'], 0));
    var img = A.first(A.pick(x, ['dynamicImg','dynamicImage','cardImg','coverImg','imageUrl','imgUrl','backImg','images','pictures'], ''));
    return {kind:'community', id:A.s(id), title:A.clean(text) || '社区动态', img:A.s(img), author:A.s(A.pick(u, ['nickname','nickName','userName','name'], A.pick(x, ['userName','nickname','authorName'], ''))), like:A.s(A.pick(x, ['likeNum','likeCount','likes'], '')), comment:A.s(A.pick(x, ['commentNum','commentCount','comments'], '')), raw:x};
};

A.cachedList = function(key, freshMs, staleMs, loader) {
    var c = A.cacheRead(key, freshMs, staleMs);
    if (c.fresh && Array.isArray(c.data) && c.data.length) return c.data;
    try {
        var rows = loader() || [];
        rows = Array.isArray(rows) ? rows : A.arr(rows);
        if (rows.length) { A.cacheWrite(key, rows); return rows; }
    } catch (e) { A.setDiag('provider_error', key + '\n' + A.s(e.message || e)); }
    return c.hit && Array.isArray(c.data) ? c.data : [];
};
A.namedRows = function(rows, idKeys, nameKeys) {
    var out = [], i, x, id, name;
    for (i = 0; i < (rows || []).length; i++) {
        x = rows[i] || {}; id = A.pick(x, idKeys, ''); name = A.pick(x, nameKeys, '');
        if (!id || !name || /(?:测试|test|comicsclass|ces\d*|罗峰测试|竖版|竖横|横滑|六宫格|四宫格|两格|专题\d)/i.test(A.s(name))) continue;
        out.push({id:A.s(id), name:A.s(name), raw:x});
    }
    return A.uniq(out, function(z){ return z.id; });
};
A.stations = function(restricted) {
    restricted = restricted ? 1 : 0;
    return A.cachedList('station|' + restricted, 6*3600e3, 7*86400e3, function(){
        var raw = A.tryApi('station/stations', {classifyId:4,page:1,pageSize:40,restricted:restricted}, ['GET','POST'], {timeout:1800});
        return A.namedRows(A.arr(raw), ['stationId','stationID','id'], ['stationName','stationTitle','title','name']);
    });
};
A.catalog = function(kind) {
    kind = kind === 'video' ? 'video' : 'anime';
    var type = kind === 'video' ? 4 : 2;
    return A.cachedList('catalog|' + kind, 6*3600e3, 7*86400e3, function(){
        var raw = A.tryApi('video/classTypeList', {type:type,restricted:0}, ['GET','POST'], {timeout:1800});
        return A.namedRows(A.arr(raw), ['classifyId','classTypeId','videoTypeId','typeId','id'], ['classifyTitle','classTypeTitle','classifyName','classTypeName','videoTypeName','title','name']);
    });
};
A.zones = function(classId) {
    classId = A.s(classId);
    if (!classId) return [];
    return A.cachedList('zones|' + classId, 6*3600e3, 7*86400e3, function(){
        var raw = A.tryApi('video/getZoneListByClassifyId', {classifyId:A.n(classId)}, ['GET','POST'], {timeout:1600});
        var out = A.namedRows(A.arr(raw), ['zoneId','id'], ['zoneTitle','zoneName','title','name']);
        for (var i = 0; i < out.length; i++) out[i].mode = 'zone';
        if (out.length) return out;
        var tags = A.tryApi('video/tags/getTagsZ', {videoTypeId:A.n(classId),classifyId:A.n(classId),restricted:0}, ['GET','POST'], {timeout:1600});
        var rows = A.arr(tags), t = [];
        for (var j = 0; j < rows.length; j++) {
            var n = A.pick(rows[j], ['videoTagName','videoTagValue','tagsTitle','tagTitle','tagName','name','title'], '');
            if (n) t.push({id:A.s(n),name:A.s(n),mode:'tag'});
        }
        return A.uniq(t, function(z){return z.id;});
    });
};
A.comicStations = function() {
    return A.cachedList('comic-stations', 6*3600e3, 7*86400e3, function(){
        var raw = A.tryApi('comics/station/getComicsStations', {}, ['GET','POST'], {timeout:1800});
        return A.namedRows(A.arr(raw), ['stationId','comicsStationId','id'], ['stationName','stationTitle','name','title']);
    });
};
A.fictionTags = function(mode) {
    var type = mode === 'audio' ? 2 : 1;
    return A.cachedList('fiction-tags|' + mode, 6*3600e3, 7*86400e3, function(){
        var raw = A.tryApi('fiction/other/tagList', {fictionType:type,type:type}, ['POST','GET'], {timeout:1800});
        return A.namedRows(A.arr(raw), ['fictionTagId','tagId','categoryId','id'], ['fictionTagName','tagName','categoryName','name','title']);
    });
};
A.communityCategories = function() {
    return A.cachedList('community-categories', 6*3600e3, 7*86400e3, function(){
        var raw = A.tryApi('dynamic/category/tree', {}, ['GET','POST'], {timeout:1800});
        return A.namedRows(A.arr(raw), ['categoryId','dynamicType','id'], ['categoryName','dynamicTypeName','name','title']);
    });
};

A.currentNamed = function(rows, stateKey, allowEmpty) {
    var id = A.s(getMyVar(stateKey, allowEmpty ? '' : (rows[0] ? rows[0].id : ''))), hit = null, i;
    for (i = 0; i < rows.length; i++) if (A.s(rows[i].id) === id) { hit = rows[i]; break; }
    if (!hit && !allowEmpty && rows.length) { hit = rows[0]; putMyVar(stateKey, A.s(hit.id)); }
    return hit;
};
A.sortValue = function() { return Number(getMyVar('acfun_next_sort', '1') || 1); };
A.pageSize = function() { return Math.max(6, Math.min(24, Number(getItem('acfun_next_page_size','10')) || 10)); };

A.listFor = function(section, page) {
    page = Number(page || 1); var size = A.pageSize(), sort = A.sortValue();
    if (section === 'featured' || section === 'lifan') {
        var restricted = section === 'lifan' ? 1 : 0, st = A.currentNamed(A.stations(restricted), 'acfun_next_station_' + section, false);
        if (!st) return [];
        if (page === 1 && st.raw && Array.isArray(st.raw.videoList) && st.raw.videoList.length) return st.raw.videoList.slice(0, size);
        return A.cachedList(section + '|station|' + st.id + '|' + sort + '|' + page, 180e3, 3600e3, function(){
            return A.arr(A.tryApi('station/getStationMore', {stationId:A.n(st.id),page:page,pageNum:page,pageSize:size,sortType:sort,restricted:restricted}, ['GET','POST'], {timeout:2000}));
        });
    }
    if (section === 'anime' || section === 'video') {
        var cls = A.currentNamed(A.catalog(section), 'acfun_next_class_' + section, false);
        if (!cls) return [];
        var zone = A.currentNamed(A.zones(cls.id), 'acfun_next_zone_' + section, true), p, route, key;
        if (zone && zone.mode === 'zone') {
            route = 'video/queryVideoByZone'; p = {page:page,pageNum:page,pageSize:size,zoneId:A.n(zone.id),classifyId:A.n(cls.id),sortType:sort};
            key = section + '|zone|' + cls.id + '|' + zone.id + '|' + sort + '|' + page;
        } else if (zone) {
            route = 'video/tagTitleList'; p = {page:page,pageNum:page,pageSize:size,tagsTitle:zone.name,classifyId:A.n(cls.id),sortType:sort,restricted:0};
            key = section + '|tag|' + cls.id + '|' + zone.name + '|' + sort + '|' + page;
        } else {
            route = 'video/getByClassify'; p = {classifyId:A.n(cls.id),page:page,pageNum:page,pageSize:size,sortType:sort,restricted:0};
            key = section + '|class|' + cls.id + '|' + sort + '|' + page;
        }
        return A.cachedList(key, 180e3, 3600e3, function(){ return A.arr(A.tryApi(route, p, ['GET','POST'], {timeout:2000})); });
    }
    if (section === 'comic') {
        var cs = A.currentNamed(A.comicStations(), 'acfun_next_comic_station', false);
        if (!cs) return [];
        if (page === 1 && cs.raw && Array.isArray(cs.raw.comicsBaseList) && cs.raw.comicsBaseList.length) return cs.raw.comicsBaseList.slice(0, size);
        return A.cachedList('comic|station|' + cs.id + '|' + sort + '|' + page, 180e3, 3600e3, function(){
            return A.arr(A.tryApi('comics/station/getStationComicsMore', {stationId:A.n(cs.id),page:page,pageNum:page,pageSize:size,sortType:sort}, ['GET','POST'], {timeout:2100}));
        });
    }
    if (section === 'short') {
        var lt = Number(getMyVar('acfun_next_short_type','2') || 2);
        return A.cachedList('short|' + lt + '|' + page, 90e3, 1200e3, function(){
            return A.arr(A.tryApi('video/list', {page:page,pageNum:page,pageSize:15,loadType:lt}, ['GET','POST'], {timeout:2000}));
        });
    }
    if (section === 'community') {
        var cat = A.s(getMyVar('acfun_next_community_cat','')), cp = {page:page,pageNum:page,pageSize:size,limit:size};
        if (cat) { cp.categoryId = A.n(cat); cp.dynamicType = A.n(cat); }
        return A.cachedList('community|' + cat + '|' + page, 90e3, 1200e3, function(){ return A.arr(A.tryApi('community/dynamic/list', cp, ['GET','POST'], {timeout:2100})); });
    }
    if (section === 'fiction' || section === 'audio') {
        var tag = A.s(getMyVar('acfun_next_fiction_tag_' + section, '')), fp = {page:page,pageNum:page,pageSize:size,limit:size,sortType:1,fictionType:section === 'audio' ? 2 : 1};
        if (tag) { fp.tagId = A.n(tag); fp.fictionTagId = A.n(tag); fp.categoryId = A.n(tag); }
        if (section === 'audio') fp.isAudio = 1;
        return A.cachedList(section + '|list|' + tag + '|' + page, 120e3, 3600e3, function(){ return A.arr(A.tryApi('fiction/base/findList', fp, ['POST','GET'], {timeout:2200})); });
    }
    return [];
};

A.videoSearch = function(q, page) {
    var size = A.pageSize(), tries = [
        ['video/queryVideoByTitle',{page:page,pageNum:page,pageSize:size,title:q,keyword:q,videoType:1},['GET','POST']],
        ['search/keyWordV2',{page:page,pageNum:page,pageSize:size,searchWord:q,keyword:q,keyWord:q,searchType:1},['GET','POST']],
        ['search/keyWord',{page:page,pageNum:page,pageSize:size,searchWord:q,keyword:q,keyWord:q,searchType:1},['GET','POST']]
    ];
    for (var i = 0; i < tries.length; i++) {
        var key = 'search|video|' + q + '|' + page + '|' + i, c = A.cacheRead(key, 120e3, 900e3);
        if (c.fresh && Array.isArray(c.data) && c.data.length) return c.data;
        try { var rows = A.arr(A.tryApi(tries[i][0], tries[i][1], tries[i][2], {timeout:2000})); if (rows.length) {A.cacheWrite(key,rows); return rows;} } catch (e) {}
        if (c.hit && Array.isArray(c.data) && c.data.length) return c.data;
    }
    return [];
};
A.searchFor = function(kind, q, page) {
    if (kind === 'video') return A.videoSearch(q, page);
    var p = {page:page,pageNum:page,pageSize:12,keyword:q,title:q};
    if (kind === 'comic') { p.comicsTitle = q; return A.cachedList('search|comic|'+q+'|'+page,120e3,900e3,function(){return A.arr(A.tryApi('comics/base/findList',p,['GET','POST'],{timeout:2200}));}); }
    if (kind === 'fiction' || kind === 'audio') { p.fictionTitle=q;p.fictionType=kind==='audio'?2:1;if(kind==='audio')p.isAudio=1;return A.cachedList('search|'+kind+'|'+q+'|'+page,120e3,900e3,function(){return A.arr(A.tryApi('fiction/base/findList',p,['POST','GET'],{timeout:2200}));}); }
    if (kind === 'community') { p.content=q;return A.cachedList('search|community|'+q+'|'+page,120e3,900e3,function(){return A.arr(A.tryApi('community/dynamic/list',p,['GET','POST'],{timeout:2200}));}); }
    return [];
};

A.objectFromApi = function(cacheKey, path, paramList, methods) {
    var c = A.cacheRead('detail|' + cacheKey, 600e3, 86400e3);
    if (c.fresh && c.data && typeof c.data === 'object') return c.data;
    for (var i = 0; i < paramList.length; i++) {
        try { var o = A.tryApi(path, paramList[i], methods, {timeout:2400}); if (o && typeof o === 'object') { A.cacheWrite('detail|' + cacheKey, o); return o; } } catch (e) {}
    }
    return c.hit && c.data && typeof c.data === 'object' ? c.data : {};
};
A.videoObject = function(id, seed) {
    seed = seed || {};
    var full = A.objectFromApi('video|' + id, 'video/getVideoById', [{videoId:A.n(id)},{id:A.n(id)}], ['GET','POST']);
    return A.merge(seed, full);
};
A.comicObject = function(id, seed) {
    seed = seed || {};
    return A.merge(seed, A.objectFromApi('comic|' + id, 'comics/base/info', [{comicsId:A.n(id)},{comicId:A.n(id)},{id:A.n(id)}], ['POST','GET']));
};
A.fictionObject = function(id, seed) {
    seed = seed || {};
    return A.merge(seed, A.objectFromApi('fiction|' + id, 'fiction/base/info', [{fictionId:A.n(id)},{bookId:A.n(id)},{id:A.n(id)}], ['POST','GET']));
};
})();
(function(){
var A=ACFunNext;
A.stationVideos=function(st,page,restricted){
    page=Number(page||1);restricted=restricted?1:0;if(!st||!st.id)return[];var size=A.pageSize();
    if(page===1&&st.raw&&Array.isArray(st.raw.videoList)&&st.raw.videoList.length)return st.raw.videoList.slice(0,Math.max(6,size));
    return A.cachedList('station-videos|'+restricted+'|'+st.id+'|'+page,180e3,3600e3,function(){return A.arr(A.tryApi('station/getStationMore',{stationId:A.n(st.id),page:page,pageNum:page,pageSize:size,sortType:A.sortValue(),restricted:restricted},['GET','POST'],{timeout:2100}));});
};
A.hotSearch=function(){
    return A.cachedList('search-hot',900e3,86400e3,function(){return A.arr(A.tryApi('search/hot/list',{page:1,pageSize:20},['GET','POST'],{timeout:1800}));});
};
A.videoComments=function(id,page,sort){
    var p={videoId:A.n(id),page:page,pageNum:page,pageSize:20,sortType:sort==='new'?'new':'hot'};
    return A.cachedList('comments|video|'+id+'|'+sort+'|'+page,90e3,900e3,function(){return A.arr(A.tryApi('video/commentList',p,['GET','POST'],{timeout:2100}));});
};
A.dynamicObject=function(id,seed){
    seed=seed||{};return A.merge(seed,A.objectFromApi('dynamic|'+id,'community/dynamic/dynamicInfo',[{dynamicId:A.n(id)},{id:A.n(id)},{postId:A.n(id)}],['GET','POST']));
};
A.dynamicComments=function(id,page){
    return A.cachedList('comments|dynamic|'+id+'|'+page,90e3,900e3,function(){return A.arr(A.tryApi('community/dynamic/commentList',{dynamicId:A.n(id),page:page,pageNum:page,pageSize:20},['GET','POST'],{timeout:2100}));});
};
})();


/* module: apps/video/acfun/next/acfun_next_media_v100_a1.js */
/** ACFun Next 1.0.0-alpha1 - image/playback/readers */
(function(){
if (typeof ACFunNext !== 'object' || typeof ACFunNext.videoInfo !== 'function') throw new Error('ACFunNext provider missing');
var A = ACFunNext;
A.bootUrl='';
A.bootVer = 8000;

A.absImage = function(raw, domain) {
    var s = A.s(raw).trim().replace(/\\\//g, '/');
    if (!s) return '';
    if (s.indexOf('//') === 0) return 'https:' + s;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^\/?jhimage\//i.test(s)) return A.imageCdn + s.replace(/^\/+/, '');
    var d = A.s(domain || getItem('acfun_next_img_domain','')).replace(/\/+$/, '');
    if (!d) d = A.imageCdn.replace(/\/+$/, '');
    return d + '/' + s.replace(/^\/+/, '');
};
A.image = function(raw, domain) {
    var url = A.absImage(raw, domain);
    if (!url) return '';
    var cacheUri = 'hiker://files/cache/acfun_next_img/' + A.md5(url) + '.img', abs = '';
    try {
        if (fileExist(cacheUri)) return getPath(cacheUri);
        abs = getPath(cacheUri);
    } catch (e) {}
    var good = getItem('acfun_next_good_host','') || A.staticApiHosts[0];
    var h = {'User-Agent':A.ua,'Referer':good.replace(/\/+$/,'')+'/','Origin':good};
    try {
        return $(url, h).image(function(cacheAbs){ return $.require('acfunImageDecoder?rule=ACFun').image(cacheAbs); }, abs);
    } catch (e2) {
        A.setDiag('image_error', url + '\n' + A.s(e2.message || e2));
        return url;
    }
};
A.playerHeaders = function() {
    var h = getItem('acfun_next_good_host','') || A.staticApiHosts[0];
    return {
        'User-Agent':'Mozilla/5.0 (Linux; Android 12; SM-G9750 Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/89.0.4389.72 Mobile Safari/537.36',
        'Referer':h.replace(/\/+$/,'')+'/',
        'Origin':h
    };
};
A.decodePlayUrl = function(path) {
    path = A.s(path).trim();
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) {
        if (/\/api\/m3u8\//i.test(path) || /\.(?:m3u8|mp4)(?:[?#]|$)/i.test(path)) return path;
    }
    var h = getItem('acfun_next_good_host','') || A.staticApiHosts[0];
    return h.replace(/\/+$/,'') + '/api/m3u8/h5/decode?path=' + encodeURIComponent(path);
};
A.play = function(id, raw, direct) {
    id = A.s(id); var obj = A.safeJson(raw) || raw || {}, path = '';
    if (A.mediaLike(direct)) path = A.s(direct);
    if (!path) path = A.mediaPath(obj);
    var used = path ? 'seed' : '';
    if (!path && id) {
        try { var g = A.tryApi('video/can/watch', {videoId:A.n(id)}, ['GET'], {timeout:1900}); path = A.mediaPath(g) || A.first(g && g.path !== undefined ? g.path : g); if (path) used='watch-get'; } catch (e) {}
    }
    if (!path && id) {
        try { var p = A.tryApi('video/can/watch', {videoId:A.n(id)}, ['POST'], {timeout:1900}); path = A.mediaPath(p) || A.first(p && p.path !== undefined ? p.path : p); if (path) used='watch-post'; } catch (e2) {}
    }
    var url = A.decodePlayUrl(path);
    A.setDiag('play', JSON.stringify({id:id,used:used,path:path,url:url}));
    if (!url) return 'toast://未获取到播放地址';
    return JSON.stringify({urls:[url], names:['播放'], headers:[A.playerHeaders()]});
};
A.playLazy = function(info) {
    var raw = JSON.stringify(info.raw || {});
    return $('hiker://empty#noLoading#').lazyRule(function(id,title,img,uri,raw,boot,ver){
        try {
            var __w=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/ACFun·网页版/main.js"));var ACFunNext=__w.__next||ACFunNext;var ACFunWebNative=__w;
            ACFunNext.addHistory({kind:'video',id:String(id),title:String(title),img:String(img),uri:String(uri||''),data:String(raw),ts:Date.now()});
            return ACFunNext.play(String(id),String(raw),String(uri||''));
        } catch(e) { return 'toast://播放失败：'+String(e.message||e); }
    }, A.s(info.id), A.s(info.title), A.s(info.img), A.s(info.uri), raw, A.bootUrl, A.bootVer);
};
A.favoriteLazy = function(item) {
    return $('hiker://empty#noLoading#').lazyRule(function(data,boot,ver){
        try {
            var __w=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/ACFun·网页版/main.js"));var ACFunNext=__w.__next||ACFunNext;var ACFunWebNative=__w;
            var x=JSON.parse(String(data)); var on=ACFunNext.toggleFavorite(x); refreshPage(false); return 'toast://'+(on?'已收藏':'已取消收藏');
        } catch(e) { return 'toast://操作失败：'+String(e.message||e); }
    }, JSON.stringify(item || {}), A.bootUrl, A.bootVer);
};

A.chapterRows = function(root, type) {
    var out=[], seen={}, count=0;
    function walk(v,d){
        if (v===undefined || v===null || d>10 || count>12000) return;
        if (Array.isArray(v)) { for(var i=0;i<v.length;i++) walk(v[i],d+1); return; }
        if (typeof v!=='object') return; count++;
        var id = type==='comic' ? A.pick(v,['chapterId','comicsChapterId','comicChapterId','id'],'') : A.pick(v,['chapterId','fictionChapterId','id'],'');
        var title = A.pick(v,['chapterTitle','chapterName','title','name'],'');
        if (id && !seen[A.s(id)]) { seen[A.s(id)]=1; out.push({id:A.s(id),title:A.s(title||('第'+(out.length+1)+'章')),raw:v}); }
        for(var k in v) if(v[k]&&typeof v[k]==='object') walk(v[k],d+1);
    }
    walk(root,0); return out;
};
A.comicChapter = function(comicsId, chapterId) {
    return A.objectFromApi('comic-chapter|'+comicsId+'|'+chapterId, 'comics/base/chapterInfo', [
        {chapterId:A.n(chapterId)},
        {comicsId:A.n(comicsId),chapterId:A.n(chapterId)},
        {comicId:A.n(comicsId),chapterId:A.n(chapterId)}
    ], ['POST','GET']);
};
A.comicImages = function(root) {
    var out=[], seen={}, domain=A.s(A.pick(root||{},['domain','imgDomain','imageDomain'],'')||''), count=0;
    function add(s){ s=A.s(s).trim(); if(!s||seen[s])return; if(!(/^(https?:)?\/\//i.test(s)||/\.(?:png|jpe?g|webp|gif)(?:[?#]|$)/i.test(s)||/^(?:jhimage|comic|comics|image|img)\//i.test(s)))return; seen[s]=1;out.push(A.absImage(s,domain)); }
    function walk(v,k,d){
        if(v===undefined||v===null||d>11||count>16000)return;
        if(typeof v==='string'){if(/img|image|pic|picture|url|path/i.test(A.s(k)))add(v);return;}
        if(Array.isArray(v)){for(var i=0;i<v.length;i++){if(typeof v[i]==='string')add(v[i]);else walk(v[i],k,d+1);}return;}
        if(typeof v!=='object')return;count++;
        for(var key in v)walk(v[key],key,d+1);
    }
    if(root&&Array.isArray(root.imgList))for(var i=0;i<root.imgList.length;i++)add(root.imgList[i]);
    walk(root,'',0);return out;
};
A.fictionChapter = function(fid,cid) {
    return A.objectFromApi('fiction-chapter|'+fid+'|'+cid,'fiction/base/chapterInfo',[
        {fictionId:A.n(fid),chapterId:A.n(cid)},
        {chapterId:A.n(cid)},
        {fictionId:A.n(fid),fictionChapterId:A.n(cid)}
    ],['POST','GET']);
};
A.fictionPayload = function(root) {
    var texts=[], audios=[], images=[], seenT={},seenA={},seenI={},count=0;
    var base=A.s(A.pick(root||{},['playbackDomain','audioDomain','mediaDomain'],'')||''), auth=A.s(A.pick(root||{},['playbackAuthKey','authKey','auth_key'],'')||'');
    function add(a,seen,s){s=A.s(s).trim();if(s&&!seen[s]){seen[s]=1;a.push(s);}}
    function join(b,p){p=A.s(p).trim();if(!p)return'';if(p.indexOf('//')===0)return'https:'+p;if(/^https?:\/\//i.test(p))return p;if(b&&/^https?:\/\//i.test(b))return b.replace(/\/+$/,'')+'/'+p.replace(/^\/+/, '');return p;}
    function walk(v,key,d){
        if(v===undefined||v===null||d>11||count>16000)return;
        if(typeof v==='string'){
            var s=v.trim(), low=A.s(key).toLowerCase();
            if(/content|text|body|paragraph/.test(low)&&s&&!/^https?:\/\//i.test(s)&&s.length>1)add(texts,seenT,s);
            if(/audio|sourcepath|playpath|audiourl|mediaurl|url|path/.test(low)&&(/\.(?:mp3|m4a|aac|wav|ogg|flac|m3u8)(?:[?#]|$)/i.test(s)||/audio|sourcepath|playpath/.test(low))){var u=join(base,s);if(auth&&u&&u.indexOf('auth_key=')<0&&u.indexOf('authKey=')<0)u+=(u.indexOf('?')>=0?'&':'?')+'auth_key='+encodeURIComponent(auth);add(audios,seenA,u);}
            if(/image|img|picture|pic/.test(low)&&(/^(https?:)?\/\//i.test(s)||/\.(?:png|jpe?g|webp|gif)(?:[?#]|$)/i.test(s)))add(images,seenI,A.absImage(s));
            return;
        }
        if(Array.isArray(v)){for(var i=0;i<v.length;i++)walk(v[i],key,d+1);return;}
        if(typeof v!=='object')return;count++;for(var k in v)walk(v[k],k,d+1);
    }
    walk(root,'',0);return{texts:texts,audios:audios,images:images};
};
})();


/* module: apps/video/acfun/next/acfun_next_ui_v100_a1.js */
/** ACFun Next 1.0.0-alpha1 - product/UI shell */
(function(){
if (typeof ACFunNext !== 'object' || typeof ACFunNext.play !== 'function') throw new Error('ACFunNext media missing');
var A=ACFunNext;
A.sections=[
    {key:'featured',name:'精选'}, {key:'comic',name:'漫画'}, {key:'anime',name:'动漫'},
    {key:'video',name:'视频'}, {key:'lifan',name:'里番'}, {key:'short',name:'短视频'},
    {key:'community',name:'社区'}, {key:'fiction',name:'小说'}, {key:'audio',name:'有声'}
];
A.section=function(){
    var s=A.s(getMyVar('acfun_next_section','')||getItem('acfun_next_section','featured')||'featured');
    for(var i=0;i<A.sections.length;i++)if(A.sections[i].key===s)return s;
    return'featured';
};
A.sectionName=function(s){for(var i=0;i<A.sections.length;i++)if(A.sections[i].key===s)return A.sections[i].name;return s;};
A.setSectionUrl=function(s){return $('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_next_section',v);setItem('acfun_next_section',v);refreshPage(false);return'hiker://empty';},s);};
A.selectUrl=function(title,rows,current,stateKey,allowEmpty,clearKey){
    var opts=[],vals=[];if(allowEmpty){opts.push('全部');vals.push('');}
    for(var i=0;i<(rows||[]).length;i++){opts.push(A.s(rows[i].name));vals.push(A.s(rows[i].id));}
    if(!opts.length)return'toast://暂无可选项';
    var idx=vals.indexOf(A.s(current));if(idx<0)idx=0;
    return 'select://'+JSON.stringify({title:title,options:opts,selectedIndex:idx,col:3,js:$.toString(function(os,vs,key,clearKey){var n=os.indexOf(input);if(n<0)return;if(vs[n])putMyVar(key,String(vs[n]));else clearMyVar(key);if(clearKey)clearMyVar(clearKey);refreshPage(false);},opts,vals,stateKey,clearKey||'')});
};
A.sortRows=function(){return[{id:'0',name:'综合'},{id:'1',name:'最新'},{id:'2',name:'最多观看'},{id:'3',name:'最多点赞'}];};
A.sortName=function(){var v=A.s(getMyVar('acfun_next_sort','1'));var r=A.sortRows();for(var i=0;i<r.length;i++)if(r[i].id===v)return r[i].name;return'最新';};

A.top=function(d){
    var s=A.section();
    d.push({title:'ACFun · 搜索全站内容',desc:'视频 / 漫画 / 小说 / 社区',pic_url:A.icon('search'),img:A.icon('search'),col_type:'text_icon',url:A.page('acfun_next_search'),extra:{inheritTitle:false,pageTitle:'ACFun 搜索',lineVisible:false}});
    var main=['featured','comic','anime','video','lifan','short'];
    for(var i=0;i<main.length;i++){
        var key=main[i], name=A.sectionName(key);
        d.push({title:(s===key?'● ':'')+name,col_type:'scroll_button',url:A.setSectionUrl(key),extra:{lineVisible:false}});
    }
    var quick=[['community','社区','community'],['fiction','小说','novel'],['audio','有声','audio']];
    for(var q=0;q<quick.length;q++){
        var x=quick[q];
        d.push({title:x[1],pic_url:A.icon(x[2]+(s===x[0]?'':'_off')),img:A.icon(x[2]+(s===x[0]?'':'_off')),col_type:'icon_small_4',url:A.setSectionUrl(x[0]),extra:{lineVisible:false}});
    }
    d.push({title:'我的',pic_url:A.icon('settings_off'),img:A.icon('settings_off'),col_type:'icon_small_4',url:A.page('acfun_next_mine'),extra:{inheritTitle:false,pageTitle:'ACFun · 我的',lineVisible:false}});
    d.push({col_type:'line'});
};
A.filters=function(d){
    var s=A.section(), rows, cur, key;
    if(s==='featured'||s==='lifan'){
        d.push({title:'首页按专题流展示',desc:'每个专题独立成块，进入“更多”后再排序/翻页。',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
        return;
    }
    if(s==='anime'||s==='video'){
        rows=A.catalog(s);key='acfun_next_class_'+s;cur=A.currentNamed(rows,key,false);
        d.push({title:'分类 · '+(cur?cur.name:'暂无')+' ▾',col_type:'scroll_button',url:A.selectUrl('选择分类',rows,cur?cur.id:'',key,false,'acfun_next_zone_'+s),extra:{lineVisible:false}});
        var zones=cur?A.zones(cur.id):[],zk='acfun_next_zone_'+s,zv=A.s(getMyVar(zk,'')),zn='全部';for(var z=0;z<zones.length;z++)if(A.s(zones[z].id)===zv)zn=zones[z].name;
        d.push({title:'标签 · '+zn+' ▾',col_type:'scroll_button',url:A.selectUrl('选择标签',zones,zv,zk,true,''),extra:{lineVisible:false}});
    }else if(s==='comic'){
        rows=A.comicStations();key='acfun_next_comic_station';cur=A.currentNamed(rows,key,false);
        d.push({title:'漫画 · '+(cur?cur.name:'暂无')+' ▾',col_type:'scroll_button',url:A.selectUrl('选择漫画频道',rows,cur?cur.id:'',key,false,''),extra:{lineVisible:false}});
    }else if(s==='short'){
        var st=[{id:'1',name:'同城'},{id:'2',name:'关注'},{id:'3',name:'最新'},{id:'4',name:'最热'}],sv=A.s(getMyVar('acfun_next_short_type','2'));
        for(var i=0;i<st.length;i++)d.push({title:(sv===st[i].id?'● ':'')+st[i].name,col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_next_short_type',v);refreshPage(false);return'hiker://empty';},st[i].id),extra:{lineVisible:false}});
        return;
    }else if(s==='community'){
        rows=A.communityCategories();key='acfun_next_community_cat';var cv=A.s(getMyVar(key,'')),cn='全部';for(var c=0;c<rows.length;c++)if(A.s(rows[c].id)===cv)cn=rows[c].name;
        d.push({title:'社区 · '+cn+' ▾',col_type:'scroll_button',url:A.selectUrl('选择社区分类',rows,cv,key,true,''),extra:{lineVisible:false}});
        return;
    }else if(s==='fiction'||s==='audio'){
        rows=A.fictionTags(s);key='acfun_next_fiction_tag_'+s;var fv=A.s(getMyVar(key,'')),fn='全部';for(var f=0;f<rows.length;f++)if(A.s(rows[f].id)===fv)fn=rows[f].name;
        d.push({title:(s==='audio'?'有声':'小说')+' · '+fn+' ▾',col_type:'scroll_button',url:A.selectUrl('选择分类',rows,fv,key,true,''),extra:{lineVisible:false}});
        return;
    }
    if(s==='anime'||s==='video'||s==='comic')d.push({title:'排序 · '+A.sortName()+' ▾',col_type:'scroll_button',url:A.selectUrl('选择排序',A.sortRows(),A.s(getMyVar('acfun_next_sort','1')),'acfun_next_sort',false,''),extra:{lineVisible:false}});
    d.push({col_type:'line'});
};

A.videoCard=function(d,x,short){
    var i=A.videoInfo(x);if(!i.id)return;var meta=[];
    if(i.watch)meta.push('播放 '+A.fmtNum(i.watch));if(i.duration)meta.push(i.duration);if(!meta.length&&i.author)meta.push(i.author);
    var pic=A.image(i.img), url=short?A.playLazy(i):A.page('acfun_next_detail',{acf_kind:'video',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_uri:i.uri});
    d.push({title:i.title,desc:meta.join(' · '),pic_url:pic,img:pic,col_type:short?'movie_3':'movie_2',url:url,extra:{inheritTitle:false,pageTitle:i.title,acf_kind:'video',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_uri:i.uri,acf_data:JSON.stringify(i.raw||{}),lineVisible:false}});
};
A.comicCard=function(d,x){
    var i=A.comicInfo(x);if(!i.id)return;var pic=A.image(i.img);d.push({title:i.title,desc:i.author||i.desc,pic_url:pic,img:pic,col_type:'movie_3',url:A.page('acfun_next_detail',{acf_kind:'comic',acf_id:i.id,acf_title:i.title,acf_img:i.img}),extra:{inheritTitle:false,pageTitle:i.title,acf_kind:'comic',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_data:JSON.stringify(i.raw||{}),lineVisible:false}});
};
A.fictionCard=function(d,x,mode){
    var i=A.fictionInfo(x,mode);if(!i.id)return;var pic=A.image(i.img);d.push({title:i.title,desc:[i.author,mode==='audio'?'有声':'小说'].join(' · ').replace(/^ · | · $/g,''),pic_url:pic,img:pic,col_type:'movie_3',url:A.page('acfun_next_detail',{acf_kind:mode,acf_id:i.id,acf_title:i.title,acf_img:i.img}),extra:{inheritTitle:false,pageTitle:i.title,acf_kind:mode,acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_data:JSON.stringify(i.raw||{}),lineVisible:false}});
};
A.dynamicCard=function(d,x){
    var i=A.dynamicInfo(x);if(!i.id)return;var desc=[];if(i.author)desc.push(i.author);if(i.like)desc.push('赞 '+A.fmtNum(i.like));if(i.comment)desc.push('评论 '+A.fmtNum(i.comment));
    var pic=A.image(i.img);d.push({title:i.title,desc:desc.join(' · '),pic_url:pic,img:pic,col_type:i.img?'movie_1_left_pic':'movie_1',url:A.page('acfun_next_detail',{acf_kind:'community',acf_id:i.id,acf_title:i.title,acf_img:i.img}),extra:{inheritTitle:false,pageTitle:'社区动态',acf_kind:'community',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_data:JSON.stringify(i.raw||{}),lineVisible:false}});
};
A.renderList=function(d,s,list){
    var i;if(s==='comic')for(i=0;i<list.length;i++)A.comicCard(d,list[i]);
    else if(s==='short')for(i=0;i<list.length;i++)A.videoCard(d,list[i],true);
    else if(s==='community')for(i=0;i<list.length;i++)A.dynamicCard(d,list[i]);
    else if(s==='fiction'||s==='audio')for(i=0;i<list.length;i++)A.fictionCard(d,list[i],s);
    else for(i=0;i<list.length;i++)A.videoCard(d,list[i],false);
};
A.featuredHome=function(d,restricted,page){
    var rows=A.stations(restricted), per=3, start=(page-1)*per, end=Math.min(rows.length,start+per), any=false;
    for(var i=start;i<end;i++){
        var st=rows[i], list=A.stationVideos(st,1,restricted);if(!list.length)continue;any=true;
        d.push({title:st.name,desc:'查看更多',pic_url:A.icon('more'),img:A.icon('more'),col_type:'text_icon',url:A.page('acfun_next_station',{station_id:st.id,station_name:st.name,restricted:restricted}),extra:{inheritTitle:false,pageTitle:st.name,lineVisible:false}});
        for(var j=0;j<Math.min(list.length,6);j++)A.videoCard(d,list[j],false);
        d.push({col_type:'line_blank'});
    }
    return any;
};
A.home=function(){
    var d=[],page=A.pageNo(),s=A.section();if(page===1){A.top(d);A.filters(d);}
    var ok=false;
    try{
        if(s==='featured'||s==='lifan')ok=A.featuredHome(d,s==='lifan'?1:0,page);
        else {var list=A.listFor(s,page)||[];A.renderList(d,s,list);ok=list.length>0;}
    }catch(e){A.setDiag('home_error',A.s(e.message||e));}
    if(!ok&&page===1)d.push({title:'当前栏目暂未返回内容',desc:'栏目：'+A.sectionName(s)+'\n可到“我的 → 资源诊断”查看真实请求。',col_type:'long_text',url:A.page('acfun_next_diag')});
    setResult(d);
};
A.stationPage=function(){
    var d=[],id=A.param('station_id'),name=A.param('station_name')||'专题',restricted=Number(A.param('restricted')||0),st={id:id,name:name,raw:{}},page=A.pageNo();setPageTitle(name);
    var stations=A.stations(restricted);for(var i=0;i<stations.length;i++)if(A.s(stations[i].id)===A.s(id)){st=stations[i];break;}
    if(page===1){d.push({title:name,desc:'专题内容 · '+(restricted?'里番':'精选'),col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});d.push({title:'排序 · '+A.sortName()+' ▾',col_type:'scroll_button',url:A.selectUrl('选择排序',A.sortRows(),A.s(getMyVar('acfun_next_sort','1')),'acfun_next_sort',false,''),extra:{lineVisible:false}});d.push({col_type:'line'});}
    var list=A.stationVideos(st,page,restricted);for(var j=0;j<list.length;j++)A.videoCard(d,list[j],false);if(!list.length&&page===1)d.push({title:'暂无内容',col_type:'text_center_1',url:'hiker://empty'});setResult(d);
};

A.seedFromParams=function(){
    var p=typeof MY_PARAMS==='object'?MY_PARAMS:{},raw=p.acf_data||A.param('acf_data')||'{}',o={};try{o=JSON.parse(String(raw))||{};}catch(e){}
    return{kind:A.s(p.acf_kind||A.param('acf_kind')),id:A.s(p.acf_id||A.param('acf_id')),title:A.s(p.acf_title||A.param('acf_title')),img:A.s(p.acf_img||A.param('acf_img')),uri:A.s(p.acf_uri||A.param('acf_uri')),raw:o};
};
A.detail=function(){
    var s=A.seedFromParams();if(s.kind==='comic')return A.comicDetail(s);if(s.kind==='fiction'||s.kind==='audio')return A.fictionDetail(s);if(s.kind==='community')return A.communityDetail(s);return A.videoDetail(s);
};
A.videoDetail=function(seed){
    var obj=A.videoObject(seed.id,seed.raw),i=A.videoInfo(obj);if(!i.id)i.id=seed.id;if((!i.title||i.title==='未命名视频')&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;if(!i.uri&&seed.uri)i.uri=seed.uri;
    setPageTitle(i.title||'视频详情');try{if(i.img)setPagePicUrl(A.image(i.img));}catch(e){}
    var d=[],meta=[];if(i.author)meta.push(i.author);if(i.watch)meta.push('播放 '+A.fmtNum(i.watch));if(i.like)meta.push('点赞 '+A.fmtNum(i.like));if(i.duration)meta.push(i.duration);
    d.push({title:i.title,desc:meta.join(' · '),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    d.push({title:'播放',desc:'直接使用已验证媒体 Seed，缺失时才补 can/watch',pic_url:A.icon('play'),img:A.icon('play'),col_type:'text_icon',url:A.playLazy(i),extra:{lineVisible:false}});
    var favItem={kind:'video',id:i.id,title:i.title,img:i.img,uri:i.uri,data:JSON.stringify(obj||{})};
    d.push({title:A.isFavorite(i.id)?'已收藏':'收藏',col_type:'text_3',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});
    d.push({title:'评论',col_type:'text_3',url:A.page('acfun_next_comments',{video_id:i.id,video_title:i.title}),extra:{lineVisible:false}});
    d.push({title:'复制标题',col_type:'text_3',url:'copy://'+i.title,extra:{lineVisible:false}});
    if(i.desc)d.push({title:A.html(i.desc),col_type:'rich_text',url:'hiker://empty',extra:{textSize:14,lineVisible:false}});
    setResult(d);
};
A.comicDetail=function(seed){
    var obj=A.comicObject(seed.id,seed.raw),i=A.comicInfo(obj);if(!i.id)i.id=seed.id;if(!i.title&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;setPageTitle(i.title||'漫画详情');
    var d=[];d.push({title:i.title,desc:[i.author,i.desc].join('\n').trim(),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_vertical_pic_blur',url:'hiker://empty',extra:{gradient:true,lineVisible:false}});
    var favItem={kind:'comic',id:i.id,title:i.title,img:i.img,data:JSON.stringify(obj||{})};d.push({title:A.isFavorite(i.id)?'已收藏':'收藏漫画',col_type:'scroll_button',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});d.push({title:'复制标题',col_type:'scroll_button',url:'copy://'+i.title,extra:{lineVisible:false}});
    var ch=A.chapterRows(obj,'comic');d.push({title:'章节目录 · '+ch.length,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    for(var c=0;c<ch.length;c++)d.push({title:ch[c].title,col_type:'text_2',url:A.page('acfun_next_comic_reader',{comics_id:i.id,chapter_id:ch[c].id,chapter_title:ch[c].title}),extra:{inheritTitle:false,pageTitle:ch[c].title,lineVisible:false}});
    if(!ch.length)d.push({title:'暂未解析到章节目录',desc:'已按 APK 的 comics/base/info 读取；请把本页截图发回来继续适配字段。',col_type:'long_text',url:'hiker://empty'});setResult(d);
};
A.comicReader=function(){
    var fid=A.param('comics_id'),cid=A.param('chapter_id'),title=A.param('chapter_title')||'漫画章节',d=[];setPageTitle(title);var obj=A.comicChapter(fid,cid);
    if(obj&&obj.canWatch===false){setResult([{title:'当前章节暂不可阅读',desc:A.s(A.pick(obj,['info','message','msg'],'需要权限或购买')),col_type:'long_text',url:'hiker://empty'}]);return;}
    var imgs=A.comicImages(obj);for(var i=0;i<imgs.length;i++)d.push({title:'',pic_url:A.image(imgs[i]),img:A.image(imgs[i]),col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});if(!imgs.length)d.push({title:'章节没有返回图片',desc:'chapterId='+cid,col_type:'long_text',url:'hiker://empty'});setResult(d);
};
A.fictionDetail=function(seed){
    var mode=seed.kind,obj=A.fictionObject(seed.id,seed.raw),i=A.fictionInfo(obj,mode);if(!i.id)i.id=seed.id;if(!i.title&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;setPageTitle(i.title||A.sectionName(mode));
    var d=[],p=A.fictionPayload(obj);d.push({title:i.title,desc:[i.author,mode==='audio'?'有声':'小说'].join(' · ').replace(/^ · | · $/g,''),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_vertical_pic_blur',url:'hiker://empty',extra:{gradient:true,lineVisible:false}});
    var favItem={kind:mode,id:i.id,title:i.title,img:i.img,data:JSON.stringify(obj||{})};d.push({title:A.isFavorite(i.id)?'已收藏':'收藏',col_type:'scroll_button',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});if(mode==='audio'&&p.audios.length)d.push({title:'播放作品音频',col_type:'scroll_button',url:p.audios[0]+'#isMusic=true#',extra:{lineVisible:false}});if(i.desc)d.push({title:A.html(i.desc),col_type:'rich_text',url:'hiker://empty',extra:{textSize:14,lineVisible:false}});
    var ch=A.chapterRows(obj,'fiction');d.push({title:'章节目录 · '+ch.length,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});for(var c=0;c<ch.length;c++)d.push({title:ch[c].title,col_type:'text_2',url:A.page('acfun_next_fiction_reader',{fiction_id:i.id,chapter_id:ch[c].id,chapter_title:ch[c].title,mode:mode}),extra:{inheritTitle:false,pageTitle:ch[c].title,lineVisible:false}});if(!ch.length)d.push({title:'暂未解析到章节目录',col_type:'text_center_1',url:'hiker://empty'});setResult(d);
};
A.fictionReader=function(){
    var fid=A.param('fiction_id'),cid=A.param('chapter_id'),title=A.param('chapter_title')||'章节',mode=A.param('mode')||'fiction',obj=A.fictionChapter(fid,cid),p=A.fictionPayload(obj),d=[];setPageTitle(title);
    if(mode==='audio'&&p.audios.length)d.push({title:'播放本章音频',desc:p.audios.length>1?'检测到备用音频源':'',pic_url:A.icon('play'),img:A.icon('play'),col_type:'text_icon',url:p.audios[0]+'#isMusic=true#',extra:{lineVisible:false}});
    if(p.texts.length)d.push({title:A.html(p.texts.join('\n\n')),col_type:'rich_text',url:'hiker://empty',extra:{textSize:16,lineSpacing:8,lineVisible:false}});for(var i=0;i<p.images.length;i++)d.push({title:'',pic_url:A.image(p.images[i]),img:A.image(p.images[i]),col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});if(!p.texts.length&&!p.audios.length&&!p.images.length)d.push({title:'本章暂无可展示内容',col_type:'long_text',url:'hiker://empty'});setResult(d);
};
A.communityDetail=function(seed){
    var obj=A.dynamicObject(seed.id,seed.raw),i=A.dynamicInfo(obj);if(!i.id)i.id=seed.id;if(!i.title&&seed.title)i.title=seed.title;setPageTitle(i.author||'社区动态');var d=[];
    d.push({title:i.author||'ACFun 用户',desc:i.title,pic_url:A.image(i.img),img:A.image(i.img),col_type:i.img?'movie_1_left_pic':'movie_1',url:'hiker://empty',extra:{lineVisible:false}});
    var pics=A.comicImages(obj);for(var p=0;p<pics.length;p++)d.push({title:'',pic_url:A.image(pics[p]),img:A.image(pics[p]),col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});
    var comments=A.dynamicComments(i.id,1);if(comments.length)d.push({title:'评论 · '+comments.length,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});A.renderComments(d,comments);setResult(d);
};
A.renderComments=function(d,list){
    for(var i=0;i<(list||[]).length;i++){var x=list[i]||{},u=x.user||x.userInfo||{},name=A.s(A.pick(u,['nickname','nickName','name','userName'],A.pick(x,['nickname','userName'],'匿名'))),text=A.s(A.pick(x,['content','commentContent','comment_content','text'],'')).trim(),lk=A.s(A.pick(x,['likeNum','likeCount','likes'],'')),tm=A.s(A.pick(x,['createTime','time','createdAt'],''));if(!text)continue;var title='<b>'+A.html(name)+'</b>'+(lk?'　赞 '+A.html(A.fmtNum(lk)):'')+'<br>'+A.html(text)+(tm?'<br><small>'+A.html(tm)+'</small>':'');d.push({title:title,col_type:'rich_text',url:'hiker://empty',extra:{textSize:14,lineVisible:false}});}
};
A.comments=function(){
    var id=A.param('video_id'),title=A.param('video_title'),sort=A.s(getMyVar('acfun_next_comment_sort','hot')),page=A.pageNo(),d=[];setPageTitle('评论 · '+title);
    if(page===1){d.push({title:(sort==='hot'?'● ':'')+'最热',col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(){putMyVar('acfun_next_comment_sort','hot');refreshPage(false);return'hiker://empty';}),extra:{lineVisible:false}});d.push({title:(sort==='new'?'● ':'')+'最新',col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(){putMyVar('acfun_next_comment_sort','new');refreshPage(false);return'hiker://empty';}),extra:{lineVisible:false}});d.push({col_type:'line'});}
    var list=A.videoComments(id,page,sort);A.renderComments(d,list);if(!list.length&&page===1)d.push({title:'暂无评论或评论接口暂不可用',col_type:'text_center_1',url:'hiker://empty'});setResult(d);
};

A.searchCenter=function(){
    var d=[],page=A.pageNo(),q=A.s(getMyVar('acfun_next_search_q','')||A.param('kw')),kind=A.s(getMyVar('acfun_next_search_kind','video')||'video');
    if(page===1){
        d.push({title:'输入关键词',desc:q||'搜索视频、漫画、小说、有声和社区',pic_url:A.icon('search'),img:A.icon('search'),col_type:'input',url:"(function(){var q=String(input||'').trim();if(!q)return 'hiker://empty';putMyVar('acfun_next_search_q',q);refreshPage(false);return 'hiker://empty';})()",extra:{defaultValue:q,lineVisible:false}});
        var kinds=[['video','视频'],['comic','漫画'],['fiction','小说'],['audio','有声'],['community','社区']];for(var k=0;k<kinds.length;k++)d.push({title:(kind===kinds[k][0]?'● ':'')+kinds[k][1],col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_next_search_kind',v);refreshPage(false);return'hiker://empty';},kinds[k][0]),extra:{lineVisible:false}});d.push({col_type:'line'});
        if(!q){var hot=A.hotSearch();if(hot.length)d.push({title:'热门搜索',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});for(var h=0;h<Math.min(hot.length,12);h++){var word=A.s(A.pick(hot[h],['keyword','searchWord','word','title','name'],'')||hot[h]);if(word)d.push({title:word,col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_next_search_q',v);refreshPage(false);return'hiker://empty';},word),extra:{lineVisible:false}});}if(!q){setResult(d);return;}}
    }
    var list=q?A.searchFor(kind,q,page):[];A.renderList(d,kind==='community'?'community':kind,list);if(!list.length&&page===1)d.push({title:'没有搜索到结果',desc:'类型：'+kind+' · 关键词：'+q,col_type:'long_text',url:'hiker://empty'});setResult(d);
};
A.search=function(){
    var d=[],q=A.param('kw')||A.param('s')||A.param('q'),page=A.pageNo(),list=q?A.videoSearch(q,page):[];for(var i=0;i<list.length;i++)A.videoCard(d,list[i],false);if(!list.length&&page===1)d.push({title:'没有搜索到视频',desc:'关键词：'+q,col_type:'long_text',url:'hiker://empty'});setResult(d);
};

A.renderStored=function(d,x){
    var raw={};try{raw=JSON.parse(A.s(x.data||'{}'))||{};}catch(e){}var kind=A.s(x.kind||'video');
    if(kind==='video'){var v=A.videoInfo(raw);if(!v.id)v.id=A.s(x.id);if(!v.title||v.title==='未命名视频')v.title=A.s(x.title);if(!v.img)v.img=A.s(x.img);if(!v.uri)v.uri=A.s(x.uri);A.videoCard(d,A.merge(v.raw||{},{videoId:v.id,videoTitle:v.title,videoCover:v.img,videoUrl:v.uri}),false);return;}
    if(kind==='comic')A.comicCard(d,A.merge(raw,{comicsId:x.id,comicsTitle:x.title,coverImg:x.img}));else if(kind==='fiction'||kind==='audio')A.fictionCard(d,A.merge(raw,{fictionId:x.id,fictionTitle:x.title,fictionImg:x.img}),kind);
};
A.localPage=function(which){var d=[],a=which==='fav'?A.favoriteList():A.historyList();setPageTitle(which==='fav'?'本地收藏':'播放历史');for(var i=0;i<a.length;i++)A.renderStored(d,a[i]);if(!a.length)d.push({title:which==='fav'?'还没有本地收藏':'还没有播放历史',col_type:'text_center_1',url:'hiker://empty'});setResult(d);};
A.mine=function(){
    var d=[];setPageTitle('ACFun · 我的');
    var actions=[['本地收藏','favorite_off','acfun_next_favorites'],['播放历史','history_off','acfun_next_history'],['设置','settings_off','acfun_next_settings'],['资源诊断','category','acfun_next_diag']];for(var i=0;i<actions.length;i++)d.push({title:actions[i][0],pic_url:A.icon(actions[i][1]),img:A.icon(actions[i][1]),col_type:'icon_4',url:A.page(actions[i][2]),extra:{inheritTitle:false,pageTitle:actions[i][0],lineVisible:false}});
    d.push({title:'APP 风格 H5',desc:A.h5Base,col_type:'text_1',url:'web://'+A.h5Base,extra:{lineVisible:false}});d.push({title:'ACFun 网页版',desc:A.webBase,col_type:'text_1',url:'web://'+A.webBase,extra:{lineVisible:false}});d.push({title:'版本与恢复',desc:'Test '+A.version+' · Build '+A.buildNumber,col_type:'text_1',url:A.page('acfun_next_update'),extra:{lineVisible:false}});setResult(d);
};
A.settings=function(){
    var d=[];setPageTitle('ACFun 设置');var good=getItem('acfun_next_good_host','未建立'),manual=getItem('acfun_next_manual_host',''),size=A.pageSize();
    d.push({title:'当前接口',desc:good,col_type:'long_text',url:'hiker://empty'});
    d.push({title:'手动接口',desc:manual||'未设置 · 默认自动发现',col_type:'text_1',url:'input://'+JSON.stringify({value:manual,hint:'https://api.example.com',js:$.toString(function(){var v=String(input||'').trim();if(v)setItem('acfun_next_manual_host',v);else clearItem('acfun_next_manual_host');refreshPage(false);return'toast://已保存';})}),extra:{lineVisible:false}});
    d.push({title:'每页数量 · '+size,col_type:'text_1',url:'select://'+JSON.stringify({title:'每页数量',options:['8','10','12','16'],selectedIndex:['8','10','12','16'].indexOf(String(size)),col:4,js:$.toString(function(){setItem('acfun_next_page_size',String(input));refreshPage(false);})}),extra:{lineVisible:false}});
    d.push({title:'重新获取游客令牌',desc:'清理当前令牌并按 APK 1.9.7 协议重新登录',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(boot,ver){var __w=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/ACFun·网页版/main.js"));var ACFunNext=__w.__next||ACFunNext;var ACFunWebNative=__w;setItem('acfun_next_token','');setItem('acfun_next_traveler_ts','0');var ok=ACFunNext.ensureTraveler(true);refreshPage(false);return'toast://'+(ok?'令牌已刷新':'刷新失败，请看诊断');},A.bootUrl,A.bootVer),extra:{lineVisible:false}});
    d.push({title:'清理业务缓存',desc:'不清收藏、历史、设备ID和设置',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var keys=['protocol-config','station|0','station|1','catalog|anime','catalog|video','comic-stations','fiction-tags|fiction','fiction-tags|audio','community-categories','search-hot'];for(var i=0;i<keys.length;i++)clearItem('acfun_next_cache|acf-next-a1|'+keys[i]);refreshPage(false);return'toast://缓存已清理';}),extra:{lineVisible:false}});setResult(d);
};
A.diag=function(){
    setPageTitle('ACFun 资源诊断');var d=[],text='版本：'+A.version+' / Build '+A.buildNumber+'\n运行：'+A.build+'\n接口：'+getItem('acfun_next_good_host','未建立')+'\n令牌：'+(getItem('acfun_next_token','')?'已建立':'无')+'\n图片域：'+getItem('acfun_next_img_domain','未记录')+'\n\n最近接口：\n'+A.getDiag('last_api')+'\n\n播放：\n'+A.getDiag('play')+'\n\n请求错误：\n'+A.getDiag('api_error')+'\n\nProvider：\n'+A.getDiag('provider_error')+'\n\n游客：\n'+A.getDiag('traveler_error')+'\n\n图片：\n'+A.getDiag('image_error');
    d.push({title:'Clean Rewrite Alpha1',desc:text,col_type:'long_text',url:'hiker://empty'});d.push({title:'复制诊断摘要',col_type:'text_1',url:'copy://'+text,extra:{lineVisible:false}});setResult(d);
};
A.build='2026.08.23-v1.0.0-alpha1';A.runtimeMode='clean-next-alpha1';
})();


/* module: apps/video/acfun/next/acfun_next_fix_v100_a2.js */
/** ACFun Next 1.0.0-alpha2 - first device regression fixes */
(function(){
if(typeof ACFunNext!=='object')throw new Error('ACFunNext alpha1 base missing');
var A=ACFunNext;
A.version='1.0.0-alpha2';A.buildNumber=10002;A.build='2026.08.23-v1.0.0-alpha2';A.runtimeMode='clean-next+a2-device-fixes';
A.bootUrl='';A.bootVer=8100;

// Sea/Hiker getParam may expose the encoded query value. Decode exactly once and fall back safely.
A.param=function(k){
    try{
        var v=A.s(getParam(k,''));
        if(!v)return'';
        try{return decodeURIComponent(v.replace(/\+/g,'%20'));}catch(e0){return v;}
    }catch(e){return'';}
};

// Image contract restored from the device-validated Stable chain:
// session imgDomain wins for every relative image (including jhimage); asigoo thumbnails use _480,
// empty Referer and the scoped XOR decoder. Other absolute/CDN images are returned as plain URLs.
A.absImage=function(raw,domain){
    var s=A.s(raw).trim().replace(/\\\//g,'/');if(!s)return'';
    if(/^(?:data:|hiker:|file:)/i.test(s))return s;
    if(s.indexOf('//')===0)return'https:'+s;
    if(/^https?:\/\//i.test(s))return s;
    var d=A.s(domain||getItem('acfun_next_img_domain','')).replace(/\/+$/,'');
    if(!d)d=A.s(A.imageCdn||'https://cdn.ukaim.com/').replace(/\/+$/,'');
    return d+'/'+s.replace(/^\/+/, '');
};
A.__a2ImageTarget=function(url){
    url=A.s(url);if(!/\.asigoo\.com\//i.test(url)||/_480(?:[?#]|$)/i.test(url))return url;
    var q=url.indexOf('?');return q>=0?url.substring(0,q)+'_480'+url.substring(q):url+'_480';
};
A.image=function(raw,domain){
    var plain=A.absImage(raw,domain);if(!plain)return'';
    A.setDiag('image_raw',A.s(raw));A.setDiag('image_resolved',plain);
    if(/^(?:data:|hiker:|file:)/i.test(plain))return plain;
    if(!/\.asigoo\.com\//i.test(plain))return plain+'@Referer=';
    var target=A.__a2ImageTarget(plain),cache='hiker://files/cache/acfun_next_img_a2/'+A.md5(target)+'.jpg',abs='';
    try{if(fileExist(cache)){var hit=getPath(cache);A.setDiag('image_rendered',hit);return hit;}abs=getPath(cache);}catch(e0){}
    var headers={'User-Agent':'Dalvik/2.1.0 (Linux; U; Android 11; M2012K10C Build/RP1A.200720.011)','Referer':''};
    try{
        var ret=$(target,headers).image(function(cacheAbs){return $.require('acfunImageDecoder?rule=ACFun').image(cacheAbs);},abs);
        A.setDiag('image_rendered',A.s(ret));return ret;
    }catch(e){A.setDiag('image_error',target+'\n'+A.s(e.message||e));return target+'@Referer=';}
};

A.__a2Credential=function(force){
    var key='acfun_next_player_credential',ts=Number(getItem(key+'_ts','0')),old={};
    try{old=JSON.parse(getItem(key,'{}'))||{};}catch(e){}
    if(!force&&ts&&Date.now()-ts<10*60*1000&&Object.keys(old).length)return old;
    var obj={};
    try{obj=A.tryApi('m3u8/player/referer',{},['GET','POST'],{timeout:1800})||{};setItem(key,JSON.stringify(obj));setItem(key+'_ts',String(Date.now()));A.setDiag('player_credential',JSON.stringify(obj));}
    catch(e2){A.setDiag('player_credential_error',A.s(e2.message||e2));return old;}
    return obj;
};
A.__a2Origin=function(u){var m=A.s(u).match(/^(https?:\/\/[^/]+)/i);return m?m[1]:'';};
A.__a2AddCandidate=function(out,name,url,headers){
    url=A.s(url).trim();if(!url)return;for(var i=0;i<out.urls.length;i++)if(out.urls[i]===url)return;
    out.urls.push(url);out.names.push(name);out.headers.push(headers);
};
A.__a2Hls=function(u){u=A.s(u);return u&&u.indexOf('#isM3u8#')<0?u+'#isM3u8#':u;};
A.play=function(id,raw,direct){
    id=A.s(id);var obj=A.safeJson(raw)||raw||{},path='';
    if(A.mediaLike(direct))path=A.s(direct);if(!path)path=A.mediaPath(obj);var used=path?'seed':'';
    if(!path&&id)try{var g=A.tryApi('video/can/watch',{videoId:A.n(id)},['GET'],{timeout:1800});path=A.mediaPath(g)||A.first(g&&g.path!==undefined?g.path:g);if(path)used='watch-get';}catch(e0){}
    if(!path&&id)try{var p=A.tryApi('video/can/watch',{videoId:A.n(id)},['POST'],{timeout:1800});path=A.mediaPath(p)||A.first(p&&p.path!==undefined?p.path:p);if(path)used='watch-post';}catch(e1){}
    if(!path){A.setDiag('play',JSON.stringify({id:id,used:used,path:''}));return'toast://未获取到播放地址';}
    var host=getItem('acfun_next_good_host','')||A.staticApiHosts[0],cred=A.__a2Credential(false),cfg={};try{cfg=A.remoteConfig(false)||{};}catch(e2){}
    var referer=A.s(A.deep(cred,['referer','playerReferer','xReferer'],0)||A.deep(cfg,['referer','playerReferer'],0)||host+'/');
    if(!/^https?:\/\//i.test(referer))referer=host+'/';
    var domain=A.s(A.deep(cred,['playbackDomain','mediaDomain','domain'],0)||A.deep(cfg,['playbackDomain'],0)||'').replace(/\/+$/,'');
    var auth=A.s(A.deep(cred,['playbackAuthKey','authKey','auth_key'],0)||A.deep(cfg,['playbackAuthKey','authKey','auth_key'],0)||'');
    var origin=A.__a2Origin(referer)||host,h={'User-Agent':'Mozilla/5.0 (Linux; Android 12; SM-G9750 Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/89.0.4389.72 Mobile Safari/537.36','Referer':referer,'Origin':origin,'X-Referer':referer};
    var out={urls:[],names:[],headers:[]},decode=A.decodePlayUrl(path);
    // The alpha1 device log proved seed + decode were correct. Force the HLS hint instead of giving
    // an extension-less /decode endpoint to the player as a generic media URL.
    if(decode)A.__a2AddCandidate(out,'H5解码',A.__a2Hls(decode),h);
    if(domain){
        var directUrl=domain+'/'+A.s(path).replace(/^\/+/, '');if(auth)directUrl+=(directUrl.indexOf('?')>=0?'&':'?')+'auth_key='+encodeURIComponent(auth);
        A.__a2AddCandidate(out,'CDN直连',A.__a2Hls(directUrl),h);
        var q=encodeURIComponent(path);
        var api1=domain+'/api/m3u8/play?path='+q+(auth?'&authKey='+encodeURIComponent(auth):'');
        var api2=domain+'/m3u8/play?path='+q+(auth?'&auth_key='+encodeURIComponent(auth):'');
        A.__a2AddCandidate(out,'APP播放',A.__a2Hls(api1),h);A.__a2AddCandidate(out,'APP兼容',A.__a2Hls(api2),h);
    }
    if(!out.urls.length)return'toast://未生成播放线路';
    A.setDiag('play',JSON.stringify({id:id,used:used,path:path,decode:decode,referer:referer,playbackDomain:domain,hasAuth:!!auth,candidates:out.urls}));
    return JSON.stringify(out);
};

// Stable/current device evidence uses GET for comics info/chapter. Do not burn a full host sweep on POST 405 first.
A.comicObject=function(id,seed){seed=seed||{};return A.merge(seed,A.objectFromApi('comic|'+id,'comics/base/info',[{comicsId:A.n(id)},{comicId:A.n(id)},{id:A.n(id)}],['GET','POST']));};
A.comicChapter=function(comicsId,chapterId){return A.objectFromApi('comic-chapter|'+comicsId+'|'+chapterId,'comics/base/chapterInfo',[{chapterId:A.n(chapterId)},{comicsId:A.n(comicsId),chapterId:A.n(chapterId)},{comicId:A.n(comicsId),chapterId:A.n(chapterId)}],['GET','POST']);};

// Remove alpha1's explanatory developer copy from the featured/lifan home; content begins immediately after navigation.
var __a2Filters=A.filters;
A.filters=function(d){var s=A.section();if(s==='featured'||s==='lifan')return;return __a2Filters.call(A,d);};

A.diag=function(){
    setPageTitle('ACFun 资源诊断');var d=[];
    var text='版本：'+A.version+' / Build '+A.buildNumber+'\n运行：'+A.build+'\n接口：'+getItem('acfun_next_good_host','未建立')+'\n令牌：'+(getItem('acfun_next_token','')?'已建立':'无')+'\n图片域：'+getItem('acfun_next_img_domain','未记录')+
    '\n\n图片原始：\n'+A.getDiag('image_raw')+'\n图片解析：\n'+A.getDiag('image_resolved')+'\n图片渲染：\n'+A.getDiag('image_rendered')+'\n图片错误：\n'+A.getDiag('image_error')+
    '\n\n最近接口：\n'+A.getDiag('last_api')+'\n\n播放：\n'+A.getDiag('play')+'\n\n播放凭据：\n'+A.getDiag('player_credential')+'\n播放凭据错误：\n'+A.getDiag('player_credential_error')+
    '\n\n请求错误：\n'+A.getDiag('api_error')+'\n\nProvider：\n'+A.getDiag('provider_error')+'\n\n游客：\n'+A.getDiag('traveler_error');
    d.push({title:text,col_type:'long_text',url:'hiker://empty'});
    d.push({title:'复制诊断',col_type:'text_1',url:'copy://'+text,extra:{lineVisible:false}});
    d.push({title:'刷新播放凭据',desc:'重新请求 APP 中存在的 m3u8/player/referer 合同',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(boot,ver){try{var __w=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/ACFun·网页版/main.js"));var ACFunNext=__w.__next||ACFunNext;var ACFunWebNative=__w;ACFunNext.__a2Credential(true);refreshPage(false);return'toast://播放凭据已刷新'}catch(e){return'toast://刷新失败：'+String(e.message||e)}},A.bootUrl,A.bootVer),extra:{lineVisible:false}});
    setResult(d);
};
})();


/* module: apps/video/acfun/web/acfun_web_native_v110.js */
/** ACFun Web-Native 1.1.0-web2 - native Hiker UI + H5 terminal bridge */
(function(){
if(typeof ACFunNext!=='object')throw new Error('ACFunNext base missing');
var A=ACFunNext;
var W={};
W.version='1.1.0-web2';
W.buildNumber=11002;
W.build='2026.08.23-v1.1.0-web2';
W.runtimeMode='native-ui-web-provider-fallback';
W.appUrl='https://ac001dhzh5.d24m42dh.work/home';
W.webUrl='https://ac6688.a10hkxu0.work/';
W.ua='Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Mobile Safari/537.36';
W.clean=function(v){return String(v==null?'':v).trim();};
W.webMode=function(){return String(getItem('acfun_web_native_mode','app')||'app');};
W.custom=function(){var u=W.clean(getItem('acfun_web_native_custom',''));if(u&&!/^https?:\/\//i.test(u))u='https://'+u.replace(/^\/+/, '');return u;};
W.base=function(){var m=W.webMode();if(m==='pure')return W.webUrl;if(m==='custom'&&W.custom())return W.custom();return W.appUrl;};
W.pageMap={'acfun_next_search':'acfun_web_native_search','acfun_next_station':'acfun_web_native_station','acfun_next_detail':'acfun_web_native_detail','acfun_next_comic_reader':'acfun_web_native_bridge','acfun_next_fiction_reader':'acfun_web_native_fiction_reader','acfun_next_comments':'acfun_web_native_comments','acfun_next_favorites':'acfun_web_native_favorites','acfun_next_history':'acfun_web_native_history','acfun_next_mine':'acfun_web_native_mine','acfun_next_settings':'acfun_web_native_settings','acfun_next_diag':'acfun_web_native_diag','acfun_next_update':'acfun_web_native_update'};
W.nativePage=function(path,params){var p=W.pageMap[path]||path,u='hiker://page/'+p+'?rule=ACFun·网页版&simple=true';params=params||{};for(var k in params){if(params[k]===undefined||params[k]===null||params[k]==='')continue;u+='&'+encodeURIComponent(k)+'='+encodeURIComponent(String(params[k]));}return u;};
A.page=function(path,params){return W.nativePage(path,params);};
A.name='ACFun·网页版';A.runtimeMode='native-ui-web-provider-fallback';A.h5Base=W.appUrl;A.webBase=W.webUrl;
W.bridgeUrl=function(kind,id,title,chapterId){return W.nativePage('acfun_web_native_bridge',{acf_web_kind:kind||'',acf_web_id:id||'',acf_web_title:title||'',acf_web_chapter:chapterId||''});};
W.sel=function(name,on){return on?'““””<b><font color="#FF5B57">'+name+'</font></b>':name;};
A.videoCard=function(d,x,short){var i=A.videoInfo(x);if(!i.id)return;var meta=[];if(i.watch)meta.push('播放 '+A.fmtNum(i.watch));if(i.duration)meta.push(i.duration);if(!meta.length&&i.author)meta.push(i.author);var pic=A.image(i.img);d.push({title:i.title,desc:meta.join(' · '),pic_url:pic,img:pic,col_type:short?'movie_3':'movie_2',url:A.page('acfun_next_detail',{acf_kind:'video',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_uri:i.uri}),extra:{inheritTitle:false,pageTitle:i.title,acf_kind:'video',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_uri:i.uri,acf_data:JSON.stringify(i.raw||{}),lineVisible:false}});};
A.comicCard=function(d,x){var i=A.comicInfo(x);if(!i.id)return;var pic=A.image(i.img);d.push({title:i.title,desc:i.author||i.desc,pic_url:pic,img:pic,col_type:'movie_3',url:A.page('acfun_next_detail',{acf_kind:'comic',acf_id:i.id,acf_title:i.title,acf_img:i.img}),extra:{inheritTitle:false,pageTitle:i.title,acf_kind:'comic',acf_id:i.id,acf_title:i.title,acf_img:i.img,acf_data:JSON.stringify(i.raw||{}),lineVisible:false}});};
A.videoDetail=function(seed){var obj=A.videoObject(seed.id,seed.raw),i=A.videoInfo(obj);if(!i.id)i.id=seed.id;if((!i.title||i.title==='未命名视频')&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;if(!i.uri&&seed.uri)i.uri=seed.uri;setPageTitle(i.title||'视频详情');try{if(i.img)setPagePicUrl(A.image(i.img));}catch(e){}var d=[],meta=[];if(i.author)meta.push(i.author);if(i.watch)meta.push('播放 '+A.fmtNum(i.watch));if(i.like)meta.push('点赞 '+A.fmtNum(i.like));if(i.duration)meta.push(i.duration);d.push({title:i.title,desc:meta.join(' · '),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});d.push({title:'网页播放',desc:'海阔原生详情 · 网站前端负责最终播放授权',pic_url:A.icon('play'),img:A.icon('play'),col_type:'text_icon',url:W.bridgeUrl('video',i.id,i.title,''),extra:{inheritTitle:false,pageTitle:i.title,lineVisible:false}});var favItem={kind:'video',id:i.id,title:i.title,img:i.img,uri:i.uri,data:JSON.stringify(obj||{})};d.push({title:A.isFavorite(i.id)?'已收藏':'收藏',col_type:'text_3',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});d.push({title:'评论',col_type:'text_3',url:A.page('acfun_next_comments',{video_id:i.id,video_title:i.title}),extra:{lineVisible:false}});d.push({title:'复制标题',col_type:'text_3',url:'copy://'+i.title,extra:{lineVisible:false}});if(i.desc)d.push({title:A.html(i.desc),col_type:'rich_text',url:'hiker://empty',extra:{textSize:14,lineVisible:false}});setResult(d);};
A.comicDetail=function(seed){var obj=A.comicObject(seed.id,seed.raw),i=A.comicInfo(obj);if(!i.id)i.id=seed.id;if(!i.title&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;setPageTitle(i.title||'漫画详情');var d=[];d.push({title:i.title,desc:[i.author,i.desc].join('\n').trim(),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_vertical_pic_blur',url:'hiker://empty',extra:{gradient:true,lineVisible:false}});var favItem={kind:'comic',id:i.id,title:i.title,img:i.img,data:JSON.stringify(obj||{})};d.push({title:A.isFavorite(i.id)?'已收藏':'收藏漫画',col_type:'scroll_button',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});d.push({title:'网页阅读',col_type:'scroll_button',url:W.bridgeUrl('comic',i.id,i.title,''),extra:{inheritTitle:false,pageTitle:i.title,lineVisible:false}});d.push({title:'复制标题',col_type:'scroll_button',url:'copy://'+i.title,extra:{lineVisible:false}});var ch=A.chapterRows(obj,'comic');d.push({title:'章节目录 · '+ch.length,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});for(var c=0;c<ch.length;c++)d.push({title:ch[c].title,col_type:'text_2',url:W.bridgeUrl('comic',i.id,i.title,ch[c].id),extra:{inheritTitle:false,pageTitle:ch[c].title,lineVisible:false}});if(!ch.length)d.push({title:'网页站内阅读',desc:'目录接口暂不可用时仍可进入网站原生漫画页。',col_type:'text_1',url:W.bridgeUrl('comic',i.id,i.title,''),extra:{inheritTitle:false,lineVisible:false}});setResult(d);};
W.bridgeScript=function(kind,id,title,chapterId){var data={kind:String(kind||''),id:String(id||''),title:String(title||''),chapterId:String(chapterId||'')};return '('+function(cfg){try{document.documentElement.style.background='#fff';if(document.body)document.body.style.background='#fff';}catch(e){}var tries=0,done=false;function txt(x){return String((x&&x.innerText)||'').replace(/\s+/g,' ').trim();}function visible(el){if(!el)return false;var r=el.getBoundingClientRect();return r.width>0&&r.height>0;}function fire(el,type){try{el.dispatchEvent(new Event(type,{bubbles:true}));}catch(e){}}function click(el){try{el&&el.click();return true;}catch(e){return false;}}function findText(t){if(!t)return null;var s=t.slice(0,Math.min(12,t.length));var all=document.querySelectorAll('a,button,div,span,p,h1,h2,h3');for(var i=0;i<all.length;i++){var z=txt(all[i]);if(z&&z.indexOf(s)>=0&&visible(all[i]))return all[i];}return null;}function search(){if(done)return;tries++;if(cfg.kind==='video'){var v=document.querySelector('video');if(v&&visible(v)){done=true;try{v.scrollIntoView({block:'start'});}catch(e){}return;}}if(cfg.kind==='comic'){var imgs=document.querySelectorAll('img');if(imgs&&imgs.length>12){done=true;try{imgs[0].scrollIntoView({block:'start'});}catch(e){}return;}}var hit=findText(cfg.title);if(hit){var a=hit.closest&&hit.closest('a');click(a||hit);if(tries>2)return;}var input=document.querySelector('input[type=search],input[placeholder*="搜索"],input[placeholder*="搜"],input[type=text]');if(!input){var btns=document.querySelectorAll('button,a,div,span,i');for(var b=0;b<btns.length;b++){var q=txt(btns[b]);var al=String(btns[b].getAttribute&&((btns[b].getAttribute('aria-label')||'')+' '+(btns[b].getAttribute('title')||''))||'');if((q==='搜索'||/搜索|search/i.test(al))&&visible(btns[b])){click(btns[b]);break;}}return;}if(cfg.title&&String(input.value||'')!==cfg.title){try{var setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(input,cfg.title);}catch(e){input.value=cfg.title;}fire(input,'input');fire(input,'change');try{input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));input.dispatchEvent(new KeyboardEvent('keyup',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));}catch(e2){}var form=input.closest&&input.closest('form');try{if(form)form.submit();}catch(e3){}}if(tries>18){clearInterval(timer);}}var timer=setInterval(search,900);setTimeout(search,350);}+')('+JSON.stringify(data)+');';};
W.bridge=function(){var kind=A.param('acf_web_kind')||'video',id=A.param('acf_web_id'),title=A.param('acf_web_title')||'ACFun',chapterId=A.param('acf_web_chapter'),d=[];try{setPageTitle(title);}catch(e){}d.push({title:'网页能力兜底',desc:'界面/列表/详情均为海阔原生；仅最终播放/漫画阅读交给网站前端完成。',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});d.push({title:W.sel('APP版H5',W.webMode()==='app'),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_web_native_mode','app');refreshPage(false);return'hiker://empty';}),extra:{lineVisible:false}});d.push({title:W.sel('纯网页',W.webMode()==='pure'),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_web_native_mode','pure');refreshPage(false);return'hiker://empty';}),extra:{lineVisible:false}});d.push({title:'重载',col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(){refreshPage(false);return'hiker://empty';}),extra:{lineVisible:false}});d.push({url:W.base(),col_type:'x5_webview_single',desc:'list&&screen-92',extra:{canBack:true,showProgress:true,ua:W.ua,js:W.bridgeScript(kind,id,title,chapterId),jsLoadingInject:true,floatVideo:true}});setResult(d);};
W.home=function(){try{setPageTitle('ACFun·网页版');}catch(e){}return A.home();};W.search=function(){return A.search();};W.searchCenter=function(){return A.searchCenter();};W.station=function(){return A.stationPage();};W.detail=function(){return A.detail();};W.fictionReader=function(){return A.fictionReader();};W.comments=function(){return A.comments();};W.favorites=function(){return A.favorites();};W.history=function(){return A.history();};W.mine=function(){return A.mine();};
W.settings=function(){var d=[];try{setPageTitle('ACFun·网页版 设置');}catch(e){}d.push({title:'运行架构',desc:'海阔原生 UI + 当前 API 数据 + 网站前端播放/漫画兜底',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});d.push({title:'APP版 H5',desc:W.appUrl,col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_web_native_mode','app');refreshPage(false);return'toast://已切换 APP版 H5';}),extra:{lineVisible:false}});d.push({title:'纯网页',desc:W.webUrl,col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_web_native_mode','pure');refreshPage(false);return'toast://已切换纯网页';}),extra:{lineVisible:false}});d.push({title:'自定义网站地址',desc:W.custom()||'网站换域名时可粘贴最新地址',col_type:'input',url:$(W.custom()||W.appUrl,'输入完整网址').input(function(){var u=String(input||'').trim();if(!u)return'toast://地址不能为空';if(!/^https?:\/\//i.test(u))u='https://'+u.replace(/^\/+/, '');setItem('acfun_web_native_custom',u);setItem('acfun_web_native_mode','custom');refreshPage(false);return'toast://已保存';}),extra:{type:'textarea',height:2,titleVisible:true,lineVisible:false}});d.push({title:'原始网页（仅诊断）',desc:'需要时才直接打开整站，不作为小程序主界面。',col_type:'text_1',url:W.nativePage('acfun_web_native_bridge',{acf_web_kind:'debug',acf_web_title:'ACFun 网页'}),extra:{lineVisible:false}});setResult(d);};
W.diag=function(){var text='版本：'+W.version+' / Build '+W.buildNumber+'\n运行：'+W.build+'\n架构：'+W.runtimeMode+'\n网页模式：'+W.webMode()+'\n网页基址：'+W.base()+'\nNative Provider：ACFunNext '+String(A.version||'')+' / '+String(A.build||'');try{setPageTitle('ACFun 网页源诊断');}catch(e){}setResult([{title:text,col_type:'long_text',url:'hiker://empty'},{title:'复制诊断',col_type:'text_1',url:'copy://'+text,extra:{lineVisible:false}}]);};
ACFunWebNative=W;
})();


/* module: apps/video/acfun/web/acfun_web_native_runtime_fix_v110.js */
/** ACFun Web-Native 1.1.0-web2 - runtime context isolation fix */
(function(){
if(typeof ACFunNext!=='object')throw new Error('ACFunNext missing');
var A=ACFunNext;
A.bootUrl='';
A.bootVer=11002;
try{if(typeof ACFunWebBoot==='object')ACFunNextBoot=ACFunWebBoot;}catch(e){}
A.runtimeMode='native-ui-web-provider-fallback';
})();


/* module: apps/video/acfun/web/acfun_web_native_fix_v120.js */
/** ACFun Web-Native 1.2.0-web3 - native cover + Flutter H5 terminal bridge */
(function(){
if(typeof ACFunNext!=='object'||typeof ACFunWebNative!=='object')throw new Error('ACFun Web-Native base missing');
var A=ACFunNext,W=ACFunWebNative;
W.version='1.2.0-web3';
W.buildNumber=11003;
W.build='2026.08.23-v1.2.0-web3';
W.runtimeMode='native-ui+flutter-h5-terminal';
A.runtimeMode=W.runtimeMode;
A.bootUrl='';
A.bootVer=11003;
A.image=function(raw,domain){
    var plain=A.absImage(raw,domain);if(!plain)return'';
    if(/^(?:data:|hiker:|file:)/i.test(plain))return plain;
    if(!/\.asigoo\.com\//i.test(plain))return plain+'@Referer=';
    var target=A.__a2ImageTarget?A.__a2ImageTarget(plain):plain;
    var cache='hiker://files/cache/acfun_web3_img/'+A.md5(target)+'.jpg',abs='';
    try{if(fileExist(cache))return getPath(cache);abs=getPath(cache);}catch(e0){}
    var headers={'User-Agent':'Dalvik/2.1.0 (Linux; U; Android 11; M2012K10C Build/RP1A.200720.011)','Referer':''};
    try{
        return $(target,headers).image(function(cacheAbs){
            var FileUtil=com.example.hikerview.utils.FileUtil;
            var data=FileUtil.toBytes(input);if(!data||data.length<4)return FileUtil.toInputStream(data);
            function u(i){return data[i]&255;}
            function valid(){
                var jpg=data.length>2&&u(0)===255&&u(1)===216&&u(2)===255;
                var png=data.length>7&&u(0)===137&&u(1)===80&&u(2)===78&&u(3)===71&&u(4)===13&&u(5)===10&&u(6)===26&&u(7)===10;
                var gif=data.length>2&&u(0)===71&&u(1)===73&&u(2)===70;
                var webp=data.length>11&&u(0)===82&&u(1)===73&&u(2)===70&&u(3)===70&&u(8)===87&&u(9)===69&&u(10)===66&&u(11)===80;
                return jpg||png||gif||webp;
            }
            if(!valid()){
                var ks='2020-zq3-888',lim=Math.min(100,data.length);
                for(var i=0;i<lim;i++)data[i]=data[i]^ks.charCodeAt(i%ks.length);
            }
            if(valid()&&cacheAbs){
                try{
                    var p=String(cacheAbs);if(p.indexOf('file://')===0)p=p.replace(/^file:\/\/+/,'/');
                    var f=new java.io.File(p),pa=f.getParentFile();if(pa&&!pa.exists())pa.mkdirs();
                    var tmp=new java.io.File(p+'.tmp.'+java.lang.Thread.currentThread().getId());
                    var out=new java.io.FileOutputStream(tmp);out.write(data);out.flush();out.close();
                    if(!f.exists())tmp.renameTo(f);if(tmp.exists())tmp.delete();
                }catch(e1){}
            }
            return FileUtil.toInputStream(data);
        },abs);
    }catch(e){
        try{A.setDiag('web3_image_error',target+'\n'+String(e.message||e));}catch(e2){}
        return target+'@Referer=';
    }
};
W.bridgeUrl=function(kind,id,title,chapterId,chapterTitle){
    return W.nativePage('acfun_web_native_bridge',{
        acf_web_kind:kind||'',acf_web_id:id||'',acf_web_title:title||'',
        acf_web_chapter:chapterId||'',acf_web_chapter_title:chapterTitle||''
    });
};
W.bridgeScript=function(kind,id,title,chapterId,chapterTitle){
    var cfg={kind:String(kind||''),id:String(id||''),title:String(title||''),chapterId:String(chapterId||''),chapterTitle:String(chapterTitle||'')};
    return '('+function(c){
        var key='acf_web3_'+[c.kind,c.id,c.chapterId,c.title].join('|');
        try{if(sessionStorage.getItem('acf_web3_key')!==key){sessionStorage.setItem('acf_web3_key',key);sessionStorage.setItem('acf_web3_phase','0');}}catch(e){}
        function phase(v){try{if(v!==undefined)sessionStorage.setItem('acf_web3_phase',String(v));return Number(sessionStorage.getItem('acf_web3_phase')||0);}catch(e){return 0;}}
        function norm(s){return String(s==null?'':s).replace(/\s+/g,' ').trim();}
        function label(el){if(!el)return'';var a='';try{a=el.getAttribute('aria-label')||el.getAttribute('data-semantics-label')||el.getAttribute('title')||'';}catch(e){}return norm(a+' '+(el.innerText||el.textContent||''));}
        function visible(el){if(!el)return false;try{var r=el.getBoundingClientRect();return r.width>1&&r.height>1;}catch(e){return true;}}
        function all(){return document.querySelectorAll('flt-semantics,[aria-label],[role="button"],button,a,input,textarea,[contenteditable="true"],div,span');}
        function best(words,excludeInput){var es=all(),best=null,bscore=0;for(var i=0;i<es.length;i++){var el=es[i];if(!visible(el))continue;if(excludeInput&&/^(INPUT|TEXTAREA)$/.test(el.tagName))continue;var s=label(el);if(!s)continue;var score=0;for(var j=0;j<words.length;j++){var w=norm(words[j]);if(!w)continue;if(s===w)score=Math.max(score,100);else if(s.indexOf(w)>=0)score=Math.max(score,50+Math.min(30,w.length));}if(score>bscore){best=el;bscore=score;}}return best;}
        function tap(el){if(!el)return false;try{el.scrollIntoView({block:'center',inline:'center'});}catch(e){}try{el.click();return true;}catch(e2){}try{var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){document.elementFromPoint(x,y).dispatchEvent(new MouseEvent(t,{bubbles:true,clientX:x,clientY:y}));});return true;}catch(e3){return false;}}
        function inputBox(){return document.querySelector('input[type="search"],input[placeholder*="搜索"],input[placeholder*="搜"],input[type="text"],textarea');}
        function fill(el,val){if(!el)return false;try{var p=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value');if(p&&p.set)p.set.call(el,val);else el.value=val;}catch(e){try{el.value=val;}catch(e2){return false;}}try{el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}catch(e3){}return true;}
        function enter(el){try{['keydown','keypress','keyup'].forEach(function(t){el.dispatchEvent(new KeyboardEvent(t,{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));});}catch(e){}try{var f=el.closest('form');if(f)f.submit();}catch(e2){}}
        function mediaReady(){
            if(c.kind==='video'){
                var v=document.querySelector('video');
                if(v){try{v.muted=false;v.play();}catch(e){}try{v.scrollIntoView({block:'start'});}catch(e2){}return true;}
                var pb=best(['播放','立即播放','开始播放','play'],true);if(pb&&phase()>=2){tap(pb);return false;}
            }else if(c.kind==='comic'){
                var imgs=document.images||[],hit=null;for(var i=0;i<imgs.length;i++){try{var r=imgs[i].getBoundingClientRect();if(r.width>240&&r.height>240){hit=imgs[i];break;}}catch(e){}}
                if(hit&&phase()>=3){try{hit.scrollIntoView({block:'start'});}catch(e2){}return true;}
            }
            return false;
        }
        function tick(){
            try{document.documentElement.style.background='#fff';if(document.body)document.body.style.background='#fff';}catch(e){}
            if(mediaReady())return;
            var p=phase();
            if(p===0){
                var inp=inputBox();
                if(!inp){var sb=best(['搜索','搜一搜','search'],true);if(sb){tap(sb);return;}}
                inp=inputBox();if(inp&&c.title){fill(inp,c.title);enter(inp);phase(1);return;}
            }
            if(p<=1){
                var hit=best([c.title,c.title.slice(0,18),c.title.slice(0,12)],true);
                if(hit){tap(hit);phase(2);return;}
                var inp2=inputBox();if(inp2&&c.title&&norm(inp2.value)!==norm(c.title)){fill(inp2,c.title);enter(inp2);phase(1);return;}
            }
            if(c.kind==='comic'&&p>=2&&p<3){
                var ch=best([c.chapterTitle,c.chapterId?('第'+c.chapterId+'章'):''],true);
                if(ch){tap(ch);phase(3);return;}
                var read=best(['开始阅读','继续阅读','阅读','看漫画'],true);if(read){tap(read);phase(3);return;}
            }
            if(c.kind==='video'&&p>=2){var play=best(['播放','立即播放','开始播放','play'],true);if(play){tap(play);phase(3);return;}}
        }
        if(!window.__acfWeb3Timer){window.__acfWeb3Timer=setInterval(tick,700);setTimeout(tick,180);}
    }+')('+JSON.stringify(cfg)+');';
};
W.bridge=function(){
    var kind=A.param('acf_web_kind')||'video',id=A.param('acf_web_id'),title=A.param('acf_web_title')||'ACFun',chapterId=A.param('acf_web_chapter'),chapterTitle=A.param('acf_web_chapter_title');
    try{setPageTitle(title);}catch(e){}
    setResult([{url:W.appUrl,col_type:'x5_webview_single',desc:'list&&screen',extra:{canBack:true,showProgress:true,ua:W.ua,js:W.bridgeScript(kind,id,title,chapterId,chapterTitle),jsLoadingInject:true,floatVideo:true,autoPlay:true,imgLongClick:false}}]);
};
A.videoDetail=function(seed){
    var obj=A.videoObject(seed.id,seed.raw),i=A.videoInfo(obj);if(!i.id)i.id=seed.id;if((!i.title||i.title==='未命名视频')&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;if(!i.uri&&seed.uri)i.uri=seed.uri;
    setPageTitle(i.title||'视频详情');try{if(i.img)setPagePicUrl(A.image(i.img));}catch(e){}
    var d=[],meta=[];if(i.author)meta.push(i.author);if(i.watch)meta.push('播放 '+A.fmtNum(i.watch));if(i.like)meta.push('点赞 '+A.fmtNum(i.like));if(i.duration)meta.push(i.duration);
    d.push({title:i.title,desc:meta.join(' · '),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    d.push({title:'播放',desc:'网页授权兜底',pic_url:A.icon('play'),img:A.icon('play'),col_type:'text_icon',url:W.bridgeUrl('video',i.id,i.title,'',''),extra:{inheritTitle:false,pageTitle:i.title,lineVisible:false}});
    var favItem={kind:'video',id:i.id,title:i.title,img:i.img,uri:i.uri,data:JSON.stringify(obj||{})};
    d.push({title:A.isFavorite(i.id)?'已收藏':'收藏',col_type:'text_3',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});
    d.push({title:'评论',col_type:'text_3',url:A.page('acfun_next_comments',{video_id:i.id,video_title:i.title}),extra:{lineVisible:false}});
    d.push({title:'复制标题',col_type:'text_3',url:'copy://'+i.title,extra:{lineVisible:false}});if(i.desc)d.push({title:A.html(i.desc),col_type:'rich_text',url:'hiker://empty',extra:{textSize:14,lineVisible:false}});setResult(d);
};
A.comicDetail=function(seed){
    var obj=A.comicObject(seed.id,seed.raw),i=A.comicInfo(obj);if(!i.id)i.id=seed.id;if(!i.title&&seed.title)i.title=seed.title;if(!i.img&&seed.img)i.img=seed.img;setPageTitle(i.title||'漫画详情');
    var d=[];d.push({title:i.title,desc:[i.author,i.desc].join('\n').trim(),pic_url:A.image(i.img),img:A.image(i.img),col_type:'movie_1_vertical_pic_blur',url:'hiker://empty',extra:{gradient:true,lineVisible:false}});
    var favItem={kind:'comic',id:i.id,title:i.title,img:i.img,data:JSON.stringify(obj||{})};d.push({title:A.isFavorite(i.id)?'已收藏':'收藏漫画',col_type:'scroll_button',url:A.favoriteLazy(favItem),extra:{lineVisible:false}});d.push({title:'网页阅读',col_type:'scroll_button',url:W.bridgeUrl('comic',i.id,i.title,'',''),extra:{inheritTitle:false,pageTitle:i.title,lineVisible:false}});d.push({title:'复制标题',col_type:'scroll_button',url:'copy://'+i.title,extra:{lineVisible:false}});
    var ch=A.chapterRows(obj,'comic');d.push({title:'章节目录 · '+ch.length,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});for(var c=0;c<ch.length;c++)d.push({title:ch[c].title,col_type:'text_2',url:W.bridgeUrl('comic',i.id,i.title,ch[c].id,ch[c].title),extra:{inheritTitle:false,pageTitle:ch[c].title,lineVisible:false}});if(!ch.length)d.push({title:'网页站内阅读',col_type:'text_1',url:W.bridgeUrl('comic',i.id,i.title,'',''),extra:{inheritTitle:false,lineVisible:false}});setResult(d);
};
W.diag=function(){var text='版本：'+W.version+' / Build '+W.buildNumber+'\n运行：'+W.build+'\n架构：'+W.runtimeMode+'\n终端：固定 APP H5 '+W.appUrl+'\n图片：Web3 内联 XOR + 新缓存\nProvider：ACFunNext '+String(A.version||'')+' / '+String(A.build||'')+'\n图片错误：'+A.getDiag('web3_image_error');try{setPageTitle('ACFun Web3 诊断');}catch(e){}setResult([{title:text,col_type:'long_text',url:'hiker://empty'},{title:'复制诊断',col_type:'text_1',url:'copy://'+text,extra:{lineVisible:false}}]);};
})();


if(typeof ACFunWebNative!=="object"||!ACFunWebNative)throw new Error("ACFun·网页版本地模块导出失败");

ACFunWebNative.__next=(typeof ACFunNext==="object"?ACFunNext:null);

ACFunWebNative.localVersion="1.3.0-test.1";

ACFunWebNative.localBuild=13001;

ACFunWebNative.corePath="hiker://files/tiankong/ACFun·网页版/main.js";

return ACFunWebNative;

})()
