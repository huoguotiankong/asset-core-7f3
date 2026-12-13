(function(){

/* Tiankong JavMenu V1.0.0-test.1 (Build 20001) — Pure-Regex SSR + Multi-Line Native HLS + Shared Playback + Cloud Magnets + Custom Search */
var JavMenuV1 = (function(){
  var VERSION = "1.0.0-test.1";
  var BUILD = 20001;
  var DIR = "hiker://files/tiankong/JavMenu";
  var CORE_PATH = "hiker://files/tiankong/JavMenu/main.js";
  var SHARED_PB_PATH = "hiker://files/tiankong/shared/jav-playback/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","online":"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","rank":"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","actress":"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","filter":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFeUlEQVR42u3dy1IbRxQGYD8Ea70Ee4IvCbrfLzb2aKRlKnEKTZFNHF5Cz5I45VSxzuAiRUjsJIAEkiDGiaSVcGJvulNnZgQEUqUzmtOjRpyu+pe+1PePeloSzLlzhxcvXrx48SJcZm0QMWsDw6wNmlWzv1k1++2q2R9Vzb6oVvuyWv1LGuMYkD/P8+TJOG/dPHbz2Mmpm9WLrK6+kauPruThH/LR5VQgJ04eQsrjHLspHcvKeXqiUuqNKsVeu1LsbZaLvWa52DXKhW5Ed/QFszawzNrANmsDCama/f9Gf3w3RTdlJ11ZLpzHLhe6VinfWdAHvj6Eq71p1gZiDD+n+E5K+Q5ElPKdZinficwaf+Mq/C3Av0iuI0q5o43Q4Wv14aJZH9pX4W8ZvizljmTRjV3MHi2GhW+Y9aFg/HN8Wcw6EcXsoaEa3zLrQ8n41/BlMXvopJA5tBh/dvjjWCq2HcbH4ctCpg0xKG+4vOf7w5eFdFvk0+1FiqMmn3b848u8k5ZNcc5n/Onw3aRaG0He4QrGD4QPEflUKzLNZztNxg+M7ySXOmhO88GaYHwSfJlLHohc8mDBTwEW45Phj2P5KcBmfFJ8iI3FjzA+Ob7MJfZlNrEfwRRgML4SfIiBOv0wvhJ8yOTTkPcdLuPT48tsfH8TU0Cb8ZXgy2x8r40pYESF//Wzgfxx+7388EHIm7bg//xy65380jqhwoeMMAUIKvybCP9/Raw3TijwZSa+JyYXQLTtwJU/L+vl1hkFvszE9iSiAJo9fx6u/suvAgp8VAFUN9x5LSAIfib2O7IAgtPO9vY/87MF2Wck+LgCiI6az77qz89NeO2YBB9ZAN05H0qAV8KNPYbaZ6T46aiPAvhNVots2xnjowtgfDX46ehvkwtgfHX4PgpgfBX46RVUAYyvCh9fAOMrwU+hCmB8ZfiplV9xBTC+GvzUJ4gCGF8dPrIAxleFjy8gJHyr8VY+//5vedATsnMqQw38m998dyafftYLDR9XQIj4s4C/VkRXuCWEgJ/8+DW+ANXbDlz5s8YfB14JYeCjCwhjz9fh6r/8KggDH1VAWDdcLQtQjI8rIKTTzvMXmm1BIeAnH/gtQOFRs7F2qs9N+NNuKPjJB698FBDCOb+x9kZ+++LdbI6hXe8YGiJ+Al0Av8lSgo8rgPGV4aMKYHx1+In7fgpgfHL8xP1fkAUwvhJ8XAGMrww/jiuA8VXhx+8hC2B8NfioAhhfHX783s+IAhhfGb6PAvTAX28cO7+dMs0P98Kf2fphJK0vutrgx++iCtAHn+KnquHvsJ52tcCPoQvQYNuBK59qwStBB3xcAZrs+ZS/UwB/lw74sbu7kwvQ5YZLXYAO+LFldAGzP+3Ab6dQbkE64CMLcJ6fP/Oj5vpaj+Ym/F7IxucdLfBjy7sCU8BIl3M+lLBlBzuGaoQvo8u7kx9V4E2O4DdZ9Pgy+tFPbUwBm4yvBB8y+XE13swUxqfHhzQRBTgDaxifHh8y+ZFlMC2I8ZXgy+jSDu4Jut60IManxcc/yNsb1cT4dPhyZWkH/+BWmJPljWpifBp8sbK042/2mDcni/GD40P8PbzbKyDizcli/GD4cPVPN/ANhpQxfiB8SLBBb96QMsafDj/YCBOngOzRojekjPH94cPWQzNdDybEMb4vfAjtVD0YTsb4aHw10/TcEhh/JvgXJbQNb0gZ41/f89UO8xwvmBAHQ8oY/+K0Q3bD9VVEqrXhzcm6zW+ywh/ofKWECMzJ8kY13abPdppTv8NVsWBOFoxqgmlB8/yRMtxkfX+wFvaCaUEwsAZmpsDYDpgcAcML4Pn5NwBfwE8vwBfo8B0ufI0I32RFdbraefHixYvXXKx/ATE/ov+7KjlGAAAAAElFTkSuQmCC","mine":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGhUlEQVR42u2d204bVxSG8whz4NrJG5QKlbfxRXmBIiOS9MDZYAi2MYNNAOMDSQtJCdhRL4pICWlJiJWkaauqB5GQHmm4KxGkF201q1r2GGiThjX2LO9t2Ev6JRQpXHz/sA9rjeY/dUqVKlWqVKnysMxcxmfm0n4zl7bMxfSKuZjeNBdTu+ZCyjYXUmAuTIN57ZDmkwf6cOpAVycPdAU1UdIc6iKYs4f0wfiB3k+AUdZlVLykS6ixkmZQVknZskbByIzaRmZ018jENo10bMVIxywjHfMbqRGf3NDzmQYznwmYuUzBzKWhqMWyEHpZUsN3FAMjfUipkbIKxnQ0YExHGyQCn/WZ+Yxl5jO2mcvAMYYPxnS0pGTUNpJRy0hGfKLhdxTB5xH8iYHvKALGVMQ2piIdtQd/Pdtk5rOFIviTC99RGIzJcMGYDDfVCr7fzGdtBX8fvqNh25gY9nPDD5j5LCj4L8AHY2JfAQVfHHwwLl5ABTiWHQWfBh901PiQ38sNV6357uCjbH18qMmLo6Y67biHX1JiqODFOV/Brww+6IlBVEc1N1xbwa8KPujxQVuPh3yV9HYsBb9q+KDHQyirksaareB7Ah/0sZCtj4Ua3BgQUPA9g+9ogH43OOYtZRHwQbcGClT4PgXfc/iO+n0EA4qTLAXfe/igj/b7KQZYCj4LfNTRpyFnhisl/ObcJQg+XIfVrZ9h+489+Nu2i8KfV7d+guCDO9C8MCMrfNBjwRWKAZuywW/OXYb5J98DteYffwfN17KywUdtEgwovr0gDfzW9ZvFp9xt4f9pXbshE3zU7tEGSPTqSPDhXai2gvdvywIf9JGgTTFAmiffq2pdW5YBPugjfUAwQI41v5Jl51XLUfPVtHD4NAMkOO242XDJG/Ojb4XD16NuDBB41OSq5ispofD1aC/RAIGXLDznc1Xw3ppQ+DQDBN9w8ZLFVau//CgUvh5xY4Cg9gLearlq+/meUPh0AwT2drw8/bzsNCQSvh7pIRgguLFWCwNEwdfDbgwQ1NXkXoJEwqcbILCljF1Nzk1YJHw93E0wQHA/H1vKXNVX+EwofH3YjQGChinYz+eqN2aTQuHTDRA8ycJ+vuetiI1vhMOnGSDBGBGHKV4344pPv2D4+oUuigFyzHBxmOJVvXVrSQr4dAMkGaDjMMWTjVcS+BrJAMneXsBhSqUjSZmefISvDXVSDJDv1REcpmA/382GK8uafxg+zQCJ39vBfj62lPFChbfa/ddSnu8V/w2XGxmOmv8H350BJ++lKXb42mAH0QAFnwU+zQAFnw2+OwMUfM/hayGqAQo+C3wt9B7BAAWfDT7JgFrDPzOTgJbbS5D44WtYevYb3PtzBx789YxF+LuXdrYg8fgraLn5EZyeCNcUvjZANaBG8Ns+/5QVOMWQtrsrNYOvDbxLMKAG8F+fT8Hc9qYw8P/V3NYjaMzG2eFr/SQD+OHjUiML/LKWft+CxkycFT7dAMZlR6Yn/2V/CZzwaQYwr/mywi+rbf0TNvha8B2KAXynHZEbrpuN+XR8iAU+3QCGcz4eNWWHX1bLjess8GkGMF2y8JxfLwYkNr5kga/1vU0xgOeGK+PJ51UnIg74dAMY2gv1sP4f3gc44NMMYOrt1JsBHPC1XrIB3jfWlnbqawnigK/1nqcYwNPVTDypp034Cxb4NANK38/3vKXcsvZx3Rjw5nKeBb7Wc96mGLDL0c8/k7Hq5iLms0Ic8EHrObdLMKCYHMEyTGm7f0t6AwJ3lrngo47+WIcT28E2yZp7+lha+LO/bnDCB6373ArFAItzjNg4NyXliQhPPq8lY5zwQes+a1EM8HPPcBtnJ6X6S8AnvwbwUUd/sgzTgtQAnQU+aF1naV/QddKCFHxv4dM/5O1ENSn43sFHBdwY0OBENSn43sC3ta52d9ljTk6Wgl89fNC62t19vLtkQMTn5GQp+NXBt7XO9soC3zCkTMGvCj5one3VBb05IWUKfmXwq4swcQxockLKFHx38HHp8SZdDxPiFHxX8FHepuphQpyCT4bPk6aHCXEKviD45cKEOCekTMF/cc3nDfM8ZEIThpQp+AenHc82XFdGJAY7nJysk3zJqn2g879MiId8mJPlRDWdpN6OVfENl8WIsVADRjVhWtBxbiljV9N1Y63mZlj9PgyswcwUjO3A5AgML8Dv59cBfBvfXsABOs5wcYyIkyzyMEWVKlWqVKki1j8yNIfKrlJoYgAAAABJRU5ErkJggg==","search":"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","play":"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","magnet":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHJElEQVR42u2dS28TVxTH+RBZ257JrNruwgcoUkJ4JwQ70BbbC1TYVIJaqlQFsiuVEFVVuZWAbtoCGyq1hAo5hTYtlJcJEDtxAoHgvGwFCpQ2GEJfzKnOZJy4Aexz7XvGnuQe6b+JHcX5/cd37j3n3jnLlqlQoUKFChUSwwhlPEYoEzRCmagRmuwxQpNpIzSZM4ITphGcgFmNz2oramyBRqH+rbzS83rzdoFG5vXGrQW6CfVb8hou0A2o35zX9Tnp7UOFMvX2wZzePpjWA4M9eiAV1QOpoB5IeWobejhbZ4SzESOUiRuhDMxqcl5z4GsaPujtg7MKoFIFGgDdPxDX/QMR3d9fV0vgPUY4GzXCWXMe/KKEb6sfZer+/qjuT3qqDb/TAh/OwhKCbysJ+qakqW9KdlYDfIMRzsYt8EsXfoEScX1TosEp+MG5q17BR/izakuYeltfkBt+ZA68gl8IH/S2vrwiCn714IPedg0V4Rh2FHwafNA2oq4GZd5w1ZgvBh9lahuvNsgwQM12xOHbuhKXMc9X8MuDD1qrpc5KVrimgl8RfJSptfZ6yjEgquBXDB+01l5UtJzEmqngS4EPWkuvqbVcrhOb8yv4suCD1nIZRV8bLPKUcjXgo+JU+B4FXzp80FriKA/FgGCtwX8tfBN27M/AoRMP4GwiB2N3/oLHM8/ANMFSbuaZ9bMziRwc7LoP2/dNwKtbh2oNPmgb4kGKAdFagb9jfxa6448syKKBvxO7NA3b943XCnzQNlyKEgywarhVhf/up1MwNPYnyIqh0RnY9clEteGjeigGpKsFf/V7Y3A2+Ri44kziEayKDFcLPipNMSBXDfi7P79b1lBTztDUcSBTDfigbbiYK21AFbaOHDrxGzgdB4//6jR80NZfNCkGOAr/yKnfoVpxOHbfSfiWiAYs3iv/uW/Ct3cdg080wLkxXzTO9edg71d3ILBnFJZvuwHG5pSl5duuQ2D3bdj75ZT1HtHoODDhCHxt/QWiAQ7MdkRuuEdPP4SmXSPkFW7TzmE4euqB0I25eed1dvg0AxyY51Onmqn0Uwh0jpWdXgh0jEAqPUObovZNs8MnGsC/yKLEyYvTYGypPLdjBBJw8jztRr/z41FW+L5150UNkJ9eoKxwEb7sxNrJ8w8JK+YnrPAFDeDJ7VCGHRlX/sJFluHvg9TtJyX//tsfjrDBFzCAJ6uJibVSUcmYXyq9EOgYLvn3YxcessH3rTtHMYAvpVxq5oOzHe58/tHueyVnRK9svsoCn2QAVzEF8/mlQmSqWW5Ws/GdwdLD0N5bLPB9a8kGyK9kYTGl1CLLqUrWueR08dXxN1Ms8H1rf6EYwFNGxEpWscAVrlNlxA++mCy+Jrj2Bwt8MQMk13CxZFj05rtn1LEarv/9G0U/y9jUUxb4dAMYCuhYwy0WmNtxqobbEE4U/Sy5mX9Z4PvWniUYwLR7odQMCJNqThXQ69uulJwJccAXNEDu1pFjsQk4FhuHxzP/vPQfx9cOd42C5/XjLProSBoGJv+GkXvmC4Wvffb1uPVZOeD71pANkL9vB+GTCyUMJiD8l4FfKDSBAz7RAJ5NU8Wu/Bd9E2QbUOzKf9E3gQO+b80ZAQMk71gTDdkGUOHnxQGfbgDDdkHXGcAAn2YA015N9xogD75v9c+iBsjbKOtOA+TCFzRA7i5l9xkgH76AAfK3iLvVAJnwfat/ohjAsz/fjQbIhk8zgOlwhNsM4IAvYID8kynuNUAefN+qHooBPMeC3GmAXPiCBsg9k+U+A+TDFzBA/oE4VxogGb5v1Y8UA3hOI7rOAAb4NAOYjoK6zwD58L3NZAPkn8N1rwHy4BMN4DkE7U4D5ML3Nv9AN0D2CXS3FWQ44JMN4Dj+j2VGt5Qk8b0c8EkGcD17ASEg2FovyuN78L0c8L3Np0UNkLdR1rPiOzaw0rWiiwW+d6WQAXJ3KeNNzRUmrOiyQHHApxpg1vgjX9g2TXENO3n43pWnTIIBVvMCBV8+fFSOYkBawWeBjyr9sA67bYeCLx8+eJu+7yEYYPVMUfDlw0dFKQYEFXwW+KggxQCPgs8CH7xN3bQn6NrdghR8ufDpD/K2WzUp+PLgoyICBvTX2a2aFHw58E1vU7dY7zG7T5aCXzl8lNjDu2cNSHrsPlkKfmXwTW9jd3kN37BJmYJfEXzwNnZX1ujNblKm4JcHv7IWJrYBDXaTMgVfDL7pbYzJ6a6HHeIUfCH44G2Mye2qhx3iFHwyfJ5uetghTsGvEvx8YIc4u0mZgv/8mM/bzLPAhAZsUqbgz892pN1whYxovdJp98layoss5xs6/9+EXg/2ybJbNS2l3E607BUuixEtl+uwVRN2C1rMKWXMagon1pw3I+7BhjXYMwXbdmDnCGxegM/Pd8PWEdy9gAV0rOFiGRErWeRiigoVKlSoUEGM/wCjdu1/amBATAAAAABJRU5ErkJggg==","settings":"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"};

  var DEFAULT_BASE = 'https://javmenu.com';
  var FALLBACK_BASE = 'https://javmenu.org';
  var BASE_KEY = 'javmenu_base_v1';
  var VIDEO_FAV_PATH = 'hiker://files/rules/JavMenu/favorites_videos.json';
  var PEOPLE_FAV_PATH = 'hiker://files/rules/JavMenu/favorites_people.json';
  var HISTORY_PATH = 'hiker://files/rules/JavMenu/history.json';
  var SEARCH_HISTORY_KEY = 'javmenu_search_history_v1';
  var CUSTOM_SEARCH_KEY = 'javmenu_custom_search_v1';

  var HOME_CHANNELS = [
    { id:'censored_on',   name:'有码在线', path:'/zh/censored/online?order=publish', kind:'movies' },
    { id:'uncensored_on', name:'无码在线', path:'/zh/uncensored/online',              kind:'movies' },
    { id:'fc2_on',        name:'FC2在线',  path:'/zh/fc2/online',                     kind:'movies' },
    { id:'chinese_on',    name:'国产在线', path:'/zh/chinese/online',                 kind:'movies' },
    { id:'western_on',    name:'欧美在线', path:'/zh/western/online',                 kind:'movies' },
    { id:'hanime_on',     name:'成人动画', path:'/zh/hanime/online',                  kind:'movies' },
    { id:'censored_dl',   name:'有码磁力', path:'/zh/censored?order=publish',         kind:'movies' }
  ];

  var CATEGORY_GROUPS = [
    {
      group: '在线直播片库',
      items: [
        { name:'有码在线', path:'/zh/censored/online?order=publish', kind:'movies' },
        { name:'无码在线', path:'/zh/uncensored/online',              kind:'movies' },
        { name:'FC2在线',  path:'/zh/fc2/online',                     kind:'movies' },
        { name:'国产在线', path:'/zh/chinese/online',                 kind:'movies' },
        { name:'欧美在线', path:'/zh/western/online',                 kind:'movies' },
        { name:'成人动画', path:'/zh/hanime/online',                  kind:'movies' }
      ]
    },
    {
      group: '磁力资源与榜单',
      items: [
        { name:'有码磁力', path:'/zh/censored?order=publish',         kind:'movies' },
        { name:'无码磁力', path:'/zh/uncensored?order=publish',       kind:'movies' },
        { name:'FC2磁力',  path:'/zh/fc2?sort=download',              kind:'movies' },
        { name:'日榜精选', path:'/zh/rank/censored/day',              kind:'movies' },
        { name:'周榜热播', path:'/zh/rank/censored/week',             kind:'movies' },
        { name:'月榜经典', path:'/zh/rank/censored/month',            kind:'movies' },
        { name:'人气女优', path:'/zh/rank/censored/actress',          kind:'actresses' }
      ]
    },
    {
      group: '系列与特色企划',
      items: [
        { name:'有码系列', path:'/zh/series/censored',   kind:'movies' },
        { name:'无码系列', path:'/zh/series/uncensored', kind:'movies' },
        { name:'欧美系列', path:'/zh/series/western',    kind:'movies' },
        { name:'LUXU 素人', path:'/zh/code/LUXU',        kind:'movies' },
        { name:'ARA 素人',  path:'/zh/code/ARA',         kind:'movies' },
        { name:'SIRO 素人', path:'/zh/code/SIRO',        kind:'movies' }
      ]
    }
  ];

  /* Materialize real 96x96 PNG icons */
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

  function s(v){ return v===undefined||v===null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function decodeHtml(v){
    return s(v)
      .replace(/&nbsp;/ig,' ').replace(/&amp;/ig,'&')
      .replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'")
      .replace(/&lt;/ig,'<').replace(/&gt;/ig,'>')
      .replace(/&#x2F;|&#47;/ig,'/');
  }
  function strip(v){
    return trim(decodeHtml(s(v)
      .replace(/<br\s*\/?\s*>/ig, '\n')
      .replace(/<script\b[\s\S]*?<\/script>/ig, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/ig, ' ')
      .replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' '));
  }
  function safeDecode(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function getBase(){
    try{
      var b = trim(getItem(BASE_KEY, DEFAULT_BASE));
      return /^https?:\/\//i.test(b) ? b.replace(/\/+$/, '') : DEFAULT_BASE;
    }catch(e){ return DEFAULT_BASE; }
  }
  function origin(u){ var m = s(u).match(/^(https?:\/\/[^\/?#]+)/i); return m ? m[1] : getBase(); }
  function abs(u, base){
    u = decodeHtml(trim(u)).replace(/\\u002[fF]/g, '/').replace(/\\\//g, '/');
    base = base || getBase();
    if(!u || /^(?:javascript:|data:|blob:|#)/i.test(u)) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    var o = origin(base);
    if(u.charAt(0) === '/') return o + u;
    if(u.charAt(0) === '?') return s(base).replace(/[?#].*$/, '') + u;
    return s(base).replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + u;
  }
  function attr(tag, name){
    var re = new RegExp('(?:^|\\s)' + name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\s*=\\s*["\\\']([^"\\\']+)["\\\']', 'i');
    var m = s(tag).match(re);
    if(m) return decodeHtml(m[1]);
    var re2 = new RegExp('(?:^|\\s)' + name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\s*=\\s*([^\\s>]+)', 'i');
    m = s(tag).match(re2);
    return m ? decodeHtml(m[1]) : '';
  }
  function meta(html, key, val){
    var re = /<meta\b[^>]*>/ig, m;
    while((m = re.exec(s(html))) !== null){
      if(s(attr(m[0], key)).toLowerCase() === s(val).toLowerCase()){
        var b = attr(m[0], 'content');
        if(b) return trim(b);
      }
    }
    return '';
  }
  function headers(ref){ return { 'User-Agent': UA, 'Referer': ref || (getBase() + '/'), 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6' }; }
  function image(u, ref){
    u = abs(u, ref || getBase());
    if(!u || badImage(u)) return '';
    return u + '@headers=' + JSON.stringify({ 'User-Agent': UA, 'Referer': ref || (getBase() + '/') });
  }
  function param(name, def){
    try{
      if(typeof MY_PARAMS==='object' && MY_PARAMS && MY_PARAMS[name]!=null && s(MY_PARAMS[name])!==''){
        return s(MY_PARAMS[name]);
      }
    }catch(e){}
    try{
      if(typeof getParam==='function'){
        var gp = s(getParam(name, ''));
        if(gp) return gp;
      }
    }catch(e2){}
    var u = s(typeof MY_URL==='undefined'?'':MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=([^&#]*)');
    var m = u.match(re);
    return m ? safeDecode(m[1].replace(/\+/g, ' ')) : (def || '');
  }
  function page(path, params){
    var title = 'JavMenu';
    try{ if(MY_RULE && MY_RULE.title) title = MY_RULE.title; }catch(e){}
    var a = ['rule=' + encodeURIComponent(title), 'simple=true'];
    params = params || {};
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
        a.push(encodeURIComponent(k) + '=' + encodeURIComponent(s(params[k])));
      }
    }
    return 'hiker://page/' + path + '?' + a.join('&');
  }
  function currentPage(){ try{ return parseInt(typeof MY_PAGE!=='undefined'?MY_PAGE:1, 10) || 1; }catch(e){ return 1; } }

  function isBadHtml(h){
    var raw = s(h), l = raw.toLowerCase();
    return raw.length < 250 || l.indexOf('just a moment') >= 0 || l.indexOf('cf-chl-') >= 0 || l.indexOf('attention required') >= 0 || l.indexOf('cloudflare ray id') >= 0;
  }
  function altUrl(url){
    var b = getBase(), u = s(url);
    if(u.indexOf(b) === 0) return FALLBACK_BASE + u.slice(b.length);
    if(u.indexOf(FALLBACK_BASE) === 0) return b + u.slice(FALLBACK_BASE.length);
    return '';
  }
  function fetchHtml(url, timeout){
    var h = '';
    try{ h = s(fetch(url, { timeout: timeout || 9500, headers: headers(origin(url) + '/') })); }catch(e){ h = ''; }
    if(!isBadHtml(h)) return h;
    var alt = altUrl(url);
    if(alt){
      try{ h = s(fetch(alt, { timeout: timeout || 9500, headers: headers(origin(alt) + '/') })); }catch(e2){ h = ''; }
      if(!isBadHtml(h)) return h;
    }
    try{ if(typeof fetchCodeByWebView === 'function'){ var wh = s(fetchCodeByWebView(url, { timeout: 14000, headers: headers(origin(url) + '/') })); if(!isBadHtml(wh)) return wh; } }catch(e3){}
    return h;
  }

  function listUrl(raw, pg){
    var u = abs(raw, getBase()), p = Number(pg || 1) || 1;
    if(p <= 1) return u;
    if(/[?&]page=\d+/i.test(u)) return u.replace(/([?&]page=)\d+/i, '$1' + p);
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'page=' + p;
  }

  /* Code & Image Filtering */
  function badImage(u){
    var x = s(u).toLowerCase();
    if(!x || /^data:image\/(?:gif|svg\+xml)/i.test(x)) return true;
    return /\/theme\/javmenu\/images\/|(?:button_logo|no_preview|loading_3_green_dot|loading\.gif|loading\.png|watermark|placeholder|favicon|logo(?:\.|_|\/)|spinner|blank\.|transparent\.|avatar-default|default-avatar)/i.test(x);
  }
  function bestImgFromBlock(html, ref){
    var attrs = ['data-src','data-original','data-lazy-src','data-poster','src'], re = /<img\b[^>]*>/ig, m, i, u;
    while((m = re.exec(s(html))) !== null){
      var tag = m[0];
      if(/watermark-logo|button_logo/i.test(tag)) continue;
      for(i=0;i<attrs.length;i++){
        u = abs(attr(tag, attrs[i]), ref || getBase());
        if(u && !badImage(u)) return u;
      }
    }
    return '';
  }
  function normalizeCode(v){
    var raw = s(v).toUpperCase().replace(/[＿_\s]+/g, '-');
    var m = raw.match(/FC2[^0-9]*(?:PPV[^0-9]*)?(\d{4,})/i);
    if(m) return 'FC2-PPV-' + m[1];
    m = raw.match(/\b([A-Z0-9]{2,14})-(\d{2,8})(?:-[A-Z0-9]+)?\b/);
    if(m) return m[1] + '-' + m[2];
    m = raw.match(/\b([A-Z]{2,10})(\d{3,7})\b/);
    if(m) return m[1] + '-' + m[2];
    return '';
  }
  function codeFromHref(href){
    var u = safeDecode(s(href).replace(/[?#].*$/, '')), seg = u.split('/'), last = '';
    while(seg.length && !last) last = seg.pop();
    return normalizeCode(last);
  }
  function isDetailHref(href){
    var u = abs(href, getBase()), o = origin(u), b = getBase();
    if(!u || (o !== b && o !== FALLBACK_BASE && o !== 'https://javmenu.com' && o !== 'https://javmenu.org')) return false;
    if(/\/(?:search|assets|static|theme|login|register|rank|actor|genre|series|studio|maker|label|director|tag|code|categories|actresses|filter|games)(?:\/|\?|$)/i.test(u)) return false;
    return !!codeFromHref(u);
  }
  function cleanMovieTitle(t, code){
    t = strip(t)
      .replace(/\s*-\s*JAV目[录錄]大全.*$/i, '')
      .replace(/\s*javmenu\.com.*$/i, '')
      .trim();
    if(code){
      var re = new RegExp('^' + code.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '\\s*[-–—:：]?\\s*', 'i');
      var stripped = t.replace(re, '').trim();
      if(stripped.length >= 2) t = stripped;
    }
    if(/^(?:在线看|在線看|可下载|可下載|高清|中字|更多)$/.test(t)) return '';
    return t || code || '';
  }

  /* Pure-Regex Video Card Parser (No fragile pdfa!) */
  function parseMovies(html, ref){
    var raw = s(html), out = [], seen = {}, blocks = [], reBlk = /<div\b[^>]*class=["'][^"']*video-list-item[^"']*["'][^>]*>/gi, marks = [], m;
    while((m = reBlk.exec(raw)) !== null) marks.push(m.index);
    for(var i=0;i<marks.length;i++){
      var end = (i + 1 < marks.length) ? Math.min(marks[i+1], marks[i] + 3500) : Math.min(raw.length, marks[i] + 3500);
      blocks.push(raw.slice(marks[i], end));
    }
    function handleFragment(frag){
      var hrefM = frag.match(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/i);
      if(!hrefM) return;
      var href = abs(hrefM[1], ref || getBase());
      if(!href || seen[href] || !isDetailHref(href)) return;
      var code = codeFromHref(href);
      if(!code) return;
      seen[href] = 1;
      var img = bestImgFromBlock(frag, href);
      var textM = frag.match(/<p\b[^>]*class=["'][^"']*card-text[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
      var altM = frag.match(/<img\b[^>]*alt=["']([^"']+)["']/i);
      var titleM = frag.match(/<(?:h[1-6]|div|span|p)\b[^>]*class=["'][^"']*(?:card-title|title|text-truncate)[^"']*["'][^>]*>([\s\S]*?)<\/(?:h[1-6]|div|span|p)>/i) ||
                   frag.match(/<a\b[^>]*title=["']([^"']+)["']/i);
      var rawTitle = (textM ? textM[1] : '') || (altM ? altM[1] : '') || (titleM ? titleM[1] : '');
      var title = cleanMovieTitle(rawTitle, code);
      var badges = [];
      if(/在线看|在線看/.test(frag)) badges.push('在线看');
      if(/中文字幕|中字|字幕/.test(frag)) badges.push('中字');
      if(/高清|FHD|\bHD\b/i.test(frag)) badges.push('高清');
      if(/可下载|可下載/.test(frag)) badges.push('磁力');
      out.push({ id: code, code: code, title: title || code, href: href, rawImg: img, img: img ? image(img, href) : '', badges: badges });
    }
    for(var bi=0;bi<blocks.length && out.length<90;bi++) handleFragment(blocks[bi]);
    if(!out.length){
      var reA = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig, am;
      while((am = reA.exec(raw)) !== null && out.length < 90){
        var frag = raw.slice(Math.max(0, am.index - 80), Math.min(raw.length, am.index + 1400));
        handleFragment(frag);
      }
    }
    return out;
  }

  /* Actress Index Parser */
  function parseActresses(html, ref){
    var raw = s(html), out = [], seen = {}, re = /<a\b([^>]*)href=["']([^"']*\/actor\/[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig, m;
    while((m = re.exec(raw)) !== null && out.length < 100){
      var href = abs(m[2], ref || getBase());
      if(!href || seen[href]) continue;
      var inner = m[4];
      var name = strip(inner);
      if(!name){
        var alt = attr(inner.match(/<img\b[^>]*>/i) ? inner.match(/<img\b[^>]*>/i)[0] : '', 'alt') || attr(m[1] + ' ' + m[3], 'title');
        name = strip(alt).replace(/\s*-\s*JAV.*$/i, '');
      }
      if(!name || /(女优榜|女優榜|演员榜|演員榜|首页|更多)/i.test(name) || name.length > 40) continue;
      seen[href] = 1;
      var img = bestImgFromBlock(inner, href);
      out.push({ name: name, href: href, rawImg: img, img: img ? image(img, href) : '', kind: 'people' });
    }
    return out;
  }

  /* Filter Page Parser (.filter-list) */
  function parseFilterGroups(html, ref){
    var raw = s(html), groups = [], re = /<div\b[^>]*class=["'][^"']*filter-list[^"']*["'][^>]*>/gi, marks = [], m;
    while((m = re.exec(raw)) !== null) marks.push(m.index);
    for(var i=0;i<marks.length;i++){
      var end = (i + 1 < marks.length) ? marks[i+1] : Math.min(raw.length, marks[i] + 15000);
      var chunk = raw.slice(marks[i], end);
      var titleM = chunk.match(/<div\b[^>]*class=["'][^"']*genre-title[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var gname = strip(titleM ? titleM[1] : '').replace(/[:：]$/, '') || ('筛选项 ' + (i + 1));
      var items = [], seen = {}, aRe = /<a\b([^>]*)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig, am;
      while((am = aRe.exec(chunk)) !== null){
        var txt = strip(am[4]), u = abs(am[2], ref || getBase());
        if(!txt || !u || seen[u] || /^#/.test(am[2])) continue;
        seen[u] = 1;
        items.push({ text: txt, href: u });
      }
      if(items.length) groups.push({ title: gname, items: items });
    }
    return groups;
  }

  /* JSON-LD + Multi-Line Native HLS + Gallery + Magnets Detail Parser */
  function parseJsonLd(html){
    var out = [], re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/ig, m;
    while((m = re.exec(s(html))) !== null){
      try{ var j = JSON.parse(decodeHtml(trim(m[1]))); if(j) out.push(j); }catch(e){}
    }
    return out;
  }
  function findVideoLd(list){
    var found = null;
    function walk(v){
      if(found || !v) return;
      if(Array.isArray(v)){ for(var i=0;i<v.length;i++) walk(v[i]); return; }
      if(typeof v === 'object'){
        if(s(v['@type']).toLowerCase() === 'videoobject'){ found = v; return; }
        if(v['@graph']) walk(v['@graph']);
      }
    }
    for(var i=0;i<list.length;i++) walk(list[i]);
    return found;
  }
  function isPreviewMedia(u, name, attrs){
    var x = (s(u) + ' ' + s(name) + ' ' + s(attrs)).toLowerCase();
    return /(?:freepv|cc3001\.dmm\.co\.jp|litevideo|pills-preview|player-preview|data-source=["']preview["'])/i.test(x);
  }
  function parseDetail(html, codeHint, url){
    var raw = s(html), ld = findVideoLd(parseJsonLd(raw));
    var h1M = raw.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    var h1 = strip(h1M ? h1M[1] : '');
    var ogTitle = meta(raw, 'property', 'og:title');
    var code = normalizeCode(codeHint) || codeFromHref(url) || normalizeCode(h1) || normalizeCode(ogTitle);
    var rawTitle = (ld && ld.name) ? trim(ld.name) : (h1 || ogTitle || code);
    var title = cleanMovieTitle(rawTitle, code);
    var desc = (ld && ld.description) ? strip(ld.description) : (meta(raw, 'name', 'description') || meta(raw, 'property', 'og:description'));
    var rawThumb = (ld && ld.thumbnailUrl) ? (Array.isArray(ld.thumbnailUrl) ? ld.thumbnailUrl[0] : ld.thumbnailUrl) : meta(raw, 'property', 'og:image');
    var cover = abs(rawThumb, url);
    if(!cover || badImage(cover)) cover = bestImgFromBlock(raw, url);
    var dm = s(ld && ld.uploadDate || raw).match(/(20\d{2}-\d{2}-\d{2})/);
    var date = dm ? dm[1] : '';
    var duration = s(ld && ld.duration || '');

    /* Native HLS Players: data-m3u8 links/buttons + <video>/<source> + JSON-LD contentUrl */
    var players = [], pSeen = {};
    function addPlayer(u, label, attrs){
      u = abs(decodeHtml(s(u).replace(/\\u002[fF]/g, '/').replace(/\\\//g, '/')), url);
      if(!u || !/\.(?:m3u8|mp4|flv|mpd)(?:[?#]|$)/i.test(u) || pSeen[u] || isPreviewMedia(u, label, attrs)) return;
      pSeen[u] = 1;
      players.push({ url: u, name: strip(label) || ('线路 ' + (players.length + 1)) });
    }
    var m3Re = /<(?:a|button)\b([^>]*)data-m3u8=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/(?:a|button)>/ig, mm;
    while((mm = m3Re.exec(raw)) !== null){
      var attrs = mm[1] + ' ' + mm[3];
      if(/data-(?:source|key)=["']preview["']|data-target=["'][^"']*preview/i.test(attrs)) continue;
      addPlayer(mm[2], strip(mm[4]) || attr(attrs, 'title'), attrs);
    }
    var vidRe = /<(?:video|source)\b([^>]*)>/ig, vm;
    while((vm = vidRe.exec(raw)) !== null){
      addPlayer(attr(vm[1], 'src') || attr(vm[1], 'data-src'), attr(vm[1], 'label') || attr(vm[1], 'title'), vm[1]);
    }
    if(ld && ld.contentUrl) addPlayer(ld.contentUrl, '默认线路', 'jsonld');

    /* Actresses & Genres/Tags/Codes */
    var people = [], pSeenMap = {}, tags = [], tSeenMap = {};
    var aRe = /<a\b([^>]*)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig, am;
    while((am = aRe.exec(raw)) !== null){
      var href = abs(am[2], url), name = strip(am[4]);
      if(!href || !name || name.length > 35) continue;
      if(/\/actor\//i.test(href)){
        if(!pSeenMap[href] && !/(女优榜|女優榜|演员榜)/.test(name)){
          pSeenMap[href] = 1;
          people.push({ name: name, href: href });
        }
      }else if(/\/(?:genre|studio|maker|label|director|tag|code)\//i.test(href)){
        if(!tSeenMap[href] && !/^(LUXU|ARA|SIRO|全部)$/.test(name) || (code && href.indexOf('/code/' + code.split('-')[0]) >= 0)){
          if(!tSeenMap[href]){ tSeenMap[href] = 1; tags.push({ name: name, href: href }); }
        }
      }
    }

    /* High-res Gallery Samples (<a href="...jpg"><img ...></a>) */
    var samples = [], sSeen = {};
    if(cover) sSeen[cover] = 1;
    var galRe = /<a\b[^>]*href=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["'][^>]*>\s*<img\b[^>]*>/ig, gm;
    while((gm = galRe.exec(raw)) !== null && samples.length < 30){
      var su = abs(gm[1], url);
      if(!su || sSeen[su] || badImage(su)) continue;
      sSeen[su] = 1;
      samples.push(su);
    }

    /* Magnets Table (<tr class="col">) */
    var magnets = [], mSeen = {}, magRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/ig, trm;
    function parseMagnetFromRow(rowHtml, rawLink, innerTitle){
      var link = decodeHtml(rawLink).replace(/&amp;/ig, '&').trim();
      if(!link || mSeen[link]) return;
      mSeen[link] = 1;
      var plain = strip(rowHtml);
      var size = (plain.match(/\b\d+(?:\.\d+)?\s*(?:TB|GB|MB|KB)\b/i) || [''])[0];
      var mdate = (plain.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/) || [''])[0].replace(/[\/.]/g, '-');
      var files = (plain.match(/\d+\s*个文件/) || [''])[0];
      var title = strip(innerTitle);
      if(!title){
        var dm2 = link.match(/[?&]dn=([^&]+)/i);
        if(dm2) title = safeDecode(dm2[1].replace(/\+/g, ' '));
      }
      var is4k = /4K|2160p|\bUHD\b/i.test(plain + ' ' + title);
      var hd = is4k || /高清|FHD|\bHD\b|1080p/i.test(plain + ' ' + title);
      var sub = /中文字幕|中字|字幕|CHS|CHT|SUB/i.test(plain + ' ' + title);
      magnets.push({ link: link, title: title || (code || '磁力资源'), size: size, bytes: magnetBytes(size), date: mdate, files: files, is4k: is4k, hd: hd, sub: sub });
    }
    while((trm = magRe.exec(raw)) !== null){
      var mh = trm[1].match(/href=["'](magnet:\?xt=urn:btih:[^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
      if(mh) parseMagnetFromRow(trm[1], mh[1], mh[2]);
    }
    var fallMag = /(magnet:\?xt=urn:btih:[^\s"'<>]+)/ig, fm;
    while((fm = fallMag.exec(raw)) !== null) parseMagnetFromRow(fm[1], fm[1], '');

    var related = parseMovies(raw, url).filter(function(r){ return r.code !== code; }).slice(0, 12);

    return {
      code: code,
      url: url,
      title: title || code,
      desc: desc,
      cover: cover,
      img: cover ? image(cover, url) : '',
      date: date,
      duration: duration,
      players: players,
      people: people.slice(0, 15),
      tags: tags.slice(0, 20),
      samples: samples,
      magnets: magnets,
      related: related
    };
  }
  function magnetBytes(size){
    var m = s(size).match(/([\d.]+)\s*(TB|GB|MB|KB)/i);
    if(!m) return 0;
    var n = parseFloat(m[1]) || 0, u = m[2].toUpperCase();
    return n * (u==='TB' ? 1099511627776 : u==='GB' ? 1073741824 : u==='MB' ? 1048576 : 1024);
  }

  /* Local User Data Helpers (Preserving legacy favorites_videos.json & favorites_people.json) */
  function readJson(path, def){
    try{
      var raw = '';
      if(typeof readFile === 'function') raw = s(readFile(path) || '');
      else if(typeof fetch === 'function') raw = s(fetch(path) || '');
      if(!raw) return def;
      var j = JSON.parse(raw);
      return (j === undefined || j === null) ? def : j;
    }catch(e){ return def; }
  }
  function writeJson(path, obj){
    try{
      if(typeof saveFile === 'function'){ saveFile(path, JSON.stringify(obj)); return true; }
      if(typeof writeFile === 'function'){ writeFile(path, JSON.stringify(obj)); return true; }
    }catch(e){}
    return false;
  }
  function loadFav(kind){ var a = readJson(kind === 'people' ? PEOPLE_FAV_PATH : VIDEO_FAV_PATH, []); return Array.isArray(a) ? a : []; }
  function isFav(kind, key){
    var a = loadFav(kind), k = s(key).toLowerCase();
    for(var i=0;i<a.length;i++) if(s(a[i].key || a[i].code || a[i].href).toLowerCase() === k) return true;
    return false;
  }
  function toggleFav(kind, item){
    item = item || {};
    var path = (kind === 'people' ? PEOPLE_FAV_PATH : VIDEO_FAV_PATH);
    var a = loadFav(kind), key = s(kind === 'people' ? (item.key || item.href || item.name) : (item.code || item.key)).toLowerCase(), found = -1;
    if(!key) return false;
    for(var i=0;i<a.length;i++) if(s(a[i].key || a[i].code || a[i].href).toLowerCase() === key){ found = i; break; }
    if(found >= 0){ a.splice(found, 1); writeJson(path, a); return false; }
    item.key = key; item.savedAt = Date.now(); a.unshift(item);
    writeJson(path, a.slice(0, 500));
    return true;
  }
  function historyList(){ var a = readJson(HISTORY_PATH, []); return Array.isArray(a) ? a : []; }
  function touchHistory(item){
    if(!item || !item.key) return;
    var a = historyList(), out = [];
    for(var i=0;i<a.length;i++) if(!a[i] || s(a[i].key || a[i].code || a[i].href).toLowerCase() !== s(item.key).toLowerCase()) out.push(a[i]);
    item.visitedAt = Date.now(); out.unshift(item);
    writeJson(HISTORY_PATH, out.slice(0, 300));
  }
  function searchHistory(){
    try{ var a = JSON.parse(getItem(SEARCH_HISTORY_KEY, '[]') || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; }
  }
  function pushSearchHistory(q){
    q = trim(q); if(!q) return;
    var a = searchHistory(), out = [q];
    for(var i=0;i<a.length;i++) if(s(a[i]) !== q) out.push(s(a[i]));
    try{ setItem(SEARCH_HISTORY_KEY, JSON.stringify(out.slice(0, 16))); }catch(e){}
  }
  function clearSearchHistory(){ try{ setItem(SEARCH_HISTORY_KEY, '[]'); }catch(e){} }

  function layoutCol(name, def){
    var v = '';
    try{ v = getItem('javmenu_layout_' + name, def || 'movie_2'); }catch(e){ v = def || 'movie_2'; }
    if(v === 'movie_3' || v === '3') return 'movie_3';
    if(v === 'movie_1_left_pic' || v === '1') return 'movie_1_left_pic';
    return 'movie_2';
  }
  function cycleLayout(name){
    var cur = layoutCol(name, 'movie_2'), next = cur==='movie_2' ? 'movie_3' : (cur==='movie_3' ? 'movie_1_left_pic' : 'movie_2');
    try{ setItem('javmenu_layout_' + name, next); }catch(e){}
    return next;
  }
  function layoutLabel(col){ return col==='movie_3' ? '三列' : (col==='movie_1_left_pic' ? '左图' : '双列'); }

  /* ============================================================================
   * JAVDB V3 FEATURE 1: Shared「JAV 聚合播放引擎」(Hot-Load + 10-Source Fallback)
   * ============================================================================ */
  var _playCache = null;
  var _playSource = 'builtin';

  function builtinPlayback(){
    var fallbackIcon = localIcon('play');
    var normFc2Dash = function(c){ return s(c).toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv-$1'); };
    var normFc2Space = function(c){ return s(c).toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv $1'); };
    var list = [
      { id:'missav',     name:'MissAV',   color:'#FF3B30', icon:fallbackIcon, searchUrl:function(c){ return 'https://missav.ws/cn/' + encodeURIComponent(s(c).toLowerCase()); } },
      { id:'netflav',    name:'Netflav',  color:'#E11D48', icon:fallbackIcon, searchUrl:function(c){ return 'https://netflav.com/search?type=title&keyword=' + encodeURIComponent(c); } },
      { id:'javguru',    name:'JavGuru',  color:'#06B6D4', icon:fallbackIcon, searchUrl:function(c){ return 'https://jav.guru/?s=' + encodeURIComponent(c); } },
      { id:'javhd',      name:'JavHD',    color:'#F59E0B', icon:fallbackIcon, searchUrl:function(c){ return 'https://javhd.today/?s=' + encodeURIComponent(c); } },
      { id:'jable',      name:'Jable',    color:'#FF8C00', icon:fallbackIcon, searchUrl:function(c){ return 'https://jable.tv/videos/' + encodeURIComponent(normFc2Dash(c)) + '/'; } },
      { id:'123av',      name:'123AV',    color:'#2563EB', icon:fallbackIcon, searchUrl:function(c){ return 'https://123av.com/zh/search?keyword=' + encodeURIComponent(c); } },
      { id:'av01',       name:'AV01',     color:'#8A2BE2', icon:fallbackIcon, searchUrl:function(c){ return 'https://www.av01.media/' + encodeURIComponent(s(c).toLowerCase()); } },
      { id:'njav',       name:'NJav',     color:'#1E90FF', icon:fallbackIcon, searchUrl:function(c){ return 'https://njav.tv/zh/v/' + encodeURIComponent(s(c).toLowerCase()); } },
      { id:'supjav',     name:'SupJav',   color:'#6366F1', icon:fallbackIcon, searchUrl:function(c){ return 'https://supjav.com/zh/?s=' + encodeURIComponent(normFc2Space(c)); } },
      { id:'magnet_hub', name:'磁力聚搜', color:'#64748B', icon:fallbackIcon, searchUrl:function(c){ return 'hiker://search?s=' + encodeURIComponent(c); } }
    ];
    return {
      version: 'builtin-fallback',
      normalizeCode: function(c){ return trim(c).toUpperCase().replace(/\s+/g, '-'); },
      providers: function(){ return list; },
      resolve: function(id, code){
        var c = this.normalizeCode(code);
        for(var i=0;i<list.length;i++){
          if(list[i].id === id){
            var u = list[i].searchUrl(c);
            return /^hiker:\/\//i.test(u) ? u : ('video://' + u);
          }
        }
        return 'toast://未找到播放源';
      },
      providerUrl: function(id, code){
        var target = this.resolve(id, code);
        return $('#noLoading#').lazyRule(function(u){ return u; }, target);
      },
      renderSection: function(d, code, opts){
        opts = opts || {};
        var c = this.normalizeCode(code), colType = opts.col_type || 'icon_5';
        if(opts.showHeader !== false){
          d.push({
            title: '‘‘’’<b><font color="#059669">▍</font> 第三方聚合播放</b> <small><font color="#64748B">(' + list.length + ' 源 · 内置兜底)</font></small>',
            col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false }
          });
        }
        for(var i=0;i<list.length;i++){
          var p = list[i], su = p.searchUrl(c), lc = [];
          if(!/^hiker:\/\//i.test(su)) lc.push({ title:'X5 网页打开', js:$.toString(function(u){ return 'x5://' + u; }, su) });
          lc.push({ title:'复制番号 ' + c, js:$.toString(function(q){ return 'copy://' + q; }, c) });
          d.push({
            title: '‘‘’’<b><font color="' + p.color + '">' + p.name + '</font></b>',
            pic_url: p.icon, img: p.icon, url: this.providerUrl(p.id, c), col_type: colType,
            extra: { lineVisible: false, longClick: lc }
          });
        }
        return d;
      }
    };
  }

  function loadSharedPlayback(force){
    if(_playCache && !force) return _playCache;
    try{
      var __s = '';
      if(typeof readFile === 'function'){
        try{ __s = String(readFile(SHARED_PB_PATH) || ''); }catch(_rf){}
      }
      if(!__s || !__s.trim()) __s = (function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
      var __m = eval(__s);
      if(__m && typeof __m.resolve === 'function' && typeof __m.providers === 'function'){
        _playSource = 'shared:' + String(__m.version || '');
        _playCache = __m;
        return _playCache;
      }
    }catch(e){}
    _playSource = 'builtin';
    _playCache = builtinPlayback();
    return _playCache;
  }

  function renderPlaybackSection(d, code, opts){
    var sdk = loadSharedPlayback(false);
    if(typeof sdk.renderSection === 'function') sdk.renderSection(d, code, opts || { showHeader: true, col_type: 'icon_5' });
    else if(typeof sdk.renderInto === 'function') sdk.renderInto(d, { code: code });
    if(_playSource.indexOf('shared:') !== 0){
      d.push({
        title: '‘‘’’<small><font color="#64748B">💡 在「我的规则仓库 → 工具」安装「JAV 聚合播放引擎」可自动同步全部 10 源直连与免嗅探解析</font></small>',
        col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false }
      });
    }
  }

  /* ============================================================================
   * JAVDB V3 FEATURE 2: Long-Press Magnet -> Cloud-Drive Playback + 光鸭 Dynamic Discovery
   * ============================================================================ */
  function magnetLongClicks(link){
    link = trim(link);
    return [
      {
        title: '115',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m || m.indexOf('magnet:?') !== 0) return 'toast://未识别到磁力链接';
          return 'hiker://page/115Offline?rule=115.简&page=fypage&add=' + encodeURIComponent(m);
        }, link)
      },
      {
        title: '迅雷',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m) return 'toast://未识别到磁力链接';
          var raw = '';
          try{ raw = typeof request === 'function' ? String(request('hiker://home@迅雷')||'') : String(fetch('hiker://home@迅雷')||''); }catch(e){}
          if(!raw || raw === 'null') return 'toast://未安装 迅雷';
          return 'hiker://page/diaoyong?rule=迅雷&page=fypage#' + m;
        }, link)
      },
      {
        title: 'PikPak',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m) return 'toast://未识别到磁力链接';
          var raw = '';
          try{ raw = typeof request === 'function' ? String(request('hiker://home@PikPak')||'') : String(fetch('hiker://home@PikPak')||''); }catch(e){}
          if(!raw || raw === 'null') return 'toast://未安装 PikPak';
          return 'hiker://page/fxlj?rule=PikPak&realurl=' + encodeURIComponent(m);
        }, link)
      },
      {
        title: '光鸭',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m || m.indexOf('magnet:?') !== 0) return 'toast://未识别到磁力链接';
          function homeRule(rule){
            try{ if(typeof request === 'function'){ var r = String(request('hiker://home@'+rule)||''); if(r && r!=='null') return r; } }catch(e){}
            try{ if(typeof fetch === 'function'){ var f = String(fetch('hiker://home@'+rule)||''); if(f && f!=='null') return f; } }catch(e2){}
            return '';
          }
          function parseRule(raw){
            var str = String(raw||'').trim(), p = str.indexOf('￥home_rule￥');
            if(p >= 0) str = str.substring(p + '￥home_rule￥'.length);
            else { p = str.indexOf('{'); if(p >= 0) str = str.substring(p); }
            try{ return JSON.parse(str); }catch(e){ return null; }
          }
          function pagesOf(o){
            var p = o && o.pages;
            if(!p) return [];
            if(p instanceof Array) return p;
            try{ var a = JSON.parse(String(p)); return a instanceof Array ? a : []; }catch(e){ return []; }
          }
          function scorePage(x){
            var n = String(x&&x.name||''), p = String(x&&x.path||''), r = String(x&&x.rule||''), str = (n+' '+p+' '+r).toLowerCase(), v = 0;
            if(p === 'magnet') v += 100;
            if(/磁力|云添加|离线/.test(n)) v += 80;
            if(/magnet|cloud.?add|cloudadd|offline|offlineadd|addtask|add/.test(p.toLowerCase())) v += 60;
            if(/磁力|云添加|resolve_res|create_task|realurl|magnet/.test(str)) v += 30;
            if(/diaoyong|fxlj|调用/.test(str)) v += 15;
            return v;
          }
          var rules = ['光鸭云盘','光鸭'], ri, raw, o, ps, i, best = null, bestScore = 0, sc, ruleName = '';
          for(ri=0;ri<rules.length;ri++){
            raw = homeRule(rules[ri]);
            if(!raw) continue;
            o = parseRule(raw);
            if(!o) continue;
            ps = pagesOf(o);
            for(i=0;i<ps.length;i++){
              sc = scorePage(ps[i]);
              if(sc > bestScore && ps[i] && ps[i].path){ best = ps[i]; bestScore = sc; ruleName = rules[ri]; }
            }
            if(bestScore >= 80) break;
          }
          try{ if(typeof setClipBoard==='function') setClipBoard(m); else if(typeof copy==='function') copy(m); }catch(_c){}
          if(best && best.path){
            var em = encodeURIComponent(m), er = encodeURIComponent(ruleName);
            return 'hiker://page/' + best.path + '?rule=' + er + '&page=fypage&realurl=' + em + '&url=' + em + '&add=' + em + '&magnet=' + em + '&input=' + em;
          }
          for(ri=0;ri<rules.length;ri++){
            raw = homeRule(rules[ri]);
            if(raw) return 'hiker://search?s=' + encodeURIComponent(m) + '&rule=' + encodeURIComponent(rules[ri]);
          }
          return 'toast://未检测到光鸭云盘小程序，请先确认规则已安装';
        }, link)
      },
      {
        title: '123云盘',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m) return 'toast://未识别到磁力链接';
          var raw = '';
          try{ raw = typeof request === 'function' ? String(request('hiker://home@123云盘')||'') : String(fetch('hiker://home@123云盘')||''); }catch(e){}
          if(!raw || raw === 'null') return 'toast://未安装 123云盘';
          return 'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl=' + encodeURIComponent(m);
        }, link)
      },
      {
        title: '复制磁链',
        js: $.toString(function(m){ return 'copy://' + String(m||'').trim(); }, link)
      }
    ];
  }

  /* ============================================================================
   * JAVDB V3 FEATURE 3: Custom Search Config + Section + Settings Page
   * ============================================================================ */
  function customSearchConfig(){
    var def = { mode: 'scroll_button', items: [] };
    try{
      var c = JSON.parse(getItem(CUSTOM_SEARCH_KEY, '') || '');
      if(!c || typeof c !== 'object') return def;
      if(!Array.isArray(c.items)) c.items = [];
      var allow = ['scroll_button','flex_button','icon_small_4','icon_round_small_4'];
      if(allow.indexOf(s(c.mode)) < 0) c.mode = 'scroll_button';
      c.items = c.items.filter(function(x){ return x && trim(x.title); }).map(function(x){
        return { title: trim(x.title), rule: trim(x.rule), pic: trim(x.pic) };
      });
      return c;
    }catch(e){ return def; }
  }

  function customSearchSection(d, query, opts){
    var cfg = customSearchConfig();
    if(!cfg.items.length) return;
    var q = trim(query);
    if(!q) return;
    opts = opts || {};
    if(opts.showHeader !== false){
      d.push({
        title: '‘‘’’<b><font color="#059669">▍</font> 自定义搜索</b> <small><font color="#64748B">' + q + '</font></small>',
        desc: '点击管理 →',
        col_type: 'text_1',
        url: page('jmCustomSearchSettings', {}),
        extra: { lineVisible: false }
      });
    }
    for(var i=0;i<cfg.items.length;i++){
      var x = cfg.items[i];
      var u = 'hiker://search?s=' + encodeURIComponent(q) + (x.rule ? ('&rule=' + encodeURIComponent(x.rule)) : '');
      var row = { title: x.title, url: u, col_type: cfg.mode, extra: { lineVisible: false } };
      if(x.pic){ row.pic_url = x.pic; row.img = x.pic; }
      else if(cfg.mode.indexOf('icon_') === 0){ row.pic_url = localIcon('search'); row.img = localIcon('search'); }
      d.push(row);
    }
  }

  function customSearchSettings(){
    var d = [], c = customSearchConfig();
    setPageTitle('JavMenu · 自定义搜索');
    d.push(section('自定义搜索配置', '格式：显示名@@小程序名@@图片链接'));
    d.push({
      title: '配置说明',
      desc: '格式：显示名@@小程序名@@图片链接\n小程序名留空 = 海阔全局聚搜。\n影片详情页自动优先使用「番号」检索，无番号时使用标题。',
      url: 'hiker://empty', col_type: 'long_text', extra: { lineVisible: false }
    });
    if(c.items.length){
      d.push({ title: '已配置 ' + c.items.length + ' 项 · 样式：' + c.mode, url: 'hiker://empty', col_type: 'text_1', extra: { lineVisible: false } });
      for(var i=0;i<c.items.length;i++){
        var x = c.items[i];
        d.push({ title: (i + 1) + '. ' + x.title, desc: (x.rule || '海阔聚搜') + (x.pic ? ' · 自定义图标' : ''), url: 'hiker://empty', col_type: 'text_2', extra: { lineVisible: false } });
      }
    }else{
      d.push({ title: '暂无自定义搜索项', desc: '点击下方「＋ 添加」新增自定义聚搜或指定小程序搜索', url: 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } });
    }
    d.push({ col_type: 'blank_block' });
    d.push({
      title: '＋ 添加', col_type: 'text_3',
      url: $('显示名@@小程序名@@图片链接', '示例：海阔聚搜@@@@\n示例：JavDB搜@@JavDB v3@@https://javdb.com/favicon.ico').input(function(){
        var a = String(input||'').split('@@');
        if(a.length < 3) return 'toast://格式不正确，应为：显示名@@小程序名@@图片链接';
        var o = { title: String(a[0]||'').trim(), rule: String(a[1]||'').trim(), pic: a.slice(2).join('@@').trim() };
        if(!o.title) return 'toast://显示名不能为空';
        var cfg;
        try{ cfg = JSON.parse(getItem('javmenu_custom_search_v1', '')); if(!cfg||typeof cfg!=='object') throw 0; }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!Array.isArray(cfg.items)) cfg.items = [];
        if(!cfg.mode) cfg.mode = 'scroll_button';
        if(cfg.items.some(function(x){ return String(x.title||'') === o.title; })) return 'toast://显示名已存在，请用修改';
        cfg.items.push(o);
        setItem('javmenu_custom_search_v1', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://添加成功';
      })
    });
    d.push({
      title: '✎ 修改', col_type: 'text_3',
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要修改的搜索').select(function(){
        var name = input, cfg;
        try{ cfg = JSON.parse(getItem('javmenu_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
        var idx = -1;
        for(var k=0;k<cfg.items.length;k++) if(String(cfg.items[k].title||'') === String(name)){ idx = k; break; }
        if(idx < 0) return 'toast://未找到该项';
        var old = cfg.items[idx], text = String(old.title||'') + '@@' + String(old.rule||'') + '@@' + String(old.pic||'');
        return $(text, '显示名@@小程序名@@图片链接').input(function(i2){
          var a = String(input||'').split('@@');
          if(a.length < 3) return 'toast://格式不正确，应为：显示名@@小程序名@@图片链接';
          var o = { title: String(a[0]||'').trim(), rule: String(a[1]||'').trim(), pic: a.slice(2).join('@@').trim() };
          if(!o.title) return 'toast://显示名不能为空';
          var c2;
          try{ c2 = JSON.parse(getItem('javmenu_custom_search_v1', '')); }catch(e2){ c2 = { mode:'scroll_button', items:[] }; }
          if(!c2 || !Array.isArray(c2.items) || i2 < 0 || i2 >= c2.items.length) return 'toast://配置已变化，请重试';
          if(c2.items.some(function(x, ix){ return ix !== i2 && String(x.title||'') === o.title; })) return 'toast://显示名已存在';
          c2.items[i2] = o;
          setItem('javmenu_custom_search_v1', JSON.stringify(c2));
          refreshPage(false);
          return 'toast://修改成功';
        }, idx);
      })
    });
    d.push({
      title: '－ 删除', col_type: 'text_3',
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要删除的搜索').select(function(){
        var name = input;
        return $('确定删除 ' + name + '？').confirm(function(n2){
          var cfg;
          try{ cfg = JSON.parse(getItem('javmenu_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
          if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
          cfg.items = cfg.items.filter(function(x){ return String(x.title||'') !== String(n2); });
          setItem('javmenu_custom_search_v1', JSON.stringify(cfg));
          refreshPage(false);
          return 'toast://已删除';
        }, name);
      })
    });
    d.push({
      title: '↕ 排序', desc: '上移 / 下移 / 置顶 / 置底', col_type: 'text_2', extra: { lineVisible: false },
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要调整的搜索').select(function(){
        var name = input;
        return $(['上移','下移','置顶','置底'], 1, '调整 ' + name).select(function(n2){
          var op = input, cfg;
          try{ cfg = JSON.parse(getItem('javmenu_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
          if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
          var idx = -1;
          for(var k=0;k<cfg.items.length;k++) if(String(cfg.items[k].title||'') === String(n2)){ idx = k; break; }
          if(idx < 0) return 'toast://未找到该配置';
          var it = cfg.items.splice(idx, 1)[0], ni = idx;
          if(op === '上移') ni = Math.max(0, idx - 1);
          else if(op === '下移') ni = Math.min(cfg.items.length, idx + 1);
          else if(op === '置顶') ni = 0;
          else if(op === '置底') ni = cfg.items.length;
          cfg.items.splice(ni, 0, it);
          setItem('javmenu_custom_search_v1', JSON.stringify(cfg));
          refreshPage(false);
          return 'toast://排序已保存';
        }, name);
      })
    });
    d.push({
      title: '展示样式 · ' + c.mode, desc: '切换详情页自定义搜索按钮外观', col_type: 'text_2', extra: { lineVisible: false },
      url: $(['滚动按钮','普通按钮','四列小图标','四列圆形图标'], 1, '选择展示样式').select(function(){
        var names = ['滚动按钮','普通按钮','四列小图标','四列圆形图标'], vals = ['scroll_button','flex_button','icon_small_4','icon_round_small_4'], i = names.indexOf(input), cfg;
        try{ cfg = JSON.parse(getItem('javmenu_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!cfg || typeof cfg !== 'object') cfg = { mode:'scroll_button', items:[] };
        if(!Array.isArray(cfg.items)) cfg.items = [];
        cfg.mode = vals[i < 0 ? 0 : i];
        setItem('javmenu_custom_search_v1', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://样式已保存';
      })
    });
    d.push({
      title: '清空自定义搜索', col_type: 'text_center_1',
      url: $('确定清空全部自定义搜索？').confirm(function(){
        setItem('javmenu_custom_search_v1', '');
        refreshPage(false);
        return 'toast://已清空';
      })
    });
    setResult(d);
  }

  /* ============================================================================
   * REDESIGNED TIANKONG UI COMPONENTS (Emerald-Obsidian #0F172A / #059669)
   * ============================================================================ */
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#059669">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#059669">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#ECFDF5' : '', lineVisible: false }
    };
  }
  function emptyCard(title, desc){
    return { title: title || '暂无内容', desc: desc || '', col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } };
  }
  function stateRefresh(key, value){
    return $('#noLoading#').lazyRule(function(k, v){ putMyVar(k, v); refreshPage(false); return 'hiker://empty'; }, key, value);
  }
  function movieCard(m, layoutKey){
    var bits = [];
    if(m.code) bits.push(m.code);
    if(m.badges && m.badges.length) bits.push(m.badges.join('/'));
    var pic = m.img || (m.rawImg ? image(m.rawImg, m.href) : localIcon('logo'));
    return {
      title: m.title || m.code || '影片',
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: layoutCol(layoutKey || 'home', 'movie_2'),
      url: page('jmDetail', { u: m.href, code: m.code || '' }),
      extra: { lineVisible: false, pageTitle: m.code || m.title || '影片详情' }
    };
  }
  function renderMagnetRows(d, mags, limit){
    var max = (limit && limit > 0) ? Math.min(limit, mags.length) : mags.length;
    for(var i=0;i<max;i++){
      var m = mags[i], tags = [];
      if(m.sub) tags.push('中字');
      if(m.is4k) tags.push('4K');
      else if(m.hd) tags.push('高清');
      if(m.files) tags.push(m.files);
      var metaStr = [m.size, m.date].filter(Boolean).join(' · ');
      d.push({
        title: (tags.length ? ('‘‘’’<b><font color="#059669">[' + tags.join('·') + ']</font></b> ') : '') + (m.title || '磁力资源'),
        desc: (metaStr ? (metaStr + ' · ') : '') + '点击复制 · 长按调用 115 / 迅雷 / PikPak / 光鸭 / 123云盘',
        col_type: 'text_1',
        url: 'copy://' + m.link,
        extra: { lineVisible: true, longClick: magnetLongClicks(m.link) }
      });
    }
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '输入番号、片名、女优或关键词',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('javmenu_search_kw',w);return 'hiker://page/jmSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('javmenu_search_kw',w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : param('kw', getMyVar('javmenu_search_kw', '')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }

  /* ============================================================================
   * PAGES (17 Routes)
   * ============================================================================ */
  function home(){
    var d = [], p = currentPage(), chId = getMyVar('javmenu_home_ch', HOME_CHANNELS[0].id);
    setPageTitle('JavMenu');
    var ch = HOME_CHANNELS[0];
    for(var ci=0;ci<HOME_CHANNELS.length;ci++) if(HOME_CHANNELS[ci].id === chId){ ch = HOME_CHANNELS[ci]; break; }

    if(p === 1){
      d.push(searchBox(true));
      d.push({ title:'在线', pic_url:localIcon('online'),  col_type:'icon_5', url:page('jmCategories', {}), extra:{lineVisible:false} });
      d.push({ title:'榜单', pic_url:localIcon('rank'),    col_type:'icon_5', url:page('jmRankings', {}),   extra:{lineVisible:false} });
      d.push({ title:'女优', pic_url:localIcon('actress'), col_type:'icon_5', url:page('jmActresses', {}),  extra:{lineVisible:false} });
      d.push({ title:'筛选', pic_url:localIcon('filter'),  col_type:'icon_5', url:page('jmFilter', {}),     extra:{lineVisible:false} });
      d.push({ title:'我的', pic_url:localIcon('mine'),    col_type:'icon_5', url:page('jmMine', {}),       extra:{lineVisible:false} });
      for(var i=0;i<HOME_CHANNELS.length;i++) d.push(chip(HOME_CHANNELS[i].name, HOME_CHANNELS[i].id === ch.id, stateRefresh('javmenu_home_ch', HOME_CHANNELS[i].id), 'scroll_button'));
    }

    var target = listUrl(ch.path, p), html = fetchHtml(target), items = parseMovies(html, target);
    if(p === 1){
      var col = layoutCol('home', 'movie_2');
      d.push({
        title: '‘‘’’<b><font color="#059669">▍</font> ' + ch.name + '</b>',
        desc: '第 1 页 · ' + items.length + ' 部 · 视图[' + layoutLabel(col) + '] · 点击切换',
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(){ $.require('jm').cycleLayout('home'); refreshPage(false); return 'hiker://empty'; }),
        extra: { lineVisible: false }
      });
    }
    if(!items.length && p === 1) d.push(emptyCard('未解析到影片列表', '请检查网络或在设置中切换备用域名\n请求地址：' + target));
    else for(var j=0;j<items.length;j++) d.push(movieCard(items[j], 'home'));
    setResult(d);
  }

  function categories(){
    var d = [];
    setPageTitle('JavMenu · 分类大全');
    for(var gi=0;gi<CATEGORY_GROUPS.length;gi++){
      var g = CATEGORY_GROUPS[gi];
      d.push(section(g.group, g.items.length + ' 个官方专区'));
      for(var i=0;i<g.items.length;i++){
        var it = g.items[i];
        d.push({
          title: it.name,
          col_type: 'flex_button',
          url: it.kind === 'actresses' ? page('jmActresses', {}) : page('jmList', { u: abs(it.path, getBase()), name: it.name }),
          extra: { lineVisible: false, pageTitle: it.name }
        });
      }
    }
    setResult(d);
  }

  function list(){
    var d = [], p = currentPage(), url = safeDecode(param('u', '')), name = safeDecode(param('name', '影片列表'));
    if(!url){ setPageTitle('影片列表'); setResult([emptyCard('缺少列表地址')]); return; }
    var target = listUrl(url, p), html = fetchHtml(target), items = parseMovies(html, target);
    if(p === 1){ setPageTitle(name); d.push(section(name, '第 1 页 · ' + items.length + ' 部')); }
    if(!items.length && p === 1) d.push(emptyCard('该分类暂无影片', target));
    else for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'home'));
    setResult(d);
  }

  function filter(){
    var d = [], p = currentPage(), sec = getMyVar('javmenu_flt_sec', 'censored'), urlKey = 'javmenu_flt_url_' + sec;
    var rootMap = { censored:'/zh/censored/filter', uncensored:'/zh/uncensored/filter', western:'/zh/western/filter', fc2:'/zh/fc2/filter' };
    var root = abs(rootMap[sec] || '/zh/censored/filter', getBase());
    var cur = getMyVar(urlKey, root) || root;
    var target = listUrl(cur, p), html = fetchHtml(target);
    if(p === 1){
      setPageTitle('JavMenu · 高级筛选');
      var secs = [['有码','censored'],['无码','uncensored'],['欧美','western'],['FC2','fc2']];
      for(var si=0;si<secs.length;si++) d.push(chip(secs[si][0], sec === secs[si][1], stateRefresh('javmenu_flt_sec', secs[si][1]), 'scroll_button'));
      d.push(chip('🔄 重置', false, stateRefresh(urlKey, root), 'scroll_button'));
      var groups = parseFilterGroups(html, target);
      for(var gi=0;gi<groups.length;gi++){
        var grp = groups[gi];
        d.push(section(grp.title, grp.items.length + ' 项'));
        for(var ii=0;ii<Math.min(grp.items.length, 36);ii++){
          var it = grp.items[ii];
          d.push(chip(it.text, it.href === cur, stateRefresh(urlKey, it.href), grp.items.length > 8 ? 'flex_button' : 'scroll_button'));
        }
      }
      d.push(section('筛选结果', '下拉加载下一页'));
    }
    var items = parseMovies(html, target);
    if(!items.length && p === 1) d.push(emptyCard('当前筛选暂无结果', target));
    else for(var j=0;j<items.length;j++) d.push(movieCard(items[j], 'home'));
    setResult(d);
  }

  function rankings(){
    var d = [], p = currentPage(), modes = [
      { id:'day',   name:'日榜', path:'/zh/rank/censored/day' },
      { id:'week',  name:'周榜', path:'/zh/rank/censored/week' },
      { id:'month', name:'月榜', path:'/zh/rank/censored/month' }
    ];
    var cur = getMyVar('javmenu_rank_id', 'day'), mode = modes[0];
    for(var i=0;i<modes.length;i++) if(modes[i].id === cur){ mode = modes[i]; break; }
    if(p === 1){
      setPageTitle('JavMenu · 热门排行榜');
      for(var mi=0;mi<modes.length;mi++) d.push(chip(modes[mi].name, modes[mi].id === mode.id, stateRefresh('javmenu_rank_id', modes[mi].id), 'scroll_button'));
      d.push({ title: '👩 查看女优排行榜 →', col_type: 'scroll_button', url: page('jmActresses', {}) });
      d.push(section('热门影片 · ' + mode.name, '下拉翻页'));
    }
    var target = listUrl(mode.path, p), html = fetchHtml(target), items = parseMovies(html, target);
    for(var j=0;j<items.length;j++){
      items[j].title = '#' + (((p - 1) * 20) + j + 1) + '  ' + items[j].title;
      d.push(movieCard(items[j], 'rankings'));
    }
    if(!items.length && p === 1) d.push(emptyCard('排行榜暂无数据', target));
    setResult(d);
  }

  function actresses(){
    var d = [], p = currentPage(), tabs = [
      { id:'rank',       name:'女优总榜', path:'/zh/rank/censored/actress' },
      { id:'censored',   name:'有码女优', path:'/zh/censored/actor' },
      { id:'uncensored', name:'无码女优', path:'/zh/uncensored/actor' },
      { id:'western',    name:'欧美女优', path:'/zh/western/actor' }
    ];
    var cur = getMyVar('javmenu_act_tab', 'rank'), active = tabs[0];
    for(var i=0;i<tabs.length;i++) if(tabs[i].id === cur){ active = tabs[i]; break; }
    if(p === 1){
      setPageTitle('JavMenu · 女优库');
      for(var ti=0;ti<tabs.length;ti++) d.push(chip(tabs[ti].name, tabs[ti].id === active.id, stateRefresh('javmenu_act_tab', tabs[ti].id), 'scroll_button'));
      d.push(section(active.name, '点击头像进入作品主页'));
    }
    var target = listUrl(active.path, p), html = fetchHtml(target), people = parseActresses(html, target), pic = localIcon('actress');
    for(var pi=0;pi<people.length;pi++){
      var x = people[pi];
      d.push({
        title: x.name,
        pic_url: x.img || pic,
        img: x.img || pic,
        col_type: layoutCol('actresses', 'movie_3'),
        url: page('jmActor', { u: x.href, name: x.name, img: x.rawImg || '' }),
        extra: { lineVisible: false, pageTitle: x.name }
      });
    }
    if(!people.length && p === 1) d.push(emptyCard('暂未解析到女优列表', target));
    setResult(d);
  }

  function actor(){
    var d = [], p = currentPage(), url = safeDecode(param('u', '')), name = safeDecode(param('name', '女优作品')), fbImg = safeDecode(param('img', ''));
    if(!url){ setPageTitle('女优作品'); setResult([emptyCard('缺少人物链接')]); return; }
    var target = listUrl(url, p), html = fetchHtml(target), items = parseMovies(html, target);
    if(p === 1){
      var h1M = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
      var realName = strip(h1M ? h1M[1] : '') || name;
      setPageTitle(realName);
      var av = fbImg ? image(fbImg, url) : localIcon('actress');
      var fav = isFav('people', url);
      d.push({
        title: '‘‘’’<b>' + realName + '</b>',
        desc: '第 1 页 · ' + items.length + ' 部作品',
        pic_url: av, img: av, col_type: 'icon_1_left_pic', url: 'hiker://empty', extra: { lineVisible: false }
      });
      d.push({
        title: fav ? '★ 已收藏女优' : '☆ 收藏女优',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(item){
          var ok = $.require('jm').toggleFav('people', item);
          refreshPage(false);
          return 'toast://' + (ok ? '已收藏女优' : '已取消收藏女优');
        }, { key: url, href: url, name: realName, rawImg: fbImg, img: av })
      });
      d.push({
        title: '视图 · ' + layoutLabel(layoutCol('actor', 'movie_2')),
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(){ $.require('jm').cycleLayout('actor'); refreshPage(false); return 'hiker://empty'; })
      });
    }
    if(!items.length && p === 1) d.push(emptyCard('暂未收录作品', target));
    else for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'actor'));
    setResult(d);
  }

  function search(){
    var d = [], p = currentPage();
    var kw = param('kw', getMyVar('javmenu_search_kw', ''));
    try{ if(typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) kw = s(MY_KEYWORD); }catch(e){}
    kw = trim(kw);
    if(kw) putMyVar('javmenu_search_kw', kw);
    setPageTitle(kw ? ('搜索 · ' + kw) : 'JavMenu · 搜索');

    if(p === 1){
      d.push(searchBox(false));
      d.push({ title: '⚙ 自定义搜索设置', col_type: 'scroll_button', url: page('jmCustomSearchSettings', {}), extra: { lineVisible: false } });
    }
    if(!kw){
      if(p === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#059669">▍</font> 最近搜索</b>', desc: '点击清空', col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('jm').clearSearchHistory(); refreshPage(false); return 'toast://已清空搜索历史'; }),
            extra: { lineVisible: false }
          });
          for(var hi=0;hi<hs.length;hi++) d.push(chip(hs[hi], false, stateRefresh('javmenu_search_kw', hs[hi]), 'flex_button'));
        }
        d.push(emptyCard('支持番号 / 标题 / 女优直搜 + 自定义聚搜', '输入关键词立即检索，亦可添加自定义规则快速联动检索'));
      }
      setResult(d); return;
    }

    if(p === 1){
      pushSearchHistory(kw);
      customSearchSection(d, kw, { showHeader: true });
      d.push(section('JavMenu 搜索结果', kw));
    }
    var target = abs('/zh/search?wd=' + encodeURIComponent(kw) + (p > 1 ? ('&page=' + p) : ''), getBase());
    var html = fetchHtml(target), items = parseMovies(html, target);
    if(!items.length && p === 1) d.push(emptyCard('未找到相关影片', '可点击上方自定义搜索跳转其它小程序检索'));
    else for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'search'));
    setResult(d);
  }

  function fetchDetail(codeOrUrl){
    var target = /^https?:\/\//i.test(s(codeOrUrl)) ? s(codeOrUrl) : abs('/zh/' + encodeURIComponent(codeOrUrl), getBase());
    var html = fetchHtml(target);
    return parseDetail(html, codeFromHref(target), target);
  }

  function detail(){
    var d = [], rawU = safeDecode(param('u', '')), rawCode = trim(param('code', ''));
    var target = rawU || (rawCode ? abs('/zh/' + encodeURIComponent(rawCode), getBase()) : '');
    if(!target){ setPageTitle('JavMenu 详情'); setResult([emptyCard('缺少影片地址')]); return; }

    var x = fetchDetail(target), code = x.code || rawCode.toUpperCase();
    var metaBits = [code, x.date, x.duration].filter(Boolean);
    setPageTitle(code || x.title || '影片详情');
    touchHistory({ key: code || x.url, code: code, href: x.url, title: x.title, rawImg: x.cover, img: x.img, badges: x.players.length ? ['在线看'] : [] });

    var fav = isFav('videos', code || x.url);
    d.push({
      title: x.title || code || '影片详情',
      desc: metaBits.join(' · '),
      pic_url: x.img || localIcon('logo'),
      img: x.img || localIcon('logo'),
      url: x.img || 'hiker://empty',
      col_type: 'movie_1_vertical_pic_blur',
      extra: { gradient: true, lineVisible: false }
    });

    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_4',
      url: $('#noLoading#').lazyRule(function(item){
        var ok = $.require('jm').toggleFav('videos', item);
        refreshPage(false);
        return 'toast://' + (ok ? '已加入本地收藏' : '已取消收藏');
      }, { key: code || x.url, code: code, href: x.url, title: x.title, rawImg: x.cover, img: x.img })
    });
    d.push({
      title: '▶ 更多播放',
      col_type: 'text_4',
      url: page('jmMorePlay', { u: x.url, code: code, title: x.title || '' }),
      extra: { jm_code: code, jm_url: x.url, jm_title: x.title || '' }
    });
    d.push({
      title: '🧲 磁力(' + x.magnets.length + ')',
      col_type: 'text_4',
      url: page('jmMagnets', { u: x.url, code: code })
    });
    d.push({
      title: '🖼 剧照(' + x.samples.length + ')',
      col_type: 'text_4',
      url: x.samples.length ? ('pics://' + x.samples.map(function(u){ return image(u, x.url); }).join('&&')) : page('jmPreview', { u: x.url })
    });

    /* 1. Native Multi-Line HLS Playback (JavMenu direct m3u8 lines) */
    if(x.players && x.players.length){
      d.push(section('原站在线播放', '共 ' + x.players.length + ' 条直连 HLS · 免嗅探秒播'));
      var refRoot = origin(x.url) + '/';
      for(var pi=0;pi<x.players.length;pi++){
        var pl = x.players[pi];
        var playUrl = pl.url + ';{Referer@' + refRoot + '&&User-Agent@' + UA + '}#isVideo=true#';
        d.push({
          title: '‘‘’’<b><font color="#059669">▶ ' + (pl.name || ('线路 ' + (pi + 1))) + '</font></b>',
          col_type: x.players.length > 1 ? 'flex_button' : 'text_center_1',
          url: playUrl,
          extra: { backgroundColor: '#ECFDF5', lineVisible: false }
        });
      }
    }else{
      d.push(emptyCard('原站暂无直连 HLS', '可通过下方「第三方聚合播放」或长按磁链调用云盘播放'));
    }

    /* 2. Shared JAV 聚合播放引擎 */
    if(code){
      renderPlaybackSection(d, code, { showHeader: true, col_type: 'icon_5' });
    }

    /* 3. JavDB v3 Custom Search */
    customSearchSection(d, code || x.title, { showHeader: true });

    /* 4. Archive Metadata, Actresses & Genres */
    d.push(section('影片信息', metaBits.join(' · ') || '点击番号复制'));
    if(code) d.push({ title: '番号 · ' + code, col_type: 'scroll_button', url: 'copy://' + code, extra: { backgroundColor: '#ECFDF5', lineVisible: false } });
    if(x.date) d.push({ title: '日期 · ' + x.date, col_type: 'scroll_button', url: 'hiker://empty', extra: { lineVisible: false } });
    if(x.people && x.people.length){
      d.push(section('出演女优', x.people.length + ' 位 · 点击查看作品库'));
      for(var ai=0;ai<x.people.length;ai++){
        d.push({ title: x.people[ai].name, col_type: 'flex_button', url: page('jmActor', { u: x.people[ai].href, name: x.people[ai].name }), extra: { lineVisible: false } });
      }
    }
    if(x.tags && x.tags.length){
      d.push(section('分类与标签', x.tags.length + ' 项'));
      for(var ti=0;ti<x.tags.length;ti++){
        d.push({ title: x.tags[ti].name, col_type: 'flex_button', url: page('jmList', { u: x.tags[ti].href, name: x.tags[ti].name }), extra: { lineVisible: false } });
      }
    }
    if(x.desc) d.push({ title: x.desc, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });

    /* 5. Magnets Preview with Cloud-Drive LongClick */
    d.push(section('磁力链接预览', x.magnets.length ? ('共 ' + x.magnets.length + ' 条 · 长按调用云盘播放') : '当前尚未收录磁力'));
    if(x.magnets.length){
      renderMagnetRows(d, x.magnets, 5);
      if(x.magnets.length > 5){
        d.push({ title: '‘‘’’<b><font color="#059669">查看全部 ' + x.magnets.length + ' 条磁力（支持中字/4K/高清筛选）→</font></b>', col_type: 'text_center_1', url: page('jmMagnets', { u: x.url, code: code }), extra: { backgroundColor: '#ECFDF5', lineVisible: false } });
      }
    }

    /* 6. Gallery Preview Strip */
    if(x.samples && x.samples.length){
      var fullPics = 'pics://' + x.samples.map(function(u){ return image(u, x.url); }).join('&&');
      d.push({
        title: '‘‘’’<b><font color="#059669">▍</font> 预览剧照</b>',
        desc: '共 ' + x.samples.length + ' 张 · 点此全屏连看 →',
        col_type: 'text_1', url: fullPics, extra: { lineVisible: false }
      });
      for(var si=0;si<Math.min(6, x.samples.length);si++){
        var iu = image(x.samples[si], x.url);
        d.push({ title: '剧照 ' + (si + 1), pic_url: iu, img: iu, col_type: 'pic_3', url: fullPics, extra: { lineVisible: false } });
      }
    }

    /* 7. Related Recommendations */
    if(x.related && x.related.length){
      d.push(section('猜你喜欢', x.related.length + ' 部相关作品'));
      for(var ri=0;ri<x.related.length;ri++) d.push(movieCard(x.related[ri], 'home'));
    }
    setResult(d);
  }

  function morePlay(){
    var d = [], code = trim(param('code', param('jm_code', ''))).toUpperCase();
    var url = safeDecode(param('u', param('jm_url', '')));
    var title = safeDecode(param('title', param('jm_title', '')));
    setPageTitle('播放中心 · ' + (code || title || 'JavMenu'));
    if(code){
      d.push({ title: '播放中心 · ' + code, desc: '点击复制番号', col_type: 'text_1', url: 'copy://' + code, extra: { lineVisible: false } });
      renderPlaybackSection(d, code, { showHeader: true, col_type: 'icon_5' });
    }else{
      d.push(emptyCard('缺少番号', '无法匹配第三方聚合播放源'));
    }
    if(url) d.push({ title: '返回影片详情与原站磁力', col_type: 'text_1', url: page('jmDetail', { u: url, code: code }), extra: { lineVisible: false } });
    customSearchSection(d, code || title, { showHeader: true });
    d.push({ title: '自定义搜索设置', desc: '管理第三方规则搜索与图标', col_type: 'text_1', url: page('jmCustomSearchSettings', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function magnets(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('磁力列表'); setResult([emptyCard('缺少影片地址')]); return; }
    var x = fetchDetail(url), flt = s(getMyVar('javmenu_mag_flt', 'all') || 'all'), sortMode = s(getMyVar('javmenu_mag_sort', 'default') || 'default');
    setPageTitle('磁力 · ' + (x.code || '列表'));
    var all = x.magnets || [], cSub = 0, c4k = 0, cHd = 0;
    for(var i=0;i<all.length;i++){
      if(all[i].sub) cSub++;
      if(all[i].is4k) c4k++;
      if(all[i].hd) cHd++;
    }
    d.push(section('磁力筛选 · 共 ' + all.length + ' 条', '长按任意磁链直接调用 115 / 迅雷 / PikPak / 光鸭 / 123云盘'));
    var flts = [['all','全部 ('+all.length+')'],['sub','中字 ('+cSub+')'],['hd','高清 ('+cHd+')'],['4k','4K ('+c4k+')']];
    for(var fi=0;fi<flts.length;fi++) d.push(chip(flts[fi][1], flt === flts[fi][0], stateRefresh('javmenu_mag_flt', flts[fi][0]), 'scroll_button'));
    d.push(chip(sortMode==='size'?'按大小↓✓':'按大小排序', sortMode==='size', stateRefresh('javmenu_mag_sort', sortMode==='size'?'default':'size'), 'scroll_button'));

    var shown = all.filter(function(m){
      if(flt === 'sub') return !!m.sub;
      if(flt === 'hd') return !!m.hd;
      if(flt === '4k') return !!m.is4k;
      return true;
    }).slice();
    if(sortMode === 'size') shown.sort(function(a, b){ return (b.bytes || 0) - (a.bytes || 0); });
    if(!shown.length) d.push(emptyCard('当前筛选条件下暂无磁力'));
    else renderMagnetRows(d, shown, 0);
    setResult(d);
  }

  function preview(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('剧照预览'); setResult([emptyCard('缺少影片地址')]); return; }
    var x = fetchDetail(url);
    setPageTitle('剧照 · ' + (x.code || '预览'));
    d.push(section('预览剧照', x.samples.length + ' 张 · 点击图片可左右全屏滑看'));
    if(!x.samples.length){ d.push(emptyCard('暂无预览图集')); setResult(d); return; }
    var gallery = 'pics://' + x.samples.map(function(u){ return image(u, x.url); }).join('&&');
    for(var i=0;i<x.samples.length;i++){
      var iu = image(x.samples[i], x.url);
      d.push({ title: (x.code || '剧照') + ' · ' + (i + 1) + '/' + x.samples.length, pic_url: iu, img: iu, url: gallery, col_type: 'pic_1_full', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = s(getMyVar('javmenu_mine_tab', 'videos') || 'videos');
    setPageTitle('JavMenu · 我的');
    loadSharedPlayback(false);
    d.push({
      title: '‘‘’’<b>JavMenu · 翠影重写版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 播放引擎：' + (_playSource.indexOf('shared:') === 0 ? _playSource : '内置 10 源兜底'),
      pic_url: localIcon('logo'), img: localIcon('logo'), col_type: 'icon_1_left_pic', url: page('jmSettings', {}), extra: { lineVisible: false }
    });
    d.push({ title:'自定义搜索', pic_url:localIcon('search'),   col_type:'icon_4', url:page('jmCustomSearchSettings', {}), extra:{lineVisible:false} });
    d.push({ title:'分类大全',   pic_url:localIcon('online'),   col_type:'icon_4', url:page('jmCategories', {}),           extra:{lineVisible:false} });
    d.push({ title:'高级筛选',   pic_url:localIcon('filter'),   col_type:'icon_4', url:page('jmFilter', {}),               extra:{lineVisible:false} });
    d.push({ title:'设置',       pic_url:localIcon('settings'), col_type:'icon_4', url:page('jmSettings', {}),             extra:{lineVisible:false} });

    var vids = loadFav('videos'), people = loadFav('people'), hist = historyList();
    d.push(chip('影片收藏 (' + vids.length + ')', tab==='videos',  stateRefresh('javmenu_mine_tab', 'videos'),  'text_3'));
    d.push(chip('女优收藏 (' + people.length + ')', tab==='people', stateRefresh('javmenu_mine_tab', 'people'),  'text_3'));
    d.push(chip('浏览历史 (' + hist.length + ')', tab==='history', stateRefresh('javmenu_mine_tab', 'history'), 'text_3'));

    if(tab === 'people'){
      if(!people.length) d.push(emptyCard('还没有收藏女优', '进入任意女优主页点击「☆ 收藏女优」'));
      else for(var pi=0;pi<people.length;pi++){
        var px = people[pi], av = px.img || localIcon('actress');
        d.push({ title: px.name || '女优', pic_url: av, img: av, col_type: 'movie_3', url: page('jmActor', { u: px.href || px.key, name: px.name || '女优', img: px.rawImg || '' }), extra: { lineVisible: false, pageTitle: px.name || '女优' } });
      }
    }else if(tab === 'history'){
      if(!hist.length) d.push(emptyCard('暂无浏览历史', '打开任意影片详情后会自动记录'));
      else for(var hi=0;hi<hist.length;hi++) d.push(movieCard(hist[hi], 'home'));
    }else{
      if(!vids.length) d.push(emptyCard('还没有收藏影片', '在影片详情页点击「☆ 收藏」即可保存到本地'));
      else for(var vi=0;vi<vids.length;vi++) d.push(movieCard(vids[vi], 'home'));
    }
    setResult(d);
  }

  function settings(){
    var d = [], base = getBase();
    loadSharedPlayback(false);
    setPageTitle('JavMenu · 设置');
    d.push(section('增强功能配置', 'JavDB v3 同款能力已原生合入'));
    d.push({
      title: '🔍 自定义搜索配置',
      desc: '已配置 ' + customSearchConfig().items.length + ' 项（格式：显示名@@小程序名@@图片链接）',
      col_type: 'text_1', url: page('jmCustomSearchSettings', {})
    });
    d.push({
      title: '▶ JAV 聚合播放引擎状态：' + (_playSource.indexOf('shared:') === 0 ? _playSource : '内置 10 源兜底'),
      desc: '共享路径：' + SHARED_PB_PATH + '\n在规则仓库更新「JAV 聚合播放引擎」后自动生效，免升级 JavMenu',
      col_type: 'long_text', url: 'hiker://empty'
    });

    d.push(section('站点与排版设置', '当前主站：' + base));
    d.push({
      title: '首页卡片视图：' + layoutLabel(layoutCol('home', 'movie_2')),
      desc: '点击循环切换双列 / 三列 / 左图列表',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){ $.require('jm').cycleLayout('home'); refreshPage(false); return 'hiker://empty'; })
    });
    d.push({
      title: '切换备用域名（当前：' + base + '）',
      desc: '点击在 javmenu.com 与 javmenu.org 间一键切换，或手动输入镜像',
      col_type: 'input',
      url: "var u=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(u))return 'toast://请输入 https:// 开头的域名';setItem('javmenu_base_v1',u);refreshPage(false);return 'toast://已切换站点为 '+u;",
      extra: { defaultValue: base, titleVisible: true }
    });
    d.push({
      title: '快速切换 javmenu.com / javmenu.org',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var cur = getItem('javmenu_base_v1', 'https://javmenu.com');
        var nxt = cur.indexOf('javmenu.org') >= 0 ? 'https://javmenu.com' : 'https://javmenu.org';
        setItem('javmenu_base_v1', nxt); refreshPage(false); return 'toast://已切换至 ' + nxt;
      })
    });

    d.push(section('本地数据维护', '保留全部原版收藏文件路径 hiker://files/rules/JavMenu/'));
    d.push({ title: '清空搜索历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('jm').clearSearchHistory(); return 'toast://搜索历史已清空'; }) });
    d.push({ title: '清空浏览历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('jm').clearHistory(); return 'toast://浏览历史已清空'; }) });

    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title: '程序目录：' + CORE_PATH, desc: '零 GitHub 运行期依赖 · 原地升级安全保留收藏与设置', col_type: 'long_text', url: 'hiker://empty' });
    d.push({ title: '本地程序安装 / 修复', desc: '重新校验并安装最新 main.js', col_type: 'text_1', url: 'hiker://page/ruleRepoUpdate?rule=&simple=true' });
    setResult(d);
  }

  /* Compatibility Router for legacy bookmarks using hiker://page/javmenuPage?jm_view=... */
  function pageRouter(){
    var v = s(param('jm_view', 'home')).toLowerCase();
    if(v === 'detail') return detail();
    if(v === 'moreplay') return morePlay();
    if(v === 'magnets') return magnets();
    if(v === 'preview') return preview();
    if(v === 'list') return list();
    if(v === 'categories') return categories();
    if(v === 'filter') return filter();
    if(v === 'actresses') return actresses();
    if(v === 'actor') return actor();
    if(v === 'rankings') return rankings();
    if(v === 'search') return search();
    if(v === 'mine' || v === 'favorites') return mine();
    if(v === 'settings') return settings();
    return home();
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    home: home,
    categories: categories,
    list: list,
    filter: filter,
    rankings: rankings,
    actresses: actresses,
    actor: actor,
    search: search,
    detail: detail,
    morePlay: morePlay,
    magnets: magnets,
    preview: preview,
    mine: mine,
    settings: settings,
    customSearchSettings: customSearchSettings,
    pageRouter: pageRouter,
    cycleLayout: cycleLayout,
    toggleFav: toggleFav,
    clearSearchHistory: clearSearchHistory,
    clearHistory: function(){ writeJson(HISTORY_PATH, []); },
    parseMovies: parseMovies,
    parseDetail: parseDetail,
    parseActresses: parseActresses,
    parseFilterGroups: parseFilterGroups,
    loadSharedPlayback: loadSharedPlayback,
    magnetLongClicks: magnetLongClicks,
    customSearchConfig: customSearchConfig,
    customSearchSection: customSearchSection,
    badImage: badImage,
    statusPage: settings
  };
})();
return JavMenuV1;

})()
