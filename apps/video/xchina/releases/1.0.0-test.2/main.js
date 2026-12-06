(function(){

/* Tiankong 小黄书 V1.0.0-test.1 (Build 10001) — Clean-Slate Rewrite for xchina.co + litu100.xyz */
var XChinaV1 = (function(){
  var VERSION = "1.0.0-test.2";
  var BUILD = 10002;
  var DIR = "hiker://files/tiankong/小黄书";
  var CORE_PATH = "hiker://files/tiankong/小黄书/main.js";
  var UA = 'Mozilla/5.0 (Linux; U; Android 13; zh-Hans-CN; PFJM10 Build/TP1A.220905.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/135.0.4896.58 Quark/6.13.6.581 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","video":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFnUlEQVR42u2dy24jRRSGZ4W7e511v0Q2XLa8wTBLv4Q3bOLhEiCXiWNobrZZIaTALNCwYIe8IGy8RjAapOk499ieTOILCkSZdKFjt5OMJyJVXX/Z7so50v8C32d3Vdelz507XFxcXFxcwOqUPb9T9rKdshd0Sl61U/LCTsnrtUte1C55ov31SL7yxPFovrzM0TBfvJrnn1+TgOKKw6v57OU8o3x6TYpu1Cq6vVbRDVtFt9oqukFr1c22Vl1/qqF3y95Mt+zlOmWv1il7op/SZdrDTDd80RrN6iDNQWrNVTfXLLgz0wO+4vndshd0y150Ad5O+IMU+omaBTdoFib8r+hWvDyB714Fbz/8izQKbtRYcfOTAD/brXg1An+L4YvGykVqjRV3dlzws93K4FfP8F9K1HjgZk3Dz3UrA/AMfyQPXHEwSI7hTw6+GQnxY4fhy8EXB8sOJYsccPmZrwafEu0vO7MIATzbUYcv9ilLTg0xz2f4yeAPk9d5w40YvhZ8SrS/5PhJ1nYChq8Nf5BFJ0iysBYxfAh8sbfoRHuLzoyKgBzDh8EfRv7dwPIl5UnAp9Rk4fsMHw5f7C3048sIyDJ8I/ApWRkBAcM3Al/sLkjMhuI9XIaPh0+pyggIGb4R+GL3EyeUEdBj+EbgU3o3CkjJ0ZE0wqdEMgKMwe/9fE+cPvlenHfqQpyfiamp8zPxol0XJ3+uiaNH90zB7+dmAQbgdx6+Jc52fxNpqdPtdXH47Rtw+OoCAPDpVz9Vv3aFf8XRj+9A4e98rCIA9MtPJfwrEp7RPwEEX14A6JmfpsfO/z2OUPDlBAAHXFuKHkUI+FICUFNNmu3YUid/rEHgqwvQmOf3p5qW1IvjOgT+zkcqAjRfslI9+F4zGCPgb0sLALzh2lYI+HICQMsL6Nopvy1Owl8nLkAHvpIA3bUddP317mv9kIhJCdCFLy0AsbBmSsAwh7/Mj1UAAv72vIQA1KqmaQHjFoGALy8AsKQ8LgHDx5Lp8QEBX04AaD1/nALGIQIBfyuJgKSbKZMQYHKgRsDfms+oCdDZyZqkABPjAwL+1ocKAnS3EadBAFIEAr60AMQe7jQJQIwPCPhSAlAb6NYLSAA/mYCEpxdsewQh4KsL0Dg6YtsgjIC/+YGKAM1zO7ZNQxHw5QUADk3Z9iKGgC8nAHRizbalCAR8SQGY44K2LcYh4EsJQJ3VtG05GgF/830VAZoHZW3bkEHAlxcAOKVs25YkAn5dSgDoiLhthYCvLEDnfL5tx1IQ8JUE6F6OoPP2ttTZcR0Cv/6epADEzZR/Hq9ZI+Dv39cg8KUEoK4FtX+y53Bu6+FdCHw5AcA7Wac766mH/+/mOgx+MgEaF+Kef/dm6i9oHHzzOgz+hrIAwG3E40fpvaLU+uEuFP7GfRUBwKug9E+gmyZpeuygf/kEX16AoXu4dAWUroL2p6hTdk2Vppo020EOuKPw5QQMvp+fxkvQsKMjpuBv3M/cfFE7bl7A8PHwKT0ZASHDNwJfbOQzoYyAKsM3Al+E+UxVRkDA8I3Ap9z8waa4YQ3Dx8OnZGUE+AzfCHwRzmXkvqAbdwti+Fj48h/yjls1MXwcfIr8h1upT1bcqonhY+BH4VxGrfdY3CeL4evDp6h9vDsW4Md9shi+HvxIevAdLWpSxvC14FP0Gr3FTcoYfjL4ei1MYgGzcZMyhq8GP3o6l8F016MOcQxfCb54OpfBdtWj5mQMXxq+mW56fQkMfzLwLyQsO9m4SRnDf/WZb7aZ57CoQxw1KWP4l7Md2ICrJGLJycd9sm7zS9b4GzqPSPCpT1bcquk2re0Eid9wTRT1yaJWTdQtyOYlZVrVVF5YG7uMBcenhjXUM4XadlDnCGpeQN/PT8PRETq9QBvotIdL24i0kzVVv3YuLi4uLivqP2UqK3nHSC8pAAAAAElFTkSuQmCC","photo":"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","comic":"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","fiction":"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","model":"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","category":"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","settings":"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"};
  var CATS = {"fiction":{"小说分类":[["全部","/fictions/{page}.html","fiction"],["人妻女友","/fictions/tag-1/{page}.html","fiction"],["编辑推荐","/fictions/tag-101/{page}.html","fiction"],["长篇连载","/fictions/tag-102/{page}.html","fiction"],["都市生活","/fictions/tag-4/{page}.html","fiction"],["家庭乱伦","/fictions/tag-9/{page}.html","fiction"],["多人群交","/fictions/tag-10/{page}.html","fiction"],["强暴性虐","/fictions/tag-13/{page}.html","fiction"],["古典玄幻","/fictions/tag-8/{page}.html","fiction"],["学生校园","/fictions/tag-2/{page}.html","fiction"],["绿帽主题","/fictions/tag-16/{page}.html","fiction"],["公司职场","/fictions/tag-11/{page}.html","fiction"],["经验故事","/fictions/tag-7/{page}.html","fiction"],["露出暴露","/fictions/tag-12/{page}.html","fiction"],["有声小说","/fictions/tag-999/{page}.html","fiction"],["西方主题","/fictions/tag-14/{page}.html","fiction"],["动漫游戏","/fictions/tag-5/{page}.html","fiction"],["伴侣交换","/fictions/tag-3/{page}.html","fiction"],["同性主题","/fictions/tag-15/{page}.html","fiction"],["名人明星","/fictions/tag-6/{page}.html","fiction"],["经典回忆","/fictions/tag-103/{page}.html","fiction"],["耽美小说","/fictions/tag-99/{page}.html","fiction"]]},"comic":{"漫画分类":[["全部","https://litu100.xyz/comics/{page}.html","comic"],["连载中","https://litu100.xyz/comics/kk-1/{page}.html","comic"],["已完结","https://litu100.xyz/comics/kk-2/{page}.html","comic"],["单行本","https://litu100.xyz/comics/kk-3/{page}.html","comic"],["韩国","https://litu100.xyz/comics/kk-韩国/{page}.html","comic"],["日本","https://litu100.xyz/comics/kk-日本/{page}.html","comic"],["中国","https://litu100.xyz/comics/kk-中国/{page}.html","comic"]]},"photo":{"专辑":[["秀人网特色主题","/photos/album-1/{page}.html","photo"],["大尺主题","/photos/album-2/{page}.html","photo"],["性爱主题","/photos/album-3/{page}.html","photo"],["露出主题","/photos/album-4/{page}.html","photo"],["Cosplay主题","/photos/album-5/{page}.html","photo"],["道具主题","/photos/album-6/{page}.html","photo"],["捆绑主题","/photos/album-7/{page}.html","photo"],["白虎主题","/photos/album-8/{page}.html","photo"],["女同主题","/photos/album-9/{page}.html","photo"],["有原图","/photos/album-10/{page}.html","photo"],["有视频","/photos/album-11/{page}.html","photo"],["业余自拍","/photos/album-12/{page}.html","photo"]],"中国工作室":[["PANS","/photos/series-6310ce9b90056/{page}.html","photo"],["黄甫","/photos/series-665f8bafab4bc/{page}.html","photo"],["行色","/photos/series-64f44d99ce673/{page}.html","photo"],["其他中国工作室","/photos/series-665f7d787d681/{page}.html","photo"],["风吟鸟唱","/photos/series-6666a7ac3ba9c/{page}.html","photo"],["相约中国","/photos/series-5f1dcdeaee582/{page}.html","photo"],["希威社","/photos/series-665f8595408fa/{page}.html","photo"],["丽图100","/photos/series-5f1d784995865/{page}.html","photo"],["潘多拉","/photos/series-5f23c44cd66bd/{page}.html","photo"],["轰趴猫","/photos/series-5f1ae6caae922/{page}.html","photo"],["A4U","/photos/series-5f60b98248a81/{page}.html","photo"],["深夜企划","/photos/series-638e5a60b1770/{page}.html","photo"],["蜜丝","/photos/series-5f2089564c6c2/{page}.html","photo"],["北京天使","/photos/series-622c7f95220a4/{page}.html","photo"],["推女郎","/photos/series-5f14a5eb5b0d7/{page}.html","photo"],["头条女神","/photos/series-5f14806585bef/{page}.html","photo"],["爱丝","/photos/series-5f15f389e993e/{page}.html","photo"],["无忌影社","/photos/series-619a92aa1fa7a/{page}.html","photo"],["果团网","/photos/series-5f1817b42772b/{page}.html","photo"],["尤美","/photos/series-61b997728043b/{page}.html","photo"],["爱尤物","/photos/series-5f148046cb2c7/{page}.html","photo"],["ISS系列","/photos/series-646c69b675f3d/{page}.html","photo"],["U238","/photos/series-67028a27d02a6/{page}.html","photo"],["妖精社","/photos/series-5f4b5f4eb8b71/{page}.html","photo"],["DDY","/photos/series-5f15f727df393/{page}.html","photo"],["蜜柚摄影","/photos/series-676c3e9b90749/{page}.html","photo"],["东莞V女郎","/photos/series-5f22ea422221c/{page}.html","photo"],["SK丝库","/photos/series-5f382ba894af4/{page}.html","photo"]],"各国其他套图":[["国模套图","/photos/series-64be21c972ca4/{page}.html","photo"],["韩模套图","/photos/series-64be22b4a0fa0/{page}.html","photo"],["日模套图","/photos/series-64be2283bf3af/{page}.html","photo"],["书籍扫描","/photos/series-6860e3d718c78/{page}.html","photo"],["台模套图","/photos/series-64be21ef4cc51/{page}.html","photo"],["港模套图","/photos/series-64be224b662c0/{page}.html","photo"],["其他地区套图","/photos/series-64be239ce73d4/{page}.html","photo"]],"秀人网旗下":[["全部秀人旗下","/photos/series-6660093348354/{page}.html","photo"],["私购流出","/photos/series-66600a3a227ee/{page}.html","photo"],["秀人网","/photos/series-5f1476781eab4/{page}.html","photo"],["语画界","/photos/series-601ef80997845/{page}.html","photo"],["星颜社","/photos/series-6141c88882a36/{page}.html","photo"],["爱蜜社","/photos/series-5f71afc92d8ab/{page}.html","photo"],["尤蜜荟","/photos/series-5f184ff551888/{page}.html","photo"],["花漾","/photos/series-5fc4ce40386af/{page}.html","photo"],["模范学院","/photos/series-5f181625966a6/{page}.html","photo"],["美媛馆","/photos/series-5f1495dbda4de/{page}.html","photo"],["蜜桃社","/photos/series-5f1dd5a7ebe9a/{page}.html","photo"],["尤物馆","/photos/series-60673bec9dd11/{page}.html","photo"],["FEILIN嗲囡囡","/photos/series-5f14a3105d3e8/{page}.html","photo"],["影私荟","/photos/series-63d435352808c/{page}.html","photo"],["瑞丝馆","/photos/series-61263de287e2f/{page}.html","photo"]],"韩国工作室":[["ArtGravia","/photos/series-60a4a953ca563/{page}.html","photo"],["Makemodel","/photos/series-665f81885f103/{page}.html","photo"],["Pure Media","/photos/series-6224e755e21f4/{page}.html","photo"],["Loozy","/photos/series-62888afad416b/{page}.html","photo"],["Espacia Korea","/photos/series-665a2385a2367/{page}.html","photo"]],"日本工作室":[["KUNI Scan","/photos/series-66f9665804471/{page}.html","photo"],["FRIDAY","/photos/series-66659e2d94489/{page}.html","photo"],["周刊ポストデジタル","/photos/series-66e68b9c96ab0/{page}.html","photo"],["Escape","/photos/series-66603af933ec9/{page}.html","photo"],["Prestige","/photos/series-670791f5f2f0f/{page}.html","photo"],["Super Pose Book","/photos/series-62a0a15911f16/{page}.html","photo"],["Graphis","/photos/series-6450b47c9db0b/{page}.html","photo"]],"台湾工作室":[["JVID","/photos/series-637b2029d2347/{page}.html","photo"],["Fantasy Factory","/photos/series-5f889afb37619/{page}.html","photo"],["ED Mosaic","/photos/series-68610041d0aa8/{page}.html","photo"],["TPimage","/photos/series-5f7a0a80d3d66/{page}.html","photo"]],"其他套图":[["街拍","/photos/series-6836cd1a2d51d/{page}.html","photo"],["AI图区","/photos/series-6443d480eb757/{page}.html","photo"]],"业余自拍":[["全部自拍","/amateurs/{page}.html","amateur"]]},"video":{"中文AV":[["麻豆传媒","/videos/series-5f904550b8fcc/{page}.html","video"],["独立创作者","/videos/series-61bf6e439fed6/{page}.html","video"],["蜜桃传媒","/videos/series-5fe8403919165/{page}.html","video"],["糖心Vlog","/videos/series-61014080dbfde/{page}.html","video"],["星空传媒","/videos/series-6054e93356ded/{page}.html","video"],["天美传媒","/videos/series-60153c49058ce/{page}.html","video"],["果冻传媒","/videos/series-5fe840718d665/{page}.html","video"],["精东影业","/videos/series-60126bcfb97fa/{page}.html","video"],["香蕉视频","/videos/series-65e5f74e4605c/{page}.html","video"],["爱豆传媒","/videos/series-63d134c7a0a15/{page}.html","video"],["杏吧原版","/videos/series-6072997559b46/{page}.html","video"],["IBiZa Media","/videos/series-64e9cce89da21/{page}.html","video"],["性视界","/videos/series-63490362dac45/{page}.html","video"],["大象传媒","/videos/series-65bcaa9688514/{page}.html","video"],["扣扣传媒","/videos/series-6230974ada989/{page}.html","video"],["ED Mosaic","/videos/series-63732f5c3d36b/{page}.html","video"],["萝莉社","/videos/series-6360ca9706ecb/{page}.html","video"],["SA国际传媒","/videos/series-633ef3ef07d33/{page}.html","video"],["其他中文AV","/videos/series-63986aec205d8/{page}.html","video"],["抖阴","/videos/series-6248705dab604/{page}.html","video"],["葫芦影业","/videos/series-6193d27975579/{page}.html","video"],["乌托邦","/videos/series-637750ae0ee71/{page}.html","video"],["爱神传媒","/videos/series-6405b6842705b/{page}.html","video"],["乐播传媒","/videos/series-60589daa8ff97/{page}.html","video"],["91茄子","/videos/series-639c8d983b7d5/{page}.html","video"],["草莓视频","/videos/series-671ddc0b358ca/{page}.html","video"],["YOYO","/videos/series-64eda52c1c3fb/{page}.html","video"],["51吃瓜","/videos/series-671dd88d06dd3/{page}.html","video"],["哔哩传媒","/videos/series-64458e7da05e6/{page}.html","video"],["映秀传媒","/videos/series-6560dc053c99f/{page}.html","video"],["西瓜影视","/videos/series-648e1071386ef/{page}.html","video"],["思春社","/videos/series-64be8551bd0f1/{page}.html","video"]],"日本AV":[["有码AV","/videos/series-6395aba3deb74/{page}.html","video"],["无码AV","/videos/series-6395ab7fee104/{page}.html","video"],["解说AV","/videos/series-6608638e5fcf/{page}.html","video"]],"业余拍摄":[["探花现场","/videos/series-63965bf7b7f51/{page}.html","video"],["主播现场","/videos/series-63965bd5335fc/{page}.html","video"]],"情色电影":[["华语电影","/videos/series-6396492fdb1a0/{page}.html","video"],["日韩电影","/videos/series-6396494584b57/{page}.html","video"],["欧美电影","/videos/series-63964959ddb1b57/{page}.html","video"]],"其他影片":[["其他亚洲影片","/videos/series-63963ea949a82/{page}.html","video"],["门事件","/videos/series-63963de3f2a0f/{page}.html","video"],["其他欧美影片","/videos/series-6396404e6bdb5/{page}.html","video"],["无关色情","/videos/series-66643478ceedd/{page}.html","video"]]}};

  var MAIN_BASE = 'https://xchina.co';
  var FALLBACK_BASE = 'https://xchina001.ink';
  var COMIC_BASE = 'https://litu100.xyz';
  var RELEASE_PAGE = 'https://xiaohuangshu.me';

  var KEY_BASE = 'xc_v1_main_base';
  var KEY_IMG_MODE = 'xc_v1_img_mode'; /* 'site' | 'imgHost' | 'none' */
  var KEY_FAV = 'xc_favorites_v1';
  var KEY_MODEL_FAV = 'xc_model_favorites_v1';
  var KEY_HIS = 'xc_history_v1';
  var KEY_SEA = 'xc_search_history_v1';
  var KEY_COL = 'xc_card_layout_v1';

  var HOME_TABS = [
    { id:'video',   name:'精选视频', path:'/videos/{page}.html',   type:'video' },
    { id:'photo',   name:'高清套图', path:'/photos/{page}.html',   type:'photo' },
    { id:'comic',   name:'禁漫专区', path:'https://litu100.xyz/comics/{page}.html', type:'comic' },
    { id:'fiction', name:'热门小说', path:'/fictions/{page}.html', type:'fiction' },
    { id:'amateur', name:'业余自拍', path:'/amateurs/{page}.html', type:'amateur' },
    { id:'model',   name:'人气模特', path:'/models/{page}.html',   type:'model' }
  ];

  var AD_TAG_RE = /(?:VPN|下载|APP|论坛|加速|推广|广告|一键|脱衣|换脸|楼凤|约炮|兼职|博彩|棋牌|官方群|TG|电报)/i;

  /* Materialize real 96x96 PNG icons to hiker://files/tiankong/小黄书/icons/<name>.png (100% Glide compatible) */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'logo');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof java !== 'undefined' && typeof android !== 'undefined'){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = android.util.Base64.decode(b64, 0);
            var fos = new java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(e0){} }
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

  function clean(s){
    s = String(s==null?'':s)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\uFFFD/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return (s==='null'||s==='undefined') ? '' : s;
  }

  function origin(u){
    var m = String(u||'').match(/^(https?:\/\/[^\/?#]+)/i);
    return m ? m[1] : '';
  }

  function mainBase(){
    var b = String(getItem(KEY_BASE, MAIN_BASE) || MAIN_BASE).replace(/\/+$/, '');
    return /^https?:\/\//i.test(b) ? b : MAIN_BASE;
  }

  function abs(u, base){
    u = String(u||'').trim().replace(/\\\//g,'/').replace(/&amp;/gi,'&');
    if(!u || /^(?:javascript:|data:|blob:|about:|#)/i.test(u)) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    base = origin(base) || mainBase();
    if(u.charAt(0)==='/') return base + u;
    return base + '/' + u.replace(/^\.\//, '');
  }

  function qp(name, def){
    try{
      if(typeof MY_PARAMS==='object' && MY_PARAMS && MY_PARAMS[name]!=null && String(MY_PARAMS[name])!==''){
        return String(MY_PARAMS[name]);
      }
    }catch(e){}
    var u = String(typeof MY_URL==='undefined'?'':MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&') + '=([^&#]*)');
    var m = u.match(re);
    if(!m) return def==null?'':String(def);
    try{ return decodeURIComponent(m[1].replace(/\+/g,' ')); }catch(e2){ return m[1]; }
  }

  function curPage(){
    var p = Number(typeof MY_PAGE !== 'undefined' ? MY_PAGE : qp('p', '1'));
    return p > 0 ? p : 1;
  }

  function liveCookie(host){
    try{ return String(getCookie(host || mainBase()) || ''); }catch(e){ return ''; }
  }

  function reqHeaders(url){
    var host = origin(url) || mainBase();
    var h = {
      'User-Agent': UA,
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en-US;q=0.8,en;q=0.7',
      'Referer': host + '/'
    };
    var ck = liveCookie(host);
    if(ck) h.Cookie = ck;
    return h;
  }

  function isCloudflare(html){
    var s = String(html || '');
    return s.length < 200 || s.indexOf('Just a moment') >= 0 || s.indexOf('Attention Required! | Cloudflare') >= 0 || s.indexOf('cf-browser-verification') >= 0 || s.indexOf('challenge-platform') >= 0 || s.indexOf('cf-chl-') >= 0;
  }

  function webViewFetch(url){
    try{
      if(typeof fetchCodeByWebView === 'function'){
        return String(fetchCodeByWebView(url, {
          timeout: 18000,
          headers: reqHeaders(url),
          blockRules: ['.woff', '.woff2', '.ttf', '.ico']
        }) || '');
      }
    }catch(e){}
    return '';
  }

  function fetchHtml(pathOrUrl, timeout){
    var raw = String(pathOrUrl || '/');
    var isComic = /^https?:\/\/(?:[^\/]+\.)?litu100\.xyz/i.test(raw);
    var candidates = [];
    if(/^https?:\/\//i.test(raw)){
      candidates.push(raw);
      if(!isComic && raw.indexOf(MAIN_BASE) === 0) candidates.push(FALLBACK_BASE + raw.slice(MAIN_BASE.length));
    }else{
      var rel = raw.charAt(0) === '/' ? raw : ('/' + raw);
      candidates.push(mainBase() + rel);
      if(mainBase() !== FALLBACK_BASE) candidates.push(FALLBACK_BASE + rel);
    }

    var lastHtml = '', firstUrl = candidates[0] || abs(raw, mainBase());
    // 1. Fast OkHttp fetch across primary + fallback mirror
    for(var i=0;i<candidates.length;i++){
      var u = candidates[i], h = '';
      try{ h = String(fetch(u, { headers: reqHeaders(u), timeout: timeout || 11000 }) || ''); }catch(e){ h = ''; }
      lastHtml = h;
      if(!isCloudflare(h) && h.length > 500){
        if(!isComic && origin(u)) setItem(KEY_BASE, origin(u));
        return { html: h, url: u, base: origin(u) || mainBase(), cf: false, ok: true };
      }
    }
    // 2. Seamless real Chromium WebView fetch (matches phone browser TLS, no manual human check needed!)
    for(var j=0;j<candidates.length;j++){
      var wu = candidates[j], wh = webViewFetch(wu);
      if(wh && !isCloudflare(wh) && wh.length > 500){
        if(!isComic && origin(wu)) setItem(KEY_BASE, origin(wu));
        return { html: wh, url: wu, base: origin(wu) || mainBase(), cf: false, ok: true };
      }
      if(wh) lastHtml = wh;
    }
    return { html: lastHtml, url: firstUrl, base: origin(firstUrl) || mainBase(), cf: isCloudflare(lastHtml), ok: false };
  }

  function imgMode(){
    var m = getItem(KEY_IMG_MODE, 'site');
    return (m === 'imgHost' || m === 'none') ? m : 'site';
  }

  function imgUrl(raw, pageOrigin){
    var u = abs(raw, pageOrigin);
    if(!u || /\/(?:logo|favicon|placeholder|default|loading)\./i.test(u) || /\.svg(?:\?|$)/i.test(u)) return '';
    var mode = imgMode();
    if(mode === 'none') return u;
    var ref = mode === 'imgHost' ? (origin(u) + '/') : ((origin(pageOrigin) || mainBase()) + '/');
    var hdrs = { 'User-Agent': UA, 'Referer': ref };
    var ck = liveCookie(origin(pageOrigin) || mainBase());
    if(ck && mode === 'site') hdrs.Cookie = ck;
    return u + '@headers=' + JSON.stringify(hdrs);
  }

  /* Local Storage Helpers */
  function readList(key){ try{ var a = JSON.parse(getItem(key,'[]')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function writeList(key, arr){ try{ setItem(key, JSON.stringify((arr||[]).slice(0, 120))); }catch(e){} }
  function getFavs(){ return readList(KEY_FAV); }
  function isFav(url){ var a = getFavs(); for(var i=0;i<a.length;i++) if(a[i]&&a[i].url===url) return true; return false; }
  function toggleFav(item){
    var a = getFavs(), out = [], found = false;
    for(var i=0;i<a.length;i++){
      if(a[i] && a[i].url === item.url){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ url:item.url, type:item.type||'video', title:item.title, cover:item.cover||'', sub:item.sub||'', time:Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function getModelFavs(){ return readList(KEY_MODEL_FAV); }
  function isModelFav(url){ var a = getModelFavs(); for(var i=0;i<a.length;i++) if(a[i]&&a[i].url===url) return true; return false; }
  function toggleModelFav(item){
    var a = getModelFavs(), out = [], found = false;
    for(var i=0;i<a.length;i++){
      if(a[i] && a[i].url === item.url){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ url:item.url, name:item.name, cover:item.cover||'', time:Date.now() });
    writeList(KEY_MODEL_FAV, out);
    return !found;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var a = getHistory(), out = [{ url:item.url, type:item.type||'video', title:item.title, cover:item.cover||'', sub:item.sub||'', time:Date.now() }];
    for(var i=0;i<a.length;i++) if(a[i] && a[i].url !== item.url) out.push(a[i]);
    writeList(KEY_HIS, out);
  }
  function searchHistory(){ return readList(KEY_SEA); }
  function saveSearch(kw){
    kw = clean(kw); if(!kw) return;
    var a = searchHistory(), out = [kw];
    for(var i=0;i<a.length;i++) if(a[i] && a[i] !== kw) out.push(a[i]);
    writeList(KEY_SEA, out.slice(0, 20));
  }
  function clearLocal(kind){
    if(kind==='fav') writeList(KEY_FAV, []);
    else if(kind==='model') writeList(KEY_MODEL_FAV, []);
    else if(kind==='history') writeList(KEY_HIS, []);
    else if(kind==='search') writeList(KEY_SEA, []);
  }
  function cardCol(){ return getItem(KEY_COL, 'movie_2') === 'movie_3' ? 'movie_3' : 'movie_2'; }

  /* Parsers */
  function extractBgOrImg(block, base){
    var m = block.match(/style\s*=\s*["'][^"']*url\s*\(\s*['"]?([^'")\s]+)['"]?\s*\)/i) ||
            block.match(/\bdata-poster\s*=\s*["']([^"']+)["']/i) ||
            block.match(/\bdata-original\s*=\s*["']([^"']+)["']/i) ||
            block.match(/\bdata-src\s*=\s*["']([^"']+)["']/i) ||
            block.match(/\bdata-lazy-src\s*=\s*["']([^"']+)["']/i) ||
            block.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i);
    return m ? abs(m[1], base) : '';
  }

  function detectType(href, fallbackType){
    var s = String(href || '');
    if(/\/video\//i.test(s)) return 'video';
    if(/\/photo\//i.test(s)) return 'photo';
    if(/\/amateur\//i.test(s)) return 'amateur';
    if(/\/comic\//i.test(s)) return 'comic';
    if(/\/fiction\//i.test(s)) return 'fiction';
    if(/\/model\//i.test(s)) return 'model';
    return fallbackType || 'video';
  }

  function parseItems(html, base, typeHint){
    var out = [], seen = {};
    var parts = String(html || '').split(/<div\b[^>]*class="[^"]*\bitem\b[^"]*"/i);
    for(var i=1;i<parts.length;i++){
      var block = parts[i].slice(0, 2800);
      var hrefM = block.match(/<a\b[^>]*href="([^"]+\.html[^"]*)"/i);
      if(!hrefM) continue;
      var url = abs(hrefM[1], base);
      if(!url || seen[url] || /\/(?:videos|photos|comics|fictions|amateurs|models)\/\d+\.html$/i.test(url)) continue;
      var titleM = block.match(/class="[^"]*title[^"]*"[^>]*>([\s\S]*?)<\/(?:div|a|h\d|span)>/i) ||
                   block.match(/<a\b[^>]*title="([^"]+)"/i) ||
                   block.match(/\balt="([^"]+)"/i);
      var title = clean(titleM ? titleM[1] : '');
      if(!title) continue;
      seen[url] = true;
      var subM = block.match(/class="[^"]*(?:tag|duration|count|date|meta|info)[^"]*"[^>]*>([\s\S]*?)<\/(?:div|span)>/i);
      out.push({
        url: url,
        type: detectType(url, typeHint),
        title: title,
        cover: extractBgOrImg(block, base),
        sub: clean(subM ? subM[1] : '').slice(0, 36)
      });
    }
    return out;
  }

  function parseVideoDetail(html, pageUrl, base){
    html = String(html || '');
    var titleM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '视频详情').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var mcIdx = html.indexOf('main-container');
    var mc = mcIdx >= 0 ? html.slice(mcIdx, mcIdx + 45000) : html;
    var cover = extractBgOrImg(mc, base) || (html.match(/property="og:image"[^>]+content="([^"]+)"/i)||[])[1] || '';

    // 1. Extract quoted m3u8/mp4 strictly inside .main-container
    var media = [], seen = {};
    var m3Re = /["'](https?:\\?\/\\?\/[^"'\s<>]+\.m3u8(?:\?[^"'\s<>]*)?)["']/gi, mm;
    while((mm = m3Re.exec(mc)) !== null){
      var u = mm[1].replace(/\\\//g, '/');
      if(!seen[u] && !/(?:doubleclick|googlesyndication|ads|advert|banner|promo|vast)/i.test(u)){
        seen[u] = true; media.push(u);
      }
    }
    if(!media.length){
      var domM = mc.match(/var\s+domain\s*=\s*["']([^"']+)["']/i);
      var vidsM = mc.match(/var\s+videos\s*=\s*(\[[\s\S]*?\])/i);
      if(domM && vidsM){
        try{
          var arr = JSON.parse(vidsM[1].replace(/'/g, '"'));
          for(var vi=0;vi<arr.length;vi++){
            var vu = abs(domM[1].replace(/\/$/, '') + '/' + String(arr[vi]).replace(/^\//, ''), base);
            if(vu && !seen[vu]){ seen[vu] = true; media.push(vu); }
          }
        }catch(e){}
      }
    }

    // 2. Extract actress / model links strictly from .model-container
    var models = [], mSeen = {};
    var mBox = html.match(/class="[^"]*model-container[^"]*"[^>]*>([\s\S]{0,4000}?)(?:<\/div>\s*<\/div>|<div\s+class="tags")/i);
    if(mBox){
      var maRe = /<a\b[^>]*href="([^"]*\/models?\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, ma;
      while((ma = maRe.exec(mBox[1])) !== null){
        var mu = abs(ma[1], base), mn = clean(ma[2]);
        if(mu && mn && !mSeen[mu]){ mSeen[mu] = true; models.push({ name:mn, url:mu }); }
      }
    }

    // 3. Clean tags (reject ad/VPN/app promo tags)
    var tags = [], tSeen = {};
    var tBox = html.match(/class="[^"]*\btags\b[^"]*"[^>]*>([\s\S]{0,4000}?)<\/div>/i);
    if(tBox){
      var taRe = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, ta;
      while((ta = taRe.exec(tBox[1])) !== null){
        var tn = clean(ta[2]), tu = abs(ta[1], base);
        if(tn && tn.length <= 14 && !AD_TAG_RE.test(tn) && !tSeen[tn]){
          tSeen[tn] = true; tags.push({ name:tn, url:tu });
          if(tags.length >= 10) break;
        }
      }
    }

    var related = parseItems(html, base, 'video').filter(function(r){ return r.url !== pageUrl; }).slice(0, 8);
    return { title:title, cover:abs(cover, base), media:media, models:models, tags:tags, related:related };
  }

  function parseGalleryDetail(html, pageUrl, base, kind){
    html = String(html || '');
    var titleM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '图集详情').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var boxRe = kind === 'comic' ? /class="[^"]*comic-img-box[^"]*"[^>]*>([\s\S]*?)(?:<div\s+class="(?:pager|related|footer)|<\/section>)/i
              : (kind === 'amateur' ? /class="[^"]*amateur-image[^"]*"[^>]*>([\s\S]*?)(?:<div\s+class="(?:pager|related|footer)|<\/section>)/i
              : /class="[^"]*photo-image[^"]*"[^>]*>([\s\S]*?)(?:<div\s+class="(?:pager|related|footer)|<\/section>)/i);
    var bm = html.match(boxRe);
    var area = bm ? bm[1] : html;
    var images = [], seen = {};
    var re = /(?:data-original|data-src|data-lazy-src|src)\s*=\s*["'](https?:\/\/[^"'\s<>]+\.(?:jpe?g|png|webp)(?:\?[^"'\s<>]*)?)["']/gi, m;
    while((m = re.exec(area)) !== null){
      var u = abs(m[1], base);
      if(u && !seen[u] && !/\/(?:logo|favicon|avatar|icon|ads?|banner)\//i.test(u)){
        seen[u] = true; images.push(u);
      }
    }
    var nextM = html.match(/<a\b[^>]*class="[^"]*next[^"]*"[^>]*href="([^"]+)"/i) || html.match(/<a\b[^>]*href="([^"]+)"[^>]*>\s*(?:下一页|下一话|Next)\s*<\/a>/i);
    return { title:title, images:images, nextUrl: nextM ? abs(nextM[1], base) : '' };
  }

  function parseFictionDetail(html, pageUrl, base){
    html = String(html || '');
    var titleM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '小说阅读').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var bm = html.match(/class="[^"]*fiction-body[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    var area = bm ? bm[1] : '';
    var paras = [], pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi, pm;
    while((pm = pRe.exec(area)) !== null){
      var t = clean(pm[1]);
      if(t && !AD_TAG_RE.test(t)) paras.push(t);
    }
    var nextM = html.match(/<a\b[^>]*class="[^"]*next[^"]*"[^>]*href="([^"]+)"/i) || html.match(/<a\b[^>]*href="([^"]+)"[^>]*>\s*(?:下一章|下一页)\s*<\/a>/i);
    var prevM = html.match(/<a\b[^>]*class="[^"]*prev[^"]*"[^>]*href="([^"]+)"/i) || html.match(/<a\b[^>]*href="([^"]+)"[^>]*>\s*(?:上一章|上一页)\s*<\/a>/i);
    return { title:title, paragraphs:paras, nextUrl: nextM ? abs(nextM[1], base) : '', prevUrl: prevM ? abs(prevM[1], base) : '' };
  }

  function parseModelDetail(html, pageUrl, base){
    html = String(html || '');
    var nameM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/class="[^"]*model-name[^"]*"[^>]*>([\s\S]*?)<\/(?:div|h\d|span)>/i);
    var name = clean((nameM ? nameM[1] : '模特详情').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var avBox = html.match(/class="[^"]*(?:model-avatar|avatar|model-info)[^"]*"[^>]*>[\s\S]{0,1200}/i);
    var avatar = (avBox ? extractBgOrImg(avBox[0], base) : '') || (html.match(/property="og:image"[^>]+content="([^"]+)"/i)||[])[1] || '';
    var works = parseItems(html, base, 'video');
    var allLinkM = html.match(/<a\b[^>]*href="([^"]*\/videos\/model-[^"]+)"/i) || html.match(/<a\b[^>]*href="([^"]*\/photos\/model-[^"]+)"/i);
    return { name:name, avatar:abs(avatar, base), works:works, allUrl: allLinkM ? abs(allLinkM[1], base) : '' };
  }

  function resolvePlay(mediaList, pageUrl, base){
    var ref = (origin(base) || mainBase()) + '/';
    var ck = liveCookie(origin(base) || mainBase());
    var hdrs = { 'User-Agent': UA, 'Referer': ref };
    if(ck) hdrs.Cookie = ck;
    if(mediaList && mediaList.length){
      var u = mediaList[0];
      try{
        if(/\.m3u8/i.test(u) && typeof cacheM3u8 === 'function'){
          var cached = cacheM3u8(u, { headers: hdrs });
          if(cached) return cached;
        }
      }catch(e){}
      var suffix = ';{Referer@' + ref + '&&User-Agent@' + UA + (ck ? ('&&Cookie@' + ck) : '') + '}#isVideo=true#';
      return u + suffix;
    }
    return 'video://' + pageUrl;
  }

  /* UI Helpers */
  function pageUrl(path, paged){
    return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : '');
  }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#D97706">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#D97706">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#FEF3C7' : '', lineVisible: false }
    };
  }
  function cfPromptCard(targetUrl){
    return [
      {
        title: '‘‘’’<b><font color="#D97706">需要通过小黄书人机验证</font></b>',
        desc: '官网已启用 Cloudflare 防护。点击下方按钮在海阔内置浏览器完成一次验证，返回本页下拉刷新即可自动复用会话。',
        col_type: 'long_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      },
      {
        title: '‘‘’’<b><font color="#D97706">🌐 打开官网完成人机验证 →</font></b>',
        col_type: 'text_center_1',
        url: 'web://' + (targetUrl || (mainBase() + '/')),
        extra: { lineVisible: false }
      }
    ];
  }
  function emptyCard(title, desc){
    return { title:title, desc:desc||'', col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索视频、套图、漫画、小说、模特',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('xc_search_kw',w);return 'hiker://page/xcSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('xc_search_kw',w);if(w)$.require('xchina').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('xc_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function itemCard(it, col, pageOrigin){
    var targetPage = it.type === 'model' ? 'xcModel' : (it.type === 'fiction' ? 'xcFiction' : ((it.type === 'photo' || it.type === 'comic' || it.type === 'amateur') ? 'xcGallery' : 'xcVideo'));
    var pic = imgUrl(it.cover, pageOrigin) || localIcon(it.type === 'fiction' ? 'fiction' : 'logo');
    return {
      title: it.title,
      desc: it.sub || '',
      pic_url: pic,
      img: pic,
      col_type: it.type === 'fiction' ? 'text_1' : (col || cardCol()),
      url: pageUrl(targetPage),
      extra: { xc_url: it.url, xc_type: it.type, xc_title: it.title, xc_cover: it.cover || '', pageTitle: it.title }
    };
  }
  function fillPage(tpl, pg){
    pg = Number(pg || 1);
    tpl = String(tpl || '/videos/{page}.html');
    if(pg <= 1){
      if(tpl === '/videos/{page}.html') return '/videos.html';
      if(tpl === '/photos/{page}.html') return '/photos.html';
      if(tpl === '/models/{page}.html') return '/models.html';
    }
    if(tpl.indexOf('{page}') >= 0) return tpl.replace(/\{page\}/g, String(pg));
    if(pg <= 1) return tpl;
    if(/\/\d+\.html$/i.test(tpl)) return tpl.replace(/\/\d+\.html$/i, '/' + pg + '.html');
    if(/\.html$/i.test(tpl)) return tpl.replace(/\.html$/i, '/' + pg + '.html');
    return tpl.replace(/\/$/, '') + '/' + pg + '.html';
  }

  /* Pages */
  function home(){
    var d = [], pg = curPage();
    var tab = String(getMyVar('xc_home_tab', 'video') || 'video');
    setPageTitle('小黄书');
    if(pg === 1){
      d.push(searchBox(true));
      d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_5', url:pageUrl('xcCategories'), extra:{lineVisible:false} });
      d.push({ title:'套图', pic_url:localIcon('photo'),    col_type:'icon_5', url:pageUrl('xcList', true), extra:{xc_tpl:'/photos/{page}.html', xc_type:'photo', xc_title:'高清套图', lineVisible:false} });
      d.push({ title:'漫画', pic_url:localIcon('comic'),    col_type:'icon_5', url:pageUrl('xcList', true), extra:{xc_tpl:COMIC_BASE + '/comics/{page}.html', xc_type:'comic', xc_title:'禁漫专区', lineVisible:false} });
      d.push({ title:'小说', pic_url:localIcon('fiction'),  col_type:'icon_5', url:pageUrl('xcList', true), extra:{xc_tpl:'/fictions/{page}.html', xc_type:'fiction', xc_title:'热门小说', lineVisible:false} });
      d.push({ title:'我的', pic_url:localIcon('model'),    col_type:'icon_5', url:pageUrl('xcMine'),       extra:{lineVisible:false} });
      for(var i=0;i<HOME_TABS.length;i++){
        var t = HOME_TABS[i];
        d.push(chip(t.name, tab===t.id, $('#noLoading#').lazyRule(function(v){ putMyVar('xc_home_tab', v); refreshPage(false); return 'hiker://empty'; }, t.id), 'scroll_button'));
      }
    }
    var cur = HOME_TABS[0];
    for(var ti=0;ti<HOME_TABS.length;ti++) if(HOME_TABS[ti].id===tab){ cur = HOME_TABS[ti]; break; }
    var res = fetchHtml(fillPage(cur.path, pg));
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseItems(res.html, res.base, cur.type);
    if(pg === 1) d.push(section(cur.name, '共 ' + items.length + ' 项 · 下拉翻页'));
    for(var k=0;k<items.length;k++) d.push(itemCard(items[k], cur.type==='model'?'movie_3':cardCol(), res.base));
    if(!items.length && pg === 1) d.push(emptyCard('暂未解析到列表内容', '若页面需要人机验证，请前往「我的 → 设置」打开官网验证后返回刷新'));
    setResult(d);
  }

  function categories(){
    var d = [], tab = String(getMyVar('xc_cat_tab', 'video') || 'video');
    setPageTitle('小黄书 · 全部分类');
    var tabs = [{id:'video',n:'视频'},{id:'photo',n:'套图'},{id:'comic',n:'漫画'},{id:'fiction',n:'小说'}];
    for(var i=0;i<tabs.length;i++){
      d.push(chip(tabs[i].n, tab===tabs[i].id, $('#noLoading#').lazyRule(function(v){ putMyVar('xc_cat_tab', v); refreshPage(false); return 'hiker://empty'; }, tabs[i].id), 'text_4'));
    }
    var groups = CATS[tab] || {};
    var gNames = Object.keys(groups);
    for(var gi=0;gi<gNames.length;gi++){
      var gn = gNames[gi], arr = groups[gn] || [];
      d.push(section(gn, arr.length + ' 个频道'));
      for(var ai=0;ai<arr.length;ai++){
        var row = arr[ai];
        d.push({
          title: row[0],
          col_type: 'flex_button',
          url: pageUrl('xcList', true),
          extra: { xc_tpl: row[1], xc_type: row[2] || tab, xc_title: row[0], pageTitle: row[0] }
        });
      }
    }
    setResult(d);
  }

  function listing(){
    var d = [], pg = curPage();
    var tpl = qp('xc_tpl', '/videos/{page}.html'), tp = qp('xc_type', 'video'), title = qp('xc_title', '列表浏览');
    setPageTitle('小黄书 · ' + title);
    var res = fetchHtml(fillPage(tpl, pg));
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseItems(res.html, res.base, tp);
    if(pg === 1) d.push(section(title, '第 1 页 · ' + items.length + ' 项'));
    for(var i=0;i<items.length;i++) d.push(itemCard(items[i], tp==='model'?'movie_3':cardCol(), res.base));
    if(!items.length && pg === 1) d.push(emptyCard('暂无更多内容'));
    setResult(d);
  }

  function search(){
    var d = [], pg = curPage();
    var q = clean(qp('kw', getMyVar('xc_search_kw', '')));
    var scope = String(getMyVar('xc_search_scope', 'video') || 'video');
    if(q) putMyVar('xc_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '小黄书 · 搜索');
    if(pg === 1){
      d.push(searchBox(false));
      var scopes = [{id:'video',n:'搜视频'},{id:'photo',n:'搜套图'},{id:'comic',n:'搜漫画'},{id:'fiction',n:'搜小说'}];
      for(var si=0;si<scopes.length;si++){
        d.push(chip(scopes[si].n, scope===scopes[si].id, $('#noLoading#').lazyRule(function(v){ putMyVar('xc_search_scope', v); refreshPage(false); return 'hiker://empty'; }, scopes[si].id), 'text_4'));
      }
    }
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#D97706">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('xchina').clearLocal('search'); refreshPage(false); return 'toast://搜索历史已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('xc_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
      }
      setResult(d); return;
    }
    if(pg === 1) saveSearch(q);
    var enc = encodeURIComponent(q);
    var url = scope === 'comic' ? (COMIC_BASE + '/comics/kk-' + enc + '/' + pg + '.html')
            : (scope === 'photo' ? ('/photos/keyword-' + enc + '/' + pg + '.html')
            : (scope === 'fiction' ? ('/fictions/keyword-' + enc + '/' + pg + '.html')
            : ('/videos/keyword-' + enc + '/' + pg + '.html')));
    var res = fetchHtml(url);
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseItems(res.html, res.base, scope);
    if(pg === 1) d.push(section('搜索结果', '找到 ' + items.length + ' 项'));
    for(var k=0;k<items.length;k++) d.push(itemCard(items[k], cardCol(), res.base));
    if(!items.length && pg === 1) d.push(emptyCard('未找到相关结果', '可切换上方搜索类型或精简关键词'));
    setResult(d);
  }

  function videoDetail(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '视频详情'), hintCover = qp('xc_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('视频地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseVideoDetail(res.html, res.url, res.base);
    var cov = x.cover || hintCover;
    addHistory({ url:res.url, type:'video', title:x.title, cover:cov });
    setPageTitle(x.title);

    var pic = imgUrl(cov, res.base) || localIcon('video');
    var fav = isFav(res.url);
    d.push({
      title: x.title,
      desc: x.media.length ? ('已解析 ' + x.media.length + ' 条直连源') : '支持网页嗅探 / 原网页播放',
      pic_url: pic,
      img: pic,
      url: pic,
      col_type: 'movie_1_vertical_pic_blur',
      extra: { gradient: true, lineVisible: false }
    });

    d.push({
      title: '‘‘’’<b><font color="#D97706">' + (x.media.length ? '▶ 立即播放（原生直连）' : '▶ 网页嗅探播放') + '</font></b>',
      col_type: 'text_center_1',
      url: resolvePlay(x.media, res.url, res.base),
      extra: { lineVisible: false }
    });

    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_3',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:'video', title:x.title, cover:cov })
    });
    d.push({ title:'📺 网页嗅探', col_type:'text_3', url:'video://' + res.url });
    d.push({ title:'🌐 原网页', col_type:'text_3', url:'web://' + res.url });

    if(x.models.length){
      d.push(section('出演模特 / 女优', '点击查看个人主页与全部作品'));
      for(var mi=0;mi<x.models.length;mi++){
        d.push({
          title: '👤 ' + x.models[mi].name,
          col_type: 'scroll_button',
          url: pageUrl('xcModel'),
          extra: { xc_url: x.models[mi].url, xc_title: x.models[mi].name, pageTitle: x.models[mi].name }
        });
      }
    }

    if(x.tags.length){
      for(var ti=0;ti<x.tags.length;ti++){
        d.push({
          title: '#' + x.tags[ti].name,
          col_type: 'scroll_button',
          url: pageUrl('xcList', true),
          extra: { xc_tpl: x.tags[ti].url, xc_type:'video', xc_title:'#' + x.tags[ti].name, pageTitle: x.tags[ti].name }
        });
      }
    }

    if(x.related.length){
      d.push(section('相关推荐', ''));
      for(var ri=0;ri<x.related.length;ri++) d.push(itemCard(x.related[ri], cardCol(), res.base));
    }
    setResult(d);
  }

  function galleryDetail(){
    var d = [], url = qp('xc_url', ''), tp = qp('xc_type', 'photo'), hintTitle = qp('xc_title', '图集详情'), hintCover = qp('xc_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('图集地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseGalleryDetail(res.html, res.url, res.base, tp);
    var cov = hintCover || x.images[0] || '';
    addHistory({ url:res.url, type:tp, title:x.title, cover:cov });
    setPageTitle(x.title);

    var fav = isFav(res.url);
    d.push(section(x.title, '共 ' + x.images.length + ' 张高清原图 · 当前图片线路：' + imgMode()));
    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_3',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:tp, title:x.title, cover:cov })
    });
    d.push({
      title: '🖼 切图片头',
      col_type: 'text_3',
      url: $('#noLoading#').lazyRule(function(){
        var m = getItem('xc_v1_img_mode', 'site');
        var next = m === 'site' ? 'imgHost' : (m === 'imgHost' ? 'none' : 'site');
        setItem('xc_v1_img_mode', next);
        refreshPage(false);
        return 'toast://已切换图片线路为 ' + next;
      })
    });
    d.push({ title:'🌐 原网页', col_type:'text_3', url:'web://' + res.url });

    if(x.images.length){
      var pics = [];
      for(var i=0;i<x.images.length;i++){
        var pu = imgUrl(x.images[i], res.base);
        if(pu) pics.push(pu);
      }
      var gal = 'pics://' + pics.join('&&');
      d.push({
        title: '‘‘’’<b><font color="#D97706">▶ 全屏连看图集（' + pics.length + ' 张）→</font></b>',
        col_type: 'text_center_1',
        url: gal,
        extra: { lineVisible: false }
      });
      for(var pi=0;pi<pics.length;pi++){
        d.push({ title:'', pic_url:pics[pi], img:pics[pi], col_type:'pic_1_full', url:gal, extra:{lineVisible:false} });
      }
    }else{
      d.push(emptyCard('未解析到图片', '可点击上方「切图片头」切换 Referer 模式或「原网页」查看'));
    }

    if(x.nextUrl){
      d.push({
        title: '‘‘’’<b><font color="#D97706">下一页 / 下一话 →</font></b>',
        col_type: 'text_center_1',
        url: pageUrl('xcGallery'),
        extra: { xc_url: x.nextUrl, xc_type: tp, xc_title: x.title, pageTitle: x.title }
      });
    }
    setResult(d);
  }

  function fictionDetail(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '小说阅读');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('小说地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseFictionDetail(res.html, res.url, res.base);
    addHistory({ url:res.url, type:'fiction', title:x.title, cover:'' });
    setPageTitle(x.title);

    var fav = isFav(res.url);
    d.push(section(x.title, '共 ' + x.paragraphs.length + ' 段'));
    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏小说',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:'fiction', title:x.title, cover:'' })
    });
    d.push({ title:'🌐 原网页', col_type:'text_2', url:'web://' + res.url });

    if(x.paragraphs.length){
      d.push({ title:x.paragraphs.join('\n\n'), col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false, textSize:17 } });
    }else{
      d.push(emptyCard('正文为空', '可点击上方「原网页」阅读'));
    }
    if(x.prevUrl) d.push({ title:'← 上一页', col_type:'text_2', url:pageUrl('xcFiction'), extra:{ xc_url:x.prevUrl, xc_title:x.title } });
    if(x.nextUrl) d.push({ title:'下一页 →', col_type:'text_2', url:pageUrl('xcFiction'), extra:{ xc_url:x.nextUrl, xc_title:x.title } });
    setResult(d);
  }

  function modelDetail(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '模特主页');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('模特地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseModelDetail(res.html, res.url, res.base);
    setPageTitle(x.name);

    var pic = imgUrl(x.avatar, res.base) || localIcon('model');
    var fav = isModelFav(res.url);
    d.push({
      title: x.name,
      desc: '已发现 ' + x.works.length + ' 部预览作品',
      pic_url: pic,
      img: pic,
      url: pic,
      col_type: 'avatar'
    });
    d.push({
      title: fav ? '★ 已关注模特' : '☆ 关注模特',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleModelFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已关注模特' : '已取消关注');
      }, { url:res.url, name:x.name, cover:x.avatar })
    });
    d.push({ title:'🌐 原网页', col_type:'text_2', url:'web://' + res.url });

    var preview = x.works.slice(0, 6);
    if(preview.length){
      d.push(section('代表作品预览', '精选前 ' + preview.length + ' 部'));
      for(var i=0;i<preview.length;i++) d.push(itemCard(preview[i], cardCol(), res.base));
    }
    if(x.allUrl || x.works.length > 6){
      d.push({
        title: '‘‘’’<b><font color="#D97706">查看该模特全部作品（支持翻页）→</font></b>',
        col_type: 'text_center_1',
        url: pageUrl('xcList', true),
        extra: { xc_tpl: x.allUrl || res.url, xc_type: 'video', xc_title: x.name + ' · 全部作品', pageTitle: x.name + ' · 全部作品' }
      });
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('xc_mine_tab', 'fav') || 'fav');
    setPageTitle('小黄书 · 我的');
    d.push({
      title: '‘‘’’<b>小黄书 · 本地纯净版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 零 GitHub 依赖 · 全板块重构',
      pic_url: localIcon('logo'),
      col_type: 'avatar',
      url: pageUrl('xcSettings')
    });
    d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_4', url:pageUrl('xcCategories'), extra:{lineVisible:false} });
    d.push({ title:'模特', pic_url:localIcon('model'),    col_type:'icon_4', url:pageUrl('xcList', true), extra:{xc_tpl:'/models/{page}.html', xc_type:'model', xc_title:'人气模特', lineVisible:false} });
    d.push({ title:'验证', pic_url:localIcon('video'),    col_type:'icon_4', url:'web://' + mainBase() + '/', extra:{lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_4', url:pageUrl('xcSettings'), extra:{lineVisible:false} });

    var favs = getFavs(), mfavs = getModelFavs(), hist = getHistory();
    d.push(chip('收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('xc_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(chip('模特 (' + mfavs.length + ')', tab==='model', $('#noLoading#').lazyRule(function(){ putMyVar('xc_mine_tab','model'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(chip('历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('xc_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));

    if(tab === 'model'){
      if(!mfavs.length) d.push(emptyCard('还没有关注模特'));
      for(var mi=0;mi<mfavs.length;mi++){
        d.push(itemCard({ url:mfavs[mi].url, type:'model', title:mfavs[mi].name, cover:mfavs[mi].cover }, 'movie_3', mainBase()));
      }
    }else{
      var list = tab === 'fav' ? favs : hist;
      if(!list.length) d.push(emptyCard(tab==='fav'?'还没有收藏作品':'暂无浏览历史'));
      for(var i=0;i<list.length;i++) d.push(itemCard(list[i], cardCol(), mainBase()));
    }
    setResult(d);
  }

  function settings(){
    var d = [], mode = imgMode(), col = cardCol();
    setPageTitle('小黄书 · 设置与验证');
    d.push(section('Cloudflare 人机验证与官网', '当前主站：' + mainBase()));
    d.push({ title:'🌐 打开主站通过 Cloudflare 验证', desc:'验证通过后返回刷新即可自动共享 Cookie', col_type:'text_1', url:'web://' + mainBase() + '/' });
    d.push({ title:'🌐 打开漫画独立站验证', desc: COMIC_BASE, col_type:'text_1', url:'web://' + COMIC_BASE + '/' });
    d.push({ title:'📌 打开官方发布页', desc: RELEASE_PAGE, col_type:'text_1', url:'web://' + RELEASE_PAGE + '/' });
    d.push(section('图片与界面设置', ''));
    d.push({
      title: '图片请求头模式：' + (mode === 'site' ? '主站 Referer (推荐)' : (mode === 'imgHost' ? '图片域名 Referer' : '无 Header 直连')),
      desc: '若套图/漫画图片加载缓慢或空白，点此切换线路',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var m = getItem('xc_v1_img_mode', 'site');
        setItem('xc_v1_img_mode', m==='site'?'imgHost':(m==='imgHost'?'none':'site'));
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push({
      title: '卡片排列：' + (col === 'movie_2' ? '双列大图' : '三列紧凑'),
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        setItem('xc_card_layout_v1', getItem('xc_card_layout_v1','movie_2')==='movie_2'?'movie_3':'movie_2');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('xchina').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空浏览历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('xchina').clearLocal('history'); return 'toast://浏览历史已清空'; }) });
    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title:'运行目录：' + CORE_PATH, col_type:'long_text', url:'hiker://empty' });
    d.push({ title:'本地程序安装 / 修复', desc:'重新安装或修复本地 main.js，保留收藏与浏览历史', col_type:'text_1', url:'hiker://page/ruleRepoUpdate?rule=&simple=true' });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    home: home,
    categories: categories,
    listing: listing,
    search: search,
    videoDetail: videoDetail,
    galleryDetail: galleryDetail,
    fictionDetail: fictionDetail,
    modelDetail: modelDetail,
    mine: mine,
    settings: settings,
    toggleFav: toggleFav,
    toggleModelFav: toggleModelFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    parseItems: parseItems,
    parseVideoDetail: parseVideoDetail,
    parseGalleryDetail: parseGalleryDetail,
    parseFictionDetail: parseFictionDetail,
    parseModelDetail: parseModelDetail,
    resolvePlay: resolvePlay
  };
})();
return XChinaV1;

})()
