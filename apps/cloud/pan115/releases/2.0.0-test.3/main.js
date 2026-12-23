(function(){

/* Tiankong 115.简 V2.0.0-test.2 (Build 2026122302) — Unified Local-First Runtime */
var __api = (function(){
  var module = { exports: {} };
  var __root = {};
  (function(){
/*!
 * 115driver.js（海阔视界 / Rhino 版）
 * JavaScript port of SheltonZhu 115driver (Go)
 *
 * 运行环境：海阔视界（Rhino）——作为模块页面被 $.require("115Api") 加载
 * - 纯 ES5 语法：var/function，无箭头函数、let/const、模板字符串
 * - 无 Promise / fetch / TextEncoder / BigInt / TypedArray 依赖
 * - 加密全部纯 JS 实现：AES-128、SHA1、MD5、HMAC-SHA1、CRC32、
 *   LZ4 块解压、P-224 ECDH（自实现大整数）、RSA-1024（m115 协议）
 * - HTTP 同步传输层，自动探测：
 *     1) Rhino Java 互操作 Packages.java.net.HttpURLConnection（海阔视界可用，支持二进制）
 *     2) 海阔 http.get / http.post（仅文本，作回退）
 *     3) 手动注入：new Pan115Client({ transport: fn })
 * - 所有客户端方法均为同步：成功返回结果，失败抛 Pan115Error
 *
 * 模块对应关系：
 *   pkg/crypto/m115   -> Pan115.m115   （下载/离线任务的 m115 加解密）
 *   pkg/crypto/ec115  -> Pan115.ec115  （上传 ECDH+AES+LZ4 协议）
 *   pkg/crypto/digest -> Pan115.hash   （SHA1/MD5/Digest）
 *   pkg/driver        -> Pan115.Pan115Client（全部云端操作）
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api; // Node 测试出口
  } else if (typeof $ !== "undefined") {
    $.exports = api; // 海阔视界模块出口
  }
  try { root.Pan115 = api; } catch (e) { }
})(this, function () {

  /* ================================================================
   * 常量（对应 pkg/driver/consts.go 与 api.go）
   * ================================================================ */
  var VERSION = '1.1.0-rhino';

  var UA = {
    Default: 'Mozilla/5.0',
    UA115Browser: 'Mozilla/5.0 115Browser/27.0.5.7',
    UA115Disk: 'Mozilla/5.0 115disk/30.1.0',
    UA115Desktop: 'Mozilla/5.0 115Desktop/2.0.3.6',
    IosApp: 'Mozilla/5.0; Darwin/10.0; UDown/30.1.0',
    OSS: 'aliyun-sdk-android/2.9.1',
    // 完整浏览器 UA —— 专给 webapi（网页接口）用。
    // 实测（2026-09）：115 的 WAF 会把 'Mozilla/5.0 115Browser/27.0.5.7' 这类
    // 「app 风格短 UA」在网页接口上直接 405（返回阿里云拦截页，不是 JSON），
    // 而完整浏览器 UA / 115disk / 甚至空 UA 都能正常返回。
    // 注意：UA115Browser 在 proapi 的下载/离线接口上是可用的，别去改它 ——
    // 这是「同一个站的不同入口对 UA 要求不同」，不是全局 UA 变了。
    UAChrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  };

  var APP_VER = '27.0.5.7';
  var MD5_SALT = 'Qclm8MGWUv59TnrR0XPg';

  var OSSEndpoint = 'cn-shenzhen.oss.aliyuncs.com';

  var KB = 1024, MB = 1024 * KB, GB = 1024 * MB;

  var API = {
    GetVersion: 'https://appversion.115.com/1/web/1.0/api/chrome',
    LoginCheck: 'https://passportapi.115.com/app/1.0/web/1.0/check/sso',
    UserInfo: 'https://my.115.com/?ct=ajax&ac=nav',
    StatusCheck: 'https://my.115.com/?ct=guide&ac=status',
    DirAdd: 'https://webapi.115.com/files/add',
    DirName2CID: 'https://webapi.115.com/files/getid',
    FileDelete: 'https://webapi.115.com/rb/delete',
    FileMove: 'https://webapi.115.com/files/move',
    FileCopy: 'https://webapi.115.com/files/copy',
    FileRename: 'https://webapi.115.com/files/batch_rename',
    FileIndexInfo: 'https://webapi.115.com/files/index_info',
    FileList: 'https://webapi.115.com/files',
    FileListNatsort: 'https://aps.115.com/natsort/files.php',
    FileStat: 'https://webapi.115.com/category/get',
    FileInfo: 'https://webapi.115.com/files/get_info',
    FileSearch: 'https://webapi.115.com/files/search',
    ShareSnap: 'https://115cdn.com/webapi/share/snap',
    DownloadGetUrl: 'https://proapi.115.com/app/chrome/downurl',
    DownloadShareDownurl: 'https://proapi.115.com/app/share/downurl',
    AndroidDownloadGetUrl: 'https://proapi.115.com/android/2.0/ufile/download',
    AddOfflineUrl: 'https://lixian.115.com/lixianssp/?ac=add_task_urls',
    DelOfflineUrl: 'https://lixian.115.com/lixian/?ct=lixian&ac=task_del',
    ListOfflineUrl: 'https://lixian.115.com/lixian/?ct=lixian&ac=task_lists',
    ClearOfflineUrl: 'https://lixian.115.com/lixian/?ct=lixian&ac=task_clear',
    UploadInfo: 'https://proapi.115.com/app/uploadinfo',
    GetUploadEndpoint: 'https://uplb.115.com/3.0/getuploadinfo.php',
    UploadInit: 'https://uplb.115.com/4.0/initupload.php',
    UploadOSSToken: 'https://uplb.115.com/3.0/gettoken.php',
    QrcodeToken: 'https://qrcodeapi.115.com/api/1.0/web/1.0/token',
    QrcodeStatus: 'https://qrcodeapi.115.com/get/status/',
    QrcodeLoginWithApp: 'https://passportapi.115.com/app/1.0/%s/1.0/login/qrcode',
    QrcodeImage: 'https://qrcodeapi.115.com/api/1.0/mac/1.0/qrcode?uid=%s',
    RecycleList: 'https://webapi.115.com/rb',
    RecycleClean: 'https://webapi.115.com/rb/clean',
    RecycleRevert: 'https://webapi.115.com/rb/revert'
  };

  var FileOrderByTime = 'user_ptime';
  var FileOrderByType = 'file_type';
  var FileOrderBySize = 'file_size';
  var FileOrderByName = 'file_name';
  var FileListLimit = 56;
  var MaxDirPageLimit = 1150;

  var LabelColors = ['#000000', '#FF4B30', '#F78C26', '#FFC032', '#43BA80', '#2670FC', '#8B69FE', '#CCCCCC'];
  var LabelColorMap = {};
  (function () {
    for (var i = 0; i < LabelColors.length; i++) LabelColorMap[LabelColors[i]] = i;
  })();

  var LoginApp = {
    Web: 'web', Android: 'android', Ios: 'ios', Tv: 'tv',
    AlipayMini: 'alipaymini', WechatMini: 'wechatmini', QAndroid: 'qandroid'
  };

  /* ================================================================
   * 基础工具（纯数组字节操作，兼容无 TypedArray 的旧 Rhino）
   * ================================================================ */
  function toInt(v, dflt) {
    if (v === undefined || v === null || v === '') return dflt || 0;
    var n = typeof v === 'number' ? v : parseInt(String(v), 10);
    return isNaN(n) ? (dflt || 0) : n;
  }

  function toNum(v, dflt) {
    if (v === undefined || v === null || v === '') return dflt || 0;
    var n = typeof v === 'number' ? v : parseFloat(String(v));
    return isNaN(n) ? (dflt || 0) : n;
  }

  function mkBytes(n) {
    var out = new Array(n);
    for (var i = 0; i < n; i++) out[i] = 0;
    return out;
  }

  function utf8Encode(str) {
    var out = [], i = 0;
    while (i < str.length) {
      var c = str.charCodeAt(i);
      if (c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length) {
        var c2 = str.charCodeAt(i + 1);
        if (c2 >= 0xDC00 && c2 <= 0xDFFF) {
          c = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
          i++;
        }
      }
      i++;
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }

  function utf8Decode(bytes) {
    var out = '', i = 0, buf = [];
    function flush() {
      if (buf.length) {
        out += String.fromCharCode.apply(null, buf.slice(0, 8192));
        buf = buf.slice(8192);
      }
    }
    while (i < bytes.length) {
      var b = bytes[i], cp;
      if (b < 0x80) { cp = b; i += 1; }
      else if (b < 0xe0) { cp = ((b & 31) << 6) | (bytes[i + 1] & 63); i += 2; }
      else if (b < 0xf0) { cp = ((b & 15) << 12) | ((bytes[i + 1] & 63) << 6) | (bytes[i + 2] & 63); i += 3; }
      else { cp = ((b & 7) << 18) | ((bytes[i + 1] & 63) << 12) | ((bytes[i + 2] & 63) << 6) | (bytes[i + 3] & 63); i += 4; }
      if (cp > 0xFFFF) {
        cp -= 0x10000;
        buf.push(0xD800 + (cp >> 10), 0xDC00 + (cp & 0x3FF));
      } else {
        buf.push(cp);
      }
      if (buf.length >= 8192) flush();
    }
    flush();
    return out;
  }

  var B64_ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  function b64Encode(bytes) {
    var out = '', i;
    for (i = 0; i + 2 < bytes.length; i += 3) {
      var n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
      out += B64_ALPHA[(n >> 18) & 63] + B64_ALPHA[(n >> 12) & 63] + B64_ALPHA[(n >> 6) & 63] + B64_ALPHA[n & 63];
    }
    var rem = bytes.length - i;
    if (rem === 1) {
      var n1 = bytes[i] << 16;
      out += B64_ALPHA[(n1 >> 18) & 63] + B64_ALPHA[(n1 >> 12) & 63] + '==';
    } else if (rem === 2) {
      var n2 = (bytes[i] << 16) | (bytes[i + 1] << 8);
      out += B64_ALPHA[(n2 >> 18) & 63] + B64_ALPHA[(n2 >> 12) & 63] + B64_ALPHA[(n2 >> 6) & 63] + '=';
    }
    return out;
  }

  var B64_REV = (function () {
    var m = {};
    for (var i = 0; i < B64_ALPHA.length; i++) m[B64_ALPHA.charAt(i)] = i;
    return m;
  })();

  function b64Decode(str) {
    str = String(str).replace(/[\s=]+/g, '');
    var out = [], buf = 0, bits = 0;
    for (var i = 0; i < str.length; i++) {
      var v = B64_REV[str.charAt(i)];
      if (v === undefined) throw new Error('bad base64 character: ' + str.charAt(i));
      buf = (buf << 6) | v;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out.push((buf >> bits) & 0xff);
      }
    }
    return out;
  }

  function bytesToHex(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += (bytes[i] >> 4).toString(16) + (bytes[i] & 15).toString(16);
    return out;
  }

  function concatBytes() {
    var total = 0, i;
    for (i = 0; i < arguments.length; i++) total += arguments[i].length;
    var out = mkBytes(total), off = 0;
    for (i = 0; i < arguments.length; i++) {
      for (var j = 0; j < arguments[i].length; j++) out[off + j] = arguments[i][j];
      off += arguments[i].length;
    }
    return out;
  }

  function sliceBytes(bytes, start, end) {
    if (start === undefined) start = 0;
    if (end === undefined) end = bytes.length;
    return bytes.slice(start, end);
  }

  function randomBytes(n) {
    try {
      if (typeof Packages !== 'undefined' && Packages.java && Packages.java.security && Packages.java.security.SecureRandom) {
        var rnd = randomBytes._rnd || (randomBytes._rnd = new Packages.java.security.SecureRandom());
        var jb = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, n);
        rnd.nextBytes(jb);
        var out = new Array(n);
        for (var i = 0; i < n; i++) out[i] = jb[i] & 0xff;
        return out;
      }
    } catch (e) { /* 回退到 Math.random */ }
    var out2 = new Array(n);
    for (var j = 0; j < n; j++) out2[j] = Math.floor(Math.random() * 256);
    return out2;
  }

  function nowSeconds() { return Math.floor(Date.now() / 1000); }
  function nowMilli() { return Date.now(); }

  // 与 Go http.TimeFormat 一致："Mon, 02 Jan 2006 15:04:05 GMT"
  var WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function rfc1123(date) {
    var d = date || new Date();
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return WEEK_DAYS[d.getUTCDay()] + ', ' + p2(d.getUTCDate()) + ' ' + MONTHS[d.getUTCMonth()] +
      ' ' + d.getUTCFullYear() + ' ' + p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes()) + ':' +
      p2(d.getUTCSeconds()) + ' GMT';
  }

  function extend(dst, src) {
    if (src) for (var k in src) if (Object.prototype.hasOwnProperty.call(src, k)) dst[k] = src[k];
    return dst;
  }

  function buildQuery(url, params) {
    if (!params) return url;
    var keys = Object.keys(params);
    if (!keys.length) return url;
    var parts = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (params[k] !== undefined && params[k] !== null) {
        parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(params[k])));
      }
    }
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + parts.join('&');
  }

  function formEncode(obj) {
    // 与 Go url.Values.Encode() 一致：按 key 排序
    var keys = Object.keys(obj).sort(), parts = [];
    for (var i = 0; i < keys.length; i++) {
      parts.push(encodeURIComponent(keys[i]) + '=' + encodeURIComponent(obj[keys[i]]));
    }
    return parts.join('&');
  }

  /* ================================================================
   * 错误处理（对应 pkg/driver/error.go）
   * ================================================================ */
  var ERR = {
    BadCookie: 'bad cookie',
    NotLogin: 'user not login',
    OfflineNoTimes: 'offline download quota has been used up, you can purchase a VIP experience or upgrade to VIP service to get more quota',
    OfflineInvalidLink: 'invalid download link',
    OfflineTaskExisted: 'offline task existed',
    OrderNotSupport: 'file order not supported',
    PasswordIncorrect: 'password incorrect',
    LoginTwoStepVerify: 'requires two-step verification',
    AccountNotBindMobile: 'account not binds mobile',
    CredentialInvalid: 'credential invalid',
    SessionExited: 'session exited',
    QrcodeExpired: 'qrcode expired',
    Unexpected: 'unexpected error',
    Exist: 'target already exists',
    NotExist: 'target does not exist',
    UploadTooLarge: 'upload reach the limit',
    UploadFailed: 'upload failed',
    DownloadEmpty: 'can not get download URL',
    DownloadFileNotExistOrHasDeleted: 'target file does not exist or has deleted',
    DownloadFileTooBig: 'target file is too big to download',
    CyclicCopy: 'cyclic copy',
    CyclicMove: 'cyclic move',
    WrongParams: 'wrong parameters',
    RepeatLogin: 'repeat login',
    FailedToLogin: 'failed to login',
    DoesLoggedOut: 'you have been kicked out by multi-device login management',
    PickCodeNotExist: 'pickcode does not exist',
    SharedInvalid: 'shared link invalid',
    SharedNotFound: 'shared link not found',
    PickCodeIsEmpty: 'empty pickcode',
    PickCodeIsNotExistOrHasDeleted: 'pickcode is not exist or has deleted',
    UploadSH1Invalid: 'userid/filesize/target/pickcode/ invalid',
    UploadSigInvalid: 'sig invalid'
  };

  var errMap = {
    99: ERR.NotLogin, 990001: ERR.NotLogin,
    10010: ERR.OfflineNoTimes, 10004: ERR.OfflineInvalidLink, 10008: ERR.OfflineTaskExisted,
    20004: ERR.Exist, 21003: ERR.Exist,
    20130827: ERR.OrderNotSupport, 50028: ERR.DownloadFileTooBig,
    70005: ERR.DownloadFileNotExistOrHasDeleted, 231011: ERR.DownloadFileNotExistOrHasDeleted,
    91002: ERR.CyclicCopy, 800006: ERR.CyclicMove,
    40101009: ERR.PasswordIncorrect, 40101010: ERR.LoginTwoStepVerify,
    40101017: ERR.FailedToLogin, 40100000: ERR.WrongParams,
    40101030: ERR.AccountNotBindMobile, 40101032: ERR.CredentialInvalid,
    40101033: ERR.RepeatLogin, 40101035: ERR.DoesLoggedOut,
    40101037: ERR.SessionExited, 40101038: ERR.RepeatLogin,
    40199002: ERR.QrcodeExpired,
    1001: ERR.WrongParams, 200900: ERR.WrongParams, 990002: ERR.WrongParams,
    4100009: ERR.SharedInvalid, 4100026: ERR.SharedNotFound,
    50003: ERR.PickCodeNotExist, 50001: ERR.PickCodeIsEmpty, 50015: ERR.PickCodeIsNotExistOrHasDeleted,
    402: ERR.UploadSH1Invalid, 400: ERR.UploadSigInvalid
  };

  function Pan115Error(message, code) {
    var e = new Error(message);
    e.name = 'Pan115Error';
    if (code !== undefined) e.code = code;
    return e;
  }

  function apiErrorString(jsonObj) {
    if (jsonObj && typeof jsonObj === 'object' && typeof jsonObj.error === 'string' && jsonObj.error) {
      return jsonObj.error;
    }
    return '';
  }

  function checkResp(result, kind, bodyText) {
    if (!result) {
      // 打上 nonJson 标记：调用方据此区分「响应根本不是 JSON」（风控页/登录页/网络异常，
      // 值得换个 UA 重试）和「是合法 JSON 的业务错误」（如提取码不对，重试没意义）。
      var nonJsonErr = Pan115Error('接口返回非 JSON（可能被风控或未登录）：' +
        String(bodyText || '').replace(/\s+/g, ' ').slice(0, 240));
      nonJsonErr.nonJson = true;
      throw nonJsonErr;
    }
    var msg = apiErrorString(result);
    if (msg) throw Pan115Error(msg);
    kind = kind || 'basic';
    if (kind === 'basic') {
      if (result.state === true) return result;
      var code = toInt(result.errno, 0) || toInt(result.errNo, 0);
      throw getErr(code, bodyText);
    }
    if (kind === 'login') {
      if (toInt(result.state, 0) === 0) return result;
      throw getErr(toInt(result.code, 0), bodyText);
    }
    if (kind === 'qrcode') {
      if (toInt(result.state, 0) === 1) return result;
      throw getErr(toInt(result.code, 0), bodyText);
    }
    if (kind === 'uploadInit') {
      var sc = toInt(result.statuscode, 0);
      if (sc === 0 || sc === 701) return result;
      throw getErr(sc, result.statusmsg || bodyText);
    }
    return result;
  }

  function getErr(code, respBody) {
    var base = errMap[code] || ERR.Unexpected;
    var msg = respBody ? base + ': ' + String(respBody).slice(0, 300) : base;
    return Pan115Error(msg, code);
  }

  /* ================================================================
   * 纯 JS 大整数（28-bit limb，有符号）—— 替代 ES2020 BigInt
   * 供 m115 RSA-1024 与 ec115 P-224 ECDH 使用
   * ================================================================ */
  var BIG = (function () {
    // 2^26 基：limb 乘积 < 2^52，确保双精度浮点精确（2^28 基会溢出 2^53 丢精度）
    var BASE = 67108864;             // 2^26
    var MASK = 0x3ffffff;
    var LIMB_BITS = 26;
    var POW2 = [];
    for (var pi = 0; pi < LIMB_BITS; pi++) POW2.push(Math.pow(2, pi));

    function norm(l) {
      var n = l.length;
      while (n > 0 && l[n - 1] === 0) n--;
      var out = [];
      for (var i = 0; i < n; i++) out.push(l[i]);
      return out;
    }

    function mk(limbs, sign) {
      return { l: norm(limbs), s: (norm(limbs).length === 0 ? 1 : sign) };
    }

    var ZERO = { l: [], s: 1 };
    var ONE = { l: [1], s: 1 };

    function isZero(a) { return a.l.length === 0; }

    function cmpMag(a, b) {
      if (a.l.length !== b.l.length) return a.l.length < b.l.length ? -1 : 1;
      for (var i = a.l.length - 1; i >= 0; i--) {
        if (a.l[i] !== b.l[i]) return a.l[i] < b.l[i] ? -1 : 1;
      }
      return 0;
    }

    function cmp(a, b) {
      if (a.s !== b.s) return a.s < b.s ? -1 : 1;
      var c = cmpMag(a, b);
      return a.s < 0 ? -c : c;
    }

    function addMag(a, b) {
      var n = Math.max(a.l.length, b.l.length);
      var out = new Array(n + 1), carry = 0;
      for (var i = 0; i < n; i++) {
        var v = (i < a.l.length ? a.l[i] : 0) + (i < b.l.length ? b.l[i] : 0) + carry;
        out[i] = v & MASK;
        carry = v >> LIMB_BITS;
      }
      out[n] = carry;
      return out;
    }

    // 要求 |a| >= |b|
    function subMag(a, b) {
      var out = new Array(a.l.length), borrow = 0;
      for (var i = 0; i < a.l.length; i++) {
        var v = a.l[i] - (i < b.l.length ? b.l[i] : 0) - borrow;
        if (v < 0) { v += BASE; borrow = 1; } else { borrow = 0; }
        out[i] = v;
      }
      return norm(out);
    }

    function add(a, b) {
      if (a.s === b.s) return mk(addMag(a, b), a.s);
      var c = cmpMag(a, b);
      if (c === 0) return ZERO;
      if (c > 0) return mk(subMag(a, b), a.s);
      return mk(subMag(b, a), b.s);
    }

    function sub(a, b) { return add(a, { l: b.l, s: -b.s }); }

    function mul(a, b) {
      if (isZero(a) || isZero(b)) return ZERO;
      var n = a.l.length, m = b.l.length;
      var out = new Array(n + m);
      for (var i = 0; i < n + m; i++) out[i] = 0;
      for (var i2 = 0; i2 < n; i2++) {
        var carry = 0, ai = a.l[i2];
        for (var j = 0; j < m; j++) {
          var v = out[i2 + j] + ai * b.l[j] + carry;
          out[i2 + j] = v & MASK;
          carry = Math.floor(v / BASE);
        }
        var k = i2 + m;
        while (carry > 0) {
          var v2 = out[k] + carry;
          out[k] = v2 & MASK;
          carry = Math.floor(v2 / BASE);
          k++;
        }
      }      return mk(out, a.s * b.s);
    }

    /* ---------- 多字长除法 ----------
     * 旧实现是「逐位试除」：1024 位被除数要跑 ~2048 轮，每轮再做一次 O(n) 的
     * 比较/相减，单次 divmod 约 8 万次 limb 运算。而 RSA modexp（指数 65537）
     * 每个 rsaEncrypt 就要做 19 次 modmul，每次都含一次 divmod —— 于是除法成为
     * 整个「视频链接解析慢」的绝对大头。
     * 换成 Knuth Algorithm D（归一化 + 双 limb 估商，每步消去 26 位）后，
     * 单次 divmod 降到约 2n² ≈ 3 千次运算；实测 modPowNum(exp=65537)
     * 6.24ms -> 0.248ms（25 倍），ECDH 的模逆同样受益。
     * 26 位基下所有中间量 < 2^52，双精度浮点仍能精确表示。
     */

    // 左移 s 位（0 <= s < LIMB_BITS）
    function shlBitsMag(L, s) {
      if (s === 0) return L.slice();
      var mul = POW2[s];
      var out = new Array(L.length + 1), carry = 0;
      for (var i = 0; i < L.length; i++) {
        var v = L[i] * mul + carry;
        out[i] = v & MASK;
        carry = Math.floor(v / BASE);
      }
      out[L.length] = carry;
      return out;
    }

    // 右移 s 位（0 <= s < LIMB_BITS）
    function shrBitsMag(L, s) {
      if (s === 0) return L.slice();
      var div = POW2[s];
      var out = new Array(L.length), carry = 0;
      for (var i = L.length - 1; i >= 0; i--) {
        var v = L[i] + carry * BASE;
        var qd = Math.floor(v / div);
        out[i] = qd;
        carry = v - qd * div;
      }
      return out;
    }

    // 单 limb 除数（< 2^26）：一次浮点除法到底
    function divRemMagLimb(a, d) {
      var L = a.l, n = L.length;
      if (n === 0) return { q: [], r: [] };
      var q = new Array(n), carry = 0;
      for (var i = n - 1; i >= 0; i--) {
        var cur = carry * BASE + L[i];        // < 2^52，精确
        var qd = Math.floor(cur / d);
        q[i] = qd;
        carry = cur - qd * d;
      }
      return { q: norm(q), r: carry === 0 ? [] : [carry] };
    }

    // 无符号除法：a = q*b + r，返回 {q, r}（绝对值）
    function divRemMag(a, b) {
      var bl = b.l, n = bl.length;
      if (n === 0) throw new Error('division by zero');
      if (cmpMag(a, b) < 0) return { q: [], r: a.l.slice() };
      if (n === 1) return divRemMagLimb(a, bl[0]);

      var al = a.l, an = al.length, m = an - n;

      // 归一化：左移 s 位使除数最高 limb 的 MSB 为 1（估商理论的前提）
      var s = 0, top = bl[n - 1];
      while (top < (BASE >> 1)) { top <<= 1; s++; }
      var v = shlBitsMag(bl, s);
      var u = shlBitsMag(al, s);
      while (u.length < an + 1) u.push(0);

      var vtop = v[n - 1], vsec = v[n - 2];
      var q = new Array(m + 1);
      var prod = new Array(n + 1);

      for (var j = m; j >= 0; j--) {
        // 用最高两个 limb 估商；qhat 至多比真值大 2
        var num = u[j + n] * BASE + u[j + n - 1];
        var qhat = Math.floor(num / vtop);
        var rhat = num - qhat * vtop;
        if (qhat >= BASE) { qhat = BASE - 1; rhat = num - qhat * vtop; }
        while (rhat < BASE && qhat * vsec > rhat * BASE + u[j + n - 2]) {
          qhat--;
          rhat += vtop;
        }

        // prod = qhat * v（n+1 个 limb）
        var pc = 0;
        for (var i = 0; i < n; i++) {
          var p = qhat * v[i] + pc;
          pc = Math.floor(p / BASE);
          prod[i] = p - pc * BASE;
        }
        prod[n] = pc;

        // u[j .. j+n] -= prod，带借位链
        var bw = 0;
        for (var i2 = 0; i2 <= n; i2++) {
          var t = u[j + i2] - prod[i2] - bw;
          if (t < 0) { t += BASE; bw = 1; } else { bw = 0; }
          u[j + i2] = t;
        }
        if (bw) {
          // 估商偏大 1：把 v 加回一次
          qhat--;
          var c2 = 0;
          for (var i3 = 0; i3 < n; i3++) {
            var t3 = u[j + i3] + v[i3] + c2;
            u[j + i3] = t3 & MASK;
            c2 = t3 >> LIMB_BITS;
          }
          u[j + n] = (u[j + n] + c2) & MASK;
        }
        q[j] = qhat;
      }

      var r = new Array(n);
      for (var i4 = 0; i4 < n; i4++) r[i4] = u[i4];
      return { q: norm(q), r: norm(shrBitsMag(r, s)) };
    }

    function divmod(a, b) {
      if (isZero(b)) throw new Error('division by zero');
      var dr = divRemMag({ l: a.l.slice(), s: 1 }, { l: b.l.slice(), s: 1 });
      var q = mk(dr.q, a.s * b.s);
      var r = mk(dr.r, a.s);
      return { q: q, r: r };
    }

    // 欧几里得扩展求逆：a^-1 mod m（a、m 均为正）
    function invMod(a, m) {
      var oldR = { l: a.l.slice(), s: 1 }, r = { l: m.l.slice(), s: 1 };
      var oldS = ONE, s = ZERO;
      while (!isZero(r)) {
        var dm = divmod(oldR, r);
        var q = dm.q;
        oldR = r; r = dm.r;
        var tmp = sub(oldS, mul(q, s));
        oldS = s; s = tmp;
      }
      // oldR 为 gcd；若 != 1 则无逆
      if (cmp(oldR, ONE) !== 0) throw new Error('no modular inverse');
      if (oldS.s < 0) oldS = add(oldS, m);
      return mk(oldS.l.slice(), 1);
    }

    function fromHex(h) {
      h = String(h).toLowerCase().replace(/^0x/, '');
      if (h.length % 2) h = '0' + h;
      var bytes = [];
      for (var i = 0; i < h.length; i += 2) {
        bytes.push(parseInt(h.substr(i, 2), 16));
      }
      return fromBytes(bytes);
    }

    function fromBytes(bytes, off, len) {
      off = off || 0;
      if (len === undefined) len = bytes.length - off;
      var acc = 0, bits = 0, limbs = [];
      for (var i = off + len - 1; i >= off; i--) {
        acc += bytes[i] * POW2[bits];
        bits += 8;
        if (bits >= LIMB_BITS) {
          limbs.push(acc % BASE);
          acc = Math.floor(acc / BASE);
          bits -= LIMB_BITS;
        }
      }
      if (acc > 0) limbs.push(acc);
      return mk(limbs, 1);
    }

    // 大端定长字节，要求 0 <= x < 256^len
    function toBytes(x, len) {
      if (x.s < 0) throw new Error('toBytes of negative');
      var t = x.l.slice();
      var out = new Array(len);
      for (var i = len - 1; i >= 0; i--) {
        var r = 0;
        for (var j = t.length - 1; j >= 0; j--) {
          var cur = r * BASE + t[j];
          t[j] = Math.floor(cur / 256);
          r = cur % 256;
        }
        while (t.length && t[t.length - 1] === 0) t.pop();
        out[i] = r;
      }
      return out;
    }

    // base^exp mod m，exp 为 Number（m115 用 65537）
    function modPowNum(base, exp, m) {
      var result = ONE, b = mod(base, m);
      while (exp > 0) {
        if (exp & 1) result = mod(mul(result, b), m);
        b = mod(mul(b, b), m);
        exp >>= 1;
      }
      return result;
    }

    function mod(a, m) {
      var r = divmod(a, m).r;
      if (r.s < 0 && !isZero(r)) r = sub(r, { l: m.l, s: -1 });
      return r;
    }

    return {
      fromHex: fromHex,
      fromBytes: fromBytes,
      toBytes: toBytes,
      add: add,
      sub: sub,
      mul: mul,
      mod: mod,
      cmp: cmp,
      divmod: divmod,
      invMod: invMod,
      modPowNum: modPowNum,
      isZero: isZero,
      ZERO: ZERO,
      ONE: ONE
    };
  })();

  /* ================================================================
   * crypto/m115 —— 下载/离线任务的加解密（对应 pkg/crypto/m115）
   * ================================================================ */
  var m115 = (function () {
    var xorKeySeed = [
      0xf0, 0xe5, 0x69, 0xae, 0xbf, 0xdc, 0xbf, 0x8a,
      0x1a, 0x45, 0xe8, 0xbe, 0x7d, 0xa6, 0x73, 0xb8,
      0xde, 0x8f, 0xe7, 0xc4, 0x45, 0xda, 0x86, 0xc4,
      0x9b, 0x64, 0x8b, 0x14, 0x6a, 0xb4, 0xf1, 0xaa,
      0x38, 0x01, 0x35, 0x9e, 0x26, 0x69, 0x2c, 0x86,
      0x00, 0x6b, 0x4f, 0xa5, 0x36, 0x34, 0x62, 0xa6,
      0x2a, 0x96, 0x68, 0x18, 0xf2, 0x4a, 0xfd, 0xbd,
      0x6b, 0x97, 0x8f, 0x4d, 0x8f, 0x89, 0x13, 0xb7,
      0x6c, 0x8e, 0x93, 0xed, 0x0e, 0x0d, 0x48, 0x3e,
      0xd7, 0x2f, 0x88, 0xd8, 0xfe, 0xfe, 0x7e, 0x86,
      0x50, 0x95, 0x4f, 0xd1, 0xeb, 0x83, 0x26, 0x34,
      0xdb, 0x66, 0x7b, 0x9c, 0x7e, 0x9d, 0x7a, 0x81,
      0x32, 0xea, 0xb6, 0x33, 0xde, 0x3a, 0xa9, 0x59,
      0x34, 0x66, 0x3b, 0xaa, 0xba, 0x81, 0x60, 0x48,
      0xb9, 0xd5, 0x81, 0x9c, 0xf8, 0x6c, 0x84, 0x77,
      0xff, 0x54, 0x78, 0x26, 0x5f, 0xbe, 0xe8, 0x1e,
      0x36, 0x9f, 0x34, 0x80, 0x5c, 0x45, 0x2c, 0x9b,
      0x76, 0xd5, 0x1b, 0x8f, 0xcc, 0xc3, 0xb8, 0xf5
    ];
    var xorClientKey = [0x78, 0x06, 0xad, 0x4c, 0x33, 0x86, 0x5d, 0x18, 0x4c, 0x01, 0x3f, 0x46];

    var N = BIG.fromHex('8686980c0f5a24c4b9d43020cd2c22703ff3f450756529058b1cf88f09b8602136477198a6e2683149659bd122c33592fdb5ad47944ad1ea4d36c6b172aad6338c3bb6ac6227502d010993ac967d1aef00f0c8e038de2e4d3bc2ec368af2e9f10a6f1eda4f7262f136420c07c331b871bf139f74f3010e3c4fe57df3afb71683');
    var E = 0x10001;
    var KeyLength = 128;

    function xorDeriveKey(seed, size) {
      var key = new Array(size);
      for (var i = 0; i < size; i++) {
        key[i] = (seed[i] + xorKeySeed[size * i]) & 0xff;
        key[i] ^= xorKeySeed[size * (size - i - 1)];
      }
      return key;
    }

    function xorTransform(data, key) {
      var dataSize = data.length, keySize = key.length;
      var mod = dataSize % 4, i;
      if (mod > 0) {
        for (i = 0; i < mod; i++) data[i] ^= key[i % keySize];
      }
      for (i = mod; i < dataSize; i++) data[i] ^= key[(i - mod) % keySize];
    }

    function reverseBytes(data) {
      for (var i = 0, j = data.length - 1; i < j; i++, j--) {
        var t = data[i]; data[i] = data[j]; data[j] = t;
      }
    }

    function rsaEncryptBlock(input) {
      var padSize = KeyLength - input.length - 3;
      var padData = randomBytes(padSize);
      var buf = mkBytes(KeyLength);
      buf[0] = 0; buf[1] = 2;
      for (var i = 0; i < padSize; i++) buf[2 + i] = (padData[i] % 0xff + 0x01) & 0xff;
      buf[padSize + 2] = 0;
      for (i = 0; i < input.length; i++) buf[padSize + 3 + i] = input[i];
      var msg = BIG.fromBytes(buf);
      var ret = BIG.modPowNum(msg, E, N);
      return BIG.toBytes(ret, KeyLength);
    }

    function rsaEncrypt(input) {
      var out = [], off = 0;
      while (off < input.length) {
        var sliceSize = Math.min(KeyLength - 11, input.length - off);
        out.push(rsaEncryptBlock(input.slice(off, off + sliceSize)));
        off += sliceSize;
      }
      var total = out.length * KeyLength;
      var result = mkBytes(total);
      for (var b = 0; b < out.length; b++) {
        for (var j = 0; j < KeyLength; j++) result[b * KeyLength + j] = out[b][j];
      }
      return result;
    }

    function rsaDecryptBlock(block) {
      var msg = BIG.fromBytes(block);
      var ret = BIG.modPowNum(msg, E, N);
      var retBytes = BIG.toBytes(ret, KeyLength);
      for (var i = 1; i < retBytes.length; i++) {
        if (retBytes[i] === 0) return retBytes.slice(i + 1);
      }
      return [];
    }

    function rsaDecrypt(input) {
      var out = [], off = 0;
      while (off < input.length) {
        var sliceSize = Math.min(KeyLength, input.length - off);
        out.push(rsaDecryptBlock(input.slice(off, off + sliceSize)));
        off += sliceSize;
      }
      var total = 0, i;
      for (i = 0; i < out.length; i++) total += out[i].length;
      var result = mkBytes(total), offset = 0;
      for (i = 0; i < out.length; i++) {
        for (var j = 0; j < out[i].length; j++) result[offset + j] = out[i][j];
        offset += out[i].length;
      }
      return result;
    }

    function generateKey() { return randomBytes(16); }

    function encode(input, key) {
      var buf = mkBytes(16 + input.length);
      for (var i = 0; i < 16; i++) buf[i] = key[i];
      for (i = 0; i < input.length; i++) buf[16 + i] = input[i];
      // 注意：Go 的 xorTransform(buf[16:], ...) 是原地修改，此处必须把变换结果写回 buf，
      // 否则 rsaEncrypt 加密的是未经 xor/reverse 变换的原始数据，服务端解开后 pickcode 为空（errno 50001）
      var tail = buf.slice(16);
      xorTransform(tail, xorDeriveKey(key, 4));
      reverseBytes(tail);
      xorTransform(tail, xorClientKey);
      for (i = 0; i < tail.length; i++) buf[16 + i] = tail[i];
      return b64Encode(rsaEncrypt(buf));
    }

    function decode(input, key) {
      var data = b64Decode(input);
      var plain = rsaDecrypt(data);
      var out = plain.slice(16);
      xorTransform(out, xorDeriveKey(plain.slice(0, 16), 12));
      reverseBytes(out);
      xorTransform(out, xorDeriveKey(key, 4));
      return out;
    }

    return {
      generateKey: generateKey,
      encode: encode,
      decode: decode,
      _internal: { xorDeriveKey: xorDeriveKey, xorTransform: xorTransform, rsaEncrypt: rsaEncrypt, rsaDecrypt: rsaDecrypt, N: N, E: E }
    };
  })();

  /* ================================================================
   * 同步 HTTP 传输层
   * ================================================================ */

  // 传输层 1：Packages.java.net.HttpURLConnection（海阔 LiveConnect，首选）
  // 完全可控 method/headers/body，绕开海阔 fetch/post 的 UA 与 form 处理怪癖
  function javaBytesFromJs(arr) {
    var n = arr.length;
    var jb = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, n);
    for (var i = 0; i < n; i++) {
      var v = arr[i] & 0xff;
      jb[i] = v > 127 ? v - 256 : v;
    }
    return jb;
  }

  function javaTransport(req) {
    var conn = new Packages.java.net.URL(req.url).openConnection();
    conn.setRequestMethod(String(req.method || "GET").toUpperCase());
    conn.setConnectTimeout(15000);
    conn.setReadTimeout(30000);
    var h = req.headers || {};
    for (var k in h) {
      if (Object.prototype.hasOwnProperty.call(h, k) && h[k] !== undefined && h[k] !== null) {
        conn.setRequestProperty(k, String(h[k]));
      }
    }
    if (req.body && req.body.length) {
      conn.setDoOutput(true);
      var os = conn.getOutputStream();
      os.write(javaBytesFromJs(req.body));
      os.flush();
      os.close();
    }
    var code = conn.getResponseCode();
    var ctype = "";
    try { ctype = String(conn.getContentType() || "").toLowerCase(); } catch (e) { }
    var is = code >= 400 ? conn.getErrorStream() : conn.getInputStream();
    var data = null, text = null;
    if (is !== null) {
      var bais = new Packages.java.io.ByteArrayOutputStream();
      var buf = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, 8192);
      var n;
      while ((n = is.read(buf)) > 0) bais.write(buf, 0, n);
      is.close();
      var jb = bais.toByteArray();
      // 性能关键：JSON/HTML 等文本响应直接用 Packages.java.lang.String(jb,"UTF-8") 一次拿到字符串。
      // 逐字节 for 循环会让每个字节都过一次 LiveConnect 桥（40KB 响应约 8 万次跨语言调用），
      // 在真机上就是肉眼可见的卡顿。只有图片等二进制才回退到字节数组。
      var isBinary = ctype.indexOf("image/") >= 0 || ctype.indexOf("octet-stream") >= 0 || ctype.indexOf("application/pdf") >= 0;
      if (!isBinary) {
        try { text = String(new Packages.java.lang.String(jb, "UTF-8")); } catch (e) { text = null; }
      }
      if (text === null) {
        data = [];
        for (var i = 0; i < jb.length; i++) data.push(jb[i] & 0xff);
      }
    }
    var headers = {};
    var idx = 0;
    while (true) {
      var key = conn.getHeaderFieldKey(idx);
      var val = conn.getHeaderField(idx);
      if (key === null && val === null && idx > 0) break;
      if (key) headers[String(key).toLowerCase()] = String(val);
      idx++;
    }
    // 刻意不调用 conn.disconnect()：HttpURLConnection 会在流读完后把连接放回连接池复用。
    // 一旦 disconnect，连接即刻作废，每次请求都要重做 DNS + TCP + TLS 握手（移动网络下几百毫秒）。
    return { status: code, headers: headers, body: data, text: text };
  }

  // 传输层 2：海阔 fetch/post（回退）
  function hikerTransport(req) {
    var options = { headers: req.headers || {}, withHeaders: true };
    var uaKey = Object.keys(options.headers).filter(function (k) { return k.toLowerCase() === "user-agent"; })[0];
    if (uaKey) { options.UA = options.headers[uaKey]; } // 海阔部分版本需用 options.UA 覆盖请求 UA
    if (req.body && req.body.length) options.body = utf8Decode(req.body);
    var method = String(req.method || "GET").toUpperCase();
    var raw = (method === "POST" || method === "PUT") ? post(req.url, options) : fetch(req.url, options);
    var res = JSON.parse(raw);
    var headers = {};
    if (res.headers) {
      for (var hk in res.headers) {
        if (Object.prototype.hasOwnProperty.call(res.headers, hk)) headers[String(hk).toLowerCase()] = res.headers[hk];
      }
    }
    return { status: res.statusCode || 0, headers: headers, body: null, text: String(res.body === undefined || res.body === null ? "" : res.body) };
  }

  function detectTransport() {
    try {
      if (typeof Packages !== "undefined" && Packages.java && Packages.java.net && Packages.java.net.URL) return javaTransport;
    } catch (e) { }
    try {
      if (typeof getParam === "function" && typeof fetch === "function") return hikerTransport;
    } catch (e) { }
    return null;
  }
  javaTransport._tag = "java(HttpURLConnection)";
  hikerTransport._tag = "hiker(fetch/post)";
  /* ================================================================
   * 凭证（对应 pkg/driver/login.go 的 Credential）
   * ================================================================ */
  var Credential = {
    fromCookie: function (cookie) {
      var items = String(cookie || '').split(';');
      var map = {};
      for (var i = 0; i < items.length; i++) {
        var seg = items[i].trim();
        if (!seg) continue;
        var eq = seg.indexOf('=');
        if (eq <= 0) continue;
        map[seg.slice(0, eq).trim().toUpperCase()] = seg.slice(eq + 1).trim();
      }
      var cr = { uid: map.UID || '', cid: map.CID || '', seid: map.SEID || '', kid: map.KID || '' };
      if (!cr.cid || !cr.uid || !cr.seid) {
        throw Pan115Error(ERR.BadCookie + ': bad cookie, miss UID, CID or SEID');
      }
      return cr;
    },
    toCookieString: function (cr) {
      return 'UID=' + cr.uid + ';CID=' + cr.cid + ';SEID=' + cr.seid + ';KID=' + cr.kid;
    }
  };

  /* ================================================================
   * Pan115Client（对应 pkg/driver 全部客户端方法，全部同步）
   * ================================================================ */
  function Pan115Client(options) {
    options = options || {};
    this.ua = options.ua || UA.Default;
    this.debug = !!options.debug;
    this.timeout = options.timeout || 0;
    this.cookies = {};
    this.userId = 0;
    this.userkey = '';
    this.uploadMetaInfo = null;
    this.useInternalUpload = false;
    var transport = options.transport || detectTransport();
    if (!transport) {
      throw new Error('没有可用的 HTTP 传输层：请在海阔视界等 Rhino 环境中运行，' +
        '或通过 new Pan115Client({transport: fn}) 注入同步传输函数');
    }
    this.transport = transport;
    if (options.cookie) this.importCredential(Credential.fromCookie(options.cookie));
    if (options.cookies) this.importCookies(options.cookies);
  }

  Pan115Client.prototype.setTransport = function (transport) { this.transport = transport; return this; };
  Pan115Client.prototype.setUserAgent = function (ua) { this.ua = ua; return this; };
  Pan115Client.prototype.setDebug = function (d) { this.debug = !!d; return this; };

  Pan115Client.prototype.importCredential = function (cr) {
    this.cookies.UID = cr.uid;
    this.cookies.CID = cr.cid;
    this.cookies.SEID = cr.seid;
    this.cookies.KID = cr.kid;
    return this;
  };

  Pan115Client.prototype.importCookies = function (cookies) {
    for (var k in cookies) if (Object.prototype.hasOwnProperty.call(cookies, k)) this.cookies[k] = cookies[k];
    return this;
  };

  Pan115Client.prototype.cookieString = function () {
    var parts = [];
    var keys = Object.keys(this.cookies);
    for (var i = 0; i < keys.length; i++) parts.push(keys[i] + '=' + this.cookies[keys[i]]);
    return parts.join('; ');
  };

  Pan115Client.prototype.log = function () {
    if (this.debug && typeof console !== 'undefined') {
      console.log.apply(console, arguments);
    }
  };

  /**
   * 底层同步请求。opts: {params, form, headers, body, contentType,
   * kind('basic'|'login'|'qrcode'|'uploadInit'|'none')}
   * 返回 {status, headers, bodyBytes, text, json}
   */
  Pan115Client.prototype.request = function (method, url, opts) {
    opts = opts || {};
    var fullUrl = buildQuery(url, opts.params);
    var headers = {};
    headers['User-Agent'] = this.ua;
    var cookieStr = this.cookieString();
    if (cookieStr) headers['Cookie'] = cookieStr;
    if (opts.headers) {
      var names = Object.keys(opts.headers);
      for (var i = 0; i < names.length; i++) {
        var k = names[i], v = opts.headers[k];
        if (v === undefined || v === null) continue;
        if (k.toLowerCase() === 'user-agent' && v === '') {
          delete headers['User-Agent']; // 下载接口允许空 UA
          continue;
        }
        headers[k] = v;
      }
    }
    var body;
    if (opts.form) {
      body = utf8Encode(formEncode(opts.form));
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
    } else if (opts.body !== undefined && opts.body !== null) {
      body = (typeof opts.body === 'string') ? utf8Encode(opts.body) : opts.body;
      if (opts.contentType) headers['Content-Type'] = opts.contentType;
    }
    this.log('[115driver]', method, fullUrl, opts.form || (body ? '(' + body.length + ' bytes)' : ''));
    var res = this.transport({ method: method, url: fullUrl, headers: headers, body: body, timeout: this.timeout });
    // 传输层若已直接给出字符串（Java 端一次性解码），就不要再走「字节数组 -> utf8Decode」，
    // 后者在大响应上会退化成逐字节的跨语言调用
    var text = (res.text !== undefined && res.text !== null) ? res.text : utf8Decode(res.body);
    var json = null;
    try { json = JSON.parse(text); } catch (e) { /* 非 JSON 响应 */ }
    return { status: res.status, headers: res.headers, bodyBytes: res.body, text: text, json: json };
  };

  Pan115Client.prototype.get = function (url, opts) {
    return this.request('GET', url, opts);
  };

  Pan115Client.prototype.postForm = function (url, form, opts) {
    opts = opts || {};
    opts.form = form;
    return this.request('POST', url, opts);
  };

  /* ---------------- 登录 / 账号（login.go, info.go） ---------------- */

  /** CookieCheck：检查 cookie 状态，不会踢掉其他设备 */
  Pan115Client.prototype.cookieCheck = function () {
    var res = this.get(API.StatusCheck, { params: { _: nowMilli() } });
    if (!(res.json && res.json.state)) throw Pan115Error(ERR.BadCookie);
    return true;
  };

  /** LoginCheck：检查登录状态，会踢掉其他设备 */
  Pan115Client.prototype.loginCheck = function () {
    var res = this.get(API.LoginCheck, { params: { _: nowMilli() } });
    var result = checkResp(res.json, 'login', res.text);
    this.userId = toInt(result.data && result.data.user_id, 0);
    return this.userId;
  };

  /** GetUser：获取用户信息 */
  Pan115Client.prototype.getUser = function () {
    var res = this.get(API.UserInfo, { params: { _: nowSeconds() } });
    var result = checkResp(res.json, 'basic', res.text);
    return result.data || {};
  };

  /** GetInfo：获取空间信息与登录设备信息 */
  Pan115Client.prototype.getInfo = function () {
    var res = this.get(API.FileIndexInfo, { headers: { 'Referer': 'https://115.com/' } });
    var result = checkResp(res.json, 'basic', res.text);
    return result.data || {};
  };

  /** GetAppVersion：获取各端最新版本 */
  Pan115Client.prototype.getAppVersion = function () {
    var res = this.get(API.GetVersion);
    var result = checkResp(res.json, 'basic', res.text);
    var versions = [];
    var data = result.data || {};
    var apps = Object.keys(data);
    for (var i = 0; i < apps.length; i++) {
      var ver = data[apps[i]] || {};
      versions.push({ appName: apps[i], version: String(ver.version_code || '') });
    }
    return versions;
  };

  /* ---------------- 目录（dir.go） ---------------- */

  /** Mkdir：新建目录，返回目录 ID */
  Pan115Client.prototype.mkdir = function (parentID, name) {
    var res = this.postForm(API.DirAdd, { pid: parentID, cname: name });
    var result = checkResp(res.json, 'basic', res.text);
    return String(result.cid || '');
  };

  /** DirName2CID：路径转目录 ID */
  Pan115Client.prototype.dirName2CID = function (dir) {
    var res = this.get(API.DirName2CID, { params: { path: String(dir).replace(/^\//, '') } });
    var result = checkResp(res.json, 'basic', res.text);
    return { id: String(result.id || ''), isPrivate: String(result.is_private || '') };
  };

  /**
   * GetFiles：获取文件列表单页
   * opts: {order, asc, offset, showDir, pageSize, apiURL}
   */
  Pan115Client.prototype.getFiles = function (dirID, opts) {
    opts = opts || {};
    if (!dirID) dirID = '0';
    var params = {
      aid: '1',
      cid: dirID,
      o: opts.order || FileOrderByTime,
      asc: opts.asc === undefined ? '1' : String(opts.asc),
      // ⚠ 必须显式传 custom_order=1：115 默认 custom_order=0 走「记忆排序」，
      //   o/asc 会被直接忽略 —— 表现就是「排序参数发了但列表顺序纹丝不动」。
      //   官方文档（cpan115）：1=使用自定义排序(o/asc 生效)，0=使用记忆排序。
      custom_order: '1',
      offset: String(opts.offset || 0),
      show_dir: opts.showDir === undefined ? '1' : String(opts.showDir),
      limit: String(opts.pageSize || FileListLimit),
      snap: opts.snap === undefined ? '0' : String(opts.snap),
      natsort: '1',
      record_open_time: '1',
      format: 'json',
      fc_mix: '0'
    };
    var apiURL = opts.apiURL || API.FileList;
    var reqHeaders = { 'Referer': 'https://115.com/' };
    var res = this.get(apiURL, { params: params, headers: reqHeaders });
    var needNatsort = (!res.json || res.status === 405 || (res.json && (res.json.errNo === 20130827 || res.json.errno === 20130827)));
    if (needNatsort && apiURL !== API.FileListNatsort) {
      res = this.get(API.FileListNatsort, { params: params, headers: reqHeaders });
    }
    var result = checkResp(res.json, 'basic', res.text);
    if (String(dirID) !== String(result.cid)) {
      return { count: 0, files: [], pageSize: toInt(result.page_size), offset: toInt(result.offset) };
    }
    return {
      aid: result.aid,
      cid: String(result.cid || ''),
      count: toInt(result.count),
      order: result.order,
      isAsc: toInt(result.is_asc),
      offset: toInt(result.offset),
      limit: toInt(result.limit),
      pageSize: toInt(result.page_size),
      files: (result.data || []).map(fileFromInfo)
    };
  };

  /** List：列出全部文件（自动翻页） */
  Pan115Client.prototype.list = function (dirID, opts) {
    return this.listWithLimit(dirID, FileListLimit, opts);
  };

  /** ListWithLimit：指定每页大小列出全部文件 */
  Pan115Client.prototype.listWithLimit = function (dirID, limit, opts) {
    if (limit > MaxDirPageLimit) limit = MaxDirPageLimit;
    opts = opts || {};
    var apiURLs = opts.apiURLs || [API.FileList];
    var files = [];
    var offset = 0;
    var i = 0;
    for (;;) {
      var apiURL = apiURLs[i % apiURLs.length];
      var result = this.getFiles(dirID, {
        apiURL: apiURL, pageSize: limit, offset: offset,
        order: opts.order, asc: opts.asc, showDir: opts.showDir
      });
      files = files.concat(result.files);
      offset = result.offset + limit;
      if (offset >= result.count) return files;
      i++;
    }
  };

  /** ListPage：单页列出文件 */
  Pan115Client.prototype.listPage = function (dirID, offset, limit, opts) {
    opts = opts || {};
    var result = this.getFiles(dirID, {
      apiURL: (opts.apiURLs || [API.FileList])[0],
      pageSize: limit, offset: offset,
      order: opts.order, asc: opts.asc, showDir: opts.showDir
    });
    if (result.count <= offset) return [];
    return result.files;
  };

  /* ---------------- 文件操作（op.go, file.go） ---------------- */

  /** Delete：删除文件/目录 */
  Pan115Client.prototype.del = function (fileIDs) {
    if (!fileIDs || !fileIDs.length) return;
    var form = { pid: '0' };   // 官方网页/AList 都带 pid；缺了它 rb/delete 可能 state:true 却什么都没删
    for (var i = 0; i < fileIDs.length; i++) form['fid[' + i + ']'] = fileIDs[i];
    var res = this.postForm(API.FileDelete, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /** Rename：重命名文件/目录 */
  Pan115Client.prototype.rename = function (fileID, newName) {
    var form = {
      fid: fileID,
      file_name: newName
    };
    form['files_new_name[' + fileID + ']'] = newName;
    var res = this.postForm(API.FileRename, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /** Move：移动文件/目录 */
  Pan115Client.prototype.move = function (dirID, fileIDs) {
    if (!fileIDs || !fileIDs.length) return;
    var form = { pid: dirID };
    for (var i = 0; i < fileIDs.length; i++) form['fid[' + i + ']'] = fileIDs[i];
    var res = this.postForm(API.FileMove, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /** Copy：复制文件/目录 */
  Pan115Client.prototype.copy = function (dirID, fileIDs) {
    if (!fileIDs || !fileIDs.length) return;
    var form = { pid: dirID };
    for (var i = 0; i < fileIDs.length; i++) form['fid[' + i + ']'] = fileIDs[i];
    var res = this.postForm(API.FileCopy, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /** Stat：获取文件/目录统计信息 */
  Pan115Client.prototype.stat = function (fileID) {
    var res = this.get(API.FileStat, { params: { cid: fileID } });
    var result = checkResp(res.json, 'none', res.text);
    var info = {
      name: result.file_name || '',
      pickCode: result.pick_code || '',
      sha1: result.sha1 || '',
      isDirectory: toInt(result.file_category, 0) === 0,
      fileCount: 0,
      dirCount: 0,
      createTime: new Date(toInt(result.ptime) * 1000),
      updateTime: new Date(toInt(result.utime) * 1000),
      parents: (result.paths || []).map(function (p) {
        return { id: String(toInt(p.file_id)), name: p.file_name || '' };
      })
    };
    if (info.isDirectory) {
      info.fileCount = toInt(result.count);
      info.dirCount = toInt(result.folder_count);
    }
    return info;
  };

  /** GetFile：按 ID 获取文件/目录信息 */
  Pan115Client.prototype.getFile = function (fileID) {
    var res = this.get(API.FileInfo, { params: { file_id: fileID } });
    var result = checkResp(res.json, 'basic', res.text);
    var fileInfo = (result.data && result.data.length) ? result.data[0] : {};
    return fileFromInfo(fileInfo);
  };

  /* ---------------- 搜索（search.go） ---------------- */

  /**
   * Search：搜索文件
   * opts: {offset, limit, searchValue, date, aid, cid, pickCode, type,
   *        countFolders, source, star, suffix, order, asc}
   */
  Pan115Client.prototype.search = function (opts) {
    opts = opts || {};
    var params = {
      aid: '7',
      cid: '0',
      format: 'json',
      offset: '0',
      limit: '30',
      search_value: '',
      type: '0',
      count_folders: '1',
      o: 'file_name',
      asc: '1'
    };
    if (opts.offset !== undefined && opts.offset >= 0) params.offset = String(opts.offset);
    if (opts.limit > 0) params.limit = String(opts.limit);
    if (opts.searchValue) params.search_value = opts.searchValue;
    if (opts.date) params.date = opts.date;
    if (opts.aid) params.aid = opts.aid;
    if (opts.cid) params.cid = opts.cid;
    if (opts.pickCode) params.pick_code = opts.pickCode;
    if (opts.type > 0) params.type = String(opts.type);
    if (opts.countFolders > 0) params.count_folders = String(opts.countFolders);
    if (opts.source) params.source = opts.source;
    if (opts.star) params.star = opts.star;
    if (opts.suffix) params.suffix = opts.suffix;
    if (opts.order) params.o = opts.order;
    params.asc = String(opts.asc === undefined ? 1 : opts.asc);
    var res = this.get(API.FileSearch, { params: params });
    var result = checkResp(res.json, 'basic', res.text);
    return {
      count: toInt(result.count),
      pageSize: toInt(result.page_size),
      offset: toInt(result.offset),
      order: result.order || '',
      isAsc: toInt(result.is_asc),
      files: (result.data || []).map(fileFromInfo)
    };
  };

  /* ---------------- 下载（download.go） ---------------- */

  /** DownloadWithUA：按 pickcode 获取下载信息（m115 加密通道） */
  Pan115Client.prototype.downloadWithUA = function (pickCode, ua) {
    var key = m115.generateKey();
    var data = m115.encode(utf8Encode(JSON.stringify({ pickcode: pickCode })), key);
    var headers = { 'User-Agent': ua };
    var res = this.postForm(API.DownloadGetUrl, { data: data }, { params: { t: nowSeconds() }, headers: headers });
    var result = checkResp(res.json, 'basic', res.text);
    var bytes = m115.decode(String(result.data || ''), key);
    var downloadInfo = JSON.parse(utf8Decode(bytes));
    var infoKeys = Object.keys(downloadInfo);
    if (!infoKeys.length) throw Pan115Error(ERR.Unexpected);
    var info = downloadInfo[infoKeys[0]];
    if (toInt(info.file_size, 0) < 0) throw Pan115Error(ERR.DownloadEmpty);
    return {
      fileName: info.file_name || '',
      fileSize: toInt(info.file_size),
      pickCode: info.pick_code || pickCode,
      url: (info.url && typeof info.url === 'object') ? (info.url.url || '') : '',
      header: buildDownloadHeaders(this, ua, res.headers)
    };
  };

  /** Download：默认空 UA 获取下载信息 */
  Pan115Client.prototype.download = function (pickCode) {
    return this.downloadWithUA(pickCode, '');
  };

  /** 获取 115 视频云端转码播放信息（只读，失败安全返回空线路） */
  Pan115Client.prototype.getVideoInfo = function (pickCode) {
    var out = { ok: false, lines: [], duration: 0, width: 0, height: 0 };
    if (!pickCode) return out;
    try {
      var res = this.get('https://webapi.115.com/files/video', {
        params: { pickcode: String(pickCode) },
        headers: { 'User-Agent': UA.UAChrome, 'Referer': 'https://115.com/' }
      });
      var j = res && res.json;
      if (!j || (j.state !== true && j.state !== 1)) return out;
      out.ok = true;
      out.duration = toInt(j.play_long || 0, 0);
      out.width = toInt(j.width || 0, 0);
      out.height = toInt(j.height || 0, 0);
      var seen = {};
      function pushLine(name, url, def) {
        url = String(url || '').replace(/^\s+|\s+$/g, '');
        if (!url || !/^https?:\/\//i.test(url) || seen[url]) return;
        seen[url] = 1;
        out.lines.push({ name: String(name || '云端转码'), url: url, definition: String(def || '') });
      }
      var defMap = { '1': '标清', '2': '高清', '3': '超清', '4': '1080P', '5': '4K', '100': '原画' };
      var arr = (j.definition_list_new instanceof Array ? j.definition_list_new : (j.multitrack_list instanceof Array ? j.multitrack_list : []));
      if (j.video_url) pushLine('云端 HLS · 默认', j.video_url, j.definition || 'hls');
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i] || {};
        var dKey = String(it.definition || it.def || it.quality || '');
        var dName = String(it.title || it.name || defMap[dKey] || (dKey ? ('画质 ' + dKey) : ('线路 ' + (i + 1))));
        var u = it.url || it.video_url || it.m3u8_url || '';
        if (u) pushLine('云端 · ' + dName, u, dKey);
      }
      if (!out.lines.length && j.m3u8_url) pushLine('云端 HLS', j.m3u8_url, 'm3u8');
    } catch (e) { }
    return out;
  };

  /** 获取 115 视频外挂字幕（优先中文字幕，只读，失败安全返回空） */
  Pan115Client.prototype.getSubtitles = function (pickCode) {
    var out = { url: '', list: [] };
    if (!pickCode) return out;
    try {
      var res = this.get('https://webapi.115.com/movies/subtitle', {
        params: { pickcode: String(pickCode) },
        headers: { 'User-Agent': UA.UAChrome, 'Referer': 'https://115.com/' }
      });
      var j = res && res.json;
      var data = j && j.data;
      var rawList = (data && data.list instanceof Array) ? data.list : ((data instanceof Array) ? data : []);
      var zh = '', first = '';
      for (var i = 0; i < rawList.length; i++) {
        var s = rawList[i] || {};
        var u = String(s.url || s.file_url || '').replace(/^\s+|\s+$/g, '');
        if (!u || !/^https?:\/\//i.test(u)) continue;
        var label = String(s.title || s.name || s.language || '');
        var lang = String(s.language || '').toLowerCase();
        out.list.push({ title: label || ('字幕 ' + (i + 1)), url: u, language: lang });
        if (!first) first = u;
        if (!zh && (/^(zh|chs|cht|sc|tc)/i.test(lang) || /(?:^|[^a-z])(?:zh|chs|cht|sc|tc)(?:[^a-z]|$)|中文|简体|繁体|繁體|中字/i.test(label))) {
          zh = u;
        }
      }
      out.url = zh || first;
    } catch (e) { }
    return out;
  };

  /** DownloadWithUAByAndroidAPI：安卓 API 获取下载信息 */
  Pan115Client.prototype.downloadWithUAByAndroidAPI = function (pickCode, ua) {
    var key = m115.generateKey();
    var data = m115.encode(utf8Encode(JSON.stringify({ pick_code: pickCode })), key);
    var headers = { 'User-Agent': ua };
    var res = this.postForm(API.AndroidDownloadGetUrl, { data: data }, { params: { t: nowSeconds() }, headers: headers });
    var result = checkResp(res.json, 'basic', res.text);
    var bytes = m115.decode(String(result.data || ''), key);
    var infoResp = JSON.parse(utf8Decode(bytes));
    return {
      fileName: '',
      fileSize: 0,
      pickCode: pickCode,
      url: infoResp.url || '',
      header: buildDownloadHeaders(this, ua, res.headers)
    };
  };

  /** DownloadByShareCode：按分享码获取分享文件下载信息 */
  Pan115Client.prototype.downloadByShareCode = function (shareCode, receiveCode, fileID) {
    return this.downloadByShareCodeWithUA('', shareCode, receiveCode, fileID);
  };

  /** DownloadByShareCodeWithUA：分享文件下载（app 接口 + m115 加密） */
  Pan115Client.prototype.downloadByShareCodeWithUA = function (ua, shareCode, receiveCode, fileID) {
    var key = m115.generateKey();
    var params = JSON.stringify({ share_code: shareCode, receive_code: receiveCode, file_id: fileID });
    var headers = {
      'Accept': 'application/json;charset=UTF-8',
      'User-Agent': shareDownurlUA(ua)
    };
    var res = this.postForm(API.DownloadShareDownurl, { data: m115.encode(utf8Encode(params), key) },
      { params: { t: nowSeconds() }, headers: headers });
    var result = checkResp(res.json, 'basic', res.text);
    var data = m115.decode(String(result.data || ''), key);
    var info = JSON.parse(utf8Decode(data));
    return {
      fileID: info.fid || '',
      fileName: info.fn || '',
      fileSize: toInt(info.fs),
      sha1: info.sha1 || '',
      url: (info.url && info.url.url) || ''
    };
  };

  function shareDownurlUA(ua) {
    var markers = ['115Browser', '115disk', '115Desktop', '115wangpan', 'UDown'];
    for (var i = 0; i < markers.length; i++) {
      if (ua && ua.indexOf(markers[i]) >= 0) return ua;
    }
    return UA.UA115Browser;
  }

  function buildDownloadHeaders(client, ua, responseHeaders) {
    var headers = {
      'User-Agent': ua !== undefined ? ua : client.ua
    };
    var cookies = [];
    if (client.cookieString()) cookies.push(client.cookieString());
    var setCookie = responseHeaders && (responseHeaders['set-cookie'] || responseHeaders['Set-Cookie']);
    if (setCookie) {
      String(setCookie).split(/,(?=[^;]+?=)/).forEach(function (c) {
        cookies.push(c.split(';')[0].trim());
      });
    }
    if (cookies.length) headers['Cookie'] = cookies.join('; ');
    return headers;
  }

  /* ---------------- 分享（share.go） ---------------- */

  /** GetShareSnapWithUA：获取分享快照 */
  Pan115Client.prototype.getShareSnapWithUA = function (ua, shareCode, receiveCode, dirID, queries) {
    // ⚠ 这个接口是 webapi（网页接口），必须用**完整浏览器 UA**：
    //   1. 传空 UA 不行 —— request() 约定「User-Agent === ''」= 删掉这个请求头（给下载接口用的），
    //      真机上会退化成 Java/x.x；
    //   2. 传 UA115Browser（'Mozilla/5.0 115Browser/27.0.5.7'）更不行 ——
    //      115 的 WAF 对网页接口直接回 405 + 阿里云拦截页，前端只看到「接口返回非 JSON」。
    if (!ua || ua === UA.UA115Browser) ua = UA.UAChrome;
    var query = {
      share_code: shareCode,
      receive_code: receiveCode,
      cid: dirID,
      limit: '20',
      asc: '0',
      offset: '0',
      format: 'json'
    };
    queries = queries || {};
    if (queries.limit !== undefined) query.limit = String(queries.limit);
    if (queries.offset !== undefined) query.offset = String(queries.offset);
    var res = this.get(API.ShareSnap, {
      params: query,
      headers: {
        referer: buildShareReferer(shareCode, receiveCode),
        'User-Agent': ua
      }
    });
    return checkResp(res.json, 'basic', res.text);
  };

  Pan115Client.prototype.getShareSnap = function (shareCode, receiveCode, dirID, queries) {
    // 115 的 WAF 是「按接口 + UA 组合」判定的：同一个 UA 在 proapi 上正常、
    // 在这条 webapi 上可能直接 405（实测 UA115Browser 必被拦，UAChrome/115Disk/IosApp 都通）。
    // 所以这里逐个 UA 试，拿到 JSON 就用它。
    //
    // 关键：只有「响应根本不是 JSON」（nonJson 标记 = 风控页/登录页/网络异常）才换 UA；
    // 提取码错误这类「合法 JSON 的业务错误」直接抛，不做无谓的三次重试。
    var uas = [UA.UAChrome, UA.UA115Disk, UA.IosApp];
    var lastErr = null;
    for (var i = 0; i < uas.length; i++) {
      try {
        return this.getShareSnapWithUA(uas[i], shareCode, receiveCode, dirID, queries);
      } catch (e) {
        lastErr = e;
        if (!e || !e.nonJson) throw e;
      }
    }
    throw lastErr;
  };

  function buildShareReferer(shareCode, receiveCode) {
    return 'https://115cdn.com/s/' + shareCode + '?password=' + receiveCode + '&';
  }

  /* ---------------- 离线下载（offline.go） ---------------- */

  /** ListOfflineTask：列出离线任务 */
  Pan115Client.prototype.listOfflineTask = function (page) {
    var res = this.postForm(API.ListOfflineUrl, null, { params: { page: String(page || 1) } });
    var result = checkResp(res.json, 'basic', res.text);
    var tasks = (result.tasks || []).map(function (t) {
      var task = {
        infoHash: t.info_hash || '',
        name: t.name || '',
        size: toInt(t.size),
        url: t.url || '',
        addTime: toInt(t.add_time),
        peers: toInt(t.peers),
        rateDownload: toNum(t.rateDownload),
        status: toInt(t.status),
        percent: toNum(t.percentDone),
        updateTime: toInt(t.last_update),
        leftTime: toInt(t.left_time),
        fileId: t.file_id || '',
        delFileId: t.delete_file_id || '',
        dirId: t.wp_path_id || '',
        move: toInt(t.move)
      };
      task.statusText = offlineStatusText(task.status);
      return task;
    });
    return {
      total: toInt(result.total), count: toInt(result.count),
      pageRow: toInt(result.page_row), pageCount: toInt(result.page_count),
      page: toInt(result.page), quota: toInt(result.quota),
      tasks: tasks
    };
  };

  function offlineStatusText(status) {
    if (status === 0) return '准备开始离线下载';
    if (status === 2) return '离线下载完成';
    if (status === -1) return '离线下载失败';
    if (status === 1) return '离线任务下载中';
    return '未知状态: ' + status;
  }

  function offlineAddUA(ua) {
    if (ua && String(ua).indexOf('115Browser') >= 0) return ua;
    return UA.UA115Browser;
  }

  /** AddOfflineTaskURIs：添加离线任务（支持 http、ed2k、magnet） */
  Pan115Client.prototype.addOfflineTaskURIs = function (uris, saveDirID, opts) {
    opts = opts || {};
    if (!uris || !uris.length) return [];
    if (this.userId <= 0) {
      var u = this.getUser();
      this.userId = toInt(u.user_id);
    }
    var key = m115.generateKey();
    var params = {
      ac: 'add_task_urls',
      wp_path_id: saveDirID,
      app_ver: opts.appVer || APP_VER,
      uid: String(this.userId)
    };
    for (var i = 0; i < uris.length; i++) params['url[' + i + ']'] = uris[i];
    var data = m115.encode(utf8Encode(JSON.stringify(params)), key);
    var res = this.postForm(API.AddOfflineUrl, { data: data }, {
      params: { t: nowSeconds() },
      headers: { 'User-Agent': offlineAddUA(opts.ua || this.ua) }
    });
    var result = checkResp(res.json, 'basic', res.text);
    var bytes = m115.decode(String(result.data || ''), key);
    var taskInfos = JSON.parse(utf8Decode(bytes));
    if (uris.length === 1 && taskInfos.result && taskInfos.result.length === 1) {
      var r0 = taskInfos.result[0] || {};
      if (r0.state === false) {
        var c0 = toInt(r0.errcode, 0) || toInt(r0.errno, 0);
        throw Pan115Error(String(r0.error_msg || errMap[c0] || ERR.Unexpected), c0 || undefined);
      }
    }
    return (taskInfos.result || []).map(function (t) { return t.info_hash || ''; });
  };

  /** DeleteOfflineTasks：删除离线任务 */
  Pan115Client.prototype.deleteOfflineTasks = function (hashes, deleteFiles) {
    if (!hashes || !hashes.length) return;
    var form = { flag: deleteFiles ? '1' : '0' };
    for (var i = 0; i < hashes.length; i++) form['hash[' + i + ']'] = hashes[i];
    var res = this.postForm(API.DelOfflineUrl, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /** ClearOfflineTasks：清空离线任务 */
  Pan115Client.prototype.clearOfflineTasks = function (clearFlag) {
    var res = this.postForm(API.ClearOfflineUrl, { flag: String(clearFlag) });
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /* ---------------- 回收站（recycle.go） ---------------- */

  /** CleanRecycleBin：清理回收站 */
  Pan115Client.prototype.cleanRecycleBin = function (password, rIDs) {
    var form = { password: password };
    for (var i = 0; i < (rIDs || []).length; i++) form['rid[' + i + ']'] = rIDs[i];
    var res = this.postForm(API.RecycleClean, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /** ListRecycleBin：列出回收站 */
  Pan115Client.prototype.listRecycleBin = function (offset, limit) {
    var res = this.get(API.RecycleList, {
      params: { aid: '7', cid: '0', format: 'json', offset: String(offset), limit: String(limit) }
    });
    var result = checkResp(res.json, 'basic', res.text);
    return (result.data || []).map(function (item) {
      return {
        fileId: item.id || '',
        fileName: item.file_name || '',
        fileSize: toInt(item.file_size),
        parentId: String(item.cid || ''),
        parentName: item.parent_name || '',
        deleteTime: new Date(toInt(item.dtime) * 1000)
      };
    });
  };

  /** RevertRecycleBin：还原回收站文件 */
  Pan115Client.prototype.revertRecycleBin = function (rIDs) {
    var form = {};
    for (var i = 0; i < (rIDs || []).length; i++) form['rid[' + i + ']'] = rIDs[i];
    var res = this.postForm(API.RecycleRevert, form);
    checkResp(res.json, 'basic', res.text);
    return true;
  };

  /* ---------------- 扫码登录（qrcode.go） ---------------- */

  /** QRCodeStart：开始扫码登录会话 */
  Pan115Client.prototype.qrcodeStart = function () {
    var res = this.get(API.QrcodeToken);
    var result = checkResp(res.json, 'qrcode', res.text);
    return result.data || {};
  };

  /** QRCodeStatus：查询扫码状态 status: 0等待 1已扫码 2允许 -1过期 -2取消 */
  Pan115Client.prototype.qrcodeStatus = function (session) {
    var res = this.get(API.QrcodeStatus, {
      params: { uid: session.uid, time: String(session.time), sign: session.sign, _: nowSeconds() }
    });
    var result = checkResp(res.json, 'qrcode', res.text);
    return result.data || {};
  };

  /** QRCodeLogin：扫码登录（web） */
  Pan115Client.prototype.qrcodeLogin = function (session) {
    return this.qrcodeLoginWithApp(session, LoginApp.Web);
  };

  /** QRCodeLoginWithApp：指定端扫码登录，返回 Credential */
  Pan115Client.prototype.qrcodeLoginWithApp = function (session, app) {
    app = app || LoginApp.Web;
    var res = this.postForm(
      API.QrcodeLoginWithApp.replace('%s', app),
      { account: session.uid, app: app }
    );
    var result = checkResp(res.json, 'qrcode', res.text);
    var c = (result.data && result.data.cookie) || {};
    return { uid: c.UID || '', cid: c.CID || '', seid: c.SEID || '', kid: c.KID || '' };
  };

  /** QRCode 图片 API 地址（二维码渲染交给调用方） */
  Pan115Client.prototype.qrcodeImageUrl = function (session) {
    return API.QrcodeImage.replace('%s', session.uid);
  };

  /* ================================================================
   * FileInfo -> File 转换（对应 file.go 的 from）
   * ================================================================ */
  function parseUpdateTimeCN(s) {
    // "2006-01-02 15:04"（Asia/Shanghai UTC+8）
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(String(s));
    if (!m) return null;
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) - 8 * 3600 * 1000);
  }

  function fileFromInfo(fi) {
    fi = fi || {};
    var f = {
      isDirectory: false,
      fileId: '',
      parentId: '',
      name: fi.n || '',
      size: toInt(fi.s),
      pickCode: fi.pc || '',
      sha1: fi.sha || '',
      star: toInt(fi.m) !== 0,
      labels: [],
      createTime: null,
      updateTime: null,
      thumbURL: ''
    };
    if (fi.fid) {
      f.fileId = fi.fid;
      f.parentId = String(fi.cid || '');
      f.isDirectory = false;
      f.updateTime = parseUpdateTimeCN(fi.t);
      f.thumbURL = fi.u || '';
    } else {
      f.fileId = String(fi.cid || '');
      f.parentId = fi.pid || '';
      f.isDirectory = true;
      var t = toInt(fi.t, 0);
      f.updateTime = t ? new Date(t * 1000) : null;
    }
    f.createTime = fi.tp ? new Date(toInt(fi.tp) * 1000) : null;
    f.labels = (fi.fl || []).map(function (l) {
      return {
        id: l.id || '',
        name: l.name || '',
        color: LabelColors[LabelColorMap[l.color]] || LabelColors[0]
      };
    });
    return f;
  }


  /* ================================================================
   * 播放器：把「文件 -> 可播放直链」的逻辑收敛成一份
   * 列表页(115List)与搜索页(115Search)共用，避免两处各写一遍还改漏一处。
   *
   * 取直链是整条链路里最贵的一步：
   *   1 次 m115.encode + 1 次 m115.decode（各含一次 RSA-1024 modexp）
   *   + 至少一轮 HTTPS 往返（DNS/TCP/TLS 或连接池复用）
   * 所以这里做两件事把重复成本压掉：
   *   1) 命中直链缓存就直接返回 —— 零 HTTP、零加密；
   *   2) 记住上次成功的 UA，下次先试它 —— 失败一轮就是白付一次 encode+decode。
   *
   * ⚠ 这个函数会被 $.toString 序列化后交给海阔执行，因此它只能依赖
   *   $.require / getItem / setItem / $ 这些全局，绝不能闭包外部变量。
   * ================================================================ */
  function recordRecentPlaySafe(p) {
    try {
      if (!p || p.kind !== "video" || !p.fid) return;
      var raw = getItem("115PlayRecentV2", "[]");
      var arr = [];
      try { arr = JSON.parse(raw || "[]"); if (!(arr instanceof Array)) arr = []; } catch (e0) { arr = []; }
      var prev = null, i;
      for (i = 0; i < arr.length; i++) {
        if (arr[i] && String(arr[i].fid || "") === String(p.fid)) { prev = arr[i]; break; }
      }
      var entry = {
        fid: String(p.fid || ""),
        pc: String(p.pc || (prev && prev.pc) || ""),
        name: String(p.name || (prev && prev.name) || "视频").slice(0, 200),
        size: Number(p.size || (prev && prev.size) || 0),
        thumb: String(p.thumb || (prev && prev.thumb) || ""),
        sourceCid: String(p.sourceCid || (prev && prev.sourceCid) || ""),
        sourceName: String(p.sourceName || (prev && prev.sourceName) || ""),
        trail: String(p.trail || (prev && prev.trail) || ""),
        playAt: Date.now()
      };
      var next = [entry];
      for (i = 0; i < arr.length && next.length < 50; i++) {
        var x = arr[i];
        if (x && String(x.fid || "") !== entry.fid) next.push(x);
      }
      setItem("115PlayRecentV2", JSON.stringify(next));
    } catch (e) { }
  }

  function resolvePlayUrl(payloadStr) {
    var p;
    try { p = JSON.parse(payloadStr); } catch (e) { return "toast://内部错误：参数解析失败"; }
    p = p || {};
    if (!p.kind) p.kind = "video";
    var api = $.require("115Api");
    var client = api.newClient();
    var pc = p.pc;
    if (!pc && p.fid) {
      try {
        var st = client.stat(p.fid);
        if (st && st.pickCode) pc = st.pickCode;
      } catch (e) { }
    }
    if (!pc) return "toast://无法获取 pickcode（列表与详情接口均未返回），请检查文件状态";
    p.pc = pc;

    var playMode = String(p.mode || getItem("115PlayMode", "raw") || "raw");
    var wantExtra = (p.withHls === true || p.withHls === 1 || playMode === "hls" || getItem("115PlayExtraLines", "off") === "on");

    function buildModel(rawInfo, hlsInfo, subUrl) {
      if (p.kind === "video" || p.kind === "audio") {
        var names = [], urls = [], headers = [];
        function add(nm, u, hdr) {
          u = String(u || "");
          if (!u) return;
          for (var j = 0; j < urls.length; j++) if (urls[j] === u) return;
          names.push(String(nm || p.name || "播放"));
          urls.push(u);
          headers.push(hdr || {});
        }
        var rawHdr = (rawInfo && rawInfo.header) || {};
        var hlsHdr = { 'User-Agent': api.UA.UAChrome, 'Referer': 'https://115.com/' };
        var hlsLines = (hlsInfo && hlsInfo.lines) || [];
        if (playMode === "hls" && hlsLines.length) {
          for (var hi = 0; hi < hlsLines.length; hi++) add(hlsLines[hi].name, hlsLines[hi].url, hlsHdr);
          if (rawInfo && rawInfo.url) add("原画直链 · 备用", rawInfo.url, rawHdr);
        } else {
          if (rawInfo && rawInfo.url) add(hlsLines.length ? "原画直链" : (p.name || "原画直链"), rawInfo.url, rawHdr);
          for (var hi2 = 0; hi2 < hlsLines.length; hi2++) add(hlsLines[hi2].name, hlsLines[hi2].url, hlsHdr);
        }
        if (p.preferredUrl) {
          for (var pi = 0; pi < urls.length; pi++) {
            if (urls[pi] === p.preferredUrl) {
              var tn = names.splice(pi, 1)[0], tu = urls.splice(pi, 1)[0], th = headers.splice(pi, 1)[0];
              names.unshift(tn); urls.unshift(tu); headers.unshift(th);
              break;
            }
          }
        }
        if (!urls.length) return "";
        var model = { names: names, urls: urls, headers: headers };
        if (subUrl) model.subtitle = subUrl;
        return JSON.stringify(model);
      }
      if (!rawInfo || !rawInfo.url) return "";
      if (p.kind === "image") return $(rawInfo.url, JSON.stringify(rawInfo.header || {})).image();
      var ua = (rawInfo.header && rawInfo.header['User-Agent']) || "";
      return "download://" + rawInfo.url + (ua ? '@Header=' + JSON.stringify({ 'User-Agent': ua }) : '');
    }

    var info = null, hlsInfo = null, subUrl = "", goodUA = "", errs = [];
    var hit = null;
    try { hit = api.cache.get(pc); } catch (e) { hit = null; }
    if (hit && hit.url) {
      info = { url: hit.url, header: hit.header || {}, fileName: p.name };
    }

    if (!info || !info.url) {
      var okUA = getItem("115PlayUA_OK", "");
      var selUA = getItem("115PlayUA", api.UA.UA115Browser);
      var uaList = [];
      if (okUA && okUA !== api.UA.UA115Desktop) uaList.push(okUA);
      if (selUA && selUA !== api.UA.UA115Desktop && uaList.indexOf(selUA) < 0) uaList.push(selUA);
      var pool = [api.UA.UA115Browser, api.UA.UA115Disk, api.UA.IosApp];
      for (var i = 0; i < pool.length; i++) { if (uaList.indexOf(pool[i]) < 0) uaList.push(pool[i]); }

      for (var k = 0; k < uaList.length && !(info && info.url); k++) {
        try {
          var r = client.downloadWithUA(pc, uaList[k]);
          if (r && r.url) { info = r; goodUA = uaList[k]; }
          else errs.push("POST直链#" + k + ": 响应无 url 字段");
        } catch (e) {
          errs.push("POST直链#" + k + ": " + String(e.message || e).slice(0, 50));
        }
      }
      if (!info || !info.url) {
        try {
          var res = client.get("https://webapi.115.com/files/download", {
            params: { pickcode: pc },
            headers: { 'User-Agent': uaList[0], 'Referer': 'https://115.com/' }
          });
          if (res.json && (res.json.state === true || res.json.state === 1)) {
            var dd = res.json.data || {};
            var u = dd.url;
            if (u && typeof u === 'object') u = u.url || u.web;
            if (u) { info = { url: u, fileName: dd.file_name || p.name, header: { 'User-Agent': uaList[0] } }; goodUA = uaList[0]; }
          }
          if (!info) {
            if (res.json) {
              var m = res.json.msg || res.json.error || "";
              var c = res.json.msg_code || res.json.errno || "";
              errs.push("GET直链: " + (m ? (m + (c ? "(code " + c + ")" : "")) : JSON.stringify(res.json).slice(0, 90)));
              if (String(c) === "50028") errs.push("提示：大文件网页接口有大小限制，需走 POST 电脑端通道");
            } else {
              errs.push("GET直链: 非JSON " + String(res.text || "").slice(0, 60));
            }
          }
        } catch (e) { errs.push("GET直链: " + String(e.message || e).slice(0, 60)); }
      }
      if (info && info.url) {
        try { api.cache.put(pc, info.url, info.header, goodUA); } catch (e) { }
        if (goodUA) { try { setItem("115PlayUA_OK", goodUA); } catch (e) { } }
      }
    }

    if (p.kind === "video" && (wantExtra || !info || !info.url)) {
      try { if (typeof client.getVideoInfo === "function") hlsInfo = client.getVideoInfo(pc); } catch (e) { }
      try { if (typeof client.getSubtitles === "function") { var sr = client.getSubtitles(pc); subUrl = (sr && sr.url) || ""; } } catch (e2) { }
    }

    var out = buildModel(info, hlsInfo, subUrl);
    if (!out) {
      return "toast://" + (errs.length ? errs.slice(-3).join("；") : "获取播放地址失败");
    }
    recordRecentPlaySafe(p);
    return out;
  }

  /* ================================================================
   * 分享链接：识别 / 浏览 / 播放
   * 参照 Quark.简 的「接收别人的分享」能力，115 侧对应：
   *   GET  webapi/share/snap          -> 列目录（含子目录钻取）
   *   POST app/share/downurl          -> 取分享文件直链（m115 加密）
   *
   * 支持的分享链接形态 —— 这张表来自 115 官方实现
   * （p115client.util.share_extract_payload），是权威格式清单：
   *   https://115cdn.com/s/{share_code}?password={receive_code}
   *   https://115.com/s/{share_code}?password={receive_code}
   *   https://share.115.com/{share_code}?password={receive_code}   ← 没有 /s/ ！
   *   {share_code}-{receive_code}
   *   /{share_code}-{receive_code}/
   *   #{share_code}-{receive_code}#
   * 另加：
   *   礼包链接 ...#pwd={receive_code}
   *   无密码分享 https://115.com/s/swxxxxxx
   *   裸分享码 swxxxxxx
   *   分享码 + 提取码 swxxxxxx abcd / swxxxxxx:abcd / swxxxxxx 提取码:abcd
   * ================================================================ */
  
  // 分享域名。注意 share.115.com 也落在这里（它的路径直接是 /{code}）
  var SHARE_HOSTS = '115cdn\\.com|115\\.com\\.cn|115\\.com|anxia\\.com';
  
  /**
   * 判断一个 token 像不像 115 分享码。
   * 必须收紧：首页那个输入框同时也是「文件名搜索框」，
   * 如果随便一个 5 字符以上的词都当分享码，用户搜 "Avatar" 就会被劫持到分享页。
   * 所以只认两种确定形态：
   *   sw 开头的新式分享码（sw1a2b3c4d）
   *   数字开头且混有字母的旧式分享码（5fa1b2c3d）
   * 纯数字不认（"2026"、"12345678" 太像普通搜索词）。
   */
  function looksLikeShareCode(t) {
    if (/^sw[A-Za-z0-9]{5,}$/i.test(t)) return true;
    if (/^[0-9][A-Za-z0-9]{7,}$/.test(t) && /[A-Za-z]/.test(t)) return true;
    return false;
  }
  
  /** 提取码可能是 URL 编码过的，解一次（解不开就原样用） */
  function decodePwd(v) {
    var out = String(v === undefined || v === null ? "" : v);
    try { out = decodeURIComponent(out); } catch (e) { }
    return out;
  }
  
  /**
   * 从任意文本里解析出 { sc, rc }；解析不出返回 null。
   *
   * ⚠ 踩过的坑（用户报「带密码的链接完全无法识别出文件」的真正原因）：
   *   早先只写了 `(?:115\.com|...)/s/` 一个模式，强制要求「域名 + /s/ + 码」。
   *   但 share.115.com/{code} 这条官方形态**没有 /s/**，于是对
   *   https://share.115.com/sw6cvxb3w8m?password=ed69 ：
   *     正则先匹配到 115.com，接着要求 /s/，实际后面是 /sw6... → 失配；
   *     退回逐字符扫描也再找不到第二个 115.com → 整条 0 匹配。
   *   结果 sc 为空 → parse 返回 null → 页面认定「这不是分享链接」，
   *   用户看到的正是「完全无法识别出文件」。
   *   修复：加一条「域名后面直接跟码」的兜底，并用「码像不像分享码 / 文本带不带
   *   password 参数」双条件约束，避免把 115.com/download 这类普通路径误判成分享。
   */
  function parseShareLink(text) {
    var s = String(text === undefined || text === null ? "" : text).trim();
    if (!s) return null;
    var sc = "", rc = "";
  
    // 1) 带域名的完整链接：先认 /s/{code}，再认「域名后面直接跟 code」
    var m = s.match(new RegExp('(?:' + SHARE_HOSTS + ')/s/([A-Za-z0-9_-]{4,})', 'i'));
    if (!m) {
      var m1 = s.match(new RegExp('(?:' + SHARE_HOSTS + ')/([A-Za-z0-9_-]{4,})', 'i'));
      // 没有 /s/ 时不能无条件认，否则 115.com/download 之类普通路径也会命中。
      // 只有「码本身像分享码」或「整条文本明确带 password/pwd 参数」才算分享链接。
      if (m1 && m1[1] !== 's' &&
        (looksLikeShareCode(m1[1]) || /[?&#](?:password|pwd)\s*=/i.test(s))) m = m1;
    }
    if (m) sc = m[1];
  
    // 2) 提取码：115 的链接写成 ?password=xxxx，password 后面紧跟的就是提取码。
    //    分隔符放宽到 ? & # 空白 与行首；password 与 = 之间允许空格；值允许 URL 编码。
    var p = s.match(/(?:[?&#\s]|^)(?:password|pwd|receive_code)\s*=\s*([A-Za-z0-9%._~-]{1,64})/i);
    if (p) rc = decodePwd(p[1]);
  
    // 3) {code}-{rc} 形态：swxxxx-yyyy / /swxxxx-yyyy/ / #swxxxx-yyyy#
    //    必须是「-」分成两段，且前半段确实像分享码，
    //    否则 "Avatar-2009"、"mp4-1080p" 这种普通词会被误判成分享。
    if (!sc) {
      var t = s.replace(/^[#\/\s]+/, '').replace(/[#\/\s]+$/, '');
      if (t.indexOf(' ') < 0) {
        var seg = t.split('-');
        if (seg.length === 2 && looksLikeShareCode(seg[0]) && /^[A-Za-z0-9]{2,16}$/.test(seg[1])) {
          sc = seg[0];
          if (!rc) rc = seg[1];
        }
      }
    }
  
    // 4) 「分享码 + 提取码」两段式：swxxxx xxxx / swxxxx:xxxx / swxxxx 提取码:xxxx
    if (!sc) {
      var m2 = s.match(/^\s*([A-Za-z0-9]{4,})\s*(?:[\s,:：;；]+|\s*(?:\u63d0\u53d6\u7801|\u5bc6\u7801)\s*[:：]?)\s*([A-Za-z0-9]{2,16})\s*$/);
      if (m2 && looksLikeShareCode(m2[1])) { sc = m2[1]; if (!rc) rc = m2[2]; }
    }
  
    // 5) 显式前缀：115:xxxx / 分享:xxxx / 分享码 xxxx
    if (!sc) {
      var m5 = s.match(/^\s*(?:115|\u5206\u4eab\u7801?|share)\s*[:：\s]\s*([A-Za-z0-9_-]{4,})\s*$/i);
      if (m5) sc = m5[1];
    }
  
    // 6) 光一个分享码
    if (!sc && looksLikeShareCode(s)) sc = s;
  
    // 7) 还没提取码时，认中文标签后面的：提取码：xxxx / 访问码 xxxx
    if (!rc) {
      var m4 = s.match(/(?:\u63d0\u53d6\u7801|\u5bc6\u7801|\u8bbf\u95ee\u7801|\u5bc6\u94a5|\u63d0\u53d6\u5bc6\u7801)\s*[:：]?\s*([A-Za-z0-9]{2,16})/);
      if (m4) rc = m4[1];
    }
  
    if (!sc) return null;
    return { sc: sc, rc: rc };
  }
  
  /** 判断一段文本像不像分享链接/分享码（首页输入框用它决定跳去哪） */
  function isShareLink(text) {
    return parseShareLink(text) !== null;
  }
  
  /**
   * 把「调用方原样传进来的东西」归一成 { sc, rc }；归一不了返回 null。
   *
   * 存在的意义：**分享链接的解析必须收在分享页内部**，不能散在每个调用点上各写一遍
   * （首页输入框、搜索页输入框、分享页自己的输入框，曾经三处各抄一份 parse + 拆 sc/rc）。
   * 收进来之后，外部程序（别的规则/别的 App）想打开一个分享，只要：
   *     hiker://page/115Share?rule=<规则名>&page=fypage&sc=<用户粘的那段原文>
   * 把原文原样传进来就行 —— 不必知道 115 有多少种链接形态、提取码叫什么参数。
   *
   * 为什么不直接 throw：调用方传来的是用户手输的东西，形态千奇百怪，
   * 「认不出来」是正常分支，应该由页面给出提示，而不是抛异常。
   */
  function normalizeShareInput(raw, rc) {
    var t = String(raw === undefined || raw === null ? "" : raw).trim();
    var fallback = String(rc === undefined || rc === null ? "" : rc).trim();
    if (!t) return null;
  
    var sh = null;
    try { sh = parseShareLink(t); } catch (e) { sh = null; }
  
    if (!sh) {
      // 解析不出来时，仍允许调用方直接传一个「裸分享码」——
      // 但必须同时满足：合理长度 + **含字母**。
      // 必须排除纯数字：2026 / 12345678 这类更像搜索词，历史上就明确规定不当分享码
      // （见 looksLikeShareCode），否则分享页会把用户搜的数字当成分享码去发请求。
      if (/^[A-Za-z0-9_-]{6,64}$/.test(t) && /[A-Za-z]/.test(t)) return { sc: t, rc: fallback };
      return null;
    }
  
    // 链接自带提取码时以链接为准（那是用户刚粘的原话）；
    // 链接没带才用调用方单独传进来的 rc 兜底。
    return { sc: sh.sc, rc: sh.rc || fallback };
  }
  
  /**
   * 解析分享文件的播放直链。
   * 与 player.resolve 同构：先查缓存 → 记住可用 UA → 多 UA 重试 → 写回缓存。
   *
   * ⚠ 会被 $.toString 序列化交给海阔执行，只能依赖全局，不能闭包外部变量。
   */
  function resolveSharePlayUrl(payloadStr) {
    var p;
    try { p = JSON.parse(payloadStr); } catch (e) { return "toast://内部错误：参数解析失败"; }
    var api = $.require("115Api");
    var pc = "s" + p.sc + "_" + (p.rc || "") + "_" + p.fid;   // 与个人网盘的 pickcode 区分开
  
    var info = null;
    function emit() {
      if (p.kind === "video" || p.kind === "audio") {
        return JSON.stringify({ names: [p.name], urls: [info.url], headers: [info.header] });
      }
      if (p.kind === "image") return $(info.url, JSON.stringify(info.header)).image();
      // download:// 才是海阔的下载标识（copy:// 只会把链接写进剪贴板）。
      // 115 直链与 UA 绑定，用 @Header 把 UA 带上，否则下载器直连会 403/失败。
      var ua = (info.header && info.header['User-Agent']) || "";
      return "download://" + info.url + (ua ? '@Header=' + JSON.stringify({ 'User-Agent': ua }) : '');
    }
  
    // 第 0 关：直链缓存
    var hit = api.cache.get(pc);
    if (hit) {
      info = { url: hit.url, header: hit.header || {}, fileName: p.name };
      return emit();
    }
  
    // 分享接口通常不需要登录，但带 Cookie 能拿到一些「需登录才能看」的资源。
    // 有 Cookie 就带上，没有就匿名。
    var client;
    try { client = getItem("115Cookie", "") ? api.newClient() : api.newClient(false); }
    catch (e) { client = api.newClient(false); }
  
    var okUA = getItem("115ShareUA_OK", "");
    var uaList = [];
    if (okUA && okUA !== api.UA.UA115Desktop) uaList.push(okUA);
    var pool = [api.UA.UA115Browser, api.UA.UA115Disk, api.UA.IosApp];
    for (var i = 0; i < pool.length; i++) { if (uaList.indexOf(pool[i]) < 0) uaList.push(pool[i]); }
  
    var errs = [], goodUA = "", goodFid = "";
    for (var k = 0; k < uaList.length && !(info && info.url); k++) {
      try {
        var r = client.downloadByShareCodeWithUA(uaList[k], p.sc, p.rc || "", p.fid);
        if (r && r.url) { info = { url: r.url, header: { 'User-Agent': uaList[k] }, fileName: r.fileName || p.name, fileSize: r.fileSize || 0 }; goodUA = uaList[k]; goodFid = r.fileID || ""; }
        else errs.push("分享直链#" + k + ": 响应无 url（可能该文件禁止下载）");
      } catch (e) {
        errs.push("分享直链#" + k + ": " + String(e.message || e).slice(0, 60));
      }
    }
    if (!info || !info.url) {
      var tail = errs.slice(-2).join("；");
      return "toast://" + (tail || "获取分享直链失败");
    }
  
    try { api.cache.put(pc, info.url, info.header, goodUA); } catch (e) { }
    if (goodUA) { try { setItem("115ShareUA_OK", goodUA); } catch (e) { } }
  
    // ── 记录「播放转存」─────────────────────────────────────────────
    // 登录态下用 app/share/downurl 取直链时，115 会把文件**自动转存进自己网盘**
    //（用户实测：看一部片网盘里就多一个文件）。把返回的 fid 记进待清理清单，
    // 之后由分享页 / 首页 / 账号页的清理流程删除（见 cleanupShareTransfers）。
    // ⚠ #25 曾在这里先 stat 确认再记录 —— 这是个错误：stat 是 webapi 接口，
    //   默认 115Browser UA 会被 WAF 直接 405，异常被 try/catch 吞掉后
    //   **一条都记不进去**，自动清理就"没生效"了。现在无条件记录（登录态即可），
    //   是否真在自己网盘里交给清理阶段验证（那边会用 Chrome UA，见下）。
    // ⚠ 本函数会被 $.toString 序列化后交给海阔执行，所以这里只能通过 api.* 调用，
    //   不能闭包外部函数（recordTransfer 是 api.share 上的导出）。
    try {
      if (goodFid && getItem("115Cookie", "")) {
        api.share.recordTransfer(goodFid, pc, info.fileName || p.name, info.fileSize || 0);
      }
    } catch (e0) { }
  
    return emit();
  }
  
  /* ================================================================
   * 播放转存的自动清理
   *
   * 背景：登录态下播放分享文件，115 会把文件自动转存进自己网盘。
   * 用户要求：退出播放后自动删除转存文件，并清掉对应直链缓存。
   *
   * 海阔没有「播放器退出」回调，所以清理挂在「回到规则页面」上：
   * 分享页 / 首页 / 账号页渲染时各触发一次。待清理清单非空时每次进页都重试，
   * 直到删干净；留 120 秒宽限，避免刚点开播放就被页面渲染把流打断
   *（小窗播放时浏览页面属于边缘情况，此时转存也会被删 —— 如需彻底避免，
   *  把 120 秒调大或改用手动清理即可）。
   *
   * ⚠ 本模块的 cleanupTransfers / pendingTransfers 只作为 api.share 的方法被调用
   *   （页面渲染、confirm 回调里重新 $.require 后调用），**不会被 $.toString 序列化**，
   *   因此可以直接使用本模块作用域里的 newClient / dlCacheRemove。
   * ================================================================ */
  var TRANSFER_KEY = "115ShareTransfers";
  var TRANSFER_MAX = 30;          // 待清理清单上限，防存储膨胀
  var TRANSFER_MAX_TRIES = 5;     // 单条删除失败重试上限，超过就放弃，别永远卡着
  var TRANSFER_GRACE_MS = 120000; // 刚记录的转存 2 分钟内不自动删（保护刚开播的流）
  
  function shareTransferList() {
    try {
      var a = JSON.parse(getItem(TRANSFER_KEY, "[]"));
      return (a && typeof a.length === "number") ? a : [];
    } catch (e) { return []; }
  }
  
  function shareTransferSave(a) {
    try { setItem(TRANSFER_KEY, JSON.stringify(a)); } catch (e) { }
  }
  
  /** 记录一个「疑似已转存」的文件（resolveSharePlayUrl 调用；size 用于搜索兜底时精确匹配） */
  function recordShareTransfer(fid, pc, name, size) {
    if (!fid) return;
    var list = shareTransferList(), i;
    for (i = 0; i < list.length; i++) {
      if (String(list[i].fid) === String(fid)) {   // 同一文件只记一条，刷新信息
        list[i].pc = pc || list[i].pc || "";
        list[i].name = name || list[i].name || "";
        if (size) list[i].size = size;
        shareTransferSave(list);
        return;
      }
    }
    list.push({ fid: String(fid), pc: pc || "", name: name || "", size: size || 0, tries: 0, at: Date.now() });
    while (list.length > TRANSFER_MAX) list.shift();
    shareTransferSave(list);
  }
  
  /**
   * 在自己网盘里定位「这份转存」的可信手段：全盘搜索（账号维度，只搜得到自己网盘）。
   * ⚠ 不要用 stat 判断「文件是否在自己网盘里」—— stat 的实际端点是
   *   category/get，对别人的 fid 也可能返回元数据，stat 到了 ≠ 删得动，
   *   #26 就因此假报「已删除」而网盘里纹丝不动。
   * 有大小记录时按大小过滤；大小未知且命中多个时，只认与记录 fid 相同的那一个，
   * 认不出就不删（宁可留给下次重试，也不冒删错用户文件的风险）。
   * 返回候选 fileId 数组；null = 搜索本身失败（网络/WAF），调用方应保留重试。
   */
  function locateTransferred(client, e) {
    if (!e.name) return [];
    var res;
    try {
      res = client.search({ searchValue: e.name, limit: 50 });
    } catch (eS) {
      return null;
    }
    var files = res && res.files ? res.files : [];
    var hits = [];
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (f.isDirectory || f.name !== e.name) continue;
      if (e.size && f.size && f.size !== e.size) continue;   // 大小不一致 → 不是这份
      hits.push(f);
    }
    if (!e.size && hits.length > 1) {
      // 大小未知 + 多个同名：只有和记录 fid 完全一致的才敢删
      var exact = [];
      for (var j = 0; j < hits.length; j++) {
        if (String(hits[j].fileId) === String(e.fid)) exact.push(hits[j]);
      }
      return exact;
    }
    return hits;
  }
  
  /**
   * 清理待删清单。返回 { checked, deleted, gone, failed, kept, names }。
   *   deleted = 已从网盘删除（并**复搜验证过确实删掉了**）的文件数
   *   gone    = 自己网盘里确认没有这份文件，只清了直链缓存
   *   failed  = 这次没删成（搜索/删除失败，或删除后复搜发现还在），留在清单里下次重试
   *   kept    = 还在 2 分钟宽限期内，暂时不动
   * force = true 时无视宽限期（手动「立即清理」按钮用）。
   *
   * ⚠ 搜索 / rb/delete 都是 webapi 接口，**必须 Chrome UA**：
   *   默认 115Browser UA 会被 WAF 直接 405（#25「自动删除没生效」的根因）。
   * ⚠ 删除后必须复搜验证：#26 实测 del 返回 state:true 也可能什么都没删
   *   （fid 不属于自己网盘时），不复搜就会假报「已删除」。
   */
  function cleanupShareTransfers(force) {
    var out = { checked: 0, deleted: 0, gone: 0, failed: 0, kept: 0, names: [] };
    var list = shareTransferList();
    if (!list.length) return out;
    if (!getItem("115Cookie", "")) { out.kept = list.length; return out; }  // 没登录删不了，留着
    var client;
    try {
      client = newClient();
      client.setUserAgent(UA.UAChrome);   // webapi + 非 Chrome UA = WAF 405，必须换
    } catch (e) { out.kept = list.length; return out; }
  
    var keep = [], i, e;
    for (i = 0; i < list.length; i++) {
      e = list[i];
      out.checked++;
      if (!force && Date.now() - (e.at || 0) < TRANSFER_GRACE_MS) { out.kept++; keep.push(e); continue; }
  
      // 1) 定位：只信搜索（账号维度）。搜索失败 ≠ 没有，留着重试。
      var hits = locateTransferred(client, e);
      if (hits === null) { markFail(e, out, keep); continue; }
      if (!hits.length) {
        out.gone++;                                       // 网盘里确实没有 → 只清缓存
        try { if (e.pc) dlCacheRemove(e.pc); } catch (e3) { }
        continue;
      }
  
      // 2) 删除
      var ids = [];
      for (var j = 0; j < hits.length; j++) ids.push(String(hits[j].fileId));
      try {
        client.del(ids);
      } catch (eD) {
        markFail(e, out, keep);
        continue;
      }
  
      // 3) 复搜验证：删完还在 = 没删掉（del 对别人的 fid 可能 state:true 却是空操作）
      var left = locateTransferred(client, e);
      if (left && left.length) {
        markFail(e, out, keep);                           // 假删除：如实记 failed，下次重试
        continue;
      }
  
      out.deleted += ids.length;
      if (e.name) out.names.push(e.name);
      try { if (e.pc) dlCacheRemove(e.pc); } catch (e4) { }
    }
    shareTransferSave(keep);
    return out;
  }
  
  function markFail(e, out, keep) {
    e.tries = (e.tries || 0) + 1;
    if (e.tries >= TRANSFER_MAX_TRIES || Date.now() - (e.at || 0) > 7 * 86400000) {
      out.gone++;                             // 放弃：多次删不掉的不再挡着清单
    } else {
      out.failed++;
      keep.push(e);
    }
  }
  
  /* ================================================================
   * 导出（海阔视界模块）
   * ================================================================ */
  var VIDEO_EXTS = ["mp4", "mkv", "avi", "wmv", "mov", "flv", "rmvb", "rm", "ts", "m2ts", "webm", "mpg", "mpeg", "3gp", "m4v", "vob"];
  var AUDIO_EXTS = ["mp3", "flac", "ape", "aac", "wav", "ogg", "m4a", "wma", "opus"];
  var IMAGE_EXTS = ["jpg", "jpeg", "png", "gif", "bmp", "webp", "heic"];
  var DOC_EXTS = ["txt", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "epub", "md"];
  var ARCHIVE_EXTS = ["zip", "rar", "7z", "tar", "gz", "bz2", "iso"];

  function fileKind(name) {
    var ext = (String(name).split(".").pop() || "").toLowerCase();
    if (VIDEO_EXTS.indexOf(ext) >= 0) return "video";
    if (AUDIO_EXTS.indexOf(ext) >= 0) return "audio";
    if (IMAGE_EXTS.indexOf(ext) >= 0) return "image";
    if (DOC_EXTS.indexOf(ext) >= 0) return "doc";
    if (ARCHIVE_EXTS.indexOf(ext) >= 0) return "archive";
    return "other";
  }

  function kindEmoji(kind) {
    var map = { video: "🎬", audio: "🎵", image: "🖼", doc: "📑", archive: "📦", other: "📄" };
    return map[kind] || "📄";
  }

  function formatSize(size) {
    if (!size) return "";
    var units = ["B", "KB", "MB", "GB", "TB"];
    var i = 0;
    while (size >= 1024 && i < units.length - 1) { size /= 1024; i++; }
    return (i ? Number(size.toFixed(2)) : size) + " " + units[i];
  }

  /**
   * 创建客户端
   * - newClient(true) / newClient()：使用已保存的 Cookie，未登录则抛错
   * - newClient(false)：免登录客户端（扫码登录等）
   * - newClient(true, cookieStr)：用指定 Cookie 创建（用于校验新粘贴的 Cookie，不依赖已有登录态）
   */
  function newClient(needCookie, cookieOverride) {
    var opts = { ua: getItem("115UA", UA.UA115Browser), transport: detectTransport() || hikerTransport };
    if (needCookie !== false) {
      var cookie = cookieOverride || getItem("115Cookie", "");
      if (!cookie) throw Pan115Error("未登录，请先在「账号」中扫码或粘贴 Cookie 登录");
      opts.cookie = cookie;
    }
    return new Pan115Client(opts);
  }

  /* ================================================================
   * 直链缓存
   * 取一次直链要付 1 次 m115.encode + 1 次 decode（RSA-1024 modexp），
   * 外加一轮 HTTPS 往返。回看同一部视频时没必要重付，缓存起来直接返回，
   * 播放几乎瞬时。115 直链 URL 里的 t 参数就是过期时间戳，优先用它算 TTL。
   * ================================================================ */
  var DL_CACHE_ITEM = "115DLCache";
  var DL_CACHE_TTL = 300;      // 秒。拿不到 URL 过期时间时的保守兜底（115 直链约 15 分钟有效）
  var DL_CACHE_MAX = 30;       // 最多缓存多少个文件，防止条目无限膨胀

  // 模块页里的 getItem/setItem 通过全局解析；Node 测试环境没有则退化为内存对象
  var _memStore = {};
  function _stGet(key, dflt) {
    try { if (typeof getItem === "function") return getItem(key, dflt); } catch (e) { }
    return (_memStore[key] === undefined) ? dflt : _memStore[key];
  }
  function _stSet(key, val) {
    try { if (typeof setItem === "function") { setItem(key, val); return; } } catch (e) { }
    _memStore[key] = val;
  }

  function dlCacheLoad() {
    try {
      var raw = _stGet(DL_CACHE_ITEM, "");
      if (!raw) return {};
      var o = JSON.parse(raw);
      return (o && typeof o === "object") ? o : {};
    } catch (e) { return {}; }
  }
  function dlCacheSave(map) { try { _stSet(DL_CACHE_ITEM, JSON.stringify(map)); } catch (e) { } }

  function dlCacheExpiry(url) {
    var now = Math.floor(Date.now() / 1000);
    try {
      var m = String(url).match(/[?&]t=(\d{10})/);
      if (m) {
        var t = parseInt(m[1], 10);
        // 只接受「未来 10 秒 ~ 24 小时」内的值，避免把无关数字当成过期时间
        if (t > now + 10 && t < now + 86400) return t - 30;   // 留 30 秒安全边界
      }
    } catch (e) { }
    return now + DL_CACHE_TTL;
  }

  function dlCacheGet(pc) {
    if (!pc) return null;
    var e = dlCacheLoad()[String(pc)];
    if (!e || !e.url) return null;
    if (Math.floor(Date.now() / 1000) >= (e.exp || 0)) return null;
    return e;
  }

  function dlCachePut(pc, url, header, ua) {
    if (!pc || !url) return;
    var map = dlCacheLoad(), k;
    var now = Math.floor(Date.now() / 1000);
    map[String(pc)] = { url: url, header: header || null, ua: ua || "", at: now, exp: dlCacheExpiry(url) };
    var keys = [];
    for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) keys.push(k);
    if (keys.length > DL_CACHE_MAX) {
      keys.sort(function (a, b) { return (map[a].at || 0) - (map[b].at || 0); });
      for (var i = 0; i < keys.length - DL_CACHE_MAX; i++) delete map[keys[i]];
    }
    dlCacheSave(map);
  }

  function dlCacheClear() {
    var map = dlCacheLoad(), n = 0, k;
    for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) n++;
    dlCacheSave({});
    return n;
  }

  function dlCacheRemove(pc) {
    if (!pc) return false;
    var map = dlCacheLoad();
    var k = String(pc);
    if (!Object.prototype.hasOwnProperty.call(map, k)) return false;
    delete map[k];
    dlCacheSave(map);
    return true;
  }

  function dlCacheList() {
    var map = dlCacheLoad(), now = Math.floor(Date.now() / 1000), out = [], k;
    for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) {
      var e = map[k];
      // 过期的等于不存在：不列出来，否则界面会显示一堆其实已经不能用的条目
      if (!e.url || (e.exp || 0) <= now) continue;
      out.push({ pc: k, url: e.url, ua: e.ua, left: (e.exp || 0) - now });
    }
    out.sort(function (a, b) { return b.left - a.left; });
    return out;
  }

  /* ================================================================
   * 原始返回日志（诊断用）
   *
   * 为什么需要它：115 的 WAF 拦截页、未登录跳转页、CDN 错误页返回的都是 HTML，
   * 前端一律只能看到「接口返回非 JSON」这一句话 —— 而这句话区分不出
   * 「UA 被拦 / 没登录 / 链接失效 / 网络异常」中的哪一种。
   * 这里包一层 request，把每次请求真正收到的正文，连同请求元信息
   *（实际发出的 UA、走了哪个传输层、HTTP 状态码、Content-Type）原样留下来，
   * 界面上直接上屏 + 一键复制。排查时就不用靠猜。
   * ================================================================ */
  var RAWLOG_KEY = "115RawLog";
  var RAWLOG_MAX = 10;      // 最多留多少条请求，防止存储无限膨胀
  var RAWLOG_BODY = 2000;   // 单条正文最多留多少字符

  var rawLogMem = null;

  function rawLogFromStore() {
    try {
      var s = _stGet(RAWLOG_KEY, "");
      if (!s) return [];
      var a = JSON.parse(s);
      return (a && a.length) ? a : [];
    } catch (e) { return []; }
  }

  function rawLogSave(a) { try { _stSet(RAWLOG_KEY, JSON.stringify(a)); } catch (e) { } }

  // ⚠ 读取一律走内存副本：成功请求只进内存、只有失败才落盘，
  //   所以「直接读存储」会看不到失败之前刚发过的那些成功请求（断链）。
  function rawLogLoad() {
    if (rawLogMem === null) rawLogMem = rawLogFromStore();
    return rawLogMem;
  }

  function rawLogClock() {
    try {
      var d = new Date();
      function p2(n) { return (n < 10 ? "0" : "") + n; }
      return p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds());
    } catch (e) { return ""; }
  }

  function rawLogRecord(e) {
    try {
      var a = rawLogLoad();
      a.push(e);
      while (a.length > RAWLOG_MAX) a.shift();
      // 只在记录「不 OK」时才落盘：正常请求也留在数组里（一出失败就一并落盘，
      // 于是能顺带看到失败之前都发过哪些请求），但不必每次请求都写一遍存储。
      if (!e.ok || e.err) rawLogSave(a);
    } catch (err2) { }
  }

  function rawLogFromRequest(client, method, url, opts, res, threw) {
    var fullUrl = "";
    try { fullUrl = buildQuery(url, opts && opts.params); } catch (e) { fullUrl = String(url); }
    var ua = "";
    try { ua = client.ua || ""; } catch (e) { }
    var h = (opts && opts.headers) || {}, k;
    for (k in h) {
      if (Object.prototype.hasOwnProperty.call(h, k) && String(k).toLowerCase() === "user-agent") ua = h[k];
    }
    var ck = 0;
    try { var cs = client.cookieString(); ck = cs ? String(cs).length : 0; } catch (e) { }
    var tr = "custom";
    try { if (client.transport && client.transport._tag) tr = client.transport._tag; } catch (e) { }
    var text = (res && res.text !== undefined && res.text !== null) ? String(res.text) : "";
    var ok = !!(res && res.json);
    var body = "";
    if (!ok) {
      body = text;
      if (body.length > RAWLOG_BODY) body = body.slice(0, RAWLOG_BODY) + "\n…[已截断，正文共 " + text.length + " 字符]";
    }
    rawLogRecord({
      t: rawLogClock(),
      m: String(method || "GET").toUpperCase(),
      u: fullUrl,
      ua: String(ua || ""),
      tr: tr,
      ck: ck,
      st: (res && res.status !== undefined) ? res.status : (threw ? "未发出" : "-"),
      ct: (res && res.headers && (res.headers["content-type"] || res.headers["Content-Type"])) || "",
      len: text.length,
      ok: ok,
      err: threw ? String(threw.message || threw) : "",
      body: body
    });
  }

  // 只记录、不改行为。传输层抛错也要记下来 —— 否则「请求根本没发出去」这种情况看不到。
  (function () {
    var orig = Pan115Client.prototype.request;
    Pan115Client.prototype.request = function (method, url, opts) {
      var res = null, threw = null;
      try { res = orig.call(this, method, url, opts); } catch (e) { threw = e; }
      try { rawLogFromRequest(this, method, url, opts, res, threw); } catch (e2) { }
      if (threw) throw threw;
      return res;
    };
  })();

  function rawLogEntryLines(e, idx, maxBody) {
    var L = [];
    L.push("[" + idx + "] " + e.m + " " + e.u);
    L.push("    时间 " + e.t + " · 传输层 " + e.tr + " · Cookie " + (e.ck ? (e.ck + " 字节") : "无"));
    L.push("    实际 UA: " + (e.ua || "(空)"));
    L.push("    HTTP " + e.st + " · Content-Type: " + (e.ct || "(无)") + " · 正文 " + e.len + " 字符");
    if (e.err) L.push("    传输异常: " + e.err);
    if (e.ok) { L.push("    [OK] JSON 可解析"); return L; }
    L.push("    [FAIL] 不是 JSON —— 下面是接口原样返回的内容：");
    L.push("    ──── 原始返回开始 ────");
    var body = String(e.body || "");
    if (maxBody && body.length > maxBody) body = body.slice(0, maxBody) + "…[显示已截断]";
    var bl = body.split("\n");
    for (var j = 0; j < bl.length; j++) L.push("    | " + bl[j]);
    L.push("    ──── 原始返回结束 ────");
    return L;
  }

  // 规则构建号来自页面全局 MY_RULE（Node 测试环境里没有，退化成 "?"）。
  // 日志头部必须带上它：用户贴出来时才能确认跑的到底是哪一版规则。
  function rawLogBuild() {
    try {
      if (typeof MY_RULE !== "undefined" && MY_RULE && MY_RULE.version) return String(MY_RULE.version);
    } catch (e) { }
    return "";
  }

  function rawLogDump(onlyFail) {
    var a = rawLogLoad(), L = [], shown = 0, i, j;
    L.push("===== 115 请求日志 · 规则构建 #" + (rawLogBuild() || "?") + " · 驱动库 " + VERSION + " =====");
    L.push("共 " + a.length + " 条请求记录（旧 -> 新）" + (onlyFail ? "，下面只列失败的那些" : ""));
    for (i = 0; i < a.length; i++) {
      if (onlyFail && a[i].ok) continue;
      shown++;
      L.push("");
      var el = rawLogEntryLines(a[i], i + 1, 0);
      for (j = 0; j < el.length; j++) L.push(el[j]);
    }
    if (!shown) L.push("（没有符合条件的记录）");
    return L.join("\n");
  }

  function rawLogLastFail(maxBody) {
    var a = rawLogLoad(), i;
    for (i = a.length - 1; i >= 0; i--) {
      if (!a[i].ok) return rawLogEntryLines(a[i], i + 1, maxBody || 0).join("\n");
    }
    return "";
  }

  function rawLogClear() {
    rawLogMem = [];
    rawLogSave([]);
    return true;
  }

  function rawLogCount() { try { return rawLogLoad().length; } catch (e) { return 0; } }

  return {
    VERSION: VERSION,
    diag: {
      dump: rawLogDump,          // 全部请求日志（含失败的原始正文）
      lastFail: rawLogLastFail,  // 最近一次失败请求的明细，可直接上屏
      count: rawLogCount,
      clear: rawLogClear
    },
    UA: UA,
    API: API,
    ERR: ERR,
    LoginApp: LoginApp,
    Credential: Credential,
    Pan115Client: Pan115Client,
    m115: m115,
    _big: BIG,
    hash: { bytesToHex: bytesToHex, b64Encode: b64Encode, b64Decode: b64Decode },
    cache: {
      get: dlCacheGet, put: dlCachePut, remove: dlCacheRemove, clear: dlCacheClear, list: dlCacheList,
      expiryOf: dlCacheExpiry, TTL: DL_CACHE_TTL,
      // 供测试注入内存实现
      _mem: _memStore
    },
    player: { resolve: resolvePlayUrl },
    share: {
      parse: parseShareLink, isLink: isShareLink, looksLikeCode: looksLikeShareCode,
      // 归一化：把调用方原样传进来的文本（链接或裸码）变成 { sc, rc }。
      // 分享页内部用它，外部程序只需传 rule + 原文。
      normalize: normalizeShareInput,
      resolvePlay: resolveSharePlayUrl,
      recordTransfer: recordShareTransfer,
      cleanupTransfers: cleanupShareTransfers,
      pendingTransfers: shareTransferList
    },
    newClient: newClient,
    tool: { formatSize: formatSize, fileKind: fileKind, kindEmoji: kindEmoji },
    utils: {
      utf8Encode: utf8Encode, utf8Decode: utf8Decode,
      concatBytes: concatBytes, sliceBytes: sliceBytes, randomBytes: randomBytes,
      nowSeconds: nowSeconds, nowMilli: nowMilli, rfc1123: rfc1123,
      buildQuery: buildQuery, formEncode: formEncode,
      toInt: toInt, toNum: toNum, fileFromInfo: fileFromInfo
    }
  };
});

  }).call(__root);
  return module.exports;
})();

(function(api){
  var VERSION = "2.0.0-test.3";
  var BUILD = 2026122303;
  var DIR = "hiker://files/tiankong/Pan115";
  var RULE_NAME = '115.简';
  var ICON_B64 = {"logo":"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","files":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAIAUlEQVR42u2dy08bVxTG2bPJGicEEoPB2F6wR2rLH9FWbYUU4ubRBEJICCG8/Ijcqijkheqq6rILGjVpUidtHo1XqMquSltWLuQFJhBj4+dMm/pUZ3wNhDCD7XvHnhnfI31rrn8fXF/mnvNNTQ0vXrx48dqubO50u82V7rK50j6bKz1tc6VnbOOpUNt4KtI2nhLbxlPZtjFUUmwbS0asY8mQdTQ5Yx1NTltHEz7rSKLLOpJo5yQLLLsn02F3Z1x2dyZoc6dFmysNb2g8BW2bNYZKSrKiRvNKgHVkQ60jcbF1OB5sHY67WofjHZz0m9A77Z6M3+7JhO3uDKBs7i3g6eBD6/AWnVsLt5xb87ecW+usTuheYZfdIwzYPZlZuycDksoHH1ryGpI02zIUG2gZiu0yPHiHVzDZvcKE3SOI6+ArCx9ahmKSLGdjouVsbMJyNmYyIvhah1fw2b1C1u4RQIPwNymatQxGfZbBaK1R4DsdXiFs9yJ4zcMHy+C6ws2DUaeewVscXiHgQPD6gw/NqDOrqEDzmVWLHn/rRQPAz2lgVWweWHXqBb4fwRsIvqSmgQjKr13w50WTwysEDQwfmk5LCjadjpi0Br/d4RVCVQCf6FXIfOpVu1bgdzi8QqSK4IP5lKSI+dSrDi3AT1Qh/LwS5v6VjkpuO5Eqhg/m/hVUxNy/0l6JL9wQh5/T/pMrof0nl03lPGoGOfx1+LD/5DIqyM/5lYOfU9+yX234Tg5fFr6kfX0vnWrBtxjs8YIa8FHivhMvLWoYEODwd4QP+05ICqiy9XD4BcHPqXfJyQp+rU6f51cSPjT2LoUbe5dqWRjg4/CLhp+Xj8UdbpbDLwk+NPYsZRt7wqX/g0Yu0Dn80uBDY08YNUHTOsKke+G9CykYuyXAVPAfmAqKMPVwQ1e306/CWxq9kYZ3v4jrDT5KbDgeLr7lhfTtUMNH6CzrygNBT/Ch4bikgVI61ma1Bn/DhIye4EPD8cXZUtoFqbcdNeudz9f0Aj+nY4udxRjgp/3CxT1fzRq9ntITfJS/GAOoG2XV2n42b0M6gg97jy2Gi2kRpz5q4mlHVQPuZ/QEH/Z+toDa+fqS9OdTn/PxiKlmPfr7X8mEvC7fT+d0bwfdTa3r0hZ5biTgo6moWvBRrkIMCLL4J0ttA9SshehryQzG8FE735qxmkzRswH5uveHAE19zODD3qMLYiEzWUweL1w1gAGSCY8FVvCh/ugLlHwHBRmIY/JsZ+xmBoxS7utxVvBRXUoG+Fg9WHvvy4RhDFhYfc0KPtQfeeFTMmCa1VPNrm9TYKT68EqEBXyoP/J8WsmAGVaPlH23hQJOGwDfPQKYfFA54c/Hdey4Df0QZwEfNSNvQG4ImsnzfHyErFT44esHtSNcj1JdvJNgAR/qDz8PyRpAJtCZXKYoGaA1+IWYkDOAGj7sOfw8omSAyOomS84A/HPXIvy85LajdQPo4KNEJQOyrK4R5QzAPRc/qHkYoP9aZff/vHAduB5cF65P1gB6+LDn8LOsvAG54Asmd7hyBuAH/uAbgPCatk45uB5cl9w2lDeAEj7sOaRogJQ6wuQCXc6Ayw+1B3+zCbg+OQMYwEeJSgZEWHUvyBlw9y9tn/fl1jeJBtDDR8l/CZO8HSatI3h5vl39NqdtA+TWN3k7zgI+7D70TP4YSsKOmPTtGNqA0uHD7k+fzigZMM2qacqwBtDBR00rGCDFfDHpWMM7W8MZQA8fJf8wjmSsMWkXNKIBDOCjupQMaGfVq2loA0qHD7udT5VHWknAHXWjrGENoIMv7ngnTNIFqbuU5Qx4/ELbBsitTzKADj6YnE+ChRjgYtEijq0i21VU4/c0cuubDMRp4aNchRjQwaI/X84ArISgTfhK65oMrNHCB9PBJ4XlSpBcTarhiPM/pUr+sFqDjzV+LUoLP1xwbygJNaWaTPnk63hBf+645+IXX6WEP7+QbfH9C8s08FH+YgzoZDEWtBj9zzBdEZTwUcWl9JJEWaqZLO8tY3RGjH8fpYU/W/SEDInzpZ7Juv+nvjvk7v6epoUPpoPzA6UYsIvE+VLNZLWc0a8JCL/hKDV80dQ9X1ouNclSZjIQ572Z1M13Au75DLYdhA+m7vnSxlSJASaSpcxsIO7jr2Lg/TG5bX/+pV/ySr6tn5Nw8S0lNnRne+FNFv4Xq6hAXDrn41GTwWlnM/xsXfc8XZIWCbLW20Acqwt0GvhQ1z1PF1VADKglQdYcfnHww3Xd82wS2DFFnMMvCj6KbXIWSRHn8AuDzzawiRhgISniHL4yfLGue16duHuMcOfwFeGz33q2Fka4c/iy8MsTb08i3Dn8N+GXJ7iVGGAiEe4cfk6hugNz5X2nAObnkwj3aocfqTswV5l3CWB+Polwr1b4iboDc5V9hwDm55MI92r8zdfGeykxP59EuFfTnq+tt7Rifj5GuFfDaafsX7hFGdG37Ofn/AoXRriTFHEjPV7Q12sNMcIdU8SN8GBNtWc7ZTGid8lJgqz1+Dxfvy/z3FyYIo5B1iRLWevw8RrRx+wyRVNG9IRNmKVM4ny1Bh+7Fyao73D1UJiljHG+mCirAfiz2LdTcuuI7s04ttiJoaaYq1lG+GHs1Sy6XdDohbmaGO2I6YIYcMcQvojDEdifX3CLOK+aGgy4w4w1jPnCpCkMO8K8HYx8wdQRDL7A7AUc/8cJdByCxjlcHAXFaUQciNtxJosXL168qrf+B5qkc38ldlhKAAAAAElFTkSuQmCC","offline":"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","share":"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","recent":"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","account":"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","search":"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","recycle":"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","starred":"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","settings":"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"};

  var BRAND = '#1E78FF';
  var BRAND_LIGHT = '#EEF5FF';
  var IDLE = '#0A777785';
  var RIGHT = 'hiker://images/icon_right5';

  /* ---------------- Local PNG Icon Cache ---------------- */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'logo');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined' && Packages.java && Packages.android){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = Packages.android.util.Base64.decode(b64, 0);
            var fos = new Packages.java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(_c){} }
          }
          if(f.exists() && Number(f.length()) >= 100){
            _iconCache[name] = 'file://' + realPath;
            return _iconCache[name];
          }
        }
      }
    }catch(e){}
    _iconCache[name] = 'data:image/png;base64,' + b64;
    return _iconCache[name];
  }

  /* ---------------- Core Helpers ---------------- */
  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function isArr(v){ return Object.prototype.toString.call(v) === '[object Array]'; }
  function enc(v){ return encodeURIComponent(s(v)); }
  function dec(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function gi(k, d){ try{ var x = getItem(k, d == null ? '' : String(d)); return x == null ? (d == null ? '' : String(d)) : String(x); }catch(e){ return d == null ? '' : String(d); } }
  function si(k, v){ try{ setItem(k, String(v == null ? '' : v)); }catch(e){} }
  function ci(k){ try{ clearItem(k); }catch(e){} }
  function rj(k, def){ try{ var x = JSON.parse(gi(k, '')); return x == null ? def : x; }catch(e){ return def; } }
  function wj(k, v){ si(k, JSON.stringify(v)); }
  function setTitle(v){ try{ if(v) setPageTitle(s(v)); }catch(e){} }
  function toastMsg(m){ try{ if(typeof toast === 'function') toast(s(m)); }catch(e){} }
  function safeRefresh(soft){ try{ refreshPage(soft === undefined ? false : soft); }catch(e){ try{ refreshPage(); }catch(e2){} } }
  function q(name, dflt){
    var v = '';
    try{ v = s(getParam(name, '')); }catch(e){}
    if(v){
      if(/%[0-9A-Fa-f]{2}/.test(v)) v = dec(v.replace(/\+/g, ' '));
      return v;
    }
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] !== undefined && MY_PARAMS[name] !== null && s(MY_PARAMS[name]) !== ''){
        var mv = s(MY_PARAMS[name]);
        return /%[0-9A-Fa-f]{2}/.test(mv) ? dec(mv) : mv;
      }
    }catch(e2){}
    return dflt === undefined ? '' : s(dflt);
  }
  function pageNo(){
    var n = 1;
    try{ if(typeof MY_PAGE !== 'undefined' && MY_PAGE !== null && MY_PAGE !== ''){ var p = parseInt(MY_PAGE, 10); if(!isNaN(p) && p > 0) n = p; } }catch(e){}
    if(n === 1){
      try{ var p2 = s(getParam('page', '')); if(/^\d+$/.test(p2) && parseInt(p2, 10) > 0) n = parseInt(p2, 10); }catch(e2){}
    }
    return n;
  }
  function ruleTitle(){
    try{ if(typeof MY_RULE === 'object' && MY_RULE && MY_RULE.title) return s(MY_RULE.title); }catch(e){}
    return RULE_NAME;
  }
  var PAGED_PATHS = { '115List': 1, '115FileManage': 1, '115Search': 1, '115Share': 1, '115Offline': 1, '115OfflineCenter': 1, '115OfflineTargetPicker': 1, '115Recycle': 1, '115FileBatch': 1, '115FolderPicker': 1, '115FolderSearch': 1 };
  function route(path, params){
    var a = [];
    if(PAGED_PATHS[path]) a.push('page=fypage');
    a.push('rule=', 'simple=true');
    params = params || {};
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
        a.push(enc(k) + '=' + enc(s(params[k])));
      }
    }
    return 'hiker://page/' + path + '?' + a.join('&');
  }
  function fmtSize(n){ try{ return api.tool.formatSize(Number(n || 0)); }catch(e){ return ''; } }
  function pad2(n){ return n < 10 ? ('0' + n) : String(n); }
  function fmtDate(v){
    if(v === undefined || v === null || v === '') return '';
    try{
      var dt = (v && typeof v.getTime === 'function') ? v : null;
      if(!dt){
        if(/^\d+$/.test(s(v))){
          var num = Number(v);
          if(num < 100000000000) num *= 1000;
          dt = new Date(num);
        } else {
          dt = new Date(s(v));
        }
      }
      if(!dt || isNaN(dt.getTime())) return s(v);
      return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
    }catch(e){ return s(v); }
  }
  function fmtTime(v){
    if(v === undefined || v === null || v === '') return '';
    try{
      var dt = (v && typeof v.getTime === 'function') ? v : null;
      if(!dt){
        var num = Number(v);
        if(isNaN(num) || num <= 0) return fmtDate(v);
        if(num < 100000000000) num *= 1000;
        dt = new Date(num);
      }
      if(!dt || isNaN(dt.getTime())) return s(v);
      return pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate()) + ' ' + pad2(dt.getHours()) + ':' + pad2(dt.getMinutes());
    }catch(e){ return ''; }
  }
  function fmtLeft(v){
    var sec = Math.floor(Number(v || 0));
    if(sec <= 0) return '';
    if(sec >= 86400) return Math.ceil(sec / 86400) + '天';
    if(sec >= 3600) return Math.ceil(sec / 3600) + '小时';
    if(sec >= 60) return Math.ceil(sec / 60) + '分钟';
    return sec + '秒';
  }
  function kindOf(f){
    if(f && f.isDirectory) return 'folder';
    var k = '';
    try{ k = api.tool.fileKind(s(f && f.name)); }catch(e){}
    if(k === 'doc') return 'document';
    return k || 'other';
  }
  function kindLabel(k){
    var m = { folder: '文件夹', video: '视频', image: '图片', audio: '音频', document: '文档', archive: '压缩包', other: '文件' };
    return m[k] || '文件';
  }
  function iconForKind(k){
    if(k === 'folder') return localIcon('files');
    if(k === 'video') return localIcon('recent');
    if(k === 'archive') return localIcon('offline');
    if(k === 'audio') return localIcon('share');
    return localIcon('files');
  }
  function firstVal(o, keys, def){
    if(!o || typeof o !== 'object') return def;
    for(var i = 0; i < keys.length; i++){
      var k = keys[i];
      if(o[k] !== undefined && o[k] !== null && o[k] !== '') return o[k];
    }
    return def;
  }
  function parseTrail(raw, cid, cname){
    var a = [];
    try{ a = JSON.parse(s(raw || '[]')); if(!isArr(a)) a = []; }catch(e){ a = []; }
    if(!a.length) a.push({ id: '0', name: '我的文件' });
    var last = a[a.length - 1] || {};
    if(s(last.id) !== s(cid)) a.push({ id: s(cid), name: s(cname || '文件夹') });
    if(a.length > 16) a = a.slice(a.length - 16);
    return a;
  }
  function trailText(a){
    var out = [];
    for(var i = 0; i < (a || []).length; i++) out.push(s((a[i] && a[i].name) || '?'));
    return out.join(' › ');
  }
  function tab(title, active, url, colType){
    return {
      title: s(title),
      url: url,
      col_type: colType || 'scroll_button',
      extra: { lineVisible: false, backgroundColor: active ? BRAND : IDLE, textColor: active ? '#FFFFFF' : '' }
    };
  }
  function section(title, moreTitle, moreUrl){
    if(moreTitle && moreUrl) return { title: s(title), desc: s(moreTitle), url: moreUrl, col_type: 'text_1', extra: { lineVisible: false } };
    return { title: s(title), url: 'hiker://empty', col_type: 'text_1', extra: { lineVisible: false } };
  }
  function emptyBox(title, desc, url){
    return { title: s(title || '暂无内容'), desc: s(desc || ''), url: url || 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } };
  }
  function errorBox(msg){
    return [
      { title: '请求失败', desc: s(msg || '请检查网络或登录状态'), url: 'hiker://empty', col_type: 'text_1', extra: { lineVisible: false } },
      { title: '刷新重试', url: $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; }), col_type: 'flex_button', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } },
      { title: '账号与重新登录', url: route('115AccountCenter'), col_type: 'flex_button', extra: { lineVisible: false, backgroundColor: IDLE } },
      { title: '查看诊断日志', url: route('115AccountDiag'), col_type: 'flex_button', extra: { lineVisible: false, backgroundColor: IDLE } }
    ];
  }
  function isLogged(){ return !!trim(gi('115Cookie', '')); }
  function baseClient(cookieOverride){
    return api.newClient(true, cookieOverride || undefined);
  }
  function webClient(cookieOverride){
    var c = api.newClient(true, cookieOverride || undefined);
    c.setUserAgent(api.UA.UAChrome);
    return c;
  }
  function driveView(){ return gi('115DriveViewV1', 'list') === 'poster' ? 'poster' : 'list'; }

  /* ---------------- Built-in Modules: PlayStore / FileOps / BatchOps ---------------- */
  var playStore = (function(){
    var R_KEY = '115PlayRecentV2', F_KEY = '115PlayFavoriteV2';
    function list(type){ var a = rj(type === 'fav' ? F_KEY : R_KEY, []); return isArr(a) ? a : []; }
    function save(type, a){ wj(type === 'fav' ? F_KEY : R_KEY, isArr(a) ? a : []); }
    function isFav(fid){
      fid = s(fid);
      if(!fid) return false;
      var a = list('fav');
      for(var i = 0; i < a.length; i++) if(s(a[i] && a[i].fid) === fid) return true;
      return false;
    }
    function record(obj){
      obj = obj || {};
      var fid = s(obj.fid);
      if(!fid) return;
      var entry = {
        fid: fid, pc: s(obj.pc), name: s(obj.name || '视频').slice(0, 200),
        size: Number(obj.size || 0), thumb: s(obj.thumb),
        sourceCid: s(obj.sourceCid), sourceName: s(obj.sourceName),
        trail: s(obj.trail), playAt: Date.now()
      };
      var a = list('recent'), out = [entry];
      for(var i = 0; i < a.length && out.length < 50; i++) if(a[i] && s(a[i].fid) !== fid) out.push(a[i]);
      save('recent', out);
    }
    function toggleFav(raw){
      var x = typeof raw === 'string' ? JSON.parse(raw || '{}') : (raw || {});
      var fid = s(x.fid);
      if(!fid) return 'toast://缺少文件 ID';
      var a = list('fav'), found = false, out = [];
      for(var i = 0; i < a.length; i++){
        if(a[i] && s(a[i].fid) === fid){ found = true; continue; }
        out.push(a[i]);
      }
      if(!found){
        out.unshift({
          fid: fid, pc: s(x.pc), name: s(x.name || '视频').slice(0, 200),
          size: Number(x.size || 0), thumb: s(x.thumb),
          sourceCid: s(x.sourceCid), sourceName: s(x.sourceName),
          trail: s(x.trail), favAt: Date.now()
        });
        if(out.length > 100) out = out.slice(0, 100);
      }
      save('fav', out);
      return found ? 'toast://已取消收藏视频' : 'toast://已收藏视频';
    }
    function play(payloadStr){
      var x = {};
      try{ x = typeof payloadStr === 'string' ? JSON.parse(payloadStr || '{}') : (payloadStr || {}); }catch(e){}
      if(!x.kind) x.kind = 'video';
      return api.player.resolve(JSON.stringify(x));
    }
    return { list: list, save: save, isFav: isFav, record: record, toggle: toggleFav, toggleFav: toggleFav, play: play };
  })();

  var fileOps = (function(){
    function mkdir(parentId, name){
      name = trim(name);
      if(!name) return { ok: false, error: '名称不能为空' };
      try{
        var c = webClient();
        var cid = c.mkdir(s(parentId || '0'), name);
        return { ok: true, cid: s(cid), name: name };
      }catch(e){ return { ok: false, error: s(e && e.message || e) }; }
    }
    function rename(fid, newName, oldName){
      newName = trim(newName);
      if(!fid) return { ok: false, error: '缺少文件 ID' };
      if(!newName) return { ok: false, error: '新名称不能为空' };
      if(oldName && newName === s(oldName)) return { ok: true, name: newName };
      try{
        var c = webClient();
        c.rename(s(fid), newName);
        return { ok: true, name: newName };
      }catch(e){ return { ok: false, error: s(e && e.message || e) }; }
    }
    return { mkdir: mkdir, rename: rename };
  })();

  var batchOps = (function(){
    function load(key){ var o = rj(s(key), {}); return (o && typeof o === 'object') ? o : {}; }
    function save(key, map){ wj(s(key), map || {}); }
    function clear(key){ wj(s(key), {}); }
    function ids(map){
      var out = [];
      for(var k in (map || {})) if(Object.prototype.hasOwnProperty.call(map, k) && map[k]) out.push(s(k));
      return out;
    }
    function count(map){ return ids(map).length; }
    function exec(op, idList, sourceCid, targetCid){
      var all = [];
      for(var i = 0; i < (idList || []).length; i++){ var id = s(idList[i]); if(id) all.push(id); }
      if(!all.length) return { ok: false, count: 0, error: '没有已选项目' };
      if(all.length > 1000) return { ok: false, count: 0, error: '一次最多处理 1000 项，请分批操作' };
      if(op === 'move' && s(sourceCid || '0') === s(targetCid || '0')) return { ok: false, count: 0, error: '目标目录与当前目录相同' };
      for(var j = 0; j < all.length; j++){
        if((op === 'move' || op === 'copy') && all[j] === s(targetCid || '')) return { ok: false, count: 0, error: '不能将文件夹操作到它自身' };
      }
      var done = 0;
      try{
        var c = webClient(), size = 100;
        for(var p = 0; p < all.length; p += size){
          var part = all.slice(p, p + size);
          if(op === 'delete') c.del(part);
          else if(op === 'copy') c.copy(s(targetCid || '0'), part);
          else if(op === 'move') c.move(s(targetCid || '0'), part);
          else throw new Error('不支持的操作：' + op);
          done += part.length;
        }
        return { ok: true, count: done, mode: 'native-webapi' };
      }catch(ex){ return { ok: false, count: done, error: s(ex && ex.message || ex) }; }
    }
    return { load: load, save: save, clear: clear, ids: ids, count: count, exec: exec };
  })();

  /* ---------------- Offline Save Target Helpers (100% Preserved Priority) ---------------- */
  function savedCustomTarget(){
    var cid = trim(gi('115OfflineCustomCid', '0'));
    var name = trim(gi('115OfflineCustomName', ''));
    var trail = gi('115OfflineCustomTrail', '');
    return (cid && cid !== '0') ? { id: cid, name: name || '自定义目录', trail: trail, mode: 'custom' } : null;
  }
  function savedTargetInfo(){
    var cust = savedCustomTarget();
    if(cust) return cust;
    var h = trim(gi('115HikerVisionCid', '0'));
    if(h && h !== '0') return { id: h, name: '海阔视界', trail: '', mode: 'auto' };
    var cc = trim(gi('115CloudDownloadCid', '0'));
    if(cc && cc !== '0') return { id: cc, name: '云下载/离线下载', trail: '', mode: 'auto' };
    return { id: '0', name: '根目录', trail: '', mode: 'auto' };
  }
  function resolveOfflineTargetCid(c){
    var cust = savedCustomTarget();
    if(cust){ si('115OfflineTargetMode', 'custom'); return cust.id; }
    var h = trim(gi('115HikerVisionCid', '0'));
    if(h && h !== '0'){ si('115OfflineTargetMode', 'hiker-cache'); return h; }
    var cloudFound = '';
    try{
      var r = c.getFiles('0', { offset: 0, pageSize: 120, order: 'file_name', asc: '1', showDir: '1' });
      var a = (r && r.files) || [];
      for(var i = 0; i < a.length; i++){
        var f = a[i] || {};
        if(!f.isDirectory) continue;
        var nm = trim(f.name), id = s(f.fileId);
        if(!id) continue;
        if(nm === '海阔视界'){
          si('115HikerVisionCid', id);
          si('115OfflineTargetMode', 'hiker-root');
          return id;
        }
        if(!cloudFound && /^(云下载|离线下载)$/i.test(nm)) cloudFound = id;
      }
    }catch(e){}
    if(cloudFound){
      si('115CloudDownloadCid', cloudFound);
      si('115OfflineTargetMode', 'cloud-root-fallback');
      return cloudFound;
    }
    var cachedCloud = trim(gi('115CloudDownloadCid', '0'));
    if(cachedCloud && cachedCloud !== '0'){
      si('115OfflineTargetMode', 'cloud-cache-fallback');
      return cachedCloud;
    }
    si('115OfflineTargetMode', 'root-fallback');
    return '0';
  }

  /* ---------------- Magnet BTIH Helpers ---------------- */
  function base32ToHex(str){
    var alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', bits = '', out = '', t = s(str).toUpperCase().replace(/=+$/g, '');
    for(var i = 0; i < t.length; i++){
      var n = alpha.indexOf(t.charAt(i));
      if(n < 0) return '';
      bits += ('00000' + n.toString(2)).slice(-5);
    }
    for(var j = 0; j + 8 <= bits.length; j += 8) out += ('0' + parseInt(bits.slice(j, j + 8), 2).toString(16)).slice(-2);
    return out.length === 40 ? out.toLowerCase() : '';
  }
  function btihOf(str){
    var raw = s(str);
    try{ raw = decodeURIComponent(raw); }catch(e){}
    var m = /(?:^|[?&])xt=urn:btih:([A-Za-z0-9]+)/i.exec(raw);
    if(!m) return '';
    var h = s(m[1]);
    if(/^[0-9a-f]{40}$/i.test(h)) return h.toLowerCase();
    if(/^[A-Z2-7]{32}$/i.test(h)) return base32ToHex(h);
    return '';
  }
  function isNoiseName(name){
    return /(sample|preview|trailer|teaser|promo|readme|试看|试播|预告|花絮|广告|宣传|二维码|广告片|福利片)/i.test(s(name));
  }
  function naturalCompare(a, b){
    var aa = s(a && a.name).toLowerCase().split(/(\d+)/);
    var bb = s(b && b.name).toLowerCase().split(/(\d+)/);
    var n = Math.max(aa.length, bb.length);
    for(var i = 0; i < n; i++){
      var x = aa[i] === undefined ? '' : aa[i], y = bb[i] === undefined ? '' : bb[i];
      var xn = /^\d+$/.test(x), yn = /^\d+$/.test(y);
      if(xn && yn){ var dx = parseInt(x, 10), dy = parseInt(y, 10); if(dx !== dy) return dx - dy; }
      else if(x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }

  /* ---------------- File List Helpers ---------------- */
  var FM_SORTS = [
    { o: 'file_name', a: '1', t: '名称↑' },
    { o: 'file_name', a: '0', t: '名称↓' },
    { o: 'user_utime', a: '0', t: '时间↓' },
    { o: 'user_utime', a: '1', t: '时间↑' },
    { o: 'file_size', a: '0', t: '大小↓' },
    { o: 'file_size', a: '1', t: '大小↑' }
  ];
  var FM_FILTERS = [
    { k: 'all', t: '全部' },
    { k: 'folder', t: '文件夹' },
    { k: 'video', t: '视频' },
    { k: 'image', t: '图片' },
    { k: 'audio', t: '音频' },
    { k: 'document', t: '文档' },
    { k: 'archive', t: '压缩包' },
    { k: 'other', t: '其它' }
  ];
  function matchFilter(f, key){
    if(key === 'all') return true;
    if(key === 'folder') return !!(f && f.isDirectory);
    if(f && f.isDirectory) return false;
    var k = kindOf(f);
    if(key === 'other') return k !== 'video' && k !== 'image' && k !== 'audio' && k !== 'document' && k !== 'archive';
    return k === key;
  }
  function isFavDir(id){
    var a = rj('115FMFavoriteDirsV1', []);
    if(!isArr(a)) return false;
    for(var i = 0; i < a.length; i++) if(s(a[i] && a[i].id) === s(id)) return true;
    return false;
  }
  function saveRecentDir(id, name, trailJson){
    if(!id || s(id) === '0') return;
    var a = rj('115FMRecentDirsV1', []);
    if(!isArr(a)) a = [];
    var out = [{ id: s(id), name: s(name || '文件夹'), trail: s(trailJson), at: Date.now() }];
    for(var i = 0; i < a.length && out.length < 12; i++){
      if(a[i] && s(a[i].id) !== s(id)) out.push(a[i]);
    }
    wj('115FMRecentDirsV1', out);
  }
  function buildFileItem(f, cid, cname, trailJson, colType){
    var fid = s(f.fileId), name = s(f.name || '未命名'), isDir = !!f.isDirectory, k = kindOf(f);
    var mt = f.updateTime || f.userUtime || f.user_utime || f.fileMtime || f.mtime || '';
    var ts = fmtDate(mt);
    var desc = isDir ? (ts || '文件夹') : [fmtSize(f.size), ts].filter(Boolean).join(' · ');
    var childTrail = parseTrail(trailJson, cid, cname).slice(0);
    if(isDir){
      childTrail.push({ id: fid, name: name });
      if(childTrail.length > 16) childTrail = childTrail.slice(childTrail.length - 16);
    }
    var childTrailJson = JSON.stringify(childTrail);
    var pic = (!isDir && f.thumbURL) ? s(f.thumbURL) : iconForKind(k);
    var payload = JSON.stringify({
      pc: s(f.pickCode), fid: fid, name: name, size: Number(f.size || 0),
      thumb: s(f.thumbURL), kind: k, sourceCid: s(cid), sourceName: s(cname), trail: s(trailJson)
    });
    var itemUrl = isDir
      ? route('115FileManage', { cid: fid, cname: name, trail: childTrailJson })
      : (k === 'video' || k === 'audio' || k === 'image'
        ? $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, payload)
        : route('115FileInfo', { fid: fid, name: name, dir: '0', size: s(f.size || 0), pc: s(f.pickCode), thumb: s(f.thumbURL), sourceCid: s(cid), sourceName: s(cname), sourceTrail: s(trailJson) }));

    var lc = [];
    lc.push({
      title: '文件详情',
      js: $.toString(function(u){ return u; }, route('115FileInfo', { fid: fid, name: name, dir: isDir ? '1' : '0', size: s(f.size || 0), pc: s(f.pickCode), thumb: s(f.thumbURL), sourceCid: s(cid), sourceName: s(cname), sourceTrail: s(trailJson) }))
    });
    if(isDir){
      lc.push({
        title: isFavDir(fid) ? '取消收藏目录' : '收藏目录',
        js: $.toString(function(id, nm, tr){ return $.require('115Api').ui.toggleFavDirAction(id, nm, tr); }, fid, name, childTrailJson)
      });
    } else if(k === 'video'){
      lc.push({
        title: playStore.isFav(fid) ? '取消收藏视频' : '收藏视频',
        js: $.toString(function(p){ return $.require('115Api').ui.toggleFavVideoAction(p); }, payload)
      });
    }
    lc.push({
      title: '重命名',
      js: $.toString(function(id, nm){ return $.require('115Api').ui.renamePrompt(id, nm); }, fid, name)
    });
    lc.push({
      title: '复制到…',
      js: $.toString(function(id, nm, dir, sz, sc, sn, st){ return $.require('115Api').ui.openSinglePicker('copy', id, nm, dir, sz, sc, sn, st); }, fid, name, isDir, Number(f.size || 0), s(cid), s(cname), s(trailJson))
    });
    lc.push({
      title: '移动到…',
      js: $.toString(function(id, nm, dir, sz, sc, sn, st){ return $.require('115Api').ui.openSinglePicker('move', id, nm, dir, sz, sc, sn, st); }, fid, name, isDir, Number(f.size || 0), s(cid), s(cname), s(trailJson))
    });
    lc.push({
      title: '删除到回收站',
      js: $.toString(function(id, nm, sc){ return $.require('115Api').ui.deletePrompt(id, nm, sc); }, fid, name, s(cid))
    });
    return {
      title: name,
      desc: desc,
      pic_url: pic,
      img: pic,
      col_type: colType || 'icon_1_left_pic',
      url: itemUrl,
      extra: { lineVisible: false, longClick: lc }
    };
  }
  function renderFiles(d, files, cid, cname, trailJson, filterKey){
    var view = driveView(), count = 0;
    if(view === 'poster'){
      var dirs = [], media = [], other = [], i;
      for(i = 0; i < files.length; i++){
        var it = files[i];
        if(!it || !it.fileId || !matchFilter(it, filterKey)) continue;
        count++;
        var k = kindOf(it);
        if(it.isDirectory) dirs.push(it);
        else if(k === 'video' || k === 'image') media.push(it);
        else other.push(it);
      }
      for(i = 0; i < dirs.length; i++) d.push(buildFileItem(dirs[i], cid, cname, trailJson, 'icon_1_left_pic'));
      for(i = 0; i < media.length; i++) d.push(buildFileItem(media[i], cid, cname, trailJson, 'movie_2'));
      for(i = 0; i < other.length; i++) d.push(buildFileItem(other[i], cid, cname, trailJson, 'icon_1_left_pic'));
      return count;
    }
    for(var j = 0; j < files.length; j++){
      var f = files[j];
      if(!f || !f.fileId || !matchFilter(f, filterKey)) continue;
      d.push(buildFileItem(f, cid, cname, trailJson, 'icon_1_left_pic'));
      count++;
    }
    return count;
  }

  /* ---------------- Account Info Helper ---------------- */
  function readQuotaSummary(client){
    var user = null, info = null, userErr = '', infoErr = '';
    try{ if(typeof client.getUser === 'function') user = client.getUser(); }catch(e){ userErr = s(e && e.message || e); }
    try{ if(typeof client.getInfo === 'function') info = client.getInfo(); }catch(e2){ infoErr = s(e2 && e2.message || e2); }
    user = (user && typeof user === 'object') ? user : {};
    info = (info && typeof info === 'object') ? info : {};
    var name = s(firstVal(user, ['userName', 'user_name', 'name'], ''));
    var face = s(firstVal(user, ['face', 'avatar'], ''));
    var vip = Number(firstVal(user, ['vip', 'vip_type', 'Vip'], 0)) > 0;
    var expire = Number(firstVal(user, ['expire', 'Expire'], 0));
    var sp = firstVal(info, ['spaceInfo', 'space_info'], {}) || {};
    function sz(o){
      if(!o || typeof o !== 'object') return { n: 0, t: '' };
      var n = Number(firstVal(o, ['size', 'Size'], 0)) || 0;
      var t = s(firstVal(o, ['sizeFormat', 'size_format', 'SizeFormat'], ''));
      return { n: n, t: t || (n ? fmtSize(n) : '') };
    }
    var total = sz(firstVal(sp, ['allTotal', 'all_total'], {}));
    var used = sz(firstVal(sp, ['allUse', 'all_use'], {}));
    var remain = sz(firstVal(sp, ['allRemain', 'all_remain'], {}));
    var pct = total.n > 0 ? Math.round(used.n * 1000 / total.n) / 10 : 0;
    var quotaText = '';
    if(used.t || total.t || remain.t){
      quotaText = (used.t ? ('已用 ' + used.t) : '') + (total.t ? ((used.t ? ' / ' : '') + total.t) : '') + (remain.t ? (' · 剩余 ' + remain.t) : '') + (total.n ? (' · ' + pct + '%') : '');
    }
    var ok = !userErr && (!!name || !!quotaText || !!firstVal(user, ['user_id', 'userId'], ''));
    return { ok: ok, name: name || '115 用户', face: face, vip: vip, expire: expire ? fmtDate(expire) : '', quotaText: quotaText, userErr: userErr, infoErr: infoErr };
  }

  /* ---------------- 1. Home ---------------- */
  function home(){
    setTitle('115.简');
    var d = [], n = pageNo(), logged = isLogged();
    var cleaned = null;
    if(n === 1 && logged){
      try{ cleaned = api.share.cleanupTransfers(); }catch(e){}
    }
    if(n === 1){
      var statusTitle = '115 网盘', statusDesc = '点击登录（扫码 / 网页 / Cookie）· 公开分享免登录可看', pic = localIcon('logo');
      if(logged){
        try{
          var c0 = baseClient();
          var qSum = readQuotaSummary(c0);
          if(!qSum.ok && qSum.userErr){
            statusTitle = '115 登录需检查';
            statusDesc = qSum.userErr.slice(0, 80) + ' · 点击重新登录';
          } else {
            statusTitle = qSum.name + (qSum.vip ? ' · VIP' : '');
            statusDesc = qSum.quotaText || (qSum.expire ? ('到期 ' + qSum.expire) : (qSum.infoErr ? ('容量读取失败 · 点击管理账号') : '已连接 · 点击管理账号'));
            if(qSum.face) pic = qSum.face;
          }
        }catch(e0){
          statusTitle = '115 会话需验证';
          statusDesc = s(e0 && e0.message || '点击前往账号中心');
        }
      }
      d.push({
        title: statusTitle,
        desc: statusDesc,
        pic_url: pic,
        img: pic,
        col_type: 'avatar',
        url: route('115AccountCenter'),
        extra: { lineVisible: false }
      });

      var navs = [
        ['我的文件', 'files', route('115FileManage', { cid: '0', cname: '我的文件' })],
        ['离线中心', 'offline', route('115OfflineCenter')],
        ['分享链接', 'share', route('115Share')],
        ['最近播放', 'recent', route('115PlayHistory')],
        ['账号设置', 'account', route('115AccountCenter')]
      ];
      for(var ni = 0; ni < navs.length; ni++){
        d.push({ title: navs[ni][0], pic_url: localIcon(navs[ni][1]), img: localIcon(navs[ni][1]), col_type: 'icon_5', url: navs[ni][2], extra: { lineVisible: false } });
      }

      d.push({
        title: '搜索/打开',
        desc: '搜索全盘文件，或粘贴 115 分享 / Magnet / ed2k / HTTP…',
        col_type: 'input',
        url: $.toString(function(){ return $.require('115Api').ui.openInput(input); }),
        extra: { defaultValue: '', titleVisible: true, backgroundColor: BRAND_LIGHT }
      });

      var hcid = gi('115HikerVisionCid', '');
      if(hcid && hcid !== '0') d.push(tab('海阔视界', false, route('115FileManage', { cid: hcid, cname: '海阔视界' })));
      d.push(tab('常用目录', false, route('115FileShortcuts')));
      d.push(tab('视频收藏', false, $('#noLoading#').lazyRule(function(){ setItem('115PlayCenterTabV2', 'fav'); return $.require('115Api').ui.route('115PlayHistory'); })));
      d.push(tab('回收站', false, route('115Recycle')));
      d.push(tab('扫码登录', false, route('115QrLogin')));
      d.push(tab('网页登录', false, route('115WebLogin')));
      d.push(tab(driveView() === 'poster' ? '视图 · 海报' : '视图 · 列表', driveView() === 'poster', $('#noLoading#').lazyRule(function(){ return $.require('115Api').ui.toggleViewAction(); })));
      d.push(tab('设置诊断', false, route('115AccountDiag')));

      if(cleaned && (cleaned.deleted > 0 || cleaned.gone > 0)){
        d.push({ title: '已清理分享临时转存', desc: '删除 ' + cleaned.deleted + ' 个' + (cleaned.gone ? (' · 已失效 ' + cleaned.gone + ' 个') : ''), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      }

      if(logged){
        d.push(section('我的文件', '全部', route('115FileManage', { cid: '0', cname: '我的文件' })));
      } else {
        d.push(section('开始使用', '去登录', route('115AccountCenter')));
        d.push(emptyBox('尚未登录 115 网盘', '上方可直接粘贴公开分享链接；登录后支持个人盘浏览、原画/HLS 秒播与磁链离线。'));
      }
    }

    if(logged){
      var sortIdx = parseInt(gi('115FMSortV1', '0'), 10) || 0;
      if(sortIdx < 0 || sortIdx >= FM_SORTS.length) sortIdx = 0;
      var filterIdx = parseInt(gi('115FMFilterV1', '0'), 10) || 0;
      if(filterIdx < 0 || filterIdx >= FM_FILTERS.length) filterIdx = 0;
      var sort = FM_SORTS[sortIdx], filter = FM_FILTERS[filterIdx];
      var res = null;
      try{
        var c = baseClient();
        res = c.getFiles('0', { offset: (n - 1) * 40, pageSize: 40, order: sort.o, asc: sort.a, showDir: '1', snap: driveView() === 'poster' ? '1' : '0' });
      }catch(ex){
        if(n === 1) d = d.concat(errorBox(s(ex && ex.message || ex)));
        setResult(n === 1 ? d : []);
        return;
      }
      var files = (res && res.files) || [];
      if(n > 1 && !files.length){ setResult([]); return; }
      var sig = files.length + '|' + (files[0] ? files[0].fileId : '');
      var sigKey = '115HomeSig';
      if(n > 1 && sig === gi(sigKey, '')){ setResult([]); return; }
      si(sigKey, sig);
      var trailJson = JSON.stringify([{ id: '0', name: '我的文件' }]);
      var cnt = renderFiles(d, files, '0', '我的文件', trailJson, filter.k);
      if(!cnt && n === 1) d.push(emptyBox(filter.k === 'all' ? '根目录为空' : '当前筛选没有项目'));
    }
    setResult(d);
  }

  /* ---------------- 2. File Manage / List ---------------- */
  function fileManage(){
    var cid = q('cid', '0') || '0';
    var cname = q('cname', '我的文件') || '我的文件';
    var trail = parseTrail(q('trail', ''), cid, cname);
    var trailJson = JSON.stringify(trail);
    var n = pageNo();
    setTitle(cname);
    var d = [];
    if(!isLogged()){
      setResult([emptyBox('115 未登录', '点击前往登录', route('115AccountCenter'))]);
      return;
    }
    var sortIdx = parseInt(gi('115FMSortV1', '0'), 10) || 0;
    if(sortIdx < 0 || sortIdx >= FM_SORTS.length) sortIdx = 0;
    var filterIdx = parseInt(gi('115FMFilterV1', '0'), 10) || 0;
    if(filterIdx < 0 || filterIdx >= FM_FILTERS.length) filterIdx = 0;
    var sort = FM_SORTS[sortIdx], filter = FM_FILTERS[filterIdx];

    if(n === 1){
      saveRecentDir(cid, cname, trailJson);
      d.push({ title: cname, desc: trailText(trail), col_type: 'text_1', url: 'copy://' + cid, extra: { lineVisible: false } });
      var up = trail.length > 1 ? trail[trail.length - 2] : null;
      var upTrail = trail.length > 1 ? trail.slice(0, trail.length - 1) : trail;
      d.push(tab('根目录', cid === '0', route('115FileManage', { cid: '0', cname: '我的文件', trail: JSON.stringify([{ id: '0', name: '我的文件' }]) })));
      d.push(tab('上一级', false, up ? route('115FileManage', { cid: up.id, cname: up.name, trail: JSON.stringify(upTrail) }) : 'toast://已经在根目录'));
      d.push(tab('本目录搜索', false, route('115FolderSearch', { cid: cid, cname: cname, trail: trailJson })));
      d.push(tab('常用', false, route('115FileShortcuts')));
      d.push(tab('＋ 新建', false, $('', '输入新文件夹名称').input(function(pid){ return $.require('115Api').ui.mkdirAction(pid, input); }, cid)));
      d.push(tab('批量', false, route('115FileBatch', { cid: cid, cname: cname, trail: trailJson })));
      d.push(tab('排序 · ' + sort.t, false, $(FM_SORTS.map(function(x){ return x.t; }), sortIdx, '选择排序').select(function(){ return $.require('115Api').ui.setSortAction(input); })));
      d.push(tab('筛选 · ' + filter.t, filter.k !== 'all', $(FM_FILTERS.map(function(x){ return x.t; }), filterIdx, '选择筛选').select(function(){ return $.require('115Api').ui.setFilterAction(input); })));
      d.push(tab(driveView() === 'poster' ? '视图 · 海报' : '视图 · 列表', driveView() === 'poster', $('#noLoading#').lazyRule(function(){ return $.require('115Api').ui.toggleViewAction(); })));
      d.push(tab('回收站', false, route('115Recycle')));
    }

    var res = null;
    try{
      var c = baseClient();
      res = c.getFiles(cid, { offset: (n - 1) * 50, pageSize: 50, order: sort.o, asc: sort.a, showDir: '1', snap: driveView() === 'poster' ? '1' : '0' });
    }catch(ex){
      if(n === 1) d = d.concat(errorBox(s(ex && ex.message || ex)));
      setResult(n === 1 ? d : []);
      return;
    }
    var files = (res && res.files) || [];
    if(n > 1 && !files.length){ setResult([]); return; }
    var sig = files.length + '|' + (files[0] ? files[0].fileId : '');
    var sigKey = '115ListSig_' + cid;
    if(n > 1 && sig === gi(sigKey, '')){ setResult([]); return; }
    si(sigKey, sig);
    var cnt = renderFiles(d, files, cid, cname, trailJson, filter.k);
    if(!cnt && n === 1) d.push(emptyBox(files.length ? '当前筛选下没有项目' : '这里是空的'));
    setResult(d);
  }

  /* ---------------- 3. File Info (Multi-Line Play + Subtitles + Actions) ---------------- */
  function fileInfo(){
    var fid = q('fid', ''), name = q('name', '文件详情'), isDir = q('dir', '0') === '1', size = Number(q('size', '0') || 0);
    var pc = q('pc', ''), thumb = q('thumb', ''), srcCid = q('sourceCid', '0'), srcName = q('sourceName', '我的文件'), srcTrail = q('sourceTrail', '');
    setTitle(name || '文件详情');
    var d = [];
    if(!fid){ setResult([emptyBox('缺少文件信息')]); return; }
    if(!isLogged()){ setResult([emptyBox('115 未登录', '点击前往登录', route('115AccountCenter'))]); return; }

    var detail = null;
    try{
      var c = webClient();
      detail = c.getFile(fid);
    }catch(e){}
    if(detail && detail.fileId){
      if(detail.name) name = s(detail.name);
      if(detail.pickCode) pc = s(detail.pickCode);
      if(detail.size) size = Number(detail.size || 0);
      if(detail.thumbURL) thumb = s(detail.thumbURL);
      isDir = !!detail.isDirectory;
    }
    setTitle(name);
    var k = isDir ? 'folder' : kindOf({ name: name, isDirectory: false });
    var vInfo = null, subInfo = null;
    if(!isDir && k === 'video' && pc){
      try{ var cv = webClient(); vInfo = cv.getVideoInfo(pc); }catch(e1){}
      try{ var cs = webClient(); subInfo = cs.getSubtitles(pc); }catch(e2){}
    }

    if(thumb){
      d.push({
        title: '',
        pic_url: thumb,
        img: thumb,
        col_type: 'pic_1_full',
        url: isDir ? route('115FileManage', { cid: fid, cname: name }) : $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, JSON.stringify({ pc: pc, fid: fid, name: name, size: size, thumb: thumb, kind: k, sourceCid: srcCid, sourceName: srcName, trail: srcTrail })),
        extra: { lineVisible: false }
      });
    }

    var metaParts = [kindLabel(k), !isDir && size > 0 ? fmtSize(size) : ''];
    if(vInfo && vInfo.width && vInfo.height) metaParts.push(vInfo.width + 'x' + vInfo.height);
    if(vInfo && vInfo.duration > 0) metaParts.push(Math.round(vInfo.duration / 60) + ' 分钟');
    if(detail && detail.updateTime) metaParts.push(fmtDate(detail.updateTime));
    d.push({ title: name, desc: metaParts.filter(Boolean).join(' · '), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });

    if(!isDir && k === 'video'){
      var hlsCount = (vInfo && vInfo.lines) ? vInfo.lines.length : 0;
      var hasSub = !!(subInfo && subInfo.url);
      var playPayload = function(mode, prefU){
        return JSON.stringify({ pc: pc, fid: fid, name: name, size: size, thumb: thumb, kind: 'video', mode: mode, withHls: true, preferredUrl: prefU || '', sourceCid: srcCid, sourceName: srcName, trail: srcTrail });
      };
      d.push({
        title: '▶ 立即播放（原画直链优先）',
        desc: '含 ' + (1 + hlsCount) + ' 条线路' + (hasSub ? ' · 自动挂载中文字幕' : '') + ' · 点击即播',
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, playPayload('raw', '')),
        extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
      });
      d.push(tab('原画直链', true, $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, playPayload('raw', ''))));
      if(vInfo && vInfo.lines){
        for(var li = 0; li < vInfo.lines.length; li++){
          var ln = vInfo.lines[li];
          d.push(tab(ln.name, false, $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, playPayload('hls', ln.url))));
        }
      }
      if(hasSub){
        d.push({ title: '外挂字幕', desc: '已检测到 ' + subInfo.list.length + ' 条字幕，播放时自动优先中文', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      }
    }

    var favNow = !isDir && k === 'video' ? playStore.isFav(fid) : isFavDir(fid);
    var favPayload = JSON.stringify({ pc: pc, fid: fid, name: name, size: size, thumb: thumb, sourceCid: srcCid, sourceName: srcName, trail: srcTrail });
    d.push({
      title: favNow ? '取消收藏' : '加入收藏',
      pic_url: localIcon('starred'), img: localIcon('starred'), col_type: 'icon_small_4',
      url: isDir
        ? $('#noLoading#').lazyRule(function(id, nm, tr){ return $.require('115Api').ui.toggleFavDirAction(id, nm, tr); }, fid, name, srcTrail)
        : $('#noLoading#').lazyRule(function(p){ return $.require('115Api').ui.toggleFavVideoAction(p); }, favPayload),
      extra: { lineVisible: false }
    });
    d.push({
      title: isDir ? '打开目录' : '下载文件',
      pic_url: localIcon(isDir ? 'files' : 'offline'), img: localIcon(isDir ? 'files' : 'offline'), col_type: 'icon_small_4',
      url: isDir
        ? route('115FileManage', { cid: fid, cname: name })
        : $('#noLoading#').lazyRule(function(p){ return $.require('115Api').player.resolve(p); }, JSON.stringify({ pc: pc, fid: fid, name: name, kind: 'other' })),
      extra: { lineVisible: false }
    });
    d.push({
      title: '复制信息',
      pic_url: localIcon('share'), img: localIcon('share'), col_type: 'icon_small_4',
      url: 'copy://' + (pc || fid),
      extra: { lineVisible: false }
    });
    d.push({
      title: '移入回收站',
      pic_url: localIcon('recycle'), img: localIcon('recycle'), col_type: 'icon_small_4',
      url: 'confirm://确定把“' + name + '”移入回收站？.js:' + $.toString(function(id, sc){ return $.require('115Api').ui.deleteAction(id, sc); }, fid, srcCid),
      extra: { lineVisible: false }
    });

    d.push(tab('移动到…', false, $('#noLoading#').lazyRule(function(id, nm, dir, sz, sc, sn, st){ return $.require('115Api').ui.openSinglePicker('move', id, nm, dir, sz, sc, sn, st); }, fid, name, isDir, size, srcCid, srcName, srcTrail), 'flex_button'));
    d.push(tab('复制到…', false, $('#noLoading#').lazyRule(function(id, nm, dir, sz, sc, sn, st){ return $.require('115Api').ui.openSinglePicker('copy', id, nm, dir, sz, sc, sn, st); }, fid, name, isDir, size, srcCid, srcName, srcTrail), 'flex_button'));
    d.push(tab('重命名', false, $('', '新名称（当前：' + name + '）').input(function(id, oldN){ return $.require('115Api').ui.renameAction(id, input, oldN); }, fid, name), 'flex_button'));

    d.push(section('属性信息'));
    d.push({ title: '所在目录', desc: srcName || '我的文件', col_type: 'text_1', url: route('115FileManage', { cid: srcCid, cname: srcName, trail: srcTrail }), extra: { lineVisible: false } });
    if(pc) d.push({ title: 'PickCode', desc: pc + '（点击复制）', col_type: 'text_1', url: 'copy://' + pc, extra: { lineVisible: false } });
    d.push({ title: 'File ID', desc: fid + '（点击复制）', col_type: 'text_1', url: 'copy://' + fid, extra: { lineVisible: false } });
    setResult(d);
  }

  /* ---------------- 4. Offline Handoff (115Offline — 100% Preserved Contract) ---------------- */
  function taskStatus(t){
    var st = Number((t && t.status) != null ? t.status : 0);
    if(st === 2 || (t && t.fileId)) return 'done';
    if(st === -1) return 'failed';
    if(st === 1) return 'active';
    return 'waiting';
  }
  function failReason(t){
    var a = ['errorMsg', 'error_msg', 'error', 'message', 'msg', 'reason', 'statusText', 'status_text'];
    for(var i = 0; i < a.length; i++){ var v = t && t[a[i]]; if(v !== undefined && v !== null && trim(v)) return trim(v); }
    return '';
  }
  function taskDesc(t){
    var st = taskStatus(t), parts = [];
    if(st === 'done') parts.push('已完成');
    else if(st === 'failed') parts.push('失败');
    else if(st === 'active') parts.push('下载中');
    else parts.push('等待中');
    var p = Number((t && t.percent) || 0);
    if(st === 'active' && p > 0) parts.push((Math.round(p * 100) / 100) + '%');
    var r = Number((t && t.rateDownload) || 0);
    if(st === 'active' && r > 0) parts.push(fmtSize(r) + '/s');
    var left = fmtLeft((t && t.leftTime) || 0);
    if(st === 'active' && left) parts.push('剩余 ' + left);
    var sz = Number((t && t.size) || 0);
    if(sz > 0) parts.push(fmtSize(sz));
    var tm = fmtTime((t && t.updateTime) || (t && t.addTime) || 0);
    if(tm) parts.push(tm);
    if(st === 'failed'){ var fr = failReason(t); if(fr) parts.push(fr); }
    return parts.join(' · ');
  }
  function listTasksBounded(c, maxPages){
    var out = [], seen = {};
    for(var p = 1; p <= maxPages; p++){
      var r = c.listOfflineTask(p), a = (r && r.tasks) || [];
      if(!a.length) break;
      var sig = a.length + '|' + (a[0] ? a[0].infoHash : '');
      if(seen[sig]) break;
      seen[sig] = 1;
      for(var i = 0; i < a.length; i++) out.push(a[i]);
      if(r.pageCount && p >= r.pageCount) break;
    }
    return out;
  }
  function findSameTask(tasks, link){
    var raw = trim(link), hh = btihOf(raw);
    for(var i = 0; i < tasks.length; i++){
      var t = tasks[i] || {};
      if(hh && s(t.infoHash).toLowerCase() === hh) return t;
      if(raw && trim(t.url) === raw) return t;
    }
    return null;
  }
  function scanTaskVideos(c, fid, pid, taskName){
    var root = null;
    if(fid){ try{ var rf = c.getFile(s(fid)); if(rf && rf.fileId) root = rf; }catch(e){} }
    if(!root && pid){
      try{
        var r = c.getFiles(s(pid), { offset: 0, pageSize: 100, order: 'file_name', asc: '1', showDir: '1' });
        var a = (r && r.files) || [];
        for(var i = 0; i < a.length; i++){
          if(s(a[i] && a[i].name) === s(taskName)){ root = a[i]; break; }
        }
      }catch(e2){}
    }
    if(!root) return { root: null, videos: [] };
    var videos = [], queue = [], seen = {}, scanned = 0;
    if(!root.isDirectory){
      if(kindOf(root) === 'video') videos.push(root);
      return { root: root, videos: videos };
    }
    queue.push({ id: s(root.fileId), depth: 0 });
    while(queue.length && scanned < 200){
      var cur = queue.shift();
      if(!cur || seen[cur.id]) continue;
      seen[cur.id] = 1;
      try{
        var gr = c.getFiles(cur.id, { offset: 0, pageSize: 50, order: 'file_name', asc: '1', showDir: '1' });
        var ga = (gr && gr.files) || [];
        for(var j = 0; j < ga.length && scanned < 200; j++){
          var f = ga[j];
          scanned++;
          if(f && f.isDirectory){ if(cur.depth < 2) queue.push({ id: s(f.fileId), depth: cur.depth + 1 }); }
          else if(f && kindOf(f) === 'video') videos.push(f);
        }
      }catch(e3){}
    }
    videos.sort(naturalCompare);
    return { root: root, videos: videos };
  }
  function sleepMs(ms){
    try{ if(typeof Packages !== 'undefined' && Packages.java && Packages.java.lang && Packages.java.lang.Thread) Packages.java.lang.Thread.sleep(ms); }catch(e){}
  }
  function offline(){
    var n = pageNo();
    var autoAdd = n === 1 ? trim(q('add', '')) : '';
    if(!autoAdd){
      if(n > 1){
        offlineCenter();
        return;
      }
      offlineCenter();
      return;
    }
    setTitle('115 磁链调用');
    var d = [];
    if(!isLogged()){
      setResult([
        emptyBox('播放磁链前请先登录 115.简', '支持扫码 / 网页 / Cookie 登录', route('115AccountCenter')),
        { title: '前往登录', url: route('115AccountCenter'), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } }
      ]);
      return;
    }
    var c = baseClient();
    var targetCid = resolveOfflineTargetCid(c);
    var tgInfo = savedTargetInfo();
    var task = null, submitNote = '';
    try{
      var existing = listTasksBounded(c, 2);
      task = findSameTask(existing, autoAdd);
      if(!task){
        try{
          c.addOfflineTaskURIs([autoAdd], targetCid);
          submitNote = '已提交离线任务到「' + tgInfo.name + '」';
          task = findSameTask(listTasksBounded(c, 2), autoAdd);
          if(!task || taskStatus(task) !== 'done'){
            sleepMs(1200);
            task = findSameTask(listTasksBounded(c, 2), autoAdd) || task;
          }
        }catch(e1){
          if(Number(e1 && e1.code) === 10008){
            submitNote = '已存在该离线任务（去重复用）';
            task = findSameTask(listTasksBounded(c, 5), autoAdd);
          } else {
            throw e1;
          }
        }
      } else {
        submitNote = '已匹配现有离线任务（去重复用）';
      }
    }catch(ex){
      setResult(errorBox('离线任务处理失败：' + s(ex && ex.message || ex)));
      return;
    }

    var title = (task && task.name) ? s(task.name) : (btihOf(autoAdd) ? ('BTIH ' + btihOf(autoAdd).slice(0, 12)) : '磁链任务');
    d.push({ title: title, desc: submitNote + (task ? (' · ' + taskDesc(task)) : ''), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });

    if(task && taskStatus(task) === 'done'){
      var scan = scanTaskVideos(c, task.fileId, task.dirId, task.name);
      var primary = [];
      for(var i = 0; i < scan.videos.length; i++){
        var vf = scan.videos[i];
        if(!isNoiseName(vf.name) && Number(vf.size || 0) >= 80 * 1024 * 1024) primary.push(vf);
      }
      if(!primary.length) primary = scan.videos.slice();
      if(!primary.length){
        d.push({ title: '未识别到可直放视频', desc: '可点击下方「打开结果目录」查看离线文件', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      } else if(primary.length === 1){
        var v = primary[0];
        var vp = JSON.stringify({ pc: s(v.pickCode), fid: s(v.fileId), name: s(v.name), size: Number(v.size || 0), kind: 'video' });
        d.push({
          title: '▶ 立即播放 · ' + v.name,
          desc: [fmtSize(v.size), '主视频直放'].filter(Boolean).join(' · '),
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, vp),
          extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
        });
      } else if(primary.length > 1){
        var hh = s(task.infoHash || btihOf(autoAdd)).toLowerCase();
        if(hh){
          wj('115MagnetResult_' + hh, {
            mode: 'multi', rootFid: s(task.fileId), rootPid: s(task.dirId), taskName: title,
            videos: primary.slice(0, 80).map(function(f){ return { fileId: s(f.fileId), pickCode: s(f.pickCode), name: s(f.name), size: Number(f.size || 0) }; }),
            updated: Date.now()
          });
        }
        d.push({
          title: '查看全部选集（' + primary.length + ' 个视频）',
          url: route('115OfflineResult', { fid: s(task.fileId), pid: s(task.dirId), hash: hh, name: title }),
          col_type: 'text_center_1',
          extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
        });
        for(var pi = 0; pi < primary.length && pi < 10; pi++){
          var pv = primary[pi];
          d.push({
            title: pv.name, desc: fmtSize(pv.size), pic_url: localIcon('recent'), img: localIcon('recent'), col_type: 'icon_1_left_pic',
            url: $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, JSON.stringify({ pc: s(pv.pickCode), fid: s(pv.fileId), name: s(pv.name), size: Number(pv.size || 0), kind: 'video' })),
            extra: { lineVisible: false }
          });
        }
      }
      var dirTarget = (scan.root && scan.root.isDirectory) ? s(scan.root.fileId) : s(task.dirId || targetCid || '0');
      d.push(tab('打开结果目录', false, route('115FileManage', { cid: dirTarget, cname: title }), 'flex_button'));
      d.push(tab('离线中心', false, route('115OfflineCenter'), 'flex_button'));
    } else {
      d.push({ title: '刷新进度', desc: '任务仍在云端处理，点击重新检测', url: $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; }), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
      d.push(tab('打开离线中心', false, route('115OfflineCenter'), 'flex_button'));
      d.push(tab('改保存目录', false, route('115OfflineTargetPicker', { cid: '0', cname: '我的文件' }), 'flex_button'));
    }
    d.push(tab('复制原磁链', false, 'copy://' + autoAdd, 'flex_button'));
    setResult(d);
  }

  /* ---------------- 5. Offline Center ---------------- */
  function offlineCenter(){
    setTitle('离线中心');
    var d = [], n = pageNo();
    if(!isLogged()){ setResult([emptyBox('115 未登录', '点击前往登录', route('115AccountCenter'))]); return; }
    var fk = gi('115OfflineCenterFilterV1', 'all');
    if(!/^(all|active|done|failed)$/.test(fk)) fk = 'all';
    var fLabels = { all: '全部', active: '进行中', done: '已完成', failed: '失败' };
    var tg = savedTargetInfo();
    var c = baseClient(), res = null;
    try{ res = c.listOfflineTask(n); }catch(ex){ if(n === 1) setResult(errorBox(s(ex && ex.message || ex))); else setResult([]); return; }
    var all = (res && res.tasks) || [], total = Number((res && res.total) || all.length || 0);
    if(n > 1 && !all.length){ setResult([]); return; }

    if(n === 1){
      d.push({
        title: '添加离线',
        desc: '粘贴 Magnet / ed2k / HTTP 链接提交离线下载…',
        col_type: 'input',
        url: $.toString(function(){ return $.require('115Api').ui.addOfflineAction(input); }),
        extra: { defaultValue: '', titleVisible: true, backgroundColor: BRAND_LIGHT }
      });
      d.push({
        title: '保存目录：' + tg.name,
        desc: (tg.mode === 'custom' ? '自定义' : '自动') + ' · 共 ' + total + ' 个任务 · 点击更改',
        pic_url: localIcon('files'), img: localIcon('files'), col_type: 'icon_1_left_pic',
        url: route('115OfflineTargetPicker', { cid: '0', cname: '我的文件', trail: JSON.stringify([{ id: '0', name: '我的文件' }]) }),
        extra: { lineVisible: false }
      });
      var fKeys = ['all', 'active', 'done', 'failed'];
      for(var fi = 0; fi < fKeys.length; fi++){
        d.push(tab(fLabels[fKeys[fi]], fk === fKeys[fi], $('#noLoading#').lazyRule(function(k){ setItem('115OfflineCenterFilterV1', k); refreshPage(false); return 'hiker://empty'; }, fKeys[fi])));
      }
      d.push(tab('刷新', false, $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; })));
      d.push(tab('清空已完成', false, 'confirm://确认清空已完成任务记录（保留文件）？.js:' + $.toString(function(){ return $.require('115Api').ui.clearOfflineAction('done'); })));
      d.push(tab('清空失败', false, 'confirm://确认清空失败任务记录？.js:' + $.toString(function(){ return $.require('115Api').ui.clearOfflineAction('failed'); })));
    }

    var shown = 0, ca = 0, cd = 0, cf = 0;
    for(var si2 = 0; si2 < all.length; si2++){ var ss = taskStatus(all[si2]); if(ss === 'done') cd++; else if(ss === 'failed') cf++; else ca++; }
    if(n === 1 && all.length) d.push(section('本页 ' + all.length + ' · 进行中 ' + ca + ' · 已完成 ' + cd + ' · 失败 ' + cf));

    for(var i = 0; i < all.length; i++){
      var t = all[i] || {}, st = taskStatus(t);
      if(fk === 'active' && st !== 'active' && st !== 'waiting') continue;
      if((fk === 'done' || fk === 'failed') && st !== fk) continue;
      shown++;
      var nm = s(t.name || t.url || '离线任务'), hash = s(t.infoHash);
      var url = st === 'done'
        ? $('#noLoading#').lazyRule(function(raw){ return $.require('115Api').ui.openCompletedTask(raw); }, JSON.stringify({ fid: s(t.fileId), pid: s(t.dirId), hash: hash, name: nm }))
        : ('toast://' + (st === 'failed' ? (failReason(t) || '任务失败，长按可重新提交') : '任务尚未完成，请稍后刷新'));
      var lc = [];
      if(st === 'done') lc.push({ title: '打开结果页', js: $.toString(function(u){ return u; }, route('115OfflineResult', { fid: s(t.fileId), pid: s(t.dirId), hash: hash, name: nm })) });
      if(t.url) lc.push({ title: '复制原链接', js: 'copy://' + s(t.url) });
      if(hash) lc.push({ title: '复制 info_hash', js: 'copy://' + hash });
      if(hash) lc.push({ title: '移除任务记录（保留文件）', js: $.toString(function(h){ return $.require('115Api').ui.delTaskAction(h); }, hash) });
      if(st === 'failed' && hash && t.url && /^(magnet:\?|ed2k:\/\/|https?:\/\/)/i.test(trim(t.url))){
        lc.push({ title: '按当前目录重新提交', js: $.toString(function(h, u){ return $.require('115Api').ui.retryTaskAction(h, u); }, hash, s(t.url)) });
      }
      d.push({
        title: nm,
        desc: taskDesc(t),
        pic_url: localIcon(st === 'done' ? 'recent' : (st === 'failed' ? 'recycle' : 'offline')),
        img: localIcon(st === 'done' ? 'recent' : (st === 'failed' ? 'recycle' : 'offline')),
        col_type: 'icon_1_left_pic',
        url: url,
        extra: { lineVisible: false, longClick: lc }
      });
    }
    if(!shown && n === 1) d.push(emptyBox(all.length ? '当前筛选下没有任务' : '暂无离线任务', '可在上方粘贴磁链/ed2k/HTTP 创建'));
    setResult(d);
  }

  /* ---------------- 6. Offline Result ---------------- */
  function offlineResult(){
    var fid = q('fid', ''), pid = q('pid', ''), hash = q('hash', '').toLowerCase(), taskName = q('name', '离线结果');
    setTitle(taskName);
    var d = [];
    if(!isLogged()){ setResult([emptyBox('115 未登录', '', route('115AccountCenter'))]); return; }
    var videos = [], fromCache = false;
    if(hash){
      var cObj = rj('115MagnetResult_' + hash, null);
      if(cObj && cObj.mode === 'multi' && isArr(cObj.videos) && cObj.videos.length){
        videos = cObj.videos;
        if(!fid) fid = s(cObj.rootFid);
        if(!pid) pid = s(cObj.rootPid);
        fromCache = true;
      }
    }
    if(!fromCache){
      var c = baseClient();
      var scan = scanTaskVideos(c, fid, pid, taskName);
      videos = scan.videos;
    }
    videos.sort(naturalCompare);
    var primary = [], extras = [];
    for(var i = 0; i < videos.length; i++){
      var f = videos[i];
      if(!isNoiseName(f.name) && Number(f.size || 0) >= 80 * 1024 * 1024) primary.push(f);
    }
    if(primary.length){
      var map = {};
      for(var p = 0; p < primary.length; p++) map[s(primary[p].fileId)] = 1;
      for(var e = 0; e < videos.length; e++) if(!map[s(videos[e].fileId)]) extras.push(videos[e]);
    } else primary = videos.slice();

    d.push({ title: taskName, desc: '识别到 ' + videos.length + ' 个视频' + (fromCache ? ' · 缓存加速' : ''), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    if(!videos.length){
      d.push(emptyBox('没有识别到视频', '点击下方打开结果目录查看全部文件'));
    } else {
      if(primary.length > 1) d.push(section('主视频 / 选集'));
      for(var j = 0; j < primary.length; j++){
        var v = primary[j];
        d.push({
          title: v.name, desc: fmtSize(v.size), pic_url: localIcon('recent'), img: localIcon('recent'), col_type: 'icon_1_left_pic',
          url: $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, JSON.stringify({ pc: s(v.pickCode), fid: s(v.fileId), name: s(v.name), size: Number(v.size || 0), kind: 'video' })),
          extra: { lineVisible: false }
        });
      }
      if(extras.length){
        d.push(section('其它小视频 / 附带内容'));
        for(var k = 0; k < extras.length; k++){
          var ev = extras[k];
          d.push({
            title: ev.name, desc: fmtSize(ev.size), pic_url: localIcon('files'), img: localIcon('files'), col_type: 'icon_1_left_pic',
            url: $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, JSON.stringify({ pc: s(ev.pickCode), fid: s(ev.fileId), name: s(ev.name), size: Number(ev.size || 0), kind: 'video' })),
            extra: { lineVisible: false }
          });
        }
      }
    }
    d.push({ title: '打开结果目录', url: route('115FileManage', { cid: fid || pid || '0', cname: taskName }), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
    setResult(d);
  }

  /* ---------------- 7. Offline Target Picker ---------------- */
  function offlineTargetPicker(){
    var cid = q('cid', '0') || '0', cname = q('cname', '我的文件') || '我的文件';
    var trail = parseTrail(q('trail', ''), cid, cname), trailJson = JSON.stringify(trail);
    var n = pageNo();
    setTitle('选择离线保存目录');
    var d = [];
    if(!isLogged()){ setResult([emptyBox('115 未登录', '', route('115AccountCenter'))]); return; }
    if(n === 1){
      var tg = savedTargetInfo();
      d.push({ title: cname, desc: '路径：' + trailText(trail) + ' · 当前默认：' + tg.name + '（' + (tg.mode === 'custom' ? '自定义' : '自动') + '）', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      d.push({
        title: '设为默认离线保存目录',
        url: $('#noLoading#').lazyRule(function(id, nm, tr){ return $.require('115Api').ui.setOfflineTargetAction(id, nm, tr); }, cid, cname, trailJson),
        col_type: 'text_center_1',
        extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
      });
      var up = trail.length > 1 ? trail[trail.length - 2] : null;
      var upTrail = trail.length > 1 ? trail.slice(0, trail.length - 1) : trail;
      d.push(tab('根目录', cid === '0', route('115OfflineTargetPicker', { cid: '0', cname: '我的文件', trail: JSON.stringify([{ id: '0', name: '我的文件' }]) })));
      d.push(tab('上一级', false, up ? route('115OfflineTargetPicker', { cid: up.id, cname: up.name, trail: JSON.stringify(upTrail) }) : 'toast://已在根目录'));
      d.push(tab('＋ 新建', false, $('', '输入新文件夹名称').input(function(pid){ return $.require('115Api').ui.mkdirAction(pid, input); }, cid)));
      d.push(tab('恢复自动', tg.mode !== 'custom', $('#noLoading#').lazyRule(function(){ return $.require('115Api').ui.resetOfflineTargetAction(); })));
    }
    var c = webClient(), res = null;
    try{ res = c.getFiles(cid, { offset: (n - 1) * 60, pageSize: 60, order: 'file_name', asc: '1', showDir: '1' }); }catch(ex){ if(n === 1) setResult(errorBox(s(ex && ex.message || ex))); else setResult([]); return; }
    var files = (res && res.files) || [], dirs = [];
    for(var i = 0; i < files.length; i++) if(files[i] && files[i].isDirectory) dirs.push(files[i]);
    if(n > 1 && !files.length){ setResult([]); return; }
    for(var j = 0; j < dirs.length; j++){
      var df = dirs[j], ct = trail.slice(0);
      ct.push({ id: s(df.fileId), name: s(df.name) });
      if(ct.length > 16) ct = ct.slice(ct.length - 16);
      d.push({
        title: df.name, desc: fmtDate(df.updateTime) || '文件夹', pic_url: localIcon('files'), img: localIcon('files'), col_type: 'icon_1_left_pic',
        url: route('115OfflineTargetPicker', { cid: s(df.fileId), cname: s(df.name), trail: JSON.stringify(ct) }),
        extra: { lineVisible: false }
      });
    }
    if(!dirs.length && n === 1) d.push(emptyBox('该目录下没有子文件夹', '可直接点击上方设为默认目录'));
    setResult(d);
  }

  /* ---------------- 8. Global Search & Folder Search ---------------- */
  var SEARCH_TYPES = [
    { t: '0', l: '全部' }, { t: '4', l: '视频' }, { t: '3', l: '图片' },
    { t: '2', l: '音频' }, { t: '1', l: '文档' }, { t: '6', l: '压缩包' }
  ];
  function search(){
    var kw = trim(q('kw', '') || q('word', ''));
    var n = pageNo();
    setTitle(kw ? ('搜索 · ' + kw) : '115 网盘搜索');
    var d = [];
    if(!isLogged()){ setResult([emptyBox('115 未登录', '请先登录', route('115AccountCenter'))]); return; }
    var tIdx = parseInt(gi('115SearchType', '0'), 10) || 0;
    if(tIdx < 0 || tIdx >= SEARCH_TYPES.length) tIdx = 0;

    if(n === 1){
      d.push({
        title: '搜索', desc: '输入关键词，或粘贴分享链接 / 磁链…', col_type: 'input',
        url: $.toString(function(){ return $.require('115Api').ui.openInput(input); }),
        extra: { defaultValue: kw, titleVisible: true, backgroundColor: BRAND_LIGHT }
      });
      for(var ti = 0; ti < SEARCH_TYPES.length; ti++){
        d.push(tab(SEARCH_TYPES[ti].l, ti === tIdx, $('#noLoading#').lazyRule(function(i){ setItem('115SearchType', String(i)); refreshPage(false); return 'hiker://empty'; }, ti)));
      }
    }
    if(!kw){
      if(n === 1) d.push(emptyBox('输入关键词全盘搜索', '支持按全部、视频、图片、音频、文档、压缩包筛选'));
      setResult(n === 1 ? d : []);
      return;
    }
    var res = null;
    try{
      var c = webClient();
      res = c.search({ searchValue: kw, offset: (n - 1) * 30, limit: 30, type: SEARCH_TYPES[tIdx].t });
    }catch(ex){
      if(n === 1) d = d.concat(errorBox(s(ex && ex.message || ex)));
      setResult(n === 1 ? d : []);
      return;
    }
    var files = (res && res.files) || [];
    if(n > 1 && !files.length){ setResult([]); return; }
    var sig = files.length + '|' + (files[0] ? files[0].fileId : '');
    var sigKey = '115SearchSig_' + kw + '_' + SEARCH_TYPES[tIdx].t;
    if(n > 1 && sig === gi(sigKey, '')){ setResult([]); return; }
    si(sigKey, sig);
    if(n === 1) d.push(section('共 ' + Number(res.count || files.length) + ' 条结果 · ' + SEARCH_TYPES[tIdx].l));
    for(var i = 0; i < files.length; i++){
      d.push(buildFileItem(files[i], s(files[i].parentId || '0'), '搜索结果', JSON.stringify([{ id: '0', name: '我的文件' }]), 'icon_1_left_pic'));
    }
    if(!files.length && n === 1) d.push(emptyBox('没有匹配结果', '试试更换关键词或切换类型筛选'));
    setResult(d);
  }
  function ruleSearch(){ return search(); }
  function folderSearch(){
    var cid = q('cid', '0') || '0', cname = q('cname', '我的文件') || '我的文件';
    var trail = q('trail', JSON.stringify([{ id: cid, name: cname }]));
    var kw = trim(q('kw', '')), start = parseInt(q('start', '0'), 10) || 0;
    if(start < 0) start = 0;
    setTitle('本目录搜索 · ' + cname);
    var d = [];
    if(!isLogged()){ setResult([emptyBox('115 未登录', '', route('115AccountCenter'))]); return; }
    d.push({
      title: '本目录搜索', desc: '仅扫描「' + cname + '」当前层…', col_type: 'input',
      url: $.toString(function(c0, n0, t0){
        var w = String(input || '').trim();
        if(!w) return 'toast://请输入关键词';
        return $.require('115Api').ui.route('115FolderSearch', { cid: c0, cname: n0, trail: t0, kw: w, start: '0' });
      }, cid, cname, trail),
      extra: { defaultValue: kw, titleVisible: true, backgroundColor: BRAND_LIGHT }
    });
    if(!kw){ d.push(emptyBox('搜索当前目录', '单次最多扫描 500 项，大目录可继续扫描')); setResult(d); return; }
    var c = webClient(), offset = start, scanned = 0, matches = [], ended = false, lastCount = 0;
    for(var p = 0; p < 5; p++){
      var r = null;
      try{ r = c.getFiles(cid, { offset: offset, pageSize: 100, order: 'file_name', asc: '1', showDir: '1' }); }catch(ex){ setResult(errorBox(s(ex && ex.message || ex))); return; }
      var arr = (r && r.files) || [];
      lastCount = arr.length; scanned += arr.length;
      for(var i = 0; i < arr.length; i++){ if(s(arr[i] && arr[i].name).toLowerCase().indexOf(kw.toLowerCase()) >= 0) matches.push(arr[i]); }
      offset += arr.length;
      if(arr.length < 100){ ended = true; break; }
    }
    d.push(section('匹配 ' + matches.length + ' 条（已扫描 ' + scanned + ' 项）'));
    for(var j = 0; j < matches.length; j++) d.push(buildFileItem(matches[j], cid, cname, trail, 'icon_1_left_pic'));
    if(!matches.length) d.push(emptyBox('这一批没有匹配结果', ended ? '已到目录末尾' : '可继续扫描下一批'));
    if(!ended && lastCount === 100){
      d.push({ title: '继续扫描下一批（最多 500 项）', url: route('115FolderSearch', { cid: cid, cname: cname, trail: trail, kw: kw, start: String(offset) }), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
    }
    setResult(d);
  }

  /* ---------------- 9. Share ---------------- */
  function share(){
    var scRaw = q('sc', '') || q('link', ''), rcIn = q('rc', ''), cid = q('cid', '0') || '0', cname = q('cname', '');
    var parsed = null;
    try{ parsed = api.share.normalize(scRaw, rcIn); }catch(e){}
    var sc = parsed ? parsed.sc : '', rc = parsed ? (parsed.rc || '') : rcIn;
    var n = pageNo();
    setTitle(cname || '115 分享链接');
    var d = [];
    if(n === 1){
      try{ api.share.cleanupTransfers(); }catch(e0){}
    }
    if(!sc){
      if(n > 1){ setResult([]); return; }
      d.push({ title: '打开 115 分享链接', desc: '支持 115.com / 115cdn.com / share.115.com 或 sw 开头分享码', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      if(scRaw && !parsed) d.push({ title: '未识别分享链接', desc: scRaw.slice(0, 80), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      d.push({
        title: '粘贴分享', desc: '粘贴完整分享链接或分享码…', col_type: 'input',
        url: $.toString(function(){ return $.require('115Api').ui.openShareInput(input); }),
        extra: { defaultValue: '', titleVisible: true, backgroundColor: BRAND_LIGHT }
      });
      setResult(d);
      return;
    }
    var snap = null, errMsg = '';
    var client;
    try{ client = isLogged() ? api.newClient() : api.newClient(false); }catch(e1){ client = api.newClient(false); }
    try{ snap = client.getShareSnap(sc, rc, cid, { limit: 40, offset: (n - 1) * 40 }); }catch(e2){ errMsg = s(e2 && e2.message || e2); }
    if(errMsg && isLogged()){
      try{ snap = api.newClient(false).getShareSnap(sc, rc, cid, { limit: 40, offset: (n - 1) * 40 }); errMsg = ''; }catch(e3){ errMsg = s(e3 && e3.message || e3); }
    }
    if(errMsg || !snap){
      if(n > 1){ setResult([]); return; }
      d.push({ title: '打不开这个分享', desc: errMsg || '接口未返回内容', col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
      d.push({
        title: '填写提取码', desc: '当前提取码：' + (rc || '空') + '，输入后回车重试', col_type: 'input',
        url: $.toString(function(sc0){
          var t = String(input || '').trim();
          if(!t) return 'toast://请输入提取码';
          return $.require('115Api').ui.route('115Share', { sc: sc0, rc: t });
        }, sc),
        extra: { defaultValue: rc, titleVisible: true, backgroundColor: BRAND_LIGHT }
      });
      setResult(d);
      return;
    }
    var data = snap.data || {}, list = data.list || [], siObj = data.shareinfo || {};
    if(n > 1 && !list.length){ setResult([]); return; }
    var sig = list.length + '|' + (list[0] ? s(list[0].fid || list[0].cid) : '');
    var sigKey = '115ShareSig_' + sc + '_' + cid;
    if(n > 1 && sig === gi(sigKey, '')){ setResult([]); return; }
    si(sigKey, sig);
    if(n === 1){
      d.push({ title: cname || s(siObj.share_title) || ('分享 ' + sc), desc: '共 ' + Number(data.count || list.length) + ' 项' + (rc ? (' · 提取码 ' + rc) : ''), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      if(cid !== '0') d.push(tab('返回分享根目录', false, route('115Share', { sc: sc, rc: rc })));
      d.push(tab('换一个分享', false, route('115Share')));
    }
    for(var i = 0; i < list.length; i++){
      var it = list[i] || {}, nm = s(it.n || it.name || '未命名'), isDir = !it.fid && !!it.cid;
      if(isDir){
        d.push({ title: nm, desc: '文件夹', pic_url: localIcon('files'), img: localIcon('files'), col_type: 'icon_1_left_pic', url: route('115Share', { sc: sc, rc: rc, cid: s(it.cid), cname: nm }), extra: { lineVisible: false } });
      } else {
        var k = kindOf({ name: nm, isDirectory: false });
        var sp = JSON.stringify({ sc: sc, rc: rc, fid: s(it.fid), name: nm, kind: k });
        d.push({
          title: nm, desc: fmtSize(it.s || it.size || 0), pic_url: iconForKind(k), img: iconForKind(k), col_type: 'icon_1_left_pic',
          url: $('#noLoading#').lazyRule(api.share.resolvePlay, sp),
          extra: { lineVisible: false }
        });
      }
    }
    if(!list.length && n === 1) d.push(emptyBox('该分享目录为空'));
    setResult(d);
  }

  /* ---------------- 10. Recycle Bin ---------------- */
  function recycle(){
    setTitle('回收站');
    var d = [], n = pageNo();
    if(!isLogged()){ setResult([emptyBox('115 未登录', '', route('115AccountCenter'))]); return; }
    if(n === 1){
      d.push({ title: '回收站', desc: '点击还原 · 长按输入安全密码永久删除', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      d.push(tab('刷新', false, $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; })));
      d.push(tab('文件管理', false, route('115FileManage', { cid: '0', cname: '我的文件' })));
      d.push(tab('清空回收站', false, $('', '清空不可恢复 · 请输入 115 安全密码').input(function(){ return $.require('115Api').ui.emptyRecycleAction(input); })));
    }
    var raw = null;
    try{
      var c = webClient();
      var fn = c.listRecycleBin || c.getRecycleBin;
      if(!fn) throw new Error('当前驱动未提供回收站列表');
      raw = fn.call(c, (n - 1) * 40, 40);
    }catch(ex){ if(n === 1) setResult(errorBox(s(ex && ex.message || ex))); else setResult([]); return; }
    var arr = isArr(raw) ? raw : ((raw && isArr(raw.data)) ? raw.data : ((raw && isArr(raw.items)) ? raw.items : ((raw && isArr(raw.list)) ? raw.list : [])));
    if(n > 1 && !arr.length){ setResult([]); return; }
    for(var i = 0; i < arr.length; i++){
      var x = arr[i] || {}, rid = s(x.fileId || x.file_id || x.id || x.rid), nm = s(x.fileName || x.file_name || x.name || '未命名');
      var desc = [fmtSize(x.fileSize || x.file_size || x.size || 0), x.parentName || x.parent_name ? ('原位置：' + s(x.parentName || x.parent_name)) : ''].filter(Boolean).join(' · ');
      d.push({
        title: nm, desc: desc, pic_url: localIcon('recycle'), img: localIcon('recycle'), col_type: 'icon_1_left_pic',
        url: 'confirm://还原“' + nm + '”？.js:' + $.toString(function(id){ return $.require('115Api').ui.restoreRecycleAction(id); }, rid),
        extra: { lineVisible: false, longClick: [{ title: '永久删除', js: $.toString(function(id, name0){ return $('', '永久删除不可恢复 · 请输入 115 安全密码').input(function(r0, n0){ return $.require('115Api').ui.purgeRecycleAction(r0, input, n0); }, id, name0); }, rid, nm) }] }
      });
    }
    if(!arr.length && n === 1) d.push(emptyBox('回收站为空'));
    setResult(d);
  }

  /* ---------------- 11. Batch Manage & Folder Picker ---------------- */
  function fileBatch(){
    var cid = q('cid', '0') || '0', cname = q('cname', '我的文件'), trail = q('trail', JSON.stringify([{ id: cid, name: cname }]));
    var key = '115BatchSel_' + cid, sel = batchOps.load(key), cnt = batchOps.count(sel), n = pageNo();
    setTitle('批量管理 · 已选 ' + cnt);
    var d = [];
    if(!isLogged()){ setResult([emptyBox('115 未登录', '', route('115AccountCenter'))]); return; }
    if(n === 1){
      d.push({ title: '已选 ' + cnt + ' 项 · ' + cname, desc: '点击条目勾选/取消勾选', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      d.push(tab('移动 (' + cnt + ')', cnt > 0, cnt > 0 ? route('115FolderPicker', { op: 'move', selKey: key, sourceCid: cid, sourceName: cname, sourceTrail: trail, cid: '0', cname: '我的文件' }) : 'toast://请先选择项目'));
      d.push(tab('复制 (' + cnt + ')', cnt > 0, cnt > 0 ? route('115FolderPicker', { op: 'copy', selKey: key, sourceCid: cid, sourceName: cname, sourceTrail: trail, cid: '0', cname: '我的文件' }) : 'toast://请先选择项目'));
      d.push(tab('删除 (' + cnt + ')', cnt > 0, cnt > 0 ? ('confirm://确定删除已选 ' + cnt + ' 项到回收站？.js:' + $.toString(function(k, sc){ return $.require('115Api').ui.batchDeleteAction(k, sc); }, key, cid)) : 'toast://请先选择项目'));
      d.push(tab('清空选择', false, $('#noLoading#').lazyRule(function(k){ $.require('115Api').batchOps.clear(k); refreshPage(false); return 'hiker://empty'; }, key)));
    }
    var c = webClient(), res = null;
    try{ res = c.getFiles(cid, { offset: (n - 1) * 50, pageSize: 50, order: 'file_name', asc: '1', showDir: '1' }); }catch(ex){ if(n === 1) setResult(errorBox(s(ex && ex.message || ex))); else setResult([]); return; }
    var files = (res && res.files) || [];
    if(n > 1 && !files.length){ setResult([]); return; }
    for(var i = 0; i < files.length; i++){
      var f = files[i], fid = s(f.fileId), picked = !!sel[fid];
      d.push({
        title: (picked ? '✓ ' : '○ ') + f.name,
        desc: f.isDirectory ? '文件夹' : fmtSize(f.size),
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(k, id, nm, dir, sz){ return $.require('115Api').ui.toggleBatchItem(k, id, nm, dir, sz); }, key, fid, s(f.name), !!f.isDirectory, Number(f.size || 0)),
        extra: { lineVisible: false, backgroundColor: picked ? BRAND_LIGHT : '' }
      });
    }
    setResult(d);
  }
  function folderPicker(){
    var op = q('op', 'move'), selKey = q('selKey', ''), srcCid = q('sourceCid', '0'), cid = q('cid', '0') || '0', cname = q('cname', '我的文件');
    var trail = parseTrail(q('trail', ''), cid, cname), trailJson = JSON.stringify(trail), n = pageNo();
    setTitle((op === 'copy' ? '复制到' : '移动到') + ' · ' + cname);
    var d = [];
    if(!isLogged()){ setResult([emptyBox('115 未登录', '', route('115AccountCenter'))]); return; }
    if(n === 1){
      var cnt = batchOps.count(batchOps.load(selKey));
      d.push({ title: (op === 'copy' ? '复制 ' : '移动 ') + cnt + ' 项到此目录', desc: trailText(trail), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      d.push({
        title: '确认' + (op === 'copy' ? '复制到这里' : '移动到这里'),
        url: $('#noLoading#').lazyRule(function(o, k, sc, tc){ return $.require('115Api').ui.execBatchPickerAction(o, k, sc, tc); }, op, selKey, srcCid, cid),
        col_type: 'text_center_1',
        extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
      });
      var up = trail.length > 1 ? trail[trail.length - 2] : null;
      var upTrail = trail.length > 1 ? trail.slice(0, trail.length - 1) : trail;
      d.push(tab('根目录', cid === '0', route('115FolderPicker', { op: op, selKey: selKey, sourceCid: srcCid, cid: '0', cname: '我的文件', trail: JSON.stringify([{ id: '0', name: '我的文件' }]) })));
      d.push(tab('上一级', false, up ? route('115FolderPicker', { op: op, selKey: selKey, sourceCid: srcCid, cid: up.id, cname: up.name, trail: JSON.stringify(upTrail) }) : 'toast://已在根目录'));
      d.push(tab('＋ 新建', false, $('', '文件夹名称').input(function(pid){ return $.require('115Api').ui.mkdirAction(pid, input); }, cid)));
    }
    var c = webClient(), res = null;
    try{ res = c.getFiles(cid, { offset: (n - 1) * 60, pageSize: 60, order: 'file_name', asc: '1', showDir: '1' }); }catch(ex){ if(n === 1) setResult(errorBox(s(ex && ex.message || ex))); else setResult([]); return; }
    var files = (res && res.files) || [], dirs = [];
    for(var i = 0; i < files.length; i++) if(files[i] && files[i].isDirectory) dirs.push(files[i]);
    if(n > 1 && !files.length){ setResult([]); return; }
    for(var j = 0; j < dirs.length; j++){
      var df = dirs[j], ct = trail.slice(0);
      ct.push({ id: s(df.fileId), name: s(df.name) });
      if(ct.length > 16) ct = ct.slice(ct.length - 16);
      d.push({ title: df.name, desc: '文件夹', pic_url: localIcon('files'), img: localIcon('files'), col_type: 'icon_1_left_pic', url: route('115FolderPicker', { op: op, selKey: selKey, sourceCid: srcCid, cid: s(df.fileId), cname: s(df.name), trail: JSON.stringify(ct) }), extra: { lineVisible: false } });
    }
    setResult(d);
  }

  /* ---------------- 12. Shortcuts & Play History ---------------- */
  function fileShortcuts(){
    setTitle('常用目录');
    var d = [], fav = rj('115FMFavoriteDirsV1', []), rec = rj('115FMRecentDirsV1', []);
    if(!isArr(fav)) fav = [];
    if(!isArr(rec)) rec = [];
    d.push(section('收藏目录 (' + fav.length + ')'));
    if(!fav.length) d.push(emptyBox('暂无收藏目录', '在文件管理长按文件夹即可收藏'));
    for(var i = 0; i < fav.length; i++){
      var x = fav[i];
      d.push({ title: s(x.name), desc: '收藏目录 · 长按取消收藏', pic_url: localIcon('starred'), img: localIcon('starred'), col_type: 'icon_1_left_pic', url: route('115FileManage', { cid: s(x.id), cname: s(x.name), trail: s(x.trail) }), extra: { lineVisible: false, longClick: [{ title: '取消收藏', js: $.toString(function(id, nm, tr){ return $.require('115Api').ui.toggleFavDirAction(id, nm, tr); }, s(x.id), s(x.name), s(x.trail)) }] } });
    }
    d.push(section('最近访问 (' + rec.length + ')'));
    if(!rec.length) d.push(emptyBox('暂无访问记录'));
    for(var j = 0; j < rec.length; j++){
      var r = rec[j];
      d.push({ title: s(r.name), desc: fmtTime(r.at) || '最近访问', pic_url: localIcon('files'), img: localIcon('files'), col_type: 'icon_1_left_pic', url: route('115FileManage', { cid: s(r.id), cname: s(r.name), trail: s(r.trail) }), extra: { lineVisible: false } });
    }
    setResult(d);
  }
  function playHistory(){
    var t = gi('115PlayCenterTabV2', 'recent') === 'fav' ? 'fav' : 'recent';
    setTitle(t === 'fav' ? '视频收藏' : '最近播放');
    var d = [], list = playStore.list(t);
    d.push(tab('最近', t === 'recent', $('#noLoading#').lazyRule(function(){ setItem('115PlayCenterTabV2', 'recent'); refreshPage(false); return 'hiker://empty'; }), 'flex_button'));
    d.push(tab('收藏', t === 'fav', $('#noLoading#').lazyRule(function(){ setItem('115PlayCenterTabV2', 'fav'); refreshPage(false); return 'hiker://empty'; }), 'flex_button'));
    d.push(tab('清空', false, 'confirm://确认清空当前列表？.js:' + $.toString(function(k){ setItem(k, '[]'); refreshPage(false); return 'toast://已清空'; }, t === 'fav' ? '115PlayFavoriteV2' : '115PlayRecentV2'), 'flex_button'));
    if(!list.length){ d.push(emptyBox(t === 'fav' ? '暂无收藏视频' : '暂无最近播放', '播放视频后自动记录，长按可收藏')); setResult(d); return; }
    for(var i = 0; i < list.length; i++){
      var x = list[i] || {}, fid = s(x.fid);
      if(!fid) continue;
      var raw = JSON.stringify(x);
      var pic = s(x.thumb) || localIcon('recent');
      var desc = [fmtSize(x.size), fmtTime(x.playAt || x.favAt)].filter(Boolean).join(' · ');
      var lc = [{ title: playStore.isFav(fid) ? '取消收藏' : '收藏视频', js: $.toString(function(p){ return $.require('115Api').ui.toggleFavVideoAction(p); }, raw) }];
      if(x.sourceCid) lc.push({ title: '打开所在目录', js: $.toString(function(u){ return u; }, route('115FileManage', { cid: s(x.sourceCid), cname: s(x.sourceName || '目录'), trail: s(x.trail) })) });
      d.push({ title: s(x.name || '视频'), desc: desc, pic_url: pic, img: pic, col_type: 'icon_1_left_pic', url: $('#noLoading#').lazyRule(function(p){ return $.require('115Api').playStore.play(p); }, raw), extra: { lineVisible: false, longClick: lc } });
    }
    setResult(d);
  }

  /* ---------------- 13. Account Center, QR Login, Web Login & Diagnostics ---------------- */
  var QR_APPS = [
    { id: 'web', label: 'Web' },
    { id: 'tv', label: '115 TV' },
    { id: 'android', label: 'Android' },
    { id: 'ios', label: 'iOS' },
    { id: 'wechatmini', label: '微信端' },
    { id: 'alipaymini', label: '支付宝端' }
  ];
  function qrAppId(){
    var saved = gi('115QrApp', 'web');
    for(var i = 0; i < QR_APPS.length; i++) if(QR_APPS[i].id === saved) return saved;
    return 'web';
  }
  function accountCenter(){
    setTitle('账号与设置');
    var d = [], logged = isLogged();
    if(pageNo() > 1){ setResult([]); return; }
    if(logged){
      try{
        var c = baseClient(), qs = readQuotaSummary(c);
        if(!qs.ok && qs.userErr){
          d.push({ title: 'Cookie 可能已失效', desc: qs.userErr.slice(0, 100), pic_url: localIcon('account'), img: localIcon('account'), col_type: 'avatar', url: route('115QrLogin'), extra: { lineVisible: false } });
        } else {
          d.push({
            title: qs.name + (qs.vip ? ' · VIP' : ''),
            desc: [qs.quotaText, qs.expire ? ('到期 ' + qs.expire) : ''].filter(Boolean).join(' · ') || (qs.infoErr ? ('容量读取失败：' + qs.infoErr.slice(0, 40)) : '已登录 115'),
            pic_url: qs.face || localIcon('account'), img: qs.face || localIcon('account'),
            col_type: 'avatar', url: $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; }), extra: { lineVisible: false }
          });
        }
      }catch(e){
        d.push({ title: 'Cookie 可能已失效', desc: s(e && e.message || '请重新登录'), pic_url: localIcon('account'), img: localIcon('account'), col_type: 'avatar', url: route('115QrLogin'), extra: { lineVisible: false } });
      }
    } else {
      d.push({ title: '未登录 115', desc: '选择下方任意方式登录，登录态仅存本机', pic_url: localIcon('account'), img: localIcon('account'), col_type: 'avatar', url: route('115QrLogin'), extra: { lineVisible: false } });
    }

    d.push(section('登录方式'));
    d.push({ title: '扫码登录（推荐 · 可选客户端）', desc: '支持 Web / 115 TV / Android / iOS / 微信端 / 支付宝端', pic_url: localIcon('account'), img: localIcon('account'), col_type: 'icon_1_left_pic', url: route('115QrLogin'), extra: { lineVisible: false } });
    d.push({ title: '网页一键登录', desc: '打开 115 官方网页登录并自动读取 Cookie', pic_url: localIcon('share'), img: localIcon('share'), col_type: 'icon_1_left_pic', url: route('115WebLogin'), extra: { lineVisible: false } });
    d.push({
      title: '粘贴 Cookie 登录', desc: '需包含 UID= / CID= / SEID=', pic_url: localIcon('settings'), img: localIcon('settings'), col_type: 'icon_1_left_pic',
      url: $('', '粘贴 115 Cookie（UID/CID/SEID[/KID]）').input(function(){ return $.require('115Api').ui.importCookieAction(input); }),
      extra: { lineVisible: false }
    });

    d.push(section('播放与体验'));
    var playMode = gi('115PlayMode', 'raw');
    var extraLines = gi('115PlayExtraLines', 'off') === 'on';
    var uaMap = {}; uaMap[api.UA.UA115Browser] = '115浏览器'; uaMap[api.UA.UA115Disk] = '115网盘App'; uaMap[api.UA.IosApp] = 'iOS App';
    var curUaLabel = uaMap[gi('115PlayUA', api.UA.UA115Browser)] || '115浏览器';
    var tg = savedTargetInfo();
    d.push({ title: '起播策略', desc: playMode === 'hls' ? '云端转码 HLS 优先（原画兜底）' : '原画直链优先（推荐）', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['原画直链优先（推荐）', '云端转码 HLS 优先']).select(function(){ return $.require('115Api').ui.setPlayModeAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '播放自动附加云端线路与字幕', desc: extraLines ? '已开启：每次播放尝试拉取 HLS 与中文字幕' : '已关闭：保持极速直连（详情页仍可手动切换）', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['关闭（极速直连）', '开启（多线路+中文字幕）']).select(function(){ return $.require('115Api').ui.setExtraLinesAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '播放 / 下载 UA', desc: '当前：' + curUaLabel, pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['115浏览器（推荐）', '115网盘App', 'iOS App']).select(function(){ return $.require('115Api').ui.setPlayUaAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '离线保存目录', desc: tg.name + ' · ' + (tg.mode === 'custom' ? '自定义' : '自动') + ' · 点击更改', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('115OfflineTargetPicker', { cid: '0', cname: '我的文件' }), extra: { lineVisible: false } });
    var cacheList = [];
    try{ cacheList = api.cache.list(); }catch(e2){}
    d.push({ title: '清空直链缓存', desc: '当前缓存 ' + cacheList.length + ' 条', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://确定清空直链缓存？.js:' + $.toString(function(){ var n = $.require('115Api').cache.clear(); refreshPage(false); return 'toast://已清空 ' + n + ' 条缓存'; }), extra: { lineVisible: false } });
    var tr = [];
    try{ tr = api.share.pendingTransfers(); }catch(e3){}
    d.push({ title: '清理分享播放转存', desc: tr.length ? ('待清理 ' + tr.length + ' 个临时文件') : '当前无待清理转存', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://立即执行转存清理？.js:' + $.toString(function(){ return $.require('115Api').ui.cleanupTransfersAction(); }), extra: { lineVisible: false } });
    d.push({ title: '诊断与高级设置', desc: '原始请求日志、多 UA 链路诊断与界面状态重置', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('115AccountDiag'), extra: { lineVisible: false } });
    d.push({ title: '本地程序安装 / 修复', desc: '版本 ' + VERSION + ' · Build ' + BUILD, pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('ruleRepoUpdate'), extra: { lineVisible: false } });
    if(logged){
      d.push({ title: '退出登录', desc: '仅清除本机 Cookie', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://确认退出并清除本机 115 Cookie？.js:' + $.toString(function(){ clearItem('115Cookie'); refreshPage(false); return 'toast://已退出'; }), extra: { lineVisible: false } });
    }
    setResult(d);
  }
  function account(){ return accountCenter(); }

  function qrLogin(){
    if(pageNo() > 1){ setResult([]); return; }
    setTitle('115 扫码登录');
    var d = [], app = qrAppId();
    d.push({ title: '选择登录客户端', desc: isLogged() ? '当前已登录，重新扫码将覆盖本机 Cookie' : '用 115 官方 App 扫一扫确认登录', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    for(var i = 0; i < QR_APPS.length; i++){
      d.push(tab(QR_APPS[i].label, QR_APPS[i].id === app, $('#noLoading#').lazyRule(function(id){ setItem('115QrApp', id); refreshPage(false); return 'hiker://empty'; }, QR_APPS[i].id)));
    }
    var client = api.newClient(false), sess = null, err = '';
    try{
      sess = rj('115QrSession', null);
      if(!sess || !sess.uid || !sess.sign){
        sess = client.qrcodeStart();
        wj('115QrSession', sess);
      }
    }catch(e){ err = s(e && e.message || e); }
    if(!sess){
      d.push(emptyBox('获取二维码失败', err));
      d.push({ title: '重新获取', url: $('#noLoading#').lazyRule(function(){ clearItem('115QrSession'); refreshPage(false); return 'hiker://empty'; }), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
      setResult(d);
      return;
    }
    d.push({ title: '', pic_url: client.qrcodeImageUrl(sess), img: client.qrcodeImageUrl(sess), col_type: 'pic_1_full', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({
      title: '我已确认登录',
      url: $('#noLoading#').lazyRule(function(sessJson, appId){ return $.require('115Api').ui.checkQrLoginAction(sessJson, appId); }, JSON.stringify(sess), app),
      col_type: 'text_center_1',
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    d.push(tab('刷新二维码', false, $('#noLoading#').lazyRule(function(){ clearItem('115QrSession'); refreshPage(false); return 'hiker://empty'; }), 'flex_button'));
    d.push(tab('切换网页登录', false, route('115WebLogin'), 'flex_button'));
    setResult(d);
  }

  function webLogin(){
    if(pageNo() > 1){ setResult([]); return; }
    setTitle('115 网页一键登录');
    var d = [];
    d.push({ title: '在下方网页登录 115 后点「读取并校验」', desc: '登录成功后将自动提取 UID/CID/SEID 并保存至本机', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    var inject = "(function(){try{if(window.__pan115Bridge)return;window.__pan115Bridge=1;var done=false;function poll(){if(done)return;try{var fb=window.fba||window.fy_bridge_app;if(!fb||typeof fb.getCookie!=='function')return;var c1=String(fb.getCookie('https://115.com')||''),c2=String(fb.getCookie('https://webapi.115.com')||''),ck=c2.indexOf('UID=')>=0?c2:c1;if(/UID=/i.test(ck)&&/CID=/i.test(ck)&&/SEID=/i.test(ck)){done=true;if(typeof fb.putVar==='function')fb.putVar('115_web_cookie_tmp',ck);if(typeof fb.toast==='function')fb.toast('已检测到 115 Cookie，请点下方按钮校验接入');}}catch(e){}}setInterval(poll,1200);}catch(e){}})();";
    d.push({
      title: '115 官方网页',
      url: 'https://115.com/',
      col_type: 'x5_webview_single',
      desc: 'list&&screen-220',
      extra: { canBack: true, showProgress: true, ua: api.UA.UAChrome, js: inject, jsLoadingInject: true }
    });
    d.push({
      title: '已登录 · 读取并校验 Cookie',
      url: $('#noLoading#').lazyRule(function(){ return $.require('115Api').ui.syncWebCookieAction(); }),
      col_type: 'text_center_1',
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    d.push(tab('外部浏览器打开', false, 'web://https://115.com/', 'flex_button'));
    d.push(tab('粘贴 Cookie', false, $('', '粘贴 115 Cookie（UID/CID/SEID[/KID]）').input(function(){ return $.require('115Api').ui.importCookieAction(input); }), 'flex_button'));
    setResult(d);
  }

  function accountDiag(){
    if(pageNo() > 1){ setResult([]); return; }
    setTitle('诊断与高级设置');
    var d = [], tg = savedTargetInfo();
    var diagCount = 0, diagLast = '';
    try{ diagCount = api.diag.count(); diagLast = api.diag.lastFail(400); }catch(e){}
    d.push({ title: '运行状态', desc: '115：' + (isLogged() ? '已登录' : '未登录') + ' · 版本 ' + VERSION + ' (Build ' + BUILD + ')', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({ title: '离线目录缓存', desc: '当前：' + tg.name + '（' + (tg.mode === 'custom' ? '自定义' : '自动') + '）· 模式 ' + gi('115OfflineTargetMode', 'root-fallback'), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({ title: '下载链路诊断（多 UA 测试）', desc: '检测 115Browser / 115Disk / iOS App 直链接口并复制报告', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://将请求 115 接口做诊断，继续？.js:' + $.toString(function(){ return $.require('115Api').ui.runLinkDiagAction(); }), extra: { lineVisible: false } });
    d.push({ title: '接口原始返回日志（' + diagCount + ' 条）', desc: diagLast || '暂无失败记录', col_type: 'long_text', url: diagCount ? ('copy://' + api.diag.dump()) : 'toast://暂无日志', extra: { lineVisible: false } });
    d.push(tab('复制完整日志', false, $('#noLoading#').lazyRule(function(){ var a = $.require('115Api'); return a.diag.count() ? ('copy://' + a.diag.dump()) : 'toast://暂无日志'; }), 'flex_button'));
    d.push(tab('清空日志', false, $('#noLoading#').lazyRule(function(){ $.require('115Api').diag.clear(); refreshPage(false); return 'toast://已清空'; }), 'flex_button'));
    d.push(tab('重置界面状态', false, 'confirm://仅清空排序/筛选/视图设置，不影响登录与文件？.js:' + $.toString(function(){ clearItem('115FMSortV1'); clearItem('115FMFilterV1'); clearItem('115OfflineCenterFilterV1'); clearItem('115DriveViewV1'); return 'toast://已重置界面状态'; }), 'flex_button'));
    setResult(d);
  }

  /* ---------------- Actions ---------------- */
  function openInput(text){
    var t = trim(text);
    if(!t) return 'toast://请输入文件名、115 分享链接或磁链';
    var lo = t.toLowerCase();
    if(lo.indexOf('magnet:') === 0 || lo.indexOf('ed2k://') === 0) return route('115Offline', { add: t });
    var isSh = false;
    try{ isSh = api.share.isLink(t); }catch(e){}
    if(isSh) return route('115Share', { sc: t });
    if(lo.indexOf('http://') === 0 || lo.indexOf('https://') === 0) return route('115Offline', { add: t });
    return route('115Search', { kw: t });
  }
  function openShareInput(text){
    var t = trim(text);
    if(!t) return 'toast://请粘贴 115 分享链接或分享码';
    return route('115Share', { sc: t });
  }
  function toggleViewAction(){ si('115DriveViewV1', driveView() === 'poster' ? 'list' : 'poster'); safeRefresh(false); return 'hiker://empty'; }
  function setSortAction(v){
    for(var i = 0; i < FM_SORTS.length; i++) if(FM_SORTS[i].t === s(v)){ si('115FMSortV1', String(i)); break; }
    safeRefresh(false); return 'hiker://empty';
  }
  function setFilterAction(v){
    for(var i = 0; i < FM_FILTERS.length; i++) if(FM_FILTERS[i].t === s(v)){ si('115FMFilterV1', String(i)); break; }
    safeRefresh(false); return 'hiker://empty';
  }
  function mkdirAction(pid, name){
    var r = fileOps.mkdir(pid, name);
    if(!r.ok) return 'toast://新建失败：' + r.error;
    toastMsg('已新建「' + r.name + '」'); safeRefresh(false); return 'hiker://empty';
  }
  function renamePrompt(id, nm){ return $('', '重命名（当前：' + s(nm) + '）').input(function(fid, oldN){ return $.require('115Api').ui.renameAction(fid, input, oldN); }, s(id), s(nm)); }
  function renameAction(id, next, oldN){
    var r = fileOps.rename(id, next, oldN);
    if(!r.ok) return 'toast://重命名失败：' + r.error;
    toastMsg('已重命名为「' + r.name + '」'); safeRefresh(false); return 'hiker://empty';
  }
  function deletePrompt(id, nm, sc){ return 'confirm://确认删除“' + s(nm) + '”到回收站？.js:' + $.toString(function(fid, cid0){ return $.require('115Api').ui.deleteAction(fid, cid0); }, s(id), s(sc)); }
  function deleteAction(id, sc){
    var r = batchOps.exec('delete', [s(id)], s(sc || '0'), '');
    if(!r.ok) return 'toast://删除失败：' + r.error;
    toastMsg('已移入回收站'); safeRefresh(false); return 'hiker://empty';
  }
  function openSinglePicker(op, id, nm, dir, sz, sc, sn, st){
    var key = '115SingleSelV1_' + s(id), m = {};
    m[s(id)] = { name: s(nm), dir: !!dir, size: Number(sz || 0) };
    batchOps.save(key, m);
    return route('115FolderPicker', { op: s(op), selKey: key, sourceCid: s(sc), sourceName: s(sn), sourceTrail: s(st), cid: '0', cname: '我的文件' });
  }
  function toggleFavDirAction(id, nm, tr){
    var a = rj('115FMFavoriteDirsV1', []);
    if(!isArr(a)) a = [];
    var found = false, out = [];
    for(var i = 0; i < a.length; i++){ if(s(a[i] && a[i].id) === s(id)){ found = true; continue; } out.push(a[i]); }
    if(!found) out.unshift({ id: s(id), name: s(nm || '文件夹'), trail: s(tr) });
    if(out.length > 20) out = out.slice(0, 20);
    wj('115FMFavoriteDirsV1', out);
    toastMsg(found ? '已取消收藏目录' : '已收藏目录'); safeRefresh(false); return 'hiker://empty';
  }
  function toggleFavVideoAction(raw){ var msg = playStore.toggle(raw); safeRefresh(false); return msg; }
  function toggleBatchItem(k, id, nm, dir, sz){
    var map = batchOps.load(k);
    if(map[s(id)]) delete map[s(id)];
    else map[s(id)] = { name: s(nm), dir: !!dir, size: Number(sz || 0) };
    batchOps.save(k, map); safeRefresh(false); return 'hiker://empty';
  }
  function batchDeleteAction(k, sc){
    var map = batchOps.load(k), list = batchOps.ids(map);
    var r = batchOps.exec('delete', list, s(sc), '');
    if(!r.ok) return 'toast://删除失败：' + r.error;
    batchOps.clear(k); toastMsg('已移入回收站 ' + r.count + ' 项'); safeRefresh(false); return 'hiker://empty';
  }
  function execBatchPickerAction(op, k, sc, tc){
    var list = batchOps.ids(batchOps.load(k));
    var r = batchOps.exec(op, list, s(sc), s(tc));
    if(!r.ok) return 'toast://操作失败：' + r.error;
    batchOps.clear(k);
    toastMsg((op === 'copy' ? '已复制 ' : '已移动 ') + r.count + ' 项');
    try{ back(true); }catch(e){ safeRefresh(false); }
    return 'hiker://empty';
  }
  function setOfflineTargetAction(id, nm, tr){
    si('115OfflineCustomCid', s(id)); si('115OfflineCustomName', s(nm)); si('115OfflineCustomTrail', s(tr)); si('115OfflineTargetMode', 'custom');
    toastMsg('已设为默认离线目录：' + nm); safeRefresh(false); return 'hiker://empty';
  }
  function resetOfflineTargetAction(){
    ci('115OfflineCustomCid'); ci('115OfflineCustomName'); ci('115OfflineCustomTrail'); si('115OfflineTargetMode', 'auto');
    toastMsg('已恢复自动目录选择'); safeRefresh(false); return 'hiker://empty';
  }
  function addOfflineAction(u){
    u = trim(u);
    if(!u) return 'toast://请输入下载链接';
    if(!/^(magnet:\?|ed2k:\/\/|https?:\/\/)/i.test(u)) return 'toast://链接格式不支持';
    try{
      var c = baseClient(), dest = resolveOfflineTargetCid(c);
      c.addOfflineTaskURIs([u], dest);
      toastMsg('已提交离线任务'); safeRefresh(false); return 'hiker://empty';
    }catch(e){
      if(Number(e && e.code) === 10008){ toastMsg('该离线任务已存在'); safeRefresh(false); return 'hiker://empty'; }
      return 'toast://提交失败：' + s(e && e.message || e);
    }
  }
  function clearOfflineAction(flag){
    try{
      var c = baseClient();
      if(typeof c.clearOfflineTasks === 'function') c.clearOfflineTasks(flag);
      else {
        var r = c.listOfflineTask(1), arr = (r && r.tasks) || [], hs = [];
        for(var i = 0; i < arr.length; i++){ if(taskStatus(arr[i]) === flag && arr[i].infoHash) hs.push(s(arr[i].infoHash)); }
        if(hs.length) c.deleteOfflineTasks(hs, false);
      }
      toastMsg('已清理'); safeRefresh(false); return 'hiker://empty';
    }catch(e){ return 'toast://清理失败：' + s(e && e.message || e); }
  }
  function delTaskAction(h){
    try{ baseClient().deleteOfflineTasks([s(h)], false); toastMsg('已移除任务记录'); safeRefresh(false); return 'hiker://empty'; }
    catch(e){ return 'toast://移除失败：' + s(e && e.message || e); }
  }
  function retryTaskAction(h, u){
    try{
      var c = baseClient(), dest = resolveOfflineTargetCid(c);
      c.deleteOfflineTasks([s(h)], false);
      c.addOfflineTaskURIs([s(u)], dest);
      toastMsg('已按当前目录重新提交'); safeRefresh(false); return 'hiker://empty';
    }catch(e){ return 'toast://重新提交失败：' + s(e && e.message || e); }
  }
  function openCompletedTask(raw){
    var info = {};
    try{ info = JSON.parse(s(raw || '{}')); }catch(e){}
    try{
      var c = baseClient();
      var scan = scanTaskVideos(c, info.fid, info.pid, info.name);
      var primary = [];
      for(var i = 0; i < scan.videos.length; i++){ if(!isNoiseName(scan.videos[i].name)) primary.push(scan.videos[i]); }
      if(primary.length === 1){
        var v = primary[0];
        return playStore.play(JSON.stringify({ pc: s(v.pickCode), fid: s(v.fileId), name: s(v.name), size: Number(v.size || 0), kind: 'video' }));
      }
    }catch(e2){}
    return route('115OfflineResult', { fid: s(info.fid), pid: s(info.pid), hash: s(info.hash), name: s(info.name || '离线结果') });
  }
  function restoreRecycleAction(rid){
    try{
      var c = webClient(), fn = c.revertRecycleBin || c.restoreRecycleBin;
      if(!fn) return 'toast://当前驱动不支持还原';
      var r = fn.call(c, [s(rid)]);
      if(r && r.state === false) throw new Error(r.error || r.msg || '还原失败');
      toastMsg('已还原'); safeRefresh(false); return 'hiker://empty';
    }catch(e){ return 'toast://还原失败：' + s(e && e.message || e); }
  }
  function purgeRecycleAction(rid, pwd, nm){
    pwd = trim(pwd);
    if(!pwd) return 'toast://已取消';
    try{
      var c = webClient();
      var r = c.cleanRecycleBin(pwd, [s(rid)]);
      if(r && r.state === false) throw new Error(r.error || r.msg || '删除失败');
      toastMsg('已永久删除「' + s(nm) + '」'); safeRefresh(false); return 'hiker://empty';
    }catch(e){ return 'toast://删除失败：' + s(e && e.message || e); }
  }
  function emptyRecycleAction(pwd){
    pwd = trim(pwd);
    if(!pwd) return 'toast://已取消';
    try{
      var c = webClient(), fn = c.listRecycleBin || c.getRecycleBin;
      var ids = [], seen = {}, offset = 0, guard = 0;
      while(guard < 200){
        var raw = fn.call(c, offset, 40);
        var arr = isArr(raw) ? raw : ((raw && isArr(raw.data)) ? raw.data : ((raw && isArr(raw.list)) ? raw.list : []));
        if(!arr.length) break;
        for(var i = 0; i < arr.length; i++){
          var x = arr[i] || {}, rid = s(x.fileId || x.file_id || x.id || x.rid);
          if(rid && !seen[rid]){ seen[rid] = 1; ids.push(rid); }
        }
        offset += arr.length; guard++;
        if(arr.length < 40) break;
      }
      if(!ids.length) return 'toast://回收站已为空';
      for(var z = 0; z < ids.length; z += 40){ c.cleanRecycleBin(pwd, ids.slice(z, z + 40)); }
      toastMsg('已清空回收站（' + ids.length + ' 项）'); safeRefresh(false); return 'hiker://empty';
    }catch(e){ return 'toast://清空失败：' + s(e && e.message || e); }
  }
  function importCookieAction(cStr){
    cStr = trim(cStr);
    if(!cStr) return 'toast://已取消';
    if(!/UID\s*=/i.test(cStr)) return 'toast://Cookie 格式错误：需要包含 UID=';
    try{
      var c = api.newClient(true, cStr);
      c.setUserAgent(api.UA.UAChrome);
      var u = c.getUser();
      si('115Cookie', cStr);
      toastMsg('登录成功：' + s((u && (u.user_name || u.userName)) || '115 用户'));
      safeRefresh(false);
      return 'hiker://empty';
    }catch(e){ return 'toast://Cookie 校验失败：' + s(e && e.message || e); }
  }
  function syncWebCookieAction(){
    var ck = '';
    try{ if(typeof getVar === 'function') ck = trim(getVar('115_web_cookie_tmp', '')); }catch(e){}
    if(!ck){
      try{ if(typeof getCookie === 'function') ck = trim(getCookie('https://webapi.115.com') || getCookie('https://115.com') || ''); }catch(e2){}
    }
    if(!ck || !/UID=/i.test(ck)) return 'toast://尚未读取到有效 Cookie，请先完成网页登录后重试';
    try{ if(typeof clearVar === 'function') clearVar('115_web_cookie_tmp'); }catch(e3){}
    return importCookieAction(ck);
  }
  function checkQrLoginAction(sessJson, appId){
    var sess = null;
    try{ sess = JSON.parse(s(sessJson || '{}')); }catch(e){}
    if(!sess || !sess.uid) return 'toast://二维码会话无效，请刷新二维码';
    var client = api.newClient(false), st = null;
    try{ st = client.qrcodeStatus(sess); }catch(e){
      var msg = s(e && e.message || e);
      if(/40199002|expired|过期/i.test(msg)){ ci('115QrSession'); safeRefresh(false); return 'toast://二维码已过期，已换新'; }
      return 'toast://查询失败：' + msg;
    }
    var code = parseInt(st && st.status, 10);
    if(code === 0) return 'toast://等待扫码，请用 115 官方 App 扫一扫';
    if(code === 1) return 'toast://已扫码，请在手机点击「允许登录」后再点此按钮';
    if(code === 2){
      try{
        var cr = client.qrcodeLoginWithApp(sess, appId || api.LoginApp.Web);
        var cookie = api.Credential.toCookieString(cr);
        si('115Cookie', cookie);
        ci('115QrSession');
        toastMsg('登录成功 · Cookie 已保存');
        safeRefresh(false);
        return 'hiker://empty';
      }catch(e2){ return 'toast://登录失败：' + s(e2 && e2.message || e2); }
    }
    if(code === -1 || code === -2){ ci('115QrSession'); safeRefresh(false); return 'toast://二维码已过期或已取消，已换新'; }
    return 'toast://状态：' + s((st && (st.message || st.msg)) || code);
  }
  function setPlayModeAction(v){ si('115PlayMode', s(v).indexOf('HLS') >= 0 ? 'hls' : 'raw'); toastMsg('起播策略已更新'); safeRefresh(false); return 'hiker://empty'; }
  function setExtraLinesAction(v){ si('115PlayExtraLines', s(v).indexOf('开启') >= 0 ? 'on' : 'off'); toastMsg('多线路与字幕开关已更新'); safeRefresh(false); return 'hiker://empty'; }
  function setPlayUaAction(v){
    var m = { '115浏览器（推荐）': api.UA.UA115Browser, '115网盘App': api.UA.UA115Disk, 'iOS App': api.UA.IosApp };
    si('115PlayUA', m[s(v)] || api.UA.UA115Browser); toastMsg('播放 UA 已更新'); safeRefresh(false); return 'hiker://empty';
  }
  function cleanupTransfersAction(){
    var r = api.share.cleanupTransfers(true);
    safeRefresh(false);
    if(r.deleted > 0) return 'toast://已删除 ' + r.deleted + ' 个转存文件';
    if(r.failed > 0) return 'toast://' + r.failed + ' 个删除失败，稍后重试';
    return 'toast://没有需要清理的转存';
  }
  function runLinkDiagAction(){
    var rep = ['== 115.简 链路诊断 V' + VERSION + ' =='];
    try{
      var c = webClient();
      var u = c.getUser();
      rep.push('getUser: OK ' + s(u.user_name || u.userName || u.user_id));
      var r = c.getFiles('0', { pageSize: 20 });
      var first = null;
      for(var i = 0; i < (r.files || []).length; i++) if(!r.files[i].isDirectory){ first = r.files[i]; break; }
      if(!first){ rep.push('根目录暂无文件，跳过直链测试'); return 'copy://' + rep.join('\n'); }
      var uas = [['115Browser', api.UA.UA115Browser], ['115Disk', api.UA.UA115Disk], ['IosApp', api.UA.IosApp]];
      for(var j = 0; j < uas.length; j++){
        try{
          var res = c.downloadWithUA(first.pickCode, uas[j][1]);
          rep.push(uas[j][0] + ': ' + (res && res.url ? 'OK' : '无 url'));
        }catch(ex){ rep.push(uas[j][0] + ': FAIL ' + s(ex && ex.message || ex).slice(0, 60)); }
      }
    }catch(e){ rep.push('FAIL: ' + s(e && e.message || e)); }
    return 'copy://' + rep.join('\n');
  }

  api.playStore = playStore;
  api.fileOps = fileOps;
  api.batchOps = batchOps;
  api.ui = {
    version: VERSION,
    build: BUILD,
    route: route,
    home: home,
    fileManage: fileManage,
    list: fileManage,
    fileInfo: fileInfo,
    offline: offline,
    offlineCenter: offlineCenter,
    offlineResult: offlineResult,
    offlineTargetPicker: offlineTargetPicker,
    search: search,
    ruleSearch: ruleSearch,
    folderSearch: folderSearch,
    share: share,
    recycle: recycle,
    fileBatch: fileBatch,
    folderPicker: folderPicker,
    fileShortcuts: fileShortcuts,
    playHistory: playHistory,
    accountCenter: accountCenter,
    account: account,
    qrLogin: qrLogin,
    webLogin: webLogin,
    accountDiag: accountDiag,
    openInput: openInput,
    openShareInput: openShareInput,
    toggleViewAction: toggleViewAction,
    setSortAction: setSortAction,
    setFilterAction: setFilterAction,
    mkdirAction: mkdirAction,
    renamePrompt: renamePrompt,
    renameAction: renameAction,
    deletePrompt: deletePrompt,
    deleteAction: deleteAction,
    openSinglePicker: openSinglePicker,
    toggleFavDirAction: toggleFavDirAction,
    toggleFavVideoAction: toggleFavVideoAction,
    toggleBatchItem: toggleBatchItem,
    batchDeleteAction: batchDeleteAction,
    execBatchPickerAction: execBatchPickerAction,
    setOfflineTargetAction: setOfflineTargetAction,
    resetOfflineTargetAction: resetOfflineTargetAction,
    addOfflineAction: addOfflineAction,
    clearOfflineAction: clearOfflineAction,
    delTaskAction: delTaskAction,
    retryTaskAction: retryTaskAction,
    openCompletedTask: openCompletedTask,
    restoreRecycleAction: restoreRecycleAction,
    purgeRecycleAction: purgeRecycleAction,
    emptyRecycleAction: emptyRecycleAction,
    importCookieAction: importCookieAction,
    syncWebCookieAction: syncWebCookieAction,
    checkQrLoginAction: checkQrLoginAction,
    setPlayModeAction: setPlayModeAction,
    setExtraLinesAction: setExtraLinesAction,
    setPlayUaAction: setPlayUaAction,
    cleanupTransfersAction: cleanupTransfersAction,
    runLinkDiagAction: runLinkDiagAction,
    btihOf: btihOf,
    resolveOfflineTargetCid: resolveOfflineTargetCid,
    savedTargetInfo: savedTargetInfo
  };
})(__api);

return __api;

})()
