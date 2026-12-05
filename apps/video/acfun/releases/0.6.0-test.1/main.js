/* Tiankong ACFun Local-First Test 0.6.0-test.1 (Build 6001) */

(function(){

/* module: core (acfun_core_v018.js) */
var ac = {
    name: 'ACFun',
    build: '2026.08.20-v0.1.8',
    appVersion: '1.9.7',
    channel: 'acfan',
    frontendBase: 'https://acapp.sexbar.site',
    configUrls: [
        'https://tc-jp-alijs-1375272368.cos.ap-tokyo.myqcloud.com/acfun.json',
        'https://d3q70k4zzxh07f.cloudfront.net/acfun.json'
    ],
    fallbackHosts: [
        'https://acapp.sexbar.site',
        'https://sjacfanapi.sexbar.site',
        'https://api2.uszim.com',
        'https://acg.imscc.cc'
    ],
    ua: 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/122.0 Mobile Safari/537.36',
    d: [],

    safeJson: function(s) {
        if (s == null) return null;
        if (typeof s == 'object') return s;
        s = String(s).trim();
        if (!s) return null;
        try { return JSON.parse(s); } catch(e) {}
        try {
            var b = base64Decode(s);
            if (b && /^[\[{]/.test(String(b).trim())) return JSON.parse(b);
        } catch(e) {}
        return null;
    },

    uniq: function(arr) {
        var o = {}, r = [];
        (arr || []).forEach(function(x){
            x = String(x || '').trim();
            if (!x || o[x]) return;
            o[x] = 1; r.push(x);
        });
        return r;
    },

    str: function(v, def) {
        if (v === undefined || v === null) return def || '';
        if (typeof v == 'string' || typeof v == 'number') return String(v);
        return def || '';
    },

    deepFind: function(obj, keys, depth) {
        if (!obj || depth > 8) return null;
        var lower = {};
        keys.forEach(function(k){ lower[String(k).toLowerCase()] = 1; });
        if (typeof obj == 'object' && !Array.isArray(obj)) {
            for (var k in obj) {
                if (lower[String(k).toLowerCase()] && obj[k] !== undefined && obj[k] !== null && obj[k] !== '') return obj[k];
            }
            for (var k2 in obj) {
                var v = obj[k2];
                if (v && typeof v == 'object') {
                    var got = ac.deepFind(v, keys, depth + 1);
                    if (got !== null && got !== undefined && got !== '') return got;
                }
            }
        } else if (Array.isArray(obj)) {
            for (var i=0;i<obj.length;i++) {
                var got2 = ac.deepFind(obj[i], keys, depth + 1);
                if (got2 !== null && got2 !== undefined && got2 !== '') return got2;
            }
        }
        return null;
    },

    deepStrings: function(obj, out, depth) {
        out = out || []; depth = depth || 0;
        if (depth > 8 || obj == null) return out;
        if (typeof obj == 'string') { out.push(obj); return out; }
        if (Array.isArray(obj)) {
            obj.forEach(function(v){ ac.deepStrings(v, out, depth+1); });
        } else if (typeof obj == 'object') {
            for (var k in obj) ac.deepStrings(obj[k], out, depth+1);
        }
        return out;
    },

    decodeData: function(res) {
        if (!res || typeof res != 'object') return res;
        var data = res.data;
        if (typeof data != 'string') return res;
        var txt = data.trim();
        if (/^[\[{]/.test(txt)) {
            try { res.data = JSON.parse(txt); } catch(e) {}
            return res;
        }
        try {
            var a = base64Decode(txt);
            if (/^[\[{]/.test(String(a).trim())) { res.data = JSON.parse(a); return res; }
            try {
                var rev = String(a).split('').reverse().join('');
                var b = base64Decode(rev);
                if (/^[\[{]/.test(String(b).trim())) { res.data = JSON.parse(b); return res; }
            } catch(e2) {}
        } catch(e) {}
        return res;
    },

    parseResp: function(raw) {
        if (raw == null) return null;
        var res = ac.safeJson(raw);
        if (res == null) return null;
        res = ac.decodeData(res);
        if (res && res.data !== undefined) return res.data;
        if (res && res.result !== undefined) return res.result;
        if (res && res.rows !== undefined) return res.rows;
        return res;
    },

    normalizeHost: function(u) {
        u = String(u || '').trim();
        if (!u) return '';
        if (!/^https?:\/\//i.test(u) && /^[A-Za-z0-9.-]+(?::\d+)?(?:\/.*)?$/.test(u)) u = 'https://' + u;
        if (!/^https?:\/\//i.test(u)) return '';
        var m = u.match(/^(https?:\/\/[^/?#]+)(?:\/.*)?$/i);
        return (m ? m[1] : u).replace(/\/+$/, '');
    },

    collectDomainField: function(obj, wanted, out, depth) {
        out = out || []; depth = depth || 0;
        if (!obj || depth > 8) return out;
        var push = function(v){
            if (v == null) return;
            if (typeof v == 'string') {
                var h = ac.normalizeHost(v);
                if (h) out.push(h);
            } else if (Array.isArray(v)) {
                v.forEach(push);
            } else if (typeof v == 'object') {
                for (var kk in v) push(v[kk]);
            }
        };
        if (typeof obj == 'object' && !Array.isArray(obj)) {
            for (var k in obj) {
                if (wanted[String(k).toLowerCase()]) push(obj[k]);
            }
            for (var k2 in obj) {
                if (obj[k2] && typeof obj[k2] == 'object') ac.collectDomainField(obj[k2], wanted, out, depth+1);
            }
        } else if (Array.isArray(obj)) {
            obj.forEach(function(v){ if (v && typeof v=='object') ac.collectDomainField(v,wanted,out,depth+1); });
        }
        return out;
    },

    pullPriorityHosts: function(cfg) {
        var wanted={};
        ['last_success_domains','lastsuccessdomains','domainlist','availabledomains','generateddomains','domains','fulldomain','convertedsubdomain','originalsubdomainl','api_last_success_domain','apilastsuccessdomain'].forEach(function(k){wanted[k]=1;});
        return ac.uniq(ac.collectDomainField(cfg,wanted,[],0));
    },

    pullHosts: function(cfg) {
        var r = [];
        var keys = ['baseUrl','baseURL','BaseURL','apiUrl','apiURL','apiDomain','apiHost','domain','host','playbackDomain','imgDomain','mp4Domain'];
        keys.forEach(function(k){
            var x = ac.deepFind(cfg, [k], 0);
            if (typeof x == 'string') { var h=ac.normalizeHost(x); if(h)r.push(h); }
            if (Array.isArray(x)) x.forEach(function(v){ var h=ac.normalizeHost(v); if(h)r.push(h); });
        });
        var all = ac.deepStrings(cfg, [], 0);
        all.forEach(function(v){
            if (typeof v!='string') return;
            if (/acfun\.json|\.(png|jpg|jpeg|webp|gif|svg|m3u8|mp4)(\?|$)/i.test(v)) return;
            var h=ac.normalizeHost(v);
            if(h) r.push(h);
        });
        return ac.uniq(r);
    },

    fetchConfig: function(force) {
        var cache = getItem('acfun_remote_config', '');
        var c0 = ac.safeJson(cache);
        if (!force && c0) return c0;
        var lastErr = '';
        for (var i=0;i<ac.configUrls.length;i++) {
            try {
                var raw = fetch(ac.configUrls[i], {timeout:1600, headers:{'User-Agent':ac.ua,'X-Config-Channel':ac.channel,'Accept':'application/json','Cache-Control':'no-cache'}});
                var cfg = ac.safeJson(raw);
                if (!cfg && raw) { try { cfg = ac.safeJson(base64Decode(raw)); } catch(e0) {} }
                if (cfg) {
                    setItem('acfun_remote_config', JSON.stringify(cfg));
                    setItem('acfun_remote_config_ts', String(Date.now()));
                    setItem('acfun_config_url', ac.configUrls[i]);
                    setItem('acfun_last_config_error','');
                    return cfg;
                }
            } catch(e) { lastErr = e.message || String(e); }
        }
        setItem('acfun_last_config_error', lastErr);
        return c0 || {};
    },

    normalizeBase: function(u) {
        u=String(u||'').trim();
        if(!u)return '';
        if(!/^https?:\/\//i.test(u) && /^[A-Za-z0-9.-]+(?::\d+)?(?:\/.*)?$/.test(u))u='https://'+u;
        if(!/^https?:\/\//i.test(u))return '';
        return u.replace(/[?#].*$/,'').replace(/\/+$/,'');
    },

    getRouterNodes: function(force) {
        var cfg=ac.fetchConfig(!!force), r=[];
        if(cfg&&typeof cfg==='object'){
            r=r.concat(ac.pullPriorityHosts(cfg));
            r=r.concat(ac.pullHosts(cfg));
        }
        return ac.uniq(r.map(ac.normalizeBase).filter(function(x){return !!x;}));
    },

    getDiscovered: function() {
        try{return JSON.parse(getItem('acfun_frontend_discovery','{}'))||{};}catch(e){return {};}
    },

    getApiBases: function(force) {
        var r=[], manual=ac.normalizeBase(getItem('acfun_manual_host','')),
            good=ac.normalizeBase(getItem('acfun_good_host','')),
            fd=ac.getDiscovered();
        if(manual)r.push(manual);
        if(good)r.push(good);
        if(fd&&Array.isArray(fd.bases))r=r.concat(fd.bases);
        // Only explicit config fields that look like API/base URLs are allowed here.
        var cfg=ac.fetchConfig(!!force);
        if(cfg&&typeof cfg==='object'){
            ['baseURL','baseUrl','apiURL','apiUrl','apiBaseUri','apiDomain','apiHost'].forEach(function(k){
                var v=ac.deepFind(cfg,[k],0);
                if(typeof v==='string'){var b=ac.normalizeBase(v);if(b)r.push(b);}
                if(Array.isArray(v))v.forEach(function(x){var b=ac.normalizeBase(x);if(b)r.push(b);});
            });
        }
        r=r.concat(ac.fallbackHosts);
        // Random .work domains from router config are router nodes, not direct /video REST roots.
        r=ac.uniq(r.map(ac.normalizeBase).filter(function(x){return !!x && !/\.work(?:\/|$)/i.test(x);}));
        return r.slice(0,10);
    },

    getHosts: function(force) { return ac.getApiBases(force); },

    absoluteUrl: function(base, rel) {
        rel=String(rel||'').trim(); if(!rel)return '';
        if(/^https?:\/\//i.test(rel))return rel;
        var m=String(base||'').match(/^(https?:\/\/[^/]+)/i); if(!m)return '';
        if(rel.indexOf('//')===0)return 'https:'+rel;
        if(rel.charAt(0)==='/')return m[1]+rel;
        var p=String(base||'').replace(/[?#].*$/,'');
        p=p.replace(/\/[^/]*$/,'/');
        return p+rel;
    },

    scanFrontendText: function(text, origin, out, label) {
        text=String(text||''); if(!text)return;
        out=out||{bases:[],prefixes:[],routes:{},snippets:[],scripts:[],version:'',build:''};
        var targets=['video/guessLike','video/list','video/getByClassify','video/classifyList','search/keyWordV2','search/keyWord','video/getVideoById','video/commentList','video/danmaku/list','sys/getDynamicDomain'];
        // Absolute URLs / baseURL literals.
        var m,re=/https?:\\?\/\\?\/[A-Za-z0-9._~:/?#\[\]@!$&()*+,;=%-]+/g,c=0;
        while((m=re.exec(text))&&c++<160){
            var u=String(m[0]).replace(/\\\//g,'/').replace(/["'`)\]}>,;]+$/,'');
            if(/\.(js|css|png|jpg|jpeg|svg|webp|gif|woff2?)(\?|$)/i.test(u))continue;
            if(/acfun\.json/i.test(u))continue;
            var base=ac.normalizeBase(u);
            if(base && !/sentry|flutter\.dev|github\.com|pub\.dev/i.test(base))out.bases.push(base);
            targets.forEach(function(t){
                var p=u.indexOf(t);if(p>=0){
                    var rb=u.slice(p); out.routes[t]=rb;
                    var b0=ac.normalizeBase(u.slice(0,p)); if(b0)out.bases.push(b0);
                    var pref=u.slice((u.match(/^https?:\/\/[^/]+/i)||[''])[0].length,p);
                    if(pref)out.prefixes.push(pref);
                }
            });
        }
        // Quoted strings containing known logical routes. This recovers exact prefixes such as /api/v1/.
        targets.forEach(function(t){
            var pos=0,n=0;
            while((pos=text.indexOf(t,pos))>=0 && n++<10){
                var a=Math.max(0,pos-220),b=Math.min(text.length,pos+t.length+220),w=text.slice(a,b);
                if(out.snippets.length<40)out.snippets.push((label||'js')+' :: '+w.replace(/\s+/g,' ').slice(0,420));
                // find nearest URL/path-shaped token around the target
                var local=pos-a, left=local, right=local+t.length;
                while(left>0 && !/["'`\s(){}\[\],;]/.test(w.charAt(left-1)) && local-left<220)left--;
                while(right<w.length && !/["'`\s(){}\[\],;]/.test(w.charAt(right)) && right-local<260)right++;
                var token=w.slice(left,right).replace(/\\\//g,'/').replace(/^[=:]+|[=:]+$/g,'');
                if(token.length<320 && token.indexOf(t)>=0){
                    if(/^https?:\/\//i.test(token)){
                        var idx=token.indexOf(t), base=ac.normalizeBase(token.slice(0,idx)); if(base)out.bases.push(base);
                        out.routes[t]=token.slice(idx);
                    }else{
                        var idx2=token.indexOf(t), pref=token.slice(0,idx2);
                        if(pref && /^\/?[A-Za-z0-9_./-]+$/.test(pref))out.prefixes.push(pref);
                        if(/^\/?[A-Za-z0-9_./-]+(?:\?.*)?$/.test(token))out.routes[t]=token.replace(/^\/+/, '');
                    }
                }
                pos+=t.length;
            }
        });
        // Common SPA baseURL/api-base patterns.
        var br=/(?:baseURL|baseUrl|apiBaseUri|apiBase|apiUrl|apiURL)\s*[:=]\s*["'`]([^"'`]+)["'`]/g,bc=0;
        while((m=br.exec(text))&&bc++<30){var bu=ac.absoluteUrl(origin,m[1]);if(bu)out.bases.push(ac.normalizeBase(bu));}
        // Version/build info from inline console logs.
        var vm=text.match(/Version:\s*([0-9.]+)/i); if(vm)out.version=vm[1];
        var bm=text.match(/Build:\s*([0-9.]+)/i); if(bm)out.build=bm[1];
        // security markers are diagnostic clues only; do not invent signing.
        ['X-Signature','X-Timestamp','X-Device-Fingerprint','signKey','authKey'].forEach(function(k){
            var p=text.indexOf(k);if(p>=0&&out.snippets.length<40)out.snippets.push((label||'js')+' security '+k+' :: '+text.slice(Math.max(0,p-160),Math.min(text.length,p+260)).replace(/\s+/g,' '));
        });
    },

    discoverFrontend: function(force) {
        var cached=ac.getDiscovered(); if(!force && cached && cached.time && cached.scripts && cached.scripts.length)return cached;
        var out={time:Date.now(),base:ac.frontendBase,bases:[],prefixes:[],routes:{},snippets:[],scripts:[],version:'',build:'',errors:[]};
        try{
            var html=fetch(ac.frontendBase+'/?_t='+Date.now(),{timeout:2600,headers:{'User-Agent':ac.ua,'Accept':'text/html,*/*','Cache-Control':'no-cache'}});
            ac.scanFrontendText(html,ac.frontendBase,out,'html');
            var scripts=[], mm, rr=/<script[^>]+src=["']([^"']+)["']/ig;
            while((mm=rr.exec(String(html||'')))&&scripts.length<30){var su=ac.absoluteUrl(ac.frontendBase,mm[1]);if(su&&scripts.indexOf(su)<0)scripts.push(su);}
            scripts.sort(function(a,b){
                function score(x){var q=0;if(/app|main|index|page|chunk/i.test(x))q-=8;if(/polyfill|webpack|runtime/i.test(x))q+=3;return q;}
                return score(a)-score(b);
            });
            var scanned=0;
            for(var i=0;i<scripts.length && scanned<12;i++){
                try{
                    var js=fetch(scripts[i],{timeout:2200,headers:{'User-Agent':ac.ua,'Accept':'*/*','Referer':ac.frontendBase+'/'}});
                    scanned++;out.scripts.push(scripts[i]);
                    ac.scanFrontendText(js,scripts[i],out,'js'+scanned);
                    // Once the critical list/detail/search routes have been observed, further chunks add little value.
                    if(out.routes['video/list'] && (out.routes['video/guessLike']||out.routes['video/getByClassify']) && out.routes['video/getVideoById'] && scanned>=4)break;
                }catch(e1){out.errors.push('JS '+scripts[i]+' : '+String(e1.message||e1));}
            }
        }catch(e){out.errors.push('HTML: '+String(e.message||e));}
        out.bases=ac.uniq(out.bases.map(ac.normalizeBase).filter(function(x){return !!x && !/\.work(?:\/|$)/i.test(x);}));
        // Same-origin is a useful candidate only when the bundle exposes relative API paths.
        var hasRel=false;for(var k in out.routes){if(String(out.routes[k]||'').charAt(0)!=='h')hasRel=true;}
        if(hasRel)out.bases.unshift(ac.frontendBase);
        out.bases=ac.uniq(out.bases).slice(0,16);
        out.prefixes=ac.uniq(out.prefixes.map(function(p){
            p=String(p||'').replace(/^https?:\/\/[^/]+/i,'');
            if(!p)return '';
            if(p.charAt(0)!=='/')p='/'+p;
            if(p.charAt(p.length-1)!=='/')p+='/';
            return p;
        }).filter(function(p){return p.length<100;}));
        if(out.prefixes.indexOf('/api/')<0)out.prefixes.push('/api/');
        if(out.prefixes.indexOf('/')<0)out.prefixes.push('/');
        out.prefixes=out.prefixes.slice(0,12);
        setItem('acfun_frontend_discovery',JSON.stringify(out));
        return out;
    },

    discoveredSummary: function(fd) {
        fd=fd||ac.getDiscovered();
        var r=[];
        r.push('前端：'+(fd.base||ac.frontendBase));
        if(fd.version||fd.build)r.push('Web '+(fd.version||'')+' build '+(fd.build||''));
        r.push('脚本：'+((fd.scripts||[]).length)+' 个');
        r.push('API Bases：\n'+((fd.bases||[]).join('\n')||'未识别'));
        r.push('Prefixes：'+((fd.prefixes||[]).join('  ')||'未识别'));
        var ks=[];for(var k in (fd.routes||{}))ks.push(k+' => '+fd.routes[k]);
        r.push('Routes：\n'+(ks.join('\n')||'未识别'));
        if(fd.errors&&fd.errors.length)r.push('Errors：\n'+fd.errors.slice(-6).join('\n'));
        return r.join('\n');
    },

    randomDevice: function() {
        var d = getItem('acfun_device_id','');
        if (d) return d;
        d = 'hk' + String(Date.now()) + String(Math.floor(Math.random()*1000000));
        setItem('acfun_device_id', d);
        return d;
    },

    headers: function() {
        var t = getItem('acfun_token','');
        var cfg = ac.safeJson(getItem('acfun_remote_config','')) || {};
        var cfgApp = ac.deepFind(cfg,['appCode','app_code','appId','app_id'],0);
        var appCode = (typeof cfgApp=='string' && cfgApp.length<100) ? cfgApp : ac.channel;
        var h = {
            'User-Agent': ac.ua,
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json;charset=UTF-8',
            'X-Config-Channel': ac.channel,
            'appCode': appCode,
            'channel': ac.channel,
            'version': ac.appVersion,
            'appVersion': ac.appVersion,
            'platform': 'android',
            'deviceId': ac.randomDevice()
        };
        if (t) {
            h['token'] = t;
            h['userToken'] = t;
            h['accessToken'] = t;
            h['Authorization'] = 'Bearer ' + t;
        }
        return h;
    },

    storeToken: function(obj) {
        var t = ac.deepFind(obj, ['token','userToken','accessToken'], 0);
        if (t && typeof t == 'string' && t.length > 6) { setItem('acfun_token', t); return true; }
        return false;
    },

    candidateTargets: function(path) {
        path=String(path||'').replace(/^\/+/, '');
        var fd=ac.getDiscovered(), bases=ac.getApiBases(false), out=[];
        var route=fd&&fd.routes?String(fd.routes[path]||''):'';
        if(route){
            if(/^https?:\/\//i.test(route))out.push(route);
            else bases.forEach(function(b){out.push(ac.normalizeBase(b)+'/'+route.replace(/^\/+/,''));});
        }
        var prefs=fd&&Array.isArray(fd.prefixes)?fd.prefixes.slice():[];
        if(prefs.indexOf('/api/')<0)prefs.push('/api/');
        if(prefs.indexOf('/')<0)prefs.push('/');
        prefs=ac.uniq(prefs).slice(0,8);
        bases.forEach(function(b){
            b=ac.normalizeBase(b);if(!b)return;
            prefs.forEach(function(p){
                p=String(p||'/'); if(p.charAt(0)!=='/')p='/'+p;if(p.charAt(p.length-1)!=='/')p+='/';
                out.push(b+p+path);
            });
        });
        return ac.uniq(out).slice(0,48);
    },

    isRouteMiss: function(jr, status, body) {
        if (Number(status)===404) return true;
        if (!jr || typeof jr!='object') return false;
        var code = Number(jr.code!==undefined?jr.code:(jr.status!==undefined?jr.status:jr.statusCode));
        var msg = String(jr.message || jr.msg || jr.error || body || '').toLowerCase();
        if (code===404) return true;
        if (/resource\s+not\s+found|route\s+not\s+found|endpoint\s+not\s+found|no\s+route|not\s+found/.test(msg) && (jr.data==null || jr.result==='fail')) return true;
        return false;
    },

    isBusinessError: function(jr) {
        if (!jr || typeof jr!='object') return false;
        var c = jr.code!==undefined?Number(jr.code):(jr.statusCode!==undefined?Number(jr.statusCode):NaN);
        if (isNaN(c) || c===0 || c===200) return false;
        if (c===404) return true;
        var hasData = jr.data!==undefined && jr.data!==null;
        var result = String(jr.result||'').toLowerCase();
        return !hasData || result==='fail' || result==='error';
    },

    apiRaw: function(path, params, opt) {
        params=params||{};opt=opt||{};
        var urls=ac.candidateTargets(path), errs=[],attempts=[],maxAttempts=Number(opt.maxAttempts||12),count=0;
        var methods=opt.method?[String(opt.method).toUpperCase()]:(opt.write===true||opt.allowGet===false?['POST']:['GET','POST']);
        // If exact frontend route discovery exists, test it before generic prefix permutations.
        outer:for(var mi=0;mi<methods.length;mi++){
            var method=methods[mi];
            for(var ui=0;ui<urls.length;ui++){
                if(count++>=maxAttempts)break outer;
                var u=urls[ui];
                try{
                    var target=u,options={timeout:Number(opt.timeout||1050),headers:ac.headers(),method:method,withStatusCode:true};
                    if(method==='GET')target=buildUrl(u,params);else options.body=JSON.stringify(params||{});
                    var got=fetch(target,options),wrap=ac.safeJson(got);
                    if(!wrap){var e0=method+' '+target+' -> EMPTY';attempts.push(e0);errs.push(e0);continue;}
                    var status=Number(wrap.statusCode||wrap.status||0),body=wrap.body!==undefined?wrap.body:got,jr=ac.safeJson(body),code=jr&&jr.code!==undefined?jr.code:'',msg=jr?String(jr.message||jr.msg||jr.error||''):String(body||'');
                    var line=method+' '+target+' -> HTTP '+status+(code!==''?' code='+code:'')+(msg?' '+msg.replace(/\s+/g,' ').slice(0,110):'');attempts.push(line);
                    if(ac.isRouteMiss(jr,status,body)||status===405){errs.push(line);continue;}
                    if(status>=200&&status<300&&jr&&!ac.isBusinessError(jr)){
                        ac.storeToken(jr);
                        var origin=(target.match(/^https?:\/\/[^/]+/i)||[''])[0];if(origin)setItem('acfun_good_host',origin);
                        setItem('acfun_last_api',target);setItem('acfun_last_status',String(status));setItem('acfun_last_business_code',String(code));setItem('acfun_last_attempts',attempts.join('\n'));setItem('acfun_last_success_body',String(body||'').slice(0,1800));
                        return {ok:true,raw:typeof body==='string'?body:JSON.stringify(body),json:jr,url:target,status:status,attempts:attempts};
                    }
                    errs.push(line+' BODY='+String(body||'').replace(/\s+/g,' ').slice(0,220));
                }catch(e){var ee=method+' '+u+' -> '+String(e.message||e);attempts.push(ee);errs.push(ee);}
            }
        }
        setItem('acfun_last_attempts',attempts.join('\n'));setItem('acfun_last_probe_error',errs.slice(-20).join('\n'));
        return {ok:false,error:errs.slice(-20).join(' | '),attempts:attempts};
    },

    api: function(path, params, opt) {
        var r = ac.apiRaw(path, params, opt);
        if (!r.ok) throw new Error(r.error || ('接口失败: '+path));
        var data = ac.parseResp(r.raw);
        if (data == null) data = r.json;
        return data;
    },

    ensureTraveler: function() {
        if (getItem('acfun_token','')) return true;
        var now=Date.now(), last=Number(getItem('acfun_traveler_try_ts','0'));
        if (last && now-last < 10*60*1000) return false;
        setItem('acfun_traveler_try_ts',String(now));
        var p = {deviceId:ac.randomDevice(), appCode:ac.channel, channel:ac.channel, version:ac.appVersion, platform:'android'};
        try {
            var r = ac.apiRaw('user/traveler/', p, {timeout:1000,maxAttempts:4,write:true});
            if (r.ok && ac.storeToken(r.json)) return true;
        } catch(e) {}
        return false;
    },

    arr: function(data) {
        if (Array.isArray(data)) return data;
        if (!data || typeof data != 'object') return [];
        var keys = ['list','records','rows','items','dataList','videoList','videos','content','resultList'];
        for (var i=0;i<keys.length;i++) if (Array.isArray(data[keys[i]])) return data[keys[i]];
        for (var k in data) {
            if (Array.isArray(data[k]) && data[k].length) return data[k];
        }
        for (var k2 in data) {
            if (data[k2] && typeof data[k2]=='object') {
                var a = ac.arr(data[k2]); if (a.length) return a;
            }
        }
        return [];
    },

    pick: function(o, keys, def) {
        if (!o) return def || '';
        for (var i=0;i<keys.length;i++) {
            var k=keys[i]; if (o[k] !== undefined && o[k] !== null && o[k] !== '') return o[k];
        }
        return def || '';
    },

    itemInfo: function(x) {
        x = x || {};
        var v = x.video || x.videoInfo || x.content || x;
        if (v && v.video && typeof v.video=='object') v=v.video;
        var u = x.user || x.userInfo || x.blogger || v.user || v.userInfo || {};
        var id = ac.pick(v,['videoId','id','vid','lsjVideoId'], ac.pick(x,['videoId','id','vid'],''));
        var title = ac.pick(v,['videoTitle','title','name','video_title'], ac.pick(x,['title','name'], '未命名'));
        var img = ac.pick(v,['videoCover','cover','coverUrl','img','image','imgurl','poster','defaultVideoPoster'], ac.pick(x,['cover','img','image'],''));
        var author = ac.pick(u,['nickname','nickName','name','username','userName'], ac.pick(v,['author','userName','nickname'],''));
        var duration = ac.pick(v,['duration','videoDuration','video_duration'], '');
        var watch = ac.pick(v,['watchNum','viewNum','playNum','fakeWatchNum','statisticsTimes'], '');
        var like = ac.pick(v,['likeNum','likes','favoriteNum'], '');
        var uri = ac.pick(v,['videoUri','videoUrl','playUrl','url','movieurl'], '');
        return {id:String(id||''),title:String(title||'未命名'),img:String(img||''),author:String(author||''),duration:String(duration||''),watch:String(watch||''),like:String(like||''),uri:String(uri||''),raw:v};
    },

    image: function(u) {
        u = String(u || ''); if (!u) return '';
        if (/^https?:\/\//.test(u)) return u + '@Referer=';
        var cfg=ac.fetchConfig(false);
        var d=ac.deepFind(cfg,['imgDomain','imageDomain','cdnDomain'],0);
        if (typeof d=='string' && /^https?:\/\//.test(d)) return ac.normalizeHost(d)+'/'+u.replace(/^\/+/, '')+'@Referer=';
        return u;
    },

    fmtNum: function(v) {
        var n=Number(v); if (!isFinite(n)) return String(v||'');
        if (n>=10000) return (n/10000).toFixed(n>=100000?0:1)+'万';
        return String(n);
    },

    detailUrl: function(info) {
        return 'hiker://page/acfun_detail?rule=' + encodeURIComponent(MY_RULE.title) + '&simple=true#noHistory#';
    },

    addVideoCard: function(d, x, col) {
        var info=ac.itemInfo(x);
        var desc=[];
        if (info.author) desc.push(info.author);
        if (info.watch) desc.push('▶ '+ac.fmtNum(info.watch));
        if (info.like) desc.push('♥ '+ac.fmtNum(info.like));
        if (info.duration) desc.push(info.duration);
        d.push({
            title: info.title,
            desc: desc.join('  '),
            img: ac.image(info.img),
            url: ac.detailUrl(info),
            col_type: col || getItem('acfun_card_style','movie_2'),
            extra: {
                video_id: info.id,
                video_title: info.title,
                video_img: info.img,
                video_uri: info.uri,
                video_data: JSON.stringify(info.raw || {}),
                pageTitle: info.title,
                longClick: [
                    {title:'加入本地收藏', js: $.toString(function(){ var __s=getItem('acfun_core_src_v018','');if(!__s)return 'toast://核心缓存不存在，请重新打开ACFun';eval(__s);var c=ac; return c.favoriteFromParams(); })},
                    {title:'复制标题', js: $.toString(function(){ return 'copy://'+(MY_PARAMS.video_title||''); })}
                ]
            }
        });
    },

    categoryList: function() {
        try { return ac.arr(ac.api('video/classifyList', {}, {timeout:950,maxAttempts:10})); } catch(e) { setItem('acfun_last_classify_error', e.message||String(e)); }
        return [];
    },

    videoList: function(tab, page) {
        var size=Number(getItem('acfun_page_size','20')) || 20;
        var cid=getMyVar('acfun_classify_id','');
        var p={pageNum:page,page:page,pageSize:size,limit:size,sortType:tab,orderBy:tab,classifyId:cid};
        if (tab=='short') { p.videoContentType='shortVideo'; p.videoType='shortVideo'; p.videoTypeName='shortVideo'; }
        var tries = cid ? [['video/getByClassify',p],['video/list',p]] : (tab=='recommend' ? [['video/guessLike',p],['video/list',p]] : [['video/list',p]]);
        for (var i=0;i<tries.length;i++) {
            try {
                var data=ac.api(tries[i][0], tries[i][1], {timeout:950,maxAttempts:10});
                var a=ac.arr(data); if (a.length) return a;
            } catch(e) { setItem('acfun_last_list_error', e.message || String(e)); }
        }
        return [];
    },

    nav: function(d) {
        var tabs=[['推荐','recommend'],['最新','new'],['热门','hot'],['分类','classify'],['短视频','short']];
        var cur=getMyVar('acfun_tab','recommend');
        tabs.forEach(function(t){
            d.push({
                title: cur==t[1] ? '““””<b><font color="#7B61FF">'+t[0]+'</font></b>' : t[0],
                col_type:'scroll_button',
                url: $('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_tab',v); if(v!='classify') clearMyVar('acfun_classify_id'); refreshPage(); return 'hiker://empty';}, t[1])
            });
        });
        [['收藏','acfun_favorites'],['历史','acfun_history'],['设置','acfun_settings']].forEach(function(t){
            d.push({title:t[0],col_type:'scroll_button',url:'hiker://page/'+t[1]+'?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true#noRecordHistory#',extra:{inheritTitle:false,pageTitle:t[0]}});
        });
    },

    home: function() {
        var d=[];
        if (MY_PAGE==1) {
            d.push({title:'搜索',desc:'搜索视频 / UP / 标签',col_type:'input',url:$.toString(function(){return 'hiker://search?s='+encodeURIComponent(input)+'&rule='+encodeURIComponent(MY_RULE.title);}),extra:{defaultValue:'',onChange:$.toString(function(){})}});
            ac.nav(d);
            var tab=getMyVar('acfun_tab','recommend');
            if (tab=='classify') {
                var cs=ac.categoryList();
                if (!cs.length) d.push({title:'分类接口暂未返回数据',desc:'可到“设置 → 接口诊断”查看真实响应',col_type:'text_center_1',url:'hiker://page/acfun_diag?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true'});
                cs.forEach(function(c,i){
                    var id=ac.pick(c,['classifyId','id','videoTypeId','typeId'], String(i));
                    var name=ac.pick(c,['classifyName','name','title','videoTypeName'],'分类'+(i+1));
                    var cur=getMyVar('acfun_classify_id','');
                    d.push({title:cur==String(id)?'““””<b><font color="#7B61FF">'+name+'</font></b>':String(name),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_classify_id',String(v));refreshPage();return 'hiker://empty';},String(id))});
                });
            }
        }
        var tab2=getMyVar('acfun_tab','recommend');
        if (tab2=='classify' && !getMyVar('acfun_classify_id','')) {
            var cs2=ac.categoryList();
            if (cs2.length) putMyVar('acfun_classify_id', String(ac.pick(cs2[0],['classifyId','id','videoTypeId','typeId'],'0')));
        }
        var list=ac.videoList(tab2, MY_PAGE);
        list.forEach(function(x){ac.addVideoCard(d,x);});
        if (!list.length && MY_PAGE==1) {
            var fd=ac.getDiscovered();
            d.push({title:(fd&&fd.scripts&&fd.scripts.length?'重新解析当前 Web 前端接口':'首次使用：解析当前 Web 前端接口'),desc:'已确认 .work 域名属于路由节点，不再把它们当 /video API 直接请求。这里会读取 acapp.sexbar.site 当前页面及 JS bundle，自动提取真实 API Base、路径前缀和 video/search 路由，结果只需缓存一次。',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){showLoading('正在解析 Web 前端接口…');var __s=getItem('acfun_core_src_v018','');if(!__s){hideLoading();return 'toast://核心缓存不存在，请重新导入/打开 ACFun';}eval(__s);var fd=ac.discoverFrontend(true);clearItem('acfun_good_host');hideLoading();refreshPage(false);return 'toast://解析完成：'+((fd.scripts||[]).length)+' 个脚本，'+Object.keys(fd.routes||{}).length+' 条路由';})});
            d.push({title:'暂未获取到内容',desc:'如果点上面的“解析当前 Web 前端接口”后仍为空，再进入接口诊断查看 Frontend Discovery 和真实请求，不再需要等待全域名探针。',col_type:'long_text',url:'hiker://page/acfun_diag?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true'});
        }
        setResult(d);
    },

    search: function() {
        var d=[];
        var kw=getParam('kw','') || getParam('s','') || getMyVar('acfun_search_kw','');
        if (!kw) {
            try { kw=decodeURIComponent(getParam('q','')); } catch(e) {}
        }
        putMyVar('acfun_search_kw',kw);
        var size=Number(getItem('acfun_page_size','20'))||20;
        var p={keyword:kw,keyWord:kw,name:kw,pageNum:MY_PAGE,page:MY_PAGE,pageSize:size,limit:size,searchType:'video'};
        var list=[];
        try { list=ac.arr(ac.api('search/keyWordV2',p,{timeout:950,maxAttempts:10})); } catch(e) { setItem('acfun_last_search_error',e.message||String(e)); }
        if (!list.length) try { list=ac.arr(ac.api('search/keyWord',p,{timeout:950,maxAttempts:10})); } catch(e2) {}
        list.forEach(function(x){ac.addVideoCard(d,x,'movie_2');});
        if (!list.length && MY_PAGE==1) d.push({title:'没有搜索到结果',desc:'关键词：'+kw+'\n如 APP 内能搜到而这里为空，请从设置页打开接口诊断。',col_type:'long_text',url:'hiker://page/acfun_diag?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true'});
        setResult(d);
    },

    getDetail: function(id, fallback) {
        var obj = fallback || {};
        if (id) {
            try {
                var data=ac.api('video/getVideoById',{videoId:id,id:id},{timeout:950,maxAttempts:10});
                if (data && typeof data=='object') obj=data.video || data.videoInfo || data;
            } catch(e) { setItem('acfun_last_detail_error',e.message||String(e)); }
        }
        return obj || {};
    },

    favoriteList: function() { try{return JSON.parse(getItem('acfun_favs','[]'))||[];}catch(e){return[];} },
    historyList: function() { try{return JSON.parse(getItem('acfun_hist','[]'))||[];}catch(e){return[];} },
    saveList: function(key,list,max) { setItem(key,JSON.stringify((list||[]).slice(0,max||300))); },
    upsert: function(list,item) { var id=String(item.id||''); list=(list||[]).filter(function(x){return String(x.id||'')!=id || !id;}); item.time=Date.now(); list.unshift(item); return list; },
    paramItem: function() { return {id:String(MY_PARAMS.video_id||''),title:String(MY_PARAMS.video_title||''),img:String(MY_PARAMS.video_img||''),uri:String(MY_PARAMS.video_uri||''),data:String(MY_PARAMS.video_data||'{}')}; },
    favoriteFromParams: function() { var it=ac.paramItem(); var l=ac.upsert(ac.favoriteList(),it); ac.saveList('acfun_favs',l,500); return 'toast://已加入本地收藏'; },
    removeFavorite: function(id) { var l=ac.favoriteList().filter(function(x){return String(x.id)!=String(id);}); ac.saveList('acfun_favs',l,500); return true; },
    addHistory: function(item) { var l=ac.upsert(ac.historyList(),item); ac.saveList('acfun_hist',l,300); },

    isFavorite: function(id) { return ac.favoriteList().some(function(x){return String(x.id)==String(id);}); },

    detail: function() {
        var d=[];
        var id=String(MY_PARAMS.video_id||'');
        var fb=ac.safeJson(MY_PARAMS.video_data||'{}')||{};
        if (MY_PARAMS.video_title && !fb.title) fb.title=MY_PARAMS.video_title;
        if (MY_PARAMS.video_img && !fb.cover) fb.cover=MY_PARAMS.video_img;
        if (MY_PARAMS.video_uri && !fb.videoUri) fb.videoUri=MY_PARAMS.video_uri;
        var obj=ac.getDetail(id,fb); var info=ac.itemInfo(obj);
        if (!info.id) info.id=id; if (!info.title) info.title=MY_PARAMS.video_title||'视频详情';
        setPageTitle(info.title);
        setPagePicUrl(ac.image(info.img));
        var desc=[]; if(info.author)desc.push('UP：'+info.author); if(info.watch)desc.push('播放 '+ac.fmtNum(info.watch)); if(info.like)desc.push('喜欢 '+ac.fmtNum(info.like));
        d.push({title:info.title,desc:desc.join('  '),img:ac.image(info.img),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
        d.push({title:'▶ 播放',col_type:'text_3',url:$('hiker://empty#noLoading#').lazyRule(function(vid,raw,title,img,uri){var __s=getItem('acfun_core_src_v018','');if(!__s)return 'toast://核心缓存不存在，请重新打开ACFun';eval(__s);var c=ac;var it={id:vid,title:title,img:img,uri:uri,data:raw};c.addHistory(it);return c.play(vid,raw,uri);},info.id,JSON.stringify(obj),info.title,info.img,info.uri)});
        d.push({title:ac.isFavorite(info.id)?'★ 已收藏':'☆ 收藏',col_type:'text_3',url:$('hiker://empty#noLoading#').lazyRule(function(vid,title,img,uri,raw){var __s=getItem('acfun_core_src_v018','');if(!__s)return 'toast://核心缓存不存在，请重新打开ACFun';eval(__s);var c=ac;if(c.isFavorite(vid)){c.removeFavorite(vid);refreshPage(false);return 'toast://已取消收藏';}var l=c.favoriteList();l=c.upsert(l,{id:vid,title:title,img:img,uri:uri,data:raw});c.saveList('acfun_favs',l,500);refreshPage(false);return 'toast://已收藏';},info.id,info.title,info.img,info.uri,JSON.stringify(obj))});
        d.push({title:'💬 评论',col_type:'text_3',url:'hiker://page/acfun_comments?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true#noRecordHistory#',extra:{video_id:info.id,video_title:info.title,pageTitle:'评论 · '+info.title}});
        var intro=ac.pick(obj,['description','desc','introduction','content','videoDesc'],'');
        if (intro) d.push({title:'<b>简介</b><br>'+String(intro).replace(/\n/g,'<br>'),col_type:'rich_text',url:'hiker://empty'});
        var tags=ac.pick(obj,['videoTags','tags','tagList'],[]); if(Array.isArray(tags)&&tags.length){d.push({title:'标签：'+tags.map(function(t){return ac.pick(t,['name','title','tagName'],String(t));}).join(' · '),col_type:'long_text',url:'hiker://empty'});}
        var rel=[]; try{rel=ac.arr(ac.api('video/dataCenterMaybeLike',{videoId:info.id,pageNum:1,pageSize:12}));}catch(e){}
        if(rel.length)d.push({title:'““相关推荐””',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
        rel.forEach(function(x){ac.addVideoCard(d,x,'movie_3');});
        setResult(d);
    },

    urlScore: function(u) {
        var s=0; u=String(u||'');
        if (/^https?:\/\//.test(u)) s+=3;
        if (/\.m3u8(\?|$)/i.test(u)) s+=8;
        if (/\.mp4(\?|$)/i.test(u)) s+=7;
        if (/play|video|m3u8|mp4/i.test(u)) s+=2;
        return s;
    },

    collectMedia: function(obj, arr, names, depth, keyName) {
        arr=arr||[];names=names||[];depth=depth||0;if(depth>9||obj==null)return;
        if(typeof obj=='string'){
            if(ac.urlScore(obj)>=6){arr.push(obj);names.push(String(keyName||'线路'));} return;
        }
        if(Array.isArray(obj)){obj.forEach(function(v,i){ac.collectMedia(v,arr,names,depth+1,keyName?keyName+(i+1):('线路'+(i+1)));});return;}
        if(typeof obj=='object'){
            var label=ac.pick(obj,['qualityName','clarityName','quality','clarity','resolution','name','title','bitrate'],keyName||'线路');
            for(var k in obj){
                var v=obj[k];
                if(typeof v=='string' && ac.urlScore(v)>=6){arr.push(v);names.push(String(label||k));}
            }
            for(var k2 in obj){var v2=obj[k2]; if(v2&&typeof v2=='object')ac.collectMedia(v2,arr,names,depth+1,label);}
        }
    },

    danmuFile: function(id) {
        if (getItem('acfun_auto_danmu','1')!='1' || !id) return '';
        try {
            var data=ac.api('video/danmaku/list',{videoId:id,pageNum:1,pageSize:5000});
            var list=ac.arr(data), out=[];
            list.forEach(function(x){
                var text=ac.pick(x,['text','content','danmakuContent','comment_content'],'');
                var time=Number(ac.pick(x,['time','position','playTime','second','videoTime'],0));
                if(time>100000)time=time/1000;
                if(text)out.push({text:String(text),time:time||0});
            });
            if(!out.length)return '';
            var p='hiker://files/cache/acfun_danmu_'+String(id).replace(/[^a-zA-Z0-9_-]/g,'_')+'.json';
            writeFile(p,JSON.stringify(out));
            return p;
        } catch(e){return '';}
    },

    play: function(id, raw, direct) {
        var obj=ac.safeJson(raw)||{}; var urls=[],names=[];
        if(direct && ac.urlScore(direct)>=6){urls.push(direct);names.push('默认');}
        ac.collectMedia(obj,urls,names,0,'默认');
        if(!urls.length && id){
            var tries=[['video/can/watch',{videoId:id}],['video/cdn/refresh',{videoId:id}],['api/m3u8/play',{videoId:id}],['m3u8/play',{videoId:id}]];
            for(var i=0;i<tries.length && !urls.length;i++){
                try{var data=ac.api(tries[i][0],tries[i][1]);ac.collectMedia(data,urls,names,0,'线路');}catch(e){}
            }
        }
        var seen={},u2=[],n2=[];
        for(var j=0;j<urls.length;j++){var u=String(urls[j]);if(!seen[u]){seen[u]=1;u2.push(u);n2.push(names[j]||('线路'+(u2.length)));}}
        if(!u2.length)return 'toast://未解析到播放地址，请到设置→接口诊断查看详情/播放接口返回';
        var ret={urls:u2,names:n2,headers:u2.map(function(){return {'User-Agent':ac.ua,'Referer':''};})};
        var dm=ac.danmuFile(id); if(dm)ret.danmu=dm;
        return JSON.stringify(ret);
    },

    comments: function() {
        var d=[];var id=String(MY_PARAMS.video_id||'');setPageTitle('评论 · '+String(MY_PARAMS.video_title||''));
        if(MY_PAGE==1){
            var cur=getMyVar('acfun_comment_sort','hot');
            [['最热','hot'],['最新','new']].forEach(function(t){d.push({title:cur==t[1]?'““””<b><font color="#7B61FF">'+t[0]+'</font></b>':t[0],col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_comment_sort',v);refreshPage();return 'hiker://empty';},t[1])});});
        }
        var p={videoId:id,pageNum:MY_PAGE,pageSize:30,sortType:getMyVar('acfun_comment_sort','hot')}, list=[];
        try{list=ac.arr(ac.api('video/commentList',p));}catch(e){setItem('acfun_last_comment_error',e.message||String(e));}
        list.forEach(function(x){
            var u=x.user||x.userInfo||{};
            var name=ac.pick(u,['nickname','name','userName'],ac.pick(x,['userName','nickname'],'匿名'));
            var text=ac.pick(x,['content','commentContent','comment_content','text'],'');
            var tm=ac.pick(x,['createTime','time','createdAt'],'');
            var lk=ac.pick(x,['likeNum','likes','likeCount'],'');
            var title='<b>'+name+'</b>'+(lk?'　♥ '+ac.fmtNum(lk):'')+'<br>'+String(text||'').replace(/\n/g,'<br>')+(tm?'<br><small>'+tm+'</small>':'');
            d.push({title:title,col_type:'rich_text',url:'hiker://empty'});
        });
        if(!list.length&&MY_PAGE==1)d.push({title:'暂无评论或评论接口参数仍需校准',col_type:'text_center_1',url:'hiker://page/acfun_diag?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true'});
        setResult(d);
    },

    localPage: function(type) {
        var d=[], list=type=='fav'?ac.favoriteList():ac.historyList();
        setPageTitle(type=='fav'?'本地收藏':'播放历史');
        if(MY_PAGE==1)d.push({title:'共 '+list.length+' 条　｜　清空',col_type:'text_center_1',url:$('hiker://empty#noLoading#').lazyRule(function(k){setItem(k,'[]');refreshPage();return 'toast://已清空';},type=='fav'?'acfun_favs':'acfun_hist')});
        list.forEach(function(it){
            var raw=ac.safeJson(it.data)||{};
            ac.addVideoCard(d,{videoId:it.id,title:it.title,cover:it.img,videoUri:it.uri,video:raw},'movie_2');
        });
        if(!list.length)d.push({title:type=='fav'?'还没有本地收藏':'还没有播放历史',col_type:'text_center_1',url:'hiker://empty'});
        setResult(d);
    },

    settings: function() {
        var d=[]; setPageTitle('ACFun 设置');
        d.push({title:'接口与播放',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
        d.push({title:'接口诊断',desc:'查看 Router 节点、Web 前端自动发现的 API Base/精确路由，以及最近真实请求',col_type:'text_1',url:'hiker://page/acfun_diag?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true#noRecordHistory#'});
        d.push({title:'刷新动态域名',desc:'当前 Direct API：'+(getItem('acfun_good_host','')||'尚未探测成功'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_remote_config','');setItem('acfun_remote_config_ts','');setItem('acfun_good_host','');setItem('acfun_traveler_try_ts','0');refreshPage(false);return 'toast://接口缓存已清空，重新打开后会重新探测';})});
        d.push({title:'手动 API 域名',desc:getItem('acfun_manual_host','未设置，默认自动识别'),col_type:'text_1',url:$(getItem('acfun_manual_host',''),'填写完整 API 域名，例如 https://example.com').input(function(){if(input.trim())setItem('acfun_manual_host',input.trim().replace(/\/+$/,''));else setItem('acfun_manual_host','');refreshPage(false);return 'toast://已保存';})});
        d.push({title:'自动弹幕：'+(getItem('acfun_auto_danmu','1')=='1'?'开':'关'),desc:'播放时自动请求 video/danmaku/list 并转换为海阔 JSON 弹幕',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_auto_danmu',getItem('acfun_auto_danmu','1')=='1'?'0':'1');refreshPage(false);return 'hiker://empty';})});
        d.push({title:'每页数量：'+getItem('acfun_page_size','20'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var a=['12','20','30','40'];return 'select://'+JSON.stringify({title:'每页数量',options:a,selectedIndex:a.indexOf(getItem('acfun_page_size','20')),col:1,js:$.toString(function(){setItem('acfun_page_size',input);refreshPage(false);})});})});
        d.push({title:'卡片样式：'+getItem('acfun_card_style','movie_2'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var a=['movie_2','movie_3','movie_3_marquee'];return 'select://'+JSON.stringify({title:'首页卡片样式',options:a,selectedIndex:a.indexOf(getItem('acfun_card_style','movie_2')),col:1,js:$.toString(function(){setItem('acfun_card_style',input);refreshPage(false);})});})});
        d.push({title:'重置接口缓存/登录态',desc:'不会清除收藏和历史',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){['acfun_remote_config','acfun_remote_config_ts','acfun_good_host','acfun_token','acfun_last_api','acfun_last_status'].forEach(function(k){setItem(k,'');});return 'toast://已重置';})});
        d.push({title:'版本 '+ac.build,desc:'基于你提供的 acfun_1.9.7 APK 资源与接口字符串重构。二级页采用独立 simple 页面，不使用沉浸式标题栏。',col_type:'long_text',url:'hiker://empty'});
        setResult(d);
    },

    diagBlock: function(title, text) {
        return {title:'<b>'+title+'</b><br><small>'+String(text||'').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')+'</small>',col_type:'rich_text',url:'hiker://empty'};
    },

    diag: function() {
        var d=[];setPageTitle('接口诊断');
        var fd=ac.getDiscovered(), routers=ac.getRouterNodes(false), bases=ac.getApiBases(false);
        d.push(ac.diagBlock('版本','小程序：'+ac.build+'\nAPK：'+ac.appVersion+'\nWeb入口：'+ac.frontendBase));
        d.push(ac.diagBlock('Router 节点（不再作为 /video API）',routers.join('\n')||'无'));
        d.push(ac.diagBlock('Direct API Bases',bases.join('\n')||'无'));
        d.push(ac.diagBlock('Frontend Discovery',fd&&fd.time?ac.discoveredSummary(fd):'尚未运行。请点“解析当前 Web 前端接口”。'));
        d.push(ac.diagBlock('最近一次真实 API 请求','Last='+getItem('acfun_last_api','')+'\nHTTP='+getItem('acfun_last_status','')+' code='+getItem('acfun_last_business_code','')+'\n\n'+getItem('acfun_last_attempts','暂无请求记录')));
        var le=getItem('acfun_last_list_error','');if(le)d.push(ac.diagBlock('列表错误',le));
        d.push({title:'解析当前 Web 前端接口',desc:'读取 '+ac.frontendBase+' 当前 HTML 和最多 12 个关联 JS bundle，自动提取 API Base、/api/v1 等前缀、video/search 精确路由。只有点这里时才执行，诊断页本身秒开。',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){showLoading('解析 Web 前端中…');var __s=getItem('acfun_core_src_v018','');if(!__s){hideLoading();return 'toast://核心缓存不存在，请先打开首页';}eval(__s);var fd=ac.discoverFrontend(true);clearItem('acfun_good_host');hideLoading();refreshPage(false);return 'toast://完成：'+((fd.scripts||[]).length)+' 个脚本，'+Object.keys(fd.routes||{}).length+' 条路由';})});
        d.push({title:'复制前端解析摘要',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var __s=getItem('acfun_core_src_v018','');if(__s)eval(__s);return 'copy://'+(typeof ac!=='undefined'?ac.discoveredSummary(ac.getDiscovered()):getItem('acfun_frontend_discovery',''));})});
        d.push({title:'复制完整诊断摘要',col_type:'text_center_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var x='ACFun v0.1.8\nFrontend='+getItem('acfun_frontend_discovery','')+'\nHost='+getItem('acfun_good_host','')+'\nLast='+getItem('acfun_last_api','')+'\nAttempts=\n'+getItem('acfun_last_attempts','')+'\nListErr='+getItem('acfun_last_list_error','')+'\nSearchErr='+getItem('acfun_last_search_error','')+'\nDetailErr='+getItem('acfun_last_detail_error','')+'\nCommentErr='+getItem('acfun_last_comment_error','');return 'copy://'+x;})});
        setResult(d);
    }

};
$.exports = ac;

/* module: protocol (acfun_patch_v019.js) */
// ACFun v0.1.9 protocol patch
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.20-v0.1.9';
ac.userMark='acfun';
ac.nativeMark='acfun@1.9.7';
ac.md5=function(text) {
        try {
            var md=java.security.MessageDigest.getInstance('MD5');
            var bytes=md.digest(new java.lang.String(String(text||'')).getBytes('UTF-8'));
            var sb=new java.lang.StringBuilder();
            for(var i=0;i<bytes.length;i++){
                var v=bytes[i]&255;
                if(v<16)sb.append('0');
                sb.append(java.lang.Integer.toHexString(v));
            }
            return String(sb.toString());
        } catch(e) { return ''; }
    };
ac.randomDevice=function() {
        var d = getItem('acfun_device_id','');
        if (d) return d;
        d = ac.md5(String(Date.now())+'-'+String(Math.random())+'-acfun-hiker');
        if(!d)d='hk'+String(Date.now())+String(Math.floor(Math.random()*1000000));
        setItem('acfun_device_id', d);
        return d;
    };
ac.headers=function(noAuth) {
        var ts=String(Date.now()), sub=ts.length>=8?ts.substring(3,8):ts;
        var h={
            'User-Agent': ac.ua,
            'Accept': 'application/json',
            'Content-Type': 'application/json;charset=UTF-8',
            'deviceId': ac.randomDevice(),
            't': ts,
            's': ac.md5(sub),
            'User-Mark': ac.userMark,
            'Origin': ac.frontendBase,
            'Referer': ac.frontendBase+'/'
        };
        var token=getItem('acfun_token','');
        if(!noAuth && token)h['aut']=token;
        return h;
    };
ac.aesDecrypt=function(src) {
        src=String(src||'').trim(); if(!src)return '';
        var token=String(getItem('acfun_token','')||'');
        if(token.length<18)throw new Error('ACFun响应需要登录令牌才能解密');
        var secret=token.substring(2,18);
        try{
            var keyBytes=new java.lang.String(secret).getBytes('UTF-8');
            var key=new javax.crypto.spec.SecretKeySpec(keyBytes,'AES');
            var iv=new javax.crypto.spec.IvParameterSpec(keyBytes);
            var cipher=javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
            cipher.init(javax.crypto.Cipher.DECRYPT_MODE,key,iv);
            var enc=java.util.Base64.getDecoder().decode(src.replace(/\s+/g,''));
            var out=cipher.doFinal(enc);
            return String(new java.lang.String(out,'UTF-8'));
        }catch(e){throw new Error('ACFun encData AES解密失败: '+String(e.message||e));}
    };
ac.decodeEnvelope=function(jr) {
        if(!jr || typeof jr!='object')return jr;
        if(jr.encData!==undefined && jr.encData!==null && String(jr.encData).trim()){
            var plain=ac.aesDecrypt(String(jr.encData));
            var val=ac.safeJson(plain);
            jr.data=(val===null?plain:val);
        }
        return jr;
    };
ac.storeToken=function(obj) {
        var t = ac.deepFind(obj, ['token','userToken','accessToken'], 0);
        if (t && typeof t == 'string' && t.length > 16) {
            setItem('acfun_token', t);
            var img=ac.deepFind(obj,['imgDomain','imageDomain'],0);if(typeof img=='string')setItem('acfun_img_domain',img);
            return true;
        }
        return false;
    };
ac.candidateTargets=function(path) {
        path=String(path||'').replace(/^\/+/, '');
        var fd=ac.getDiscovered(), bases=ac.getApiBases(false), out=[];
        var route=fd&&fd.routes?String(fd.routes[path]||''):'';
        if(route){
            if(/^https?:\/\//i.test(route))out.push(route);
            else bases.forEach(function(b){
                b=ac.normalizeBase(b);if(!b)return;
                if(/^api\//i.test(route))out.push(b+'/'+route.replace(/^\/+/,''));
                else out.push(b+'/api/'+route.replace(/^\/+/,''));
            });
        }
        // APK/Web 当前协议的 BaseOptions 固定以 /api/ 为 REST 前缀。
        bases.forEach(function(b){b=ac.normalizeBase(b);if(b)out.push(b+'/api/'+path);});
        // 仅保留前端自动发现的非根路径前缀作为最后兜底，不再无意义探测 /video/*。
        var prefs=fd&&Array.isArray(fd.prefixes)?fd.prefixes:[];
        bases.forEach(function(b){
            b=ac.normalizeBase(b);if(!b)return;
            prefs.forEach(function(p){
                p=String(p||''); if(!p||p==='/'||p==='/api/')return;
                if(p.charAt(0)!=='/')p='/'+p;if(p.charAt(p.length-1)!=='/')p+='/';
                out.push(b+p+path);
            });
        });
        return ac.uniq(out).slice(0,24);
    };
ac.apiRaw=function(path, params, opt) {
        params=params||{};opt=opt||{};
        var urls=ac.candidateTargets(path),errs=[],attempts=[],maxAttempts=Number(opt.maxAttempts||8),count=0;
        var methods=opt.method?[String(opt.method).toUpperCase()]:(opt.write===true||opt.allowGet===false?['POST']:['GET']);
        outer:for(var mi=0;mi<methods.length;mi++){
            var method=methods[mi];
            for(var ui=0;ui<urls.length;ui++){
                if(count++>=maxAttempts)break outer;
                var u=urls[ui];
                try{
                    var target=u,options={timeout:Number(opt.timeout||2200),headers:ac.headers(!!opt.noAuth),method:method,withStatusCode:true};
                    if(method==='GET')target=buildUrl(u,params);else options.body=JSON.stringify(params||{});
                    var got=fetch(target,options),wrap=ac.safeJson(got);
                    if(!wrap){var e0=method+' '+target+' -> EMPTY WRAPPER';attempts.push(e0);errs.push(e0);continue;}
                    var status=Number(wrap.statusCode||wrap.status||0),body=wrap.body!==undefined?wrap.body:got;
                    body=body===undefined||body===null?'':String(body);
                    if(status>=200&&status<300&&!body.trim()){
                        var e1=method+' '+target+' -> HTTP '+status+' EMPTY_BODY';attempts.push(e1);errs.push(e1);continue;
                    }
                    var jr=ac.safeJson(body),code=jr&&jr.code!==undefined?jr.code:'',msg=jr?String(jr.message||jr.msg||jr.error||''):String(body||'');
                    var line=method+' '+target+' -> HTTP '+status+(code!==''?' code='+code:'')+(msg?' '+msg.replace(/\s+/g,' ').slice(0,110):'');attempts.push(line);
                    if(ac.isRouteMiss(jr,status,body)||status===405){errs.push(line);continue;}
                    if(status>=200&&status<300&&jr){
                        // 登录返回必须先保存 token；普通返回可能带 encData，后续 parseResp 解密。
                        ac.storeToken(jr);
                        var business=jr.code!==undefined?Number(jr.code):200;
                        if(business===200 || business===0 || isNaN(business)){
                            var origin=(target.match(/^https?:\/\/[^/]+/i)||[''])[0];if(origin)setItem('acfun_good_host',origin);
                            setItem('acfun_last_api',target);setItem('acfun_last_status',String(status));setItem('acfun_last_business_code',String(code));setItem('acfun_last_attempts',attempts.join('\n'));setItem('acfun_last_success_body',body.slice(0,1800));
                            return {ok:true,raw:body,json:jr,url:target,status:status,attempts:attempts};
                        }
                        // 301/302/1001/1003 等表示登录态失效。
                        if((business===301||business===302||business===1001||business===1003)&&!opt.noAuth){
                            setItem('acfun_token','');
                        }
                    }
                    errs.push(line+' BODY='+body.replace(/\s+/g,' ').slice(0,220));
                }catch(e){var ee=method+' '+u+' -> '+String(e.message||e);attempts.push(ee);errs.push(ee);}
            }
        }
        setItem('acfun_last_attempts',attempts.join('\n'));setItem('acfun_last_probe_error',errs.slice(-20).join('\n'));
        return {ok:false,error:errs.slice(-20).join(' | '),attempts:attempts};
    };
ac.api=function(path, params, opt) {
        opt=opt||{};
        if(!opt.noAuth && !/^user\/traveler\/?$/i.test(String(path||'')))ac.ensureTraveler();
        var r=ac.apiRaw(path,params,opt);
        if(!r.ok && !opt.noAuth && !/^user\/traveler\/?$/i.test(String(path||''))){
            // 空响应/令牌失效时强制重登录一次再重试。
            setItem('acfun_token','');setItem('acfun_traveler_try_ts','0');
            if(ac.ensureTraveler(true))r=ac.apiRaw(path,params,opt);
        }
        if(!r.ok)throw new Error(r.error||('接口失败: '+path));
        var data=ac.parseResp(r.raw);
        if(data==null)data=r.json;
        return data;
    };
ac.ensureTraveler=function(force) {
        if(!force && getItem('acfun_token',''))return true;
        var now=Date.now(),last=Number(getItem('acfun_traveler_try_ts','0'));
        if(!force && last && now-last<90*1000)return false;
        setItem('acfun_traveler_try_ts',String(now));
        var did=ac.randomDevice();
        // 当前 APK 编译标识已从 libapp.so 确认：appName=acfun，渠道=acfan。
        var bodies=[
            {deviceId:did,chCode:ac.channel},
            {deviceId:did,chCode:ac.channel,code:'',bza:'bza'},
            {deviceId:did,chCode:ac.channel,ttb:'A'}
        ];
        var paths=['user/traveler/','user/traveler'];
        var errs=[];
        for(var pi=0;pi<paths.length;pi++){
            for(var bi=0;bi<bodies.length;bi++){
                var r=ac.apiRaw(paths[pi],bodies[bi],{timeout:2600,maxAttempts:4,write:true,noAuth:true});
                if(r.ok){
                    var jr=r.json||ac.safeJson(r.raw);
                    if(ac.storeToken(jr)){
                        setItem('acfun_traveler_error','');
                        return true;
                    }
                    errs.push('登录成功响应但未找到token: '+String(r.raw||'').slice(0,240));
                }else errs.push(r.error||'traveler fail');
            }
        }
        setItem('acfun_traveler_error',errs.slice(-8).join('\n'));
        return false;
    };
ac.flattenVideos=function(data) {
        var out=[],seen={};
        function push(v){
            if(!v||typeof v!='object')return;
            var info=ac.itemInfo(v),id=String(info.id||'');
            if(id||info.title!='未命名'||info.img){var key=id||info.title+'|'+info.img;if(!seen[key]){seen[key]=1;out.push(v);}}
        }
        function walk(v,depth){
            if(v==null||depth>7)return;
            if(Array.isArray(v)){v.forEach(function(x){walk(x,depth+1);});return;}
            if(typeof v!='object')return;
            var looksVideo=(v.videoId!==undefined||v.videoTitle!==undefined||v.videoCover!==undefined||v.videoUri!==undefined||v.videoInfo!==undefined);
            if(looksVideo)push(v);
            ['videoList','videos','list','items','records','content','dataList'].forEach(function(k){if(v[k])walk(v[k],depth+1);});
        }
        walk(data,0);
        return out;
    };
ac.videoList=function(tab, page) {
        var size=Number(getItem('acfun_page_size','20'))||20;
        var cid=getMyVar('acfun_classify_id','');
        var cs=[];
        if(!cid){
            try{cs=ac.categoryList();}catch(e){}
            if(cs.length){
                if(tab==='short'){
                    for(var ci=0;ci<cs.length;ci++){
                        var typ=Number(ac.pick(cs[ci],['classifyType','type','videoType'],0));
                        var nm=String(ac.pick(cs[ci],['classifyName','name','title'],'')).toLowerCase();
                        if(typ===3||/短|short/.test(nm)){cid=String(ac.pick(cs[ci],['classifyId','id','videoTypeId','typeId'],''));break;}
                    }
                }
                if(!cid)cid=String(ac.pick(cs[0],['classifyId','id','videoTypeId','typeId'],'1'));
            }
        }
        var sort=tab==='new'?1:(tab==='hot'?2:0);
        var tries=[];
        if(cid){
            // 当前 Flutter API：getByClassify 才是分类视频列表；video/list 是频道/站点列表。
            tries.push(['video/getByClassify',{classifyId:Number(cid)||cid,page:page,pageSize:size,sortType:sort}]);
            tries.push(['video/list',{classifyId:Number(cid)||cid,page:page,pageSize:size}]);
        }else{
            tries.push(['video/list',{page:page,pageSize:size}]);
        }
        for(var i=0;i<tries.length;i++){
            try{
                var data=ac.api(tries[i][0],tries[i][1],{timeout:2400,maxAttempts:6});
                var a=ac.flattenVideos(data);if(a.length)return a;
                a=ac.arr(data);if(a.length && tries[i][0]==='video/getByClassify')return a;
            }catch(e){setItem('acfun_last_list_error',e.message||String(e));}
        }
        return [];
    };
ac.search=function() {
        var d=[];
        var kw=getParam('kw','')||getParam('s','')||getMyVar('acfun_search_kw','');
        if(!kw){try{kw=decodeURIComponent(getParam('q',''));}catch(e){}}
        putMyVar('acfun_search_kw',kw);
        var size=Number(getItem('acfun_page_size','20'))||20,list=[];
        var p={searchWord:kw,page:MY_PAGE,pageSize:size,searchType:1};
        try{list=ac.flattenVideos(ac.api('search/keyWordV2',p,{timeout:2400,maxAttempts:6}));}catch(e){setItem('acfun_last_search_error',e.message||String(e));}
        if(!list.length)try{list=ac.flattenVideos(ac.api('search/keyWord',p,{timeout:2400,maxAttempts:6}));}catch(e2){}
        list.forEach(function(x){ac.addVideoCard(d,x,'movie_2');});
        if(!list.length&&MY_PAGE==1)d.push({title:'没有搜索到结果',desc:'关键词：'+kw+'\n接口已按 APK 原生签名协议请求；如仍为空，请打开接口诊断复制“协议诊断摘要”。',col_type:'long_text',url:'hiker://page/acfun_diag?rule='+encodeURIComponent(MY_RULE.title)+'&simple=true'});
        setResult(d);
    };
ac.parseResp=function(raw) {
        if(raw==null)return null;
        var res=ac.safeJson(raw);if(res==null)return null;
        res=ac.decodeEnvelope(res);
        if(res&&res.data!==undefined)return res.data;
        if(res&&res.result!==undefined)return res.result;
        if(res&&res.rows!==undefined)return res.rows;
        return res;
    };
ac.categoryList=function(){try{return ac.arr(ac.api('video/classifyList',{}, {timeout:2400,maxAttempts:6}));}catch(e){setItem('acfun_last_classify_error',e.message||String(e));return[];}};
var __oldImage=ac.image;ac.image=function(u){var d=getItem('acfun_img_domain','');if(d&&u&&!/^https?:\/\//.test(String(u)))return String(d).replace(/\/+$/,'')+'/'+String(u).replace(/^\/+/, '')+'@Referer=';return __oldImage.call(ac,u);};
})();


/* module: instant-ui (acfun_ui_v042.js) */
// ACFun v0.4.2 - cache-first instant navigation + fast detail
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.20-v0.4.2';
ac.imageCipher='xor:2020-zq3-888 / prefix100 / _480 + persistent cache';
ac.runtimeMode='cache-first-instant-ui';

// ---------- fast common-schema parser ---------------------------------------
var __v042SlowItemInfo=ac.itemInfo;
ac.__v042FirstMedia=function(v){
    if(v===undefined||v===null)return '';
    if(typeof v==='string'||typeof v==='number')return String(v);
    if(Array.isArray(v)){for(var i=0;i<v.length&&i<4;i++){var s=ac.__v042FirstMedia(v[i]);if(s)return s;}return '';}
    if(typeof v==='object'){
        var ks=['url','src','path','image','img','cover','value'];
        for(var j=0;j<ks.length;j++)if(v[ks[j]]!==undefined){var s2=ac.__v042FirstMedia(v[ks[j]]);if(s2)return s2;}
    }
    return '';
};
ac.itemInfo=function(x){
    x=x||{};var v=x.video||x.videoInfo||x.content||x;if(v&&v.video&&typeof v.video==='object')v=v.video;
    if(!v||typeof v!=='object')return __v042SlowItemInfo.call(ac,x);
    var u=x.user||x.userInfo||x.blogger||v.user||v.userInfo||{};
    var id=ac.pick(v,['videoId','id','vid','lsjVideoId'],ac.pick(x,['videoId','id','vid'],''));
    var title=ac.pick(v,['videoTitle','title','name','video_title'],ac.pick(x,['title','name'],''));
    var img=ac.__v042FirstMedia(v.coverImg)||ac.__v042FirstMedia(v.videoCover)||ac.__v042FirstMedia(v.cover)||ac.__v042FirstMedia(v.coverUrl)||ac.__v042FirstMedia(v.img)||ac.__v042FirstMedia(v.image)||ac.__v042FirstMedia(v.poster)||ac.__v042FirstMedia(v.verticalImg)||ac.__v042FirstMedia(x.coverImg)||ac.__v042FirstMedia(x.cover)||ac.__v042FirstMedia(x.img);
    if(!img||(!id&&!title))return __v042SlowItemInfo.call(ac,x);
    var author=ac.pick(u,['nickname','nickName','name','username','userName'],ac.pick(v,['author','userName','nickname'],''));
    var duration=ac.pick(v,['duration','videoDuration','video_duration','playTime'],'');
    var watch=ac.pick(v,['watchNum','viewNum','playNum','fakeWatchNum','statisticsTimes'],'');
    var like=ac.pick(v,['likeNum','likes','favoriteNum'],'');
    var uri=ac.pick(v,['videoUri','videoUrl','playUrl','url','movieurl'],'');
    return {id:String(id||''),title:String(title||'未命名'),img:String(img||''),author:String(author||''),duration:String(duration||''),watch:String(watch||''),like:String(like||''),uri:String(uri||''),raw:v};
};

// ---------- network fast-fail ------------------------------------------------
var __v042ApiRaw=ac.apiRaw;
ac.apiRaw=function(path,params,opt){
    var o={},k;opt=opt||{};for(k in opt)o[k]=opt[k];
    if(getItem('acfun_good_host','')&&getItem('acfun_fast_api','1')==='1'){
        var cap=Number(getItem('acfun_fast_attempts','4'))||4;
        if(!o.maxAttempts||Number(o.maxAttempts)>cap)o.maxAttempts=cap;
        if(!o.timeout)o.timeout=750;
    }
    var ts=Date.now(),r=__v042ApiRaw.call(ac,path,params,o);
    try{putMyVar('acfun_last_api_ms',String(Date.now()-ts));putMyVar('acfun_last_api_path',String(path));}catch(e){}
    return r;
};

// ---------- generic file cache ----------------------------------------------
ac.__v042Hash=function(s){
    s=String(s||'');var h1=0x811c9dc5,h2=5381;
    for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);h1^=c;h1=(h1+(h1<<1)+(h1<<4)+(h1<<7)+(h1<<8)+(h1<<24))>>>0;h2=(((h2<<5)+h2)^c)>>>0;}
    return ('00000000'+h1.toString(16)).slice(-8)+('00000000'+h2.toString(16)).slice(-8);
};
ac.__v042DataPath=function(key){return 'hiker://files/cache/acfun_data/'+ac.__v042Hash(key)+'.json';};
ac.__v042Read=function(key,ttlSec,staleSec){
    var p=ac.__v042DataPath(key),ret={hit:false,fresh:false,stale:false,data:null,age:0,path:p};
    try{
        if(!fileExist(p))return ret;
        var o=JSON.parse(readFile(p)||'{}'),ts=Number(o.ts||0);ret.age=Math.max(0,Date.now()-ts);ret.data=o.data;ret.hit=o.data!==undefined;
        ret.fresh=ret.hit&&ret.age<=Number(ttlSec||0)*1000;
        ret.stale=ret.hit&&ret.age<=Number(staleSec||ttlSec||0)*1000;
    }catch(e){}
    return ret;
};
ac.__v042Write=function(key,data){
    try{writeFile(ac.__v042DataPath(key),JSON.stringify({ts:Date.now(),data:data}));return true;}catch(e){return false;}
};
ac.__v042Delete=function(key){try{deleteFile(ac.__v042DataPath(key));}catch(e){}}
ac.__v042ClearDataCache=function(){
    try{var p=String(getPath('hiker://files/cache/acfun_data')).replace(/^file:\/\/+/,'/'),f=new java.io.File(p);function del(x){if(!x||!x.exists())return;var a=x.listFiles();if(a)for(var i=0;i<a.length;i++)del(a[i]);x.delete();}del(f);return true;}catch(e){return false;}
};

// ---------- image thumbnail + persistent decrypted cache ---------------------
ac.__v042Plain=function(u){
    u=String(u||'').trim();if(!u)return '';u=u.replace(/\\\//g,'/');
    var marks=['@js=','@headers=','@Referer=','@Cookie='];for(var i=0;i<marks.length;i++){var p=u.indexOf(marks[i]);if(p>=0)u=u.substring(0,p);}
    if(u.indexOf('//')===0)u='https:'+u;if(/^(data:|hiker:|file:)/i.test(u)||/^https?:\/\//i.test(u))return u;
    var d='';try{d=getMyVar('acfun_v042_img_domain','');}catch(e){}
    if(!d)d=String(getItem('acfun_img_domain','')||'').replace(/\/+$/,'');
    if(!d){try{var cfg=ac.fetchConfig(false)||{};d=String(ac.deepFind(cfg,['imgDomain','imageDomain','cdnDomain'],0)||'').replace(/\/+$/,'');if(d)putMyVar('acfun_v042_img_domain',d);}catch(e2){}}
    return d?d+'/'+u.replace(/^\/+/, ''):String(ac.frontendBase||'https://acapp.sexbar.site').replace(/\/+$/,'')+'/'+u.replace(/^\/+/, '');
};
ac.__v042ImageCachePath=function(url){return 'hiker://files/cache/acfun_cover/'+ac.__v042Hash(url)+'.jpg';};
ac.__v042Thumb=function(url){
    if(getItem('acfun_image_quality','480')==='original')return url;
    if(!/\.asigoo\.com\//i.test(url)||/_480(?:[?#]|$)/i.test(url))return url;
    var q=url.indexOf('?');return q>=0?url.substring(0,q)+'_480'+url.substring(q):url+'_480';
};
ac.__v042Headers=function(){return {'User-Agent':'Dalvik/2.1.0 (Linux; U; Android 11; M2012K10C Build/RP1A.200720.011)','Referer':''};};
ac.image=function(u){
    var plain=ac.__v042Plain(u);if(!plain)return '';
    if(/^(data:|hiker:|file:)/i.test(plain)||!/\.asigoo\.com\//i.test(plain))return plain;
    var fullCache=ac.__v042ImageCachePath(plain);try{if(fileExist(fullCache))return getPath(fullCache);}catch(e0){}
    var target=ac.__v042Thumb(plain),cache=ac.__v042ImageCachePath(target);try{if(fileExist(cache))return getPath(cache);}catch(e1){}
    var abs='';try{abs=getPath(cache);}catch(e2){}
    return $(target,ac.__v042Headers()).image(function(cacheAbs){return $.require('acfunImageDecoder?rule=ACFun').image(cacheAbs);},abs);
};

// ---------- cards ------------------------------------------------------------
ac.addVideoCard=function(d,x,col){
    var info=ac.itemInfo(x),desc=[];if(info.author)desc.push(info.author);if(info.watch)desc.push('▶ '+ac.fmtNum(info.watch));if(info.like)desc.push('♥ '+ac.fmtNum(info.like));if(info.duration)desc.push(info.duration);
    var pic=ac.image(info.img);
    try{if(!getMyVar('acfun_v042_diag_cover','')){putMyVar('acfun_v042_diag_cover',String(info.img||''));setItem('acfun_last_cover_raw',String(info.img||''));}}catch(e){}
    d.push({title:info.title,desc:desc.join('  '),img:pic,url:ac.detailUrl(info),col_type:col||getItem('acfun_card_style','movie_2'),extra:{video_id:info.id,video_title:info.title,video_img:info.img,video_uri:info.uri,video_data:JSON.stringify(info.raw||{}),pageTitle:info.title,longClick:[{title:'加入本地收藏',js:$.toString(function(){var __s=getItem('acfun_core_src_v018','');if(!__s)return 'toast://核心缓存不存在';eval(__s);return ac.favoriteFromParams();})},{title:'复制标题',js:$.toString(function(){return 'copy://'+String(MY_PARAMS.video_title||'');})}]}});
};

// ---------- cache-first list/category/search ---------------------------------
var __v042NetworkVideoList=ac.videoList;
ac.__v042ListKey=function(tab,page){return 'list|'+String(tab||'recommend')+'|'+String(getMyVar('acfun_classify_id',''))+'|'+String(page||1)+'|'+String(getItem('acfun_page_size','12'));};
ac.videoList=function(tab,page){
    var key=ac.__v042ListKey(tab,page),ttl=Number(getItem('acfun_page_cache_seconds','240'))||240,stale=Number(getItem('acfun_stale_cache_seconds','1800'))||1800;
    var force=getMyVar('acfun_force_list_key','')===key;if(force)clearMyVar('acfun_force_list_key');
    var c=ac.__v042Read(key,ttl,stale),instant=getItem('acfun_instant_switch','1')==='1';
    if(!force&&(c.fresh||(instant&&c.stale))&&Array.isArray(c.data)){putMyVar('acfun_last_list_source',c.fresh?'cache':'stale-cache');return c.data;}
    var data=[];try{data=__v042NetworkVideoList.call(ac,tab,page)||[];}catch(e){}
    if(data.length){ac.__v042Write(key,data);putMyVar('acfun_last_list_source','network');return data;}
    if(c.hit&&Array.isArray(c.data)){putMyVar('acfun_last_list_source','fallback-cache');return c.data;}
    return [];
};
var __v042NetworkCategory=ac.categoryList;
ac.categoryList=function(){
    var key='category-list',c=ac.__v042Read(key,21600,86400);if(c.stale&&Array.isArray(c.data))return c.data;
    var a=[];try{a=__v042NetworkCategory.call(ac)||[];}catch(e){}if(a.length)ac.__v042Write(key,a);return a.length?a:(c.hit?c.data:[]);
};

// ---------- faster nav: no full loading animation ----------------------------
ac.nav=function(d){
    var tabs=[['推荐','recommend'],['最新','new'],['热门','hot'],['分类','classify'],['短视频','short']],cur=getMyVar('acfun_tab','recommend');
    tabs.forEach(function(t){d.push({title:cur===t[1]?'““””<b><font color="#17A673">'+t[0]+'</font></b>':t[0],col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_tab',v);if(v!=='classify')clearMyVar('acfun_classify_id');refreshPage(false);return 'hiker://empty';},t[1])});});
    d.push({title:'↻ 刷新',col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(){var tab=getMyVar('acfun_tab','recommend'),key='list|'+tab+'|'+String(getMyVar('acfun_classify_id',''))+'|1|'+String(getItem('acfun_page_size','12'));putMyVar('acfun_force_list_key',key);refreshPage(false);return 'hiker://empty';})});
    [['收藏','acfun_favorites'],['历史','acfun_history'],['设置','acfun_settings']].forEach(function(t){d.push({title:t[0],col_type:'scroll_button',url:'hiker://page/'+t[1]+'?rule=ACFun&simple=true#noRecordHistory#',extra:{inheritTitle:false,pageTitle:t[0]}});});
};

// ---------- search cache -----------------------------------------------------
ac.search=function(){
    var d=[],kw=getParam('kw','')||getParam('s','')||getMyVar('acfun_search_kw','');if(!kw){try{kw=decodeURIComponent(getParam('q',''));}catch(e){}}
    putMyVar('acfun_search_kw',kw);var size=Number(getItem('acfun_page_size','12'))||12,key='search|'+kw+'|'+MY_PAGE+'|'+size,c=ac.__v042Read(key,120,900),list=[];
    if(c.stale&&Array.isArray(c.data))list=c.data;
    if(!list.length){var p={keyword:kw,keyWord:kw,name:kw,pageNum:MY_PAGE,page:MY_PAGE,pageSize:size,limit:size,searchType:'video'};try{list=ac.arr(ac.api('search/keyWordV2',p,{timeout:750,maxAttempts:4}));}catch(e1){}if(!list.length)try{list=ac.arr(ac.api('search/keyWord',p,{timeout:750,maxAttempts:4}));}catch(e2){}if(list.length)ac.__v042Write(key,list);}
    list.forEach(function(x){ac.addVideoCard(d,x,'movie_2');});if(!list.length&&MY_PAGE===1)d.push({title:'没有搜索到结果',desc:'关键词：'+kw,col_type:'long_text',url:'hiker://empty'});setResult(d);
};

ac.__v042TagName=function(t){if(t===undefined||t===null)return '';if(typeof t==='string'||typeof t==='number')return String(t);if(typeof t==='object'){var a=['tagName','name','title','label','text','value'];for(var i=0;i<a.length;i++)if(t[a[i]]!==undefined&&typeof t[a[i]]!=='object')return String(t[a[i]]);}return '';};

// ---------- instant detail: fallback first, network on demand ----------------
ac.detail=function(){
    var d=[],id=String(MY_PARAMS.video_id||getParam('video_id','')||getParam('id','')),fb=ac.safeJson(MY_PARAMS.video_data)||{};
    if(MY_PARAMS.video_title&&!fb.title)fb.title=MY_PARAMS.video_title;if(MY_PARAMS.video_img&&!fb.coverImg)fb.coverImg=[MY_PARAMS.video_img];if(MY_PARAMS.video_uri&&!fb.videoUrl)fb.videoUrl=MY_PARAMS.video_uri;
    var detailKey='detail|'+id,dc=ac.__v042Read(detailKey,1800,86400),force=getMyVar('acfun_force_detail_id','')===id,instant=getItem('acfun_fast_detail','1')==='1',obj=(dc.hit&&dc.data)?dc.data:fb;
    if(force||!instant){clearMyVar('acfun_force_detail_id');try{var full=ac.getDetail(id,fb);if(full&&typeof full==='object'){obj=full;ac.__v042Write(detailKey,full);}}catch(e){}}
    var info=ac.itemInfo(obj);if(!info.id)info.id=id;if(!info.title)info.title=MY_PARAMS.video_title||'视频详情';
    var pic=ac.image(info.img);setPageTitle(info.title);try{setPagePicUrl(pic);}catch(e0){}
    var desc=[];if(info.author)desc.push('UP：'+info.author);if(info.watch)desc.push('播放 '+ac.fmtNum(info.watch));if(info.like)desc.push('喜欢 '+ac.fmtNum(info.like));if(info.duration)desc.push(info.duration);
    d.push({title:info.title,desc:desc.join('  '),img:pic,url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    d.push({title:'▶ 播放',col_type:'text_3',url:$('hiker://empty#noLoading#').lazyRule(function(vid,raw,title,img,uri){var __s=getItem('acfun_core_src_v018','');if(!__s)return 'toast://核心缓存不存在';eval(__s);ac.addHistory({id:vid,title:title,img:img,uri:uri,data:raw});return ac.play(vid,raw,uri);},info.id,JSON.stringify(obj),info.title,info.img,info.uri)});
    d.push({title:ac.isFavorite(info.id)?'★ 已收藏':'☆ 收藏',col_type:'text_3',url:$('hiker://empty#noLoading#').lazyRule(function(vid,title,img,uri,raw){var __s=getItem('acfun_core_src_v018','');if(!__s)return 'toast://核心缓存不存在';eval(__s);if(ac.isFavorite(vid)){ac.removeFavorite(vid);refreshPage(false);return 'toast://已取消收藏';}var l=ac.favoriteList();l=ac.upsert(l,{id:vid,title:title,img:img,uri:uri,data:raw});ac.saveList('acfun_favs',l,500);refreshPage(false);return 'toast://已收藏';},info.id,info.title,info.img,info.uri,JSON.stringify(obj))});
    d.push({title:'💬 评论',col_type:'text_3',url:'hiker://page/acfun_comments?rule=ACFun&simple=true#noRecordHistory#',extra:{video_id:info.id,video_title:info.title,pageTitle:'评论 · '+info.title}});
    d.push({title:dc.hit?'✓ 完整资料已缓存':'加载完整资料',desc:dc.hit?'详情缓存可直接复用':'按需请求完整简介、标签等，不阻塞首次打开',col_type:'text_1',url:dc.hit?'hiker://empty':$('hiker://empty#noLoading#').lazyRule(function(vid){putMyVar('acfun_force_detail_id',String(vid));refreshPage(false);return 'hiker://empty';},id)});
    d.push({title:'复制标题',col_type:'scroll_button',url:'copy://'+info.title});
    var intro=ac.pick(obj,['description','desc','introduction','content','videoDesc'],'');if(intro&&typeof intro!=='object')d.push({title:'<b>简介</b><br>'+String(intro).replace(/\n/g,'<br>'),col_type:'rich_text',url:'hiker://empty'});
    var tags=ac.pick(obj,['videoTags','tags','tagList'],[]);if(!Array.isArray(tags)&&obj.video)tags=ac.pick(obj.video,['videoTags','tags','tagList'],[]);var names=[];
    if(Array.isArray(tags))for(var ti=0;ti<tags.length;ti++){var nm=ac.__v042TagName(tags[ti]);if(nm&&names.indexOf(nm)<0)names.push(nm);}if(names.length){d.push({title:'标签',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});names.slice(0,10).forEach(function(nm){d.push({title:nm,col_type:'scroll_button',url:'hiker://search?s='+encodeURIComponent(nm)+'&rule=ACFun'});});}
    var relCount=Number(getItem('acfun_related_count','6'))||6,relKey='related|'+id+'|'+relCount,rc=ac.__v042Read(relKey,900,86400),rel=(rc.hit&&Array.isArray(rc.data))?rc.data:[],relForce=getMyVar('acfun_force_related_id','')===id;
    if(relForce){clearMyVar('acfun_force_related_id');try{rel=ac.arr(ac.api('video/dataCenterMaybeLike',{videoId:id,pageNum:1,pageSize:relCount},{timeout:750,maxAttempts:4}));if(rel.length)ac.__v042Write(relKey,rel);}catch(e3){}}
    if(rel.length){d.push({title:'相关推荐',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});rel.slice(0,relCount).forEach(function(x){ac.addVideoCard(d,x,'movie_3');});}
    else if(relCount>0)d.push({title:'加载相关推荐',desc:'按需加载，避免每次打开详情都等待第二个网络请求',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(vid){putMyVar('acfun_force_related_id',String(vid));refreshPage(false);return 'hiker://empty';},id)});
    setResult(d);
};

// ---------- settings ---------------------------------------------------------
ac.settings=function(){
    var d=[];setPageTitle('ACFun 设置');d.push({title:'极速体验',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
    d.push({title:'极速切换：'+(getItem('acfun_instant_switch','1')==='1'?'开':'关'),desc:'优先显示标签页缓存；需要最新内容时点首页“↻刷新”。',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_instant_switch',getItem('acfun_instant_switch','1')==='1'?'0':'1');refreshPage(false);return 'hiker://empty';})});
    d.push({title:'极速详情：'+(getItem('acfun_fast_detail','1')==='1'?'开':'关'),desc:'先使用列表已有数据秒开详情，完整资料和推荐按需加载。',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_fast_detail',getItem('acfun_fast_detail','1')==='1'?'0':'1');refreshPage(false);return 'hiker://empty';})});
    d.push({title:'页面缓存：'+getItem('acfun_page_cache_seconds','240')+' 秒',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var a=['60','120','240','600'];return 'select://'+JSON.stringify({title:'页面缓存秒数',options:a,selectedIndex:Math.max(0,a.indexOf(getItem('acfun_page_cache_seconds','240'))),col:1,js:$.toString(function(){setItem('acfun_page_cache_seconds',input);refreshPage(false);})});})});
    d.push({title:'清理页面数据缓存',desc:'清除推荐/热门/分类/详情/搜索缓存，不影响收藏历史和封面。',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){try{var p=String(getPath('hiker://files/cache/acfun_data')).replace(/^file:\/\/+/,'/'),f=new java.io.File(p);function del(x){if(!x||!x.exists())return;var a=x.listFiles();if(a)for(var i=0;i<a.length;i++)del(a[i]);x.delete();}del(f);return 'toast://页面缓存已清理';}catch(e){return 'toast://清理失败';}})});
    d.push({title:'性能与图片',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
    d.push({title:'图片质量：'+(getItem('acfun_image_quality','480')==='original'?'原图':'极速 480'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var a=['极速 480','原图'];return 'select://'+JSON.stringify({title:'图片质量',options:a,selectedIndex:getItem('acfun_image_quality','480')==='original'?1:0,col:1,js:$.toString(function(){setItem('acfun_image_quality',input==='原图'?'original':'480');refreshPage(false);})});})});
    d.push({title:'快速接口：'+(getItem('acfun_fast_api','1')==='1'?'开':'关'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_fast_api',getItem('acfun_fast_api','1')==='1'?'0':'1');refreshPage(false);return 'hiker://empty';})});
    d.push({title:'每页数量：'+getItem('acfun_page_size','12'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var a=['8','10','12','20'];return 'select://'+JSON.stringify({title:'每页数量',options:a,selectedIndex:Math.max(0,a.indexOf(getItem('acfun_page_size','12'))),col:1,js:$.toString(function(){setItem('acfun_page_size',input);refreshPage(false);})});})});
    d.push({title:'相关推荐数量：'+getItem('acfun_related_count','6'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){var a=['0','3','6','9'];return 'select://'+JSON.stringify({title:'相关推荐数量',options:a,selectedIndex:Math.max(0,a.indexOf(getItem('acfun_related_count','6'))),col:1,js:$.toString(function(){setItem('acfun_related_count',input);refreshPage(false);})});})});
    d.push({title:'清理封面缓存',col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){try{var p=String(getPath('hiker://files/cache/acfun_cover')).replace(/^file:\/\/+/,'/'),f=new java.io.File(p);function del(x){if(!x||!x.exists())return;var a=x.listFiles();if(a)for(var i=0;i<a.length;i++)del(a[i]);x.delete();}del(f);return 'toast://封面缓存已清理';}catch(e){return 'toast://清理失败';}})});
    d.push({title:'播放与内容',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
    d.push({title:'自动弹幕：'+(getItem('acfun_auto_danmu','1')==='1'?'开':'关'),col_type:'text_1',url:$('hiker://empty#noLoading#').lazyRule(function(){setItem('acfun_auto_danmu',getItem('acfun_auto_danmu','1')==='1'?'0':'1');refreshPage(false);return 'hiker://empty';})});
    d.push({title:'接口诊断',desc:'最近 '+getMyVar('acfun_last_api_path','')+' / '+getMyVar('acfun_last_api_ms','-')+'ms',col_type:'text_1',url:'hiker://page/acfun_diag?rule=ACFun&simple=true#noRecordHistory#'});
    d.push({title:'远程更新',col_type:'text_1',url:'hiker://page/acfun_update?rule=ACFun&simple=true#noRecordHistory#'});
    d.push({title:'版本 '+ac.build,desc:'Cache-First Instant UI：标签页缓存、极速详情、按需相关推荐、480封面缓存。',col_type:'long_text',url:'hiker://empty'});setResult(d);
};

ac.diag=function(){
    var d=[];setPageTitle('ACFun 性能诊断');d.push(ac.diagBlock('运行状态','版本：'+ac.build+'\n模式：'+ac.runtimeMode+'\n列表来源：'+getMyVar('acfun_last_list_source','-')+'\n最近API：'+getMyVar('acfun_last_api_path','')+' / '+getMyVar('acfun_last_api_ms','-')+'ms\n极速切换：'+getItem('acfun_instant_switch','1')+'\n极速详情：'+getItem('acfun_fast_detail','1')));setResult(d);
};

var __v042Home=ac.home;ac.home=function(){if(typeof MY_PAGE==='undefined'||MY_PAGE===1){try{clearMyVar('acfun_v042_diag_cover');}catch(e){}}return __v042Home.apply(ac,arguments);};
})();


/* module: functional-fix (acfun_fix_v043.js) */
// ACFun v0.4.3 - functional foundation fixes: category/play/search/perf
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.20-v0.4.3';
ac.runtimeMode='functional-foundation-043';

// One-time performance migration: fewer cards on first load. User can raise it in settings later.
try{
    if(!getItem('acfun_perf_migrated_043','')){
        if(String(getItem('acfun_page_size','12'))==='12')setItem('acfun_page_size','8');
        setItem('acfun_perf_migrated_043','1');
    }
}catch(e){}

// -----------------------------------------------------------------------------
// Exact API fast path. Once a good host has been learned, known endpoints should
// not walk generic route candidates on every page switch.
// -----------------------------------------------------------------------------
ac.__v043GoodHost=function(){
    var h='';
    try{h=ac.normalizeBase(getItem('acfun_good_host',''));}catch(e){}
    if(!h)h=String(ac.frontendBase||'https://acapp.sexbar.site').replace(/\/+$/,'');
    return h;
};
ac.__v043ExactApi=function(path,params,opt){
    params=params||{};opt=opt||{};
    var host=ac.__v043GoodHost(),p=String(path||'').replace(/^\/+/,''),url=host+'/api/'+p;
    if(!opt.noAuth&&!/^user\/traveler\/?$/i.test(p))ac.ensureTraveler();
    var method=String(opt.method||(opt.write?'POST':'GET')).toUpperCase();
    var target=url,options={timeout:Number(opt.timeout||1200),headers:ac.headers(!!opt.noAuth),method:method,withStatusCode:true};
    if(method==='GET')target=buildUrl(url,params);else options.body=JSON.stringify(params||{});
    var got=fetch(target,options),wrap=ac.safeJson(got);
    if(!wrap)throw new Error('EMPTY '+p);
    var status=Number(wrap.statusCode||wrap.status||0),body=wrap.body!==undefined?wrap.body:got;
    body=body===undefined||body===null?'':String(body);
    if(status<200||status>=300)throw new Error('HTTP '+status+' '+p);
    var jr=ac.safeJson(body);if(jr)ac.storeToken(jr);
    var data=ac.parseResp(body);if(data===null||data===undefined)throw new Error('EMPTY_DATA '+p);
    try{setItem('acfun_good_host',host);setItem('acfun_last_api',target);setItem('acfun_last_status',String(status));putMyVar('acfun_last_api_path',p);putMyVar('acfun_last_api_ms','direct');}catch(e){}
    return data;
};
ac.__v043Api=function(path,params,opt){
    var good='';try{good=getItem('acfun_good_host','');}catch(e){}
    if(good&&getItem('acfun_fast_api','1')==='1'){
        try{return ac.__v043ExactApi(path,params,opt);}catch(e0){try{setItem('acfun_last_direct_error',String(e0.message||e0));}catch(e1){}}
    }
    return ac.api(path,params,opt||{});
};

// -----------------------------------------------------------------------------
// Category model. Real response uses classifyTitle; old UI did not read it and
// therefore displayed 分类1/分类2... . Normalize it once and cache it.
// -----------------------------------------------------------------------------
ac.__v043FallbackCategories=[
    {classifyId:'4',classifyTitle:'精选'},
    {classifyId:'2',classifyTitle:'动漫'},
    {classifyId:'24',classifyTitle:'里番'},
    {classifyId:'53',classifyTitle:'热播'},
    {classifyId:'27',classifyTitle:'乱伦'},
    {classifyId:'28',classifyTitle:'国产'},
    {classifyId:'30',classifyTitle:'网黄'},
    {classifyId:'52',classifyTitle:'萝莉'},
    {classifyId:'57',classifyTitle:'AV'},
    {classifyId:'58',classifyTitle:'传媒'},
    {classifyId:'59',classifyTitle:'重口'}
];
ac.__v043CatFallbackName=function(id){
    id=String(id||'');for(var i=0;i<ac.__v043FallbackCategories.length;i++)if(String(ac.__v043FallbackCategories[i].classifyId)===id)return ac.__v043FallbackCategories[i].classifyTitle;return '';
};
ac.categoryList=function(){
    var key='category-list-v043',c=(typeof ac.__v042Read==='function'?ac.__v042Read(key,43200,172800):{hit:false,stale:false,data:null});
    if(c.stale&&Array.isArray(c.data)&&c.data.length)return c.data;
    var raw=[],out=[];
    try{raw=ac.arr(ac.__v043Api('video/classifyList',{restricted:0},{timeout:1000,maxAttempts:2}));}catch(e){try{setItem('acfun_last_classify_error',String(e.message||e));}catch(e0){}}
    for(var i=0;i<raw.length;i++){
        var x=raw[i]||{},id=ac.pick(x,['classifyId','id','videoTypeId','typeId'],''),name=ac.pick(x,['classifyTitle','classifyName','videoTypeName','name','title'],'');
        if(!name)name=ac.__v043CatFallbackName(id);
        if(!id||!name)continue;
        out.push({classifyId:String(id),classifyTitle:String(name),classifyName:String(name),name:String(name),classifyType:ac.pick(x,['classifyType','type','videoType'],''),raw:x});
    }
    if(!out.length)out=ac.__v043FallbackCategories.map(function(x){return {classifyId:x.classifyId,classifyTitle:x.classifyTitle,classifyName:x.classifyTitle,name:x.classifyTitle};});
    if(typeof ac.__v042Write==='function')ac.__v042Write(key,out);
    return out;
};

// -----------------------------------------------------------------------------
// Stable classified list. Known route is /api/video/getByClassify. Keep current
// cache-first behavior but avoid obsolete /video/list fallback for normal tabs.
// -----------------------------------------------------------------------------
var __v043PreviousVideoList=ac.videoList;
ac.__v043ListKey=function(tab,page,cid){return 'list-v043|'+String(tab||'recommend')+'|'+String(cid||'')+'|'+String(page||1)+'|'+String(getItem('acfun_page_size','8'));};
ac.videoList=function(tab,page){
    tab=String(tab||'recommend');page=Number(page||1);if(tab==='short')return __v043PreviousVideoList.call(ac,tab,page);
    var cid=String(getMyVar('acfun_classify_id','')||'');
    if(tab!=='classify')cid='4';
    if(tab==='classify'&&!cid){var cs=ac.categoryList();if(cs.length){cid=String(cs[0].classifyId||'4');putMyVar('acfun_classify_id',cid);}else cid='4';}
    var key=ac.__v043ListKey(tab,page,cid),ttl=Number(getItem('acfun_page_cache_seconds','300'))||300,stale=Number(getItem('acfun_stale_cache_seconds','3600'))||3600,c=(typeof ac.__v042Read==='function'?ac.__v042Read(key,ttl,stale):{hit:false,fresh:false,stale:false,data:null});
    var force=getMyVar('acfun_force_v043_key','')===key;if(force)clearMyVar('acfun_force_v043_key');
    if(!force&&(c.fresh||(getItem('acfun_instant_switch','1')==='1'&&c.stale))&&Array.isArray(c.data)){putMyVar('acfun_last_list_source',c.fresh?'cache043':'stale043');return c.data;}
    var size=Number(getItem('acfun_page_size','8'))||8,sort=tab==='new'?1:(tab==='hot'?2:0),params={page:page,pageNum:page,pageSize:size,limit:size,classifyId:Number(cid)||cid,sortType:sort,restricted:0},list=[];
    try{var data=ac.__v043Api('video/getByClassify',params,{timeout:1100,maxAttempts:2});list=ac.flattenVideos?ac.flattenVideos(data):ac.arr(data);if(!list.length)list=ac.arr(data);}catch(e){try{setItem('acfun_last_list_error',String(e.message||e));}catch(e0){}}
    if(list.length&&typeof ac.__v042Write==='function'){ac.__v042Write(key,list);putMyVar('acfun_last_list_source','network043');return list;}
    if(c.hit&&Array.isArray(c.data))return c.data;
    return list;
};

// -----------------------------------------------------------------------------
// Search: same API family has a direct title endpoint. Use it first, then keep
// the old keyword endpoints as fallbacks.
// -----------------------------------------------------------------------------
ac.search=function(){
    var d=[],kw=getParam('kw','')||getParam('s','')||getMyVar('acfun_search_kw','');if(!kw){try{kw=decodeURIComponent(getParam('q',''));}catch(e){}}
    putMyVar('acfun_search_kw',kw);var size=Number(getItem('acfun_page_size','8'))||8,key='search-v043|'+kw+'|'+MY_PAGE+'|'+size,c=(typeof ac.__v042Read==='function'?ac.__v042Read(key,180,1800):{hit:false,stale:false,data:null}),list=[];
    if(c.stale&&Array.isArray(c.data))list=c.data;
    if(!list.length&&kw){
        try{var q=ac.__v043Api('video/queryVideoByTitle',{page:MY_PAGE,pageNum:MY_PAGE,pageSize:size,title:kw,videoType:1},{timeout:1100,maxAttempts:2});list=ac.flattenVideos?ac.flattenVideos(q):ac.arr(q);if(!list.length)list=ac.arr(q);}catch(e0){}
        if(!list.length){var p={searchWord:kw,keyword:kw,keyWord:kw,page:MY_PAGE,pageNum:MY_PAGE,pageSize:size,limit:size,searchType:1};try{var q2=ac.__v043Api('search/keyWordV2',p,{timeout:1100,maxAttempts:2});list=ac.flattenVideos?ac.flattenVideos(q2):ac.arr(q2);if(!list.length)list=ac.arr(q2);}catch(e1){}}
        if(list.length&&typeof ac.__v042Write==='function')ac.__v042Write(key,list);
    }
    list.forEach(function(x){ac.addVideoCard(d,x,'movie_2');});
    if(!list.length&&MY_PAGE===1)d.push({title:'没有搜索到结果',desc:'关键词：'+kw,col_type:'long_text',url:'hiker://empty'});
    setResult(d);
};

// -----------------------------------------------------------------------------
// Playback. Real flow from the same API family:
// POST /api/video/can/watch {videoId} -> data.path -> /api/m3u8/h5/decode?path=
// A relative jpc/jpd/...m3u8 path must never be passed straight to the player.
// -----------------------------------------------------------------------------
var __v043OldPlay=ac.play;
ac.__v043FirstString=function(v){
    if(v===undefined||v===null)return '';
    if(typeof v==='string'||typeof v==='number')return String(v);
    if(Array.isArray(v)){for(var i=0;i<v.length;i++){var s=ac.__v043FirstString(v[i]);if(s)return s;}return '';}
    if(typeof v==='object'){var ks=['path','videoUrl','playUrl','url','videoUri','m3u8'];for(var j=0;j<ks.length;j++)if(v[ks[j]]!==undefined){var s2=ac.__v043FirstString(v[ks[j]]);if(s2)return s2;}}
    return '';
};
ac.__v043DecodePlayUrl=function(path){
    path=String(path||'').trim();if(!path)return '';
    var host=ac.__v043GoodHost();
    if(/^https?:\/\//i.test(path)){
        if(path.indexOf('/api/m3u8/')>=0)return path;
        if(/\.m3u8(?:\?|$)/i.test(path))return path;
    }
    return host+'/api/m3u8/h5/decode?path='+encodeURIComponent(path);
};
ac.__v043PlayerHeaders=function(){var h=ac.__v043GoodHost();return {'User-Agent':'Mozilla/5.0 (Linux; Android 12; SM-G9750 Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/89.0.4389.72 Mobile Safari/537.36','Referer':h+'/','Origin':h};};
ac.play=function(id,raw,direct){
    var obj=ac.safeJson(raw)||{},path=String(direct||'').trim();
    if(!path)path=ac.__v043FirstString(obj.videoUrl)||ac.__v043FirstString(obj.playUrl)||ac.__v043FirstString(obj.videoUri)||ac.__v043FirstString(obj.path);
    // List objects commonly carry relative jpc/jpd/...m3u8. That is already enough to build the decode URL.
    if(!path&&id){
        try{
            var watch=ac.__v043Api('video/can/watch',{videoId:(/^\d+$/.test(String(id))?Number(id):id)},{method:'POST',write:true,allowGet:false,timeout:1400,maxAttempts:2});
            path=ac.__v043FirstString(watch&&watch.path!==undefined?watch.path:watch)||ac.__v043FirstString(watch);
        }catch(e){try{setItem('acfun_last_play_error',String(e.message||e));}catch(e0){}}
    }
    var url=ac.__v043DecodePlayUrl(path);
    if(!url&&typeof __v043OldPlay==='function')return __v043OldPlay.call(ac,id,raw,direct);
    if(!url)return 'toast://未获取到播放地址';
    var ret={urls:[url],names:['播放'],headers:[ac.__v043PlayerHeaders()]};
    try{var dm=ac.danmuFile(id);if(dm)ret.danmu=dm;}catch(e1){}
    return JSON.stringify(ret);
};

// -----------------------------------------------------------------------------
// Comments: cache short-term and avoid full loading animation when sorting.
// -----------------------------------------------------------------------------
ac.comments=function(){
    var d=[],id=String(MY_PARAMS.video_id||''),sort=getMyVar('acfun_comment_sort','hot');setPageTitle('评论 · '+String(MY_PARAMS.video_title||''));
    if(MY_PAGE===1){[['最热','hot'],['最新','new']].forEach(function(t){d.push({title:sort===t[1]?'““””<b><font color="#17A673">'+t[0]+'</font></b>':t[0],col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_comment_sort',v);refreshPage(false);return 'hiker://empty';},t[1])});});}
    var key='comments-v043|'+id+'|'+sort+'|'+MY_PAGE,c=(typeof ac.__v042Read==='function'?ac.__v042Read(key,90,600):{hit:false,stale:false,data:null}),list=[];
    if(c.stale&&Array.isArray(c.data))list=c.data;
    if(!list.length){try{var r=ac.__v043Api('video/commentList',{videoId:(/^\d+$/.test(id)?Number(id):id),pageNum:MY_PAGE,page:MY_PAGE,pageSize:24,sortType:sort},{timeout:1100,maxAttempts:2});list=ac.arr(r);if(list.length&&typeof ac.__v042Write==='function')ac.__v042Write(key,list);}catch(e){try{setItem('acfun_last_comment_error',String(e.message||e));}catch(e0){}}}
    list.forEach(function(x){var u=x.user||x.userInfo||{},name=ac.pick(u,['nickname','name','userName'],ac.pick(x,['userName','nickname'],'匿名')),text=ac.pick(x,['content','commentContent','comment_content','text'],''),tm=ac.pick(x,['createTime','time','createdAt'],''),lk=ac.pick(x,['likeNum','likes','likeCount'],'');var title='<b>'+name+'</b>'+(lk?'　♥ '+ac.fmtNum(lk):'')+'<br>'+String(text||'').replace(/\n/g,'<br>')+(tm?'<br><small>'+tm+'</small>':'');d.push({title:title,col_type:'rich_text',url:'hiker://empty'});});
    if(!list.length&&MY_PAGE===1)d.push({title:'暂无评论或评论接口暂不可用',col_type:'text_center_1',url:'hiker://empty'});
    setResult(d);
};

// Diagnostics and settings hints for this functional foundation release.
var __v043OldSettings=ac.settings;
ac.settings=function(){
    if(typeof __v043OldSettings==='function'){
        try{return __v043OldSettings.apply(ac,arguments);}catch(e){}
    }
};
var __v043OldDiag=ac.diag;
ac.diag=function(){
    if(typeof __v043OldDiag==='function')return __v043OldDiag.apply(ac,arguments);
};
})();


/* module: fast-playback (acfun_fix_v045.js) */
// ACFun v0.4.5 - native APP category model + fast cached playback
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.20-v0.4.5';
ac.runtimeMode='native-category-fast-play-045';

try{
    if(!getItem('acfun_migrated_045','')){
        ['acfun_tab','acfun_classify_id','acfun_classify_parent','acfun_classify_tag','acfun_classify_child_id'].forEach(function(k){try{clearMyVar(k);}catch(e){}});
        putMyVar('acfun_native_section','featured');
        putMyVar('acfun_native_video_group','rebao');
        putMyVar('acfun_native_anime_tag','同人');
        putMyVar('acfun_native_sort','0');
        setItem('acfun_fast_play','1');
        setItem('acfun_migrated_045','1');
    }
}catch(e){}

ac.__v045Sections=[
    {key:'featured',name:'精选'},
    {key:'comic',name:'漫画'},
    {key:'anime',name:'动漫'},
    {key:'video',name:'视频'},
    {key:'lifan',name:'里番'}
];
ac.__v045AnimeTags=['同人','国漫','3D','MMD','原神','崩坏3','番剧'];
ac.__v045VideoGroups=[
    {key:'rebao',name:'热播',id:'53'},
    {key:'luanlun',name:'乱伦',id:'27'},
    {key:'guochan',name:'国产',id:'28'},
    {key:'wanghuang',name:'网黄',id:'30'},
    {key:'luoli',name:'萝莉',id:'52'},
    {key:'av',name:'AV',id:'57'},
    {key:'chuanmei',name:'传媒',id:'58'},
    {key:'zhongkou',name:'重口',id:'59'}
];
ac.__v045Tags={
    dm:['同人','国漫','3D','MMD','原神','崩坏3','番剧'],
    rebao:['熟女肥逼','人妖伪娘','美胸巨乳','探花偷拍','少女萝莉','强奸迷奸','多人群p','调教SM','泄露流出','媚黑骚逼','孕妇做爱','校园霸凌'],
    luanlun:['父女','母子','兄妹','姐弟','岳母','嫂子','侄女','师生','小姨子','小马拉大车'],
    guochan:['情侣自拍','三级片','户外露出','颜值女神','反差婊','明星换脸','推油按摩','网红博主','偷情出轨','主播大秀','真实换妻','合集盘点'],
    wanghuang:['白桃少女','台北娜娜','柚子猫','桥本香菜','饼干姐姐','小欣奈','御梦子','捅主任','黑椒盖饭','冉冉学姐','鸡教练','唐伯虎','咪妮','玩偶姐姐','情深叉喔','水冰月','米胡桃','白菜妹妹','二代cc'],
    luoli:['护士','白虎嫩妹','女仆','cosplay','洛丽塔','JK学生','丝袜美腿','激情自慰','空姐','泳装','职场OL','骚萝破处'],
    av:['最新AV','人妻偷情','暗黑迷奸','日本JK','无码破解','中文AV','FC2','重口AV'],
    chuanmei:['麻豆传媒','jvid','蜜桃传媒','天美传媒','糖心vlog','性视界'],
    zhongkou:['屎尿','四爱','血腥暴力','肛交菊花','道具','捆绑','男同真爱','虐待','人兽','踩踏虐鸡','恋物足交']
};
ac.__v045Sorts=[
    {name:'最新上传',value:'0'},
    {name:'最多观看',value:'1'},
    {name:'最多点赞',value:'2'}
];
ac.__v045ComicFallback=['最新','热门推荐','韩漫','同人','独家','国漫','日漫'];

ac.__v045SelColor='#E6B800';
ac.__v045Sel=function(name,on){return on?'““””<b><font color="'+ac.__v045SelColor+'">'+name+'</font></b>':name;};
ac.__v045Section=function(){var s=String(getMyVar('acfun_native_section','featured')||'featured');return s;};
ac.__v045Sort=function(){return String(getMyVar('acfun_native_sort','0')||'0');};
ac.__v045Group=function(){
    var k=String(getMyVar('acfun_native_video_group','rebao')||'rebao');
    for(var i=0;i<ac.__v045VideoGroups.length;i++)if(ac.__v045VideoGroups[i].key===k)return ac.__v045VideoGroups[i];
    return ac.__v045VideoGroups[0];
};

ac.__v045CacheRead=function(key,ttl,stale){return typeof ac.__v042Read==='function'?ac.__v042Read(key,ttl,stale):{hit:false,fresh:false,stale:false,data:null};};
ac.__v045CacheWrite=function(key,data){try{if(typeof ac.__v042Write==='function')return ac.__v042Write(key,data);}catch(e){}return false;};
ac.__v045Array=function(v){
    if(Array.isArray(v))return v;
    if(!v||typeof v!=='object')return [];
    var ks=['videoList','videos','comicsList','comicList','list','records','rows','items','data','content'];
    for(var i=0;i<ks.length;i++)if(Array.isArray(v[ks[i]]))return v[ks[i]];
    for(var j=0;j<ks.length;j++)if(v[ks[j]]&&typeof v[ks[j]]==='object'){var a=ac.__v045Array(v[ks[j]]);if(a.length)return a;}
    return [];
};
ac.__v045RequestList=function(path,params,key){
    var ttl=Number(getItem('acfun_page_cache_seconds','300'))||300,stale=Number(getItem('acfun_stale_cache_seconds','3600'))||3600,c=ac.__v045CacheRead(key,ttl,stale);
    if((c.fresh||(getItem('acfun_instant_switch','1')==='1'&&c.stale))&&Array.isArray(c.data))return c.data;
    var data=null,list=[];
    try{data=ac.__v043Api(path,params,{timeout:1100,maxAttempts:2});list=ac.flattenVideos?ac.flattenVideos(data):ac.__v045Array(data);if(!list.length)list=ac.__v045Array(data);}catch(e){try{setItem('acfun_last_list_error',String(e.message||e));}catch(e0){}}
    if(list.length){ac.__v045CacheWrite(key,list);return list;}
    if(c.hit&&Array.isArray(c.data))return c.data;
    return [];
};

ac.__v045ListVideos=function(page){
    page=Number(page||1);var s=ac.__v045Section(),size=Number(getItem('acfun_page_size','8'))||8,sort=ac.__v045Sort(),path='video/getByClassify',params={},key='';
    if(s==='featured'){
        params={classifyId:4,page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};
        key='native045|featured|'+sort+'|'+page+'|'+size;
    }else if(s==='anime'){
        var at=String(getMyVar('acfun_native_anime_tag','同人')||'同人');
        if(at){path='video/tagTitleList';params={tagsTitle:at,page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};}
        else params={classifyId:2,page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};
        key='native045|anime|'+at+'|'+sort+'|'+page+'|'+size;
    }else if(s==='video'){
        var g=ac.__v045Group(),tag=String(getMyVar('acfun_native_video_tag','')||'');
        if(tag){path='video/tagTitleList';params={tagsTitle:tag,page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};}
        else params={classifyId:Number(g.id),page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};
        key='native045|video|'+g.key+'|'+tag+'|'+sort+'|'+page+'|'+size;
    }else if(s==='lifan'){
        var lt=String(getMyVar('acfun_native_lifan_tag','')||'');
        if(lt){path='video/tagTitleList';params={tagsTitle:lt,page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};}
        else params={classifyId:24,page:page,pageNum:page,pageSize:size,limit:size,sortType:Number(sort),restricted:0};
        key='native045|lifan|'+lt+'|'+sort+'|'+page+'|'+size;
    }else return [];
    return ac.__v045RequestList(path,params,key);
};

ac.__v045CollectNamed=function(v,out,depth){
    out=out||[];depth=depth||0;if(!v||depth>5)return out;
    if(Array.isArray(v)){for(var i=0;i<v.length;i++)ac.__v045CollectNamed(v[i],out,depth+1);return out;}
    if(typeof v!=='object')return out;
    var id=ac.pick(v,['stationId','comicsStationId','classId','comicTypeId','id','typeId'],'');
    var name=ac.pick(v,['stationName','stationTitle','className','comicTypeName','title','name'],'');
    if(name&&String(name).length<30)out.push({id:String(id||''),name:String(name),raw:v});
    var ks=['stations','stationList','classList','list','data','records','rows','items'];
    for(var j=0;j<ks.length;j++)if(v[ks[j]]&&typeof v[ks[j]]==='object')ac.__v045CollectNamed(v[ks[j]],out,depth+1);
    return out;
};
ac.__v045ComicStations=function(){
    var key='comic-stations-v045',c=ac.__v045CacheRead(key,21600,172800),got=[];
    if(c.stale&&Array.isArray(c.data)&&c.data.length)return c.data;
    try{var d=ac.__v043Api('comics/station/getComicsStations',{page:1,pageNum:1,pageSize:30},{timeout:1200,maxAttempts:2});got=ac.__v045CollectNamed(d,[],0);}catch(e){}
    if(!got.length){
        try{var d2=ac.__v043Api('comics/other/classList',{}, {timeout:1200,maxAttempts:2});got=ac.__v045CollectNamed(d2,[],0);}catch(e2){}
    }
    var uniq=[],seen={};for(var i=0;i<got.length;i++){var n=got[i];if(!n.name||seen[n.name])continue;seen[n.name]=1;uniq.push(n);}
    if(!uniq.length)for(var j=0;j<ac.__v045ComicFallback.length;j++)uniq.push({id:'',name:ac.__v045ComicFallback[j]});
    ac.__v045CacheWrite(key,uniq);return uniq;
};
ac.__v045ComicList=function(page){
    page=Number(page||1);var size=Number(getItem('acfun_page_size','8'))||8,stations=ac.__v045ComicStations(),sel=String(getMyVar('acfun_native_comic_station','')||''),st=null;
    if(!sel&&stations.length){sel=stations[0].name;putMyVar('acfun_native_comic_station',sel);}
    for(var i=0;i<stations.length;i++)if(stations[i].name===sel){st=stations[i];break;}
    var key='comic-list-v045|'+sel+'|'+(st?st.id:'')+'|'+page+'|'+size,c=ac.__v045CacheRead(key,300,3600),list=[];if(c.stale&&Array.isArray(c.data))return c.data;
    var data=null;
    if(st&&st.id){
        var candidates=[
            {path:'comics/station/getStationComicsMore',params:{stationId:st.id,comicsStationId:st.id,page:page,pageNum:page,pageSize:size}},
            {path:'comics/base/findList',params:{classId:st.id,comicTypeId:st.id,page:page,pageNum:page,pageSize:size}}
        ];
        for(var k=0;k<candidates.length&&!list.length;k++)try{data=ac.__v043Api(candidates[k].path,candidates[k].params,{timeout:1300,maxAttempts:2});list=ac.__v045Array(data);}catch(e){}
    }else{
        var sort=sel==='热门推荐'?1:0;
        try{data=ac.__v043Api('comics/base/findList',{page:page,pageNum:page,pageSize:size,sortType:sort,className:sel,comicTypeName:sel},{timeout:1300,maxAttempts:2});list=ac.__v045Array(data);}catch(e2){}
    }
    if(list.length){ac.__v045CacheWrite(key,list);return list;}return c.hit&&Array.isArray(c.data)?c.data:[];
};
ac.__v045ComicInfo=function(x){
    x=x||{};var id=ac.pick(x,['comicsId','comicId','id','comic_id'],'');var title=ac.pick(x,['comicsTitle','comicTitle','title','name','comic_title'],'未命名漫画');
    var img=ac.__v042FirstMedia? (ac.__v042FirstMedia(x.coverImg)||ac.__v042FirstMedia(x.cover)||ac.__v042FirstMedia(x.comicCover)||ac.__v042FirstMedia(x.img)||ac.__v042FirstMedia(x.image)) : ac.pick(x,['cover','img','image'],'');
    var desc=ac.pick(x,['subTitle','subtitle','description','desc','authorName','author'],'');return {id:String(id||''),title:String(title||''),img:String(img||''),desc:String(desc||'')};
};
ac.__v045AddComicCard=function(d,x){
    var i=ac.__v045ComicInfo(x),pic=ac.image(i.img);d.push({title:i.title,desc:i.desc,img:pic,col_type:'movie_2',url:'hiker://empty',extra:{comics_id:i.id,comics_title:i.title,comics_data:JSON.stringify(x||{})}});
};

ac.__v045LifanTags=function(){
    var key='lifan-tags-v045',c=ac.__v045CacheRead(key,21600,172800);if(c.stale&&Array.isArray(c.data))return c.data;
    var out=[];try{var d=ac.__v043Api('video/tags/getTagsZ',{videoTypeId:24,classifyId:24},{timeout:1000,maxAttempts:1}),a=ac.__v045Array(d);for(var i=0;i<a.length;i++){var n=ac.pick(a[i],['videoTagName','videoTagValue','tagName','tagsTitle','name','title'],'');if(n&&out.indexOf(String(n))<0)out.push(String(n));}}catch(e){}
    if(out.length)ac.__v045CacheWrite(key,out);return out;
};

ac.__v045TopBar=function(d){
    var cur=ac.__v045Section();
    for(var i=0;i<ac.__v045Sections.length;i++)(function(x){d.push({title:ac.__v045Sel(x.name,cur===x.key),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(k){putMyVar('acfun_native_section',k);putMyVar('acfun_native_sort','0');refreshPage(false);return 'hiker://empty';},x.key)});})(ac.__v045Sections[i]);
};
ac.__v045SortBar=function(d){var cur=ac.__v045Sort();for(var i=0;i<ac.__v045Sorts.length;i++)(function(x){d.push({title:ac.__v045Sel(x.name,cur===x.value),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_sort',v);refreshPage(false);return 'hiker://empty';},x.value)});})(ac.__v045Sorts[i]);};
ac.__v045SectionBars=function(d){
    var s=ac.__v045Section();
    if(s==='anime'){
        var cur=String(getMyVar('acfun_native_anime_tag','同人')||'同人');
        for(var i=0;i<ac.__v045AnimeTags.length;i++)(function(t){d.push({title:ac.__v045Sel(t,cur===t),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_anime_tag',v);refreshPage(false);return 'hiker://empty';},t)});})(ac.__v045AnimeTags[i]);
        ac.__v045SortBar(d);
    }else if(s==='video'){
        var g=ac.__v045Group();
        for(var j=0;j<ac.__v045VideoGroups.length;j++)(function(x){d.push({title:ac.__v045Sel(x.name,g.key===x.key),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(k){putMyVar('acfun_native_video_group',k);clearMyVar('acfun_native_video_tag');putMyVar('acfun_native_sort','0');refreshPage(false);return 'hiker://empty';},x.key)});})(ac.__v045VideoGroups[j]);
        var tags=ac.__v045Tags[g.key]||[],ct=String(getMyVar('acfun_native_video_tag','')||'');
        if(tags.length){
            d.push({title:ac.__v045Sel('全部',!ct),col_type:'text_4',url:$('hiker://empty#noLoading#').lazyRule(function(){clearMyVar('acfun_native_video_tag');refreshPage(false);return 'hiker://empty';})});
            for(var k=0;k<tags.length;k++)(function(t){d.push({title:ac.__v045Sel(t,ct===t),col_type:'text_4',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_video_tag',v);refreshPage(false);return 'hiker://empty';},t)});})(tags[k]);
        }
        ac.__v045SortBar(d);
    }else if(s==='lifan'){
        var lt=ac.__v045LifanTags(),curL=String(getMyVar('acfun_native_lifan_tag','')||'');
        if(lt.length){d.push({title:ac.__v045Sel('全部',!curL),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(){clearMyVar('acfun_native_lifan_tag');refreshPage(false);return 'hiker://empty';})});for(var m=0;m<lt.length;m++)(function(t){d.push({title:ac.__v045Sel(t,curL===t),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_lifan_tag',v);refreshPage(false);return 'hiker://empty';},t)});})(lt[m]);}
        ac.__v045SortBar(d);
    }else if(s==='comic'){
        var ss=ac.__v045ComicStations(),cs=String(getMyVar('acfun_native_comic_station','')||'');if(!cs&&ss.length)cs=ss[0].name;
        for(var n=0;n<ss.length;n++)(function(x){d.push({title:ac.__v045Sel(x.name,cs===x.name),col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_comic_station',v);refreshPage(false);return 'hiker://empty';},x.name)});})(ss[n]);
    }else{
        ac.__v045SortBar(d);
    }
};
ac.__v045UtilityBar=function(d){
    [['收藏','acfun_favorites'],['历史','acfun_history'],['设置','acfun_settings']].forEach(function(t){d.push({title:t[0],col_type:'scroll_button',url:'hiker://page/'+t[1]+'?rule=ACFun&simple=true#noRecordHistory#',extra:{inheritTitle:false,pageTitle:t[0]}});});
    d.push({title:'↻ 刷新',col_type:'scroll_button',url:$('hiker://empty#noLoading#').lazyRule(function(){try{var dir=String(getPath('hiker://files/cache/acfun_data')).replace(/^file:\/\/+/,'/'),f=new java.io.File(dir),a=f.listFiles();if(a&&a.length>240){for(var i=0;i<Math.min(40,a.length);i++)a[i].delete();}}catch(e){}putMyVar('acfun_native_refresh',String(Date.now()));refreshPage(false);return 'hiker://empty';})});
};

ac.home=function(){
    var d=[],page=typeof MY_PAGE==='undefined'?1:Number(MY_PAGE||1),s=ac.__v045Section();
    if(page===1){
        d.push({title:'搜索',desc:'搜索视频 / UP / 标签',col_type:'input',url:$.toString(function(){if(!input)return 'hiker://empty';return 'hiker://search?s='+encodeURIComponent(input)+'&rule=ACFun';}),extra:{defaultValue:''}});
        ac.__v045TopBar(d);ac.__v045SectionBars(d);ac.__v045UtilityBar(d);
    }
    var list=[];
    try{list=s==='comic'?ac.__v045ComicList(page):ac.__v045ListVideos(page);}catch(e){try{setItem('acfun_last_home_error',String(e.message||e));}catch(e0){}}
    if(s==='comic'){for(var i=0;i<list.length;i++)ac.__v045AddComicCard(d,list[i]);}
    else for(var j=0;j<list.length;j++)ac.addVideoCard(d,list[j],'movie_2');
    if(!list.length&&page===1)d.push({title:s==='comic'?'漫画分类已按 APP 导航恢复，当前漫画列表接口暂未返回数据':'暂未获取到内容',desc:s==='comic'?'后续继续补漫画详情/阅读；视频、动漫、里番分类已使用原 APP 映射。':'可切换上方分类或刷新后重试',col_type:'long_text',url:'hiker://empty'});
    setResult(d);
};

ac.__v045PlayerHeaders=function(){var h=ac.__v043GoodHost();return {'User-Agent':'Mozilla/5.0 (Linux; Android 12; SM-G9750 Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/89.0.4389.72 Mobile Safari/537.36','Referer':h+'/','Origin':h};};
ac.__v045PlayCacheKey=function(id,decode){return 'acfun_hls_'+(typeof ac.__v042Hash==='function'?ac.__v042Hash(String(id)+'|'+String(decode)):String(id).replace(/[^A-Za-z0-9_-]/g,'_'));};
ac.__v045ReadPlayCache=function(key){try{var o=JSON.parse(getItem(key,'{}'))||{};if(o.url&&Date.now()-Number(o.ts||0)<1800000)return String(o.url);}catch(e){}return '';};
ac.__v045WritePlayCache=function(key,url){try{setItem(key,JSON.stringify({ts:Date.now(),url:String(url||'')}));}catch(e){}};
ac.__v045CachedDanmu=function(id){
    if(getItem('acfun_auto_danmu','1')!=='1'||!id)return '';
    var p='hiker://files/cache/acfun_danmu_'+String(id).replace(/[^a-zA-Z0-9_-]/g,'_')+'.json';
    try{if(fileExist(p))return p;}catch(e){}return '';
};
ac.play=function(id,raw,direct){
    id=String(id||'');var obj=ac.safeJson(raw)||{},path='',watchErr='',cacheErr='';
    if(direct)path=ac.__v043FirstString(direct);
    if(!path)path=ac.__v043FirstString(obj.videoUrl)||ac.__v043FirstString(obj.playUrl)||ac.__v043FirstString(obj.videoUri)||ac.__v043FirstString(obj.path);
    if(!path&&id){
        try{var w=ac.__v043Api('video/can/watch',{videoId:(/^\d+$/.test(id)?Number(id):id)},{method:'POST',write:true,allowGet:false,timeout:1100,maxAttempts:1});path=ac.__v043FirstString(w&&w.path!==undefined?w.path:w)||ac.__v043FirstString(w);}catch(e){watchErr=String(e.message||e);}
    }
    var decode=ac.__v043DecodePlayUrl(path);if(!decode){try{setItem('acfun_last_play_error',watchErr||'no path');}catch(e0){}return 'toast://未获取到可播放地址';}
    var headers=ac.__v045PlayerHeaders(),key=ac.__v045PlayCacheKey(id,decode),url=ac.__v045ReadPlayCache(key),cacheHit=!!url;
    if(!url){
        try{
            var fname='acfun_'+(id||'video')+'_'+(typeof ac.__v042Hash==='function'?ac.__v042Hash(decode).substring(0,8):'hls')+'.m3u8';
            url=cacheM3u8(decode+'#isM3u8#',{headers:headers,timeout:3500},fname);
            if(url)ac.__v045WritePlayCache(key,url);
        }catch(e1){cacheErr=String(e1.message||e1);url=decode;}
    }
    if(!url)url=decode;
    var ret={urls:[String(url)],names:[cacheHit?'极速缓存':'播放'],headers:[headers]};
    var dm='';if(getItem('acfun_fast_play','1')==='1')dm=ac.__v045CachedDanmu(id);else try{dm=ac.danmuFile(id);}catch(e2){}
    if(dm)ret.danmu=dm;
    try{setItem('acfun_last_play_path',path);setItem('acfun_last_play_decode',decode);setItem('acfun_last_play_cached',String(url));setItem('acfun_last_play_cache_hit',cacheHit?'1':'0');setItem('acfun_last_play_error',[watchErr,cacheErr].filter(function(x){return !!x;}).join(' | '));}catch(e3){}
    return JSON.stringify(ret);
};

})();


/* module: app-source-taxonomy-comics-short (apps/video/acfun/acfun_fix_v047.js) */
// ACFun v0.4.7 - APP source taxonomy / zones / comics / short feed
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.20-v0.4.7';
ac.runtimeMode='app-source-047';
try{if(!getItem('acfun_migrated_047','')){['acfun_native_station_featured','acfun_native_station_lifan','acfun_native_zone_anime','acfun_native_zone_video','acfun_native_comic_station','acfun_short_load_type'].forEach(function(k){try{clearMyVar(k);}catch(e){}});try{if(typeof ac.__v042ClearDataCache==='function')ac.__v042ClearDataCache();}catch(e0){}setItem('acfun_migrated_047','1');}}catch(e){}
var oldDetail=ac.detail;
ac.__v047Sections=[{key:'featured',name:'精选'},{key:'comic',name:'漫画'},{key:'anime',name:'动漫'},{key:'video',name:'视频'},{key:'short',name:'短视频'},{key:'lifan',name:'里番'}];
ac.__v047Sorts=[{name:'全部',value:'0'},{name:'最新上传',value:'1'},{name:'最多观看',value:'2'},{name:'最多点赞',value:'3'}];
ac.__v047ShortTabs=[{name:'同城',value:'1'},{name:'关注',value:'2'},{name:'最新',value:'3'},{name:'最热',value:'4'}];
ac.__v047Internal=function(s){return /(?:测试|test|comicsclass|ces\d*|罗峰测试|竖版|竖横|横滑|六宫格|四宫格|两格|专题\d|^2026\d+)/i.test(String(s||''));};
ac.__v047Sel=function(n,on){return on?'““””<b><font color="#E0A800">'+n+'</font></b>':n;};
ac.__v047Section=function(){var s=String(getMyVar('acfun_native_section','featured')||'featured');for(var i=0;i<ac.__v047Sections.length;i++)if(ac.__v047Sections[i].key===s)return s;return 'featured';};
ac.__v047Sort=function(){return String(getMyVar('acfun_native_sort','1')||'1');};
ac.__v047Read=function(k,ttl,stale){return typeof ac.__v042Read==='function'?ac.__v042Read('v047|'+k,ttl,stale):{hit:false,fresh:false,stale:false,data:null};};
ac.__v047Write=function(k,v){try{if(typeof ac.__v042Write==='function')return ac.__v042Write('v047|'+k,v);}catch(e){}return false;};
ac.__v047Arr=function(v){if(Array.isArray(v))return v;if(!v||typeof v!=='object')return [];var ks=['data','list','items','records','rows','stations','stationList','classTypeList','classifyList','videoList','videos','comicsBaseList','comicsList','content'];for(var i=0;i<ks.length;i++)if(Array.isArray(v[ks[i]]))return v[ks[i]];for(var j=0;j<ks.length;j++)if(v[ks[j]]&&typeof v[ks[j]]==='object'){var a=ac.__v047Arr(v[ks[j]]);if(a.length)return a;}return [];};
ac.__v047ReqList=function(path,params,key){var ttl=Number(getItem('acfun_page_cache_seconds','300'))||300,stale=Number(getItem('acfun_stale_cache_seconds','3600'))||3600,c=ac.__v047Read(key,ttl,stale);if((c.fresh||(getItem('acfun_instant_switch','1')==='1'&&c.stale))&&Array.isArray(c.data))return c.data;var list=[];try{var d=ac.__v043Api(path,params||{},{timeout:1200,maxAttempts:2});list=ac.flattenVideos?ac.flattenVideos(d):ac.__v047Arr(d);if(!list.length)list=ac.__v047Arr(d);}catch(e){try{setItem('acfun_last_list_error',String(e.message||e));}catch(e0){}}if(list.length){ac.__v047Write(key,list);return list;}return c.hit&&Array.isArray(c.data)?c.data:[];};

// 精选/里番：APP station/stations；restricted=0/1。
ac.__v047Stations=function(restricted){var r=restricted?1:0,key='stations|'+r,c=ac.__v047Read(key,21600,172800);if(c.stale&&Array.isArray(c.data)&&c.data.length)return c.data;var out=[];try{var d=ac.__v043Api('station/stations',{classifyId:4,page:1,pageSize:30,restricted:r},{timeout:1200,maxAttempts:2}),a=ac.__v047Arr(d);for(var i=0;i<a.length;i++){var x=a[i]||{},id=String(ac.pick(x,['stationId','stationID','id'],'')||''),name=String(ac.pick(x,['stationName','stationTitle','title','name'],'')||'');if(id&&name&&!ac.__v047Internal(name))out.push({id:id,name:name,raw:x});}}catch(e){try{setItem('acfun_last_station_error',String(e.message||e));}catch(e0){}}if(out.length)ac.__v047Write(key,out);return out.length?out:(c.hit&&Array.isArray(c.data)?c.data:[]);};
ac.__v047Station=function(restricted){var a=ac.__v047Stations(restricted),k=restricted?'acfun_native_station_lifan':'acfun_native_station_featured',sel=String(getMyVar(k,'')||''),hit=null;for(var i=0;i<a.length;i++)if(String(a[i].id)===sel){hit=a[i];break;}if(!hit&&a.length){hit=a[0];putMyVar(k,String(hit.id));}return hit;};
ac.__v047StationList=function(page,restricted){page=Number(page||1);var st=ac.__v047Station(restricted);if(!st)return [];var size=Number(getItem('acfun_page_size','8'))||8,sort=Number(ac.__v047Sort());if(page===1&&st.raw&&Array.isArray(st.raw.videoList)&&st.raw.videoList.length)return st.raw.videoList.slice(0,size);return ac.__v047ReqList('station/getStationMore',{stationId:(/^\d+$/.test(st.id)?Number(st.id):st.id),page:page,pageNum:page,pageSize:size,sortType:sort},'station-more|'+restricted+'|'+st.id+'|'+sort+'|'+page);};

// 动漫/视频：分类完全来自 APP classTypeList(type=2/4)。
ac.__v047Catalog=function(kind){kind=kind==='video'?'video':'anime';var type=kind==='video'?4:2,key='catalog|'+kind,c=ac.__v047Read(key,21600,172800);if(c.stale&&Array.isArray(c.data)&&c.data.length)return c.data;var out=[];try{var d=ac.__v043Api('video/classTypeList',{type:type,restricted:0},{timeout:1100,maxAttempts:2}),a=ac.__v047Arr(d);for(var i=0;i<a.length;i++){var x=a[i]||{},id=String(ac.pick(x,['classifyId','classTypeId','videoTypeId','typeId','id'],'')||''),name=String(ac.pick(x,['classifyTitle','classTypeTitle','classifyName','classTypeName','videoTypeName','title','name'],'')||'');if(id&&name&&!ac.__v047Internal(name))out.push({id:id,name:name,raw:x});}}catch(e){try{setItem('acfun_last_catalog_error',String(e.message||e));}catch(e0){}}if(!out.length&&kind==='video'&&ac.__v045VideoGroups)for(var j=0;j<ac.__v045VideoGroups.length;j++)out.push({id:String(ac.__v045VideoGroups[j].id),name:ac.__v045VideoGroups[j].name});if(!out.length&&kind==='anime')out.push({id:'2',name:'动漫'});if(out.length)ac.__v047Write(key,out);return out.length?out:(c.hit&&Array.isArray(c.data)?c.data:[]);};
ac.__v047Class=function(kind){var a=ac.__v047Catalog(kind),k=kind==='video'?'acfun_native_video_class':'acfun_native_anime_class',sel=String(getMyVar(k,'')||''),hit=null;for(var i=0;i<a.length;i++)if(String(a[i].id)===sel){hit=a[i];break;}if(!hit&&a.length){hit=a[0];putMyVar(k,String(hit.id));}return hit;};

// APP 的“标签”是 Zone：getZoneListByClassifyId -> queryVideoByZone。
ac.__v047Zones=function(cls){if(!cls||!cls.id)return [];var id=String(cls.id),key='zones|'+id,c=ac.__v047Read(key,21600,172800);if(c.stale&&Array.isArray(c.data))return c.data;var out=[],seen={};try{var d=ac.__v043Api('video/getZoneListByClassifyId',{classifyId:(/^\d+$/.test(id)?Number(id):id)},{timeout:1000,maxAttempts:2}),a=ac.__v047Arr(d);for(var i=0;i<a.length;i++){var x=a[i]||{},zid=String(ac.pick(x,['zoneId','id'],'')||''),name=String(ac.pick(x,['zoneTitle','zoneName','title','name'],'')||'');if(zid&&name&&!ac.__v047Internal(name)&&!seen[zid]){seen[zid]=1;out.push({id:zid,name:name,mode:'zone'});}}}catch(e){}if(!out.length)try{var d2=ac.__v043Api('video/tags/getTagsZ',{videoTypeId:(/^\d+$/.test(id)?Number(id):id),classifyId:(/^\d+$/.test(id)?Number(id):id),restricted:0},{timeout:1000,maxAttempts:1}),b=ac.__v047Arr(d2);for(var j=0;j<b.length;j++){var nm=String(ac.pick(b[j],['videoTagName','videoTagValue','tagsTitle','tagTitle','tagName','name','title'],'')||'');if(nm&&!ac.__v047Internal(nm)&&!seen[nm]){seen[nm]=1;out.push({id:nm,name:nm,mode:'tag'});}}}catch(e2){}if(out.length)ac.__v047Write(key,out);return out;};
ac.__v047Zone=function(kind,cls){var a=ac.__v047Zones(cls),k=kind==='video'?'acfun_native_zone_video':'acfun_native_zone_anime',sel=String(getMyVar(k,'')||'');for(var i=0;i<a.length;i++)if(String(a[i].id)===sel)return a[i];return null;};
ac.__v047CatalogList=function(page,kind){page=Number(page||1);var cls=ac.__v047Class(kind);if(!cls)return [];var size=Number(getItem('acfun_page_size','8'))||8,sort=Number(ac.__v047Sort()),zone=ac.__v047Zone(kind,cls),cid=(/^\d+$/.test(cls.id)?Number(cls.id):cls.id);if(zone&&zone.mode==='zone')return ac.__v047ReqList('video/queryVideoByZone',{page:page,pageNum:page,pageSize:size,zoneId:(/^\d+$/.test(zone.id)?Number(zone.id):zone.id),classifyId:cid,sortType:sort},'zone|'+kind+'|'+cls.id+'|'+zone.id+'|'+sort+'|'+page);if(zone){var l=ac.__v047ReqList('video/queryVideoByTag',{page:page,pageNum:page,pageSize:size,tagTitle:zone.name,tagsTitle:zone.name,classifyId:cid,sortType:sort},'tag|'+kind+'|'+cls.id+'|'+zone.name+'|'+sort+'|'+page);if(l.length)return l;return ac.__v047ReqList('video/tagTitleList',{page:page,pageNum:page,pageSize:size,tagsTitle:zone.name,classifyId:cid,sortType:sort,restricted:0},'tag2|'+kind+'|'+cls.id+'|'+zone.name+'|'+sort+'|'+page);}return ac.__v047ReqList('video/getByClassify',{classifyId:cid,page:page,pageNum:page,pageSize:size,sortType:sort,restricted:0},'class|'+kind+'|'+cls.id+'|'+sort+'|'+page);};

// 短视频 Feed：video/list 是 APP 短视频接口。
ac.__v047ShortList=function(page){page=Number(page||1);var lt=String(getMyVar('acfun_short_load_type','3')||'3');return ac.__v047ReqList('video/list',{page:page,pageNum:page,pageSize:15,loadType:Number(lt)},'short|'+lt+'|'+page);};

// 漫画：直接使用 APP 返回的顶层 station，截图不再作为白名单。
ac.__v047ComicStations=function(){var key='comic-stations',c=ac.__v047Read(key,21600,172800);if(c.stale&&Array.isArray(c.data)&&c.data.length)return c.data;var out=[],seen={};try{var d=ac.__v043Api('comics/station/getComicsStations',{}, {timeout:1200,maxAttempts:2}),a=ac.__v047Arr(d);for(var i=0;i<a.length;i++){var x=a[i]||{},id=String(ac.pick(x,['stationId','comicsStationId','id'],'')||''),name=String(ac.pick(x,['stationName','stationTitle','name','title'],'')||'');if(id&&name&&!ac.__v047Internal(name)&&!seen[id]){seen[id]=1;out.push({id:id,name:name,raw:x});}}}catch(e){try{setItem('acfun_last_comic_station_error',String(e.message||e));}catch(e0){}}if(out.length)ac.__v047Write(key,out);return out.length?out:(c.hit&&Array.isArray(c.data)?c.data:[]);};
ac.__v047ComicStation=function(){var a=ac.__v047ComicStations(),sel=String(getMyVar('acfun_native_comic_station','')||''),hit=null;for(var i=0;i<a.length;i++)if(String(a[i].id)===sel){hit=a[i];break;}if(!hit&&a.length){hit=a[0];putMyVar('acfun_native_comic_station',String(hit.id));}return hit;};
ac.__v047ComicList=function(page){page=Number(page||1);var st=ac.__v047ComicStation();if(!st)return [];var size=Number(getItem('acfun_page_size','8'))||8,sort=Number(ac.__v047Sort()),key='comic-list|'+st.id+'|'+sort+'|'+page,c=ac.__v047Read(key,300,3600);if(c.fresh&&Array.isArray(c.data))return c.data;var list=[];if(page===1&&st.raw&&Array.isArray(st.raw.comicsBaseList)&&st.raw.comicsBaseList.length)list=st.raw.comicsBaseList.slice(0,size);if(!list.length)try{var d=ac.__v043Api('comics/station/getStationComicsMore',{stationId:(/^\d+$/.test(st.id)?Number(st.id):st.id),page:page,pageNum:page,pageSize:size,sortType:sort},{timeout:1200,maxAttempts:2});list=ac.__v047Arr(d);}catch(e){try{setItem('acfun_last_comic_list_error',String(e.message||e));}catch(e0){}}if(list.length){ac.__v047Write(key,list);return list;}return c.hit&&Array.isArray(c.data)?c.data:[];};
ac.__v047ComicInfo=function(x){x=x||{};return {id:String(ac.pick(x,['comicsId','comicId','id'],'')||''),title:String(ac.pick(x,['comicsTitle','comicTitle','title','name'],'未命名漫画')||''),img:String(ac.__v042FirstMedia?(ac.__v042FirstMedia(x.coverImg)||ac.__v042FirstMedia(x.cover)||ac.__v042FirstMedia(x.comicsCover)||ac.__v042FirstMedia(x.img)||ac.__v042FirstMedia(x.image)):ac.pick(x,['coverImg','cover','img','image'],'')||''),desc:String(ac.pick(x,['authorName','nickName','info','description','desc'],'')||'')};};
ac.__v047ComicUrl=function(){return 'hiker://page/acfun_detail?rule=ACFun&simple=true#noRecordHistory#';};
ac.__v047ComicImage=function(domain,p){p=String(p||'').trim();domain=String(domain||'').trim();if(!p)return '';if(/^https?:\/\//i.test(p))return p;if(domain)return domain.replace(/\/+$/,'')+'/'+p.replace(/^\/+/, '');return p;};
ac.__v047ComicDetail=function(id,title){var d=[],data=null;try{data=ac.__v043Api('comics/base/info',{comicsId:(/^\d+$/.test(String(id))?Number(id):id)},{timeout:1300,maxAttempts:2});}catch(e){setResult([{title:'漫画详情加载失败',desc:String(e.message||e),col_type:'long_text',url:'hiker://empty'}]);return;}data=data||{};var ci=ac.__v047ComicInfo(data),chap=Array.isArray(data.chapterList)?data.chapterList:[],domain=String(ac.pick(data,['domain','imgDomain'],'')||'');setPageTitle(ci.title||title||'漫画详情');d.push({title:'<b>'+String(ci.title||title||'漫画')+'</b>',desc:String(ac.pick(data,['authorName','nickName'],'')||'')+'\n'+String(ac.pick(data,['info','description','desc'],'')||''),img:ac.image(ci.img),col_type:'movie_1_left_pic',url:'hiker://empty'});if(chap.length)d.push({title:'章节 · '+chap.length,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});for(var i=0;i<chap.length;i++){var x=chap[i]||{},cid=String(ac.pick(x,['chapterId','id'],'')||''),ct=String(ac.pick(x,['chapterTitle','title','name'],'第'+(i+1)+'话')||'');if(cid)d.push({title:ct,col_type:'text_2',url:ac.__v047ComicUrl(),extra:{inheritTitle:false,pageTitle:ct,comics_id:String(id),comics_title:ci.title,comic_chapter_id:cid,comic_chapter_title:ct,comic_domain:domain}});}setResult(d);};
ac.__v047ComicReader=function(comicsId,chapterId,chapterTitle){var d=[],data=null;try{data=ac.__v043Api('comics/base/chapterInfo',{chapterId:(/^\d+$/.test(String(chapterId))?Number(chapterId):chapterId)},{timeout:1400,maxAttempts:2});}catch(e){setResult([{title:'章节加载失败',desc:String(e.message||e),col_type:'long_text',url:'hiker://empty'}]);return;}data=data||{};var title=String(ac.pick(data,['chapterTitle'],'')||chapterTitle||'漫画章节'),domain=String(ac.pick(data,['domain'],'')||''),imgs=Array.isArray(data.imgList)?data.imgList:[];setPageTitle(title);if(data.canWatch===false){setResult([{title:'当前章节暂不可阅读',desc:String(ac.pick(data,['info'],'')||'需要权限或购买'),col_type:'long_text',url:'hiker://empty'}]);return;}for(var i=0;i<imgs.length;i++){var u=ac.__v047ComicImage(domain,imgs[i]);if(u)d.push({title:'',img:ac.image?ac.image(u):u,col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});}if(!imgs.length)d.push({title:'章节没有返回图片',col_type:'long_text',url:'hiker://empty'});setResult(d);};

ac.__v047Top=function(d){var cur=ac.__v047Section();for(var i=0;i<ac.__v047Sections.length;i++)(function(x){d.push({title:ac.__v047Sel(x.name,cur===x.key),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(k){putMyVar('acfun_native_section',k);putMyVar('acfun_native_sort','1');refreshPage(false);return 'hiker://empty';},x.key)});})(ac.__v047Sections[i]);};
ac.__v047SortBar=function(d){var cur=ac.__v047Sort();for(var i=0;i<ac.__v047Sorts.length;i++)(function(x){d.push({title:ac.__v047Sel(x.name,cur===x.value),col_type:'text_4',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_sort',v);refreshPage(false);return 'hiker://empty';},x.value)});})(ac.__v047Sorts[i]);};
ac.__v047Bars=function(d){var s=ac.__v047Section();if(s==='featured'||s==='lifan'){var r=s==='lifan'?1:0,a=ac.__v047Stations(r),k=r?'acfun_native_station_lifan':'acfun_native_station_featured',sel=String(getMyVar(k,'')||'');if(!sel&&a.length)sel=String(a[0].id);for(var i=0;i<a.length;i++)(function(x){d.push({title:ac.__v047Sel(x.name,sel===String(x.id)),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(v,key){putMyVar(key,String(v));refreshPage(false);return 'hiker://empty';},x.id,k)});})(a[i]);ac.__v047SortBar(d);return;}if(s==='anime'||s==='video'){var a2=ac.__v047Catalog(s),k2=s==='video'?'acfun_native_video_class':'acfun_native_anime_class',sel2=String(getMyVar(k2,'')||'');if(!sel2&&a2.length)sel2=String(a2[0].id);for(var j=0;j<a2.length;j++)(function(x){d.push({title:ac.__v047Sel(x.name,sel2===String(x.id)),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(v,key,zkey){putMyVar(key,String(v));clearMyVar(zkey);refreshPage(false);return 'hiker://empty';},x.id,k2,s==='video'?'acfun_native_zone_video':'acfun_native_zone_anime')});})(a2[j]);var cls=ac.__v047Class(s),zones=ac.__v047Zones(cls),zk=s==='video'?'acfun_native_zone_video':'acfun_native_zone_anime',zs=String(getMyVar(zk,'')||'');if(zones.length){d.push({title:ac.__v047Sel('全部',!zs),col_type:'text_4',url:$('hiker://empty#noLoading#').lazyRule(function(key){clearMyVar(key);refreshPage(false);return 'hiker://empty';},zk)});for(var z=0;z<zones.length;z++)(function(x){d.push({title:ac.__v047Sel(x.name,zs===String(x.id)),col_type:'text_4',url:$('hiker://empty#noLoading#').lazyRule(function(v,key){putMyVar(key,String(v));refreshPage(false);return 'hiker://empty';},x.id,zk)});})(zones[z]);}ac.__v047SortBar(d);return;}if(s==='comic'){var cs=ac.__v047ComicStations(),selc=String(getMyVar('acfun_native_comic_station','')||'');if(!selc&&cs.length)selc=String(cs[0].id);for(var c=0;c<cs.length;c++)(function(x){d.push({title:ac.__v047Sel(x.name,selc===String(x.id)),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_native_comic_station',String(v));refreshPage(false);return 'hiker://empty';},x.id)});})(cs[c]);ac.__v047SortBar(d);return;}if(s==='short'){var st=String(getMyVar('acfun_short_load_type','3')||'3');for(var q=0;q<ac.__v047ShortTabs.length;q++)(function(x){d.push({title:ac.__v047Sel(x.name,st===x.value),col_type:'flex_button',url:$('hiker://empty#noLoading#').lazyRule(function(v){putMyVar('acfun_short_load_type',String(v));refreshPage(false);return 'hiker://empty';},x.value)});})(ac.__v047ShortTabs[q]);}};
ac.__v047Utility=function(d){[['收藏','acfun_favorites'],['历史','acfun_history'],['设置','acfun_settings']].forEach(function(t){d.push({title:t[0],col_type:'text_4',url:'hiker://page/'+t[1]+'?rule=ACFun&simple=true#noRecordHistory#',extra:{inheritTitle:false,pageTitle:t[0]}});});d.push({title:'↻ 刷新',col_type:'text_4',url:$('hiker://empty#noLoading#').lazyRule(function(){putMyVar('acfun_native_refresh',String(Date.now()));refreshPage(false);return 'hiker://empty';})});};
ac.home=function(){var d=[],page=typeof MY_PAGE==='undefined'?1:Number(MY_PAGE||1),s=ac.__v047Section();if(page===1){d.push({title:'搜索',desc:'搜索视频 / UP / 标签',col_type:'input',url:$.toString(function(){if(!input)return 'hiker://empty';return 'hiker://search?s='+encodeURIComponent(input)+'&rule=ACFun';}),extra:{defaultValue:''}});ac.__v047Top(d);ac.__v047Bars(d);ac.__v047Utility(d);}var list=[];try{if(s==='featured')list=ac.__v047StationList(page,0);else if(s==='lifan')list=ac.__v047StationList(page,1);else if(s==='comic')list=ac.__v047ComicList(page);else if(s==='short')list=ac.__v047ShortList(page);else list=ac.__v047CatalogList(page,s);}catch(e){try{setItem('acfun_last_home_error',String(e.message||e));}catch(e0){}}if(s==='comic'){for(var i=0;i<list.length;i++){var ci=ac.__v047ComicInfo(list[i]);if(ci.id)d.push({title:ci.title,desc:ci.desc,img:ac.image(ci.img),col_type:'movie_2',url:ac.__v047ComicUrl(),extra:{inheritTitle:false,pageTitle:ci.title,comics_id:ci.id,comics_title:ci.title,content_kind:'comic'}});}}else for(var j=0;j<list.length;j++)ac.addVideoCard(d,list[j],'movie_2');if(!list.length&&page===1)d.push({title:'暂未获取到内容',desc:'当前分类：'+s+'\n可切换分类或刷新重试。',col_type:'long_text',url:'hiker://empty'});setResult(d);};
ac.detail=function(){var p=(typeof MY_PARAMS==='object'&&MY_PARAMS)||{},chapterId=String(p.comic_chapter_id||''),comicsId=String(p.comics_id||'');if(chapterId)return ac.__v047ComicReader(comicsId,chapterId,String(p.comic_chapter_title||''));if(comicsId)return ac.__v047ComicDetail(comicsId,String(p.comics_title||''));if(typeof oldDetail==='function')return oldDetail.call(ac);setResult([{title:'详情页不可用',col_type:'long_text',url:'hiker://empty'}]);};
})();

/* module: apk197-tags (apps/video/acfun/acfun_fix_v048.js) */
// ACFun v0.4.8 - align current APK 1.9.7 tag chain; retain APP-source stations/comics/short
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.20-v0.4.8';
ac.runtimeMode='apk197-tags-048';
try{if(!getItem('acfun_migrated_048','')){['acfun_native_zone_anime','acfun_native_zone_video'].forEach(function(k){try{clearMyVar(k);}catch(e){}});try{if(typeof ac.__v042ClearDataCache==='function')ac.__v042ClearDataCache();}catch(e0){}setItem('acfun_migrated_048','1');}}catch(e){}

// Current 1.9.7 APK exposes video/tags/getTagsZ + video/tagTitleList.
// Older getZoneListByClassifyId/queryVideoByZone is kept only as compatibility fallback.
ac.__v048TagRows=function(cls){
    if(!cls||!cls.id)return [];
    var id=String(cls.id),key='apk197-tags|'+id,c=ac.__v047Read(key,21600,172800);
    if(c.stale&&Array.isArray(c.data))return c.data;
    var out=[],seen={};
    try{
        var cid=/^\d+$/.test(id)?Number(id):id;
        var d=ac.__v043Api('video/tags/getTagsZ',{videoTypeId:cid,classifyId:cid,restricted:0},{timeout:1100,maxAttempts:2}),a=ac.__v047Arr(d);
        for(var i=0;i<a.length;i++){
            var x=a[i]||{};
            var name=String(ac.pick(x,['videoTagName','tagName','tagsTitle','tagTitle','name','title'],'')||'');
            var value=String(ac.pick(x,['videoTagValue','tagValue','videoTagKey','tagKey','value','id'],name)||name);
            if(!name)name=value;
            if(!name||ac.__v047Internal(name))continue;
            var k=value+'|'+name;if(seen[k])continue;seen[k]=1;
            out.push({id:value,name:name,value:value,raw:x,mode:'apkTag'});
        }
    }catch(e){try{setItem('acfun_last_tag_error',String(e.message||e));}catch(e0){}}
    if(out.length){ac.__v047Write(key,out);return out;}
    // Compatibility only: older clients exposed Zone rows.
    try{
        var cid2=/^\d+$/.test(id)?Number(id):id,d2=ac.__v043Api('video/getZoneListByClassifyId',{classifyId:cid2},{timeout:900,maxAttempts:1}),b=ac.__v047Arr(d2);
        for(var j=0;j<b.length;j++){
            var z=b[j]||{},zid=String(ac.pick(z,['zoneId','id'],'')||''),zn=String(ac.pick(z,['zoneTitle','zoneName','title','name'],'')||'');
            if(zid&&zn&&!ac.__v047Internal(zn))out.push({id:zid,name:zn,value:zid,raw:z,mode:'zone'});
        }
    }catch(e2){}
    if(out.length)ac.__v047Write(key,out);return out;
};
ac.__v047Zones=ac.__v048TagRows;

ac.__v048SelectedTag=function(kind,cls){
    var a=ac.__v048TagRows(cls),k=kind==='video'?'acfun_native_zone_video':'acfun_native_zone_anime',sel=String(getMyVar(k,'')||'');
    for(var i=0;i<a.length;i++)if(String(a[i].id)===sel)return a[i];
    return null;
};
ac.__v047Zone=ac.__v048SelectedTag;

ac.__v048ListByTag=function(page,kind,cls,tag){
    var size=Number(getItem('acfun_page_size','8'))||8,sort=Number(ac.__v047Sort()),id=String(cls.id),cid=/^\d+$/.test(id)?Number(id):id;
    if(tag.mode==='zone'){
        var zl=ac.__v047ReqList('video/queryVideoByZone',{page:page,pageNum:page,pageSize:size,zoneId:/^\d+$/.test(String(tag.id))?Number(tag.id):tag.id,classifyId:cid,sortType:sort},'compat-zone|'+kind+'|'+id+'|'+tag.id+'|'+sort+'|'+page);
        if(zl.length)return zl;
    }
    var name=String(tag.name||''),value=String(tag.value||tag.id||name),tries=[
        {tagsTitle:value,tagTitle:value,videoTagValue:value,classifyId:cid,videoTypeId:cid,page:page,pageNum:page,pageSize:size,limit:size,sortType:sort,restricted:0},
        {tagsTitle:name,tagTitle:name,videoTagName:name,videoTagValue:value,classifyId:cid,videoTypeId:cid,page:page,pageNum:page,pageSize:size,limit:size,sortType:sort,restricted:0},
        {tagsTitle:name,classifyId:cid,page:page,pageNum:page,pageSize:size,limit:size,sortType:sort,restricted:0}
    ];
    for(var i=0;i<tries.length;i++){
        var l=ac.__v047ReqList('video/tagTitleList',tries[i],'apk197-tag|'+kind+'|'+id+'|'+value+'|'+name+'|'+i+'|'+sort+'|'+page);
        if(l.length)return l;
    }
    // Older API family fallback only.
    var q=ac.__v047ReqList('video/queryVideoByTag',{page:page,pageNum:page,pageSize:size,tagTitle:name,tagsTitle:name,classifyId:cid,videoTypeId:cid,sortType:sort},'compat-tag|'+kind+'|'+id+'|'+name+'|'+sort+'|'+page);
    return q;
};

ac.__v047CatalogList=function(page,kind){
    page=Number(page||1);var cls=ac.__v047Class(kind);if(!cls)return [];
    var tag=ac.__v048SelectedTag(kind,cls),size=Number(getItem('acfun_page_size','8'))||8,sort=Number(ac.__v047Sort()),id=String(cls.id),cid=/^\d+$/.test(id)?Number(id):id;
    if(tag)return ac.__v048ListByTag(page,kind,cls,tag);
    return ac.__v047ReqList('video/getByClassify',{classifyId:cid,page:page,pageNum:page,pageSize:size,limit:size,sortType:sort,restricted:0},'class048|'+kind+'|'+id+'|'+sort+'|'+page);
};

// Current APP screenshot presents the short-video surface as 发现 / 推荐.
// Keep both visible while retaining video/list as the APK-confirmed feed endpoint.
ac.__v047ShortTabs=[{name:'发现',value:'4'},{name:'推荐',value:'3'}];
if(!getMyVar('acfun_short_load_type',''))putMyVar('acfun_short_load_type','3');

// Diagnostic breadcrumbs for real-device feedback without exposing internal tests in UI.
try{setItem('acfun_taxonomy_runtime','0.4.8 apk197: station/stations + classTypeList + getTagsZ/tagTitleList + comics + video/list short');}catch(e){}
})();


/* module: release-repair (apps/video/acfun/acfun_fix_v049.js) */
// ACFun v0.4.9 - release-chain repair marker
(function(){
if(typeof ac!=='object')throw new Error('ACFun core missing');
ac.build='2026.08.21-v0.4.9';
ac.runtimeMode='release-repair-049';
try{setItem('acfun_release_chain','0.4.9-build149-path-fixed');}catch(e){}
})();


if(typeof ac==="undefined")throw new Error("本地模块未导出: ac");return (typeof ac.module==="function")?ac.module():ac;

})()
