// 每日大赛 · 海阔视界本地核心
(function(){
 var base='https://basket.fbosjtux.cc',empty='hiker://empty',ns='mrds.',color='#C34224';
 var ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36';
 var icons={"grid":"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","rank":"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","trophy":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAALVUlEQVR4nO2daXAUxxXHp3Ji574vn4ARwkaAkY29SCJ24q3yJ1c5qVQq31KVSsWJY3AOxzntRDYghA4kJCRWyKCDw3aI480XhwCWZHFYK4lLsOhAF7qP1WglrY5ddaqH6UdPz+xqd+nW7Jrpqv+nLdVqfv/e7jevjycF3vq+ROR/83uguSNPKpo9/ARo5tB3QdMHN4F8lWmgqYpU0GR5CmiibKMi7wEbaHz/4yD5jcdAY6UbQJ59j4JGSx4BjTiSFQ3vXQ8aKn4YNFi0DjSwZy2ov3ANqK8gCdS7e7WinvyHQNfzHgR171oF6spNBHXmrAR1ZCeA2rNWKLq28wFQW+ZyUOuOZYos+CbCBwMs+ObAb8lYKvGEb5+qSE2fLE9xTpanuCfLU+SJso2BibKNyHvABhrf/zhIfuMx0FjpBpBn36Og0ZJHQCOOZEXDe9eDhoofBg0WrQMN7FkL6i9cA+orSAL17l6tqCf/IdD1vAdB3btWYQW6d62Su3IT3V25ic6u3MT0zpyVdh7wNQZECd82VZHqmKpIlacqUtFkeQoIg/8IwFfUlZsI6sxZSSR3ZCc4OrITbNHCBwOigG/zVaY5MXSi2ww+6shOALVnrXC2Z62wRQq/efv9UjTwc3yVaciCD/AVXdv5AFZOJPDBgDDhJ/kq01wW/KDwFbVlLne1ZS5PCge+YkCY8O2+yjTZgr8gfCK5dccy+0Lwr267TwoXfsCCHzZ81LpjGVYAmxAKPhiwwLBj9fzI4StqyVgqt2QsTQoGXzFggQnXGvOjh0/kCgbfvfVeyYp2xMJHzdvvx8oxgg8GBInzLfh84Cu6uu0+Gwv/yuv3SMHecK2XLL7wsZwsfI0BTHrBgs8XviL31nttNHwwgEmsOSz4QuBjOWj4l1+7WzLKat6OibXFgI+uvH6PTMPXGECllC34YuAT2Ql8MIBaTEm34AuFjy6/dnc6gd+UfpfErmQ5LfhC4WM5CXyNAeoSotuCLxQ+lpvABwOoNVzZgi8UPmpKv0sm8C/94zsSu4D+UVjDjWX4WAECX2OAuntBCPyp+mI06aJVBJqoI9oD8n5IqxA0fpZWAUg+Q2u3orHTtPJBnlO08kCjtbR2KRIAXxGBDwZQW0eE9Px4bYLggwEX//5tid23I2TYidcmCD4i8MEAatOUkDE/Xpsg+IjAVwxgdqxxhz/65g/N5hh16yyxi4APBlx49VsSu12Qe7QzN3hZ92B+b9/NSbe+xPDh52cmuE24gZkJw+/wnCmECXdO7tF9Pt13UQR8ROCDAdReTa7wJxv26R5q6vI/0UBxshJiDpZuQigwZwhn5D/Pcws1B/71C2OTA3OoPT/5RrSzMwHJ5w/r/49TBbzhIwJfMYDZKMsN/vCBJ/AT6uFTcf746VxDMN7G/dzj/LE6fWfAbbgqQxPtyOcYE+b9qDV3HU/4YMD5V74psbuUub1keWt3aJ4DDzuk5xPNDl3R98qZCdRbvIH7S1ZH3lrDoWi6v0kT7bRkrtANRwPHXuUJHxH4YAC1RZzbG+5MZ422V5/O1cAfLH/auPc37Bf2hjtWZzzfdBRt0kQ7Qye3az6faD3OEz4i8M/97RsSuz+fW3ohMDGg/akf/oEmveD578uGMIbe+omw9ML1CuOIrO/dLZpop6PErvl8bryPJ3xE4GsMUA9GcMvtsON/f9F6TW7H63LoQODhR3RuJzDj1X0vnmjpaKc5Yznzj/l5wkcEPhhAnUzhllgzMoBOrE25nToQM/0XhCfWpnvP675XvnRUG2oGMYATfDCg8a9fl9hjQdyymuwQNHToWU1W03fthA6Er71aeFZzsu2k7nu9zcc0oWa74ynN53gI4ggfEfgaA9TzWNxSytMd1ZqHGD+Vo0kpGxtQJTylvJABeLIdPLFN+3nLcZ7wEYEPBlAH4rjl88drMjQP4R/vRX2F6yCfP+V+VwcCD0Gi8/m+3nO675UvHgX4V7cvQ7NMGNr/3is84YMBDX/5msSeRuS2mDJQmqabByab3oYXrPG6vToQeBIWvZhiOAnX7oY439N4iPmn/OhqVhJP+IjA1xigHgPlupJlFOkoJhSsRaPvvaT7DLeBIz8WBr+r7FnD7+z99wtKz9fBx3PXB/m84SMCHwygzuFyX0acHWzSPRQejuTaLEMY4/WlwpYRR8/qOwRueMxnhx3cfL0XRMAHA+r//FWJPQTNfQ13sPIZ5GciolANpwu6C5K5w2/NXm04/ARrOPJpLXpSBHxE4GsMUE+gC1lAH6h8Bs0O6H8JwZrsKuW+gB6s9xs13PMFwkcEPhhAHf8XuntBmXjn/WFBGHznOW7we97+WXjk5/2ixnwaPhjg+tNXJPbuBeFbR3r2bkSeqq3I1/4+8nv7gxqCh6LeQz+6Zfh44g069Mz7laEGx/k41BQQ7RjBRwQ+GEBdfLH4+3byVqO5sa6gJuDFlFvp+cHgz3o6kXvbUt5vuOHARwS+YgBz64gpm6YG3zFesSINL6bgfH4kE+5CY373kZ+aBR8MqPvjlyX2yhfTdqx5anaGBIZ/DTifj1PKoeJ8DH6haAeHnSbCRwQ+GEDdt2PqdsGxs0Uhwd00w6tkNXFeBwunF8INMYdr882Gjwh8xQDmsiPT92qOVmeGBTKaFgM9H8MHAz58+UsSe9NUTGyU7T/6czTnMZ6Yo2l4wjV5zKfhIwIfDKCu+TIdPig7Udm3Mx9k20o4Df/tME60mRftGMFHBP7ZP3xRYu9Yiwn4dLSD9+3grSN490K4zdd/SRlumrPX8F7J4gEfEfgaA9TL7WIKPhvt4N0LeAF97NxBHfSxxoNKVrOtMIX3Ajpv+IjABwOo2wVjFj4d52PYbPM0VvLeOiIKPhhw5qUvSOzVjjEPP5QBcQIfEfgaA9Q7NWMeflADGirjBT4i8MEA6lLTmIeP125DGRAH8MGA07//vMTeKBvz8EMZECfwEYGvMUC9yjfm4WPh8T6UATEOHxH4YAB1l3LMw7+xcyG4AXEAHww49bvPSexF1jEPXzGgQW/AaENFvMBHBL7GAPUW8ZiHjyfahQyIcfiIwAcDqCvcTYWP33DxBMsKDzmKGm5KZ0B9haFG6svRiEsrk+GDAbW//azE3p9vas9frGYyfETggwFU8QJTh53FaibDRwS+YgBTOcLUMX+xDTAJPhjwwW8+I7FlO0ydcBfTABPhIwIfDKBqppj+hms04RLhSEdRBBMu0bCrDA3X3ZDJ8BGBrxjAFKyJmVAzjhJrkcIHA2pevFNiqwUFLPjC4QcIfDCAKtUkW/CFwseSCfzqLXdIbJ0stwVfKHxU8+KdbgJfY4BaoMxpwRcKH8tJ4IMBVIW4dAu+UPioessd6QR+1eYlEluez27BFwofy07gawygaiPKFnxh8GUaPhjAFKZ0WPCFwMdy0PDff+HTklFVUJsFXwh8VLV5iY2GrzGAqQrqtOBzh+9k4YMBBiVZbRZ8rvCh99PwT/76U1Koerg5Fnxu8HOM4GsMCFIP12XBv2X4rmDwwYAQxYiT1MKUFvzo4MtVm5ckBYN/4vlPSuFUgrarhSkt+JHBD1RtXmIPBR8MCKMStF0tTGnBD7/nLwhfMSCCMtxJamFKC/7CY37IYYfo+K8+IUVcA10tTGnBjzDaMYIPBkRSA12tCmpTayNa8G++ZBnG+aHgKwZEAZ8uyWpTy/PJtyF8Wc3t6NIL4cL/3y8/Lt0KfIkpTGlXi5Q51VJNslqwJt7hB9RlRLe6mJLOppSjhQ8GcIAv0eX56DpZdMEaunIEfYU7fZcyfakpfbsgfc0Xfd8OffEFfQKdPgpKn8miD0fQu5Tp7YL0vh16AZ1eyeIB/9hzH5Ms+CbC1xhgwV98+Fj/Bz7jiwlBOHECAAAAAElFTkSuQmCC","video":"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","mine":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/每日大赛/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
      if(path.charAt(0)!=='/')return '';
      var file=new Packages.java.io.File(path),bytes=Packages.android.util.Base64.decode(icons[k],0);
      if(!file.exists() || Number(file.length())!==bytes.length){
        file.getParentFile().mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      return 'file://'+path;
    }catch(ignore){return '';}
  }
 function cap(s,re){return (re.exec(s||'')||[])[1]||'';}
 function entities(s){
   return String(s||'').replace(/&amp;/gi,'&').replace(/&quot;|&#34;/gi,'"').replace(/&#0*39;|&apos;/gi,"'").replace(/&nbsp;|&#160;/gi,' ');
 }
 function clean(s){
   return entities(String(s||'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]+>/g,' '))
     .replace(/‘‘’’|““””|[<>]/g,'').replace(/\s+/g,' ').trim();
 }
 function attr(s,k){
   var m=new RegExp('(?:^|\\s)'+k+'\\s*=\\s*(["\\x27])([\\s\\S]*?)\\1','i').exec(s||'');
   return m?entities(m[2]):'';
 }
 function decode(s){try{return decodeURIComponent(s);}catch(e){return s;}}
 function excluded(s){
   return /未成年|幼女|小学生|初中|高中生|中学生|学生妹|校园学生|萝莉|幼齿|(?:^|\D)1[0-7]岁|偷拍|偷录|泄密|泄露|流出|迷奸|强奸|性侵|强暴|私密照|开盒|人肉搜索/.test(clean(s).replace(/\s/g,''));
 }
 function localPath(u){
   return String(u||'').replace(/^https:\/\/(?:basket\.(?:fbosjtux|ipjjfozo|xvuchkcfs)\.cc|www\.mrds66\.com)(?=\/)/i,'');
 }
 function post(id){if(!/^\d{1,12}$/.test(String(id)))throw Error('id');return '/archives/'+id+'/';}
 function segment(q){return encodeURIComponent(q).replace(/[.!'()*]/g,function(c){return '%'+c.charCodeAt(0).toString(16).toUpperCase();});}
 function listPath(path,page){
   if(path!=='/'&&!/^\/(?:category\/[\w-]+|(?:tag|search)\/(?:[\w~-]|%[a-f0-9]{2})+)\/$/i.test(path))throw Error('path');
   if(/\/category\/(?:xazd|fctg)\/|^\/(?:tag|search)\/(?:%2e){1,2}\/$/i.test(path)||excluded(decode(path)))throw Error('filter');
   return page===1?path:(path==='/'?'/page/':path)+page+'/';
 }
 function request(path,ref){
   var data=String(fetch(base+path,{timeout:12000,headers:{'User-Agent':ua,Referer:base+(ref||'/'),Accept:ref?'application/json':'text/html'}})||'');
   if(!data)throw Error('empty');
   return data;
 }
 function media(u,video){
   u=entities(u).trim();
   if(/^\/[^/]/.test(u))u=base+u;
   else if(/^\/\//.test(u))u='https:'+u;
   if(!/^https:\/\/[a-z0-9.-]+\/[^#;@{}<>"'\s\\]+$/i.test(u)||/&&|\/(?:usr|ads?|avatars?|icons?|common|emoji|banners?)\//i.test(u))return '';
   return (video?/\.(?:m3u8|mp4)(?:\?|$)/i:/\.(?:png|jpe?g|webp|avif)(?:\?|$)/i).test(u.split('?')[0])?u:'';
 }
 function imageOf(tag){
   var raw=attr(tag,'data-xkrkllgl')||attr(tag,'(?:[a-z]|data)-image-loader-url')||attr(tag,'data-original')||attr(tag,'data-src')||attr(tag,'src');
   return media(raw,false);
 }
 function channels(html){
   var list=[],seen={},m,re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig;
   while((m=re.exec(html))){
     var path=localPath(attr(m[1],'href')),title=clean(m[2]);
     if(!/^\/category\/[\w-]+\/$/.test(path)||seen[path]||!title||title.length>20||excluded(title))continue;
     if(/^\/category\/(?:xazd|fctg)\/$/.test(path))continue;
     seen[path]=true;list.push({title:title,path:path});
   }
   return list;
 }
 function articles(html){
   var list=[],seen={},m,re=/<article\b([^>]*)>([\s\S]*?)<\/article>/ig;
   while((m=re.exec(html))){
     if(!/schema\.org\/BlogPosting/i.test(attr(m[1],'itemtype')))continue;
     var body=m[2],path=localPath(attr(cap(body,/(<a\b[^>]*>)/i),'href')),id=cap(path,/^\/archives\/(\d{1,12})\/$/);
     var head=cap(body,/<h[1-4]\b[^>]*class=["'][^"']*post-card-title[^"']*["'][^>]*>([\s\S]*?)<\/h[1-4]>/i);
     var title=clean(head.split(/<div\b|<span\b[^>]*class=["']wrap/i)[0]);
     if(!id||seen[id]||!title||excluded(title)||/post-card-ads|data-event=["']ad_click/i.test(body))continue;
     var raw=cap(body,/(?:loadBannerDirect|loadImage)\s*\(\s*["']([^"']+)/i)||attr(body,'(?:[a-z]|data)-bg-loader-url');
     var img=media(raw,false)||imageOf(cap(body,/(<img\b[^>]*>)/i));
     var date=cap(body,/itemprop=["']datePublished["'][^>]+content=["'](\d{4}-\d\d-\d\d)/i)||cap(body,/itemprop=["']dateModified["'][^>]+content=["'](\d{4}-\d\d-\d\d)/i);
     var author=clean(cap(body,/<span\b[^>]+itemprop=["']author["'][^>]*>([\s\S]*?)<\/span>/i)).replace(/[·•]\s*$/,'').trim();
     seen[id]=1;list.push({id:id,title:title,img:img,date:date,author:author});
   }
   return list;
 }
 function parseDetail(html,id){
   var page=html.replace(/<!--[\s\S]*?-->/g,'');
   var title=clean(cap(page,/<h1\b[^>]*class=["'][^"']*post-title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i));
   var start=page.search(/<div\b[^>]*class=["']post-content(?:\s[^"']*)?["']/i);
   if(start<0||!title)throw Error('detail');
   var section=page.slice(start).split(/<div\b[^>]*(?:class=["'](?:post-near|content-tabs)|id=["']comments)|<\/article>/i)[0];
   var parts=section.split(/<div\b[^>]*class=["']tags["']/i),body=parts[0].replace(/<(script|style|table|aside)\b[^>]*>[\s\S]*?<\/\1>/ig,'').replace(/<div\b[^>]*class=["'][^"']*(?:article-ads|ad-item)[^"']*["'][^>]*>[\s\S]*?<\/div>/ig,'');
   var tags=[],videos=[],images=[],paragraphs=[],seen={};
   function unique(u){if(!u||seen[u])return false;seen[u]=true;return true;}
   (parts[1]||'').replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,function(_,attrs,label){
     var path=localPath(attr(attrs,'href')),name=clean(label);
     if(/^\/tag\/(?:[\w~-]|%[a-f0-9]{2})+\/$/i.test(path)&&name&&unique(path))tags.push({title:name,path:path});
     return _;
   });
   body.replace(/<(?:p|h[2-4])\b[^>]*>([\s\S]*?)<\/(?:p|h[2-4])>/ig,function(_,s){
     var txt=clean(s);
     if(txt&&!/<a\b|<video\b|data-config=/i.test(s)&&!/^(关键词|热门大赛|关键字)|https?:|永久地址|下载APP|点击进入|商务合作|官方交流群|回家的路/i.test(txt))paragraphs.push(txt);
     return _;
   });
   if(excluded(title+' '+paragraphs.join(' ')+' '+tags.map(function(x){return x.title;}).join(' ')))return {blocked:true};
   body.replace(/<img\b[^>]*>/ig,function(tag){
     var u=imageOf(tag);
     if(unique(u))images.push(u);
     return tag;
   });
   body.replace(/<(?:div|video|source)\b[^>]*>/ig,function(tag){
     var u='';
     if(/^<(?:video|source)\b/i.test(tag))u=attr(tag,'src');
     else if(/\bdplayer\b/i.test(attr(tag,'class'))){
       var vid=attr(tag,'data-video_id');
       if(vid&&vid.indexOf(String(id))!==0)return tag;
       try{var cfg=JSON.parse(attr(tag,'data-config'));u=cfg.video.url;}catch(ignore){}
     }
     u=media(u,true);if(unique(u))videos.push(u);
     return tag;
   });
   var near=[],nav=cap(page,/<div\b[^>]*class=["']post-near["'][^>]*>([\s\S]*?)<\/nav>/i);
   nav.replace(/<a\b[^>]*>/ig,function(tag){
     var n=cap(localPath(attr(tag,'href')),/^\/archives\/(\d{1,12})\/$/),name=clean(attr(tag,'title'));
     if(n&&n!==id&&name&&!excluded(name)&&unique(n))near.push({id:n,title:name});
     return tag;
   });
   return {title:title,paragraphs:paragraphs,tags:tags,images:images,videos:videos,near:near};
 }
 var suffix;
 function pic(u){
   u=media(u,false);if(!u)return '';
   if(suffix===undefined){
     suffix='';
     try{
       // pics:// 用双 & 分图，回调文本里也要避开这个分隔符。
       var rule=$().image(function(){
         var io=Packages.java.io,lang=Packages.java.lang,crypto=Packages.javax.crypto;
         function known(a){
           if(a.length<12)return false;
           function four(i){
             return ((a[i]&255)<<24|(a[i+1]&255)<<16|(a[i+2]&255)<<8|(a[i+3]&255))>>>0;
           }
           var h=four(0);
           if(h===0x52494646)return four(8)===0x57454250;
           return (h>>>8)===0xffd8ff||h===0x89504e47||(h>>>8)===0x474946||(h>>>16)===0x424d||four(4)===0x66747970;
         }
         try{
           var out=new io.ByteArrayOutputStream(),buf=lang.reflect.Array.newInstance(lang.Byte.TYPE,16384),n;
           while((n=Number(input.read(buf)))>0){
             if(out.size()+n>10485760)throw Error('图片过大');
             out.write(buf,0,n);
           }
           var bytes=out.toByteArray();
           if(!bytes.length||bytes.length%16!==0||known(bytes))return new io.ByteArrayInputStream(bytes);
           var cipher=crypto.Cipher.getInstance('AES/CBC/NoPadding');
           var key=new crypto.spec.SecretKeySpec(new lang.String('f5d965df75336270').getBytes('UTF-8'),'AES');
           var iv=new crypto.spec.IvParameterSpec(new lang.String('97b60394abc2fbe1').getBytes('UTF-8'));
           cipher.init(crypto.Cipher.DECRYPT_MODE,key,iv);
           var decoded=cipher.doFinal(bytes);
           return new io.ByteArrayInputStream(known(decoded)?decoded:bytes);
         }finally{input.close();}
       });
       suffix=String(rule);
     }catch(ignore){}
   }
   return u+'@Referer='+base+'/'+suffix;
 }
 function array(s){try{var a=JSON.parse(s);return Array.isArray(a)?a:[];}catch(e){return [];}}
 function read(k){return array(getItem(ns+k,'[]')).filter(function(x){return x&&x.title&&/^\d{1,12}$/.test(x.id)&&!excluded(x.title);});}
 function remember(k,item){
   var a=read(k),rest=a.filter(function(x){return x.id!==item.id;});
   if(k==='history'||a.length===rest.length)rest.unshift(item);
   setItem(ns+k,JSON.stringify(k==='history'?rest.slice(0,120):rest));
 }
 function record(){return getItem(ns+'record','1')==='1';}
 function lazy(k,data){return $(empty+'#noLoading#').lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(data||{}));}
 function link(state){
   state.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
   return $(empty+'?id='+state.slot+(state.kind==='detail'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(state));
 }
 function change(slot,s){return lazy('switch',{slot:slot,state:s});}
 function act(k,x){
   if(k==='accept')setItem(ns+'adult','1');
   else if(getItem(ns+'adult','')!=='1')return empty;
   else if(k==='play'){
     try{
       var path=post(x.id),info=parseDetail(request(path),x.id);
       var url=!info.blocked&&info.videos[x.index];
       if(url)return url+';{Referer@'+base+path+'&&User-Agent@'+ua+'}#isVideo=true#';
     }catch(ignore){}
     return 'toast://视频暂不可用，请刷新文章后重试';
   }else if(k==='switch'){
     if(!/^mrds\.(?:home|view\.\d+_\d+)$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.end');
   }else if(k==='favorite')remember('favorites',x);
   else if(k==='record'||k==='layout')setItem(ns+k,getItem(ns+k,'1')==='1'?'0':'1');
   else if(k==='reset'){setItem(ns+'adult','0');clearMyVar(ns+'home');}
   else if(k==='clear'){
     if(!/^(history|queries)$/.test(x.key))return empty;
     var key=ns+'clear.'+x.key;
     if(Number(getMyVar(key,'0'))<Date.now()){
       putMyVar(key,String(Date.now()+5000));return 'toast://5 秒内再点一次确认清空';
     }
     clearMyVar(key);setItem(ns+x.key,'[]');
   }
   refreshPage(k==='switch'||k==='retry'||k==='accept');return empty;
 }
 function head(d,title){
   d.push({title:'‘‘’’<font color="'+color+'">▍</font><b>'+clean(title)+'</b>',url:empty,col_type:'text_1',extra:{lineVisible:false}});
 }
 function btn(d,title,url,on,col){
   title=clean(title);
   d.push({title:on&&!col?'● '+title:on?'‘‘’’<b><font color="'+color+'">'+title+'</font></b>':title,url:url,col_type:col||'scroll_button',extra:{lineVisible:false,backgroundColor:on?'#FCE8DF':'#F5F5F7'}});
 }
 function text(d,s){d.push({title:s,url:empty,col_type:'long_text',extra:{lineVisible:false,textSize:16}});}
 function br(d){d.push({col_type:'blank_block'});}
 function feed(title,path){return {kind:'feed',title:title,path:path};}
 function card(d,x){
   var u=pic(x.img),layout=getItem(ns+'layout','1')==='1'?'movie_2':'movie_1_left_pic';
   d.push({title:clean(x.title),desc:[x.date,x.author].filter(Boolean).join(' · '),url:link({kind:'detail',item:x,title:x.title}),
     img:u,pic_url:u,col_type:u?layout:'text_1',extra:{lineVisible:false,pageTitle:x.title}});
 }
 function query(input,slot){
   var q=clean(input).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q||/^\.{1,2}$/.test(q)||excluded(q))return 'toast://请更换搜索词';
   var state={kind:'search',q:q,title:'搜索 · '+q};
   return slot?act('switch',{slot:slot,state:state}):link(state);
 }
 function searchBox(d,s){
   d.push({title:'搜索',desc:'搜索文章或话题',col_type:'input',extra:{defaultValue:s.q||'',titleVisible:true},
     url:$.toString(function(slot){return $.require('ruleRepoCore').query(input,slot);},s.kind==='search'?s.slot:'')});
 }
 var tabs=[['最新','/'],['每日大赛','/category/mrds/'],['主题大赛','/category/ztds/'],['热搜吃瓜','/category/rstt/'],['影视国漫','/category/dypd/'],['原创投稿','/category/tgds/'],['AI剧场','/category/aijc/']];
 function homeNav(d,s){
   searchBox(d,s);
   [['分类','grid',{kind:'directory',title:'全部分类'}],['热搜','rank',feed('热搜吃瓜',tabs[3][1])],['主题','trophy',feed('主题大赛',tabs[2][1])],['影视','video',feed('影视国漫',tabs[4][1])],['我的','mine',{kind:'mine',title:'我的',tab:'favorites'}]].forEach(function(a){
     var u=icon(a[1]);d.push({title:a[0],pic_url:u,img:u,col_type:u?'icon_5':'scroll_button',url:link(a[2])});
   });
   tabs.forEach(function(t){btn(d,t[0],change(s.slot,{kind:'home',path:t[1],label:t[0],title:'每日大赛'}),t[1]===s.path);});br(d);
 }
 function directory(d,s){
   var cats=array(getMyVar(ns+'categories','[]'));
   if(!cats.length){
     cats=channels(request('/'));
     if(cats.length)putMyVar(ns+'categories',JSON.stringify(cats));
   }
   if(!cats.length)throw Error('categories');
   head(d,'全部分类 · '+cats.length);
   cats.forEach(function(x){
     btn(d,x.title,change(s.slot,{kind:'feed',title:x.title,path:x.path,fromDir:true}),false,'text_3');
   });
 }
 function listing(d,s,pg){
   var end=s.slot+'.end';
   if(pg>1&&pg>Number(getMyVar(end,'99999')))return;
   if(pg===1){
     if(s.kind==='home')homeNav(d,s);
     if(s.fromDir)btn(d,'返回全部分类',change(s.slot,{kind:'directory',title:'全部分类'}),false,'text_center_1');
     if(s.kind==='search'){
       searchBox(d,s);
       if(!s.q||excluded(s.q)){head(d,'请更换搜索词');return;}
       if(record()){
         var recent=array(getItem(ns+'queries','[]')).filter(function(q){return q!==s.q;});
         setItem(ns+'queries',JSON.stringify([s.q].concat(recent).slice(0,20)));
       }
     }
   }
   var path=s.kind==='search'?'/search/'+segment(s.q)+'/':s.path;
   var html=request(listPath(path,pg)).replace(/<!--[\s\S]*?-->/g,'');
   var list=articles(html);
   if(!list.length&&!/schema\.org\/BlogPosting|没有找到|未找到|暂无|没有相关|post-title no-content/i.test(html))throw Error('list');
   if(pg===1&&s.kind==='home'){
     var cats=channels(html);if(cats.length)putMyVar(ns+'categories',JSON.stringify(cats));
   }
   var next=cap(html,/<li\b[^>]*class=["']next["'][^>]*>\s*<a\b[^>]*href=["']([^"']+)/i);
   if(localPath(next)!==listPath(path,pg+1))putMyVar(end,String(pg));
   else clearMyVar(end);
   if(pg===1&&list.length)head(d,(s.label||s.title)+' · '+list.length+' 篇');
   list.forEach(function(x){card(d,x);});
   if(!list.length)head(d,s.q?'未找到匹配的文章':'本页暂无可显示的文章');
 }
 function detail(d,s){
   var x=s.item,path=post(x.id),info=parseDetail(request(path),x.id);
   if(info.blocked){head(d,'该文章已过滤');return;}
   var item={id:x.id,title:info.title,date:x.date||'',author:x.author||'',img:x.img||info.images[0]||''};
   if(record())remember('history',item);
   var saved=read('favorites').some(function(y){return y.id===item.id;});
   setPageTitle(item.title);
   var cover=pic(item.img),meta=[item.author,item.date];
   if(info.images.length)meta.push(info.images.length+' 张图片');
   if(info.videos.length)meta.push(info.videos.length+' 段视频');
   d.push({title:item.title,desc:meta.filter(Boolean).join(' · '),pic_url:cover,img:cover,
     col_type:cover?'movie_1_left_pic':'text_1',url:cover?'pics://'+cover:empty,extra:{lineVisible:false}});
   btn(d,saved?'已收藏':'＋ 收藏',lazy('favorite',item),saved,'text_3');
   btn(d,'评论',link({kind:'comments',title:'评论',id:x.id}),false,'text_3');
   btn(d,'原网页','web://'+base+path,false,'text_3');
   info.tags.forEach(function(t){btn(d,'# '+t.title,link(feed(t.title,t.path)));});br(d);
   info.videos.forEach(function(u,i){
     btn(d,info.videos.length>1?'▶  播放视频 '+(i+1):'▶  播放视频',lazy('play',{id:x.id,index:i}),true,'text_center_1');
   });
   info.paragraphs.forEach(function(t){text(d,t);});
   if(info.images.length){
     var pics=info.images.map(pic);
     btn(d,'全屏看图 · '+pics.length+' 张','pics://'+pics.join('&&'),true,'text_center_1');
     pics.forEach(function(u){d.push({title:'',pic_url:u,img:u,url:'pics://'+u,col_type:'pic_1_full'});});
   }
   if(!info.videos.length&&!info.paragraphs.length&&!info.images.length)head(d,'未读取到正文，请查看原网页');
   if(info.near.length){head(d,'相邻文章');info.near.forEach(function(y){card(d,y);});}
 }
 // 评论仅在进入时读取。按楼层与回复分别分页，退出评论页即清除会话副本。
 function commentData(raw){
   var list=JSON.parse(raw),roots=[],seen={},replies=[];
   if(!Array.isArray(list))throw Error('comments');
   function plain(c){
     if(!c||typeof c.text!=='string')return null;
     var body=clean(c.text);if(!body||excluded(body))return null;
     var id=String(c.coid||'');
     if(id&&seen['#'+id])return null;
     if(id)seen['#'+id]=true;
     return {author:clean(c.author)||'匿名',date:clean(c.date),body:body};
   }
   list.forEach(function(c){
     var root=plain(c);if(!root)return;
     var start=replies.length;
     if(Array.isArray(c.children))c.children.forEach(function(y){
       var r=plain(y);if(r)replies.push(r);
     });
     root.start=start;root.count=replies.length-start;roots.push(root);
   });
   return {roots:roots,replies:replies};
 }
 function comments(d,s,pg){
   var path=post(s.id),key=(s.parent||s.slot)+'.threads',chunkSize=200;
   var meta=JSON.parse(getMyVar(key,'null'));
   if(!meta){
     var data=commentData(request('/comment/'+s.id+'.json',path));
     var all=data.roots.concat(data.replies);
     meta={roots:data.roots.length,replies:data.replies.length,parts:Math.ceil(all.length/chunkSize)};
     for(var j=0;j<meta.parts;j++)putMyVar(key+'.'+j,JSON.stringify(all.slice(j*chunkSize,(j+1)*chunkSize)));
     putMyVar(key,JSON.stringify(meta));
   }
   var chunk=-1,rows=[];
   function at(i){
     var n=Math.floor(i/chunkSize);
     if(n!==chunk){rows=JSON.parse(getMyVar(key+'.'+n,'[]'));chunk=n;}
     return rows[i%chunkSize];
   }
   var root=s.parent?at(s.index):null;
   if(s.parent&&!root)throw Error('reply');
   var count=root?root.count:meta.roots,start=root?meta.roots+root.start:0,from=(pg-1)*25;
   if(pg===1){
     if(root)text(d,root.author+' · '+root.body);
     head(d,root?'回复 · '+root.count:'评论 · '+meta.roots+' 条 · 回复 '+meta.replies+' 条');
     if(!count)text(d,'暂无评论');
   }
   for(var i=from;i<Math.min(count,from+25);i++){
     var r=at(start+i);
     if(!r)throw Error('comment');
     d.push({title:'‘‘’’<b>'+r.author+'</b>　'+r.date,url:empty,col_type:'text_1',extra:{lineVisible:false}});
     text(d,r.body);
     if(r.count)btn(d,'查看 '+r.count+' 条回复',link({kind:'replies',title:'楼中楼',parent:s.slot,index:i,id:s.id}),false,'text_center_1');
     d.push({col_type:'line'});
   }
 }
 function mine(d,s,pg){
   var tab=s.tab||'favorites',fav=read('favorites'),history=read('history');
   if(pg===1){
     [['收藏 '+fav.length,'favorites'],['历史 '+history.length,'history'],['设置','settings']].forEach(function(a){
       btn(d,a[0],change(s.slot,{kind:'mine',title:'我的',tab:a[1]}),tab===a[1],'text_3');
     });
     if(tab==='settings'){
       head(d,'显示和隐私');
       btn(d,'列表样式 · '+(getItem(ns+'layout','1')==='1'?'双列封面':'左图列表'),lazy('layout'),false,'text_1');
       btn(d,'记录阅读与搜索 · '+(record()?'开启':'暂停'),lazy('record'),false,'text_1');
       btn(d,'清空阅读历史',lazy('clear',{key:'history'}),false,'text_2');
       btn(d,'清空搜索记录',lazy('clear',{key:'queries'}),false,'text_2');
       btn(d,'重置年龄确认',lazy('reset'),false,'text_1');
       head(d,'每日大赛 · 1.0.0-test.1');return;
     }
     if(tab==='history'){
       var queries=array(getItem(ns+'queries','[]'));
       if(queries.length){
         head(d,'最近搜索');
         queries.forEach(function(q){btn(d,q,link({kind:'search',q:q,title:'搜索 · '+q}),false,'flex_button');});br(d);
       }
     }
   }
   if(tab==='settings')return;
   var a=tab==='favorites'?fav:history;
   if(!a.length&&pg===1)head(d,tab==='favorites'?'暂无收藏':'暂无阅读记录');
   a.slice((pg-1)*30,pg*30).forEach(function(x){card(d,x);});
 }
 function open(initial){
   var pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1),s=initial,d=[],slot=s.slot;
   if(getItem(ns+'adult','')!=='1'){
     if(pg===1){
       head(d,'每日大赛 · 年龄确认');
       text(d,'仅限年满 18 周岁者访问。确认结果保存在本机，可在「我的 → 设置」中重置。');
       btn(d,'我已满 18 周岁，进入',lazy('accept'),true,'text_center_1');
     }
     setResult(d);return;
   }
   try{
     var state=getMyVar(slot,'');
     if(!state&&pg===1&&slot!==ns+'home'){
       putMyVar(slot,'{}');
       if(typeof addListener==='function')addListener('onClose',$.toString(function(k){
         var key=k+'.threads',meta=JSON.parse(getMyVar(key,'{}'));
         for(var i=0;i<meta.parts;i++)clearMyVar(key+'.'+i);
         clearMyVar(k);clearMyVar(k+'.end');clearMyVar(key);
       },slot));
     }
     var saved=JSON.parse(state||'{}');
     if(saved.kind){s=saved;s.slot=slot;}
     if(pg===1)setPageTitle(clean(s.title));
     if(s.kind==='mine')mine(d,s,pg);
     else if(s.kind==='comments'||s.kind==='replies')comments(d,s,pg);
     else if(s.kind==='directory'){if(pg===1)directory(d,s);}
     else if(s.kind==='detail'){if(pg===1)detail(d,s);}
     else listing(d,s,pg);
   }catch(e){
     btn(d,(s.kind==='comments'||s.kind==='replies'?'评论加载失败':'页面加载失败')+'，点击重试',lazy('retry'),false,'text_center_1');
   }
   setResult(d);
 }
 function home(){open({kind:'home',slot:ns+'home',title:'每日大赛',path:'/',label:'最新'});}
 function search(){
   var q=clean(decode(String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||'')));
   if(!q){setResult([]);return;}
   var id=q.split('').reduce(function(n,c){return (n*31+c.charCodeAt(0))>>>0;},0);
   open({kind:'search',q:q,title:'搜索 · '+q,slot:ns+'view.0_'+id});
 }
 return {home:home,search:search,query:query,open:open,act:act,articles:articles,channels:channels,parseDetail:parseDetail,commentData:commentData};
})()
