// 她欲 · 本地单文件，网页只提供数据
(function(){
 var base='https://tayu1.com',empty='hiker://empty',gold='#C13567',ns='tayu.';
 var icons={"grid":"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","album":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAIG0lEQVR4nO3d11bbSBgH8HkibrbibC/emmx6COm9YTuEkmwvTgUSA6ElpncXqiipwNaLXW727I33MfQAPrNHiuZjNCvJJd+AcGbO+b/A7+8jhDSaj/xRN0tYfq+dgfxWM23m10tTkF+qJyE/X5yArETSkOVwCrIUSkKeViXMPLkwDnl8fgzy6Nwo5OHZEciDM8OQxdNDkIVTg2bmTw5A5k70Q7TjfZDZY72QmaM9kOkj3ZCpw3Ezk4fuQyYO3oOkD3RBUpWdkOT+Dkiioh0yvq/NzNjeu5DRPa2Qkd0tZhT+BuJDAQp/Y/CHdzUTTPzgcjgVXQoltaVQMrMUSupPqxLZp1UJ+uTCOOTx+THIo3OjkIdnRyAPzgxDFk8PQRZODZqZPzkAmTvRD9GO90Fmj/VCZo72QKaPdEOmDsfNTB66D5k4eA+SPtBlJJs+0KWnKjszqcpOLVXZGU3u7whi4NsKKBI/sBxOxZfDKX05nKJLoSTEgC8BfDOpyk5Icn8Hi56oaI8nKtoDxeJDAUXgB1Yiac1AZ3nB8Gmioh0yvq9NG9/XFigUf2hnjBSDH1uJpKnCB3wzY3vvGokVgg8F5IlfthJJryp8V3wzo3taV0f3tJblg28WkCd+cCWS1hV+TnwWfWR3SzAX/uCOOyRf/KzCzxufjuxuMZI1SvDChwJyXHbUL79wfDPDu5r14V3NZW74ZgE5/uCqa37x+CyrbvgD228TdbcjF58O7YwZiTnhQwEu9/kKHwffzOCOOwERv/+LJuL2H676JwsX34gm4tsKEB4vKHxcfDMD228HeHwoQHiwFlf4UvCNxHn8vm2NxOmp5ov4YG098Gn/F006j28rgHukrPDl4LMEGT4UwL1MiSp8qfi0b1tjlOH3bm0g4pssTeFLxTeiMXxbAdYrxIzCl4pvJMPwoQDuHa6u8KXi096tDTrD7/n8FhFfoJfCO1w/4xvJMnxbAdbuBYUvF98Mw4cCuK0jCl8+PhTQ/dlNIu7bUfjy8SnDhwK4TVMKXz4+ZfhmAcKONVT8UlnI+FBA/NMbRNwuiPrLL5WFjE8ZPhTA7dVEveyUykLGpwzfLEDYKIt6zS+VhYwPBdz/5DoRdymj/sEtlYWMTxk+FMBtEUe923Fafr/bcVrI+JTh3/v4GhH356PearoV4Fd8rwIQ8SnDtxVgfRiBep/vtPyM71YAMj5l+FAA92UK6j9ZXgX4Ed+41nsVgIQPBXR9dJWInwWh/ofrVoBf8b0KQMSnDN9WgPU9FurjBaflZ3y3ApDxKcOHArgP4lCf7bgV4Fd844+tVwFI+FBAZzBKxK8RUR+sOS0/43sVgIhPGb6tAOszUNSnml4F+BHfuNY7LWR8yvChAO47XNRHym4F+BU/VwFI+FBAx4c/EfEjaNTn+U7Lz/heBSDiU4ZvK8D6Ah31ZYpXAX7EN671TgsZnzJ8KID7/B/1TZZbAX7Fz1UAEj4U0P7Bj0Q8ewH1NaLT8jO+VwGI+JThQwHcwReo73C9CvAjvnGtd1rI+JThmwUIp46gvkB3K8Cv+LkKQMKHAtre/4GIR76g7l5wWn7G9yoAEZ8yfCiAO28HdeuIVwF+xDeu9U4LGZ8yfLMA4bAj1H07bgX4FT9XAUj4UMDd974n4klTqJumnJaf8b0KQMSnDB8K4I75Qt2x5lWAH/GNa73TQsanDL/13e+IeMYa6nZBtwL8iu9VACI+Zfi2AqzD7VD3apbKQsanDB8K4E4XRN0oWyoLGR8KaHnnWyIe7Yi6b6dUFjI+Zfi2AqwzNVH37ZTKQsanDB8K4A41Rd23UyoLGR8KaH77GyKeKOv7fTsSNsrKuM/3wqcM31aAdZSvwpePTxk+FMCdpazw5eNDAbG3vibiQdYKXz4+Zfi2AqxTxBW+fHzK8KEA7gh36fhaeJAu1o9BFupH6ULdWubrRuh87bPM1Q7TuZq1aDVDVLu0ltnqQchM9QCdubiW6Ug/ZCrSR6fCa5kM99LJ0LNMhHroRNWzjJ/oXA98KODOm18R8fx8qfj/Lv690XeUOdc/M3/JxqcMHwrghhdI/eVvljV6vF0mPmX4ZgHC5Ahp1/xNVcCxdpn4UMDtN74k4tgOqX9wN8cl6E/Z+JThQwHczBTpdzuzoQFf/ME1kq7qpukLa1mHX74Zhm8WIAysUbea8vGhgKYtV4g4LSir8KXjZxk+FMCNatIVvlR8IzrDbwxcJuKcrIzCl4pPm7ZcyTB8WwHWgDJN4UvFN6IxfCiAmxAXVfhS8Wlj4HKU4TeU1xNxPF9Q4UvFNxJk+LYCuNmIusKXhq/z+FCAMJgyrvCl4BuJ8/i3Xq8jTlNBAwpfCj5tKK8P8Pi2AoSpoJrCR8fXRHwowGEka0Dho+LDr5/Hv/laLfGahxtT+Gj4MSd8WwEu83BXFf5z46+64UMBHsOIy6zBlAq/OHy9oby+zA3/xqs1JJ9J0EFrMKXCLww/21BeH/TChwLymAQdtAZTKvz8f/k58c0CChjDXWYNplT4ua/5npcdluuvXCIFz0C3BlMq/ALvdpzwoYBCZqBbU0ED1mxEhb/2T5bjfb4XvllAEfj8SNaANZ5PfwHxdevZzv8eL+SLf+3lavI8+EQYTBm0hpRp1qgm3RpYs9nxs9ZrxIz1MiUqPlIuFh8KQMAn/Hg+fk4WP7CGnxzBH+HOn6XMH2rKny7IH/PFn7fDH3zBf4HOfwrKf5PFfxzB71Lmtwvy+3b4F+j8mywM/KsvXSQKfwPxbQUo/PXHN/If+EWa0jnUodgAAAAASUVORK5CYII=","rank":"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","actor":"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","fav":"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","later":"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","history":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/她欲/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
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
 function clean(s){return String(s==null?'':s).replace(/<script\b[^>]*>[\s\S]*?<\/script>/ig,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/ig,'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/&#0*39;|&apos;/g,"'").replace(/[<>]|‘‘’’|““””/g,'').replace(/\s+/g,' ').trim();}
 function cap(s,re){return (re.exec(s||'')||[])[1]||'';}
 function attr(s,key){return cap(s,new RegExp('(?:^|\\s)'+key+'\\s*=\\s*["\\x27]([^"\\x27]*)["\\x27]','i')).replace(/&amp;/g,'&');}
 function valid(p){
   return p==='/'||/^\/(?:video|tag|tags|av|novel|melon|collection)(?:\/[\w%+~-]+){0,4}(?:\?(?:kind|type)=(?:all|av|normal|video))?$/.test(p);
 }
 function pathOf(u){
   var p=u.replace(/^https?:\/\/tayu1\.com(?=\/)/i,'').replace(/\/$/,'');
   return valid(p)?p:'';
 }
 function detailKind(path){return cap(path,/^\/(video|av|novel|melon)\/detail\/\d+$/);}
 function image(tag){
   var u=attr(tag,'data-src')||attr(tag,'src');
   if(/^\/[^/]/.test(u))u=base+u;
   return /^https:\/\/[\w.-]+\/[^#;@{}\s]+\.(?:jpe?g|png|webp|gif|avif)(?:\?[^#;@{}\s]+)?$/i.test(u)?u:'';
 }
 // 图片回调在宿主独立执行。仅解析原站公开的图片格式参数，不执行站点脚本。
 var imageSuffix;
 function imageRule(){
   if(imageSuffix!==undefined)return imageSuffix;
   imageSuffix='';
   try{
     var cache=ns+'image.format',fmt=JSON.parse(getMyVar(cache,'{}'));
     if(!(fmt.until>Date.now())){
       var script='';
       try{script=String(fetch(base+'/static/web/js/plugins/lazyload.js',{timeout:5000,headers:{Referer:base+'/'}})||'');}catch(offline){}
       var config=cap(script,/\bCRYPTO_CONFIG\s*=\s*\{([^{}]{1,1000})\}/);
       if(/\bmode:\s*['"]CBC['"]/.test(config)&&/\bpadding:\s*['"]NoPadding['"]/.test(config)){
         var key=cap(config,/\bkey:\s*CryptoJS\.enc\.Utf8\.parse\(['"]([a-z0-9]{16})['"]\)/i);
         var iv=cap(config,/\biv:\s*CryptoJS\.enc\.Utf8\.parse\(['"]([a-z0-9]{16})['"]\)/i);
         if(key&&iv){
           fmt={key:key,iv:iv,until:Date.now()+21600000};
           putMyVar(cache,JSON.stringify(fmt));
         }
       }
     }
     if(!/^[a-z0-9]{16}$/i.test(fmt.key)||!/^[a-z0-9]{16}$/i.test(fmt.iv))return '';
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
         var key=new crypto.spec.SecretKeySpec(new lang.String('TAYU_FORMAT_KEY').getBytes('UTF-8'),'AES');
         var iv=new crypto.spec.IvParameterSpec(new lang.String('TAYU_FORMAT_IV').getBytes('UTF-8'));
         cipher.init(crypto.Cipher.DECRYPT_MODE,key,iv);
         var decoded=cipher.doFinal(bytes);
         return new io.ByteArrayInputStream(known(decoded)?decoded:bytes);
       }finally{input.close();}
     });
     imageSuffix=String(rule).replace('TAYU_FORMAT_KEY',fmt.key).replace('TAYU_FORMAT_IV',fmt.iv);
   }catch(ignore){}
   return imageSuffix;
 }
 function pic(u){
   if(!u)return '';
   var decode=/^https:\/\/(?:image\.fxrkv\.com|imgpublic\.ycomesc\.live)\//i.test(u);
   return u+'@Referer='+base+'/'+(decode?imageRule():'');
 }
 function main(h){return cap(h,/<main\b[^>]*>([\s\S]*?)<\/main>/i).replace(/<!--[\s\S]*?-->/g,'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/ig,'');}
 function requestHtml(path,pg){
   if(!valid(path))throw Error('route');
   var u=base+path+(pg>1?(path.indexOf('?')<0?'?':'&')+'page='+pg:'');
   return String(fetch(u,{timeout:12000,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36',Referer:base+'/'}})||'');
 }
 function requestPage(path,pg){
   var h=main(requestHtml(path,pg));
   if(!h)throw Error('empty');
   return h;
 }
 function paging(h){
   var tag=cap(h,/(<ul\b[^>]*\bdata-rec-total=[^>]*>)/i),per=+attr(tag,'data-rec-per-page');
   return {page:+attr(tag,'data-page')||1,last:per?Math.max(1,Math.ceil(+attr(tag,'data-rec-total')/per)):1};
 }
 function links(h,re,byLabel){
   var out=[],byPath={},r=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,m;
   while((m=r.exec(h))){
     var p=pathOf(attr(m[1],'href'));
     if(!p||!re.test(p))continue;
     var body=m[2],tag=cap(body,/(<img\b[^>]*>)/i),img=image(tag)||image(cap(body,/(<div\b[^>]*\sdata-src=[^>]*>)/i));
     var text=clean(body),heading=clean(cap(body,/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/i));
     var dur=cap(text,/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/),count=cap(text,/([\d,]+\s*部影片)/);
     var name=heading||clean(attr(tag,'alt'))||text.replace(count,'').replace(/^\d{1,2}:\d{2}(?::\d{2})?$/,'').replace(/^#\s*/,'').trim();
     var key=byLabel?p+'|'+name:p,x=byPath[key];
     if(!x){x={path:p,title:'',img:'',desc:''};byPath[key]=x;out.push(x);}
     if(name&&!x.title)x.title=name;
     if(img&&!x.img)x.img=img;
     if(!x.desc)x.desc=dur||count||(heading&&/^\/(?:novel|melon)\//.test(p)?text.replace(heading,'').trim().slice(0,72):'');
   }
   return out.filter(function(x){return x.title;});
 }
 function cards(h){return links(h,/^\/(?:video|av|novel|melon)\/detail\/\d+$/);}
 function player(h,path){
   var el=cap(h,/(<div\b[^>]*\bclass=["'][^"']*\bdplayer\b[^"']*["'][^>]*>)/i);
   var id=attr(el,'data-video')||attr(el,'data-video_id'),u=attr(el,'data-url');
   if(!id||id!==path.split('/').pop()||!/^https:\/\/[\w.-]+\/[^#;{}\s]*\.(?:m3u8|mp4)(?:\?[^#;{}\s]*)?$/i.test(u))return '';
   return u;
 }
 function readBlocks(h){
   var html=cap(h,/<article\b[^>]*\bclass=["'][^"']*(?:ql-editor|markdown-body)[^"']*["'][^>]*>([\s\S]*?)<\/article>/i);
   var out=[],seen={},buf='';
   function flush(){buf=buf.trim().replace(/\n{3,}/g,'\n\n');if(buf)out.push({text:buf});buf='';}
   var r=/<img\b[^>]*>|<video\b[^>]*>[\s\S]*?<\/video>|<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>|[^<]+/ig,m;
   while((m=r.exec(html))){
     var part=m[0];
     if(/^<img\b/i.test(part)){
       var u=image(part);if(u&&!seen[u]){flush();out.push({img:u});seen[u]=1;}
     }else if(/^<video\b/i.test(part)){
       var src=attr(part,'src');
       if(/^https:\/\/[\w.-]+\/[^#;{}\s]*\.(?:mp4|m3u8)(?:\?[^#;{}\s]*)?$/i.test(src)){flush();out.push({media:src});}
     }else if(/^<a\b/i.test(part)){
       var x=links(part,/^\/(?:(?:video|av|novel|melon)\/detail\/\d+|collection\/[\w-]+|tag\/\d+)$/)[0];
       if(x){flush();out.push({item:x});}else buf+=clean(part);
     }else if(/^<(?:br\b|\/(?:p|div|li|h\d)>)/i.test(part)){if(buf)buf+='\n\n';}
     else if(part.charAt(0)!=='<')buf+=clean(part);
     if(buf.length>720)flush();
   }
   flush();return out;
 }
 function load(k){try{var a=JSON.parse(getItem(ns+k,'[]'));return Array.isArray(a)?a.filter(function(x){return x&&valid(x.path);}):[];}catch(e){return [];}}
 function save(k,a){setItem(ns+k,JSON.stringify(a));}
 function has(k,x){return load(k).some(function(t){return t.path===x.path;});}
 function remember(k,x,toggle){
   var a=load(k),rest=a.filter(function(y){return y.path!==x.path;});
   if(!toggle||rest.length===a.length)rest.unshift(x);
   save(k,k==='history'?rest.slice(0,120):rest);
 }
 function lazy(k,x){return $(empty+'#noLoading#').lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(x||{}));}
 function link(s){
   s.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
   return $(empty+'?id='+s.slot+(s.kind==='detail'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(s));
 }
 function go(slot,s){return slot?lazy('switch',{slot:slot,state:s}):link(s);}
 function feed(title,path){return {title:title,path:path,kind:'feed'};}
 function act(k,x){
   if(k==='accept')setItem(ns+'adult','1');
   else if(getItem(ns+'adult','')!=='1')return empty;
   else if(k==='reset')setItem(ns+'adult','0');
   else if(k==='switch'){
     if(!/^tayu\.view\.\d+_\d+$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.end');
     refreshPage(true);return empty;
   }else if(k==='fav'||k==='actor'||k==='sub'||k==='later'){
     if(valid(x.path))remember(k,x,true);
   }else if(k==='layout'||k==='record'){
     setItem(ns+k,getItem(ns+k,'1')==='1'?'0':'1');
   }else if(k==='clear'){
     if(Number(getMyVar(ns+'clear','0'))<Date.now()){
       putMyVar(ns+'clear',String(Date.now()+5000));return 'toast://再次点击清空浏览历史';
     }
     clearMyVar(ns+'clear');save('history',[]);
   }else if(k==='play'&&/^(video|av)$/.test(detailKind(x.path))){
     try{
       var u=player(requestPage(x.path,1),x.path);
       if(u)return u+';{Referer@'+base+x.path+'}#isVideo=true#';
     }catch(ignore){}
     return 'toast://未能读取正片，请重试或使用原网页';
   }
   refreshPage(k==='retry');return empty;
 }
 function head(d,t,url){
   d.push({title:(url?'':'‘‘’’')+'<font color="'+gold+'">▍</font><b>'+clean(t)+'</b>',url:url||empty,col_type:url?'text_icon':'text_1',pic_url:url?'hiker://images/icon_right5':'',extra:{lineVisible:false}});
 }
 function btn(d,t,url,on,col){
   d.push({title:on?'‘‘’’<b><font color="'+gold+'">'+clean(t)+'</font></b>':clean(t),url:url,col_type:col||'scroll_button',extra:{lineVisible:false,backgroundColor:on?'#FCE5EE':'#F5F5F7'}});
 }
 function br(d){d.push({col_type:'blank_block'});}
 function row(d,s,options,active){
   options.forEach(function(a){btn(d,a[0],go(s.slot,a[1]),active===a[1].path);});br(d);
 }
 function tabs(d,s,items){
   row(d,s,items.map(function(a){return [a[0],feed(a[0],a[1])];}),s.path);
 }
 function toggle(d,key,x,title,col){var on=has(key,x);btn(d,(on?'已':'＋ ')+title,lazy(key,x),on,col||'text_2');}
 var videos=[['最新','/video/new_update'],['最热','/video/now_hot'],['精选','/video/original'],['热播','/video/play'],['高清','/video/hd'],['10分钟以上','/video/ten_minutes'],['30分钟以上','/video/thirty_minutes'],['50分钟以上','/video/fifty_minutes']];
 var ranks=[['本月热门','/video/now_month_hot'],['月度热榜','/video/month_hot'],['本月收藏','/video/now_month_collect'],['本月讨论','/video/now_month_comment'],['收藏最多','/video/max_collect']];
 var av=[['最近更新','/av/update'],['最新上市','/av/new'],['热门','/av/hot'],['正在看','/av/play'],['主题','/av/themes'],['标签','/av/tags']];
 var actors=[['人气','/av/actors/hot'],['姓名','/av/actors/name'],['更新','/av/actors/update'],['作品数','/av/actors/video']];
 var library=[['作品','fav'],['演员','actor'],['订阅','sub'],['稍后看','later'],['历史','history']];
 function local(k){return {kind:'local',key:k,title:'我的片库'};}
 function fromItem(x){
   if(/^\/av\/actor\/\d+$/.test(x.path))return {kind:'feed',title:x.title,path:x.path+'/week',img:x.img};
   if(detailKind(x.path))return {kind:'detail',item:x,title:x.title};
   return {kind:'feed',title:x.title,path:x.path,img:x.img};
 }
 function show(d,x,slot,rank){
   var actor=/^\/av\/actor\//.test(x.path),read=/^\/(novel|melon)\//.test(x.path),u=go(slot,fromItem(x)),imageUrl=pic(x.img);
   var layout=actor?'avatar':read||getItem(ns+'layout','1')==='0'?'movie_1_left_pic':'movie_2';
   if(!imageUrl)layout='text_1';
   d.push({title:(rank?rank+'  ·  ':'')+x.title,desc:x.desc||'',pic_url:imageUrl,img:imageUrl,url:u,col_type:layout,extra:{lineVisible:false,pageTitle:x.title}});
 }
 function searchState(q,section,type){
   return {kind:'feed',q:q,title:'搜索 · '+q,path:'/'+section+'/search/'+encodeURIComponent(q).replace(/[.!'()*]/g,function(c){return '%'+c.charCodeAt(0).toString(16);})+(type?'?type='+type:'')};
 }
 function query(input,section,slot){
   var q=String(input||'').trim().slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q)return 'toast://请输入关键词';
   var s=searchState(q,section);
   return slot?act('switch',{slot:slot,state:s}):link(s);
 }
 function searchBox(d,section,slot,q){
   d.push({title:'搜索',desc:'搜索影片、观影指南或小说',col_type:'input',extra:{defaultValue:q||'',titleVisible:true},
     url:$.toString(function(k,id){return $.require('ruleRepoCore').query(input,k,id);},section,slot||'')});
 }
 function home(d,pg){
   if(pg!==1)return;
   [['分类','grid',{kind:'directory',title:'分类',group:'menu'}],['排行','rank',feed('排行榜',ranks[0][1])],['合集','album',feed('精选合集','/collection')],['演员','actor',feed('演员',actors[0][1])],['我的','fav',local('fav')]].forEach(function(a){
     var u=icon(a[1]);d.push({title:a[0],pic_url:u,img:u,col_type:u?'icon_5':'scroll_button',url:link(a[2])});
   });
   searchBox(d,'video');
   [['视频','/video/new_update'],['MissAV','/av/update'],['观影指南','/melon'],['小说','/novel']].forEach(function(a){
     btn(d,a[0],link(feed(a[0],a[1])),false,'text_4');
   });
   var h=requestPage('/',1),sections=h.split(/<h2\b[^>]*>/i),seen={},count=0;
   var more=[['编辑精选','/video/original'],['本月热门','/video/now_month_hot'],['正在观看','/video/play'],['热门主题','/av/themes'],['人气演员','/av/actors/hot'],['最近更新','/video/new_update']];
   sections.slice(1,7).forEach(function(block,i){
     var list=links(block,i===3?/^\/av\/theme\/\d+\/week$/:i===4?/^\/av\/actor\/\d+(?:\/week)?$/:/^\/(?:video|av)\/detail\/\d+$/);
     list=list.filter(function(x){return x.img&&!seen[x.path];}).slice(0,i===4?5:i===5?8:4);
     if(!list.length)return;
     head(d,more[i][0],link(feed(more[i][0],more[i][1])));
     list.forEach(function(x){seen[x.path]=1;show(d,x);count++;});br(d);
   });
   if(!count)cards(h).slice(0,16).forEach(function(x){show(d,x);});
   head(d,'浏览全部视频',link(feed('视频','/video/new_update')));
 }
 function menuGroups(html){
   var sections=/<section\b[^>]*class=["']navigation-panel__section(?:\s[^"']*)?["'][^>]*>([\s\S]*?)<\/section>/ig,m,out=[],seen={};
   while((m=sections.exec(html))){
     var title=clean(cap(m[1],/<h2\b[^>]*>([\s\S]*?)<\/h2>/i));
     if(!title||seen[title])continue;
     var entries=links(m[1],/^\/(?:(?:av\/)?tag\/\d+|av|video\/[\w-]+|collection\/[\w-]+|melon)$/);
     entries.forEach(function(x){x.title=x.title.replace(/^(?:💡|🔥|#)\s*/,'');});
     if(/<a\b[^>]*\shref=["'](?:https:\/\/tayu1\.com)?\/about\.html["']/i.test(m[1]))entries.push({path:'/about.html',title:'回家的路'});
     if(entries.length){seen[title]=true;out.push({title:title,items:entries});}
   }
   return out;
 }
 function menu(d,s,groups){
   groups.forEach(function(g,i){
     var more=g.items.length>10,expanded=s.expanded||[],on=expanded.indexOf(i)!==-1;
     if(more){
       var next=on?expanded.filter(function(n){return n!==i;}):expanded.concat([i]);
       head(d,g.title+'  ·  '+g.items.length+(on?'    收起':'    展开全部'),go(s.slot,{kind:'directory',title:'分类',group:'menu',expanded:next}));
     }else head(d,g.title);
     g.items.slice(0,more&&!on?8:g.items.length).forEach(function(x){
       btn(d,x.title,x.path==='/about.html'?base+x.path:go(s.slot,fromItem(x)),false,'text_2');
     });
     br(d);
   });
 }
 function directory(d,s){
   var nav=[['选片','menu'],['热门','hot'],['数量','count'],['最近','recent'],['全部','all']];
   nav.forEach(function(x){btn(d,x[0],go(s.slot,{kind:'directory',title:'分类',group:x[1]}),x[1]===s.group);});br(d);
   [['视频','/video/new_update'],['主题','/av/themes'],['AV标签','/av/tags'],['热搜','/video/hotsearch']].forEach(function(x){btn(d,x[0],go(s.slot,feed(x[0],x[1])),false,'text_4');});
   putMyVar(s.slot+'.dir',JSON.stringify({kind:'directory',title:'分类',group:s.group,expanded:s.expanded,tagPage:s.tagPage}));
   if(s.group==='menu'){
     var cache=s.slot+'.menu',groups=JSON.parse(getMyVar(cache,'[]'));
     if(!groups.length){
       var html=requestHtml('/tags',1);
       groups=menuGroups(html);
       if(groups.length)putMyVar(cache,JSON.stringify(groups));
       else{
         head(d,'选片菜单未加载，点击重试',lazy('retry'));
         links(main(html),/^\/tag\/\d+$/).forEach(function(x){btn(d,x.title,go(s.slot,fromItem(x)),false,'flex_button');});
         return;
       }
     }
     menu(d,s,groups);return;
   }
   var page=Number(s.tagPage)||1;
   var h=requestPage(page>1?'/tags/page/'+page:'/tags',1),part=cap(h,new RegExp('<section[^>]*id="'+s.group+'"[^>]*>([\\s\\S]*?)</section>','i'));
   var list=links(part||h,/^\/tag\/\d+$/);
   head(d,'标签  ·  '+list.length+(s.group==='all'?'  ·  第 '+page+' 页':''));
   if(s.group==='all'){
     var next='/tags/page/'+(page+1);
     var hasNext=links(part||h,/^\/tags\/page\/\d+$/).some(function(x){return x.path===next;});
     var turn=function(n){return go(s.slot,{kind:'directory',title:'分类',group:'all',tagPage:n});};
     if(page>1)btn(d,'上一页',turn(page-1),false,'text_2');
     if(hasNext)btn(d,'下一页',turn(page+1),false,'text_2');
     if(page>1||hasNext)br(d);
   }
   list.forEach(function(x){btn(d,x.title,go(s.slot,fromItem(x)),false,'flex_button');});
 }
 function filters(d,s,h){
   var path=s.path,p=path.split('?')[0],kind=p.split('/')[1],prefix=h.split(/<div\b[^>]*class="video-item/)[0];
   function options(re){
     var a=links(prefix,re).map(function(x){return [x.title,x.path];});
     if(a.length)tabs(d,s,a);
   }
   var directoryState=JSON.parse(getMyVar(s.slot+'.dir','null'));
   if(directoryState&&!/^\/(?:tag|av\/(?:theme|tag))\//.test(p))btn(d,'返回分类',go(s.slot,directoryState),false,'text_center_1');
   if(s.q){
     searchBox(d,kind,s.slot,s.q);
     var scopes=[['视频','video'],['观影指南','melon'],['小说','novel']];
     scopes.forEach(function(a){btn(d,a[0],go(s.slot,searchState(s.q,a[1])),kind===a[1],'text_3');});
     if(kind==='video'){
       var type=cap(path,/[?&]type=(\w+)/)||'all';
       [['全部','all'],['普通视频','normal'],['AV','av']].forEach(function(a){
         btn(d,a[0],go(s.slot,searchState(s.q,'video',a[1])),type===a[1]);
       });br(d);
     }
   }else if(p==='/video/hotsearch')head(d,'热门搜索');
   else if(kind==='video')tabs(d,s,ranks.some(function(a){return a[1]===p;})?ranks:videos);
   else if(/^\/av\/actors/.test(p))tabs(d,s,actors);
   else if(/^\/(?:tag|av\/(?:actor|theme|tag))\//.test(p)){
     var actor=p.indexOf('/av/actor/')===0,caption=clean(cap(prefix,/<h1\b[^>]*>([\s\S]*?)<\/h1>/i))||s.title;
     var canonical=p.replace(/\/(?:week|hot|collect|update)$/,'');
     var item={title:caption,img:s.img||'',path:canonical+(actor||p.indexOf('/av/theme/')===0?'/week':'')};
     var total=clean(cap(prefix,/<strong\b[^>]*class="dx-subtitle[^"]*"[^>]*>([\s\S]*?)<\/strong>/i));
     d.push({title:caption,desc:total,pic_url:pic(item.img),img:pic(item.img),col_type:item.img?'movie_1_left_pic':'text_1',url:base+path});
     toggle(d,actor?'actor':'sub',item,actor?'收藏演员':'订阅','text_2');
     btn(d,actor?'演员库':'分类',go(s.slot,actor?feed('演员',actors[0][1]):directoryState||{kind:'directory',group:'menu',title:'分类'}),false,'text_2');
     var choices=links(prefix,/^\/(?:tag|av\/(?:actor|theme|tag))\//,true);
     [['全部','普通视频','AV'],['近期最佳','最近更新','最多观看','最多收藏']].forEach(function(labels){
       var arr=choices.filter(function(x){return labels.indexOf(x.title)>=0;});
       arr.forEach(function(x){
         var active=x.title==='全部'?!/\?kind=/.test(path):labels[0]==='全部'?x.path===path:x.path.split('?')[0]===p;
         btn(d,x.title,go(s.slot,{kind:'feed',path:x.path,title:caption,img:item.img}),active);
       });
       if(arr.length)br(d);
     });
   }else if(kind==='av')tabs(d,s,av);
   else if(kind==='novel'){
     searchBox(d,'novel',s.slot);
     options(/^\/novel\/[\w-]+\/new$/);
     var root=p.replace(/\/(?:new|featured|popular)$/,'');
     tabs(d,s,[['全部','/novel'],['最新',root+'/new'],['精华',root+'/featured'],['热门',root+'/popular']]);
   }else if(kind==='melon'){
     searchBox(d,'melon',s.slot);
     options(/^\/melon(?:\/(?:today|campus|celebrity|hot|new)(?:\/(?:hot|new))?)?$/);
   }else if(kind==='collection'&&p!=='/collection'){
     toggle(d,'sub',{title:s.title,path:p,img:s.img||''},'订阅合集');
     btn(d,'全部合集',go(s.slot,feed('精选合集','/collection')),false,'text_2');
   }
 }
 function list(d,s,pg){
   var path=s.path,p=path.split('?')[0],end=s.slot+'.end',cache=s.slot+'.items';
   if(pg>1&&pg>Number(getMyVar(end,'10000')))return;
   var tags=p==='/av/tags',hot=p==='/video/hotsearch',batch=hot||tags;
   var page=hot?Math.floor((pg-1)/10)+1:tags?1:pg;
   var saved=batch&&pg>1?JSON.parse(getMyVar(cache,'{}')):{},items;
   if(batch&&saved.path===path&&saved.page===page)items=saved.items;
   else{
     var h=requestPage(path,page),info=paging(h);
     if(info.page!==page)return;
     if(pg===1)filters(d,s,h);
     if(tags||hot){
       items=links(h,tags?/^\/(?:av\/)?tag\/\d+$/:/^\/video\/search\//);
       putMyVar(cache,JSON.stringify({path:path,page:page,items:items}));
       putMyVar(end,String(info.last>page?page*10:(page-1)*10+Math.ceil(items.length/100)));
     }else{
       putMyVar(end,String(info.last));
       if(p==='/collection')items=links(h,/^\/collection\/[\w-]+$/);
       else if(p==='/av/themes')items=links(h,/^\/av\/theme\/\d+\/week$/);
       else if(/^\/av\/actors/.test(p))items=links(h,/^\/av\/actor\/\d+(?:\/week)?$/);
       else items=cards(h);
     }
   }
   if(batch){
     var from=(tags?pg-1:(pg-1)%10)*100;
     items.slice(from,from+100).forEach(function(x){btn(d,x.title,go(s.slot,hot?searchState(x.title,'video'):fromItem(x)),false,'flex_button');});
   }else{
     var rank=ranks.some(function(a){return a[1]===p;});
     items.forEach(function(x,i){show(d,x,'',rank?(pg-1)*24+i+1:0);});
   }
   if(!items.length&&pg===1)head(d,'暂无匹配内容',base+path);
 }
 function detail(d,s){
   var x=s.item,path=x.path,h=requestPage(path,1),kind=detailKind(path),video=kind==='video'||kind==='av';
   var prefix=h.split(/<div\b[^>]*class="video-item/)[0],el=cap(prefix,/(<div\b[^>]*\bclass=["'][^"']*\bdplayer\b[^"']*["'][^>]*>)/i);
   var title=clean(attr(el,'data-video_title'))||x.title;
   var poster=attr(el,'data-poster');
   var item={path:path,title:title,img:x.img||image('<img src="'+poster+'">'),desc:x.desc||''};
   if(video){
     var summary=clean(cap(prefix,/<h2\b[^>]*>[^<]*剧情简介<\/h2>\s*<p\b[^>]*>([\s\S]*?)<\/p>/i));
     var meta=clean(cap(prefix,/<h2\b[^>]*>[^<]*影片信息<\/h2>\s*<ul\b[^>]*>([\s\S]*?)<\/ul>/i));
     d.push({title:title,desc:meta||item.desc,pic_url:pic(item.img),img:pic(item.img),col_type:item.img?'movie_1_left_pic':'text_1',url:'copy://'+title});
     if(player(h,path))btn(d,'▶  播放正片',lazy('play',item),true,'text_center_1');
     else head(d,'暂无直连，打开原网页',base+path);
   }else head(d,title);
   toggle(d,'fav',item,'收藏','text_3');toggle(d,'later',item,'稍后看','text_3');btn(d,'原网页',base+path,false,'text_3');
   if(getItem(ns+'record','1')==='1')remember('history',item,false);
   if(video){
     if(summary)d.push({title:summary,col_type:'long_text',url:empty});
     var people=links(prefix,/^\/av\/actor\/\d+$/);
     if(people.length){head(d,'演员');people.forEach(function(a){a.path+='/week';show(d,a);});br(d);}
     var labels=links(prefix,/^\/(?:av\/)?tag\/(?:\d+|n\/[\w%+-]+)$/);
     if(labels.length){head(d,'相关标签');labels.forEach(function(t){btn(d,t.title,link(fromItem(t)));});br(d);}
     var more=cards(h).filter(function(a){return a.path!==path&&a.img;});
     if(more.length){head(d,'相关推荐');more.forEach(function(a){show(d,a);});}
   }else{
     var blocks=readBlocks(h);
     if(!blocks.length)head(d,'打开原文阅读',base+path);
     blocks.forEach(function(b){
       if(b.text&&b.text.trim())d.push({title:b.text.trim(),col_type:'long_text',url:empty,extra:{lineVisible:false,textSize:16}});
       if(b.img)d.push({title:'',img:pic(b.img),pic_url:pic(b.img),url:'pics://'+pic(b.img),col_type:'pic_1_full'});
       if(b.item)head(d,b.item.title,link(fromItem(b.item)));
       if(b.media)btn(d,'▶ 文中视频',b.media+';{Referer@'+base+path+'}#isVideo=true#',true,'text_center_1');
     });
     if(kind==='novel'){
       var related=cards(h).filter(function(a){return a.path!==path&&detailKind(a.path)==='novel';});
       if(related.length){head(d,'继续阅读');related.forEach(function(a){show(d,a);});}
     }
   }
 }
 function shelf(d,s,pg){
   var a=load(s.key);
   if(pg===1){
     library.forEach(function(x){btn(d,x[0],go(s.slot,local(x[1])),s.key===x[1]);});br(d);
     head(d,'显示与隐私',link({kind:'settings',title:'显示与隐私'}));
     if(!a.length)head(d,'这里还没有记录');
     if(s.key==='history'&&a.length)btn(d,'清空浏览历史',lazy('clear'),false,'text_center_1');
   }
   a.slice((pg-1)*24,pg*24).forEach(function(x){show(d,x);});
 }
 function open(s){
   imageSuffix=undefined;
   var d=[],pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1);
   if(getItem(ns+'adult','')!=='1'){
     if(pg===1){
       head(d,'她欲  ·  年龄确认');
       d.push({title:'仅限年满 18 周岁者访问。未成年人请退出。确认结果只保存在本机，可在「我的」中重置。',col_type:'long_text',url:empty});
       btn(d,'我已满 18 周岁，进入',lazy('accept'),true,'text_center_1');
     }
     setResult(d);return;
   }
   try{
     if(s.slot&&s.kind!=='detail'){
       var slot=s.slot,current=getMyVar(slot,'');
       if(!current&&pg===1){
         putMyVar(slot,'{}');
         if(typeof addListener==='function')addListener('onClose',$.toString(function(k){clearMyVar(k);clearMyVar(k+'.end');clearMyVar(k+'.items');clearMyVar(k+'.dir');clearMyVar(k+'.menu');},slot));
       }
       var state=JSON.parse(current||'{}');if(state.kind){s=state;s.slot=slot;}
     }
     if(pg===1&&s.title)setPageTitle(clean(s.title));
     if(s.kind==='home')home(d,pg);
     else if(s.kind==='directory'&&pg===1)directory(d,s);
     else if(s.kind==='feed')list(d,s,pg);
     else if(s.kind==='detail'&&pg===1)detail(d,s);
     else if(s.kind==='local')shelf(d,s,pg);
     else if(s.kind==='settings'&&pg===1){
       head(d,'影片布局  ·  '+(getItem(ns+'layout','1')==='1'?'双列封面':'左图列表'),lazy('layout'));
       head(d,'浏览历史  ·  '+(getItem(ns+'record','1')==='1'?'最近 120 条':'已暂停'),lazy('record'));
       head(d,'重置本机年龄确认',lazy('reset'));head(d,'她欲  ·  1.0.0-test.2',base+'/');
     }
   }catch(e){
     head(d,'页面未加载，点击重试',lazy('retry'));
     var path=s.path||(s.item||{}).path||'/';
     if(valid(path))btn(d,'原网页',base+path,false,'text_center_1');
   }
   setResult(d);
 }
 function search(){
   var q=String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||'').trim();
   try{q=decodeURIComponent(q);}catch(ignore){}
   if(!q){setResult([]);return;}
   var s=searchState(q,'video');s.slot=ns+'view.0_'+q.split('').reduce(function(n,c){return (n*31+c.charCodeAt(0))>>>0;},0);
   open(s);
 }
 return {home:function(){open({kind:'home'});},open:open,search:search,query:query,act:act,
   main:main,cards:cards,player:player,links:links,paging:paging,readBlocks:readBlocks,valid:valid};
})()
