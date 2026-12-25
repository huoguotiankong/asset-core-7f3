// PinkSnake (pinksnake) · Local-First Hiker View Mini-App · Pure Rhino ES5
// Version: 1.0.0-test.1 (Build 10001)
(function () {
  var VERSION = '1.0.0-test.1';
  var BUILD = 10001;
  var APP_NAME = '粉蛇短视频';
  var DEFAULT_BASE = 'https://pinksnake.cc';
  var EMPTY = 'hiker://empty';
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';
  // Semicolon-free Chrome UA used for inline Hiker video playback headers
  var PLAY_UA = 'Mozilla/5.0 (Linux Android 14) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36';
  var ICONS = {"logo":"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","discover":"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","category":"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","fav":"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","history":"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","settings":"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","play":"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","shuffle":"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","web":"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"};
  var _iconCache = {};

  // Brand Palette (from pinksnake.cc common.css)
  var CORAL = '#FF5D75';
  var CORAL_DEEP = '#E11D48';
  var BLUSH = '#FFF1F3';
  var INK = '#101114';
  var MUTED = '#64748B';
  var PILL_BG = '#F4F4F6';
  var WHITE = '#FFFFFF';
  var DANGER = '#DC2626';

  // Storage keys
  var K_BASE = 'pinksnake.base';
  var K_FAV = 'pinksnake.fav';
  var K_HIST = 'pinksnake.hist';
  var K_SEARCH_HIST = 'pinksnake.searchHist';
  var K_LAYOUT = 'pinksnake.layout';
  var K_FEED_MODE = 'pinksnake.feedMode';
  var K_CATS = 'pinksnake.cats';

  var MAX_LIST = 200;
  var MAX_SEARCH_HIST = 20;

  var UNSAFE_RE = /(萝莉|幼齿|幼女|未成年|少女破处|迷奸|强奸|强暴|性侵|下药|侵犯|人兽|兽交|恋童|儿童|偷拍|针孔|换脸|裸贷|乱伦|近亲|十几岁|青少年|고등학생|중학생|초등학생|미성년|여고생|女子高生|中学生|小学生|ロリ|近親|\b(?:rape|raped|rapist|schoolgirls?|school-girls?|school-uniform|teen|teens|teenage|teenager|underage|minor|loli|shota|csam|incest|abuse|abused|voyeur|upskirt|molest|molester|drugged|sleep-sex|sleeping)\b)/i;

  var HOT_KEYWORDS = ['黑丝', '制服', '主播', 'AI短剧', '剧情', '自拍', '御姐', '旗袍'];
  var CIRCLED_NUMS = ['', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

  // --- Basic String & Safety Helpers (Pure ES5) ---
  function trim(s) {
    return String(s == null ? '' : s).replace(/^\s+|\s+$/g, '');
  }

  function safeEncode(s) {
    return encodeURIComponent(String(s == null ? '' : s)).replace(/'/g, '%27');
  }

  function safeDecode(s) {
    var raw = String(s == null ? '' : s);
    try { return decodeURIComponent(raw); } catch (e) { return raw; }
  }

  function indexOfStr(hay, needle) {
    return String(hay == null ? '' : hay).indexOf(String(needle == null ? '' : needle));
  }

  function isSafeLabel(str) {
    var s = trim(str);
    if (!s) return false;
    return !UNSAFE_RE.test(s);
  }

  function cap(s, re) {
    var m = re.exec(String(s == null ? '' : s));
    return m ? (m[1] || '') : '';
  }

  function normalizeOrigin(raw) {
    var s = trim(raw);
    if (!s) return '';
    var m = /^(?:https?:\/\/)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})(?:\/.*)?$/i.exec(s);
    if (!m || m[1].length > 253) return '';
    if (/(?:^|\.)(?:localhost|local|internal|lan|home|arpa|invalid)$/i.test(m[1])) return '';
    return 'https://' + m[1].toLowerCase();
  }

  function getBase() {
    return normalizeOrigin(safeGetItem(K_BASE, '')) || DEFAULT_BASE;
  }

  function getLayout() {
    var v = safeGetItem(K_LAYOUT, 'movie_2');
    return v === 'movie_3' ? 'movie_3' : 'movie_2';
  }

  function getDefaultFeedMode() {
    var v = safeGetItem(K_FEED_MODE, 'random');
    return v === 'latest' ? 'latest' : 'random';
  }

  function resolveUrl(raw, baseUrl) {
    var u = trim(raw);
    if (!u) return '';
    var b = baseUrl || getBase();
    if (indexOfStr(u, '//') === 0) return 'https:' + u;
    if (/^https?:\/\//i.test(u)) return u;
    var origin = cap(b, /^(https?:\/\/[^/]+)/i) || getBase();
    if (u.charAt(0) === '/') return origin + u;
    var dir = b.split('?')[0].replace(/[^/]+$/, '');
    return dir + u;
  }

  function safePic(imgUrl) {
    var u = trim(imgUrl);
    if (!u || !/^https?:\/\//i.test(u)) return '';
    return u;
  }

  // --- Safe Hiker Storage Wrappers ---
  function safeGetItem(k, def) {
    try { return getItem(k, def); } catch (e) { return def; }
  }
  function safeSetItem(k, v) {
    try { setItem(k, String(v)); } catch (e) {}
  }
  function safeGetMyVar(k, def) {
    try { return getMyVar(k, def); } catch (e) { return def; }
  }
  function safePutMyVar(k, v) {
    try { putMyVar(k, String(v)); } catch (e) {}
  }
  function readJson(k, fallback) {
    var raw = safeGetItem(k, '');
    if (!raw) return fallback;
    try {
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }
  function writeJson(k, val) {
    try { safeSetItem(k, JSON.stringify(val)); } catch (e) {}
  }

  function getList(key) {
    var arr = readJson(key, []);
    return arr && arr.length ? arr : [];
  }

  function hasItem(key, id) {
    var arr = getList(key);
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && String(arr[i].id) === String(id)) return true;
    }
    return false;
  }

  function upsertItem(key, item, maxLen) {
    var arr = getList(key);
    var next = [item];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && String(arr[i].id) !== String(item.id)) {
        next.push(arr[i]);
      }
      if (next.length >= (maxLen || MAX_LIST)) break;
    }
    writeJson(key, next);
  }

  function removeItemById(key, id) {
    var arr = getList(key);
    var next = [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && String(arr[i].id) !== String(id)) next.push(arr[i]);
    }
    writeJson(key, next);
  }

  function pushSearchHist(kw) {
    var q = trim(kw);
    if (!q || !isSafeLabel(q)) return;
    var arr = getList(K_SEARCH_HIST);
    var next = [q];
    for (var i = 0; i < arr.length; i++) {
      if (typeof arr[i] === 'string' && arr[i] !== q) next.push(arr[i]);
      if (next.length >= MAX_SEARCH_HIST) break;
    }
    writeJson(K_SEARCH_HIST, next);
  }

  // --- Disk-Cached Icon Loader (file:// PNG) ---
  function b64DecodeBytes(str) {
    var cleanStr = String(str || '').replace(/\s+/g, '');
    try {
      if (typeof Packages !== 'undefined' && Packages.android && Packages.android.util && Packages.android.util.Base64) {
        return Packages.android.util.Base64.decode(cleanStr, 0);
      }
    } catch (e1) {}
    return Packages.java.util.Base64.getDecoder().decode(cleanStr);
  }

  function getIcon(name) {
    if (!ICONS || !ICONS[name]) return '';
    if (_iconCache[name]) return _iconCache[name];
    try {
      if (typeof getPath !== 'function') return '';
      var p = String(getPath('hiker://files/tiankong/PinkSnake/icons/' + name + '-' + BUILD + '.png')).replace(/^file:\/\//, '');
      if (p.charAt(0) !== '/') return '';
      var file = new Packages.java.io.File(p);
      var bytes = b64DecodeBytes(ICONS[name]);
      if (!file.exists() || Number(file.length()) !== bytes.length) {
        var parent = file.getParentFile();
        if (parent && parent.mkdirs) parent.mkdirs();
        var stream = new Packages.java.io.FileOutputStream(file);
        try { stream.write(bytes); } finally { stream.close(); }
      }
      var uri = 'file://' + p;
      _iconCache[name] = uri;
      return uri;
    } catch (e) {
      return '';
    }
  }

  // --- Host Params (NEVER shadow global getParam) ---
  function getParamSafe(key, def) {
    try {
      if (typeof getParam === 'function') {
        var v = getParam(key);
        if (v != null && String(v) !== '') return safeDecode(String(v));
      }
    } catch (e0) {}
    try {
      if (typeof MY_PARAMS !== 'undefined' && MY_PARAMS && MY_PARAMS[key] != null && String(MY_PARAMS[key]) !== '') {
        return String(MY_PARAMS[key]);
      }
    } catch (e) {}
    try {
      var u = typeof MY_URL !== 'undefined' ? String(MY_URL || '') : '';
      var qIdx = u.indexOf('?');
      if (qIdx >= 0) {
        var qs = u.slice(qIdx + 1).split('#')[0].split('&');
        for (var i = 0; i < qs.length; i++) {
          var eq = qs[i].indexOf('=');
          if (eq > 0 && safeDecode(qs[i].slice(0, eq)) === key) {
            return safeDecode(qs[i].slice(eq + 1));
          }
        }
      }
    } catch (e2) {}
    return def == null ? '' : String(def);
  }

  function getPageNum() {
    var p = 1;
    try {
      if (typeof MY_PAGE !== 'undefined' && Number(MY_PAGE) > 0) p = Number(MY_PAGE);
    } catch (e) {}
    if (!p || p < 1) {
      var qp = Number(getParamSafe('page', '1'));
      if (qp > 0) p = qp;
    }
    return p < 1 ? 1 : Math.floor(p);
  }

  function routeUrl(route, params, paginated) {
    var qs = [];
    if (params) {
      for (var k in params) {
        if (Object.prototype.hasOwnProperty.call(params, k) && params[k] != null && params[k] !== '') {
          qs.push(safeEncode(k) + '=' + safeEncode(params[k]));
        }
      }
    }
    if (paginated) qs.push('page=fypage');
    qs.push('rule=');
    qs.push('simple=true');
    return 'hiker://page/' + route + '?' + qs.join('&');
  }

  function lazyAct(actionName, payload) {
    var encoded = safeEncode(JSON.stringify(payload || {}));
    return $(EMPTY).lazyRule(function (act, raw) {
      var core = $.require('ruleRepoCore');
      return core.act(act, JSON.parse(decodeURIComponent(raw)));
    }, actionName, encoded);
  }

  function longClickAct(actionName, payload) {
    var encoded = safeEncode(JSON.stringify(payload || {}));
    return $.toString(function (act, raw) {
      try {
        var core = $.require('ruleRepoCore');
        return core.act(act, JSON.parse(decodeURIComponent(raw)));
      } catch (e) {
        return 'toast://操作失败，请重试';
      }
    }, actionName, encoded);
  }

  // --- API Client & Normalization (exported in _internal) ---
  function buildApiUrl(opts) {
    var o = opts || {};
    var pg = o.page && o.page > 0 ? Math.floor(o.page) : 1;
    var qs = ['page=' + pg];
    if (o.random) {
      qs.push('random=1');
      if (o.shuffle) qs.push('shuffle=' + safeEncode(o.shuffle));
    }
    if (o.category) qs.push('category=' + safeEncode(o.category));
    if (o.q) qs.push('q=' + safeEncode(trim(o.q)));
    return getBase() + '/api/videos?' + qs.join('&');
  }

  function normalizeCategories(rawCats) {
    if (!rawCats || !rawCats.length) return [];
    var seenId = {};
    var nameCount = {};
    var out = [];
    for (var i = 0; i < rawCats.length; i++) {
      var c = rawCats[i];
      if (!c) continue;
      var id = trim(c.id || '');
      var baseName = trim(c.name || '');
      if (!id || !baseName || seenId[id] || !isSafeLabel(baseName)) continue;
      seenId[id] = true;
      var count = (nameCount[baseName] || 0) + 1;
      nameCount[baseName] = count;
      var suffix = count === 1 ? '' : (CIRCLED_NUMS[count - 1] || ('-' + count));
      out.push({
        id: id,
        rawName: baseName,
        name: baseName + suffix
      });
    }
    return out;
  }

  function normalizeItems(rawItems) {
    if (!rawItems || !rawItems.length) return [];
    var base = getBase();
    var seenId = {};
    var out = [];
    for (var i = 0; i < rawItems.length; i++) {
      var it = rawItems[i];
      if (!it) continue;
      var id = trim(it.id || '');
      var title = trim(it.title || '');
      var src = trim(it.src || '');
      var category = trim(it.category || '');
      if (!id || seenId[id] || !title || !/^https?:\/\//i.test(src)) continue;
      if (!isSafeLabel(title) || (category && !isSafeLabel(category))) continue;

      var eps = [];
      if (it.episodes && it.episodes.length) {
        for (var e = 0; e < it.episodes.length; e++) {
          var ep = it.episodes[e];
          if (!ep) continue;
          var epSrc = trim(ep.src || '');
          if (!/^https?:\/\//i.test(epSrc)) continue;
          eps.push({
            title: trim(ep.title || '') || ('第' + (eps.length + 1) + '集'),
            src: epSrc,
            kind: trim(ep.kind || it.kind || 'hls')
          });
        }
      }

      var poster = resolveUrl(it.poster || '', base);
      var kind = trim(it.kind || (/\.m3u8/i.test(src) ? 'hls' : 'mp4'));
      var descParts = [];
      if (category) descParts.push(category);
      descParts.push(eps.length > 1 ? ('共' + eps.length + '集 · 点击即播') : '点击即播');

      seenId[id] = true;
      out.push({
        id: id,
        title: title,
        img: safePic(poster),
        src: src,
        kind: kind,
        categoryId: trim(it.categoryId || ''),
        category: category,
        episodes: eps,
        desc: descParts.join(' · ')
      });
    }
    return out;
  }

  function fetchVideosApi(opts) {
    var o = opts || {};
    var url = buildApiUrl(o);
    var res = fetch(url, {
      headers: {
        'User-Agent': UA,
        'Referer': getBase() + '/watch.html',
        'Accept': 'application/json'
      },
      timeout: 15000
    });
    var text = String(res == null ? '' : res);
    if (!text || /Just a moment|Attention Required|challenges\.cloudflare/i.test(text.slice(0, 1500))) {
      throw new Error('接口加载受阻或网络异常');
    }
    var data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      throw new Error('接口返回格式异常');
    }
    if (!data || typeof data !== 'object') {
      throw new Error('接口返回为空');
    }
    // If shuffle round expired on page > 1, API returns error/status message
    if (data.error && o.random && o.shuffle && o.page > 1) {
      return { expired: true, items: [], categories: [], hasMore: false, shuffle: '' };
    }
    if (data.error) {
      throw new Error(String(data.error));
    }
    var cats = normalizeCategories(data.categories || []);
    if (cats.length > 0) writeJson(K_CATS, cats);
    return {
      expired: false,
      items: normalizeItems(data.items || []),
      categories: cats,
      hasMore: !!data.hasMore,
      shuffle: trim(data.shuffle || '')
    };
  }

  function getCachedCategories() {
    var arr = readJson(K_CATS, []);
    return arr && arr.length ? arr : [];
  }

  // --- Direct Highest-Quality Playback Engine ---
  function pickHighestHlsVariant(masterUrl, masterText) {
    var text = String(masterText || '');
    if (!text || indexOfStr(text, '#EXT-X-STREAM-INF') < 0) return masterUrl;
    // Preserve master.m3u8 if separate audio track is declared
    if (/#EXT-X-MEDIA:[^\r\n]*TYPE=AUDIO/i.test(text)) return masterUrl;

    var rawLines = text.split(/\r?\n/);
    var lines = [];
    for (var r = 0; r < rawLines.length; r++) {
      var t = trim(rawLines[r]);
      if (t) lines.push(t);
    }
    var bestUrl = '';
    var bestScore = -1;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (indexOfStr(line, '#EXT-X-STREAM-INF:') !== 0) continue;
      var next = i + 1 < lines.length ? lines[i + 1] : '';
      if (!next || next.charAt(0) === '#') continue;
      var resM = /RESOLUTION=(\d+)x(\d+)/i.exec(line);
      var bwM = /BANDWIDTH=(\d+)/i.exec(line);
      var height = resM ? (parseInt(resM[2], 10) || 0) : 0;
      var bw = bwM ? (parseInt(bwM[1], 10) || 0) : 0;
      var score = height * 1000000000 + bw;
      if (score > bestScore) {
        bestScore = score;
        bestUrl = resolveUrl(next, masterUrl);
      }
    }
    return bestUrl || masterUrl;
  }

  function formatDirectPlayUrl(url, refererBase) {
    var cleanUrl = trim(url).replace(/#isVideo=true#[\s\S]*$/i, '');
    if (!cleanUrl) return '';
    var safeBase = trim(refererBase || getBase()).replace(/\/+$/, '');
    if (!/^https?:\/\//i.test(safeBase)) safeBase = getBase();
    return cleanUrl + ';{Referer@' + safeBase + '/&&User-Agent@' + PLAY_UA + '}#isVideo=true#';
  }

  function resolveDirectPlay(payload) {
    var p = payload || {};
    var src = trim(p.src || '');
    if (!src || !/^https?:\/\//i.test(src)) {
      return 'toast://无效的视频播放地址';
    }
    if (p.id && p.title) {
      upsertItem(K_HIST, {
        id: trim(p.id),
        title: trim(p.title),
        img: safePic(p.img || ''),
        src: src,
        kind: trim(p.kind || 'hls'),
        category: trim(p.category || ''),
        desc: trim(p.category || '') ? (trim(p.category) + ' · 点击即播') : '点击即播',
        at: Date.now()
      }, MAX_LIST);
    }

    var bestUrl = src;
    var kind = trim(p.kind || '').toLowerCase();
    if (kind === 'hls' || /\.m3u8(\?|$)/i.test(src)) {
      try {
        var playlist = String(fetch(src, {
          headers: {
            'User-Agent': PLAY_UA,
            'Referer': getBase() + '/'
          },
          timeout: 8000
        }) || '');
        if (playlist) bestUrl = pickHighestHlsVariant(src, playlist);
      } catch (e) {}
    }
    return formatDirectPlayUrl(bestUrl, getBase());
  }

  // --- UI Helpers ---
  function renderHeaderBanner(out, subtitleText) {
    var logoUri = getIcon('logo');
    if (logoUri) {
      out.push({
        title: APP_NAME + ' · 点击直接播放',
        desc: subtitleText,
        img: logoUri,
        col_type: 'icon_1_left_pic',
        url: routeUrl('settings', {}, false),
        extra: { lineVisible: false }
      });
    } else {
      out.push({
        title: APP_NAME + ' · 点击直接播放',
        desc: subtitleText,
        col_type: 'text_1',
        url: routeUrl('settings', {}, false),
        extra: { lineVisible: false }
      });
    }
  }

  function renderVideoCards(out, items, layout) {
    var col = layout || getLayout();
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var hasMultiEp = it.episodes && it.episodes.length > 1;
      if (hasMultiEp) {
        safePutMyVar('pinksnake.eps.' + it.id, JSON.stringify({
          id: it.id,
          title: it.title,
          img: it.img || '',
          category: it.category || '',
          episodes: it.episodes
        }));
      }
      var snap = {
        id: it.id,
        title: it.title,
        img: it.img || '',
        src: it.src,
        kind: it.kind || 'hls',
        category: it.category || '',
        desc: it.desc || '点击即播'
      };
      var isFav = hasItem(K_FAV, it.id);
      var actions = [
        {
          title: isFav ? '💔 取消收藏' : '❤️ 收藏视频',
          js: longClickAct('toggleFav', { item: snap })
        }
      ];
      if (hasMultiEp) {
        actions.push({
          title: '📺 选集播放（共 ' + it.episodes.length + ' 集）',
          js: "hiker://page/episodes?id=" + safeEncode(it.id) + "&title=" + safeEncode(it.title) + "&rule=&simple=true"
        });
      }
      actions.push({
        title: '📋 复制播放链接',
        js: 'copy://' + it.src
      });

      out.push({
        title: it.title,
        desc: it.desc || '点击即播',
        img: safePic(it.img),
        col_type: col,
        url: lazyAct('play', snap),
        extra: {
          lineVisible: false,
          longClick: actions
        }
      });
    }
  }

  // --- Page Handlers ---
  function home() {
    var page = getPageNum();
    var mode = safeGetMyVar('pinksnake.homeMode', getDefaultFeedMode());
    if (mode !== 'random' && mode !== 'latest') mode = 'random';
    var activeCat = trim(safeGetMyVar('pinksnake.homeCat', ''));
    var shuffleTok = page === 1 ? '' : trim(safeGetMyVar('pinksnake.homeShuffle', ''));

    var d = [];
    var layout = getLayout();

    if (page === 1) {
      renderHeaderBanner(d, '长按卡片可收藏或选集 · 高清 HLS 直连');

      d.push({
        title: '搜索',
        desc: '搜索视频标题或关键词...',
        col_type: 'input',
        url: $(EMPTY).lazyRule(function () {
          var q = String(input || '').replace(/^\s+|\s+$/g, '');
          if (!q) return 'toast://请输入搜索关键词';
          return 'hiker://page/search?kw=' + encodeURIComponent(q) + '&page=fypage&rule=&simple=true';
        })
      });

      var dock = [
        {
          title: '随机推荐',
          icon: 'discover',
          url: $(EMPTY).lazyRule(function () {
            putMyVar('pinksnake.homeMode', 'random');
            putMyVar('pinksnake.homeCat', '');
            putMyVar('pinksnake.homeShuffle', '');
            refreshPage(false);
            return 'hiker://empty';
          })
        },
        { title: '全部分类', icon: 'category', url: routeUrl('browse', {}, false) },
        { title: '我的收藏', icon: 'fav', url: routeUrl('space', { tab: 'fav' }, false) },
        { title: '观看历史', icon: 'history', url: routeUrl('space', { tab: 'hist' }, false) },
        { title: '设置', icon: 'settings', url: routeUrl('settings', {}, false) }
      ];
      for (var di = 0; di < dock.length; di++) {
        d.push({
          title: dock[di].title,
          img: getIcon(dock[di].icon),
          col_type: 'icon_5',
          url: dock[di].url,
          extra: { lineVisible: false }
        });
      }

      var modePills = [
        { key: 'random', label: '🎲 随机推荐' },
        { key: 'latest', label: '🕒 最新更新' }
      ];
      for (var m = 0; m < modePills.length; m++) {
        var mp = modePills[m];
        var mSel = mp.key === mode;
        d.push({
          title: mSel ? ('● ' + mp.label) : mp.label,
          col_type: 'scroll_button',
          url: $(EMPTY).lazyRule(function (nextMode) {
            putMyVar('pinksnake.homeMode', nextMode);
            putMyVar('pinksnake.homeShuffle', '');
            refreshPage(false);
            return 'hiker://empty';
          }, mp.key),
          extra: {
            backgroundColor: mSel ? CORAL : PILL_BG,
            textColor: mSel ? WHITE : INK
          }
        });
      }
      d.push({
        title: '↻ 换一批',
        col_type: 'scroll_button',
        url: $(EMPTY).lazyRule(function () {
          putMyVar('pinksnake.homeMode', 'random');
          putMyVar('pinksnake.homeShuffle', '');
          refreshPage(false);
          return 'toast://已刷新推荐';
        }),
        extra: { backgroundColor: BLUSH, textColor: CORAL_DEEP }
      });
    }

    try {
      var res = fetchVideosApi({
        page: page,
        random: mode === 'random',
        shuffle: shuffleTok,
        category: activeCat
      });
      if (res.expired) {
        safePutMyVar('pinksnake.homeShuffle', '');
        d.push({ title: '推荐列表已更新，下拉或点击刷新重新加载', col_type: 'text_center_1', url: EMPTY });
        setResult(d);
        return;
      }
      if (res.shuffle) safePutMyVar('pinksnake.homeShuffle', res.shuffle);

      if (page === 1) {
        var cats = res.categories.length ? res.categories : getCachedCategories();
        if (cats.length > 0) {
          d.push({
            title: !activeCat ? '● 全部' : '全部',
            col_type: 'scroll_button',
            url: $(EMPTY).lazyRule(function () {
              putMyVar('pinksnake.homeCat', '');
              putMyVar('pinksnake.homeShuffle', '');
              refreshPage(false);
              return 'hiker://empty';
            }),
            extra: {
              backgroundColor: !activeCat ? CORAL_DEEP : PILL_BG,
              textColor: !activeCat ? WHITE : INK
            }
          });
          for (var c = 0; c < cats.length; c++) {
            var cat = cats[c];
            var cSel = activeCat === cat.id;
            d.push({
              title: cSel ? ('● ' + cat.name) : cat.name,
              col_type: 'scroll_button',
              url: $(EMPTY).lazyRule(function (cid) {
                putMyVar('pinksnake.homeCat', cid);
                putMyVar('pinksnake.homeShuffle', '');
                refreshPage(false);
                return 'hiker://empty';
              }, cat.id),
              extra: {
                backgroundColor: cSel ? CORAL_DEEP : PILL_BG,
                textColor: cSel ? WHITE : INK
              }
            });
          }
        }
        d.push({ col_type: 'line_blank' });
      }

      if (res.items.length === 0 && page === 1) {
        d.push({ title: '该分类暂无视频', desc: '请切换其他分类或点击「换一批」', col_type: 'text_center_1', url: EMPTY });
      } else {
        renderVideoCards(d, res.items, layout);
        if (res.items.length > 0 && !res.hasMore) {
          d.push({ title: '已加载全部内容', col_type: 'text_center_1', url: EMPTY });
        }
      }
    } catch (e) {
      d.push({
        title: '加载失败',
        desc: String(e && e.message || e) + '，可前往设置更换域名或点击重试',
        col_type: 'text_1',
        url: $(EMPTY).lazyRule(function () {
          refreshPage(false);
          return 'hiker://empty';
        })
      });
    }
    setResult(d);
  }

  function browse() {
    setPageTitle('全部分类');
    var d = [];
    var cats = getCachedCategories();
    if (!cats.length) {
      try {
        var res = fetchVideosApi({ page: 1, random: false });
        cats = res.categories || [];
      } catch (e) {
        d.push({ title: '分类加载失败', desc: String(e && e.message || e), col_type: 'text_center_1', url: EMPTY });
        setResult(d);
        return;
      }
    }
    d.push({
      title: '共 ' + cats.length + ' 个安全分类 · 点击进入直接播放',
      col_type: 'text_center_1',
      url: EMPTY,
      extra: { lineVisible: false }
    });
    for (var i = 0; i < cats.length; i++) {
      var cat = cats[i];
      d.push({
        title: cat.name,
        col_type: 'flex_button',
        url: routeUrl('listing', { category: cat.id, title: cat.name }, true),
        extra: { backgroundColor: BLUSH, textColor: CORAL_DEEP }
      });
    }
    if (cats.length === 0) {
      d.push({ title: '暂无可用分类', col_type: 'text_center_1', url: EMPTY });
    }
    setResult(d);
  }

  function listing() {
    var page = getPageNum();
    var category = trim(getParamSafe('category', ''));
    var title = getParamSafe('title', '分类视频');
    if (!category || !isSafeLabel(title)) {
      setResult([{ title: '该分类不可用或已被安全策略过滤', col_type: 'text_center_1', url: EMPTY }]);
      return;
    }
    setPageTitle(title);

    var mode = safeGetMyVar('pinksnake.listMode', getDefaultFeedMode());
    if (mode !== 'random' && mode !== 'latest') mode = 'random';
    var shuffleKey = 'pinksnake.listShuffle.' + category;
    var shuffleTok = page === 1 ? '' : trim(safeGetMyVar(shuffleKey, ''));

    var d = [];
    if (page === 1) {
      var modes = [
        { key: 'random', label: '🎲 随机排序' },
        { key: 'latest', label: '🕒 最新更新' }
      ];
      for (var i = 0; i < modes.length; i++) {
        var md = modes[i];
        var isSel = md.key === mode;
        d.push({
          title: isSel ? ('● ' + md.label) : md.label,
          col_type: 'scroll_button',
          url: $(EMPTY).lazyRule(function (nextMode, sKey) {
            putMyVar('pinksnake.listMode', nextMode);
            putMyVar(sKey, '');
            refreshPage(false);
            return 'hiker://empty';
          }, md.key, shuffleKey),
          extra: { backgroundColor: isSel ? CORAL : PILL_BG, textColor: isSel ? WHITE : INK }
        });
      }
      d.push({ col_type: 'line_blank' });
    }

    try {
      var res = fetchVideosApi({
        page: page,
        random: mode === 'random',
        shuffle: shuffleTok,
        category: category
      });
      if (res.expired) {
        safePutMyVar(shuffleKey, '');
        d.push({ title: '列表已刷新，请重新加载', col_type: 'text_center_1', url: EMPTY });
        setResult(d);
        return;
      }
      if (res.shuffle) safePutMyVar(shuffleKey, res.shuffle);
      if (res.items.length === 0 && page === 1) {
        d.push({ title: '该分类暂无视频', col_type: 'text_center_1', url: EMPTY });
      } else {
        renderVideoCards(d, res.items, getLayout());
        if (res.items.length > 0 && !res.hasMore) {
          d.push({ title: '已显示全部内容', col_type: 'text_center_1', url: EMPTY });
        }
      }
    } catch (e) {
      d.push({ title: '列表加载失败', desc: String(e && e.message || e), col_type: 'text_center_1', url: EMPTY });
    }
    setResult(d);
  }

  function episodes() {
    var id = trim(getParamSafe('id', ''));
    var rawTitle = getParamSafe('title', '选集播放');
    setPageTitle(rawTitle || '选集播放');
    var d = [];
    var cachedRaw = id ? safeGetMyVar('pinksnake.eps.' + id, '') : '';
    var info = null;
    if (cachedRaw) {
      try { info = JSON.parse(cachedRaw); } catch (e) {}
    }
    if (!info || !info.episodes || !info.episodes.length) {
      d.push({ title: '未找到选集信息', desc: '请返回列表重新长按该视频进入选集', col_type: 'text_center_1', url: EMPTY });
      setResult(d);
      return;
    }

    if (safePic(info.img)) {
      d.push({
        title: info.title || rawTitle,
        img: safePic(info.img),
        col_type: 'pic_1_full',
        url: lazyAct('play', {
          id: info.id,
          title: info.title,
          img: info.img,
          src: info.episodes[0].src,
          kind: info.episodes[0].kind || 'hls',
          category: info.category || ''
        }),
        extra: { lineVisible: false }
      });
    }

    var isFav = hasItem(K_FAV, info.id);
    d.push({
      title: info.title || rawTitle,
      desc: (info.category ? (info.category + ' · ') : '') + '共 ' + info.episodes.length + ' 集 · 点击任意分集直接播放',
      col_type: 'text_1',
      url: EMPTY,
      extra: { lineVisible: false }
    });
    d.push({
      title: isFav ? '💔 取消收藏' : '❤️ 收藏该作品',
      col_type: 'text_center_1',
      url: lazyAct('toggleFav', {
        item: {
          id: info.id,
          title: info.title,
          img: info.img || '',
          src: info.episodes[0].src,
          kind: info.episodes[0].kind || 'hls',
          category: info.category || '',
          desc: (info.category ? (info.category + ' · ') : '') + '共' + info.episodes.length + '集 · 点击即播'
        }
      }),
      extra: { backgroundColor: isFav ? PILL_BG : BLUSH, textColor: isFav ? INK : CORAL_DEEP }
    });
    d.push({ col_type: 'line_blank' });

    for (var i = 0; i < info.episodes.length; i++) {
      var ep = info.episodes[i];
      d.push({
        title: ep.title || ('第' + (i + 1) + '集'),
        col_type: 'flex_button',
        url: lazyAct('play', {
          id: info.id,
          title: (info.title || rawTitle) + ' · ' + (ep.title || ('第' + (i + 1) + '集')),
          img: info.img || '',
          src: ep.src,
          kind: ep.kind || 'hls',
          category: info.category || ''
        }),
        extra: { backgroundColor: PILL_BG, textColor: INK }
      });
    }
    setResult(d);
  }

  function search() {
    var page = getPageNum();
    var kw = trim(getParamSafe('kw', ''));
    setPageTitle(kw ? ('搜索: ' + kw) : '搜索视频');
    var d = [];

    if (page === 1) {
      d.push({
        title: '搜索',
        desc: kw ? ('当前关键词: ' + kw) : '输入标题或关键词搜索...',
        col_type: 'input',
        url: $(EMPTY).lazyRule(function () {
          var q = String(input || '').replace(/^\s+|\s+$/g, '');
          if (!q) return 'toast://请输入搜索关键词';
          return 'hiker://page/search?kw=' + encodeURIComponent(q) + '&page=fypage&rule=&simple=true';
        })
      });
    }

    if (!kw) {
      var hist = getList(K_SEARCH_HIST);
      if (hist.length > 0) {
        d.push({
          title: '搜索历史',
          desc: '点击清空',
          col_type: 'text_center_1',
          url: lazyAct('clearSearchHist', {}),
          extra: { lineVisible: false }
        });
        for (var h = 0; h < hist.length; h++) {
          d.push({
            title: hist[h],
            col_type: 'flex_button',
            url: routeUrl('search', { kw: hist[h] }, true),
            extra: { backgroundColor: PILL_BG, textColor: INK }
          });
        }
        d.push({ col_type: 'line_blank' });
      }
      d.push({ title: '热门搜索', col_type: 'text_1', url: EMPTY, extra: { lineVisible: false } });
      for (var k = 0; k < HOT_KEYWORDS.length; k++) {
        d.push({
          title: HOT_KEYWORDS[k],
          col_type: 'flex_button',
          url: routeUrl('search', { kw: HOT_KEYWORDS[k] }, true),
          extra: { backgroundColor: BLUSH, textColor: CORAL_DEEP }
        });
      }
      setResult(d);
      return;
    }

    if (!isSafeLabel(kw)) {
      d.push({ title: '该关键词已被安全策略过滤', col_type: 'text_center_1', url: EMPTY });
      setResult(d);
      return;
    }
    if (page === 1) pushSearchHist(kw);

    try {
      var res = fetchVideosApi({ page: page, random: false, q: kw });
      if (page === 1) {
        d.push({
          title: '「' + kw + '」第 ' + page + ' 页 · 本页 ' + res.items.length + ' 条',
          col_type: 'text_center_1',
          url: EMPTY,
          extra: { lineVisible: false }
        });
      }
      if (res.items.length === 0 && page === 1) {
        d.push({ title: '未找到相关视频', desc: '请尝试更换其他关键词', col_type: 'text_center_1', url: EMPTY });
      } else {
        renderVideoCards(d, res.items, getLayout());
        if (res.items.length > 0 && !res.hasMore) {
          d.push({ title: '已显示全部搜索结果', col_type: 'text_center_1', url: EMPTY });
        }
      }
    } catch (e) {
      d.push({ title: '搜索失败', desc: String(e && e.message || e), col_type: 'text_center_1', url: EMPTY });
    }
    setResult(d);
  }

  function space() {
    var initTab = getParamSafe('tab', 'fav');
    var activeTab = safeGetMyVar('pinksnake.spaceTab', initTab);
    if (activeTab !== 'fav' && activeTab !== 'hist') activeTab = 'fav';

    var map = {
      fav: { key: K_FAV, label: '收藏' },
      hist: { key: K_HIST, label: '历史' }
    };
    setPageTitle('我的' + map[activeTab].label);

    var d = [];
    var tabs = ['fav', 'hist'];
    for (var i = 0; i < tabs.length; i++) {
      var tk = tabs[i];
      var isSel = tk === activeTab;
      d.push({
        title: isSel ? ('● ' + map[tk].label) : map[tk].label,
        col_type: 'scroll_button',
        url: $(EMPTY).lazyRule(function (nextTab) {
          putMyVar('pinksnake.spaceTab', nextTab);
          refreshPage(false);
          return 'hiker://empty';
        }, tk),
        extra: { backgroundColor: isSel ? CORAL : PILL_BG, textColor: isSel ? WHITE : INK }
      });
    }
    var list = getList(map[activeTab].key);
    if (list.length > 0) {
      d.push({
        title: '清空' + map[activeTab].label,
        col_type: 'scroll_button',
        url: lazyAct('clearSpace', { tab: activeTab }),
        extra: { backgroundColor: '#FEE2E2', textColor: DANGER }
      });
    }
    d.push({ col_type: 'line_blank' });

    if (list.length === 0) {
      d.push({
        title: '暂无' + map[activeTab].label + '记录',
        desc: '点击视频直接播放记录历史，长按卡片可加入收藏',
        col_type: 'text_center_1',
        url: EMPTY
      });
    } else {
      renderVideoCards(d, list, getLayout());
    }
    setResult(d);
  }

  function settings() {
    setPageTitle('粉蛇短视频设置');
    var base = getBase();
    var layout = getLayout();
    var mode = getDefaultFeedMode();
    var d = [];

    renderHeaderBanner(d, '版本 ' + VERSION + ' (Build ' + BUILD + ')');
    d.push({ col_type: 'line_blank' });

    d.push({
      title: '当前站点域名',
      desc: base + '（在下方输入框修改自定义域名）',
      col_type: 'text_1',
      url: EMPTY,
      extra: { lineVisible: false }
    });
    d.push({
      title: '保存域名',
      desc: '如 https://pinksnake.cc（留空恢复默认）',
      col_type: 'input',
      url: $(EMPTY).lazyRule(function () {
        var core = $.require('ruleRepoCore');
        return core.act('saveBase', { base: String(input || '') });
      })
    });

    d.push({ col_type: 'line_blank' });
    d.push({
      title: '切换默认推荐模式',
      desc: '当前: ' + (mode === 'random' ? '🎲 随机推荐' : '🕒 最新更新'),
      col_type: 'text_1',
      url: lazyAct('toggleFeedMode', {})
    });
    d.push({
      title: '切换卡片排版',
      desc: '当前: ' + (layout === 'movie_3' ? '紧凑三列 (movie_3)' : '标准双列 (movie_2)'),
      col_type: 'text_1',
      url: lazyAct('toggleLayout', {})
    });
    d.push({
      title: '连通性诊断',
      desc: '测试访问 ' + base + '/api/status 与 /api/videos?page=1',
      col_type: 'text_1',
      url: lazyAct('diagnose', {})
    });
    d.push({
      title: '清空搜索历史',
      desc: '共 ' + getList(K_SEARCH_HIST).length + ' 条记录',
      col_type: 'text_1',
      url: lazyAct('clearSearchHist', {})
    });
    d.push({
      title: '恢复默认设置',
      desc: '重置域名、排序与排版偏好（保留收藏与历史）',
      col_type: 'text_1',
      url: lazyAct('resetSettings', {})
    });
    d.push({
      title: '打开粉蛇官网',
      desc: base + '/watch.html',
      col_type: 'text_1',
      url: 'web://' + base + '/watch.html'
    });

    setResult(d);
  }

  function act(action, payload) {
    var p = payload || {};
    if (action === 'play') {
      return resolveDirectPlay(p);
    }
    if (action === 'toggleFav') {
      var fi = p.item;
      if (!fi || !fi.id) return 'toast://参数无效';
      if (hasItem(K_FAV, fi.id)) {
        removeItemById(K_FAV, fi.id);
        refreshPage(false);
        return 'toast://已取消收藏';
      }
      upsertItem(K_FAV, fi, MAX_LIST);
      refreshPage(false);
      return 'toast://已加入收藏';
    }
    if (action === 'clearSpace') {
      var map = { fav: K_FAV, hist: K_HIST };
      var key = map[p.tab];
      if (!key) return 'toast://参数无效';
      writeJson(key, []);
      refreshPage(false);
      return 'toast://已清空';
    }
    if (action === 'clearSearchHist') {
      writeJson(K_SEARCH_HIST, []);
      refreshPage(false);
      return 'toast://搜索历史已清空';
    }
    if (action === 'toggleLayout') {
      var nextLayout = getLayout() === 'movie_3' ? 'movie_2' : 'movie_3';
      safeSetItem(K_LAYOUT, nextLayout);
      refreshPage(false);
      return 'toast://已切换为 ' + (nextLayout === 'movie_3' ? '紧凑三列' : '标准双列');
    }
    if (action === 'toggleFeedMode') {
      var nextMode = getDefaultFeedMode() === 'random' ? 'latest' : 'random';
      safeSetItem(K_FEED_MODE, nextMode);
      safePutMyVar('pinksnake.homeMode', nextMode);
      safePutMyVar('pinksnake.homeShuffle', '');
      refreshPage(false);
      return 'toast://默认模式已切换为 ' + (nextMode === 'random' ? '随机推荐' : '最新更新');
    }
    if (action === 'saveBase') {
      var raw = trim(p.base || '');
      if (!raw) {
        safeSetItem(K_BASE, '');
        refreshPage(false);
        return 'toast://已恢复默认域名 ' + DEFAULT_BASE;
      }
      var norm = normalizeOrigin(raw);
      if (!norm) return 'toast://域名格式无效，请输入如 https://pinksnake.cc';
      safeSetItem(K_BASE, norm);
      refreshPage(false);
      return 'toast://已保存域名: ' + norm;
    }
    if (action === 'resetSettings') {
      safeSetItem(K_BASE, '');
      safeSetItem(K_LAYOUT, 'movie_2');
      safeSetItem(K_FEED_MODE, 'random');
      safePutMyVar('pinksnake.homeMode', 'random');
      safePutMyVar('pinksnake.homeShuffle', '');
      refreshPage(false);
      return 'toast://已恢复默认设置（保留收藏与历史）';
    }
    if (action === 'diagnose') {
      var t0 = Date.now();
      try {
        var st = String(fetch(getBase() + '/api/status', {
          headers: { 'User-Agent': UA, 'Referer': getBase() + '/watch.html' },
          timeout: 10000
        }) || '');
        var res = fetchVideosApi({ page: 1, random: false });
        var ms = Date.now() - t0;
        var modeTxt = cap(st, /"mode"\s*:\s*"([^"]+)"/) || 'unknown';
        return 'toast://连通正常 · ' + ms + 'ms · mode=' + modeTxt + ' · ' + res.items.length + ' 条视频';
      } catch (e) {
        return 'toast://连通失败: ' + String(e && e.message || e);
      }
    }
    return 'toast://未知操作';
  }

  return {
    home: home,
    browse: browse,
    listing: listing,
    episodes: episodes,
    search: search,
    space: space,
    settings: settings,
    act: act,
    _internal: {
      VERSION: VERSION,
      BUILD: BUILD,
      isSafeLabel: isSafeLabel,
      normalizeOrigin: normalizeOrigin,
      buildApiUrl: buildApiUrl,
      normalizeCategories: normalizeCategories,
      normalizeItems: normalizeItems,
      pickHighestHlsVariant: pickHighestHlsVariant,
      formatDirectPlayUrl: formatDirectPlayUrl,
      resolveDirectPlay: resolveDirectPlay,
      getIcon: getIcon
    }
  };
})();
