/* Experimental core V6: fixed Git commit 508e7271c8c2710cbf8438a9a36cc34f9a681166; native store UI + unified catalog sync. */
(function(){

/* repository apps/tools/rule-repo/releases/3.4.1/repository.js sha256:b346adfcfe351266611c1c347850c30c5d3261d7095e8ade38a9a77c2e90d0fe */
try {
/* 我的规则仓库 Core v3.4.1 - repository/data/import layer hotfix */
var HikerRuleRepo={
version:'3.4.1',build:341,schema:7,title:'我的规则仓库',repo:'huoguotiankong/asset-core-7f3',branch:'main',manifestPath:'manifest.json',
cacheKey:'hc_tk_local_repo_manifest_v3',cacheTsKey:'hc_tk_local_repo_manifest_v3_ts',recentKey:'hc_tk_local_repo_recent_v3',favKey:'hc_tk_local_repo_favs_v3',installedKey:'hc_tk_local_repo_installed_v3',searchHistoryKey:'hc_tk_local_repo_search_history_v3',importHistoryKey:'hc_tk_local_repo_import_history_v3',statePrefix:'hc_tk_local_repo_v3_',defaultCacheMs:60000,iconRoot:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/tools/rule-repo/assets/',
rawUrl:function(path){return 'https://raw.githubusercontent.com/'+this.repo+'/'+this.branch+'/'+String(path||'').replace(/^\/+/, '')+'?_t='+Date.now();},
rawText:function(path){var t=fetch(this.rawUrl(path),{timeout:20000,headers:{'Cache-Control':'no-cache, no-store, max-age=0',Pragma:'no-cache'}});t=String(t==null?'':t);if(!t||/^\s*\{\s*"message"\s*:/i.test(t))throw new Error('Raw读取失败：'+path);return t;},
apiJson:function(path){var u='https://api.github.com/repos/'+this.repo+'/contents/'+String(path||'').replace(/^\/+/, '')+'?ref='+encodeURIComponent(this.branch)+'&_t='+Date.now();var t=fetch(u,{timeout:20000,headers:{Accept:'application/vnd.github+json','Cache-Control':'no-cache, no-store, max-age=0',Pragma:'no-cache'}});var j=JSON.parse(String(t||'{}'));if(!j||!j.content)throw new Error('GitHub API读取失败：'+path);return j;},
apiText:function(path){try{return this.rawText(path);}catch(e1){try{return base64Decode(String(this.apiJson(path).content).replace(/\s+/g,''));}catch(e2){throw new Error('云端读取失败：'+path+'；Raw='+String(e1.message||e1)+'；API='+String(e2.message||e2));}}},
apiBytes:function(path){return java.util.Base64.getDecoder().decode(String(this.apiJson(path).content).replace(/\s+/g,''));},
sha256:function(bytes){var md=java.security.MessageDigest.getInstance('SHA-256'),a=md.digest(bytes),s='';for(var i=0;i<a.length;i++){var v=a[i];if(v<0)v+=256;var h=v.toString(16);if(h.length<2)h='0'+h;s+=h;}return s;},
unzipRule:function(bytes){var zis=new java.util.zip.ZipInputStream(new java.io.ByteArrayInputStream(bytes)),e,b=null;while((e=zis.getNextEntry())!==null){var n=String(e.getName()||'');if(n==='rule.json'||/\/rule\.json$/i.test(n)){b=new java.io.ByteArrayOutputStream();var buf=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,4096),k;while((k=zis.read(buf))>0)b.write(buf,0,k);break;}}zis.close();if(b===null)throw new Error('hkzip中未找到rule.json');return String(new java.lang.String(b.toByteArray(),'UTF-8'));},
safeJson:function(s,f){try{return JSON.parse(String(s||''));}catch(e){return f;}},getSetting:function(k,d){return getItem(this.statePrefix+k,d==null?'':String(d));},setSetting:function(k,v){setItem(this.statePrefix+k,String(v==null?'':v));},cacheMs:function(){var n=Number(this.getSetting('cache_ms',this.defaultCacheMs));return n>=0?n:this.defaultCacheMs;},
manifest:function(force){var now=Date.now(),ts=Number(getItem(this.cacheTsKey,'0')||0),cached=getItem(this.cacheKey,''),stale=cached?this.safeJson(cached,null):null;if(!force&&now-ts<this.cacheMs()&&stale&&Array.isArray(stale.items))return stale;try{var x=JSON.parse(this.apiText(this.manifestPath));if(!x||!Array.isArray(x.items))throw new Error('manifest格式错误');setItem(this.cacheKey,JSON.stringify(x));setItem(this.cacheTsKey,String(now));return x;}catch(e){if(stale&&Array.isArray(stale.items))return stale;throw e;}},clearManifestCache:function(){clearItem(this.cacheKey);clearItem(this.cacheTsKey);},lastManifestTime:function(){return Number(getItem(this.cacheTsKey,'0')||0);},
categoryName:function(id){var m={video:'视频',comic:'漫画',cloud:'网盘',tools:'工具',aggregate:'聚合',other:'其它'};return m[String(id||'')]||String(id||'其它');},normalizeItem:function(x,index){x=x||{};var c=String(x.category||'other');return{id:String(x.id||('item-'+index)),name:String(x.name||'未命名'),version:String(x.version||''),desc:String(x.desc||''),path:String(x.path||''),codec:String(x.codec||''),bytes:x.bytes,sha256:String(x.sha256||''),icon:String(x.icon||''),category:c,categoryName:String(x.categoryName||this.categoryName(c)),subCategory:String(x.subCategory||'其它'),tags:Array.isArray(x.tags)?x.tags.slice():[],mode:String(x.mode||'local'),updatedAt:String(x.updatedAt||''),sort:Number(x.sort==null?index:x.sort),featured:!!x.featured,raw:x};},items:function(force){var self=this,m=this.manifest(!!force);return(m.items||[]).map(function(x,i){return self.normalizeItem(x,i);});},
fallbackIcon:function(item){var m={video:'fallback_video.svg',comic:'fallback_comic.svg',cloud:'fallback_cloud.svg',tools:'fallback_tools.svg',aggregate:'fallback_aggregate.svg',other:'fallback_other.svg'};return this.iconRoot+(m[item&&item.category]||m.other);},iconOf:function(item){return item&&item.icon?String(item.icon):this.fallbackIcon(item);},
readList:function(k){var a=this.safeJson(getItem(k,'[]'),[]);return Array.isArray(a)?a:[];},writeList:function(k,a){setItem(k,JSON.stringify(a||[]));},
recordRecent:function(item){var a=this.readList(this.recentKey),id=String(item.id||item.name||'');a=a.filter(function(x){return String(x.id||'')!==id;});a.unshift({id:id,name:item.name,version:item.version,time:Date.now()});if(a.length>30)a=a.slice(0,30);this.writeList(this.recentKey,a);},recentIds:function(){return this.readList(this.recentKey).map(function(x){return String(x.id||'');});},clearRecent:function(){clearItem(this.recentKey);},
favIds:function(){return this.readList(this.favKey).map(String);},isFav:function(item){return this.favIds().indexOf(String(item.id||''))>=0;},toggleFav:function(item){var id=String(item.id||''),a=this.favIds(),i=a.indexOf(id),on;if(!id)return false;if(i>=0){a.splice(i,1);on=false;}else{a.unshift(id);on=true;}this.writeList(this.favKey,a);return on;},clearFavorites:function(){clearItem(this.favKey);},
installedMap:function(){var o=this.safeJson(getItem(this.installedKey,'{}'),{});return o&&typeof o==='object'?o:{};},recordInstalled:function(item){var o=this.installedMap();o[item.id]={version:item.version,time:Date.now(),name:item.name};setItem(this.installedKey,JSON.stringify(o));},installedVersion:function(item){var x=this.installedMap()[item.id];return x&&x.version?String(x.version):'';},clearInstalled:function(){clearItem(this.installedKey);},removeInstalled:function(id){var o=this.installedMap();delete o[String(id||'')];setItem(this.installedKey,JSON.stringify(o));},
versionCmp:function(a,b){a=String(a||'').replace(/^v/i,'').replace(/^remote-/,'');b=String(b||'').replace(/^v/i,'').replace(/^remote-/,'');var aa=a.split(/[^0-9A-Za-z]+/),bb=b.split(/[^0-9A-Za-z]+/),n=Math.max(aa.length,bb.length);for(var i=0;i<n;i++){var x=aa[i]||'0',y=bb[i]||'0',nx=Number(x),ny=Number(y);if(!isNaN(nx)&&!isNaN(ny)){if(nx!==ny)return nx>ny?1:-1;}else if(x!==y)return x>y?1:-1;}return 0;},statusOf:function(item){var v=this.installedVersion(item);if(!v)return'未记录';return this.versionCmp(item.version,v)>0?'可更新':'已同步';},findById:function(id,force){id=String(id||'');var a=this.items(!!force);for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;},
recordSearch:function(kw){kw=String(kw||'').trim();if(!kw)return;var a=this.readList(this.searchHistoryKey).filter(function(x){return String(x)!==kw;});a.unshift(kw);if(a.length>12)a=a.slice(0,12);this.writeList(this.searchHistoryKey,a);},searchHistory:function(){return this.readList(this.searchHistoryKey).map(String);},clearSearchHistory:function(){clearItem(this.searchHistoryKey);},
recordImportHistory:function(item){var a=this.readList(this.importHistoryKey),id=String(item.id||'');a=a.filter(function(x){return String(x.id||'')!==id;});a.unshift({id:id,name:item.name,version:item.version,time:Date.now()});if(a.length>40)a=a.slice(0,40);this.writeList(this.importHistoryKey,a);},importHistory:function(){return this.readList(this.importHistoryKey);},clearImportHistory:function(){clearItem(this.importHistoryKey);},
importRule:function(raw){try{var x=typeof raw==='string'?JSON.parse(raw):raw;x=x&&x.raw?x.raw:x;if(!x)throw new Error('规则元数据为空');var item=this.normalizeItem(x,0);this.recordRecent(item);var ret;if(x.codec==='hkzip'){var b=this.apiBytes(x.path||'');if(x.bytes&&Number(x.bytes)!==b.length)return'toast://hkzip长度校验失败';if(x.sha256&&this.sha256(b).toLowerCase()!==String(x.sha256).toLowerCase())return'toast://hkzip SHA256校验失败';var o=JSON.parse(this.unzipRule(b));if(!o||!o.title)return'toast://rule.json内容无效';ret='海阔视界，首页频道￥home_rule￥'+JSON.stringify(o);}else{ret=this.apiText(x.path||'');if(!ret||ret.indexOf('海阔视界')!==0)return'toast://规则文件格式错误';}this.recordInstalled(item);this.recordImportHistory(item);return ret;}catch(e){return'toast://导入失败：'+String(e.message||e);}},
stats:function(items){var out={all:items.length,remote:0,local:0,installed:0,updates:0,favorites:this.favIds().length,recent:this.recentIds().length};for(var i=0;i<items.length;i++){var x=items[i];if(x.mode==='remote')out.remote++;else out.local++;var st=this.statusOf(x);if(st!=='未记录')out.installed++;if(st==='可更新')out.updates++;}return out;}
};

} catch(e) { throw new Error("本地模块 repository 加载失败："+String(e&&e.message||e)); }

/* filter apps/tools/rule-repo/releases/3.4.0/filter.js sha256:7eb93794f7173f5ef8c1f2fe7b1cea1c6441d34c86e9fb12f7726fa43131f759 */
try {
/* 我的规则仓库 v3.4.0 - filter/search/category layer */
(function(R){
R.filterState=function(){return{keyword:String(getMyVar('hc_tk_local_repo_kw','')||'').trim(),view:String(getMyVar('hc_tk_local_repo_view','all')||'all'),category:String(getMyVar('hc_tk_local_repo_category','all')||'all'),subCategory:String(getMyVar('hc_tk_local_repo_sub','all')||'all'),tag:String(getMyVar('hc_tk_local_repo_tag','all')||'all'),sort:String(getMyVar('hc_tk_local_repo_sort','default')||'default'),mode:String(getMyVar('hc_tk_local_repo_mode','all')||'all')};};
R.matchKeyword=function(item,kw){kw=String(kw||'').trim().toLowerCase();if(!kw)return true;var hay=[item.name,item.version,item.desc,item.categoryName,item.subCategory,(item.tags||[]).join(' '),item.mode].join(' ').toLowerCase(),p=kw.split(/\s+/).filter(Boolean);for(var i=0;i<p.length;i++)if(hay.indexOf(p[i])<0)return false;return true;};
R.applyFilters=function(items,state){state=state||this.filterState();var self=this,favs=this.favIds(),recent=this.recentIds(),installed=this.installedMap();var a=items.filter(function(x){if(state.view==='installed'&&!installed[x.id])return false;if(state.view==='updates'&&self.statusOf(x)!=='可更新')return false;if(state.view==='favorites'&&favs.indexOf(x.id)<0)return false;if(state.view==='recent'&&recent.indexOf(x.id)<0)return false;if(state.category!=='all'&&x.category!==state.category)return false;if(state.subCategory!=='all'&&x.subCategory!==state.subCategory)return false;if(state.tag!=='all'&&(x.tags||[]).indexOf(state.tag)<0)return false;if(state.mode!=='all'&&x.mode!==state.mode)return false;return self.matchKeyword(x,state.keyword);});if(state.view==='recent'){var order={};recent.forEach(function(id,i){order[id]=i;});a.sort(function(x,y){return(order[x.id]==null?9999:order[x.id])-(order[y.id]==null?9999:order[y.id]);});return a;}if(state.sort==='name')a.sort(function(x,y){return x.name.localeCompare(y.name);});else if(state.sort==='updated')a.sort(function(x,y){return String(y.updatedAt||'').localeCompare(String(x.updatedAt||''));});else if(state.sort==='version')a.sort(function(x,y){return self.versionCmp(y.version,x.version);});else a.sort(function(x,y){return x.sort-y.sort;});return a;};
R.categoryCounts=function(items){var out={all:items.length};items.forEach(function(x){out[x.category]=(out[x.category]||0)+1;});return out;};
R.categories=function(items){var count=this.categoryCounts(items),b=[{id:'all',name:'全部'},{id:'video',name:'视频'},{id:'comic',name:'漫画'},{id:'cloud',name:'网盘'},{id:'tools',name:'工具'},{id:'aggregate',name:'聚合'}];return b.filter(function(x){return x.id==='all'||count[x.id];}).map(function(x){x.count=count[x.id]||0;return x;});};
R.subCategoryCounts=function(items,category){var o={};items.forEach(function(x){if(category!=='all'&&x.category!==category)return;o[x.subCategory]=(o[x.subCategory]||0)+1;});return o;};
R.subCategories=function(items,category){var c=this.subCategoryCounts(items,category),a=[{id:'all',name:'全部子类',count:Object.keys(c).reduce(function(n,k){return n+c[k];},0)}];Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).forEach(function(k){a.push({id:k,name:k,count:c[k]});});return a;};
R.tagsFor=function(items,state){var c={};items.forEach(function(x){if(state.category!=='all'&&x.category!==state.category)return;if(state.subCategory!=='all'&&x.subCategory!==state.subCategory)return;if(state.mode!=='all'&&x.mode!==state.mode)return;(x.tags||[]).forEach(function(t){c[t]=(c[t]||0)+1;});});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).slice(0,24).map(function(t){return{name:t,count:c[t]};});};
R.popularTags=function(items,limit){var c={};items.forEach(function(x){(x.tags||[]).forEach(function(t){c[t]=(c[t]||0)+1;});});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).slice(0,limit||10).map(function(t){return{name:t,count:c[t]};});};
R.filterSummary=function(state){state=state||this.filterState();var p=[];if(state.category!=='all')p.push('分类 '+this.categoryName(state.category));if(state.subCategory!=='all')p.push('子类 '+state.subCategory);if(state.tag!=='all')p.push('#'+state.tag);if(state.mode!=='all')p.push(state.mode==='remote'?'远程':'本地');if(state.sort!=='default')p.push({updated:'最近更新',name:'名称',version:'版本'}[state.sort]||state.sort);return p.length?p.join(' · '):'全部程序 · 默认排序';};
R.clearAdvancedFilters=function(){['hc_tk_local_repo_sub','hc_tk_local_repo_tag','hc_tk_local_repo_sort','hc_tk_local_repo_mode'].forEach(function(k){clearMyVar(k);});};
R.clearAllFilters=function(){['hc_tk_local_repo_kw','hc_tk_local_repo_view','hc_tk_local_repo_category','hc_tk_local_repo_sub','hc_tk_local_repo_tag','hc_tk_local_repo_sort','hc_tk_local_repo_mode'].forEach(function(k){clearMyVar(k);});};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 filter 加载失败："+String(e&&e.message||e)); }

/* stabilityPatch apps/tools/rule-repo/releases/3.4.3/stability_patch.js sha256:ed6596606e72388eafd2aca0981fbd1bf3b463ff6a3044282242b475bcd5315a */
try {
/* 我的规则仓库 v3.4.3 stability patch */
if(typeof HikerRuleRepo==='object'){
  HikerRuleRepo.version='3.4.3';
  HikerRuleRepo.build=343;
  HikerRuleRepo.stableBuild=true;
  HikerRuleRepo.defaultCacheMs=1800000;

  HikerRuleRepo.rawText=function(path){
    var t=fetch(this.rawUrl(path),{
      timeout:20000,
      headers:{'Cache-Control':'no-cache'}
    });
    t=String(t==null?'':t);
    if(!t||/^\s*\{\s*"message"\s*:/i.test(t)||/^\s*<!doctype\b/i.test(t)||/^\s*<html\b/i.test(t)||/^\s*(Too Many Requests|Bad Gateway|Service Unavailable|Gateway Timeout)/i.test(t)){
      throw new Error('Raw读取失败：'+path);
    }
    return t;
  };

  HikerRuleRepo.apiText=function(path){
    var eApi=null,eRaw=null;
    try{
      return base64Decode(String(this.apiJson(path).content).replace(/\s+/g,''));
    }catch(e1){eApi=e1;}
    try{
      return this.rawText(path);
    }catch(e2){eRaw=e2;}
    throw new Error('云端读取失败：'+path+'；API='+String(eApi&&(eApi.message||eApi)||'')+'；Raw='+String(eRaw&&(eRaw.message||eRaw)||''));
  };

  HikerRuleRepo.manifest=function(force){
    var now=Date.now(),ts=Number(getItem(this.cacheTsKey,'0')||0),cached=getItem(this.cacheKey,''),stale=cached?this.safeJson(cached,null):null;
    if(!force&&stale&&Array.isArray(stale.items)&&now-ts<this.cacheMs())return stale;
    try{
      var x=JSON.parse(this.apiText(this.manifestPath));
      if(!x||!Array.isArray(x.items))throw new Error('manifest格式错误');
      setItem(this.cacheKey,JSON.stringify(x));
      setItem(this.cacheTsKey,String(now));
      return x;
    }catch(e){
      if(stale&&Array.isArray(stale.items))return stale;
      throw e;
    }
  };
}

} catch(e) { throw new Error("本地模块 stabilityPatch 加载失败："+String(e&&e.message||e)); }

/* management apps/tools/rule-repo/releases/3.5.0-rc1/management.js sha256:c49966dc2337384dd9740954f588c40ed799b88d03a12392ac4d4b942e0f0a13 */
try {
/* 我的规则仓库 v3.5.0 - state backup and batch management */
(function(R){
R.selectionKey='hc_tk_local_repo_selection_v35';
R.batchModeKey='hc_tk_local_repo_batch_mode_v35';
R.selectedIds=function(){return this.readList(this.selectionKey).map(String);};
R.isSelected=function(item){return this.selectedIds().indexOf(String(item&&item.id||''))>=0;};
R.toggleSelected=function(item){var id=String(item&&item.id||''),a=this.selectedIds(),i=a.indexOf(id),on=false;if(!id)return false;if(i>=0)a.splice(i,1);else{a.push(id);on=true;}this.writeList(this.selectionKey,a);return on;};
R.clearSelection=function(){clearItem(this.selectionKey);};
R.batchMode=function(){return getMyVar(this.batchModeKey,'0')==='1';};
R.setBatchMode=function(on){putMyVar(this.batchModeKey,on?'1':'0');if(!on)this.clearSelection();};
R.batchFavorite=function(on){var ids=this.selectedIds(),f=this.favIds(),count=0;ids.forEach(function(id){var i=f.indexOf(id);if(on&&i<0){f.push(id);count++;}else if(!on&&i>=0){f.splice(i,1);count++;}});this.writeList(this.favKey,f);return count;};
R.batchClearInstalled=function(){var ids=this.selectedIds(),o=this.installedMap(),count=0;ids.forEach(function(id){if(o[id]){delete o[id];count++;}});setItem(this.installedKey,JSON.stringify(o));return count;};
R.stateSnapshot=function(){var s=this.filterState?this.filterState():{};return{schema:1,id:'rule-repo-state',createdAt:Date.now(),core:{version:this.version,build:this.build},favorites:this.favIds(),installed:this.installedMap(),recent:this.readList(this.recentKey),searchHistory:this.searchHistory(),importHistory:this.importHistory(),settings:{cache_ms:this.getSetting('cache_ms',String(this.defaultCacheMs))},filters:s};};
R.exportState=function(){return JSON.stringify(this.stateSnapshot());};
R.restoreState=function(text){var x=this.safeJson(text,null);if(!x||x.id!=='rule-repo-state')throw new Error('备份格式不正确');if(Array.isArray(x.favorites))this.writeList(this.favKey,x.favorites);if(x.installed&&typeof x.installed==='object')setItem(this.installedKey,JSON.stringify(x.installed));if(Array.isArray(x.recent))this.writeList(this.recentKey,x.recent);if(Array.isArray(x.searchHistory))this.writeList(this.searchHistoryKey,x.searchHistory);if(Array.isArray(x.importHistory))this.writeList(this.importHistoryKey,x.importHistory);if(x.settings&&x.settings.cache_ms!=null)this.setSetting('cache_ms',String(x.settings.cache_ms));var f=x.filters||{},map={keyword:'hc_tk_local_repo_kw',view:'hc_tk_local_repo_view',category:'hc_tk_local_repo_category',subCategory:'hc_tk_local_repo_sub',tag:'hc_tk_local_repo_tag',sort:'hc_tk_local_repo_sort',mode:'hc_tk_local_repo_mode'};Object.keys(map).forEach(function(k){if(f[k]!=null)putMyVar(map[k],String(f[k]));});return true;};
R.lastImportedTime=function(item){var id=String(item&&item.id||''),a=this.importHistory();for(var i=0;i<a.length;i++)if(String(a[i].id||'')===id)return Number(a[i].time||0);return 0;};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 management 加载失败："+String(e&&e.message||e)); }

/* taxonomyPatch apps/tools/rule-repo/releases/3.5.0-rc2/taxonomy_patch.js sha256:02d9a675d2b5b0698620db1b6cf6908eb6224ddfb070fe4eb0feb3049cfa40e0 */
try {
/* 我的规则仓库 v3.5.0-rc2 - fixed primary taxonomy */
(function(R){
R.categories=function(items){
  var count=this.categoryCounts(items),base=[
    {id:'all',name:'全部'},
    {id:'video',name:'视频'},
    {id:'comic',name:'漫画'},
    {id:'cloud',name:'网盘'},
    {id:'tools',name:'工具'},
    {id:'aggregate',name:'聚合'}
  ];
  return base.map(function(x){return{id:x.id,name:x.name,count:count[x.id]||0};});
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 taxonomyPatch 加载失败："+String(e&&e.message||e)); }

/* repositoryPatch apps/tools/rule-repo/releases/3.5.0-rc4/repository_patch.js sha256:d803aaf77567fbebc95481ef06faaa3f450a47dc7e0b1f981c33d2485f9bff4b */
try {
/* 我的规则仓库 v3.5.0-rc4 - smart cloud index freshness + generic channel groups */
(function(R){
R.manifestMetaPath='manifest_meta.json';
R.manifestRevisionKey=R.statePrefix+'manifest_revision';
R.manifestProbeTsKey=R.statePrefix+'manifest_probe_ts';
R.defaultProbeMs=60000;
R.probeMs=function(){var n=Number(this.getSetting('probe_ms',String(this.defaultProbeMs)));return n>=0?n:this.defaultProbeMs;};
R._baseNormalizeItem=R.normalizeItem;
R.normalizeItem=function(x,index){var o=this._baseNormalizeItem(x,index);x=x||{};o.entryType=String(x.entryType||'app');o.channelsPath=String(x.channelsPath||'');o.badge=String(x.badge||'');return o;};
R._saveManifest=function(x,now){setItem(this.cacheKey,JSON.stringify(x));setItem(this.cacheTsKey,String(now));var rev=String(x&&x.revision||'');if(rev)setItem(this.manifestRevisionKey,rev);return x;};
R._fetchManifestFresh=function(now,stale){try{var x=JSON.parse(this.apiText(this.manifestPath));if(!x||!Array.isArray(x.items))throw new Error('manifest格式错误');return this._saveManifest(x,now);}catch(e){if(stale&&Array.isArray(stale.items))return stale;throw e;}};
R.manifest=function(force){var now=Date.now(),ts=Number(getItem(this.cacheTsKey,'0')||0),cached=getItem(this.cacheKey,''),stale=cached?this.safeJson(cached,null):null,valid=stale&&Array.isArray(stale.items),age=now-ts;if(force||!valid||age>=this.cacheMs())return this._fetchManifestFresh(now,stale);
var probe=this.probeMs(),pts=Number(getItem(this.manifestProbeTsKey,'0')||0);if(probe<=0||now-pts<probe)return stale;setItem(this.manifestProbeTsKey,String(now));
try{var meta=JSON.parse(this.apiText(this.manifestMetaPath)),remote=String(meta&&meta.revision||''),local=String(getItem(this.manifestRevisionKey,String(stale.revision||''))||'');if(remote&&remote!==local)return this._fetchManifestFresh(now,stale);if(remote&&!local)setItem(this.manifestRevisionKey,remote);}catch(e){}
return stale;};
R.clearManifestCache=function(){clearItem(this.cacheKey);clearItem(this.cacheTsKey);clearItem(this.manifestRevisionKey);clearItem(this.manifestProbeTsKey);};
R.entryStatus=function(item){if(item&&item.entryType==='channel-group')return'多版本';return this.statusOf(item);};
R._baseStats=R.stats;
R.stats=function(items){var out={all:items.length,remote:0,local:0,installed:0,updates:0,favorites:this.favIds().length,recent:this.recentIds().length,groups:0};for(var i=0;i<items.length;i++){var x=items[i];if(x.mode==='remote')out.remote++;else out.local++;if(x.entryType==='channel-group'){out.groups++;continue;}var st=this.statusOf(x);if(st!=='未记录')out.installed++;if(st==='可更新')out.updates++;}return out;};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 repositoryPatch 加载失败："+String(e&&e.message||e)); }

/* repositoryResilience apps/tools/rule-repo/releases/3.5.0-rc8/repository_resilience.js sha256:a861e0f122bd06e05095c867094fe81db038486d849fae8361d6985fd4c72d24 */
try {
/* 我的规则仓库 v3.5.0-rc8 - cloud resilience + transactional sync */
(function(R){
R.cloudStateKey=function(name){return this.statePrefix+'cloud_'+name;};
R._validCloudText=function(path,t){
  t=String(t==null?'':t);
  if(!t)throw new Error('空响应');
  if(/^\s*<!doctype\b/i.test(t)||/^\s*<html\b/i.test(t)||/^\s*(Too Many Requests|Bad Gateway|Service Unavailable|Gateway Timeout)/i.test(t)||/^\s*\{\s*"message"\s*:/i.test(t))throw new Error('服务返回错误页');
  if(/\.json(?:$|\?)/i.test(String(path||''))){try{JSON.parse(t);}catch(e){throw new Error('JSON响应无效');}}
  return t;
};
R._rememberCloud=function(source,error){
  if(source){setItem(this.cloudStateKey('source'),String(source));setItem(this.cloudStateKey('ok_ts'),String(Date.now()));}
  if(error!==undefined)setItem(this.cloudStateKey('last_error'),String(error||''));
};
R.lastCloudSource=function(){return getItem(this.cloudStateKey('source'),'--');};
R.lastCloudError=function(){return getItem(this.cloudStateKey('last_error'),'');};
R._fetchTextUrl=function(url,path,source){var t=fetch(url,{timeout:20000,headers:{'Cache-Control':'no-cache, no-store, max-age=0',Pragma:'no-cache'}});t=this._validCloudText(path,t);this._rememberCloud(source,'');return t;};
R.cdnUrl=function(path){return'https://cdn.jsdelivr.net/gh/'+this.repo+'@'+this.branch+'/'+String(path||'').replace(/^\/+/, '')+'?t='+Date.now();};
R.webRawUrl=function(path){return'https://github.com/'+this.repo+'/raw/refs/heads/'+this.branch+'/'+String(path||'').replace(/^\/+/, '')+'?t='+Date.now();};
R.apiText=function(path){
  var errs=[];
  try{var a=base64Decode(String(this.apiJson(path).content).replace(/\s+/g,''));a=this._validCloudText(path,a);this._rememberCloud('GitHub API','');return a;}catch(e1){errs.push('API '+String(e1.message||e1));}
  try{return this._fetchTextUrl(this.rawUrl(path),path,'GitHub Raw');}catch(e2){errs.push('Raw '+String(e2.message||e2));}
  try{return this._fetchTextUrl(this.cdnUrl(path),path,'jsDelivr');}catch(e3){errs.push('CDN '+String(e3.message||e3));}
  try{return this._fetchTextUrl(this.webRawUrl(path),path,'GitHub Web Raw');}catch(e4){errs.push('WebRaw '+String(e4.message||e4));}
  var msg='云端读取失败：'+path+'；'+errs.join('；');this._rememberCloud('',msg);throw new Error(msg);
};
R._readManifestCache=function(){var cached=getItem(this.cacheKey,''),stale=cached?this.safeJson(cached,null):null;return stale&&Array.isArray(stale.items)?stale:null;};
R._fetchManifestStrict=function(now){var x=JSON.parse(this.apiText(this.manifestPath));if(!x||!Array.isArray(x.items))throw new Error('manifest格式错误');this._saveManifest(x,now||Date.now());return x;};
R._fetchManifestFresh=function(now,stale){try{return this._fetchManifestStrict(now);}catch(e){if(stale&&Array.isArray(stale.items)){setItem(this.cloudStateKey('fallback_ts'),String(Date.now()));setItem(this.cloudStateKey('last_error'),String(e.message||e));return stale;}throw e;}};
R.syncManifest=function(){
  var stale=this._readManifestCache();
  try{var x=this._fetchManifestStrict(Date.now());return{ok:true,fresh:true,manifest:x,source:this.lastCloudSource()};}
  catch(e){if(stale){setItem(this.cloudStateKey('fallback_ts'),String(Date.now()));setItem(this.cloudStateKey('last_error'),String(e.message||e));return{ok:true,fresh:false,usingCache:true,manifest:stale,error:String(e.message||e)};}return{ok:false,fresh:false,error:String(e.message||e)};}
};
R.manifest=function(force){
  var now=Date.now(),ts=Number(getItem(this.cacheTsKey,'0')||0),stale=this._readManifestCache(),valid=!!stale,age=now-ts;
  if(force)return this._fetchManifestFresh(now,stale);
  if(valid&&age<this.cacheMs()){
    var probe=this.probeMs(),pts=Number(getItem(this.manifestProbeTsKey,'0')||0);if(probe<=0||now-pts<probe)return stale;setItem(this.manifestProbeTsKey,String(now));
    try{var meta=JSON.parse(this.apiText(this.manifestMetaPath)),remote=String(meta&&meta.revision||''),local=String(getItem(this.manifestRevisionKey,String(stale.revision||''))||'');if(remote&&remote!==local)return this._fetchManifestFresh(now,stale);if(remote&&!local)setItem(this.manifestRevisionKey,remote);}catch(e){}
    return stale;
  }
  return this._fetchManifestFresh(now,stale);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 repositoryResilience 加载失败："+String(e&&e.message||e)); }

/* productState apps/tools/rule-repo/releases/3.5.0-rc5/product_state.js sha256:36fcb41a8ff9df2939c97b27697214c2eea12a28a44956a2181c1270a5dd3a85 */
try {
/* 我的规则仓库 v3.5.0-rc5 - product state / activity layer */
(function(R){
R.openHistoryKey=R.statePrefix+'open_history_v1';
R.noticeSeenKey=R.statePrefix+'notice_seen_v1';
R.readOpenHistory=function(){return this.readList(this.openHistoryKey);};
R.recordOpen=function(item){if(!item)return;var id=String(item.id||''),a=this.readOpenHistory().filter(function(x){return String(x.id||'')!==id;});a.unshift({id:id,name:String(item.name||''),version:String(item.version||''),time:Date.now()});if(a.length>20)a=a.slice(0,20);this.writeList(this.openHistoryKey,a);this.recordRecent(item);};
R.openHistoryIds=function(){return this.readOpenHistory().map(function(x){return String(x.id||'');});};
R.lastOpenedTime=function(item){var id=String(item&&item.id||''),a=this.readOpenHistory();for(var i=0;i<a.length;i++)if(String(a[i].id||'')===id)return Number(a[i].time||0);return 0;};
R.openRule=function(item){this.recordOpen(item);var title=String(item&&item.raw&&item.raw.openTitle||item&&item.openTitle||item&&item.name||'').replace(/\|/g,'');return 'hiker://home@'+title+'||hiker://home';};
R.clearOpenHistory=function(){clearItem(this.openHistoryKey);};
R.favoriteItems=function(items){var ids=this.favIds(),map={};ids.forEach(function(id,i){map[String(id)]=i;});return(items||[]).filter(function(x){return map[x.id]!=null;}).sort(function(a,b){return map[a.id]-map[b.id];});};
R.recentItems=function(items,limit){var ids=this.openHistoryIds(),m={};(items||[]).forEach(function(x){m[x.id]=x;});var out=[];ids.forEach(function(id){if(m[id])out.push(m[id]);});return out.slice(0,limit||5);};
R.actionSummary=function(items){var stats=this.stats(items||[]),recent=this.recentItems(items||[],1);return{updates:stats.updates||0,favorites:stats.favorites||0,recent:recent.length?recent[0]:null,lastSync:this.lastManifestTime(),revision:String(getItem(this.manifestRevisionKey,'')||'')};};
R.stateSnapshot=(function(base){return function(){var s=base.call(this);s.openHistory=this.readOpenHistory();s.schema=2;return s;};})(R.stateSnapshot);
R.restoreState=(function(base){return function(text){var x=this.safeJson(text,null);var ok=base.call(this,text);if(x&&Array.isArray(x.openHistory))this.writeList(this.openHistoryKey,x.openHistory);return ok;};})(R.restoreState);
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 productState 加载失败："+String(e&&e.message||e)); }

/* design apps/tools/rule-repo/releases/3.5.0-rc6/design.js sha256:e259872f0743c1ff59202aba93c6e521c79519b949eb2a9826022ee450f67038 */
try {
/* 我的规则仓库 v3.5.0-rc6 - product design system */
(function(R){
R.uiAssetRoot='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/tools/rule-repo/assets/ui/';
R.uiIcon=function(name){return this.uiAssetRoot+name+'.svg';};
R.isTestChannel=function(){return String(this.statePrefix||'').indexOf('test')>=0;};
R.productTitle=function(){return this.isTestChannel()?'我的规则仓库·测试版':'我的规则仓库';};
R.cleanVersion=function(v){return String(v||'').replace(/^remote-/,'').replace(/^stable-/,'');};
R.displayStatus=function(item){if(item&&item.entryType==='channel-group')return'多版本';var s=this.statusOf(item);return s==='可更新'?'有新版本':(s==='已同步'?'已导入':'未导入');};
R.navPages={home:'hiker://page/ruleRepoHome?rule=&simple=true',category:'hiker://page/ruleRepoCategory?rule=&simple=true',search:'hiker://page/ruleRepoSearch?rule=&simple=true',updates:'hiker://page/ruleRepoUpdates?rule=&simple=true',settings:'hiker://page/ruleRepoSettings?rule=&simple=true'};
R.pushNav=function(d,active){var nav=[['首页','home','home'],['分类','category','category'],['搜索','search','search'],['更新','updates','updates'],['设置','settings','settings']],self=this;nav.forEach(function(x){d.push({title:(active===x[1]?'● ':'')+x[0],img:self.uiIcon(x[2]),pic_url:self.uiIcon(x[2]),url:self.navPages[x[1]],col_type:'icon_5',extra:{lineVisible:false}});});};
R.pushSection=function(d,title,desc){d.push({title:title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false,textAlign:'left'}});};
R.scopeChip=function(title,value,active,key){return{title:(String(active)===String(value)?'● ':'')+title,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false}};};
R.actionIcon=function(title,icon,url){return{title:title,img:this.uiIcon(icon),pic_url:this.uiIcon(icon),url:url||'hiker://empty',col_type:'icon_4',extra:{lineVisible:false}};};
R.hero=function(title,desc,img,url){return{title:title,desc:desc||'',img:img,pic_url:img,url:url||'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}};};
R.noticeKey=R.statePrefix+'ui_notice_355';
R.shouldShowUiNotice=function(){return getItem(this.noticeKey,'0')!=='1';};
R.markUiNoticeSeen=function(){setItem(this.noticeKey,'1');};
R.pushUiNotice=function(d){if(!this.shouldShowUiNotice())return;d.push({title:'界面已焕新',desc:'减少技术信息和重复按钮，突出常用操作、版本状态与最近使用。',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.markUiNoticeSeen();refreshPage(false);return'toast://已了解';}),col_type:'text_1',extra:{lineVisible:false}});};
R.formatShortTime=function(ts){var s=this.formatTime(ts);return s==='未记录'?'未记录':s.slice(5);};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 design 加载失败："+String(e&&e.message||e)); }

/* ui apps/tools/rule-repo/releases/3.5.0-rc6/ui.js sha256:7c7f4344e3c4d40ed848d54550e24049796292c855f27cce035ac487ed70bb4a */
try {
/* 我的规则仓库 v3.5.0-rc6 - app-store style cards */
(function(R){
R.itemCard=function(item){
  var group=item.entryType==='channel-group',st=this.displayStatus(item),fav=this.isFav(item),last=this.lastOpenedTime?this.lastOpenedTime(item):0,line1,line2;
  if(group){line1='正式版 / 测试版 · 统一入口';line2='进入后选择需要的版本';}
  else{line1=this.cleanVersion(item.version)+(st!=='未导入'?' · '+st:'');line2=String(item.desc||item.categoryName+' / '+item.subCategory);if(last)line2+=' · '+this.formatShortTime(last)+' 使用';}
  var extra={lineVisible:false,pageTitle:item.name,hc_tk_local_repo_item_id:item.id};
  if(!group)extra.longClick=[{title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},{title:st==='有新版本'?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},{title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}];
  return{title:(fav?'★ ':'')+item.name+(st==='有新版本'?'  ↑':''),desc:line1+'\n'+line2,img:this.iconOf(item),pic_url:this.iconOf(item),url:'hiker://page/ruleRepoDetail?rule=&simple=true',col_type:'icon_1_left_pic',extra:extra};
};
R.selectCard=function(item){var on=this.isSelected(item);return{title:(on?'✓ ':'○ ')+item.name,desc:this.cleanVersion(item.version)+' · '+this.displayStatus(item),img:this.iconOf(item),pic_url:this.iconOf(item),url:$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';r.toggleSelected(x);refreshPage(false);return'hiker://empty';},item.id),col_type:'icon_1_left_pic',extra:{lineVisible:false}};};
R.recentTile=function(item){return{title:item.name,img:this.iconOf(item),pic_url:this.iconOf(item),url:$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id),col_type:'icon_small_4',extra:{lineVisible:false}};};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 ui 加载失败："+String(e&&e.message||e)); }

/* uiFoundation apps/tools/rule-repo/releases/3.5.0-rc9/ui_foundation.js sha256:1f72a3768fe840528ed8e8806bc76a87deca992f81696eeefdcb7dd37b6a6a76 */
try {
/* 我的规则仓库 v3.5.0-rc9 - UI foundation compatibility contract */
(function(R){
R.pushSpacer=function(d){d.push({col_type:'blank_block'});};
R.pushEmpty=function(d,title,desc){d.push({title:title||'暂无内容',desc:desc||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});};
R.formatTime=function(ts){ts=Number(ts||0);if(!ts)return'未记录';try{var d=new Date(ts),p=function(n){return n<10?'0'+n:String(n);};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes());}catch(e){return'未记录';}};
R.modeText=function(mode){return mode==='remote'?'远程':(mode==='share'?'分享版':'本地');};
R.statusMark=function(item){var s=this.statusOf(item);return s==='可更新'?'↑ 可更新':(s==='已同步'?'✓ 已同步':'· 未记录');};
R.statCard=function(title,value,url){return{title:title+'  '+String(value),url:url||'hiker://empty',col_type:'text_4',extra:{lineVisible:false}};};
R.quickCard=function(title,url){return{title:title,url:url||'hiker://empty',col_type:'text_3',extra:{lineVisible:false}};};
R.categoryTab=function(title,id,active){return{title:(active===id?'● ':'')+title,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_home_category',v);refreshPage(false);return'hiker://empty';},id),extra:{lineVisible:false}};};
R.uiFoundationVersion='1.0.0';
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 uiFoundation 加载失败："+String(e&&e.message||e)); }

/* channelLocalPatch apps/tools/rule-repo/releases/3.5.2/channel_local_patch.js sha256:52a55b800300e3e94876ddd15a690e26c559534bd81bf9e66fbab7f00136547e */
try {
/* Rule Repo 3.5.2 build 364 - Stable/Test/Local channel runtime */
(function(R){
R.coreWrap=function(b64,call){
  return "js:var __b64="+JSON.stringify(String(b64||''))+";var __bytes=java.util.Base64.getDecoder().decode(__b64);var __gis=new java.util.zip.GZIPInputStream(new java.io.ByteArrayInputStream(__bytes));var __bos=new java.io.ByteArrayOutputStream();var __buf=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,4096);var __n;while((__n=__gis.read(__buf))>0){__bos.write(__buf,0,__n);}__gis.close();var __code=String(new java.lang.String(__bos.toByteArray(),'UTF-8'));eval(__code+'\\n'+"+JSON.stringify(String(call||''))+ ");";
};
R.auditJavdbLocal=function(text){
  text=String(text||'');
  var bad=['github.com','raw.githubusercontent.com','api.github.com','huoguotiankong','@users.noreply.github.com','/mnt/data','/home/','/Users/','Hankun8'],i;
  for(i=0;i<bad.length;i++)if(text.toLowerCase().indexOf(String(bad[i]).toLowerCase())>=0)throw new Error('本地版隐私检查未通过：'+bad[i]);
  if(/gh[pousr]_[0-9A-Za-z_]{20,}/.test(text))throw new Error('本地版隐私检查未通过：疑似 GitHub Token');
  if(/Bearer\s+[0-9A-Za-z._~+\/-]{16,}/i.test(text))throw new Error('本地版隐私检查未通过：疑似硬编码 Authorization');
  if(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text))throw new Error('本地版隐私检查未通过：疑似邮箱');
  return true;
};
R.buildJavdbLocal=function(x){
  x=x||{};
  var meta=JSON.parse(this.apiText(String(x.meta||'')));
  var rt=this.apiText(String(x.runtime||''));
  eval(rt);
  if(typeof JDBCLOUD!=='object')throw new Error('JavDB构建器加载失败');
  var core=JDBCLOUD.get('core',7,'hc_build_jdb_core_3941_b364');
  var cm=JDBCLOUD.customData();
  var o={},k;
  for(k in meta)if(meta.hasOwnProperty(k)&&k!=='home_call'&&k!=='pages_meta')o[k]=meta[k];
  o.title=String(x.localTitle||'JavDB v3 本地版');
  if(x.localRuleVersion)o.version=Number(x.localRuleVersion);
  if(x.stripAuthor)o.author='';
  o.find_rule=this.coreWrap(core,String(meta.home_call||'JDB.home();'));
  o.searchFind=String(cm.__searchFind||'');
  var pp=[],a=meta.pages_meta||[],i,p,q;
  for(i=0;i<a.length;i++){
    p=a[i]||{};
    q={col_type:String(p.col_type||'text_1'),name:String(p.name||''),path:String(p.path||'')};
    if(String(p.kind||'')==='core')q.rule=this.coreWrap(core,String(p.call||''));
    else q.rule=String(cm[String(p.key||p.path||'')]||'');
    if(!q.rule)throw new Error('页面模块缺失：'+q.path);
    pp.push(q);
  }
  o.pages=JSON.stringify(pp);
  var ret='海阔视界，首页频道￥home_rule￥'+JSON.stringify(o);
  this.auditJavdbLocal(ret);
  return ret;
};
R.retitleRemoteRule=function(x){
  var s=this.apiText(String(x.path||''));
  var mark='海阔视界，首页频道￥home_rule￥';
  if(s.indexOf(mark)!==0)throw new Error('远程规则格式错误');
  var o=JSON.parse(s.substring(mark.length));
  o.title=String(x.forcedTitle||x.name||o.title||'');
  if(x.forcedRuleVersion)o.version=Number(x.forcedRuleVersion);
  return mark+JSON.stringify(o);
};
R._channelLocalBaseImportRule=R.importRule;
R.importRule=function(raw){
  var x;
  try{
    x=typeof raw==='string'?JSON.parse(raw):raw;
    x=x&&x.raw?x.raw:x;
    if(x&&String(x.codec||'')==='javdb_local_build'){
      var localItem=this.normalizeItem(x,0);this.recordRecent(localItem);
      var localRet=this.buildJavdbLocal(x);
      this.recordInstalled(localItem);this.recordImportHistory(localItem);return localRet;
    }
    if(x&&String(x.codec||'')==='javdb_retitle_remote'){
      var remoteItem=this.normalizeItem(x,0);this.recordRecent(remoteItem);
      var remoteRet=this.retitleRemoteRule(x);
      this.recordInstalled(remoteItem);this.recordImportHistory(remoteItem);return remoteRet;
    }
  }catch(e){return 'toast://版本导入失败：'+String(e.message||e);}
  return this._channelLocalBaseImportRule(raw);
};
R.pushChannelCard=function(d,parent,c,recommended){
  var self=this,ch=String(c.channel||''),label=ch==='stable'?'正式版':(ch==='test'?'测试版':(ch==='local'?'本地版':'版本'));
  var badge=ch==='stable'?'稳定 · 推荐':(ch==='test'?'远程测试':(ch==='local'?'纯本地':'可用'));
  var raw={
    id:String(c.id||''),name:String(c.name||parent.name||''),version:String(c.version||''),desc:String(c.desc||''),path:String(c.path||''),
    codec:String(c.codec||''),meta:String(c.meta||''),runtime:String(c.runtime||''),localTitle:String(c.localTitle||''),localRuleVersion:c.localRuleVersion,
    stripAuthor:!!c.stripAuthor,forcedTitle:String(c.forcedTitle||''),forcedRuleVersion:c.forcedRuleVersion,bytes:c.bytes,sha256:String(c.sha256||''),
    category:parent.category,categoryName:parent.categoryName,subCategory:parent.subCategory,
    tags:['版本',ch==='stable'?'正式':(ch==='test'?'测试':(ch==='local'?'本地':'其它'))],mode:String(c.mode||'remote'),updatedAt:String(c.updatedAt||''),
    icon:String(c.icon||self.iconOf(parent)),openTitle:String(c.openTitle||c.name||parent.name||'')
  };
  var item=self.normalizeItem(raw,0),status=self.displayStatus(item),hl=Array.isArray(c.highlights)?c.highlights.slice(0,3):[];
  d.push({title:label+'  ·  '+badge,desc:String(c.displayVersion||c.version||'')+'\n'+String(c.desc||'')+(hl.length?'\n'+hl.join(' · '):''),img:String(c.icon||self.iconOf(parent)),pic_url:String(c.icon||self.iconOf(parent)),url:$('#noLoading#').lazyRule(function(z){return $.require('hiker://page/ruleRepoCore').importRule(z);},JSON.stringify(raw)),col_type:'icon_1_left_pic',extra:{lineVisible:false}});
  d.push({title:'导入'+label,url:$('#noLoading#').lazyRule(function(z){return $.require('hiker://page/ruleRepoCore').importRule(z);},JSON.stringify(raw)),col_type:'text_2',extra:{lineVisible:false}});
  d.push({title:'仓库记录  '+status,url:'hiker://empty',col_type:'text_2',extra:{lineVisible:false}});
  d.push({title:'更新于 '+String(c.updatedAt||'未标记'),url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});
};
R.channelPage=function(parent){
  setPageTitle(parent.name);var d=[],meta=this.channelMeta(parent),i,cs,stable=null,test=null,local=null;
  if(!meta){setResult([{title:'版本信息暂时不可用',desc:'请稍后重试，或返回首页后执行一次同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1'}]);return;}
  try{setPagePicUrl(this.iconOf(parent));}catch(e){}
  cs=meta.channels||[];
  for(i=0;i<cs.length;i++){
    if(cs[i].channel==='stable')stable=cs[i];
    else if(cs[i].channel==='test')test=cs[i];
    else if(cs[i].channel==='local')local=cs[i];
  }
  var coexist=String(parent.id||'')==='rule-repo'||!!(parent.raw&&parent.raw.allowCoexist);
  var heroDesc=coexist?'正式版与测试版独立并存':(local?'正式/测试同名覆盖 · 本地版独立并存':'正式版稳定使用 · 测试版覆盖体验');
  d.push(this.hero(parent.name,heroDesc,this.iconOf(parent),'hiker://empty'));
  var topType=local?'text_3':'text_2';
  if(stable)d.push({title:'Stable  '+String(stable.version||''),url:'hiker://empty',col_type:topType,extra:{lineVisible:false}});
  if(test)d.push({title:'Test  '+String(test.version||''),url:'hiker://empty',col_type:topType,extra:{lineVisible:false}});
  if(local)d.push({title:'Local  '+String(local.version||''),url:'hiker://empty',col_type:topType,extra:{lineVisible:false}});
  if(stable){this.pushSpacer(d);this.pushSection(d,'正式版','远程代码 · 稳定日常使用');this.pushChannelCard(d,parent,stable,true);}
  if(test){this.pushSpacer(d);this.pushSection(d,'测试版','远程代码 · 新功能与修复先行验证');this.pushChannelCard(d,parent,test,false);}
  if(local){this.pushSpacer(d);this.pushSection(d,'本地版','纯本地完整代码 · 独立安装');this.pushChannelCard(d,parent,local,false);}
  this.pushSpacer(d);
  if(coexist){
    d.push({title:'正式版与测试版可以同时保留',desc:'“我的规则仓库”承担自举恢复职责，因此是正式/测试分名并存的默认例外。',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
  }else if(local){
    d.push({title:'三版本关系',desc:'正式版与测试版使用相同规则名，导入时互相覆盖；本地版使用“'+String(parent.name||'')+' 本地版”，可以独立保留。',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
  }else{
    d.push({title:'切换版本就是覆盖安装',desc:'正式版与测试版保持相同程序名；测试异常时重新导入正式版覆盖恢复。',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
  }
  setResult(d);
};
R.build=364;
R.releaseLabel='Stable 3.5.2 · Build 364';
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 channelLocalPatch 加载失败："+String(e&&e.message||e)); }

/* installProbe apps/tools/rule-repo/releases/3.5.3-rc5/install_probe.js sha256:ecb1c9013a356bf0e4e75d6d2b7a85700c99a7e97db7d0147abeeb3473b0b64b */
try {
/* 我的规则仓库 3.5.3-rc5 - experimental installed-rule presence probe */
(function(R){
R.installProbeSchema='1.0.0';
R._presenceCache={};
R.installProbeEnabled=function(){return this.getSetting('install_probe','1')!=='0';};
R.clearPresenceCache=function(){this._presenceCache={};};
R.presenceTitle=function(item){
 if(!item)return'';
 if(String(item.id||'')==='rule-repo')return this.isTestChannel&&this.isTestChannel()?'我的规则仓库·测试版':'我的规则仓库';
 return String(item.raw&&item.raw.openTitle||item.openTitle||item.name||'').replace(/\|/g,'');
};
R.rulePresence=function(item){
 if(!item)return null;
 if(String(item.id||'')==='rule-repo')return true;
 if(!this.installProbeEnabled())return null;
 var title=this.presenceTitle(item);if(!title)return null;
 var key=String(item.id||title);if(Object.prototype.hasOwnProperty.call(this._presenceCache,key))return this._presenceCache[key];
 var result=null;
 try{
  var raw=request('hiker://home@'+title);
  result=!(raw===null||raw===undefined||String(raw)==='null'||String(raw)==='');
 }catch(e){result=null;}
 this._presenceCache[key]=result;return result;
};
R.actualStatus=function(item){
 if(item&&item.entryType==='channel-group')return'版本中心';
 var repoStatus=this.statusOf(item),present=this.rulePresence(item);
 if(repoStatus==='可更新'&&(present===true||this.installedVersion(item)))return'可更新';
 if(present===true)return repoStatus==='可更新'?'可更新':'已安装';
 if(present===false)return'未安装';
 if(repoStatus==='已同步')return'已记录';
 return'未安装';
};
R.actualInstalled=function(item){var p=this.rulePresence(item);if(p===true)return true;if(p===false)return false;return !!this.installedVersion(item);};
R.stats=(function(base){return function(items){
 var out=base.call(this,items||[]),installed=0,updates=0;
 for(var i=0;i<(items||[]).length;i++){
  var x=items[i];if(x.entryType==='channel-group'){if(this.actualInstalled(x))installed++;continue;}
  if(this.actualInstalled(x))installed++;
  if(this.actualStatus(x)==='可更新')updates++;
 }
 out.installed=installed;out.updates=updates;return out;
};})(R.stats);
R.applyFilters=(function(base){return function(items,state){
 state=state||this.filterState();
 if(state.view!=='installed')return base.call(this,items,state);
 var copy={keyword:state.keyword,view:'all',category:state.category,subCategory:state.subCategory,tag:state.tag,sort:state.sort,mode:state.mode},a=base.call(this,items,copy),self=this;
 return a.filter(function(x){return self.actualInstalled(x);});
};})(R.applyFilters);
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 installProbe 加载失败："+String(e&&e.message||e)); }

/* premiumUi apps/tools/rule-repo/releases/3.5.3-rc5/premium_ui.js sha256:9b929f7f76a6303e590fbd9ae3339dea8c319fbfd4f13cbd35a59922c207971e */
try {
/* 我的规则仓库 3.5.3-rc5 - Target UI 3.0 native renderer */
(function(R){
R.friendlyError=function(e){
 var s=String(e&&e.message||e||'');
 if(!s)return'暂时不可用，请稍后重试';
 if(/云端读取失败|manifest|network|timeout|HTTP|GitHub|Raw|jsDelivr/i.test(s))return'暂时无法连接云端，已保留最近一次可用数据';
 if(/找不到函数|undefined|not a function/i.test(s))return'页面组件加载异常，请到更新页重新加载测试版';
 return'操作没有完成，请稍后重试';
};
R.compactInfo=function(title,desc,url){return{title:String(title||''),desc:String(desc||''),url:url||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};};
R.primaryAction=function(title,url){return{title:String(title||''),url:url||'hiker://empty',col_type:'text_2',extra:{lineVisible:false,textAlign:'center'}};};
R.secondaryAction=function(title,url){return{title:String(title||''),url:url||'hiker://empty',col_type:'text_2',extra:{lineVisible:false,textAlign:'center'}};};
R.sectionLine=function(){return{col_type:'line_blank',url:'hiker://empty'};};
R.programLine=function(){return{col_type:'line',url:'hiker://empty'};};
R.metricIcon=function(view){var m={all:'category',installed:'installed',updates:'updates',favorites:'favorite'};return this.uiIcon(m[String(view)]||'category');};
R.metricCard=function(title,value,view,active,key){var on=String(active)===String(view);return{title:(on?'● ':'')+String(title)+' '+String(value),img:this.metricIcon(view),pic_url:this.metricIcon(view),col_type:'icon_4_card',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,id:'rule-repo-metric-'+String(view),cls:'rule-repo-metric'}};};
R.metricInfo=function(title,value){return{title:String(title)+' '+String(value),col_type:'text_4',url:'hiker://empty',extra:{lineVisible:false,textAlign:'center'}};};
R.scopeChip=function(title,value,active,key){var on=String(active)===String(value);return{title:(on?'● ':'')+String(title||''),col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false,id:'rule-repo-chip-'+String(key).replace(/[^a-zA-Z0-9_-]/g,'-')+'-'+String(value)}};};
R.categoryTile=function(title,count,id,active,key){var on=String(active)===String(id);return{title:(on?'● ':'')+String(title||'')+' '+String(count||0),col_type:'text_3',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);if(k==='hc_tk_local_repo_category'){clearMyVar('hc_tk_local_repo_sub');clearMyVar('hc_tk_local_repo_tag');}refreshPage(false);return'hiker://empty';},key,id),extra:{lineVisible:false}};};
R.quickAction=function(title,icon,url){return{title:String(title||''),img:this.uiIcon(icon),pic_url:this.uiIcon(icon),url:url||'hiker://empty',col_type:'icon_small_4',extra:{lineVisible:false}};};
R.quickAction5=function(title,icon,url){return{title:String(title||''),img:this.uiIcon(icon),pic_url:this.uiIcon(icon),url:url||'hiker://empty',col_type:'icon_5',extra:{lineVisible:false}};};
R.sectionToolbar=function(title,icon,url){return{title:String(title||''),img:this.uiIcon(icon||'filter'),pic_url:this.uiIcon(icon||'filter'),url:url||'hiker://empty',col_type:'text_icon',extra:{lineVisible:false}};};
R.safeDecodeKeyword=function(v){var s=String(v||'');try{return decodeURIComponent(s.replace(/\+/g,'%20'));}catch(e){return s;}};
R.premiumStatusText=function(item){if(this.actualStatus)return this.actualStatus(item);var s=this.displayStatus(item);if(item&&item.entryType==='channel-group')return'版本中心';return s==='有新版本'?'可更新':(s==='已导入'?'已记录':'未安装');};
R.statusLabel=function(item){var s=this.premiumStatusText(item);return s==='可更新'?'↑ 可更新':(s==='已安装'?'✓ 已安装':(s==='已记录'?'✓ 已记录':s));};
R.itemCard=function(item){
 var group=item.entryType==='channel-group',st=this.premiumStatusText(item),fav=this.isFav(item),last=this.lastOpenedTime?this.lastOpenedTime(item):0,meta='',desc='',tags=[];
 if(group){meta='正式版 / 测试版 / 本地版';desc='版本管理 · 更新 · 恢复';}
 else{meta=this.cleanVersion(item.version)+' · '+String(item.categoryName||'程序')+' · '+this.statusLabel(item);tags=(item.tags||[]).slice(0,3);desc=tags.length?tags.join(' / '):String(item.subCategory||item.desc||'');if(last)desc+=' · '+this.formatShortTime(last)+' 使用';}
 var extra={lineVisible:false,pageTitle:item.name,hc_tk_local_repo_item_id:item.id,id:'rule-repo-item-'+String(item.id),cls:'rule-repo-program-card'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st==='可更新'?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:(fav?'★ ':'')+item.name+(st==='可更新'?'  ↑':''),desc:meta+'\n'+desc,img:this.iconOf(item),pic_url:this.iconOf(item),url:'hiker://page/ruleRepoDetail?rule=&simple=true',col_type:'movie_1_left_pic',extra:extra};
};
R.tagChip=function(tag,index,id){return{title:String(tag||''),col_type:'flex_button',url:'hiker://page/ruleRepoSearch?rule=&simple=true&kw='+encodeURIComponent(String(tag||'')),extra:{lineVisible:false,id:'rule-repo-tag-'+String(id||'x')+'-'+String(index||0)}};};
R.pushProgram=function(d,item,withTags){d.push(this.itemCard(item));if(withTags!==false){var tags=item.entryType==='channel-group'?['正式版','测试版','版本中心']:(item.tags||[]).slice(0,3);for(var i=0;i<tags.length;i++)d.push(this.tagChip(tags[i],i,item.id));}d.push(this.programLine());};
R.categorySplitCell=function(title,value,active,key,isMain){var on=String(active)===String(value);return{title:(on?'● ':'')+String(title||''),col_type:'text_2',url:$('#noLoading#').lazyRule(function(k,v,main){putMyVar(k,v);if(main){clearMyVar('hc_tk_local_repo_sub');clearMyVar('hc_tk_local_repo_tag');}refreshPage(false);return'hiker://empty';},key,value,!!isMain),extra:{lineVisible:false,textAlign:'left'}};};
R.channelMeta=function(parent){var path=String(parent&&parent.channelsPath||parent&&parent.raw&&parent.raw.channelsPath||''),key=this.statePrefix+'channel_meta_'+String(parent&&parent.id||'default');if(path){try{var x=JSON.parse(this.apiText(path));if(x&&Array.isArray(x.channels)&&x.channels.length){setItem(key,JSON.stringify(x));return x;}}catch(e){}}try{var cached=JSON.parse(String(getItem(key,'')||''));if(cached&&Array.isArray(cached.channels)&&cached.channels.length)return cached;}catch(e){}if(String(parent&&parent.id||'')==='rule-repo')return this.ruleRepoChannelFallback();return null;};
R.ruleRepoChannelFallback=function(){var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[{channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.2',build:364,path:'apps/tools/rule-repo/rule_repo_remote_v352.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'已验证稳定 · 日常使用与恢复入口',highlights:['稳定日常使用','安全同步与多镜像'],icon:icon},{channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.3-rc5',baseVersion:'3.5.2',targetVersion:'3.5.3',build:370,path:'apps/tools/rule-repo/rule_repo_test_v117.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Target UI 3.0 · 原生管理中心强化',highlights:['真实安装状态探针实验','卡片统计与标签化程序列表'],icon:icon}]};};
R.channelInstallRaw=function(parent,c){return{id:String(c.id||''),name:String(c.name||parent.name||''),version:String(c.version||''),desc:String(c.desc||''),path:String(c.path||''),codec:String(c.codec||''),meta:String(c.meta||''),runtime:String(c.runtime||''),localTitle:String(c.localTitle||''),localRuleVersion:c.localRuleVersion,stripAuthor:!!c.stripAuthor,forcedTitle:String(c.forcedTitle||''),forcedRuleVersion:c.forcedRuleVersion,bytes:c.bytes,sha256:String(c.sha256||''),baseVersion:String(c.baseVersion||''),derivedFromChannel:String(c.derivedFromChannel||''),derivedFromVersion:String(c.derivedFromVersion||''),targetVersion:String(c.targetVersion||''),category:parent.category,categoryName:parent.categoryName,subCategory:parent.subCategory,tags:['版本',String(c.channel||'')==='stable'?'正式':(String(c.channel||'')==='test'?'测试':(String(c.channel||'')==='local'?'本地':'其它'))],mode:String(c.mode||'remote'),updatedAt:String(c.updatedAt||''),icon:String(c.icon||this.iconOf(parent)),openTitle:String(c.openTitle||c.name||parent.name||'')};};
R.channelProductCard=function(parent,c,current){var ch=String(c.channel||''),label=ch==='stable'?'正式版 · 推荐':(ch==='test'?'测试版 · 抢先体验':(ch==='local'?'本地版 · 独立安装':'版本')),raw=this.channelInstallRaw(parent,c),line=String(c.version||'');if(current)line+=' · 当前运行';if(c.baseVersion)line+=' · 基于 '+String(c.baseVersion);var hl=Array.isArray(c.highlights)?c.highlights.slice(0,2):[],desc=line+'\n'+String(c.desc||'');return{title:label,desc:desc,img:String(c.icon||this.iconOf(parent)),pic_url:String(c.icon||this.iconOf(parent)),url:$('#noLoading#').lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),col_type:'movie_1_left_pic',extra:{lineVisible:false,id:'rule-repo-channel-'+ch,hc_highlights:hl}};};
R.pushChannelBlock=function(d,parent,c,current){var card=this.channelProductCard(parent,c,current);d.push(card);var hl=Array.isArray(c.highlights)?c.highlights.slice(0,3):[];for(var i=0;i<hl.length;i++)d.push({title:String(hl[i]),col_type:'flex_button',url:'hiker://empty',extra:{lineVisible:false}});d.push(this.programLine());};
R.premiumUiVersion='5.0.0';
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 premiumUi 加载失败："+String(e&&e.message||e)); }

/* productUi4 apps/tools/rule-repo/releases/3.5.3-rc6/product_ui4.js sha256:f222d548801cc9214b437c37cd3a19634e2ded73790a81d223d22a5bce67f86e */
try {
/* 我的规则仓库 3.5.3-rc6 - Product UI 4.0 compact management renderer */
(function(R){
R.productUi4Version='4.0.0';
R.metricCard=function(title,value,view,active,key){var on=String(active)===String(view);return{title:(on?'● ':'')+String(title)+' '+String(value),col_type:'text_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,textAlign:'center',id:'rule-repo-metric-'+String(view),cls:'rule-repo-metric-compact'}};};
R.metricInfo=function(title,value){return{title:String(title)+'  '+String(value),col_type:'text_4',url:'hiker://empty',extra:{lineVisible:false,textAlign:'center'}};};
R.tagChip=function(tag,index,id){return{title:String(tag||''),col_type:'scroll_button',url:'hiker://page/ruleRepoSearch?rule=&simple=true&kw='+encodeURIComponent(String(tag||'')),extra:{lineVisible:false,id:'rule-repo-tag-'+String(id||'x')+'-'+String(index||0)}};};
R.productStatusShort=function(item){var s=this.premiumStatusText(item);if(s==='可更新')return'可更新';if(s==='已安装')return'已安装';if(s==='已记录')return'已记录';if(s==='版本中心')return'版本中心';return'未安装';};
R.itemCard=function(item){
 var group=item.entryType==='channel-group',st=this.productStatusShort(item),fav=this.isFav(item),last=this.lastOpenedTime?this.lastOpenedTime(item):0,meta='',desc='',tags=[];
 if(group){meta='正式版 / 测试版 / 本地版';desc='版本管理 · 更新 · 恢复';tags=['正式版','测试版','版本中心'];}
 else{meta=this.cleanVersion(item.version)+' · '+String(item.categoryName||'程序')+' · '+st;tags=(item.tags||[]).slice(0,3);desc=tags.length?tags.join(' · '):String(item.subCategory||item.desc||'');if(last)desc+=' · '+this.formatShortTime(last)+' 使用';}
 var extra={lineVisible:false,pageTitle:item.name,hc_tk_local_repo_item_id:item.id,id:'rule-repo-item-'+String(item.id),cls:'rule-repo-program-card-compact'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st==='可更新'?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:(fav?'★ ':'')+item.name,desc:meta+'\n'+desc,img:this.iconOf(item),pic_url:this.iconOf(item),url:'hiker://page/ruleRepoDetail?rule=&simple=true',col_type:'icon_1_left_pic',extra:extra};
};
R.pushProgram=function(d,item,withTags){d.push(this.itemCard(item));if(withTags!==false){var tags=item.entryType==='channel-group'?['正式版','测试版','版本中心']:(item.tags||[]).slice(0,3);for(var i=0;i<tags.length;i++)d.push(this.tagChip(tags[i],i,item.id));}d.push(this.programLine());};
R.channelProductCard=function(parent,c,current){var ch=String(c.channel||''),label=ch==='stable'?'正式版 · 推荐':(ch==='test'?'测试版 · 抢先体验':(ch==='local'?'本地版 · 独立安装':'版本')),raw=this.channelInstallRaw(parent,c),line=String(c.version||'');if(current)line+=' · 当前运行';if(c.baseVersion)line+=' · 基于 '+String(c.baseVersion);return{title:label,desc:line+'\n'+String(c.desc||''),img:String(c.icon||this.iconOf(parent)),pic_url:String(c.icon||this.iconOf(parent)),url:$('#noLoading#').lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),col_type:'icon_1_left_pic',extra:{lineVisible:false,id:'rule-repo-channel-'+ch,cls:'rule-repo-channel-compact'}};};
R.pushChannelBlock=function(d,parent,c,current){d.push(this.channelProductCard(parent,c,current));var hl=Array.isArray(c.highlights)?c.highlights.slice(0,3):[];for(var i=0;i<hl.length;i++)d.push({title:String(hl[i]),col_type:'scroll_button',url:'hiker://empty',extra:{lineVisible:false}});d.push(this.programLine());};
R.infoPair=function(title,value){return{title:String(title)+'  '+String(value==null?'--':value),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false,textAlign:'left'}};};
R.sectionTitlePair=function(title,actionTitle,actionUrl){return[{title:String(title||''),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false,textAlign:'left'}},{title:String(actionTitle||''),col_type:'text_2',url:actionUrl||'hiker://empty',extra:{lineVisible:false,textAlign:'right'}}];};
R.ruleRepoChannelFallback=function(){var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[{channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.2',build:364,path:'apps/tools/rule-repo/rule_repo_remote_v352.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'已验证稳定 · 日常使用与恢复入口',highlights:['稳定日常使用','安全同步与多镜像'],icon:icon},{channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.3-rc6',baseVersion:'3.5.2',targetVersion:'3.5.3',build:371,path:'apps/tools/rule-repo/rule_repo_test_v118.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Product UI 4.0 · 紧凑管理中心强化',highlights:['紧凑状态与程序卡','详情/版本中心产品化'],icon:icon}]};};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 productUi4 加载失败："+String(e&&e.message||e)); }

/* nativeUi5 apps/tools/rule-repo/releases/3.5.3-rc7/native_ui5.js sha256:120e32be04a41c06c5b7e78792311f1e0e948209a81b3be473c94a3b69f58886 */
try {
/* 我的规则仓库 3.5.3-rc7 - Native App Shell 5.0 */
(function(R){
R.nativeUi5Version='5.0.0';
R.uiActiveRoot='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/ui/active/';
R.uiIconState=function(name,active){return active?this.uiActiveRoot+name+'.svg':this.uiIcon(name);};
R.selectRoute=function(title,options,code,col){return 'select://'+JSON.stringify({title:String(title||'请选择'),options:options||[],col:Number(col||3),js:String(code||"'hiker://empty'")});};
R.inputRoute=function(hint,code,value){return 'input://'+JSON.stringify({value:String(value||''),hint:String(hint||'请输入内容'),js:String(code||"'hiker://empty'")});};
R.sectionLine=function(){return{col_type:'line',url:'hiker://empty'};};
R.metricCard=function(title,value,view,active,key){var on=String(active)===String(view),map={all:'category',installed:'installed',updates:'updates',favorites:'favorite'},icon=map[String(view)]||'category';return{title:(on?'● ':'')+String(title)+' '+String(value),img:this.uiActiveRoot+icon+'.svg',pic_url:this.uiActiveRoot+icon+'.svg',col_type:'icon_small_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,id:'rule-repo-metric5-'+String(view),cls:'rule-repo-metric5'}};};
R.pushNav=function(d,active){var nav=[['首页','home','home'],['分类','category','category'],['搜索','search','search'],['更新','updates','updates'],['设置','settings','settings']],self=this;nav.forEach(function(x){var on=active===x[1],ico=self.uiIconState(x[2],on);d.push({title:(on?'● ':'')+x[0],img:ico,pic_url:ico,url:self.navPages[x[1]],col_type:'icon_5_no_crop',extra:{lineVisible:false,id:'rule-repo-nav5-'+x[1]}});});};
R.quickAction5=function(title,icon,url){return{title:String(title||''),img:this.uiIcon(icon),pic_url:this.uiIcon(icon),url:url||'hiker://empty',col_type:'icon_5_no_crop',extra:{lineVisible:false}};};
R.productStatusShort=function(item){var s=this.premiumStatusText(item);if(s==='可更新')return'↑ 可更新';if(s==='已安装')return'✓ 已安装';if(s==='已记录')return'✓ 已记录';if(s==='版本中心')return'版本中心';return'未安装';};
R.itemCard=function(item){
 var group=item.entryType==='channel-group',st=this.productStatusShort(item),fav=this.isFav(item),last=this.lastOpenedTime?this.lastOpenedTime(item):0,meta='',desc='',tags=[];
 if(group){meta='正式版 / 测试版 / 本地版';desc='版本管理 · 更新 · 恢复';tags=['正式版','测试版','版本中心'];}
 else{meta=this.cleanVersion(item.version)+' · '+String(item.categoryName||'程序')+' · '+st;tags=(item.tags||[]).slice(0,3);desc=tags.length?tags.join(' / '):String(item.subCategory||item.desc||'');if(last)desc+=' · '+this.formatShortTime(last)+' 使用';}
 var extra={lineVisible:false,pageTitle:item.name,hc_tk_local_repo_item_id:item.id,id:'rule-repo-item5-'+String(item.id),cls:'rule-repo-program-card5'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st.indexOf('可更新')>=0?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:(fav?'★ ':'')+item.name,desc:meta+'\n'+desc,img:this.iconOf(item),pic_url:this.iconOf(item),url:'hiker://page/ruleRepoDetail?rule=&simple=true',col_type:'icon_1_left_pic',extra:extra};
};
R.pushProgram=function(d,item,withTags){d.push(this.itemCard(item));if(withTags!==false){var tags=item.entryType==='channel-group'?['正式版','测试版','版本中心']:(item.tags||[]).slice(0,3);for(var i=0;i<tags.length;i++)d.push(this.tagChip(tags[i],i,item.id));}d.push(this.programLine());};
R.channelProductCard=function(parent,c,current){var ch=String(c.channel||''),label=ch==='stable'?'正式版 · 推荐':(ch==='test'?'测试版 · 抢先体验':(ch==='local'?'本地版 · 独立安装':'版本')),raw=this.channelInstallRaw(parent,c),line=String(c.version||'');if(current)line+=' · 当前运行';if(c.baseVersion)line+=' · 基于 '+String(c.baseVersion);return{title:label,desc:line+'\n'+String(c.desc||''),img:String(c.icon||this.iconOf(parent)),pic_url:String(c.icon||this.iconOf(parent)),url:$('#noLoading#').lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),col_type:'icon_1_left_pic',extra:{lineVisible:false,id:'rule-repo-channel5-'+ch,cls:'rule-repo-channel5'}};};
R.pushChannelBlock=function(d,parent,c,current){d.push(this.channelProductCard(parent,c,current));var hl=Array.isArray(c.highlights)?c.highlights.slice(0,3):[];for(var i=0;i<hl.length;i++)d.push({title:String(hl[i]),col_type:'scroll_button',url:'hiker://empty',extra:{lineVisible:false}});d.push(this.programLine());};
R.infoRow=function(title,value,url){return{title:String(title||'')+'    '+String(value==null?'--':value),url:url||'hiker://empty',col_type:'text_1',extra:{lineVisible:false,textAlign:'left'}};};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 nativeUi5 加载失败："+String(e&&e.message||e)); }

/* visualDensity apps/tools/rule-repo/releases/3.5.3-rc8/visual_density.js sha256:56afc79262927ac0b3c4e672f209b8051c8f49d0d53ffb6132f7902a9eb348de */
try {
/* 我的规则仓库 3.5.3-rc8 - Native App Shell 5.1 visual density */
(function(R){
R.visualDensityVersion='5.1.0';
R.metricCard=function(title,value,view,active,key){
 var on=String(active)===String(view),map={all:'category',installed:'installed',updates:'updates',favorites:'favorite'},icon=map[String(view)]||'category',img=on?this.uiIconState(icon,true):this.uiIcon(icon);
 return{title:String(title)+' '+String(value),img:img,pic_url:img,col_type:'icon_small_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,id:'rule-repo-metric51-'+String(view),cls:'rule-repo-metric51'}};
};
R.pushNav=function(d,active){
 var nav=[['首页','home','home'],['分类','category','category'],['搜索','search','search'],['更新','updates','updates'],['设置','settings','settings']],self=this;
 nav.forEach(function(x){var on=active===x[1],ico=self.uiIconState(x[2],on);d.push({title:x[0],img:ico,pic_url:ico,url:self.navPages[x[1]],col_type:'icon_5_no_crop',extra:{lineVisible:false,id:'rule-repo-nav51-'+x[1]}});});
};
R.itemCard=function(item){
 var group=item.entryType==='channel-group',st=this.productStatusShort(item),fav=this.isFav(item),meta='',desc='',tags=[];
 if(group){meta='正式版 / 测试版 / 本地版';desc='版本管理 · 更新 · 恢复';}
 else{meta=this.cleanVersion(item.version)+' · '+String(item.categoryName||'程序')+' · '+st;tags=(item.tags||[]).slice(0,3);desc=tags.length?tags.join(' · '):String(item.subCategory||item.desc||'');if(fav)desc+=(desc?' · ':'')+'★ 收藏';}
 var extra={lineVisible:false,pageTitle:item.name,hc_tk_local_repo_item_id:item.id,id:'rule-repo-item51-'+String(item.id),cls:'rule-repo-program-card51'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st.indexOf('可更新')>=0?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:item.name,desc:meta+'\n'+desc,img:this.iconOf(item),pic_url:this.iconOf(item),url:'hiker://page/ruleRepoDetail?rule=&simple=true',col_type:'icon_1_left_pic',extra:extra};
};
R.pushProgram=function(d,item){d.push(this.itemCard(item));d.push(this.programLine());};
R.channelProductCard=function(parent,c,current){
 var ch=String(c.channel||''),label=ch==='stable'?'正式版 · 推荐':(ch==='test'?'测试版 · 抢先体验':(ch==='local'?'本地版 · 独立安装':'版本')),raw=this.channelInstallRaw(parent,c),line=String(c.version||'');
 if(current)line+=' · 当前运行';if(c.baseVersion)line+=' · 基于 '+String(c.baseVersion);
 var hl=Array.isArray(c.highlights)?c.highlights.slice(0,2):[],detail=hl.length?hl.join(' · '):String(c.desc||'');
 return{title:label,desc:line+'\n'+detail,img:String(c.icon||this.iconOf(parent)),pic_url:String(c.icon||this.iconOf(parent)),url:$('#noLoading#').lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),col_type:'icon_1_left_pic',extra:{lineVisible:false,id:'rule-repo-channel51-'+ch,cls:'rule-repo-channel51'}};
};
R.pushChannelBlock=function(d,parent,c,current){d.push(this.channelProductCard(parent,c,current));d.push(this.programLine());};
R.ruleRepoChannelFallback=function(){var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[{channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.2',build:364,path:'apps/tools/rule-repo/rule_repo_remote_v352.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'已验证稳定 · 日常使用与恢复入口',highlights:['稳定日常使用','安全同步与多镜像'],icon:icon},{channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.3-rc8',baseVersion:'3.5.2',targetVersion:'3.5.3',build:373,path:'apps/tools/rule-repo/rule_repo_test_v120.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Native App Shell 5.1 · 视觉密度收敛',highlights:['排序实机通过','活动图标选中态','单卡标签信息','紧凑分类与版本中心'],icon:icon}]};};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 visualDensity 加载失败："+String(e&&e.message||e)); }

/* workspaceHome7 apps/tools/rule-repo/releases/3.5.3-rc10/workspace_home7.js sha256:c0c2541a292696a603c631b888e283ca69f26c829b1cb0df59f3509db57251df */
try {
/* 我的规则仓库 3.5.3-rc10 - Workspace 7.0 structural home rebuild */
(function(R){
R.workspaceHomeVersion='7.0.0';

R.workspaceSearchCard=function(){
 var icon=this.uiIcon('search');
 return{title:'搜索程序、分类或功能',desc:'名称 · 标签 · 版本',img:icon,pic_url:icon,url:'hiker://page/ruleRepoSearch?rule=&simple=true',col_type:'icon_1_search',extra:{lineVisible:false,id:'rule-repo-workspace-search'}};
};

R.workspaceStateChip=function(title,count,value,active,key){
 var on=String(active)===String(value);
 return{title:(on?'● ':'')+String(title||'')+' '+String(count||0),col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false,id:'rule-repo-workspace-state-'+String(value)}};
};

R.workspaceCategoryChip=function(title,value,active,key){
 var on=String(active)===String(value);
 return{title:(on?'● ':'')+String(title||''),col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false,id:'rule-repo-workspace-category-'+String(value)}};
};

R.workspaceQuickItems=function(items){
 var out=[],seen={},recent=this.recentItems?this.recentItems(items,8):[],favs=this.favoriteItems?this.favoriteItems(items):[],installed=[],i,pools;
 for(i=0;i<items.length;i++)if(this.actualInstalled?this.actualInstalled(items[i]):!!this.installedVersion(items[i]))installed.push(items[i]);
 pools=[recent,favs,installed,items];
 function add(list,groups){
  for(var j=0;j<list.length&&out.length<4;j++){
   var x=list[j],group=String(x&&x.entryType||'')==='channel-group';
   if(!x||group!==groups||seen[String(x.id||'')])continue;
   seen[String(x.id||'')]=1;out.push(x);
  }
 }
 for(i=0;i<pools.length&&out.length<4;i++)add(pools[i],false);
 for(i=0;i<pools.length&&out.length<4;i++)add(pools[i],true);
 return out;
};

R.workspaceQuickTile=function(item){
 var group=String(item&&item.entryType||'')==='channel-group',installed=this.actualInstalled?this.actualInstalled(item):!!this.installedVersion(item),detail='hiker://page/ruleRepoDetail?rule=&simple=true&id='+encodeURIComponent(String(item.id||'')),url=detail;
 if(!group&&installed)url=$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id);
 return{title:String(item.name||'程序'),img:this.iconOf(item),pic_url:this.iconOf(item),url:url,col_type:'icon_small_4',extra:{lineVisible:false,id:'rule-repo-workspace-quick-'+String(item.id||''),pageTitle:String(item.name||'程序'),hc_tk_local_repo_item_id:String(item.id||''),longClick:[{title:'查看详情',js:$.toString(function(id){return'hiker://page/ruleRepoDetail?rule=&simple=true&id='+encodeURIComponent(String(id||''));},item.id)}]}};
};

R.workspaceProgramCard=function(item){
 var group=String(item&&item.entryType||'')==='channel-group',st=this.productStatusShort(item),fav=this.isFav(item),desc='';
 st=String(st||'').replace(/^[✓↑]\s*/, '');
 if(group)desc='版本中心 · 正式 / 测试 / 本地';
 else desc=st+' · '+this.cleanVersion(item.version)+' · '+String(item.categoryName||'程序');
 var detail='hiker://page/ruleRepoDetail?rule=&simple=true&id='+encodeURIComponent(String(item.id||'')),extra={lineVisible:false,pageTitle:item.name,hc_tk_local_repo_item_id:item.id,id:'rule-repo-workspace-item-'+String(item.id),cls:'rule-repo-workspace-program'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st==='可更新'?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:(fav?'★ ':'')+String(item.name||'程序'),desc:desc,img:this.iconOf(item),pic_url:this.iconOf(item),url:detail,col_type:'icon_1_left_pic',extra:extra};
};

R.pushWorkspaceProgram=function(d,item){d.push(this.workspaceProgramCard(item));d.push(this.programLine());};

R.ruleRepoChannelFallback=function(){
 var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';
 return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[
  {channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.2',build:364,path:'apps/tools/rule-repo/rule_repo_remote_v352.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'已验证稳定 · 日常使用与恢复入口',highlights:['稳定日常使用','安全同步与多镜像'],icon:icon},
  {channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.3-rc10',baseVersion:'3.5.2',targetVersion:'3.5.3',build:375,path:'apps/tools/rule-repo/rule_repo_test_v122.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Workspace 7.0 · 首页结构重建',highlights:['原生搜索入口','最近/常用程序直达','双层紧凑筛选','单行状态可见'],icon:icon}
 ]};
};

R.home=function(){
 setPageTitle(this.productTitle());
 var d=[],m,items;
 try{m=this.manifest(false);items=(m.items||[]).map(this.normalizeItem.bind(this));}
 catch(e){setResult([{title:'暂时无法打开程序库',desc:this.friendlyError(e),url:'hiker://page/ruleRepoUpdates?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();
 var stats=this.stats(items),repo=this.findById('rule-repo')||{name:'我的规则仓库',category:'tools'},view=String(getMyVar('hc_tk_local_repo_home_view','all')||'all'),cat=String(getMyVar('hc_tk_local_repo_home_category','all')||'all'),sort=String(getMyVar('hc_tk_local_repo_home_sort','default')||'default'),quick=this.workspaceQuickItems(items),recent=this.recentItems?this.recentItems(items,1):[];

 // Workspace identity: dynamic user-facing state replaces static marketing copy.
 d.push(this.hero('我的规则仓库',stats.installed+' 已安装 · '+stats.updates+' 可更新 · '+stats.all+' 个程序',this.iconOf(repo),'hiker://page/ruleRepoAbout?rule=&simple=true'));
 d.push(this.workspaceSearchCard());

 // Daily workspace: direct-entry app shortcuts make the home useful between updates.
 if(quick.length){
  d.push(this.sectionToolbar(recent.length?'继续使用':'常用程序','history','hiker://page/ruleRepoHistory?rule=&simple=true'));
  for(var qi=0;qi<quick.length;qi++)d.push(this.workspaceQuickTile(quick[qi]));
 }
 if(stats.updates>0)d.push(this.compactInfo('有 '+stats.updates+' 个程序可以更新','进入更新中心逐项确认','hiker://page/ruleRepoUpdates?rule=&simple=true'));

 var state={keyword:'',view:view,category:cat,subCategory:'all',tag:'all',sort:sort,mode:'all'},filtered=this.applyFilters(items,state),sortLabel=sort==='default'?'默认排序':(sort==='updated'?'最近更新':(sort==='name'?'名称排序':'版本排序'));
 d.push(this.sectionLine());
 d.push(this.sectionToolbar('程序库 · '+filtered.length,'filter','hiker://page/ruleRepoCategory?rule=&simple=true'));

 // State and category are two explicit rows; both remain compact and independently understandable.
 d.push(this.workspaceStateChip('全部',stats.all,'all',view,'hc_tk_local_repo_home_view'));
 d.push(this.workspaceStateChip('已安装',stats.installed,'installed',view,'hc_tk_local_repo_home_view'));
 d.push(this.workspaceStateChip('可更新',stats.updates,'updates',view,'hc_tk_local_repo_home_view'));
 d.push(this.workspaceStateChip('收藏',stats.favorites,'favorites',view,'hc_tk_local_repo_home_view'));
 d.push({col_type:'blank_block',extra:{id:'rule-repo-workspace-break-state'}});
 var cats=this.categories(items);
 for(var ci=0;ci<cats.length;ci++)d.push(this.workspaceCategoryChip(cats[ci].name,cats[ci].id,cat,'hc_tk_local_repo_home_category'));
 d.push({col_type:'blank_block',extra:{id:'rule-repo-workspace-break-category'}});

 var sortCode="(function(){var map={'默认排序':'default','最近更新':'updated','名称排序':'name','版本排序':'version'};putMyVar('hc_tk_local_repo_home_sort',map[String(input||'默认排序')]||'default');refreshPage(false);return 'hiker://empty';})()";
 d.push({title:sortLabel+' ▾',col_type:'scroll_button',url:this.selectRoute('排序方式',['默认排序','最近更新','名称排序','版本排序'],sortCode,2),extra:{lineVisible:false}});
 d.push({title:'同步目录',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://云端目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}}),extra:{lineVisible:false}});

 for(var i=0;i<filtered.length;i++)this.pushWorkspaceProgram(d,filtered[i]);
 if(!filtered.length)this.pushEmpty(d,view==='updates'?'当前没有待更新程序':'这里暂时没有程序',view==='favorites'?'收藏后会显示在这里。':'可以切换分类或状态查看。');
 d.push(this.sectionLine());
 this.pushNav(d,'home');
 setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 workspaceHome7 加载失败："+String(e&&e.message||e)); }

/* category apps/tools/rule-repo/releases/3.5.3-rc8/category.js sha256:20ec2d174112c9430879012ef0234802d6efe1be787fd4984a3ac88ebb29f931 */
try {
/* 我的规则仓库 3.5.3-rc8 - Native App Shell 5.1 compact category center */
(function(R){
R.categoryPage=function(){
 setPageTitle('分类管理');var d=[],items;try{items=this.items(false);}catch(e){setResult([{title:'暂时无法读取分类',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();
 var state=this.filterState(),advanced=String(getMyVar('hc_tk_local_repo_category_advanced','0'))==='1',batch=this.batchMode(),cats=this.categories(items),subs=this.subCategories(items,state.category),i;
 d.push(this.sectionToolbar('分类与标签','search','hiker://page/ruleRepoSearch?rule=&simple=true'));
 this.pushSection(d,'主分类','按内容类型快速缩小范围');
 for(i=0;i<cats.length;i++)d.push(this.scopeChip(cats[i].name+' '+cats[i].count,cats[i].id,state.category,'hc_tk_local_repo_category'));
 this.pushSection(d,'子分类',state.category==='all'?'按功能或内容继续细分':'当前主分类下继续细分');
 for(i=0;i<subs.length;i++)d.push(this.scopeChip(subs[i].name+' '+subs[i].count,subs[i].id,state.subCategory,'hc_tk_local_repo_sub'));
 d.push(this.sectionLine());
 d.push({title:advanced?'收起高级筛选':'高级筛选',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){var on=String(getMyVar('hc_tk_local_repo_category_advanced','0'))==='1';putMyVar('hc_tk_local_repo_category_advanced',on?'0':'1');refreshPage(false);return'hiker://empty';}),extra:{lineVisible:false}});
 d.push({title:'重置',col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearAllFilters();clearMyVar('hc_tk_local_repo_category_advanced');r.clearSelection();r.setBatchMode(false);refreshPage(false);return'toast://筛选已重置';}),extra:{lineVisible:false}});
 if(advanced){
  var fresh=this.filterState(),tags=this.tagsFor(items,fresh);
  this.pushSection(d,'能力标签','需要时再展开，不占日常首屏');d.push(this.scopeChip('全部','all',fresh.tag,'hc_tk_local_repo_tag'));for(var t=0;t<Math.min(tags.length,10);t++)d.push(this.scopeChip(tags[t].name+' '+tags[t].count,tags[t].name,fresh.tag,'hc_tk_local_repo_tag'));
  this.pushSection(d,'运行方式','');d.push(this.scopeChip('全部','all',fresh.mode,'hc_tk_local_repo_mode'));d.push(this.scopeChip('远程','remote',fresh.mode,'hc_tk_local_repo_mode'));d.push(this.scopeChip('本地','local',fresh.mode,'hc_tk_local_repo_mode'));
  this.pushSection(d,'排序与管理','');[['默认','default'],['最近更新','updated'],['名称','name'],['版本','version']].forEach(function(x){d.push(R.scopeChip(x[0],x[1],fresh.sort,'hc_tk_local_repo_sort'));});d.push({title:batch?'退出批量':'批量管理',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.setBatchMode(!r.batchMode());refreshPage(false);return'hiker://empty';}),col_type:'scroll_button',extra:{lineVisible:false}});
 }
 var current=this.filterState(),result=this.applyFilters(items,current);
 if(batch){this.pushSection(d,'批量管理','已选择 '+this.selectedIds().length+' 个');d.push({title:'收藏',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore'),n=r.batchFavorite(true);refreshPage(false);return'toast://已处理 '+n+' 项';}),col_type:'text_3'});d.push({title:'取消收藏',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore'),n=r.batchFavorite(false);refreshPage(false);return'toast://已处理 '+n+' 项';}),col_type:'text_3'});d.push({title:'清空选择',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearSelection();refreshPage(false);return'toast://已清空';}),col_type:'text_3'});}
 d.push(this.sectionLine());d.push(this.sectionToolbar('分类结果 · '+result.length,'filter','hiker://empty'));d.push({title:this.filterSummary(current),col_type:'scroll_button',url:'hiker://empty',extra:{lineVisible:false}});
 for(i=0;i<result.length;i++){if(batch)d.push(this.selectCard(result[i]));else this.pushProgram(d,result[i],false);}if(!result.length)this.pushEmpty(d,'没有匹配程序','调整分类或重置筛选后再试。');
 d.push(this.sectionLine());this.pushNav(d,'category');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 category 加载失败："+String(e&&e.message||e)); }

/* search apps/tools/rule-repo/releases/3.5.3-rc7/search.js sha256:f9eaaa603c8c493524b5d2121a34b2ee51d1521065947f0bc2285fd2d9fe9457 */
try {
/* 我的规则仓库 3.5.3-rc7 - Native App Shell 5.0 search */
(function(R){
R.searchPage=function(){
 setPageTitle('搜索');var d=[],items;try{items=this.items(false);}catch(e){setResult([{title:'搜索暂时不可用',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();var raw=String(getParam('kw','')||getParam('s','')||''),pkw=this.safeDecodeKeyword(raw),kw=pkw||this.safeDecodeKeyword(getMyVar('hc_tk_local_repo_search_kw','')),scope=String(getMyVar('hc_tk_local_repo_search_scope','all')||'all'),mode=String(getMyVar('hc_tk_local_repo_search_mode','all')||'all');if(pkw){putMyVar('hc_tk_local_repo_search_kw',pkw);this.recordSearch(pkw);}
 d.push({title:'搜索',url:$.toString(function(){var q=String(input||'').trim();putMyVar('hc_tk_local_repo_search_kw',q);var r=$.require('hiker://page/ruleRepoCore');if(q)r.recordSearch(q);refreshPage(false);return'hiker://empty';}),col_type:'input',extra:{defaultValue:kw,hint:'搜索名称 / 功能 / 标签 / 版本',onChange:$.toString(function(){putMyVar('hc_tk_local_repo_search_kw',String(input||''));})}});
 d.push(this.scopeChip('全部','all',scope,'hc_tk_local_repo_search_scope'));d.push(this.scopeChip('已安装','installed',scope,'hc_tk_local_repo_search_scope'));d.push(this.scopeChip('可更新','updates',scope,'hc_tk_local_repo_search_scope'));d.push(this.scopeChip('收藏','favorites',scope,'hc_tk_local_repo_search_scope'));
 var modeCode="(function(){var map={'全部':'all','远程':'remote','本地':'local'};putMyVar('hc_tk_local_repo_search_mode',map[String(input||'全部')]||'all');refreshPage(false);return 'hiker://empty';})()";d.push({title:mode==='all'?'运行方式':(mode==='remote'?'远程':'本地'),col_type:'scroll_button',url:this.selectRoute('运行方式',['全部','远程','本地'],modeCode,3),extra:{lineVisible:false}});
 var pool=items.slice();if(scope==='installed')pool=pool.filter(function(x){return R.actualInstalled?R.actualInstalled(x):!!R.installedVersion(x);});else if(scope==='updates')pool=pool.filter(function(x){return x.entryType!=='channel-group'&&(R.actualStatus?R.actualStatus(x):R.statusOf(x))==='可更新';});else if(scope==='favorites')pool=pool.filter(function(x){return R.isFav(x);});if(mode==='remote')pool=pool.filter(function(x){return x.mode==='remote';});else if(mode==='local')pool=pool.filter(function(x){return x.mode!=='remote';});
 if(kw){var a=pool.filter(function(x){return R.matchKeyword(x,kw);});d.push(this.sectionLine());d.push(this.sectionToolbar('搜索结果 · '+a.length,'filter','hiker://page/ruleRepoCategory?rule=&simple=true'));for(var i=0;i<a.length;i++)this.pushProgram(d,a[i],true);if(!a.length)this.pushEmpty(d,'没有找到相关程序','换一个名称、功能或标签试试。');}
 else{var hist=this.searchHistory(),tags=this.popularTags(items,10),recent=this.recentItems?this.recentItems(items,4):[];if(hist.length){d.push(this.sectionLine());this.pushSection(d,'最近搜索','');hist.slice(0,6).forEach(function(x){d.push({title:x,col_type:'flex_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_search_kw',v);var r=$.require('hiker://page/ruleRepoCore');r.recordSearch(v);refreshPage(false);return'hiker://empty';},x)});});d.push({title:'清空',col_type:'flex_button',url:$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearSearchHistory();refreshPage(false);return'toast://已清空';})});}if(tags.length){d.push(this.sectionLine());this.pushSection(d,'热门标签','');tags.forEach(function(t){d.push({title:'#'+t.name,col_type:'flex_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_search_kw',v);refreshPage(false);return'hiker://empty';},t.name)});});}if(recent.length){d.push(this.sectionLine());d.push(this.sectionToolbar('最近使用','history','hiker://page/ruleRepoHistory?rule=&simple=true'));for(var r=0;r<recent.length;r++)this.pushProgram(d,recent[r],false);}if(!hist.length&&!tags.length&&!recent.length)this.pushEmpty(d,'搜索你的程序','支持名称、描述、标签、分类和版本。');}
 d.push(this.sectionLine());this.pushNav(d,'search');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 search 加载失败："+String(e&&e.message||e)); }

/* updates apps/tools/rule-repo/releases/3.5.3-rc7/updates.js sha256:53ecdb8ea31060adf2264b4d2aca276cae99e33737aad474fd4aff082759797e */
try {
/* 我的规则仓库 3.5.3-rc7 - Native App Shell 5.0 update center */
(function(R){
R.updatesPage=function(){
 setPageTitle('更新');var d=[],m,items;try{m=this.manifest(false);items=(m.items||[]).map(this.normalizeItem.bind(this));}catch(e){setResult([{title:'暂时无法检查更新',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();var info={};try{if(typeof RuleRepoBoot==='object')info=RuleRepoBoot.info()||{};}catch(e){}var cur=info.current||{version:this.version,build:this.build},prev=info.previous||null,updates=items.filter(function(x){return x.entryType!=='channel-group'&&(R.actualStatus?R.actualStatus(x):R.statusOf(x))==='可更新';}),stats=this.stats(items);
 d.push(this.hero('更新中心',(this.isTestChannel()?'测试版':'正式版')+' '+String(cur.version||this.version)+' · '+(updates.length?updates.length+' 个待更新':'当前已同步'),this.uiIcon('updates'),'hiker://page/ruleRepoUpdate?rule=&simple=true'));
 d.push(this.primaryAction('检查 Core 更新','hiker://page/ruleRepoUpdate?rule=&simple=true'));d.push(this.secondaryAction('同步程序目录',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}})));
 d.push(this.sectionLine());d.push(this.metricCard('全部',stats.all,'all','all','hc_tk_local_repo_updates_dummy'));d.push(this.metricCard('已安装',stats.installed,'installed','none','hc_tk_local_repo_updates_dummy'));d.push(this.metricCard('可更新',updates.length,'updates','none','hc_tk_local_repo_updates_dummy'));d.push(this.metricCard('收藏',stats.favorites,'favorites','none','hc_tk_local_repo_updates_dummy'));
 d.push(this.sectionLine());d.push(this.sectionToolbar('待更新程序 · '+updates.length,'filter','hiker://page/ruleRepoCategory?rule=&simple=true'));if(updates.length){for(var i=0;i<updates.length;i++)this.pushProgram(d,updates[i],true);}else this.pushEmpty(d,'已是最新状态','程序目录变化会自动同步，也可以手动检查。');
 d.push(this.sectionLine());d.push(this.sectionToolbar('维护工具','more','hiker://page/ruleRepoSettings?rule=&simple=true'));d.push(this.quickAction('版本更新','updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));d.push(this.quickAction('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));d.push(this.quickAction('设置','settings','hiker://page/ruleRepoSettings?rule=&simple=true'));d.push(this.quickAction('返回首页','home','hiker://page/ruleRepoHome?rule=&simple=true'));if(prev)d.push(this.infoRow('上一版本',String(prev.version||'上一版本')+' · 可回退'));d.push(this.sectionLine());this.pushNav(d,'updates');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 updates 加载失败："+String(e&&e.message||e)); }

/* detail apps/tools/rule-repo/releases/3.5.3-rc7/detail.js sha256:7994dbfbe1983941ac1bf1ecf6c9708c027b07b7fa9a41ce439b644c0a8ad4a4 */
try {
/* 我的规则仓库 3.5.3-rc7 - Native App Shell 5.0 detail */
(function(R){
R.detailPage=function(){
 var id=String((MY_PARAMS&&MY_PARAMS.hc_tk_local_repo_item_id)||getParam('id')||''),item=this.findById(id,false),d=[];if(!item){setResult([{title:'这个程序暂时不可用',desc:'云端目录可能已经更新，请返回首页重新同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}if(item.entryType==='channel-group'||item.channelsPath)return this.channelPage(item);setPageTitle(item.name);try{setPagePicUrl(this.iconOf(item));}catch(e){}
 this.clearPresenceCache&&this.clearPresenceCache();var st=this.premiumStatusText(item),lastImport=this.lastImportedTime(item),lastOpen=this.lastOpenedTime?this.lastOpenedTime(item):0,localVersion=this.installedVersion(item)||'未记录',size=item.bytes?Math.max(1,Math.round(Number(item.bytes)/1024))+' KB':'--';
 d.push(this.hero(item.name,String(item.desc||item.categoryName||''),this.iconOf(item),'hiker://empty'));
 d.push(this.infoRow('云端版本',this.cleanVersion(item.version)));d.push(this.infoRow('本地记录',localVersion));d.push(this.infoRow('状态',st));d.push(this.infoRow('类型',item.categoryName||'--'));d.push(this.infoRow('运行方式',item.mode==='remote'?'远程代码':'本地代码'));d.push(this.infoRow('更新时间',item.updatedAt||'--'));if(item.bytes)d.push(this.infoRow('大小',size));
 if((item.tags||[]).length){for(var ti=0;ti<Math.min((item.tags||[]).length,6);ti++)d.push(this.tagChip((item.tags||[])[ti],ti,item.id+'-detail'));}
 d.push(this.sectionLine());d.push(this.primaryAction('打开程序',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)));d.push(this.secondaryAction(st==='可更新'?'更新到最新版':'导入 / 覆盖',$('#noLoading#').lazyRule(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))));
 d.push(this.sectionLine());d.push(this.sectionToolbar('常用操作','more','hiker://page/ruleRepoSettings?rule=&simple=true'));
 d.push(this.quickAction5(this.isFav(item)?'已收藏':'收藏','favorite',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)));
 d.push(this.quickAction5('检查更新','updates',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id,true);if(!x)return'toast://程序不存在';r.clearPresenceCache&&r.clearPresenceCache();return'toast://'+r.statusLabel(x)+' · 云端 '+r.cleanVersion(x.version);},item.id)));
 d.push(this.quickAction5('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));
 d.push(this.quickAction5('备份','backup',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');return'copy://'+r.exportState();})));
 var moreCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),v=String(input||''),id="+JSON.stringify(item.id)+";if(v==='设置')return 'hiker://page/ruleRepoSettings?rule=&simple=true';if(v==='清除版本记录'){r.removeInstalled(id);refreshPage(false);return 'toast://已清除仓库版本记录';}return 'hiker://empty';})()";d.push(this.quickAction5('更多','more',this.selectRoute('更多操作',['设置','清除版本记录'],moreCode,2)));
 if(lastImport||lastOpen){d.push(this.sectionLine());d.push(this.sectionToolbar('最近使用','history','hiker://page/ruleRepoHistory?rule=&simple=true'));var txt=[];if(lastImport)txt.push('导入 '+this.formatShortTime(lastImport));if(lastOpen)txt.push('打开 '+this.formatShortTime(lastOpen));d.push(this.infoRow('记录',txt.join(' · ')));}
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 detail 加载失败："+String(e&&e.message||e)); }

/* channelPage apps/tools/rule-repo/releases/3.5.3-rc8/channel_page.js sha256:d8d24097f1b72be23bb24604d06bf3f68ff573bc4e2faf6f7075c90a09dc0468 */
try {
/* 我的规则仓库 3.5.3-rc8 - Native App Shell 5.1 compact version center */
(function(R){
R.channelPage=function(parent){
 setPageTitle(parent.name);var d=[],meta=this.channelMeta(parent),cs,i,stable=null,test=null,local=null;
 if(!meta){setResult([{title:'版本信息暂时不可用',desc:'请稍后重试，或返回首页执行一次同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 try{setPagePicUrl(this.iconOf(parent));}catch(e){}
 cs=meta.channels||[];for(i=0;i<cs.length;i++){if(cs[i].channel==='stable')stable=cs[i];else if(cs[i].channel==='test')test=cs[i];else if(cs[i].channel==='local')local=cs[i];}
 var selfRepo=String(parent.id||'')==='rule-repo',coexist=selfRepo||!!(parent.raw&&parent.raw.allowCoexist),count=(stable?1:0)+(test?1:0)+(local?1:0),currentText=selfRepo?(this.isTestChannel()?'测试版 '+this.version:'正式版 '+this.version):'请选择下方版本',openName=selfRepo&&this.isTestChannel()?'我的规则仓库·测试版':String(parent.name||'');
 d.push(this.hero(parent.name,'正式 / 测试 / 本地统一版本中心',this.iconOf(parent),'hiker://empty'));
 var summary=['当前 '+currentText];if(stable)summary.push('正式 '+String(stable.version||'--'));if(test)summary.push('测试 '+String(test.version||'--'));summary.push(local?'本地 '+String(local.version||'有'):'本地 无');
 d.push(this.compactInfo('版本状态',summary.join(' · '),'hiker://empty'));
 d.push(this.primaryAction('打开程序','hiker://home@'+openName+'||hiker://home'));
 d.push(this.secondaryAction('同步版本',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://版本信息已更新':'toast://当前已是最新';}catch(e){hideLoading();return'toast://同步失败';}})));
 d.push(this.sectionLine());d.push(this.sectionToolbar('可用版本 · '+count,'updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));
 if(stable)this.pushChannelBlock(d,parent,stable,selfRepo&&!this.isTestChannel());if(test)this.pushChannelBlock(d,parent,test,selfRepo&&this.isTestChannel());if(local)this.pushChannelBlock(d,parent,local,false);
 d.push(this.sectionLine());d.push(this.sectionToolbar('常用操作','more','hiker://page/ruleRepoSettings?rule=&simple=true'));
 d.push(this.quickAction5(this.isFav(parent)?'已收藏':'收藏','favorite',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},parent.id)));
 d.push(this.quickAction5('同步','sync',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败';}})));
 d.push(this.quickAction5('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));d.push(this.quickAction5('设置','settings','hiker://page/ruleRepoSettings?rule=&simple=true'));d.push(this.quickAction5('返回仓库','home','hiker://page/ruleRepoHome?rule=&simple=true'));
 d.push(this.sectionLine());if(coexist)d.push(this.compactInfo('恢复保障','正式版与测试版分名并存；测试异常时直接从正式版重新导入测试版即可恢复。','hiker://empty'));else if(local)d.push(this.compactInfo('版本关系','正式版与测试版同名覆盖；本地版独立命名，可与远程版同时保留。','hiker://empty'));else d.push(this.compactInfo('版本关系','正式版与测试版同名覆盖；测试异常时重新导入正式版即可恢复。','hiker://empty'));
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 channelPage 加载失败："+String(e&&e.message||e)); }

/* history apps/tools/rule-repo/releases/3.5.0-rc5/history.js sha256:7745fd5d28e1f4ebb8a7e0fa2b4d3f8e9e3e85e05343b82ef6799c505640cfb6 */
try {
/* 我的规则仓库 v3.5.0-rc5 - activity center */
(function(R){
R.historyPage=function(){
setPageTitle('记录');var d=[],imports=this.importHistory(),opens=this.readOpenHistory();this.pushSection(d,'活动记录','仓库自己的导入与打开记录，不等同于海阔系统日志。');d.push(this.metric('导入',imports.length,'hiker://empty'));d.push(this.metric('打开',opens.length,'hiker://empty'));d.push(this.metric('收藏',this.favIds().length,'hiker://empty'));d.push(this.metric('版本记录',Object.keys(this.installedMap()).length,'hiker://empty'));
if(opens.length){this.pushSpacer(d);this.pushSection(d,'最近打开','通过规则仓库打开的程序');opens.slice(0,12).forEach(function(h){var item=R.findById(h.id,false);if(!item)return;d.push({title:item.name,desc:R.formatTime(h.time)+' · '+R.statusIcon(item)+' '+R.statusLabel(item),img:R.iconOf(item),pic_url:R.iconOf(item),url:$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id),col_type:'avatar',extra:{lineVisible:false}});});d.push(R.actionChip('清空最近打开',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearOpenHistory();refreshPage(false);return'toast://最近打开已清空';})));}
this.pushSpacer(d);this.pushSection(d,'导入记录',imports.length?'最近 '+imports.length+' 条':'暂无导入记录');if(imports.length){imports.slice(0,20).forEach(function(h){var item=R.findById(h.id,false),icon=item?R.iconOf(item):R.fallbackIcon({category:'tools'}),url=item?'hiker://page/ruleRepoDetail?rule=&simple=true':'hiker://empty';d.push({title:h.name||h.id,desc:String(h.version||'--')+' · '+R.formatTime(h.time),img:icon,pic_url:icon,url:url,col_type:'avatar',extra:{lineVisible:false,pageTitle:h.name||'程序详情',hc_tk_local_repo_item_id:h.id}});});d.push(R.actionChip('清空导入记录',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearImportHistory();refreshPage(false);return'toast://导入历史已清空';})));}else this.pushEmpty(d,'暂无导入记录','从仓库导入或更新程序后会自动记录。');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 history 加载失败："+String(e&&e.message||e)); }

/* settings apps/tools/rule-repo/releases/3.5.3-rc7/settings.js sha256:86ae989b6a7083267cdb6e40bdcfa8363068fbead388766ce23dad0a67a0e2af */
try {
/* 我的规则仓库 3.5.3-rc7 - Native App Shell 5.0 settings */
(function(R){
R.settingsPage=function(){
 setPageTitle('设置');var d=[],cache=this.cacheMs(),probe=this.probeMs(),src=this.lastCloudSource?this.lastCloudSource():'--',presence=this.installProbeEnabled&&this.installProbeEnabled();
 d.push(this.hero('设置','同步、备份、记录与诊断',this.uiIcon('settings'),'hiker://empty'));
 this.pushSection(d,'体验与同步','日常高频操作');
 var probeCode="(function(){var map={'关闭':0,'30秒':30000,'60秒':60000,'180秒':180000,'300秒':300000},r=$.require('hiker://page/ruleRepoCore');r.setSetting('probe_ms',map[String(input||'60秒')]);refreshPage(false);return 'toast://已设置';})()";
 var cacheCode="(function(){var map={'5分钟':300000,'15分钟':900000,'30分钟':1800000,'60分钟':3600000},r=$.require('hiker://page/ruleRepoCore');r.setSetting('cache_ms',map[String(input||'30分钟')]||1800000);refreshPage(false);return 'toast://已设置';})()";
 d.push(this.quickAction('自动检查','updates',this.selectRoute('自动检查频率',['关闭','30秒','60秒','180秒','300秒'],probeCode,2)));
 d.push(this.quickAction('离线缓存','history',this.selectRoute('离线缓存时间',['5分钟','15分钟','30分钟','60分钟'],cacheCode,2)));
 d.push(this.quickAction('立即同步','sync',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://同步完成':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}})));
 d.push(this.quickAction('版本更新','settings','hiker://page/ruleRepoUpdate?rule=&simple=true'));
 d.push(this.infoRow('当前策略',(probe<=0?'自动检查关闭':'每 '+Math.round(probe/1000)+' 秒检查')+' · 缓存 '+Math.round(cache/60000)+' 分钟'));d.push(this.infoRow('云端通道',src));
 d.push(this.sectionLine());this.pushSection(d,'数据管理','只处理规则仓库自己的记录与偏好');
 d.push(this.quickAction('备份','backup',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');return'copy://'+r.exportState();})));
 var restoreCode="(function(){try{var r=$.require('hiker://page/ruleRepoCore');r.restoreState(String(input||''));r.clearSelection();r.clearPresenceCache&&r.clearPresenceCache();refreshPage(false);return 'toast://已恢复';}catch(e){return 'toast://恢复失败';}})()";d.push(this.quickAction('恢复','history',this.inputRoute('粘贴备份 JSON',restoreCode,'')));
 d.push(this.quickAction('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));
 var clearCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),v=String(input||'');if(v==='最近打开')r.clearOpenHistory();else if(v==='搜索历史')r.clearSearchHistory();else if(v==='收藏')r.clearFavorites();else if(v==='导入记录'){r.clearImportHistory();r.clearInstalled();}r.clearPresenceCache&&r.clearPresenceCache();refreshPage(false);return 'toast://已清理 '+v;})()";
 d.push(this.quickAction('清理记录','more',this.selectRoute('选择要清理的内容',['最近打开','搜索历史','收藏','导入记录'],clearCode,2)));
 d.push(this.sectionLine());this.pushSection(d,'实验能力','只在测试通道验证，不影响正式版');
 var presenceCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),on=String(input||'开启')==='开启';r.setSetting('install_probe',on?'1':'0');r.clearPresenceCache&&r.clearPresenceCache();refreshPage(false);return 'toast://安装状态探针已'+(on?'开启':'关闭');})()";
 d.push(this.infoRow('安装状态探针',presence?'已开启':'已关闭'));d.push({title:'调整探针',col_type:'scroll_button',url:this.selectRoute('安装状态探针',['开启','关闭'],presenceCode,2),extra:{lineVisible:false}});d.push(this.compactInfo('说明','测试版尝试通过规则首页路由判断程序是否存在；异常时自动回退到仓库导入记录。','hiker://empty'));
 d.push(this.sectionLine());this.pushSection(d,'关于','工程信息后置，不占首页');
 d.push(this.quickAction('版本信息','updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));d.push(this.quickAction('产品说明','home','hiker://page/ruleRepoAbout?rule=&simple=true'));d.push(this.quickAction('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));d.push(this.quickAction('诊断信息','settings',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore'),src=r.lastCloudSource?r.lastCloudSource():'--',rev=String(getItem(r.manifestRevisionKey,'--')||'--');return'confirm://Core '+r.version+'\nbuild '+r.build+'\nUI '+String(r.nativeUi5Version||'--')+'\nrevision '+rev+'\nsource '+src;})));
 d.push(this.sectionLine());this.pushNav(d,'settings');setResult(d);
};
R.aboutPage=function(){setPageTitle('关于');var d=[],repo=this.findById('rule-repo')||{};d.push(this.hero('我的规则仓库','海阔视界专属 · 规则管理中心',this.iconOf(repo),'hiker://empty'));this.pushSection(d,'核心能力','');d.push(this.quickAction('分类管理','category','hiker://page/ruleRepoCategory?rule=&simple=true'));d.push(this.quickAction('搜索','search','hiker://page/ruleRepoSearch?rule=&simple=true'));d.push(this.quickAction('版本更新','updates','hiker://page/ruleRepoUpdates?rule=&simple=true'));d.push(this.quickAction('备份恢复','backup','hiker://page/ruleRepoSettings?rule=&simple=true'));d.push(this.sectionLine());d.push(this.infoRow('当前 Core',this.version));d.push(this.infoRow('Build',this.build));d.push(this.infoRow('UI','Native App Shell 5.0'));d.push(this.infoRow('通道',this.isTestChannel()?'Test':'Stable'));d.push(this.compactInfo('产品原则','稳定优先 · 主任务优先 · 原生组件优先 · Stable/Test 分层 · 异常可恢复','hiker://empty'));d.push(this.sectionLine());this.pushNav(d,'settings');setResult(d);};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 settings 加载失败："+String(e&&e.message||e)); }

/* aboutPatch apps/tools/rule-repo/releases/3.5.3-rc9/about_patch.js sha256:186782641a590317373ab727c389a71f8d9822dc2fe41f1d2d5dfdefb941cd34 */
try {
/* 我的规则仓库 3.5.3-rc9 - about/runtime label patch */
(function(R){
R.aboutPage=function(){
 setPageTitle('关于');
 var d=[],repo=this.findById('rule-repo')||{},channel=this.isTestChannel()?'Test':'Stable';
 d.push(this.hero('我的规则仓库','海阔视界专属 · 规则管理中心',this.iconOf(repo),'hiker://empty'));
 this.pushSection(d,'核心能力','围绕发现、管理、更新和恢复组织');
 d.push(this.quickAction('分类管理','category','hiker://page/ruleRepoCategory?rule=&simple=true'));
 d.push(this.quickAction('搜索','search','hiker://page/ruleRepoSearch?rule=&simple=true'));
 d.push(this.quickAction('版本更新','updates','hiker://page/ruleRepoUpdates?rule=&simple=true'));
 d.push(this.quickAction('备份恢复','backup','hiker://page/ruleRepoSettings?rule=&simple=true'));
 d.push(this.sectionLine());
 this.pushSection(d,'当前版本','运行信息集中显示，不占首页主视觉');
 d.push(this.infoRow('版本',String(this.version||'--')));
 d.push(this.infoRow('通道',channel));
 d.push(this.infoRow('界面',String(this.releaseLabel||'Product Hub 6.0')));
 d.push(this.infoRow('Build',String(this.build||'--')));
 d.push(this.compactInfo('产品原则','稳定优先 · 主任务优先 · 原生组件优先 · Stable/Test 分层 · 异常可恢复','hiker://empty'));
 d.push(this.sectionLine());
 this.pushNav(d,'settings');
 setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 aboutPatch 加载失败："+String(e&&e.message||e)); }

/* nativeProduct8 apps/tools/rule-repo/releases/3.5.3-rc11/native_product8.js sha256:8e68283fb01ff77f96bcce09ddd6792764c065a4cae927cb1a27ca490e926924 */
try {
/* 我的规则仓库 3.5.3-rc11 - Native Product 8.0 reference-fidelity UI */
(function(R){
R.nativeProductVersion='8.0.0';

R.nativeHtml=function(value){
 return String(value==null?'':value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
};

R.nativeVersionText=function(item){
 var s=this.cleanVersion(item&&item.version||'').replace(/^Stable\s*/i,'').replace(/\s*·.*$/,'').trim(),m=s.match(/(\d+\.\d+(?:\.\d+)?(?:-[0-9A-Za-z.]+)?)/);
 if(m)s=m[1].replace(/-b\d+$/i,'');
 if(s.length>18)s=s.slice(0,18)+'…';
 return s||'--';
};

R.nativeStatusMeta=function(item){
 var group=String(item&&item.entryType||'')==='channel-group',s=group?'版本中心':String(this.premiumStatusText?this.premiumStatusText(item):this.displayStatus(item));
 if(s==='可更新'||s==='有新版本')return{label:'可更新',color:'#F59E0B'};
 if(s==='已安装'||s==='已记录'||s==='已同步'||s==='已导入')return{label:s==='已安装'?'已安装':'已同步',color:'#22A06B'};
 if(group||s==='版本中心'||s==='多版本')return{label:'版本中心',color:'#1677FF'};
 return{label:'未安装',color:'#8A8F98'};
};

R.nativeStatusRich=function(item){
 var s=this.nativeStatusMeta(item);return'<font color="'+s.color+'"><b>'+this.nativeHtml(s.label)+'</b></font>';
};

R.nativeProgramSummary=function(item){
 if(String(item&&item.entryType||'')==='channel-group')return'正式 / 测试 / 本地统一管理 · 支持更新与恢复';
 var a=[String(item&&item.subCategory||item&&item.categoryName||'程序'),String(item&&item.mode||'')==='remote'?'远程代码':'本地代码'];
 if(this.isFav(item))a.push('已收藏');
 return a.join(' · ');
};

R.nativeProgramTags=function(item){
 var source=String(item&&item.entryType||'')==='channel-group'?[String(item.categoryName||'程序'),'管理','版本']:[String(item.categoryName||'程序')].concat(item.tags||[]),out=[],seen={};
 for(var i=0;i<source.length&&out.length<3;i++){var v=String(source[i]||'').trim();if(v&&!seen[v]){seen[v]=1;out.push(v);}}
 return out;
};

R.nativeProgramMetaRow=function(item){
 var tags=this.nativeProgramTags(item),bits=[];for(var i=0;i<tags.length;i++)bits.push('<font color="#1677FF">'+this.nativeHtml(tags[i])+'</font>');
 return{title:'　　　　'+bits.join('　')+'<br>　　　　<small><font color="#7A7F87">'+this.nativeHtml(this.nativeProgramSummary(item))+'</font></small>',col_type:'rich_text',extra:{textSize:13,lineSpacing:0,id:'rule-repo-native-meta-'+String(item.id||''),cls:'rule-repo-native-program-meta'}};
};

R.nativeProgramCard=function(item){
 var group=String(item&&item.entryType||'')==='channel-group',st=this.nativeStatusMeta(item),fav=this.isFav(item),detail='hiker://page/ruleRepoDetail?rule=&simple=true&id='+encodeURIComponent(String(item.id||'')),extra={lineVisible:false,pageTitle:String(item.name||'程序'),hc_tk_local_repo_item_id:String(item.id||''),id:'rule-repo-native-card-'+String(item.id||''),cls:'rule-repo-native-program-card'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st.label==='可更新'?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:String(item.name||'程序')+'  '+this.nativeVersionText(item),desc:this.nativeStatusRich(item),img:this.iconOf(item),pic_url:this.iconOf(item),url:detail,col_type:'avatar',extra:extra};
};

R.itemCard=function(item){return this.nativeProgramCard(item);};
R.pushProgram=function(d,item){d.push(this.nativeProgramCard(item));d.push(this.nativeProgramMetaRow(item));d.push(this.programLine());};

R.nativeMetricArt=function(value,color,active){
 var bg=active?color:'#F7F9FC',fg=active?'#FFFFFF':color,border=active?color:'#E5EAF1',svg='<svg xmlns="http://www.w3.org/2000/svg" width="112" height="84" viewBox="0 0 112 84"><rect x="2" y="2" width="108" height="80" rx="18" fill="'+bg+'" stroke="'+border+'" stroke-width="2"/><text x="56" y="57" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="700" fill="'+fg+'">'+String(value||0)+'</text></svg>';
 return'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
};

R.metricCard=function(title,value,view,active,key){
 var on=String(active)===String(view),colors={all:'#1677FF',installed:'#22A06B',updates:'#F59E0B',favorites:'#E2558D'},color=colors[String(view)]||'#1677FF',img=this.nativeMetricArt(value,color,on);
 return{title:String(title||''),img:img,pic_url:img,col_type:'icon_small_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,id:'rule-repo-native-metric-'+String(view),cls:'rule-repo-native-metric'}};
};

R.nativeCategories=function(items){
 var count=this.categoryCounts(items),base=[['all','全部'],['video','视频'],['comic','漫画'],['cloud','网盘'],['tools','工具'],['aggregate','聚合']],out=[];
 for(var i=0;i<base.length;i++)out.push({id:base[i][0],name:base[i][1],count:base[i][0]==='all'?items.length:Number(count[base[i][0]]||0)});
 return out;
};

R.nativeCategoryTab=function(cat,active,key){
 var on=String(active)===String(cat.id),title=on?cat.name+' '+cat.count:cat.name;
 return{title:title,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);clearMyVar('hc_tk_local_repo_home_sub');refreshPage(false);return'hiker://empty';},key,cat.id),extra:{lineVisible:false,id:'rule-repo-native-tab-'+String(cat.id)}};
};

R.nativeHomeItems=function(items,view,category,sub,sort){
 var state={keyword:'',view:'all',category:category,subCategory:sub,tag:'all',sort:sort,mode:'all'},a=this.applyFilters(items,state),self=this,favs=this.favIds();
 if(view==='installed')a=a.filter(function(x){return self.actualInstalled?self.actualInstalled(x):!!self.installedVersion(x);});
 else if(view==='updates')a=a.filter(function(x){return(self.actualStatus?self.actualStatus(x):self.statusOf(x))==='可更新';});
 else if(view==='favorites')a=a.filter(function(x){return favs.indexOf(String(x.id||''))>=0;});
 return a;
};

R.nativeTool=function(title,icon,url,id){var img=this.uiIcon(icon);return{title:String(title||''),img:img,pic_url:img,url:url||'hiker://empty',col_type:'icon_small_3',extra:{lineVisible:false,id:'rule-repo-native-tool-'+String(id||icon)}};};

R.nativeTransparentIcon=function(){return'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"></svg>');};

R.nativePaneCell=function(title,count,value,active,key,kind,category){
 var on=String(active)===String(value),icon=kind==='main'?this.uiIconState('category',on):this.uiIcon(kind==='group'?'category':'filter'),url;
 if(kind==='main'||kind==='group')url=$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);clearMyVar('hc_tk_local_repo_sub');clearMyVar('hc_tk_local_repo_tag');refreshPage(false);return'hiker://empty';},key,value);
 else url=$('#noLoading#').lazyRule(function(cat,sub){putMyVar('hc_tk_local_repo_category',cat);putMyVar('hc_tk_local_repo_sub',sub);putMyVar('hc_tk_local_repo_home_category',cat);putMyVar('hc_tk_local_repo_home_sub',sub);putMyVar('hc_tk_local_repo_home_view','all');return'hiker://page/ruleRepoHome?rule=&simple=true';},category,value);
 return{title:(kind==='sub'?'　':'')+String(title||'')+'  '+String(count||0),img:icon,pic_url:icon,url:url,col_type:'icon_2',extra:{lineVisible:false,id:'rule-repo-native-pane-'+String(kind)+'-'+String(category||value)+'-'+String(value)}};
};

R.nativeEmptyPaneCell=function(id){var img=this.nativeTransparentIcon();return{title:' ',img:img,pic_url:img,url:'hiker://empty',col_type:'icon_2',extra:{lineVisible:false,id:'rule-repo-native-pane-empty-'+String(id)}};};

R.nativeCategoryTree=function(items,category){
 var cats=this.nativeCategories(items),out=[],self=this;
 function append(cat){if(cat.id==='all'||!cat.count)return;out.push({kind:'group',category:cat.id,id:cat.id,title:cat.name,count:cat.count});var subs=self.subCategories(items,cat.id);for(var j=1;j<subs.length;j++)out.push({kind:'sub',category:cat.id,id:subs[j].id,title:subs[j].name,count:subs[j].count});}
 if(category==='all'){for(var i=0;i<cats.length;i++)append(cats[i]);}
 else{for(var k=0;k<cats.length;k++)if(cats[k].id===category){append(cats[k]);break;}}
 return out;
};

R.home=function(){
 setPageTitle(this.productTitle());var d=[],m,items;
 try{m=this.manifest(false);items=(m.items||[]).map(this.normalizeItem.bind(this));}catch(e){setResult([{title:'暂时无法打开程序库',desc:this.friendlyError(e),url:'hiker://page/ruleRepoUpdates?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();
 var stats=this.stats(items),repo=this.findById('rule-repo')||{name:'我的规则仓库',category:'tools'},view=String(getMyVar('hc_tk_local_repo_home_view','all')||'all'),cat=String(getMyVar('hc_tk_local_repo_home_category','all')||'all'),sub=String(getMyVar('hc_tk_local_repo_home_sub','all')||'all'),sort=String(getMyVar('hc_tk_local_repo_home_sort','default')||'default'),cats=this.nativeCategories(items),filtered=this.nativeHomeItems(items,view,cat,sub,sort),sortLabel=sort==='default'?'默认排序':(sort==='updated'?'最近更新':(sort==='name'?'名称排序':'版本排序'));
 d.push(this.hero('我的规则仓库','海阔视界专属 · 规则管理中心',this.iconOf(repo),'hiker://page/ruleRepoAbout?rule=&simple=true'));
 for(var ci=0;ci<cats.length;ci++)d.push(this.nativeCategoryTab(cats[ci],cat,'hc_tk_local_repo_home_category'));
 d.push(this.metricCard('全部',stats.all,'all',view,'hc_tk_local_repo_home_view'));
 d.push(this.metricCard('已安装',stats.installed,'installed',view,'hc_tk_local_repo_home_view'));
 d.push(this.metricCard('可更新',stats.updates,'updates',view,'hc_tk_local_repo_home_view'));
 d.push(this.metricCard('收藏',stats.favorites,'favorites',view,'hc_tk_local_repo_home_view'));
 if(stats.updates>0)d.push(this.compactInfo('有 '+stats.updates+' 个程序可以更新','进入更新中心查看','hiker://page/ruleRepoUpdates?rule=&simple=true'));
 d.push(this.sectionLine());d.push(this.sectionToolbar('我的程序 · '+filtered.length,'search','hiker://page/ruleRepoSearch?rule=&simple=true'));
 var sortCode="(function(){var map={'默认排序':'default','最近更新':'updated','名称排序':'name','版本排序':'version'};putMyVar('hc_tk_local_repo_home_sort',map[String(input||'默认排序')]||'default');refreshPage(false);return 'hiker://empty';})()";
 d.push(this.nativeTool(sortLabel,'filter',this.selectRoute('排序方式',['默认排序','最近更新','名称排序','版本排序'],sortCode,2),'sort'));
 d.push(this.nativeTool('分类筛选','category','hiker://page/ruleRepoCategory?rule=&simple=true','category'));
 d.push(this.nativeTool('同步目录','sync',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://云端目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}}),'sync'));
 for(var i=0;i<filtered.length;i++)this.pushProgram(d,filtered[i]);
 if(!filtered.length)this.pushEmpty(d,'没有匹配程序','切换状态、分类或在分类页重置筛选。');
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};

R.categoryPage=function(){
 setPageTitle('分类管理');var d=[],items;
 try{items=this.items(false);}catch(e){setResult([{title:'暂时无法读取分类',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 var active=String(getMyVar('hc_tk_local_repo_category','all')||'all'),cats=this.nativeCategories(items),tree=this.nativeCategoryTree(items,active),rows=Math.max(cats.length,tree.length);
 d.push(this.sectionToolbar('主分类　/　子分类','search','hiker://page/ruleRepoSearch?rule=&simple=true'));
 for(var i=0;i<rows;i++){
  if(i<cats.length)d.push(this.nativePaneCell(cats[i].name,cats[i].count,cats[i].id,active,'hc_tk_local_repo_category','main',cats[i].id));else d.push(this.nativeEmptyPaneCell('left-'+i));
  if(i<tree.length)d.push(this.nativePaneCell(tree[i].title,tree[i].count,tree[i].id,active,'hc_tk_local_repo_category',tree[i].kind,tree[i].category));else d.push(this.nativeEmptyPaneCell('right-'+i));
 }
 d.push(this.sectionLine());this.pushNav(d,'category');setResult(d);
};

R.nativeDetailTagRow=function(item){
 var tags=this.nativeProgramTags(item),bits=[];for(var i=0;i<tags.length;i++)bits.push('<font color="#1677FF">'+this.nativeHtml(tags[i])+'</font>');
 return{title:bits.join('　'),col_type:'rich_text',extra:{textSize:13,lineSpacing:0,id:'rule-repo-native-detail-tags-'+String(item.id||'')}};
};

R.detailPage=function(){
 var params=typeof MY_PARAMS==='object'&&MY_PARAMS?MY_PARAMS:{},id=String(params.hc_tk_local_repo_item_id||getParam('id')||''),item=this.findById(id,false),d=[];
 if(!item){setResult([{title:'这个程序暂时不可用',desc:'云端目录可能已经更新，请返回首页重新同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 if(item.entryType==='channel-group'||item.channelsPath)return this.channelPage(item);
 setPageTitle(item.name);try{setPagePicUrl(this.iconOf(item));}catch(e){}
 this.clearPresenceCache&&this.clearPresenceCache();var st=this.nativeStatusMeta(item),lastImport=this.lastImportedTime(item),lastOpen=this.lastOpenedTime?this.lastOpenedTime(item):0,localVersion=this.installedVersion(item)||'未记录',size=item.bytes?Math.max(1,Math.round(Number(item.bytes)/1024))+' KB':'轻量规则';
 d.push(this.hero(item.name,this.nativeVersionText(item)+' · '+st.label+' · '+String(item.categoryName||'程序'),this.iconOf(item),'hiker://empty'));
 d.push(this.infoRow('云端版本',this.nativeVersionText(item)));d.push(this.infoRow('本地版本',localVersion));d.push(this.infoRow('大小',size));d.push(this.infoRow('类型',item.mode==='remote'?'远程代码程序':'本地代码程序'));d.push(this.infoRow('更新时间',item.updatedAt||'--'));
 d.push(this.nativeDetailTagRow(item));d.push(this.compactInfo('程序说明',String(item.desc||this.nativeProgramSummary(item)),'hiker://empty'));
 d.push(this.sectionLine());d.push(this.primaryAction('打开程序',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)));d.push(this.secondaryAction(st.label==='可更新'?'更新到最新版':'导入 / 覆盖',$('#noLoading#').lazyRule(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))));
 d.push(this.sectionLine());
 d.push(this.quickAction5(this.isFav(item)?'已收藏':'收藏','favorite',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)));
 d.push(this.quickAction5('检查更新','updates',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id,true);if(!x)return'toast://程序不存在';r.clearPresenceCache&&r.clearPresenceCache();return'toast://'+r.nativeStatusMeta(x).label+' · 云端 '+r.nativeVersionText(x);},item.id)));
 d.push(this.quickAction5('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));
 d.push(this.quickAction5('备份','backup',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');return'copy://'+r.exportState();})));
 var moreCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),v=String(input||''),id="+JSON.stringify(item.id)+";if(v==='设置')return 'hiker://page/ruleRepoSettings?rule=&simple=true';if(v==='清除版本记录'){r.removeInstalled(id);refreshPage(false);return 'toast://已清除仓库版本记录';}return 'hiker://empty';})()";d.push(this.quickAction5('更多','more',this.selectRoute('更多操作',['设置','清除版本记录'],moreCode,2)));
 if(lastImport||lastOpen){var recent=[];if(lastImport)recent.push('导入 '+this.formatShortTime(lastImport));if(lastOpen)recent.push('打开 '+this.formatShortTime(lastOpen));d.push(this.compactInfo('最近使用',recent.join(' · '),'hiker://page/ruleRepoHistory?rule=&simple=true'));}
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};

R.nativeChannelCard=function(parent,c,current){
 var ch=String(c.channel||''),label=ch==='stable'?'正式版':(ch==='test'?'测试版':(ch==='local'?'本地版':'版本')),raw=this.channelInstallRaw(parent,c),color=current?'#22A06B':(ch==='stable'?'#1677FF':(ch==='test'?'#F59E0B':'#8D68F8')),status=current?'当前运行':(ch==='stable'?'稳定推荐':(ch==='test'?'抢先体验':'独立安装'));
 return{title:label+'  '+String(c.version||'--'),desc:'<font color="'+color+'"><b>'+status+'</b></font>',img:String(c.icon||this.iconOf(parent)),pic_url:String(c.icon||this.iconOf(parent)),url:$('#noLoading#').lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),col_type:'avatar',extra:{lineVisible:false,id:'rule-repo-native-channel-'+ch,cls:'rule-repo-native-channel'}};
};

R.channelProductCard=function(parent,c,current){return this.nativeChannelCard(parent,c,current);};
R.pushChannelBlock=function(d,parent,c,current){
 d.push(this.nativeChannelCard(parent,c,current));var hl=Array.isArray(c.highlights)?c.highlights.slice(0,3):[],bits=[];for(var i=0;i<hl.length;i++)bits.push('<font color="#1677FF">'+this.nativeHtml(hl[i])+'</font>');
 d.push({title:'　　　　'+bits.join('　')+'<br>　　　　<small><font color="#7A7F87">点击整行即可导入或切换此版本</font></small>',col_type:'rich_text',extra:{textSize:13,lineSpacing:0,id:'rule-repo-native-channel-meta-'+String(c.channel||'')}});d.push(this.programLine());
};

R.channelPage=function(parent){
 setPageTitle(parent.name);var d=[],meta=this.channelMeta(parent),cs,i,stable=null,test=null,local=null;
 if(!meta){setResult([{title:'版本信息暂时不可用',desc:'请稍后重试，或返回首页执行一次同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 try{setPagePicUrl(this.iconOf(parent));}catch(e){}
 cs=meta.channels||[];for(i=0;i<cs.length;i++){if(cs[i].channel==='stable')stable=cs[i];else if(cs[i].channel==='test')test=cs[i];else if(cs[i].channel==='local')local=cs[i];}
 var selfRepo=String(parent.id||'')==='rule-repo',coexist=selfRepo||!!(parent.raw&&parent.raw.allowCoexist),currentChannel=selfRepo?(this.isTestChannel()?'test':'stable'):'',openName=selfRepo&&this.isTestChannel()?'我的规则仓库·测试版':String(parent.name||'');
 d.push(this.hero(parent.name,'正式 / 测试 / 本地统一版本中心',this.iconOf(parent),'hiker://empty'));
 d.push(this.infoRow('当前版本',selfRepo?(this.isTestChannel()?'测试版 '+this.version:'正式版 '+this.version):'请选择下方版本'));
 if(stable)d.push(this.infoRow('正式版本',String(stable.version||'--')));if(test)d.push(this.infoRow('测试版本',String(test.version||'--')));d.push(this.infoRow('本地版本',local?String(local.version||'有'):'暂无'));
 d.push(this.sectionLine());d.push(this.primaryAction('打开程序','hiker://home@'+openName+'||hiker://home'));d.push(this.secondaryAction('检查版本',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://版本信息已更新':'toast://当前已是最新';}catch(e){hideLoading();return'toast://同步失败';}})));
 d.push(this.sectionLine());d.push(this.sectionToolbar('可用版本 · '+cs.length,'updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));
 if(stable)this.pushChannelBlock(d,parent,stable,currentChannel==='stable');if(test)this.pushChannelBlock(d,parent,test,currentChannel==='test');if(local)this.pushChannelBlock(d,parent,local,currentChannel==='local');
 d.push(this.sectionLine());
 d.push(this.quickAction5(this.isFav(parent)?'已收藏':'收藏','favorite',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},parent.id)));
 d.push(this.quickAction5('同步','sync',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败';}})));
 d.push(this.quickAction5('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));d.push(this.quickAction5('设置','settings','hiker://page/ruleRepoSettings?rule=&simple=true'));d.push(this.quickAction5('返回仓库','home','hiker://page/ruleRepoHome?rule=&simple=true'));
 d.push(this.sectionLine());if(coexist)d.push(this.compactInfo('版本关系','正式版与测试版可同时保留；测试异常时从正式版重新导入即可恢复。','hiker://empty'));else if(local)d.push(this.compactInfo('版本关系','正式版与测试版同名覆盖；本地版独立命名，可与远程版并存。','hiker://empty'));else d.push(this.compactInfo('版本关系','正式版与测试版同名覆盖；测试异常时重新导入正式版即可恢复。','hiker://empty'));
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};

R.ruleRepoChannelFallback=function(){
 var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[
  {channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.2',build:364,path:'apps/tools/rule-repo/rule_repo_remote_v352.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'已验证稳定 · 日常使用与恢复入口',highlights:['稳定日常使用','安全同步与多镜像'],icon:icon},
  {channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.3-rc11',baseVersion:'3.5.2',targetVersion:'3.5.3',build:376,path:'apps/tools/rule-repo/rule_repo_test_v123.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Native Product 8.0 · 参考图关键视觉关系重建',highlights:['动态统计卡','状态右标与标签层','双栏分类树','紧凑版本详情'],icon:icon}
 ]};
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 nativeProduct8 加载失败："+String(e&&e.message||e)); }

/* stableRuntimeContract apps/tools/rule-repo/releases/3.5.3-rc11/runtime_contract.js sha256:8e659107aaaf621fbb0e9e80ebc528c78e9e1b27141770f9e1b3eac63369a3c6 */
try {
/* 我的规则仓库 3.5.3-rc11 - Native Product 8.0 runtime contract */
(function(R){
R.runtimeContractVersion='1.10.0';
R.assertRuntimeContract=function(){
 var required=['home','categoryPage','searchPage','updatesPage','detailPage','channelPage','historyPage','settingsPage','aboutPage','pushNav','pushSection','pushSpacer','pushEmpty','formatTime','scopeChip','itemCard','selectCard','recentTile','actionIcon','hero','friendlyError','compactInfo','primaryAction','secondaryAction','sectionLine','programLine','metricCard','metricInfo','categoryTile','quickAction','quickAction5','sectionToolbar','safeDecodeKeyword','premiumStatusText','statusLabel','tagChip','pushProgram','categorySplitCell','channelMeta','ruleRepoChannelFallback','channelInstallRaw','channelProductCard','pushChannelBlock','installProbeEnabled','rulePresence','actualStatus','actualInstalled','clearPresenceCache','syncManifest','manifest','items','findById','importRule','productStatusShort','infoPair','sectionTitlePair','selectRoute','inputRoute','uiIconState','infoRow','nativeHtml','nativeVersionText','nativeStatusMeta','nativeStatusRich','nativeProgramSummary','nativeProgramTags','nativeProgramMetaRow','nativeProgramCard','nativeMetricArt','nativeCategories','nativeCategoryTab','nativeHomeItems','nativeTool','nativeTransparentIcon','nativePaneCell','nativeEmptyPaneCell','nativeCategoryTree','nativeDetailTagRow','nativeChannelCard'];
 var missing=[],i;for(i=0;i<required.length;i++)if(typeof this[required[i]]!=='function')missing.push(required[i]);
 if(missing.length)throw new Error('运行时契约缺失：'+missing.join(', '));return true;
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 stableRuntimeContract 加载失败："+String(e&&e.message||e)); }

/* stablePatch apps/tools/rule-repo/releases/3.5.3/stable_patch.js sha256:619bd181c6e9474be09aa82730370542f40ac6b115d4db874ac075cbbb912831 */
try {
/* 我的规则仓库 v3.5.3 Stable - promoted from verified 3.5.3-rc11 */
(function(R){
R.version='3.5.3';
R.build=377;
R.channel='stable';
R.releaseLabel='Native Product 8.0 · Stable';
R.updatedAt='2026-08-21';
R.ruleRepoChannelFallback=function(){
 var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';
 return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[
  {channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.3',build:377,path:'apps/tools/rule-repo/rule_repo_remote_v353.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'RC11 实机验证晋级 · 日常使用与恢复入口',highlights:['首页状态工作台','程序状态与标签分层','双栏分类树','紧凑版本中心'],icon:icon},
  {channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.4-rc1',baseVersion:'3.5.3',targetVersion:'3.5.4',build:378,path:'apps/tools/rule-repo/rule_repo_test_v124.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Native Product 9.0 · 实机细节修复',highlights:['矢量数字统计','分类透明占位','卡片信息对齐','搜索页收敛'],icon:icon}
 ]};
};
if(typeof R.assertRuntimeContract==='function')R.assertRuntimeContract();
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 stablePatch 加载失败："+String(e&&e.message||e)); }

/* nativeProduct9 apps/tools/rule-repo/releases/3.5.4-rc1/native_product9.js sha256:5b982a1c1ba046a0b2ec85fd9b815322a08ec8ce1f21ab63afb809f92126397b */
try {
/* 我的规则仓库 3.5.4-rc1 - Native Product 9.0 real-device polish */
(function(R){
R.nativeProductVersion='9.0.0';

R.nativeDigitArt=function(value,color){
 var patterns={
  '0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg',
  '5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg'
 },rects={
  a:[4,0,12,3],b:[16,3,3,12],c:[16,18,3,12],d:[4,30,12,3],
  e:[1,18,3,12],f:[1,3,3,12],g:[4,15,12,3]
 },s=String(Math.max(0,Math.round(Number(value)||0))).slice(0,3),gap=4,w=20,total=s.length*w+(s.length-1)*gap,start=(112-total)/2,y=25,out='';
 for(var i=0;i<s.length;i++){
  var p=patterns[s.charAt(i)]||patterns['0'],x=start+i*(w+gap);
  for(var j=0;j<p.length;j++){
   var q=rects[p.charAt(j)];out+='<rect x="'+(x+q[0])+'" y="'+(y+q[1])+'" width="'+q[2]+'" height="'+q[3]+'" rx="1.5"/>';
  }
 }
 return'<g fill="'+color+'">'+out+'</g>';
};

R.nativeMetricArt=function(value,color,active){
 var bg=active?color:'#F7F9FC',fg=active?'#FFFFFF':color,border=active?color:'#E5EAF1',svg='<svg xmlns="http://www.w3.org/2000/svg" width="112" height="84" viewBox="0 0 112 84"><rect x="2" y="2" width="108" height="80" rx="18" fill="'+bg+'" stroke="'+border+'" stroke-width="2"/>'+this.nativeDigitArt(value,fg)+'</svg>';
 return'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
};

R.metricCard=function(title,value,view,active,key){
 var on=String(active)===String(view),colors={all:'#1677FF',installed:'#22A06B',updates:'#F59E0B',favorites:'#E2558D'},color=colors[String(view)]||'#1677FF',img=this.nativeMetricArt(value,color,on);
 return{title:String(title||'')+' '+String(value==null?0:value),img:img,pic_url:img,col_type:'icon_small_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,id:'rule-repo-native9-metric-'+String(view),cls:'rule-repo-native9-metric'}};
};

R.nativeTransparentIcon=function(){
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#FFFFFF" fill-opacity="0.001"/></svg>';
 return'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
};

R.nativeMetaIndent=function(){return'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';};

R.nativeProgramMetaRow=function(item){
 var tags=this.nativeProgramTags(item),bits=[],pad=this.nativeMetaIndent();
 for(var i=0;i<tags.length;i++)bits.push('<font color="#1677FF">'+this.nativeHtml(tags[i])+'</font>');
 return{title:pad+bits.join('　')+'<br>'+pad+'<small><font color="#7A7F87">'+this.nativeHtml(this.nativeProgramSummary(item))+'</font></small>',col_type:'rich_text',extra:{textSize:13,lineSpacing:0,id:'rule-repo-native9-meta-'+String(item.id||''),cls:'rule-repo-native9-program-meta'}};
};

R.nativeProgramCard=function(item){
 var group=String(item&&item.entryType||'')==='channel-group',st=this.nativeStatusMeta(item),fav=this.isFav(item),detail='hiker://page/ruleRepoDetail?rule=&simple=true&id='+encodeURIComponent(String(item.id||'')),extra={lineVisible:false,pageTitle:String(item.name||'程序'),hc_tk_local_repo_item_id:String(item.id||''),id:'rule-repo-native9-card-'+String(item.id||''),cls:'rule-repo-native9-program-card'};
 if(!group)extra.longClick=[
  {title:'打开',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)},
  {title:st.label==='可更新'?'更新':'导入 / 覆盖',js:$.toString(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))},
  {title:fav?'取消收藏':'收藏',js:$.toString(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)}
 ];
 return{title:String(item.name||'程序')+'　'+this.nativeVersionText(item),desc:this.nativeStatusRich(item),img:this.iconOf(item),pic_url:this.iconOf(item),url:detail,col_type:'avatar',extra:extra};
};

R.itemCard=function(item){return this.nativeProgramCard(item);};
R.pushProgram=function(d,item){d.push(this.nativeProgramCard(item));d.push(this.nativeProgramMetaRow(item));d.push(this.programLine());};

R.nativeChannelCard=function(parent,c,current){
 var ch=String(c.channel||''),label=ch==='stable'?'正式版':(ch==='test'?'测试版':(ch==='local'?'本地版':'版本')),raw=this.channelInstallRaw(parent,c),color=current?'#22A06B':(ch==='stable'?'#1677FF':(ch==='test'?'#F59E0B':'#8D68F8')),status=current?'当前运行':(ch==='stable'?'稳定推荐':(ch==='test'?'抢先体验':'独立安装'));
 return{title:label+'　'+String(c.version||'--'),desc:'<font color="'+color+'"><b>'+status+'</b></font>',img:String(c.icon||this.iconOf(parent)),pic_url:String(c.icon||this.iconOf(parent)),url:$('#noLoading#').lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),col_type:'avatar',extra:{lineVisible:false,id:'rule-repo-native9-channel-'+ch,cls:'rule-repo-native9-channel'}};
};
R.channelProductCard=function(parent,c,current){return this.nativeChannelCard(parent,c,current);};

R.nativeSearchScope=function(title,value,active,key,count){
 var on=String(active)===String(value),suffix=count==null?'':' '+String(count);
 return{title:(on?'● ':'')+String(title||'')+suffix,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false,id:'rule-repo-native9-search-scope-'+String(value)}};
};

R.nativeSearchMenu=function(mode,canClear){
 var options=['全部运行方式','仅看远程','仅看本地'];if(canClear)options.push('清空最近搜索');
 var code="(function(){var v=String(input||'');if(v==='仅看远程')putMyVar('hc_tk_local_repo_search_mode','remote');else if(v==='仅看本地')putMyVar('hc_tk_local_repo_search_mode','local');else if(v==='清空最近搜索'){$.require('hiker://page/ruleRepoCore').clearSearchHistory();}else putMyVar('hc_tk_local_repo_search_mode','all');refreshPage(false);return v==='清空最近搜索'?'toast://已清空最近搜索':'hiker://empty';})()";
 return this.selectRoute('搜索选项',options,code,2);
};

R.searchPage=function(){
 setPageTitle('搜索');var d=[],items;
 try{items=this.items(false);}catch(e){setResult([{title:'搜索暂时不可用',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();
 var raw=String(getParam('kw','')||getParam('s','')||''),pkw=this.safeDecodeKeyword(raw),kw=pkw||this.safeDecodeKeyword(getMyVar('hc_tk_local_repo_search_kw','')),scope=String(getMyVar('hc_tk_local_repo_search_scope','all')||'all'),mode=String(getMyVar('hc_tk_local_repo_search_mode','all')||'all'),stats=this.stats(items);
 if(pkw){putMyVar('hc_tk_local_repo_search_kw',pkw);this.recordSearch(pkw);}
 d.push({title:'搜索',url:$.toString(function(){var q=String(input||'').trim();putMyVar('hc_tk_local_repo_search_kw',q);var r=$.require('hiker://page/ruleRepoCore');if(q)r.recordSearch(q);refreshPage(false);return'hiker://empty';}),col_type:'input',extra:{defaultValue:kw,hint:'搜索名称、功能、标签或版本',onChange:$.toString(function(){putMyVar('hc_tk_local_repo_search_kw',String(input||''));})}});
 d.push(this.nativeSearchScope('全部','all',scope,'hc_tk_local_repo_search_scope',stats.all));
 d.push(this.nativeSearchScope('已安装','installed',scope,'hc_tk_local_repo_search_scope',stats.installed));
 d.push(this.nativeSearchScope('可更新','updates',scope,'hc_tk_local_repo_search_scope',stats.updates));
 d.push(this.nativeSearchScope('收藏','favorites',scope,'hc_tk_local_repo_search_scope',stats.favorites));
 var pool=items.slice(),self=this;
 if(scope==='installed')pool=pool.filter(function(x){return self.actualInstalled?self.actualInstalled(x):!!self.installedVersion(x);});
 else if(scope==='updates')pool=pool.filter(function(x){return x.entryType!=='channel-group'&&(self.actualStatus?self.actualStatus(x):self.statusOf(x))==='可更新';});
 else if(scope==='favorites')pool=pool.filter(function(x){return self.isFav(x);});
 if(mode==='remote')pool=pool.filter(function(x){return x.mode==='remote';});else if(mode==='local')pool=pool.filter(function(x){return x.mode!=='remote';});
 var modeLabel=mode==='remote'?'远程':(mode==='local'?'本地':'全部运行方式');
 if(kw){
  var a=pool.filter(function(x){return self.matchKeyword(x,kw);});d.push(this.sectionLine());d.push(this.sectionToolbar('搜索结果 · '+a.length+' · '+modeLabel,'filter',this.nativeSearchMenu(mode,false)));
  for(var i=0;i<a.length;i++)this.pushProgram(d,a[i]);
  if(!a.length)this.pushEmpty(d,'没有找到相关程序','换一个名称、功能、标签或搜索范围试试。');
 }else{
  var hist=this.searchHistory(),tags=this.popularTags(items,9),recent=this.recentItems?this.recentItems(pool,4):[];
  d.push(this.sectionLine());d.push(this.sectionToolbar(hist.length?'最近搜索 · '+hist.length:'发现程序 · '+modeLabel,'more',this.nativeSearchMenu(mode,hist.length>0)));
  for(var h=0;h<Math.min(hist.length,5);h++)d.push({title:String(hist[h]),desc:'再次搜索',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_search_kw',v);var r=$.require('hiker://page/ruleRepoCore');r.recordSearch(v);refreshPage(false);return'hiker://empty';},hist[h]),col_type:'text_1',extra:{lineVisible:false,id:'rule-repo-native9-search-history-'+h}});
  if(tags.length){d.push(this.sectionLine());this.pushSection(d,'热门标签','点击标签直接搜索');for(var t=0;t<tags.length;t++)d.push({title:'#'+String(tags[t].name||''),col_type:'text_3',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_search_kw',v);var r=$.require('hiker://page/ruleRepoCore');r.recordSearch(v);refreshPage(false);return'hiker://empty';},String(tags[t].name||'')),extra:{lineVisible:false,id:'rule-repo-native9-hot-tag-'+t}});}
  if(recent.length){d.push(this.sectionLine());d.push(this.sectionToolbar('最近使用 · '+recent.length,'history','hiker://page/ruleRepoHistory?rule=&simple=true'));for(var r=0;r<recent.length;r++)this.pushProgram(d,recent[r]);}
  if(!hist.length&&!tags.length&&!recent.length)this.pushEmpty(d,'搜索你的程序','支持名称、描述、标签、分类和版本。');
 }
 d.push(this.sectionLine());this.pushNav(d,'search');setResult(d);
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 nativeProduct9 加载失败："+String(e&&e.message||e)); }

/* productWorkspace10 apps/tools/rule-repo/releases/3.5.4-rc2/product_workspace10.js sha256:13638d840c0485ee92d698f98711f5d69aa46e91d4c9a400bd39a7962b83d698 */
try {
/* 我的规则仓库 3.5.4-rc2 - Product Workspace 10.0 structural UI */
(function(R){
R.productWorkspaceVersion='10.0.0';
R.metricAssetRoot='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/tools/rule-repo/assets/ui/metrics/';

R.workspaceMetricDigit=function(value){
 var n=Math.max(0,Math.round(Number(value)||0));
 return this.metricAssetRoot+(n<10?'digit-'+n:'digit-many')+'.svg';
};

R.metricCard=function(title,value,view,active,key){
 var on=String(active)===String(view),img=this.workspaceMetricDigit(value);
 return{title:(on?'● ':'')+String(title||'')+' '+String(value==null?0:value),img:img,pic_url:img,col_type:'icon_small_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,view),extra:{lineVisible:false,id:'rule-repo-workspace10-metric-'+String(view),cls:'rule-repo-workspace10-metric'}};
};

R.nativeCategoryTab=function(cat,active,key){
 var on=String(active)===String(cat.id);
 return{title:(on?'● ':'')+String(cat.name||'分类')+(on?' '+String(cat.count||0):''),col_type:'flex_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);if(k==='hc_tk_local_repo_category'){clearMyVar('hc_tk_local_repo_sub');clearMyVar('hc_tk_local_repo_tag');putMyVar('hc_tk_local_repo_home_category',v);putMyVar('hc_tk_local_repo_home_sub','all');putMyVar('hc_tk_local_repo_home_view','all');}else{putMyVar('hc_tk_local_repo_category',v);clearMyVar('hc_tk_local_repo_home_sub');}refreshPage(false);return'hiker://empty';},key,cat.id),extra:{lineVisible:false,id:'rule-repo-workspace10-category-'+String(cat.id)}};
};

R.workspaceScopeCard=function(title,value,active,key,count){
 var on=String(active)===String(value);
 return{title:(on?'● ':'')+String(title||'')+' '+String(count==null?0:count),col_type:'text_4',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false,textAlign:'center',id:'rule-repo-workspace10-scope-'+String(value)}};
};

R.workspaceMainCategoryRow=function(cat){
 var icon=this.uiIcon('category');
 return{title:String(cat.name||'分类'),desc:String(cat.count||0)+' 个程序',img:icon,pic_url:icon,url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_category',v);clearMyVar('hc_tk_local_repo_sub');clearMyVar('hc_tk_local_repo_tag');putMyVar('hc_tk_local_repo_home_category',v);putMyVar('hc_tk_local_repo_home_sub','all');putMyVar('hc_tk_local_repo_home_view','all');refreshPage(false);return'hiker://empty';},String(cat.id||'all')),col_type:'avatar',extra:{lineVisible:false,id:'rule-repo-workspace10-main-'+String(cat.id||'all')}};
};

R.workspaceSubCategoryRow=function(cat,sub){
 var title=String(sub.id||'all')==='all'?'全部'+String(cat.name||'分类'):String(sub.name||'子分类'),icon=this.uiIcon('filter');
 return{title:title,desc:String(sub.count||0)+' 个程序',img:icon,pic_url:icon,url:$('#noLoading#').lazyRule(function(c,s){putMyVar('hc_tk_local_repo_category',c);putMyVar('hc_tk_local_repo_sub',s);putMyVar('hc_tk_local_repo_home_category',c);putMyVar('hc_tk_local_repo_home_sub',s);putMyVar('hc_tk_local_repo_home_view','all');return'hiker://page/ruleRepoHome?rule=&simple=true';},String(cat.id||'all'),String(sub.id||'all')),col_type:'avatar',extra:{lineVisible:false,id:'rule-repo-workspace10-sub-'+String(cat.id||'all')+'-'+String(sub.id||'all')}};
};

R.workspaceSettingCard=function(title,value,url,id){
 return{title:String(title||'')+'  '+String(value||''),url:url||'hiker://empty',col_type:'text_2',extra:{lineVisible:false,textAlign:'left',id:'rule-repo-workspace10-setting-'+String(id||'item')}};
};

R.home=function(){
 setPageTitle(this.productTitle());var d=[],m,items;
 try{m=this.manifest(false);items=(m.items||[]).map(this.normalizeItem.bind(this));}catch(e){setResult([{title:'暂时无法打开程序库',desc:this.friendlyError(e),url:'hiker://page/ruleRepoUpdates?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();
 var stats=this.stats(items),repo=this.findById('rule-repo')||{name:'我的规则仓库',category:'tools'},view=String(getMyVar('hc_tk_local_repo_home_view','all')||'all'),cat=String(getMyVar('hc_tk_local_repo_home_category','all')||'all'),sub=String(getMyVar('hc_tk_local_repo_home_sub','all')||'all'),sort=String(getMyVar('hc_tk_local_repo_home_sort','default')||'default'),cats=this.nativeCategories(items),filtered=this.nativeHomeItems(items,view,cat,sub,sort),sortLabel=sort==='default'?'默认排序':(sort==='updated'?'最近更新':(sort==='name'?'名称排序':'版本排序'));
 d.push(this.hero('我的规则仓库','海阔视界专属 · 规则管理中心',this.iconOf(repo),'hiker://page/ruleRepoAbout?rule=&simple=true'));
 for(var ci=0;ci<cats.length;ci++)d.push(this.nativeCategoryTab(cats[ci],cat,'hc_tk_local_repo_home_category'));
 d.push(this.metricCard('全部',stats.all,'all',view,'hc_tk_local_repo_home_view'));
 d.push(this.metricCard('已安装',stats.installed,'installed',view,'hc_tk_local_repo_home_view'));
 d.push(this.metricCard('可更新',stats.updates,'updates',view,'hc_tk_local_repo_home_view'));
 d.push(this.metricCard('收藏',stats.favorites,'favorites',view,'hc_tk_local_repo_home_view'));
 if(stats.updates>0)d.push(this.compactInfo('有 '+stats.updates+' 个程序可以更新','进入更新中心逐项确认','hiker://page/ruleRepoUpdates?rule=&simple=true'));
 d.push(this.sectionLine());d.push(this.sectionToolbar('我的程序 · '+filtered.length,'search','hiker://page/ruleRepoSearch?rule=&simple=true'));
 var sortCode="(function(){var map={'默认排序':'default','最近更新':'updated','名称排序':'name','版本排序':'version'};putMyVar('hc_tk_local_repo_home_sort',map[String(input||'默认排序')]||'default');refreshPage(false);return 'hiker://empty';})()";
 d.push(this.nativeTool(sortLabel,'filter',this.selectRoute('排序方式',['默认排序','最近更新','名称排序','版本排序'],sortCode,2),'sort'));
 d.push(this.nativeTool(cat==='all'?'分类管理':'分类 · '+String((cats.filter(function(x){return x.id===cat;})[0]||{}).name||''),'category','hiker://page/ruleRepoCategory?rule=&simple=true','category'));
 d.push(this.nativeTool('同步目录','sync',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://云端目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}}),'sync'));
 for(var i=0;i<filtered.length;i++)this.pushProgram(d,filtered[i]);
 if(!filtered.length)this.pushEmpty(d,'没有匹配程序','切换状态、分类或在分类页重新选择。');
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};

R.categoryPage=function(){
 setPageTitle('分类管理');var d=[],items;
 try{items=this.items(false);}catch(e){setResult([{title:'暂时无法读取分类',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 var active=String(getMyVar('hc_tk_local_repo_category','all')||'all'),cats=this.nativeCategories(items),activeCat=null,i;
 for(i=0;i<cats.length;i++)if(cats[i].id===active){activeCat=cats[i];break;}if(!activeCat){active='all';activeCat=cats[0];}
 d.push(this.sectionToolbar('分类目录 · '+items.length+' 个程序','search','hiker://page/ruleRepoSearch?rule=&simple=true'));
 for(i=0;i<cats.length;i++)d.push(this.nativeCategoryTab(cats[i],active,'hc_tk_local_repo_category'));
 d.push(this.sectionLine());
 if(active==='all'){
  this.pushSection(d,'全部分类','选择主分类后查看子分类');
  for(i=1;i<cats.length;i++)d.push(this.workspaceMainCategoryRow(cats[i]));
 }else{
  var subs=this.subCategories(items,active);this.pushSection(d,activeCat.name+' · '+activeCat.count,'选择子分类后直接返回程序工作台');
  for(i=0;i<subs.length;i++)d.push(this.workspaceSubCategoryRow(activeCat,subs[i]));
  if(!subs.length)this.pushEmpty(d,'暂无子分类','可以选择“全部'+activeCat.name+'”查看该类程序。');
 }
 d.push(this.sectionLine());this.pushNav(d,'category');setResult(d);
};

R.searchPage=function(){
 setPageTitle('搜索');var d=[],items;
 try{items=this.items(false);}catch(e){setResult([{title:'搜索暂时不可用',desc:this.friendlyError(e),url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 this.clearPresenceCache&&this.clearPresenceCache();
 var raw=String(getParam('kw','')||getParam('s','')||''),pkw=this.safeDecodeKeyword(raw),kw=pkw||this.safeDecodeKeyword(getMyVar('hc_tk_local_repo_search_kw','')),scope=String(getMyVar('hc_tk_local_repo_search_scope','all')||'all'),mode=String(getMyVar('hc_tk_local_repo_search_mode','all')||'all'),stats=this.stats(items);
 if(pkw){putMyVar('hc_tk_local_repo_search_kw',pkw);this.recordSearch(pkw);}
 d.push({title:'搜索',url:$.toString(function(){var q=String(input||'').trim();putMyVar('hc_tk_local_repo_search_kw',q);var r=$.require('hiker://page/ruleRepoCore');if(q)r.recordSearch(q);refreshPage(false);return'hiker://empty';}),col_type:'input',extra:{defaultValue:kw,hint:'搜索名称、功能、标签或版本',onChange:$.toString(function(){putMyVar('hc_tk_local_repo_search_kw',String(input||''));})}});
 d.push(this.workspaceScopeCard('全部','all',scope,'hc_tk_local_repo_search_scope',stats.all));
 d.push(this.workspaceScopeCard('已安装','installed',scope,'hc_tk_local_repo_search_scope',stats.installed));
 d.push(this.workspaceScopeCard('可更新','updates',scope,'hc_tk_local_repo_search_scope',stats.updates));
 d.push(this.workspaceScopeCard('收藏','favorites',scope,'hc_tk_local_repo_search_scope',stats.favorites));
 var pool=items.slice(),self=this;
 if(scope==='installed')pool=pool.filter(function(x){return self.actualInstalled?self.actualInstalled(x):!!self.installedVersion(x);});
 else if(scope==='updates')pool=pool.filter(function(x){return x.entryType!=='channel-group'&&(self.actualStatus?self.actualStatus(x):self.statusOf(x))==='可更新';});
 else if(scope==='favorites')pool=pool.filter(function(x){return self.isFav(x);});
 if(mode==='remote')pool=pool.filter(function(x){return x.mode==='remote';});else if(mode==='local')pool=pool.filter(function(x){return x.mode!=='remote';});
 var modeLabel=mode==='remote'?'远程':(mode==='local'?'本地':'全部运行方式');
 if(kw){
  var a=pool.filter(function(x){return self.matchKeyword(x,kw);});d.push(this.sectionLine());d.push(this.sectionToolbar('搜索结果 · '+a.length+' · '+modeLabel,'filter',this.nativeSearchMenu(mode,false)));
  for(var i=0;i<a.length;i++)this.pushProgram(d,a[i]);
  if(!a.length)this.pushEmpty(d,'没有找到相关程序','换一个名称、功能、标签或搜索范围试试。');
 }else{
  var hist=this.searchHistory(),tags=this.popularTags(items,6),recent=this.recentItems?this.recentItems(pool,3):[];
  d.push(this.sectionLine());d.push(this.sectionToolbar(hist.length?'最近搜索 · '+hist.length:'发现程序 · '+modeLabel,'more',this.nativeSearchMenu(mode,hist.length>0)));
  for(var h=0;h<Math.min(hist.length,5);h++)d.push({title:String(hist[h]),col_type:'flex_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_search_kw',v);var r=$.require('hiker://page/ruleRepoCore');r.recordSearch(v);refreshPage(false);return'hiker://empty';},hist[h]),extra:{lineVisible:false,id:'rule-repo-workspace10-history-'+h}});
  if(tags.length){d.push(this.sectionLine());this.pushSection(d,'热门标签','点击标签直接搜索');for(var t=0;t<tags.length;t++)d.push({title:'#'+String(tags[t].name||''),col_type:'flex_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('hc_tk_local_repo_search_kw',v);var r=$.require('hiker://page/ruleRepoCore');r.recordSearch(v);refreshPage(false);return'hiker://empty';},String(tags[t].name||'')),extra:{lineVisible:false,id:'rule-repo-workspace10-tag-'+t}});}
  if(recent.length){d.push(this.sectionLine());d.push(this.sectionToolbar('最近使用 · '+recent.length,'history','hiker://page/ruleRepoHistory?rule=&simple=true'));for(var rr=0;rr<recent.length;rr++)this.pushProgram(d,recent[rr]);}
  if(!hist.length&&!tags.length&&!recent.length)this.pushEmpty(d,'搜索你的程序','支持名称、描述、标签、分类和版本。');
 }
 d.push(this.sectionLine());this.pushNav(d,'search');setResult(d);
};

R.detailPage=function(){
 var params=typeof MY_PARAMS==='object'&&MY_PARAMS?MY_PARAMS:{},id=String(params.hc_tk_local_repo_item_id||getParam('id')||''),item=this.findById(id,false),d=[];
 if(!item){setResult([{title:'这个程序暂时不可用',desc:'云端目录可能已经更新，请返回首页重新同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 if(item.entryType==='channel-group'||item.channelsPath)return this.channelPage(item);
 setPageTitle(item.name);try{setPagePicUrl(this.iconOf(item));}catch(e){}
 this.clearPresenceCache&&this.clearPresenceCache();var st=this.nativeStatusMeta(item),lastImport=this.lastImportedTime(item),lastOpen=this.lastOpenedTime?this.lastOpenedTime(item):0,localVersion=this.installedVersion(item)||'未记录',size=item.bytes?Math.max(1,Math.round(Number(item.bytes)/1024))+' KB':'轻量规则';
 d.push(this.hero(item.name,this.nativeVersionText(item)+' · '+st.label+' · '+String(item.categoryName||'程序'),this.iconOf(item),'hiker://empty'));
 d.push(this.infoPair('云端',this.nativeVersionText(item)));d.push(this.infoPair('本地',localVersion));d.push(this.infoPair('状态',st.label));d.push(this.infoPair('类型',item.mode==='remote'?'远程代码':'本地代码'));
 d.push(this.compactInfo('更新时间 · 大小',String(item.updatedAt||'--')+' · '+size,'hiker://empty'));
 d.push(this.nativeDetailTagRow(item));d.push(this.compactInfo('程序说明',String(item.desc||this.nativeProgramSummary(item)),'hiker://empty'));
 d.push(this.sectionLine());d.push(this.primaryAction('打开程序',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);return x?r.openRule(x):'toast://程序不存在';},item.id)));d.push(this.secondaryAction(st.label==='可更新'?'更新到最新版':'导入 / 覆盖',$('#noLoading#').lazyRule(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw))));
 d.push(this.sectionLine());
 d.push(this.quickAction5(this.isFav(item)?'已收藏':'收藏','favorite',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},item.id)));
 d.push(this.quickAction5('检查更新','updates',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id,true);if(!x)return'toast://程序不存在';r.clearPresenceCache&&r.clearPresenceCache();return'toast://'+r.nativeStatusMeta(x).label+' · 云端 '+r.nativeVersionText(x);},item.id)));
 d.push(this.quickAction5('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));d.push(this.quickAction5('备份','backup',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');return'copy://'+r.exportState();})));
 var moreCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),v=String(input||''),id="+JSON.stringify(item.id)+";if(v==='设置')return 'hiker://page/ruleRepoSettings?rule=&simple=true';if(v==='清除版本记录'){r.removeInstalled(id);refreshPage(false);return 'toast://已清除仓库版本记录';}return 'hiker://empty';})()";d.push(this.quickAction5('更多','more',this.selectRoute('更多操作',['设置','清除版本记录'],moreCode,2)));
 if(lastImport||lastOpen){var recent=[];if(lastImport)recent.push('导入 '+this.formatShortTime(lastImport));if(lastOpen)recent.push('打开 '+this.formatShortTime(lastOpen));d.push(this.compactInfo('最近使用',recent.join(' · '),'hiker://page/ruleRepoHistory?rule=&simple=true'));}
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};

R.channelPage=function(parent){
 setPageTitle(parent.name);var d=[],meta=this.channelMeta(parent),cs,i,stable=null,test=null,local=null;
 if(!meta){setResult([{title:'版本信息暂时不可用',desc:'请稍后重试，或返回首页执行一次同步。',url:'hiker://page/ruleRepoHome?rule=&simple=true',col_type:'text_center_1',extra:{lineVisible:false}}]);return;}
 try{setPagePicUrl(this.iconOf(parent));}catch(e){}
 cs=meta.channels||[];for(i=0;i<cs.length;i++){if(cs[i].channel==='stable')stable=cs[i];else if(cs[i].channel==='test')test=cs[i];else if(cs[i].channel==='local')local=cs[i];}
 var selfRepo=String(parent.id||'')==='rule-repo',coexist=selfRepo||!!(parent.raw&&parent.raw.allowCoexist),currentChannel=selfRepo?(this.isTestChannel()?'test':'stable'):'',openName=selfRepo&&this.isTestChannel()?'我的规则仓库·测试版':String(parent.name||'');
 d.push(this.hero(parent.name,'稳定使用、抢先体验与恢复入口',this.iconOf(parent),'hiker://empty'));
 d.push(this.compactInfo('当前运行',selfRepo?(this.isTestChannel()?'测试版 '+this.version:'正式版 '+this.version):'请选择下方版本','hiker://empty'));
 d.push(this.infoPair('正式',stable?String(stable.version||'--'):'暂无'));d.push(this.infoPair('测试',test?String(test.version||'--'):'暂无'));d.push(this.infoPair('本地',local?String(local.version||'有'):'暂无'));d.push(this.infoPair('版本',String(cs.length)+' 个'));
 d.push(this.sectionLine());d.push(this.primaryAction('打开程序','hiker://home@'+openName+'||hiker://home'));d.push(this.secondaryAction('检查版本',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://版本信息已更新':'toast://当前已是最新';}catch(e){hideLoading();return'toast://同步失败';}})));
 d.push(this.sectionLine());d.push(this.sectionToolbar('可用版本 · '+cs.length,'updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));
 if(stable)this.pushChannelBlock(d,parent,stable,currentChannel==='stable');if(test)this.pushChannelBlock(d,parent,test,currentChannel==='test');if(local)this.pushChannelBlock(d,parent,local,currentChannel==='local');
 d.push(this.sectionLine());
 d.push(this.quickAction5(this.isFav(parent)?'已收藏':'收藏','favorite',$('#noLoading#').lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},parent.id)));
 d.push(this.quickAction5('同步','sync',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败';}})));
 d.push(this.quickAction5('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));d.push(this.quickAction5('设置','settings','hiker://page/ruleRepoSettings?rule=&simple=true'));d.push(this.quickAction5('返回仓库','home','hiker://page/ruleRepoHome?rule=&simple=true'));
 d.push(this.sectionLine());d.push(this.compactInfo('恢复保障',coexist?'正式版与测试版可同时保留；测试异常时从正式版重新导入即可恢复。':(local?'正式版与测试版同名覆盖；本地版独立命名，可与远程版并存。':'正式版与测试版同名覆盖；测试异常时重新导入正式版即可恢复。'),'hiker://empty'));
 d.push(this.sectionLine());this.pushNav(d,'home');setResult(d);
};

R.settingsPage=function(){
 setPageTitle('设置');var d=[],cache=this.cacheMs(),probe=this.probeMs(),presence=this.installProbeEnabled&&this.installProbeEnabled();
 d.push(this.hero('设置','同步、数据安全与诊断',this.uiIcon('settings'),'hiker://empty'));
 var probeCode="(function(){var map={'关闭':0,'30秒':30000,'60秒':60000,'180秒':180000,'300秒':300000},r=$.require('hiker://page/ruleRepoCore');r.setSetting('probe_ms',map[String(input||'60秒')]);refreshPage(false);return 'toast://已设置';})()";
 var cacheCode="(function(){var map={'5分钟':300000,'15分钟':900000,'30分钟':1800000,'60分钟':3600000},r=$.require('hiker://page/ruleRepoCore');r.setSetting('cache_ms',map[String(input||'30分钟')]||1800000);refreshPage(false);return 'toast://已设置';})()";
 d.push(this.sectionToolbar('同步与更新','updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));
 d.push(this.workspaceSettingCard('自动检查',probe<=0?'关闭':Math.round(probe/1000)+' 秒',this.selectRoute('自动检查频率',['关闭','30秒','60秒','180秒','300秒'],probeCode,2),'probe'));
 d.push(this.workspaceSettingCard('离线缓存',Math.round(cache/60000)+' 分钟',this.selectRoute('离线缓存时间',['5分钟','15分钟','30分钟','60分钟'],cacheCode,2),'cache'));
 d.push(this.workspaceSettingCard('立即同步','更新目录',$('#noLoading#').lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';refreshPage(false);return x.fresh?'toast://同步完成':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}}),'sync'));
 d.push(this.workspaceSettingCard('版本中心','更新 / 回退','hiker://page/ruleRepoUpdate?rule=&simple=true','update'));
 d.push(this.sectionLine());d.push(this.sectionToolbar('数据与恢复','backup','hiker://page/ruleRepoHistory?rule=&simple=true'));
 d.push(this.quickAction('备份','backup',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');return'copy://'+r.exportState();})));
 var restoreCode="(function(){try{var r=$.require('hiker://page/ruleRepoCore');r.restoreState(String(input||''));r.clearSelection();r.clearPresenceCache&&r.clearPresenceCache();refreshPage(false);return 'toast://已恢复';}catch(e){return 'toast://恢复失败';}})()";d.push(this.quickAction('恢复','history',this.inputRoute('粘贴备份 JSON',restoreCode,'')));
 d.push(this.quickAction('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));
 var clearCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),v=String(input||'');if(v==='最近打开')r.clearOpenHistory();else if(v==='搜索历史')r.clearSearchHistory();else if(v==='收藏')r.clearFavorites();else if(v==='导入记录'){r.clearImportHistory();r.clearInstalled();}r.clearPresenceCache&&r.clearPresenceCache();refreshPage(false);return 'toast://已清理 '+v;})()";d.push(this.quickAction('清理记录','more',this.selectRoute('选择要清理的内容',['最近打开','搜索历史','收藏','导入记录'],clearCode,2)));
 if(this.isTestChannel()){
  var presenceCode="(function(){var r=$.require('hiker://page/ruleRepoCore'),on=String(input||'开启')==='开启';r.setSetting('install_probe',on?'1':'0');r.clearPresenceCache&&r.clearPresenceCache();refreshPage(false);return 'toast://安装状态识别已'+(on?'开启':'关闭');})()";
  d.push(this.compactInfo('测试能力 · 安装状态识别',(presence?'已开启':'已关闭')+' · 点击调整',this.selectRoute('安装状态识别',['开启','关闭'],presenceCode,2)));
 }
 d.push(this.sectionLine());d.push(this.sectionToolbar('关于与诊断','settings','hiker://page/ruleRepoAbout?rule=&simple=true'));
 d.push(this.quickAction('版本信息','updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));d.push(this.quickAction('产品说明','home','hiker://page/ruleRepoAbout?rule=&simple=true'));d.push(this.quickAction('活动记录','history','hiker://page/ruleRepoHistory?rule=&simple=true'));
 d.push(this.quickAction('诊断信息','settings',$('#noLoading#').lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore'),src=r.lastCloudSource?r.lastCloudSource():'--',rev=String(getItem(r.manifestRevisionKey,'--')||'--');return'confirm://Core '+r.version+'\nbuild '+r.build+'\nUI '+String(r.releaseLabel||'--')+'\nrevision '+rev+'\nsource '+src;})));
 d.push(this.sectionLine());this.pushNav(d,'settings');setResult(d);
};

R.aboutPage=function(){
 setPageTitle('关于');var d=[],repo=this.findById('rule-repo')||{},channel=this.isTestChannel()?'测试版':'正式版';
 d.push(this.hero('我的规则仓库','海阔视界专属 · 规则管理中心',this.iconOf(repo),'hiker://empty'));
 d.push(this.quickAction('分类管理','category','hiker://page/ruleRepoCategory?rule=&simple=true'));d.push(this.quickAction('搜索','search','hiker://page/ruleRepoSearch?rule=&simple=true'));d.push(this.quickAction('版本更新','updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));d.push(this.quickAction('备份恢复','backup','hiker://page/ruleRepoSettings?rule=&simple=true'));
 d.push(this.sectionLine());d.push(this.sectionToolbar('版本与通道','updates','hiker://page/ruleRepoUpdate?rule=&simple=true'));
 d.push(this.infoPair('当前',String(this.version||'--')));d.push(this.infoPair('通道',channel));d.push(this.infoPair('正式',String(this.baseStableVersion||this.version||'--')));d.push(this.infoPair('界面','Workspace 10.0'));
 d.push(this.compactInfo('运行信息','Build '+String(this.build||'--')+' · Stable/Test 分层 · 异常可恢复','hiker://empty'));
 d.push(this.compactInfo('产品原则','稳定优先 · 主任务优先 · 原生组件优先 · 工程信息后置','hiker://empty'));
 d.push(this.sectionLine());this.pushNav(d,'settings');setResult(d);
};

R.ruleRepoChannelFallback=function(){
 var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[
  {channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.3',build:377,path:'apps/tools/rule-repo/rule_repo_remote_v353.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'实机验证稳定 · 日常使用与恢复入口',highlights:['首页状态工作台','程序状态与标签分层','安全同步与多镜像'],icon:icon},
  {channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.4-rc2',baseVersion:'3.5.3',targetVersion:'3.5.4',build:379,path:'apps/tools/rule-repo/rule_repo_test_v125.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Product Workspace 10.0 · 首页、分类、搜索和设置结构重建',highlights:['远程数字工作台','可换行分类导航','子分类清单','等宽搜索范围','压缩设置中心'],icon:icon}
 ]};
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 productWorkspace10 加载失败："+String(e&&e.message||e)); }

/* singleWorkspace13_1 apps/tools/rule-repo/releases/3.5.4-rc6/single_workspace13_1.js sha256:0e67c166cc5fc4b0e04bcc2fee987c030b45218bd77f8b89ee6b82700564ceee */
try {
/* 我的规则仓库 3.5.4-rc6 - Single Workspace 13.1 */
(function(R){
var fallback={home:R.home,category:R.categoryPage,search:R.searchPage,updates:R.updatesPage,detail:R.detailPage,channel:R.channelPage,history:R.historyPage,settings:R.settingsPage,about:R.aboutPage};
R.singleWorkspaceVersion='13.1.0';
R.workspaceActionSeed='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/';
R.workspaceActionUrl=function(kind){return this.workspaceActionSeed+'?action='+encodeURIComponent(String(kind||'action'));};

R.hybridCanWeb=function(){
 try{var a=getColTypes();return !Array.isArray(a)||a.indexOf('x5_webview_single')>=0;}catch(e){return true;}
};

R.hybridRuleName=function(){
 try{var x=getRule();if(x&&x.title)return String(x.title);}catch(e){}
 try{if(typeof MY_RULE==='object'&&MY_RULE&&MY_RULE.title)return String(MY_RULE.title);}catch(e2){}
 return this.isTestChannel()?'我的规则仓库·测试版':'我的规则仓库';
};

R.hybridJson=function(value){return JSON.stringify(value).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');};
R.hybridDataUrl=function(html){return'data:text/html;base64,'+base64Encode(String(html||''));};
R.hybridWebItem=function(html,id){
 return{title:'',url:this.hybridDataUrl(html),col_type:'x5_webview_single',desc:'float&&screen-100',extra:{id:'rule-repo-single13-1-'+String(id||'workspace'),canBack:true,showProgress:false,jsLoadingInject:false,lineVisible:false,imgLongClick:false}};
};

R.primaryAction=function(title,url){return{title:String(title||'确认'),url:url||'hiker://empty',col_type:'text_2',extra:{lineVisible:false,textAlign:'center',backgroundColor:'#1685F8'}};};
R.secondaryAction=function(title,url){return{title:String(title||'操作'),url:url||'hiker://empty',col_type:'text_2',extra:{lineVisible:false,textAlign:'center',backgroundColor:'#E8F2FF'}};};

R.workspaceAction=function(kind,item){
 var seed=this.workspaceActionUrl(kind);
 if(kind==='open')return $(seed).lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';if(String(x.id)==='rule-repo'&&r.isTestChannel()){r.recordOpen(x);return'hiker://home@我的规则仓库·测试版||hiker://home';}return r.openRule(x);},item.id);
 if(kind==='import')return $(seed).lazyRule(function(raw){return $.require('hiker://page/ruleRepoCore').importRule(raw);},JSON.stringify(item.raw));
 if(kind==='favorite')return $(seed).lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id);if(!x)return'toast://程序不存在';var on=r.toggleFav(x);return'toast://'+(on?'已收藏':'已取消收藏');},item.id);
 if(kind==='check')return $(seed).lazyRule(function(id){var r=$.require('hiker://page/ruleRepoCore'),x=r.findById(id,true);if(!x)return'toast://程序不存在';r.clearPresenceCache&&r.clearPresenceCache();return'toast://'+r.nativeStatusMeta(x).label+' · 云端 '+r.nativeVersionText(x);},item.id);
 return'hiker://empty';
};

R.workspaceChannelData=function(parent,c,index){
 var raw=this.channelInstallRaw(parent,c),ch=String(c.channel||''),current=String(parent.id||'')==='rule-repo'&&((this.isTestChannel()&&ch==='test')||(!this.isTestChannel()&&ch==='stable'));
 return{channel:ch,label:ch==='stable'?'正式版':(ch==='test'?'测试版':(ch==='local'?'本地版':'版本')),version:String(c.version||'--'),displayVersion:String(c.displayVersion||c.version||'--'),desc:String(c.desc||''),updatedAt:String(c.updatedAt||''),icon:String(c.icon||this.iconOf(parent)),highlights:Array.isArray(c.highlights)?c.highlights.slice(0,4):[],current:current,status:current?'当前运行':(ch==='stable'?'稳定推荐':(ch==='test'?'抢先体验':'独立安装')),action:$(this.workspaceActionUrl('channel-import')).lazyRule(function(x){return $.require('hiker://page/ruleRepoCore').importRule(x);},JSON.stringify(raw)),order:Number(index||0)};
};

R.hybridProgramData=function(item,index){
 var st=this.nativeStatusMeta(item),tags=this.nativeProgramTags?this.nativeProgramTags(item):(item.tags||[]).slice(0,3),installed=this.actualInstalled?this.actualInstalled(item):!!this.installedVersion(item),group=String(item.entryType||'')==='channel-group'||!!item.channelsPath,channels=[];
 if(group){try{var meta=this.channelMeta(item),cs=meta&&meta.channels||[];for(var c=0;c<cs.length;c++)channels.push(this.workspaceChannelData(item,cs[c],c));}catch(e){}}
 return{
  id:String(item.id||''),name:String(item.name||'未命名程序'),version:this.nativeVersionText(item),localVersion:String(this.installedVersion(item)||'暂无'),status:String(st.label||'未安装'),statusColor:String(st.color||'#7A7F87'),installed:!!installed,update:String(st.label||'')==='可更新',favorite:!!this.isFav(item),channel:group,
  category:String(item.category||'other'),categoryName:String(item.categoryName||'程序'),subCategory:String(item.subCategory||''),mode:String(item.mode||''),typeText:group?'多版本程序':(item.mode==='remote'?'远程代码程序':'本地代码程序'),sizeText:item.bytes?Math.max(1,Math.round(Number(item.bytes)/1024))+' KB':'轻量规则',
  tags:tags.map(function(x){return String(x);}),desc:String(item.desc||this.nativeProgramSummary(item)||''),summary:String(this.nativeProgramSummary(item)||''),icon:String(this.iconOf(item)||''),updatedAt:String(item.updatedAt||'--'),order:Number(index||0),channels:channels,
  actions:{open:this.workspaceAction('open',item),import:group?'':this.workspaceAction('import',item),favorite:this.workspaceAction('favorite',item),check:this.workspaceAction('check',item)},
  search:[item.name,item.version,item.desc,item.categoryName,item.subCategory,(item.tags||[]).join(' ')].join(' ').toLowerCase()
 };
};

R.hybridPrograms=function(items){var out=[];for(var i=0;i<items.length;i++)out.push(this.hybridProgramData(items[i],i));return out;};

R.workspaceStaticActions=function(){
 var sync=$(this.workspaceActionUrl('sync')).lazyRule(function(){showLoading('正在同步…');try{var r=$.require('hiker://page/ruleRepoCore'),x=r.syncManifest();r.clearPresenceCache&&r.clearPresenceCache();hideLoading();if(!x.ok)return'toast://同步失败，已保留当前目录';return x.fresh?'toast://目录已更新':'toast://当前已是最新目录';}catch(e){hideLoading();return'toast://同步失败，已保留当前目录';}});
 var backup=$(this.workspaceActionUrl('backup')).lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');return'copy://'+r.exportState();});
 var clearRecent=$(this.workspaceActionUrl('clear-open-history')).lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearOpenHistory();return'toast://最近打开已清空';});
 var clearSearch=$(this.workspaceActionUrl('clear-search-history')).lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearSearchHistory();return'toast://搜索历史已清空';});
 var clearImports=$(this.workspaceActionUrl('clear-import-history')).lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore');r.clearImportHistory();return'toast://导入记录已清空';});
 var recordSearch=$(this.workspaceActionUrl('record-search')).lazyRule(function(){var q=String(getVar('hc_tk_local_repo_hybrid_search','')||'').trim();if(q)$.require('hiker://page/ruleRepoCore').recordSearch(q);return'toast://';});
 var diagnostics=$(this.workspaceActionUrl('diagnostics')).lazyRule(function(){var r=$.require('hiker://page/ruleRepoCore'),src=r.lastCloudSource?r.lastCloudSource():'--',rev=String(getItem(r.manifestRevisionKey,'--')||'--');return'confirm://Core '+r.version+'\\nbuild '+r.build+'\\nUI Single Workspace 13.1\\nrevision '+rev+'\\nsource '+src;});
 return{sync:sync,backup:backup,clearRecent:clearRecent,clearSearch:clearSearch,clearImports:clearImports,recordSearch:recordSearch,diagnostics:diagnostics};
};

R.workspaceData=function(items,initialView,initialId){
 var stats=this.stats(items),cats=this.nativeCategories(items),groups=[],programs=this.hybridPrograms(items),imports=this.importHistory?this.importHistory().slice(0,20):[],opens=this.readOpenHistory?this.readOpenHistory().slice(0,20):[],tagsRaw=this.popularTags(items,10),tags=[],i,j;
 for(i=0;i<cats.length;i++){var subs=[];if(String(cats[i].id)!=='all'){var raw=this.subCategories(items,String(cats[i].id));for(j=0;j<raw.length;j++)if(String(raw[j].id||'all')!=='all')subs.push({id:String(raw[j].id||''),name:String(raw[j].name||'子分类'),count:Number(raw[j].count||0)});}groups.push({id:String(cats[i].id),name:String(cats[i].name),count:Number(cats[i].count||0),subs:subs});}
 for(i=0;i<tagsRaw.length;i++)tags.push(String(tagsRaw[i].name||''));
 var initialCategory=String(getVar('hc_tk_local_repo_hybrid_category',getMyVar('hc_tk_local_repo_home_category','all'))||'all'),initialScope=String(getVar('hc_tk_local_repo_hybrid_scope',getMyVar('hc_tk_local_repo_home_view','all'))||'all'),rawSearch=String(getParam('kw','')||getParam('s','')||''),initialSearch=String(this.safeDecodeKeyword?this.safeDecodeKeyword(rawSearch):rawSearch).trim();
 var valid=false;for(i=0;i<groups.length;i++)if(groups[i].id===initialCategory)valid=true;if(!valid)initialCategory='all';
 if(initialSearch&&this.recordSearch)this.recordSearch(initialSearch);
 return{ruleName:this.hybridRuleName(),title:'我的规则仓库',subtitle:'海阔视界专属 · 规则管理中心',icon:String((this.findById('rule-repo')||{}).icon||this.uiIcon('home')),version:String(this.version||'--'),build:Number(this.build||0),channel:this.isTestChannel()?'Test':'Stable',ui:'Single Workspace 13.1',stats:stats,categories:groups,programs:programs,history:{imports:imports,opens:opens},searchHistory:this.searchHistory?this.searchHistory().slice(0,8):[],popularTags:tags,initialView:String(initialView||'home'),initialId:String(initialId||''),initialCategory:initialCategory,initialScope:initialScope,initialSearch:initialSearch,settings:{probeMs:this.probeMs?Number(this.probeMs()||0):0,cacheMs:Number(this.cacheMs()||0),source:this.lastCloudSource?String(this.lastCloudSource()||'--'):'--',lastSync:this.formatTime(this.lastManifestTime?this.lastManifestTime():0)},actions:this.workspaceStaticActions(),navIcons:{home:[this.uiIconState('home',false),this.uiIconState('home',true)],category:[this.uiIconState('category',false),this.uiIconState('category',true)],search:[this.uiIconState('search',false),this.uiIconState('search',true)],updates:[this.uiIconState('updates',false),this.uiIconState('updates',true)],settings:[this.uiIconState('settings',false),this.uiIconState('settings',true)]}};
};

R.hybridBaseCss=function(){return[
 '*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;width:100%;height:100%;max-width:100%;overflow:hidden;overscroll-behavior:none;background:#fff;color:#20242a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}button,input,select{font:inherit;color:inherit}button{border:0;background:none;padding:0}img{display:block}.shell{width:100%;max-width:100%;height:100%;display:grid;grid-template-rows:minmax(0,1fr) 64px;overflow:hidden}.view-host{min-width:0;min-height:0;overflow:hidden}.screen{width:100%;max-width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:#fff}.fixed{flex:none;min-width:0;max-width:100%;overflow-x:hidden}.scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-width:none}.scroll::-webkit-scrollbar{display:none}.pad{padding:0 14px}.muted{color:#858b94}.blue{color:#087bf0}.green{color:#16a36a}.amber{color:#e99a13}.hairline{height:1px;background:#edf0f3}.empty{padding:48px 16px;text-align:center;color:#8a9099;font-size:14px}.hidden{display:none!important}',
 '.bottom-nav{height:64px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;border-top:1px solid #e8ebef;background:#fff;box-shadow:0 -4px 16px rgba(25,38,56,.05);z-index:30}.nav-item{height:63px;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#67707a;font-size:11px}.nav-item img{width:25px;height:25px}.nav-item.active{color:#087bf0;font-weight:700}',
 '.hero{display:grid;grid-template-columns:52px minmax(0,1fr) 38px;gap:10px;align-items:center;padding:8px 14px 5px}.hero-icon{width:52px;height:52px;border-radius:14px;object-fit:cover;background:#edf4ff}.hero-title{font-size:19px;line-height:24px;font-weight:760;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hero-sub{font-size:11px;color:#7b828b;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.circle-btn{width:38px;height:38px;border-radius:19px;background:#f5f7f9;display:flex;align-items:center;justify-content:center;font-size:22px}',
 '.chip-row{display:flex;gap:7px;overflow-x:auto;padding:4px 14px 6px;scrollbar-width:none;touch-action:pan-x}.chip-row::-webkit-scrollbar{display:none}.chip{flex:0 0 auto;min-height:32px;padding:6px 12px;border-radius:10px;background:#f5f6f8;font-size:12px;white-space:nowrap}.chip.active{background:#e4f0ff;color:#087bf0;font-weight:700}',
 '.metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:1px 14px 6px}.metric{min-width:0;height:62px;border:1px solid #e9edf2;border-radius:12px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center}.metric.active{border-color:#9dccff;background:#f3f9ff}.metric-num{font-size:23px;line-height:26px;font-weight:760}.metric.active .metric-num{color:#087bf0}.metric-label{font-size:11px;color:#6f7781;margin-top:3px}',
 '.section-head,.page-head{display:flex;align-items:center;gap:8px;min-width:0}.section-head{padding:6px 14px;border-bottom:1px solid #edf0f3}.page-head{height:52px;padding:0 14px;border-bottom:1px solid #e9ecf0}.head-title,.section-title{font-weight:750;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.head-title{font-size:19px}.section-title{font-size:17px;flex:1}.section-count{font-size:12px;color:#8a9099;white-space:nowrap}.back-btn{font-size:27px;width:34px;height:42px;display:flex;align-items:center}.head-spacer{width:34px}',
 '.tools{display:flex;align-items:center;gap:6px;min-width:0;flex:none}.tool,.tool-select{min-width:0;height:32px;padding:0 9px;border-radius:9px;background:#f5f6f8;color:#5f6770;font-size:11px;border:0;outline:0}.tool-select{width:92px;max-width:92px;padding-right:4px}.program-list{width:100%;min-width:0;overflow-x:hidden}.program{width:100%;min-width:0;display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:10px;text-align:left;padding:11px 14px;border-bottom:1px solid #edf0f3;align-items:start;background:#fff;overflow:hidden}.program.compact{grid-template-columns:38px minmax(0,1fr) auto;padding:9px 8px}.program-icon{width:48px;height:48px;border-radius:12px;object-fit:cover;background:#f1f3f5}.program.compact .program-icon{width:38px;height:38px;border-radius:10px}.program-main{min-width:0;overflow:hidden}.program-name{display:block;font-size:15px;line-height:21px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.program-version{font-size:12px;font-weight:400;color:#858b94;margin-left:5px}.program-tags{display:flex;gap:8px;overflow:hidden;margin-top:5px}.tag{font-size:11px;color:#087bf0;white-space:nowrap}.program-desc{display:block;font-size:10px;color:#8a9099;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.status{font-size:11px;white-space:nowrap;padding-top:2px}',
 '.tree{flex:1;min-height:0;display:grid;grid-template-columns:35% 65%;overflow:hidden;border-top:1px solid #edf0f3}.tree-left{min-height:0;overflow-y:auto;background:#f6f8fa;padding:7px}.tree-right{min-height:0;overflow-y:auto;padding:7px 10px 18px}.main-cat{width:100%;min-height:48px;border-radius:11px;padding:10px 9px;display:flex;align-items:center;justify-content:space-between;text-align:left;font-size:14px}.main-cat.active{background:#deecff;color:#087bf0;font-weight:750}.cat-count{font-size:11px;color:#949aa2}.target-row{width:100%;min-height:50px;display:flex;align-items:center;justify-content:space-between;text-align:left;padding:8px 6px;border-bottom:1px solid #eef1f4}.target-name{font-size:14px}.target-meta{font-size:11px;color:#939aa3}.target-row.active{color:#087bf0;font-weight:700}.accordion{border-bottom:1px solid #e9edf2;background:#fbfdff;padding:2px 0 5px}.accordion .program{background:#fbfdff}',
 '.search-fixed{padding:10px 14px 8px}.search-box{display:grid;grid-template-columns:minmax(0,1fr) 62px;border:1.5px solid #25282d;border-radius:12px;overflow:hidden;height:43px}.search-input{min-width:0;border:0;outline:0;padding:0 12px;font-size:15px;background:transparent}.search-go{color:#16a36a;font-weight:750}.scope-row{display:flex;gap:7px;overflow-x:auto;padding-top:9px;scrollbar-width:none}.scope{flex:0 0 auto;padding:8px 13px;border-radius:10px;background:#f5f6f8;font-size:12px}.scope.active{background:#e4f0ff;color:#087bf0;font-weight:700}.discover{padding:10px 14px}.block-title{font-size:17px;font-weight:750;margin:10px 0}.tag-grid{display:flex;gap:8px;flex-wrap:wrap}.tag-button{padding:8px 11px;border-radius:10px;background:#f5f6f8;color:#5f6670;font-size:12px}',
 '.detail-hero{display:grid;grid-template-columns:68px minmax(0,1fr);gap:13px;align-items:center;padding:16px 14px 12px}.detail-icon{width:68px;height:68px;border-radius:17px;object-fit:cover}.detail-name{font-size:21px;font-weight:780}.detail-summary{font-size:12px;color:#7e858e;margin-top:5px}.info-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:3px 14px 10px}.info-card{min-height:48px;border-radius:11px;background:#f6f7f9;padding:9px 11px}.info-key{font-size:10px;color:#8b9199}.info-value{font-size:13px;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.detail-tags{display:flex;gap:8px;flex-wrap:wrap;padding:2px 14px 9px}.detail-desc{font-size:12px;line-height:19px;color:#6f7780;padding:0 14px 12px}.primary-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:5px 14px 12px}.primary,.secondary{height:42px;border-radius:10px;font-size:14px;font-weight:700}.primary{background:#1685f8;color:#fff}.secondary{background:#e8f2ff;color:#087bf0}.quick-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid #edf0f3;border-bottom:1px solid #edf0f3;padding:8px 5px}.quick{min-width:0;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:10px}.quick-symbol{font-size:22px;color:#69717a}.version-list{padding:2px 14px 10px}.version-card{width:100%;display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;text-align:left;padding:12px 0;border-bottom:1px solid #edf0f3}.version-card img{width:44px;height:44px;border-radius:11px}.version-name{font-size:15px;font-weight:700}.version-desc{font-size:11px;color:#818891;margin-top:4px;line-height:16px}.version-status{font-size:11px;white-space:nowrap}.highlight-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:5px}.highlight{font-size:10px;color:#087bf0}',
 '.update-actions,.setting-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:10px 14px}.panel-button{height:42px;border-radius:10px;background:#f4f6f8;font-size:13px}.setting-section{padding:10px 14px 3px}.setting-title{font-size:17px;font-weight:750;margin-bottom:6px}.setting-sub{font-size:11px;color:#899099;margin-bottom:6px}.setting-row{min-height:50px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #edf0f3;gap:10px}.setting-name{font-size:14px}.setting-value{font-size:12px;color:#858c95;text-align:right}.history-row{display:grid;grid-template-columns:40px minmax(0,1fr);gap:10px;padding:10px 14px;border-bottom:1px solid #edf0f3}.history-row img{width:40px;height:40px;border-radius:10px}.history-name{font-size:14px;font-weight:650}.history-meta{font-size:11px;color:#878e97;margin-top:4px}.toast{position:fixed;left:50%;bottom:76px;transform:translateX(-50%) translateY(12px);max-width:88%;padding:9px 14px;border-radius:19px;background:rgba(31,36,43,.9);color:#fff;font-size:12px;opacity:0;pointer-events:none;transition:.18s;z-index:80}.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}',
 '@media(prefers-color-scheme:dark){html,body,.screen,.bottom-nav,.program{background:#111317;color:#eef1f4}.bottom-nav,.page-head,.section-head,.program,.target-row,.accordion,.quick-grid,.version-card,.setting-row,.history-row,.hairline{border-color:#292d34}.circle-btn,.chip,.tool,.tool-select,.scope,.tag-button,.panel-button,.info-card{background:#22262c;color:#d8dce1}.chip.active,.scope.active,.metric.active,.main-cat.active{background:#16385f;color:#67b4ff}.metric{background:#171a1f;border-color:#292d34}.tree-left{background:#181b20}.tree-right,.accordion,.accordion .program{background:#111317}.hero-sub,.muted,.program-version,.program-desc,.metric-label,.detail-summary,.detail-desc,.setting-sub,.setting-value{color:#9da4ad}.primary{background:#1685f8}.secondary{background:#173a61;color:#67b4ff}}'
 ].join('');};

R.hybridCommonScript=function(){return'';};
R.hybridBottomNav=function(){return'';};

R.workspaceClient=function(){
 var state={view:DATA.initialView||'home',id:DATA.initialId||'',homeCategory:DATA.initialCategory||'all',homeScope:DATA.initialScope||'all',homeSort:'default',categoryMain:DATA.initialCategory||'all',expanded:'',search:DATA.initialSearch||'',searchScope:'all',stack:[],scrolls:{}};
 var host=document.getElementById('viewHost'),nav=document.getElementById('bottomNav'),toastTimer=0,actionBusy=false,actionBusyAt=0;
 function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
 function bridge(){return typeof fba!=='undefined'?fba:(typeof fy_bridge_app!=='undefined'?fy_bridge_app:null);}
 function byId(id){for(var i=0;i<DATA.programs.length;i++)if(DATA.programs[i].id===id)return DATA.programs[i];return null;}
 function category(id){for(var i=0;i<DATA.categories.length;i++)if(DATA.categories[i].id===id)return DATA.categories[i];return null;}
 function activeTab(){if(state.view==='category')return'category';if(state.view==='search')return'search';if(state.view==='updates')return'updates';if(state.view==='settings'||state.view==='history')return'settings';return'home';}
 function showToast(text){var el=document.getElementById('toast');if(!el)return;el.textContent=String(text||'操作完成');el.className='toast show';clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.className='toast';},2200);}
 function bridgeOpen(url,title,windowId){var b=bridge();if(!b||!url){showToast('当前环境暂不支持此操作');return;}try{b.open(JSON.stringify({rule:DATA.ruleName,title:title||DATA.title,url:url,group:'',col_type:'',findRule:'',preRule:'',extra:{newWindow:true,windowId:windowId||'rule-repo-action'}}));}catch(e){showToast('操作失败：'+String(e.message||e));}}
 function importToken(value){var b=bridge(),token=String(value||'').replace(/^\s+|\s+$/g,'');if(token.indexOf('海阔视界')===0){if(!b||typeof b.importRule!=='function'){showToast('当前版本不支持网页导入，请从原生版本中心导入');return false;}b.importRule(token);return true;}if(token.indexOf('rule://')===0){try{window.location.href=token;return true;}catch(e){showToast('无法唤起导入页面');return false;}}showToast('导入口令无效，请同步目录后重试');return false;}
 function nativeResult(value){return /^(https?:\/\/|hiker:\/\/|data:|file:\/\/)/.test(String(value||''));}
 function runAction(url,mode,program,channel){var b=bridge(),result=url,now=Date.now();if(!b){showToast('桥接服务不可用');return;}if(actionBusy&&now-actionBusyAt<900){showToast('正在处理，请稍候');return;}actionBusy=true;actionBusyAt=now;try{if(mode==='import')showToast('正在准备导入…');if(url&&url.indexOf('@lazyRule=')>=0){if(typeof b.parseLazyRule!=='function')throw new Error('当前版本缺少动态动作解析接口');result=b.parseLazyRule(url);}if(!result)return;result=String(result).replace(/^\s+|\s+$/g,'');if(result.indexOf('海阔视界')===0||result.indexOf('rule://')===0){importToken(result);return;}if(result.indexOf('copy://')===0){if(typeof b.copy==='function'){b.copy(result.substring(7));showToast('备份内容已复制');}else showToast('当前版本暂不支持复制');return;}if(result.indexOf('confirm://')===0){window.alert(result.substring(10));return;}if(result.indexOf('toast://')===0){var message=result.substring(8);if(message)showToast(message);if(mode==='favorite'&&program){program.favorite=!program.favorite;DATA.stats.favorites=Math.max(0,Number(DATA.stats.favorites||0)+(program.favorite?1:-1));refresh(true);}else if(mode==='clearRecent'){DATA.history.opens=[];refresh(true);}else if(mode==='clearSearch'){DATA.searchHistory=[];refresh(true);}else if(mode==='clearImports'){DATA.history.imports=[];refresh(true);}if(mode==='sync'&&b.refreshPage)setTimeout(function(){b.refreshPage(true);},500);return;}if(mode==='import'){showToast('导入数据格式异常，请同步目录后重试');return;}if(!nativeResult(result)){showToast('动作返回了不受支持的地址');return;}bridgeOpen(result,program?program.name:DATA.title,program?'rule-repo-business':(channel?'rule-repo-business':'rule-repo-action'));}catch(e){showToast('操作失败：'+String(e.message||e));}finally{setTimeout(function(){actionBusy=false;},650);}}
 function navHtml(){var a=[['home','首页'],['category','分类'],['search','搜索'],['updates','更新'],['settings','设置']],on=activeTab(),out='';for(var i=0;i<a.length;i++){var k=a[i][0],icons=DATA.navIcons[k]||['',''];out+='<button class="nav-item '+(on===k?'active':'')+'" data-nav="'+k+'"><img src="'+esc(icons[on===k?1:0])+'"><span>'+a[i][1]+'</span></button>';}return out;}
 function statusColor(p){return p.update?'#e99a13':(p.installed?'#16a36a':(p.channel?'#087bf0':'#858b94'));}
 function card(p,compact){var tags='',i;for(i=0;i<p.tags.length&&i<3;i++)tags+='<span class="tag">'+esc(p.tags[i])+'</span>';return'<button class="program '+(compact?'compact':'')+'" data-program="'+esc(p.id)+'"><img class="program-icon" loading="lazy" decoding="async" src="'+esc(p.icon)+'"><span class="program-main"><span class="program-name">'+esc(p.name)+'<span class="program-version">'+esc(p.version)+'</span></span><span class="program-tags">'+tags+'</span><span class="program-desc">'+esc(p.desc||p.summary)+'</span></span><span class="status" style="color:'+statusColor(p)+'">'+esc(p.status)+'</span></button>';}
 function visibleHome(p){if(state.homeCategory!=='all'&&p.category!==state.homeCategory)return false;if(state.homeScope==='installed'&&!p.installed)return false;if(state.homeScope==='updates'&&!p.update)return false;if(state.homeScope==='favorites'&&!p.favorite)return false;return true;}
 function homePrograms(){var a=DATA.programs.filter(visibleHome).slice();if(state.homeSort==='updated')a.sort(function(x,y){return String(y.updatedAt).localeCompare(String(x.updatedAt));});else if(state.homeSort==='name')a.sort(function(x,y){return x.name.localeCompare(y.name);});else if(state.homeSort==='version')a.sort(function(x,y){return String(y.version).localeCompare(String(x.version));});return a;}
 function home(){var cats='',metrics='',a=homePrograms(),i;for(i=0;i<DATA.categories.length;i++){var c=DATA.categories[i];cats+='<button class="chip '+(state.homeCategory===c.id?'active':'')+'" data-home-cat="'+esc(c.id)+'">'+esc(c.name)+(state.homeCategory===c.id?' '+c.count:'')+'</button>';}
  var ms=[['all','全部',DATA.stats.all],['installed','已安装',DATA.stats.installed],['updates','可更新',DATA.stats.updates],['favorites','收藏',DATA.stats.favorites]];for(i=0;i<ms.length;i++)metrics+='<button class="metric '+(state.homeScope===ms[i][0]?'active':'')+'" data-home-scope="'+ms[i][0]+'"><span class="metric-num">'+Number(ms[i][2]||0)+'</span><span class="metric-label">'+ms[i][1]+'</span></button>';
  return'<section class="screen"><div class="fixed"><div class="hero"><img class="hero-icon" src="'+esc(DATA.icon)+'"><div><div class="hero-title">'+esc(DATA.title)+'</div><div class="hero-sub">'+esc(DATA.subtitle)+'</div></div><button class="circle-btn" data-nav="search">⌕</button></div><div class="chip-row">'+cats+'</div><div class="metrics">'+metrics+'</div><div class="section-head"><div class="section-title">我的程序</div><span class="section-count">'+a.length+' 个</span><div class="tools"><select id="homeSort" class="tool-select"><option value="default">默认排序</option><option value="updated">最近更新</option><option value="name">名称排序</option><option value="version">版本排序</option></select><button class="tool" data-nav="category">分类</button><button class="tool" data-static="sync">同步</button></div></div></div><div class="scroll program-list">'+(a.length?a.map(function(x){return card(x,false);}).join(''):'<div class="empty">没有匹配程序，换一个分类或状态试试</div>')+'</div></section>';
 }
 function categoryPrograms(main,sub){return DATA.programs.filter(function(p){if(main!=='all'&&p.category!==main)return false;if(sub!=='all'&&p.subCategory!==sub)return false;return true;});}
 function targetRow(main,sub,name,count){var key=main+'|'+sub,on=state.expanded===key,a=categoryPrograms(main,sub),out='<button class="target-row '+(on?'active':'')+'" data-target="'+esc(key)+'"><span class="target-name">'+esc(name)+'</span><span class="target-meta">'+count+' 个 '+(on?'⌃':'⌄')+'</span></button>';if(on)out+='<div class="accordion">'+(a.length?a.map(function(p){return card(p,true);}).join(''):'<div class="empty">该分类暂无程序</div>')+'</div>';return out;}
 function categoryView(){var left='',right='',i,g=category(state.categoryMain)||category('all');for(i=0;i<DATA.categories.length;i++){var c=DATA.categories[i];left+='<button class="main-cat '+(g&&g.id===c.id?'active':'')+'" data-main-cat="'+esc(c.id)+'"><span>'+esc(c.name)+'</span><span class="cat-count">'+c.count+'</span></button>';}
  if(!g)g=DATA.categories[0];if(g.id==='all'){right+=targetRow('all','all','全部程序',DATA.stats.all);for(i=0;i<DATA.categories.length;i++)if(DATA.categories[i].id!=='all'&&DATA.categories[i].count)right+=targetRow(DATA.categories[i].id,'all','全部'+DATA.categories[i].name,DATA.categories[i].count);}else{right+=targetRow(g.id,'all','全部'+g.name,g.count);for(i=0;i<g.subs.length;i++)right+=targetRow(g.id,g.subs[i].id,g.subs[i].name,g.subs[i].count);}
  return'<section class="screen"><div class="fixed"><div class="page-head"><div class="head-spacer"></div><div class="head-title" style="flex:1">分类管理</div><button class="circle-btn" data-nav="search">⌕</button></div><div class="section-head"><div class="section-title">分类目录</div><span class="section-count">'+DATA.stats.all+' 个程序 · 点分类展开</span></div></div><div class="tree"><nav class="tree-left">'+left+'</nav><div class="tree-right">'+right+'</div></div></section>';
 }
 function searchMatch(p){if(state.searchScope==='installed'&&!p.installed)return false;if(state.searchScope==='updates'&&!p.update)return false;if(state.searchScope==='favorites'&&!p.favorite)return false;var q=state.search.trim().toLowerCase();return!q||p.search.indexOf(q)>=0;}
 function searchView(){var scopes='',discover='',i,a=DATA.programs.filter(searchMatch),ss=[['all','全部'],['installed','已安装'],['updates','可更新'],['favorites','收藏']];for(i=0;i<ss.length;i++)scopes+='<button class="scope '+(state.searchScope===ss[i][0]?'active':'')+'" data-search-scope="'+ss[i][0]+'">'+ss[i][1]+'</button>';if(!state.search){var h='',t='';for(i=0;i<DATA.searchHistory.length;i++)h+='<button class="tag-button" data-query="'+esc(DATA.searchHistory[i])+'">'+esc(DATA.searchHistory[i])+'</button>';for(i=0;i<DATA.popularTags.length;i++)t+='<button class="tag-button" data-query="'+esc(DATA.popularTags[i])+'">#'+esc(DATA.popularTags[i])+'</button>';discover='<div class="discover">'+(h?'<div class="block-title">最近搜索</div><div class="tag-grid">'+h+'</div>':'')+(t?'<div class="block-title">热门标签</div><div class="tag-grid">'+t+'</div>':'')+'</div>';}
  return'<section class="screen"><div class="fixed"><div class="page-head"><button class="back-btn" data-back>‹</button><div class="head-title" style="flex:1">搜索</div><div class="head-spacer"></div></div><div class="search-fixed"><div class="search-box"><input id="searchInput" class="search-input" type="search" value="'+esc(state.search)+'" placeholder="搜索名称、描述、标签或版本"><button class="search-go" data-search-go>搜索</button></div><div class="scope-row">'+scopes+'</div></div></div><div class="scroll">'+discover+'<div class="section-head"><div class="section-title">'+(state.search?'搜索结果':'全部程序')+'</div><span class="section-count">'+a.length+' 个</span></div><div class="program-list">'+(a.length?a.map(function(p){return card(p,false);}).join(''):'<div class="empty">没有找到相关程序，换个关键词试试</div>')+'</div></div></section>';
 }
 function infoCard(k,v){return'<div class="info-card"><div class="info-key">'+esc(k)+'</div><div class="info-value">'+esc(v)+'</div></div>';}
 function detailView(){var p=byId(state.id);if(!p)return'<section class="screen"><div class="page-head"><button class="back-btn" data-back>‹</button><div class="head-title">程序信息</div></div><div class="empty">程序不存在，云端目录可能已更新</div></section>';var tags='',i;for(i=0;i<p.tags.length;i++)tags+='<span class="chip">'+esc(p.tags[i])+'</span>';var body='<div class="detail-hero"><img class="detail-icon" src="'+esc(p.icon)+'"><div><div class="detail-name">'+esc(p.name)+'</div><div class="detail-summary">'+esc(p.summary||p.desc)+'</div></div></div>';
  if(p.channel){body+='<div class="info-grid">'+infoCard('当前版本',p.version)+infoCard('运行状态',p.status)+infoCard('版本数量',p.channels.length+' 个')+infoCard('程序类型',p.typeText)+infoCard('主分类',p.categoryName)+infoCard('更新时间',p.updatedAt)+'</div><div class="detail-tags">'+tags+'</div><div class="primary-row"><button class="primary" data-program-action="open" data-id="'+esc(p.id)+'">打开程序</button><button class="secondary" data-program-action="check" data-id="'+esc(p.id)+'">检查版本</button></div><div class="section-head"><div class="section-title">可用版本</div><span class="section-count">'+p.channels.length+' 个 · 点击导入或切换</span></div><div class="version-list">';for(i=0;i<p.channels.length;i++){var c=p.channels[i],hl='';for(var j=0;j<c.highlights.length;j++)hl+='<span class="highlight">'+esc(c.highlights[j])+'</span>';body+='<button class="version-card" data-channel="'+i+'" data-id="'+esc(p.id)+'"><img src="'+esc(c.icon)+'"><span><span class="version-name">'+esc(c.label)+' '+esc(c.version)+'</span><span class="version-desc">'+esc(c.desc||c.displayVersion)+'</span><span class="highlight-row">'+hl+'</span></span><span class="version-status" style="color:'+(c.current?'#16a36a':(c.channel==='test'?'#e99a13':'#087bf0'))+'">'+esc(c.status)+'</span></button>';}body+='</div>';}
  else{var primaryKind=p.installed?'open':'import',secondaryKind=p.installed?'import':'check',primaryText=p.installed?'打开程序':'导入程序',secondaryText=p.installed?(p.update?'更新到最新版':'重新导入'):'检查版本';body+='<div class="info-grid">'+infoCard('安装状态',p.status)+infoCard('云端版本',p.version)+infoCard('本地版本',p.localVersion)+infoCard('大小',p.sizeText)+infoCard('程序类型',p.typeText)+infoCard('更新时间',p.updatedAt)+infoCard('主分类',p.categoryName)+infoCard('子分类',p.subCategory||'未分类')+'</div><div class="detail-tags">'+tags+'</div><div class="detail-desc">'+esc(p.desc||p.summary)+'</div><div class="primary-row"><button class="primary" data-program-action="'+primaryKind+'" data-id="'+esc(p.id)+'">'+primaryText+'</button><button class="secondary" data-program-action="'+secondaryKind+'" data-id="'+esc(p.id)+'">'+secondaryText+'</button></div>';}
  body+='<div class="quick-grid"><button class="quick" data-program-action="favorite" data-id="'+esc(p.id)+'"><span class="quick-symbol">'+(p.favorite?'★':'☆')+'</span><span>'+(p.favorite?'已收藏':'收藏')+'</span></button><button class="quick" data-program-action="check" data-id="'+esc(p.id)+'"><span class="quick-symbol">↻</span><span>检查</span></button><button class="quick" data-view="history"><span class="quick-symbol">◴</span><span>活动记录</span></button><button class="quick" data-nav="settings"><span class="quick-symbol">☷</span><span>设置</span></button><button class="quick" data-nav="home"><span class="quick-symbol">⌂</span><span>返回仓库</span></button></div><div class="setting-section"><div class="setting-title">程序说明</div><div class="setting-sub">'+esc(p.channel?'正式、测试与本地版本在同一页面切换；测试异常时可直接导入正式版恢复。':'程序资料、版本状态和常用操作已集中在本页，返回不会新增海阔页面。')+'</div></div>';
  return'<section class="screen"><div class="fixed page-head"><button class="back-btn" data-back>‹</button><div class="head-title" style="flex:1">'+esc(p.name)+'</div><div class="head-spacer"></div></div><div class="scroll">'+body+'</div></section>';
 }
 function updatesView(){var a=DATA.programs.filter(function(p){return p.update&&!p.channel;}),metrics=[['全部',DATA.stats.all],['已安装',DATA.stats.installed],['可更新',a.length],['收藏',DATA.stats.favorites]],m='',i;for(i=0;i<metrics.length;i++)m+='<div class="metric '+(i===2&&a.length?'active':'')+'"><span class="metric-num">'+Number(metrics[i][1]||0)+'</span><span class="metric-label">'+metrics[i][0]+'</span></div>';return'<section class="screen"><div class="fixed"><div class="page-head"><div class="head-spacer"></div><div class="head-title" style="flex:1">更新中心</div><div class="head-spacer"></div></div><div class="update-actions"><button class="primary" data-native-page="ruleRepoUpdate">检查 Core 更新</button><button class="secondary" data-static="sync">同步程序目录</button></div><div class="metrics">'+m+'</div><div class="section-head"><div class="section-title">待更新程序</div><span class="section-count">'+a.length+' 个</span></div></div><div class="scroll program-list">'+(a.length?a.map(function(p){return card(p,false);}).join(''):'<div class="empty">已是最新状态<br><span class="muted">程序目录变化后可手动同步检查</span></div>')+'</div></section>';}
 function settingsView(){var probe=DATA.settings.probeMs<=0?'已关闭':'每 '+Math.round(DATA.settings.probeMs/1000)+' 秒',cache=Math.round(DATA.settings.cacheMs/60000)+' 分钟';return'<section class="screen"><div class="fixed page-head"><div class="head-spacer"></div><div class="head-title" style="flex:1">设置</div><div class="head-spacer"></div></div><div class="scroll"><div class="setting-section"><div class="setting-title">体验与同步</div><div class="setting-sub">高频设置和状态直接显示，不再逐层打开页面</div><div class="setting-row"><span class="setting-name">自动检查</span><span class="setting-value">'+esc(probe)+'</span></div><div class="setting-row"><span class="setting-name">离线缓存</span><span class="setting-value">'+esc(cache)+'</span></div><div class="setting-row"><span class="setting-name">云端通道</span><span class="setting-value">'+esc(DATA.settings.source)+'</span></div><div class="setting-row"><span class="setting-name">最近同步</span><span class="setting-value">'+esc(DATA.settings.lastSync)+'</span></div></div><div class="setting-actions"><button class="panel-button" data-static="sync">立即同步</button><button class="panel-button" data-native-page="ruleRepoUpdate">版本更新</button></div><div class="setting-section"><div class="setting-title">数据管理</div><div class="setting-sub">只处理规则仓库自己的记录与偏好</div></div><div class="setting-actions"><button class="panel-button" data-static="backup">备份状态</button><button class="panel-button" data-view="history">活动记录</button><button class="panel-button" data-static="clearSearch">清搜索记录</button><button class="panel-button" data-static="clearRecent">清最近打开</button></div><div class="setting-section"><div class="setting-title">关于</div><div class="setting-row"><span class="setting-name">版本</span><span class="setting-value">'+esc(DATA.version)+' · Build '+DATA.build+'</span></div><div class="setting-row"><span class="setting-name">通道</span><span class="setting-value">'+esc(DATA.channel)+'</span></div><div class="setting-row"><span class="setting-name">界面</span><span class="setting-value">'+esc(DATA.ui)+'</span></div></div><div class="setting-actions"><button class="panel-button" data-static="diagnostics">诊断信息</button><button class="panel-button" data-nav="home">返回首页</button></div></div></section>';}
 function historyView(){var opens='',imports='',i;for(i=0;i<DATA.history.opens.length;i++){var o=DATA.history.opens[i],p=byId(String(o.id||''));if(p)opens+='<button class="history-row" data-program="'+esc(p.id)+'"><img src="'+esc(p.icon)+'"><span><span class="history-name">'+esc(p.name)+'</span><span class="history-meta">最近打开 · '+esc(new Date(Number(o.time||0)).toLocaleString())+'</span></span></button>';}for(i=0;i<DATA.history.imports.length;i++){var h=DATA.history.imports[i],q=byId(String(h.id||'')),icon=q?q.icon:DATA.icon;imports+='<button class="history-row" '+(q?'data-program="'+esc(q.id)+'"':'')+'><img src="'+esc(icon)+'"><span><span class="history-name">'+esc(h.name||h.id)+'</span><span class="history-meta">'+esc(h.version||'--')+' · 导入记录</span></span></button>';}
  return'<section class="screen"><div class="fixed page-head"><button class="back-btn" data-back>‹</button><div class="head-title" style="flex:1">活动记录</div><div class="head-spacer"></div></div><div class="scroll"><div class="section-head"><div class="section-title">最近打开</div><button class="tool" data-static="clearRecent">清空</button></div>'+(opens||'<div class="empty">暂无最近打开记录</div>')+'<div class="section-head"><div class="section-title">导入记录</div><button class="tool" data-static="clearImports">清空</button></div>'+(imports||'<div class="empty">暂无导入记录</div>')+'</div></section>';}
 function routeKey(view,id){return String(view||state.view)+(String(view||state.view)==='detail'?':'+String(id==null?state.id:id):'');}
 function rememberScroll(){var nodes=host.querySelectorAll('.scroll,.tree-left,.tree-right'),a=[];for(var i=0;i<nodes.length;i++)a.push(Number(nodes[i].scrollTop||0));state.scrolls[routeKey()]=a;}
 function restoreScroll(){var nodes=host.querySelectorAll('.scroll,.tree-left,.tree-right'),a=state.scrolls[routeKey()]||[];for(var i=0;i<nodes.length;i++)nodes[i].scrollTop=Number(a[i]||0);}
 function render(){if(state.view==='category')host.innerHTML=categoryView();else if(state.view==='search')host.innerHTML=searchView();else if(state.view==='detail')host.innerHTML=detailView();else if(state.view==='updates')host.innerHTML=updatesView();else if(state.view==='settings')host.innerHTML=settingsView();else if(state.view==='history')host.innerHTML=historyView();else host.innerHTML=home();nav.innerHTML=navHtml();if(state.view==='home'){var s=document.getElementById('homeSort');if(s)s.value=state.homeSort;}restoreScroll();try{history.replaceState({view:state.view,id:state.id},'');}catch(e){}}
 function refresh(keepScroll){if(keepScroll)rememberScroll();else state.scrolls[routeKey()]=[];render();}
 function snapshot(){return{view:state.view,id:state.id};}
 function go(view,id){rememberScroll();if(state.view!==view||String(state.id)!==String(id||''))state.stack.push(snapshot());state.view=view;state.id=view==='detail'?String(id||''):'';render();}
 function navTo(view){rememberScroll();state.stack=[];state.view=view;state.id='';render();}
 function back(){rememberScroll();if(state.stack.length){var x=state.stack.pop();state.view=x.view||'home';state.id=x.id||'';render();return true;}if(state.view!=='home'){state.view='home';state.id='';render();return true;}var b=bridge();try{if(b&&b.back)b.back(false);}catch(e){}return false;}
 function armBackTrap(){try{history.replaceState({ruleRepoBase:true},'');history.pushState({ruleRepoShell:true},'');return true;}catch(e){return false;}}
 function submitSearch(){var input=document.getElementById('searchInput');if(input){state.search=input.value||state.search;try{input.blur();var b=bridge();if(b)b.putVar('hc_tk_local_repo_hybrid_search',state.search);}catch(e){}}if(state.search)runAction(DATA.actions.recordSearch,'recordSearch');refresh(true);}
 document.addEventListener('click',function(e){var el=e.target;while(el&&el!==document.body&&!el.getAttribute('data-nav')&&!el.getAttribute('data-program')&&!el.getAttribute('data-home-cat')&&!el.getAttribute('data-home-scope')&&!el.getAttribute('data-main-cat')&&!el.getAttribute('data-target')&&!el.getAttribute('data-search-scope')&&!el.getAttribute('data-query')&&!el.getAttribute('data-program-action')&&!el.getAttribute('data-channel')&&!el.getAttribute('data-static')&&!el.getAttribute('data-native-page')&&!el.getAttribute('data-view')&&!el.hasAttribute('data-search-go')&&!el.hasAttribute('data-back'))el=el.parentNode;if(!el||el===document.body)return;
  var v;if((v=el.getAttribute('data-nav'))){navTo(v);return;}if(el.hasAttribute('data-back')){back();return;}if(el.hasAttribute('data-search-go')){submitSearch();return;}if((v=el.getAttribute('data-program'))){go('detail',v);return;}if((v=el.getAttribute('data-home-cat'))){state.homeCategory=v;state.categoryMain=v;state.expanded='';try{bridge().putVar('hc_tk_local_repo_hybrid_category',v);}catch(x){}refresh(false);return;}if((v=el.getAttribute('data-home-scope'))){state.homeScope=v;try{bridge().putVar('hc_tk_local_repo_hybrid_scope',v);}catch(y){}refresh(false);return;}if((v=el.getAttribute('data-main-cat'))){state.categoryMain=v;state.expanded='';refresh(false);return;}if((v=el.getAttribute('data-target'))){rememberScroll();state.expanded=state.expanded===v?'':v;render();return;}if((v=el.getAttribute('data-search-scope'))){state.searchScope=v;refresh(false);return;}if((v=el.getAttribute('data-query'))){state.search=v;try{var qb=bridge();if(qb)qb.putVar('hc_tk_local_repo_hybrid_search',v);}catch(qe){}runAction(DATA.actions.recordSearch,'recordSearch');refresh(false);return;}if((v=el.getAttribute('data-view'))){go(v);return;}if((v=el.getAttribute('data-program-action'))){var p=byId(el.getAttribute('data-id')),u=p&&p.actions[v];if(u)runAction(u,v,p);return;}if(el.hasAttribute('data-channel')){var cp=byId(el.getAttribute('data-id')),ci=Number(el.getAttribute('data-channel')),ch=cp&&cp.channels[ci];if(ch)runAction(ch.action,'import',cp,ch);return;}if((v=el.getAttribute('data-static'))){runAction(DATA.actions[v],v==='sync'?'sync':v);return;}if((v=el.getAttribute('data-native-page'))){bridgeOpen('hiker://page/'+v+'?rule='+DATA.ruleName+'&simple=true#noHistory#','版本更新','rule-repo-core-update');return;}
 });
 document.addEventListener('change',function(e){if(e.target&&e.target.id==='homeSort'){state.homeSort=e.target.value||'default';refresh(false);}});
 document.addEventListener('input',function(e){if(e.target&&e.target.id==='searchInput'){state.search=e.target.value||'';var a=DATA.programs.filter(searchMatch),list=host.querySelector('.program-list'),count=host.querySelector('.section-count'),discover=host.querySelector('.discover'),title=host.querySelector('.scroll>.section-head .section-title');if(list)list.innerHTML=a.length?a.map(function(p){return card(p,false);}).join(''):'<div class="empty">没有找到相关程序，换个关键词试试</div>';if(count)count.textContent=a.length+' 个';if(title)title.textContent=state.search?'搜索结果':'全部程序';if(discover)discover.className=state.search?'discover hidden':'discover';}});
 document.addEventListener('keydown',function(e){if(e.target&&e.target.id==='searchInput'&&(e.key==='Enter'||e.keyCode===13)){e.preventDefault();submitSearch();}});
 var backTrap=false;window.addEventListener('popstate',function(){var internal=state.stack.length>0||state.view!=='home';if(internal){back();if(backTrap)try{history.pushState({ruleRepoShell:true},'');}catch(e){backTrap=false;}}else{var b=bridge();try{if(b&&b.back)b.back(false);}catch(x){}}});
 render();backTrap=armBackTrap();
};

R.hybridDocument=function(title,data,body,script){return'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><title>'+String(title||'我的规则仓库')+'</title><style>'+this.hybridBaseCss()+'</style></head><body><div class="shell"><main id="viewHost" class="view-host"></main><nav id="bottomNav" class="bottom-nav" aria-label="主导航"></nav></div><div id="toast" class="toast"></div><script>var DATA='+this.hybridJson(data)+';('+this.workspaceClient.toString()+')();<\/script></body></html>';};
R.workspaceHtml=function(items,initialView,initialId){var data=this.workspaceData(items,initialView,initialId);return this.hybridDocument('我的规则仓库',data,'','');};
R.hybridHomeHtml=function(items){return this.workspaceHtml(items,'home','');};
R.hybridCategoryHtml=function(items){return this.workspaceHtml(items,'category','');};
R.hybridSearchHtml=function(items){return this.workspaceHtml(items,'search','');};

R.workspacePage=function(initialView,initialId,fallbackFn){
 if(!this.hybridCanWeb())return fallbackFn.call(this);
 try{setPageTitle(initialView==='category'?'分类管理':(initialView==='search'?'搜索':(initialView==='updates'?'更新':(initialView==='settings'?'设置':'我的规则仓库'))));var items=this.items(false),html=this.workspaceHtml(items,initialView,initialId);setResult([this.hybridWebItem(html,'workspace')]);}catch(e){return fallbackFn.call(this);}
};
R.home=function(){return this.workspacePage('home','',fallback.home);};
R.categoryPage=function(){return this.workspacePage('category','',fallback.category);};
R.searchPage=function(){return this.workspacePage('search','',fallback.search);};
R.updatesPage=function(){return this.workspacePage('updates','',fallback.updates);};
R.settingsPage=function(){return this.workspacePage('settings','',fallback.settings);};
R.historyPage=function(){return this.workspacePage('history','',fallback.history);};
R.aboutPage=function(){return this.workspacePage('settings','',fallback.about);};
R.detailPage=function(){var params=typeof MY_PARAMS==='object'&&MY_PARAMS?MY_PARAMS:{},id=String(params.hc_tk_local_repo_item_id||getParam('id')||'');return this.workspacePage('detail',id,fallback.detail);};
R.channelPage=function(parent){var id=String(parent&&parent.id||'');return this.workspacePage('detail',id,fallback.channel);};

R.ruleRepoChannelFallback=function(){
 var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-21',channels:[
  {channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.3',build:377,path:'apps/tools/rule-repo/rule_repo_remote_v353.txt',mode:'remote',updatedAt:'2026-08-21',recommended:true,desc:'实机验证稳定 · 日常使用与恢复入口',highlights:['稳定日常使用','安全同步与多镜像','异常恢复入口'],icon:icon},
  {channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.4-rc6',baseVersion:'3.5.3',targetVersion:'3.5.4',build:383,path:'apps/tools/rule-repo/rule_repo_test_v129.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'Single Workspace 13.1 · 导入桥修复与更大程序区',highlights:['合法 HTTPS 动作基址','原生口令导入','移除继续使用','更大程序滚动区','Stable 恢复隔离'],icon:icon}
 ]};
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 singleWorkspace13_1 加载失败："+String(e&&e.message||e)); }

/* contextFreeActions apps/tools/rule-repo/releases/3.5.4-rc7/context_free_actions.js sha256:2ba8d650feeb9ed6b7751aac1ca1805bb5dc62938017e4acbf9a0e782514cf74 */
try {
/* 我的规则仓库 3.5.4-rc7 - Context-free action bridge 13.2 */
(function(R){
var baseWorkspaceData=R.workspaceData,baseChannelFallback=R.ruleRepoChannelFallback;
R.singleWorkspaceVersion='13.2.0';
R.workspaceContextFreeActionsVersion='13.2.0';
R.workspaceBootstrapUrl='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/bootstrap_test_v130.js';
R.workspaceBootstrapCache=130;

R.workspaceCoreSpec=function(){
 var name="我的规则仓库·本地实验版";
 name=String(name||'我的规则仓库·测试版').replace(/[?&#]/g,'');
 return JSON.stringify({page:'hiker://page/ruleRepoCore?rule='+name,bootstrap:this.workspaceBootstrapUrl,cache:Number(this.workspaceBootstrapCache||130)});
};

R.workspaceAction=function(kind,item){
 var seed=this.workspaceActionUrl(kind),spec=this.workspaceCoreSpec(),payload=JSON.stringify({id:String(item&&item.id||''),raw:item&&item.raw?item.raw:null});
 return $(seed).lazyRule(function(k,p,s){
  function loadCore(raw){
   var c=JSON.parse(raw||'{}'),r=null,first='';
   try{r=$.require(String(c.page||''));}catch(e){first=String(e.message||e);}
   if(!r||typeof r.importRule!=='function'){
    try{r=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js"));}catch(e2){throw new Error('动作 Core 加载失败'+(first?'（页面模块：'+first+'）':'')+'；Bootstrap：'+String(e2.message||e2));}
   }
   if(!r||typeof r.findById!=='function')throw new Error('动作 Core 接口不完整');
   return r;
  }
  try{
   var r=loadCore(s),x=JSON.parse(p||'{}'),id=String(x.id||''),item;
   if(k==='import')return x.raw?r.importRule(x.raw):'toast://导入信息为空，请同步目录后重试';
   item=r.findById(id,k==='check');if(!item)return'toast://程序不存在，请先同步目录';
   if(k==='open'){
    if(String(item.id)==='rule-repo'&&r.isTestChannel&&r.isTestChannel()){r.recordOpen(item);return'hiker://home@我的规则仓库·测试版||hiker://home';}
    return r.openRule(item);
   }
   if(k==='favorite'){var on=r.toggleFav(item);return'toast://'+(on?'已收藏':'已取消收藏');}
   if(k==='check'){if(r.clearPresenceCache)r.clearPresenceCache();return'toast://'+r.nativeStatusMeta(item).label+' · 云端 '+r.nativeVersionText(item);}
   return'toast://未知程序操作';
  }catch(e){return'toast://操作失败：'+String(e.message||e);}
 },String(kind||''),payload,spec);
};

R.workspaceChannelData=function(parent,c,index){
 var raw=this.channelInstallRaw(parent,c),ch=String(c.channel||''),current=String(parent.id||'')==='rule-repo'&&((this.isTestChannel()&&ch==='test')||(!this.isTestChannel()&&ch==='stable'));
 return{channel:ch,label:ch==='stable'?'正式版':(ch==='test'?'测试版':(ch==='local'?'本地版':'版本')),version:String(c.version||'--'),displayVersion:String(c.displayVersion||c.version||'--'),desc:String(c.desc||''),updatedAt:String(c.updatedAt||''),icon:String(c.icon||this.iconOf(parent)),highlights:Array.isArray(c.highlights)?c.highlights.slice(0,4):[],current:current,status:current?'当前运行':(ch==='stable'?'稳定推荐':(ch==='test'?'抢先体验':'独立安装')),action:this.workspaceAction('import',{id:String(parent.id||''),raw:raw}),order:Number(index||0)};
};

R.workspaceStaticAction=function(kind){
 var seed=this.workspaceActionUrl(kind),spec=this.workspaceCoreSpec();
 return $(seed).lazyRule(function(k,s){
  function loadCore(raw){
   var c=JSON.parse(raw||'{}'),r=null,first='';
   try{r=$.require(String(c.page||''));}catch(e){first=String(e.message||e);}
   if(!r||typeof r.importRule!=='function'){
    try{r=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js"));}catch(e2){throw new Error('动作 Core 加载失败'+(first?'（页面模块：'+first+'）':'')+'；Bootstrap：'+String(e2.message||e2));}
   }
   if(!r||typeof r.exportState!=='function')throw new Error('动作 Core 接口不完整');
   return r;
  }
  var loading=false;
  try{
   var r=loadCore(s);
   if(k==='sync'){showLoading('正在同步…');loading=true;var x=r.syncManifest();if(r.clearPresenceCache)r.clearPresenceCache();hideLoading();loading=false;if(!x.ok)return'toast://同步失败，已保留当前目录';return x.fresh?'toast://目录已更新':'toast://当前已是最新目录';}
   if(k==='backup')return'copy://'+r.exportState();
   if(k==='clearRecent'){r.clearOpenHistory();return'toast://最近打开已清空';}
   if(k==='clearSearch'){r.clearSearchHistory();return'toast://搜索历史已清空';}
   if(k==='clearImports'){r.clearImportHistory();return'toast://导入记录已清空';}
   if(k==='recordSearch'){var q=String(getVar('hc_tk_local_repo_hybrid_search','')||'').trim();if(q)r.recordSearch(q);return'toast://';}
   if(k==='diagnostics'){var src=r.lastCloudSource?r.lastCloudSource():'--',rev=String(getItem(r.manifestRevisionKey,'--')||'--');return'confirm://Core '+r.version+'\\nbuild '+r.build+'\\nUI Single Workspace 13.2\\naction explicit-rule + bootstrap-fallback\\nrevision '+rev+'\\nsource '+src;}
   return'toast://未知设置操作';
  }catch(e){if(loading)try{hideLoading();}catch(x){}return'toast://操作失败：'+String(e.message||e);}
 },String(kind||''),spec);
};

R.workspaceStaticActions=function(){
 return{sync:this.workspaceStaticAction('sync'),backup:this.workspaceStaticAction('backup'),clearRecent:this.workspaceStaticAction('clearRecent'),clearSearch:this.workspaceStaticAction('clearSearch'),clearImports:this.workspaceStaticAction('clearImports'),recordSearch:this.workspaceStaticAction('recordSearch'),diagnostics:this.workspaceStaticAction('diagnostics')};
};

R.workspaceData=function(items,initialView,initialId){
 var data=baseWorkspaceData.call(this,items,initialView,initialId);data.ui='Single Workspace 13.2';data.actions=this.workspaceStaticActions();return data;
};

R.ruleRepoChannelFallback=function(){
 var data=baseChannelFallback.call(this),list=data&&data.channels||[];
 for(var i=0;i<list.length;i++)if(String(list[i].channel||'')==='test'){
  list[i].version='3.5.4-rc7';list[i].build=384;list[i].path='apps/tools/rule-repo/rule_repo_test_v130.txt';list[i].desc='Single Workspace 13.2 · 脱离页面上下文也能执行导入、诊断与备份';list[i].highlights=['显式规则上下文','Bootstrap 双路恢复','导入与设置动作修复','错误页内收敛','Stable 恢复隔离'];
 }
 return data;
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 contextFreeActions 加载失败："+String(e&&e.message||e)); }

/* runtimeContract apps/tools/rule-repo/releases/3.5.4-rc7/runtime_contract.js sha256:026a05f430a671b1d326266a175e2dd03a9fcb347406bca5e279dd7bfe7fcf1b */
try {
/* 我的规则仓库 3.5.4-rc7 - Context-free action bridge runtime contract */
(function(R){
R.runtimeContractVersion='1.17.0';
R.assertRuntimeContract=function(){
 var required=['home','categoryPage','searchPage','updatesPage','detailPage','channelPage','historyPage','settingsPage','aboutPage','pushNav','pushSection','pushSpacer','pushEmpty','formatTime','scopeChip','itemCard','selectCard','recentTile','actionIcon','hero','friendlyError','compactInfo','primaryAction','secondaryAction','sectionLine','programLine','metricCard','metricInfo','categoryTile','quickAction','quickAction5','sectionToolbar','safeDecodeKeyword','premiumStatusText','statusLabel','tagChip','pushProgram','categorySplitCell','channelMeta','ruleRepoChannelFallback','channelInstallRaw','channelProductCard','pushChannelBlock','installProbeEnabled','rulePresence','actualStatus','actualInstalled','clearPresenceCache','syncManifest','manifest','items','findById','importRule','exportState','productStatusShort','infoPair','sectionTitlePair','selectRoute','inputRoute','uiIconState','infoRow','nativeHtml','nativeVersionText','nativeStatusMeta','nativeStatusRich','nativeProgramSummary','nativeProgramTags','nativeProgramMetaRow','nativeProgramCard','nativeDigitArt','nativeMetricArt','nativeMetaIndent','nativeCategories','nativeCategoryTab','nativeHomeItems','nativeTool','nativeTransparentIcon','nativePaneCell','nativeEmptyPaneCell','nativeCategoryTree','nativeDetailTagRow','nativeChannelCard','nativeSearchScope','nativeSearchMenu','workspaceMetricDigit','workspaceScopeCard','workspaceMainCategoryRow','workspaceSubCategoryRow','workspaceSettingCard','hybridCanWeb','hybridRuleName','hybridJson','hybridDataUrl','hybridWebItem','hybridProgramData','hybridPrograms','hybridBaseCss','hybridCommonScript','hybridBottomNav','hybridDocument','hybridHomeHtml','hybridCategoryHtml','hybridSearchHtml','workspaceActionUrl','workspaceCoreSpec','workspaceAction','workspaceChannelData','workspaceStaticAction','workspaceStaticActions','workspaceData','workspaceClient','workspaceHtml','workspacePage'];
 var missing=[],i;for(i=0;i<required.length;i++)if(typeof this[required[i]]!=='function')missing.push(required[i]);
 if(missing.length)throw new Error('运行时契约缺失：'+missing.join(', '));return true;
};
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 runtimeContract 加载失败："+String(e&&e.message||e)); }

/* stablePromotionPatch354 apps/tools/rule-repo/releases/3.5.4/stable_patch.js sha256:a6d1db58c2da1d7bb0e81ab68e2c6d84a54eebfca1b8324cdb6c4b8eecffd726 */
try {
/* 我的规则仓库 v3.5.4 Stable - promoted from verified 3.5.4-rc7 */
(function(R){
R.version='3.5.4';
R.build=384;
R.channel='stable';
R.releaseLabel='Single Workspace 13.2 · Stable';
R.baseStableVersion='3.5.4';
R.updatedAt='2026-08-22';

/* Stable must never inherit Test persistent-state namespace. */
R.cacheKey='hc_tk_local_repo_manifest_v3';
R.cacheTsKey='hc_tk_local_repo_manifest_v3_ts';
R.recentKey='hc_tk_local_repo_recent_v3';
R.favKey='hc_tk_local_repo_favs_v3';
R.installedKey='hc_tk_local_repo_installed_v3';
R.searchHistoryKey='hc_tk_local_repo_search_history_v3';
R.importHistoryKey='hc_tk_local_repo_import_history_v3';
R.statePrefix='hc_tk_local_repo_v3_';
R.isTestChannel=function(){return false;};

/* RC7 action bridge remains unchanged; only its recovery target is rebound to Stable. */
R.workspaceBootstrapUrl='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/bootstrap_v154.js';
R.workspaceBootstrapCache=154;

R.ruleRepoChannelFallback=function(){
 var icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';
 return{schema:4,id:'rule-repo',name:'我的规则仓库',updatedAt:'2026-08-22 00:22',channels:[
  {channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',version:'3.5.4',build:384,displayVersion:'Stable 3.5.4 · Build 384 · Shell 1.5.4',path:'apps/tools/rule-repo/rule_repo_remote_v354.txt',mode:'remote',updatedAt:'2026-08-22',recommended:true,desc:'RC7 实机验证晋级 · Single Workspace 13.2 正式稳定版',highlights:['局部滚动与固定五栏','分类原地展开','同页程序详情','程序与版本导入修复','诊断与备份修复'],icon:icon},
  {channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',version:'3.5.4-rc7',baseVersion:'3.5.3',targetVersion:'3.5.4',build:384,displayVersion:'Test 3.5.4-rc7 · Build 384 · Shell 1.0.30',path:'apps/tools/rule-repo/rule_repo_test_v130.txt',mode:'remote',updatedAt:'2026-08-21',recommended:false,desc:'已完成实机验证并晋级 Stable 3.5.4；保留为本轮测试基线',highlights:['显式规则上下文','Bootstrap 双路恢复','程序与版本导入','诊断与备份修复','下一轮 Test 从 Stable 3.5.4 继续'],icon:icon}
 ]};
};
if(typeof R.assertRuntimeContract==='function')R.assertRuntimeContract();
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 stablePromotionPatch354 加载失败："+String(e&&e.message||e)); }

/* syncRefreshPatch apps/tools/rule-repo/releases/test-3.5.4-sync2/sync_refresh_patch.js sha256:a732dc6229a09245a348c48f28a8b5a8273acb8927aa662776325cd0e2f8f2f7 */
try {
/* 我的规则仓库·测试版 3.5.4-test.2 - sync refresh hotfix */
(function(R){
var baseFallback=R.ruleRepoChannelFallback;
var baseStaticAction=R.workspaceStaticAction;
R.version='3.5.4-test.2';
R.build=386;
R.channel='test';
R.baseStableVersion='3.5.4';
R.baseStableBuild=384;
R.targetVersion='3.5.4';
R.releaseLabel='Single Workspace 13.2.1 · Sync Refresh';
R.workspaceSyncRefreshVersion='13.2.1';
R.isTestChannel=function(){return true;};
R.ruleRepoChannelFallback=function(){
 var data=baseFallback.call(this),list=data&&data.channels||[];
 for(var i=0;i<list.length;i++)if(String(list[i].channel||'')==='test'){
  list[i].version='3.5.4-test.2';
  list[i].baseVersion='3.5.4';
  list[i].targetVersion='3.5.4';
  list[i].build=386;
  list[i].displayVersion='Test 3.5.4-test.2 · Build 386 · Sync Refresh';
  list[i].path='apps/tools/rule-repo/rule_repo_test_v132.txt';
  list[i].updatedAt='2026-08-23';
  list[i].desc='同步目录后立即重建 Single Workspace，新增程序无需退出页面即可出现';
  list[i].highlights=['同步成功自动刷新页面','修复目录缓存已更新但界面仍显示旧快照','Stable 3.5.4 业务/UI 保持不变','Test 独立状态与回退链保留'];
 }
 return data;
};
R.workspaceStaticAction=function(kind){
 if(String(kind||'')!=='sync')return baseStaticAction.call(this,kind);
 var seed=this.workspaceActionUrl('sync'),spec=this.workspaceCoreSpec();
 return $(seed).lazyRule(function(k,s){
  function loadCore(raw){
   var c=JSON.parse(raw||'{}'),r=null,first='';
   try{r=$.require(String(c.page||''));}catch(e){first=String(e.message||e);}
   if(!r||typeof r.syncManifest!=='function'){
    try{r=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js"));}catch(e2){throw new Error('动作 Core 加载失败'+(first?'（页面模块：'+first+'）':'')+'；Bootstrap：'+String(e2.message||e2));}
   }
   if(!r||typeof r.syncManifest!=='function')throw new Error('动作 Core 接口不完整');
   return r;
  }
  var loading=false;
  try{
   var r=loadCore(s);showLoading('正在同步…');loading=true;
   var x=r.syncManifest();if(r.clearPresenceCache)r.clearPresenceCache();
   hideLoading();loading=false;
   if(!x||!x.ok||x.usingCache)return'toast://同步失败，已保留旧目录；版本详情未刷新';
   try{refreshPage(false);}catch(refreshError){}
   return'toast://主目录已同步；版本详情未刷新，正在刷新页面';
  }catch(e){if(loading)try{hideLoading();}catch(x){}return'toast://操作失败：'+String(e.message||e);}
 },'sync',spec);
};
if(typeof R.assertRuntimeContract==='function')R.assertRuntimeContract();
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 syncRefreshPatch 加载失败："+String(e&&e.message||e)); }

/* iconDeliveryPatch apps/tools/rule-repo/releases/test-3.5.5-rc1/icon_delivery_patch.js sha256:cbfa877aa62f41e12edf7cae2e95047e5a5dd94a331fe74955d69355d173911c */
try {
/* 我的规则仓库·测试版 3.5.5-rc1 - Icon Delivery Adapter 1.0 */
(function(R){
var baseIconOf=R.iconOf;
var baseFallback=R.ruleRepoChannelFallback;
var CDN='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/';
var RAW='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/';
var WEBRAW='https://github.com/huoguotiankong/asset-core-7f3/raw/main/';

R.version='3.5.5-rc1';
R.build=387;
R.channel='test';
R.baseStableVersion='3.5.4';
R.baseStableBuild=384;
R.targetVersion='3.5.5';
R.releaseLabel='Single Workspace 13.2.2 · Icon Delivery 1.0';
R.iconDeliveryVersion='1.0.0';
R.isTestChannel=function(){return true;};

/* 海阔/X5 对 raw.githubusercontent 图标存在实机加载失败；本仓图片统一交付到 jsDelivr。 */
R.iconCdn=function(url){
 var s=String(url||'');
 if(s.indexOf(RAW)===0)return CDN+s.substring(RAW.length);
 if(s.indexOf(WEBRAW)===0)return CDN+s.substring(WEBRAW.length);
 return s;
};
R.iconRoot=CDN+'apps/tools/rule-repo/assets/';
R.uiAssetRoot=CDN+'apps/tools/rule-repo/assets/ui/';
R.uiActiveRoot=CDN+'apps/tools/rule-repo/assets/ui/active/';
R.uiIcon=function(name){return this.uiAssetRoot+String(name||'home')+'.svg';};
R.uiIconState=function(name,active){return active?this.uiActiveRoot+String(name||'home')+'.svg':this.uiIcon(name);};
R.iconOf=function(item){
 var u='';
 try{u=baseIconOf.call(this,item);}catch(e){u=item&&item.icon?String(item.icon):'';}
 return this.iconCdn(u);
};

R.ruleRepoChannelFallback=function(){
 var data=baseFallback.call(this),list=data&&data.channels||[];
 for(var i=0;i<list.length;i++)if(String(list[i].channel||'')==='test'){
  list[i].version='3.5.5-rc1';
  list[i].baseVersion='3.5.4';
  list[i].targetVersion='3.5.5';
  list[i].build=387;
  list[i].displayVersion='Test 3.5.5-rc1 · Build 387 · Icon Delivery 1.0';
  list[i].path='apps/tools/rule-repo/rule_repo_test_v132.txt';
  list[i].updatedAt='2026-08-23';
  list[i].desc='统一修复规则仓库程序图标与底部导航 Raw GitHub 破图问题';
  list[i].highlights=['本仓 Raw 图标自动转 jsDelivr','底部五栏统一 CDN 图标','保留 Test2 同步后自动刷新','不修改 Stable 3.5.4'];
 }
 return data;
};
if(typeof R.assertRuntimeContract==='function')R.assertRuntimeContract();
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 iconDeliveryPatch 加载失败："+String(e&&e.message||e)); }

/* channelIconPatch apps/tools/rule-repo/releases/test-3.5.5-rc2/channel_icon_patch.js sha256:af4408dd21e1a712b464dc0743484987df767866e23b1d7dcf4c30a437c40170 */
try {
/* 我的规则仓库·测试版 3.5.5-rc2 - Channel Icon Delivery completion */
(function(R){
var baseChannelMeta=R.channelMeta;
var baseFallback=R.ruleRepoChannelFallback;
R.version='3.5.5-rc2';
R.build=388;
R.channel='test';
R.baseStableVersion='3.5.4';
R.baseStableBuild=384;
R.targetVersion='3.5.5';
R.releaseLabel='Single Workspace 13.2.2 · Icon Delivery 1.1';
R.iconDeliveryVersion='1.1.0';
R.isTestChannel=function(){return true;};

/* 多版本 channels.json 里的 icon 也必须经过同一 CDN 适配，避免详情/版本中心继续破图。 */
R.channelMeta=function(item){
 var meta=baseChannelMeta.call(this,item),list=meta&&meta.channels;
 if(Array.isArray(list))for(var i=0;i<list.length;i++)if(list[i]&&list[i].icon)list[i].icon=this.iconCdn(list[i].icon);
 return meta;
};
R.ruleRepoChannelFallback=function(){
 var data=baseFallback.call(this),list=data&&data.channels||[];
 for(var i=0;i<list.length;i++)if(String(list[i].channel||'')==='test'){
  list[i].version='3.5.5-rc2';
  list[i].baseVersion='3.5.4';
  list[i].targetVersion='3.5.5';
  list[i].build=388;
  list[i].displayVersion='Test 3.5.5-rc2 · Build 388 · Icon Delivery 1.1';
  list[i].path='apps/tools/rule-repo/rule_repo_test_v132.txt';
  list[i].updatedAt='2026-08-23';
  list[i].desc='完整统一首页程序卡、版本中心和底部导航的本仓图标 CDN 交付';
  list[i].highlights=['程序卡 Raw 自动转 jsDelivr','Stable/Test/Local 版本卡同样转换','底部五栏统一 CDN','保留同步即时刷新'];
 }
 return data;
};
if(typeof R.assertRuntimeContract==='function')R.assertRuntimeContract();
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 channelIconPatch 加载失败："+String(e&&e.message||e)); }

/* stablePromotionPatch355 apps/tools/rule-repo/releases/3.5.5/stable_patch.js sha256:90d2bff9c3921828f0e6f26ca62ca38142ffa1d9ebda05a728cd6680c7981b04 */
try {
/* 我的规则仓库 v3.5.5 Stable - promoted from 3.5.5-rc3 */
(function(R){
var baseFallback=R.ruleRepoChannelFallback;
R.version='3.5.5';
R.build=389;
R.channel='stable';
R.releaseLabel='Single Workspace 13.2.3 · Stable · Icon Delivery 1.1 · Delivery Protocol 2.0';
R.baseStableVersion='3.5.5';
R.baseStableBuild=389;
R.targetVersion='3.5.5';
R.updatedAt='2026-08-23';
R.iconDeliveryVersion='1.1.0';
R.updateProtocolVersion='2.0.4';
R.workspaceSyncRefreshVersion='13.2.1';

/* Stable 永远不能继承 Test 持久状态命名空间。 */
R.cacheKey='hc_tk_local_repo_manifest_v3';
R.cacheTsKey='hc_tk_local_repo_manifest_v3_ts';
R.recentKey='hc_tk_local_repo_recent_v3';
R.favKey='hc_tk_local_repo_favs_v3';
R.installedKey='hc_tk_local_repo_installed_v3';
R.searchHistoryKey='hc_tk_local_repo_search_history_v3';
R.importHistoryKey='hc_tk_local_repo_import_history_v3';
R.statePrefix='hc_tk_local_repo_v3_';
R.isTestChannel=function(){return false;};

/* 动作故障恢复重新绑定 Stable Bootstrap，禁止串入 Test。 */
R.workspaceBootstrapUrl='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/bootstrap_v155.js';
R.workspaceBootstrapCache=155;

R.ruleRepoChannelFallback=function(){
 var data=baseFallback.call(this),list=data&&data.channels||[],icon='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg';
 var stable=null,test=null;
 for(var i=0;i<list.length;i++){if(String(list[i].channel||'')==='stable')stable=list[i];else if(String(list[i].channel||'')==='test')test=list[i];}
 if(!stable){stable={channel:'stable',label:'正式版',id:'rule-repo',name:'我的规则仓库',icon:icon};list.unshift(stable);}
 stable.version='3.5.5';stable.build=389;stable.displayVersion='Stable 3.5.5 · Build 389 · Shell 1.5.5';stable.path='apps/tools/rule-repo/rule_repo_remote_v355.txt';stable.mode='remote';stable.updatedAt='2026-08-23';stable.recommended=true;stable.desc='RC3 用户明确晋级 · 图标交付与云端发布协议强化正式版';stable.highlights=['程序卡/版本卡/底栏图标统一 CDN','同步后即时刷新','Remote Manager 2.0.4 元数据容错','原子发布基线'];stable.icon=icon;
 if(!test){test={channel:'test',label:'测试版',id:'rule-repo-test',name:'我的规则仓库·测试版',icon:icon};list.push(test);}
 test.version='3.5.5-test.1';test.baseVersion='3.5.5';test.targetVersion='3.5.5';test.build=390;test.displayVersion='Test 3.5.5-test.1 · Build 390 · Stable-aligned';test.path='apps/tools/rule-repo/rule_repo_test_v136.txt';test.mode='remote';test.updatedAt='2026-08-23';test.recommended=false;test.desc='Stable 3.5.5 同基线测试快照 · 下一轮开发干净起点';test.highlights=['业务/UI 与 Stable 3.5.5 对齐','Test 独立状态','Updater 2.0.4','Stable 回退链保留'];test.icon=icon;
 if(data){data.updatedAt='2026-08-23 22:30';data.channels=list;}
 return data;
};
if(typeof R.assertRuntimeContract==='function')R.assertRuntimeContract();
})(HikerRuleRepo);

} catch(e) { throw new Error("本地模块 stablePromotionPatch355 加载失败："+String(e&&e.message||e)); }

if(typeof HikerRuleRepo!=="object"||!HikerRuleRepo||String(HikerRuleRepo.version)!=="3.5.5"||HikerRuleRepo.build!==389)throw new Error("版本校验失败");
var __required=["home","categoryPage","searchPage","updatesPage","detailPage","channelPage","historyPage","settingsPage","aboutPage","syncManifest","manifest","items","findById","importRule","workspaceActionUrl","workspaceAction","workspaceChannelData","workspaceStaticActions","workspaceData","workspaceClient","workspaceHtml","workspacePage","workspaceCoreSpec","workspaceStaticAction","iconOf","uiIcon","uiIconState","iconCdn","channelMeta"],__missing=[];for(var __i=0;__i<__required.length;__i++)if(typeof HikerRuleRepo[__required[__i]]!=="function")__missing.push(__required[__i]);if(__missing.length)throw new Error("运行时契约缺失："+__missing.join(", "));
/* Initial catalog sha256:df74c9267794dc26fedc0e9ecfb019ea477ba01cf675b902932d931d74790553 */
(function tiankongLocalV6Patch(R, seedManifestJson, seedChannelsJson, catalogIndexUrls) {
  var origImportRule = R.importRule;
  var origHybridProgramData = R.hybridProgramData;
  var origWorkspaceStaticAction = R.workspaceStaticAction;
  if (typeof R._readManifestCache !== 'function' || typeof origImportRule !== 'function') {
    throw new Error('本地目录策略不兼容');
  }

  R.tiankongLocalVersion = 'V7';
  R.unifiedCatalogKey = 'hc_tk_local_repo_unified_catalog_v1';
  R.unifiedSyncErrKey = 'hc_tk_local_repo_unified_sync_err_v1';
  R.catalogIndexUrls = Array.isArray(catalogIndexUrls) ? catalogIndexUrls.slice() : [];
  R._mem = { catalog: null, items: null, favSet: null, installedMap: null };

  function resetMem() {
    R._mem = { catalog: null, items: null, favSet: null, installedMap: null };
  }
  R.resetRenderMem = resetMem;

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function canonical(x) {
    if (x === null || typeof x !== 'object') return JSON.stringify(x);
    if (Array.isArray(x)) return '[' + x.map(canonical).join(',') + ']';
    return '{' + Object.keys(x).sort().map(function (k) {
      return JSON.stringify(k) + ':' + canonical(x[k]);
    }).join(',') + '}';
  }

  function sameObj(a, b) {
    try {
      return !!a && !!b && canonical(JSON.parse(JSON.stringify(a))) === canonical(JSON.parse(JSON.stringify(b)));
    } catch (e) {
      return false;
    }
  }

  function uniqueById(items, id) {
    var found = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i] && String(items[i].id || '') === id) {
        if (found) return null;
        found = items[i];
      }
    }
    return found;
  }

  function fmtTime(ts) {
    var n = Number(ts || 0);
    if (!n || !isFinite(n)) return '';
    var d = new Date(n);
    function pad(v) { return v < 10 ? '0' + v : String(v); }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function shortText(s, maxLen) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (!maxLen || s.length <= maxLen) return s;
    return s.slice(0, maxLen - 1) + '…';
  }

  function catLabel(id, fallback) {
    var map = {
      video: '影视',
      comic: '漫画',
      novel: '小说',
      book: '小说',
      music: '音乐',
      tools: '工具',
      cloud: '网盘',
      aggregate: '聚合',
      other: '其他'
    };
    return map[String(id || '')] || String(fallback || id || '其他');
  }

  function readSeedBundle() {
    return {
      schema: 1,
      isSeed: true,
      channelsSynced: true,
      syncedAt: 0,
      source: '内置离线快照',
      manifest: JSON.parse(seedManifestJson),
      channels: JSON.parse(seedChannelsJson)
    };
  }

  function isValidChannelsMap(ch) {
    if (!ch || typeof ch !== 'object' || Array.isArray(ch)) return false;
    var keys = Object.keys(ch);
    for (var i = 0; i < keys.length; i++) {
      var v = ch[keys[i]];
      if (!v || !Array.isArray(v.channels)) return false;
    }
    return true;
  }

  R._readUnifiedCatalog = function () {
    if (this._mem && this._mem.catalog) return this._mem.catalog;
    var raw = '';
    try { raw = getItem(this.unifiedCatalogKey, ''); } catch (e) {}
    if (raw) {
      var parsed = this.safeJson(raw, null);
      if (parsed && parsed.manifest && Array.isArray(parsed.manifest.items) && isValidChannelsMap(parsed.channels)) {
        this._mem.catalog = parsed;
        return parsed;
      }
    }
    var legacy = null;
    try { legacy = this._readManifestCache(); } catch (e2) {}
    var seed = readSeedBundle();
    if (legacy && Array.isArray(legacy.items)) {
      var mergedChannels = {};
      for (var i = 0; i < legacy.items.length; i++) {
        var it = legacy.items[i];
        var cp = it && it.channelsPath ? String(it.channelsPath) : '';
        if (cp && seed.channels[cp]) {
          var origIt = uniqueById(seed.manifest.items || [], String(it.id || ''));
          if (origIt && sameObj(it, origIt)) mergedChannels[cp] = seed.channels[cp];
        }
      }
      var legacyBundle = {
        schema: 1,
        isSeed: false,
        channelsSynced: false,
        syncedAt: Number(getItem(this.cacheTsKey, '0') || 0),
        source: String(this.lastCloudSource ? this.lastCloudSource() : '旧缓存'),
        manifest: legacy,
        channels: mergedChannels
      };
      this._mem.catalog = legacyBundle;
      return legacyBundle;
    }
    this._mem.catalog = seed;
    return seed;
  };

  R._saveUnifiedCatalog = function (bundle) {
    var now = Number(bundle.syncedAt || Date.now());
    var toSave = {
      schema: 1,
      isSeed: false,
      channelsSynced: !!bundle.channelsSynced,
      syncedAt: now,
      source: String(bundle.source || '云端'),
      manifest: bundle.manifest,
      channels: bundle.channels || {}
    };
    setItem(this.unifiedCatalogKey, JSON.stringify(toSave));
    setItem(this.cacheKey, JSON.stringify(toSave.manifest));
    setItem(this.cacheTsKey, String(now));
    if (toSave.manifest && toSave.manifest.revision && this.manifestRevisionKey) {
      setItem(this.manifestRevisionKey, String(toSave.manifest.revision));
    }
    try { setItem(this.unifiedSyncErrKey, ''); } catch (e) {}
    resetMem();
    this._mem.catalog = toSave;
    return toSave;
  };

  R.catalogSyncMeta = function () {
    var bundle = this._readUnifiedCatalog();
    var lastErr = '';
    try { lastErr = String(getItem(this.unifiedSyncErrKey, '') || ''); } catch (e) {}
    var label = bundle.isSeed
      ? '内置离线快照 · 未手动同步'
      : ('已同步 ' + (fmtTime(bundle.syncedAt) || '刚刚') + (bundle.channelsSynced ? ' · 含版本目录' : ' · 仅主目录'));
    return {
      isSeed: !!bundle.isSeed,
      channelsSynced: !!bundle.channelsSynced,
      syncedAt: Number(bundle.syncedAt || 0),
      source: String(bundle.source || ''),
      lastError: lastErr,
      label: label
    };
  };

  R.manifest = function (force) {
    if (force) {
      var res = this.syncCatalog();
      if (res && res.manifest && Array.isArray(res.manifest.items)) return res.manifest;
    }
    return this._readUnifiedCatalog().manifest;
  };

  R.items = function (force) {
    if (!force && this._mem && this._mem.items) return this._mem.items;
    var self = this;
    var m = this.manifest(!!force);
    var list = (m && m.items || []).map(function (x, i) {
      return self.normalizeItem(x, i);
    });
    if (!force && this._mem) this._mem.items = list;
    return list;
  };

  R._fastFavSet = function () {
    if (this._mem && this._mem.favSet) return this._mem.favSet;
    var map = {};
    var ids = this.favIds();
    for (var i = 0; i < ids.length; i++) map[String(ids[i])] = true;
    if (this._mem) this._mem.favSet = map;
    return map;
  };

  R._fastInstalledMap = function () {
    if (this._mem && this._mem.installedMap) return this._mem.installedMap;
    var m = this.installedMap();
    if (this._mem) this._mem.installedMap = m;
    return m;
  };

  R.fastStatusMeta = function (item) {
    var group = String(item && item.entryType || '') === 'channel-group' || !!(item && item.raw && item.raw.channelsPath);
    if (group) return { label: '版本中心', color: '#1677FF' };
    var rec = this._fastInstalledMap()[String(item && item.id || '')];
    var localVer = rec && rec.version ? String(rec.version) : '';
    if (!localVer) return { label: '未安装', color: '#8A8F98' };
    if (this.versionCmp(item.version, localVer) > 0) return { label: '可更新', color: '#F59E0B' };
    return { label: '已记录', color: '#22A06B' };
  };

  R.channelMeta = function (parent) {
    var raw = parent && parent.raw || parent;
    var id = String(raw && raw.id || '');
    var p = String(raw && raw.channelsPath || '');
    if (!id || !p) return null;
    var bundle = this._readUnifiedCatalog();
    var current = bundle && bundle.manifest;
    var item = uniqueById(current && current.items || [], id);
    if (!item || !sameObj(raw, item)) return null;
    var value = bundle.channels && bundle.channels[p];
    return value && Array.isArray(value.channels) ? value : null;
  };

  R._fetchUnifiedIndexText = function () {
    var urls = this.catalogIndexUrls || [];
    var errs = [];
    for (var i = 0; i < urls.length; i++) {
      var u = String(urls[i] || '');
      if (!u) continue;
      try {
        var sep = u.indexOf('?') >= 0 ? '&' : '?';
        var t = this._fetchTextUrl(u + sep + 't=' + Date.now(), 'catalog-index.json', i === 0 ? '集中索引 Raw' : '集中索引 CDN');
        return { text: t, source: i === 0 ? '集中索引 Raw' : '集中索引 CDN' };
      } catch (e) {
        errs.push(String(e && e.message || e));
      }
    }
    throw new Error(errs.length ? errs.join('；') : '未配置集中索引地址');
  };

  R.syncCatalog = function () {
    var prev = this._readUnifiedCatalog();
    var now = Date.now();
    var unifiedErr = '';

    // 1. Primary: single-file unified catalog-index.json (manifest + all channels)
    if (this.catalogIndexUrls && this.catalogIndexUrls.length) {
      try {
        var fetched = this._fetchUnifiedIndexText();
        var parsed = JSON.parse(fetched.text);
        if (!parsed || !parsed.manifest || !Array.isArray(parsed.manifest.items) || !isValidChannelsMap(parsed.channels)) {
          throw new Error('集中索引格式无效');
        }
        for (var i = 0; i < parsed.manifest.items.length; i++) {
          var it = parsed.manifest.items[i];
          if (it && it.channelsPath) {
            var ch = parsed.channels[String(it.channelsPath)];
            if (!ch || !Array.isArray(ch.channels)) {
              throw new Error('集中索引缺少频道数据：' + it.channelsPath);
            }
          }
        }
        var saved = this._saveUnifiedCatalog({
          manifest: parsed.manifest,
          channels: parsed.channels,
          channelsSynced: true,
          syncedAt: now,
          source: fetched.source
        });
        return {
          ok: true,
          fresh: true,
          unified: true,
          usingCache: false,
          source: saved.source,
          syncedAt: saved.syncedAt,
          manifest: saved.manifest,
          channels: saved.channels
        };
      } catch (e1) {
        unifiedErr = String(e1 && e1.message || e1);
      }
    }

    // 2. Fallback: fetch manifest.json only, preserving unchanged channels
    try {
      var x = JSON.parse(this.apiText(this.manifestPath));
      if (!x || !Array.isArray(x.items)) throw new Error('manifest格式错误');
      var nextChannels = {};
      var prevItems = prev && prev.manifest && prev.manifest.items || [];
      var prevChannels = prev && prev.channels || {};
      for (var j = 0; j < x.items.length; j++) {
        var cur = x.items[j];
        var cp = cur && cur.channelsPath ? String(cur.channelsPath) : '';
        if (cp && prevChannels[cp]) {
          var oldMatch = uniqueById(prevItems, String(cur.id || ''));
          if (oldMatch && String(oldMatch.channelsPath || '') === cp) {
            nextChannels[cp] = prevChannels[cp];
          }
        }
      }
      var savedPartial = this._saveUnifiedCatalog({
        manifest: x,
        channels: nextChannels,
        channelsSynced: false,
        syncedAt: now,
        source: String(this.lastCloudSource ? this.lastCloudSource() : '主目录')
      });
      return {
        ok: true,
        fresh: true,
        unified: false,
        partial: true,
        usingCache: false,
        source: savedPartial.source,
        syncedAt: savedPartial.syncedAt,
        manifest: savedPartial.manifest,
        channels: savedPartial.channels
      };
    } catch (e2) {
      var errMsg = String(e2 && e2.message || e2);
      if (unifiedErr) errMsg = '集中索引失败（' + unifiedErr + '）；主目录失败（' + errMsg + '）';
      try { setItem(this.unifiedSyncErrKey, errMsg); } catch (se) {}
      return {
        ok: false,
        fresh: false,
        usingCache: true,
        manifest: prev.manifest,
        channels: prev.channels,
        error: errMsg
      };
    }
  };

  R.syncManifest = function () {
    return this.syncCatalog();
  };

  R.refreshChannel = function (itemOrId) {
    var item = typeof itemOrId === 'string' ? this.findById(itemOrId, false) : itemOrId;
    var raw = item && item.raw || item;
    var p = String(raw && raw.channelsPath || '');
    if (!p) return { ok: false, error: '该规则不是多版本频道组' };
    try {
      var meta = JSON.parse(this.apiText(p));
      if (!meta || !Array.isArray(meta.channels)) throw new Error('频道数据格式错误');
      var bundle = this._readUnifiedCatalog();
      var nextChannels = JSON.parse(JSON.stringify(bundle.channels || {}));
      nextChannels[p] = meta;
      this._saveUnifiedCatalog({
        manifest: bundle.manifest,
        channels: nextChannels,
        channelsSynced: bundle.channelsSynced,
        syncedAt: bundle.syncedAt || Date.now(),
        source: bundle.source || '按需刷新频道'
      });
      return { ok: true, meta: meta };
    } catch (e) {
      return { ok: false, error: String(e && e.message || e) };
    }
  };

  R.clearCatalogCacheOnly = function () {
    try { clearItem(this.unifiedCatalogKey); } catch (e) {}
    try { clearItem(this.unifiedSyncErrKey); } catch (e2) {}
    try { this.clearManifestCache(); } catch (e3) {}
    resetMem();
  };

  R.hybridProgramData = function (item, index) {
    var data = origHybridProgramData.call(this, item, index);
    var syncMeta = this.catalogSyncMeta();
    if (data.channel) {
      var notice = !data.channels.length
        ? '版本详情未刷新，请进入详情页刷新版本列表'
        : (syncMeta.isSeed ? '内置离线快照，未手动同步' : (syncMeta.channelsSynced ? '目录与版本已统一同步' : '主目录已同步，版本列表来自旧缓存'));
      data.desc = notice + ' · ' + data.desc;
      data.summary = notice + ' · ' + data.summary;
    }
    return data;
  };

  R.importRule = function (raw) {
    var x;
    try {
      x = typeof raw === 'string' ? JSON.parse(raw) : raw;
      x = x && x.raw ? x.raw : x;
    } catch (e) {
      return 'toast://导入信息无效';
    }
    var manifest = this.manifest(false);
    var items = manifest && manifest.items || [];
    var allowed = false;
    for (var i = 0; i < items.length && !allowed; i++) {
      var item = items[i];
      if (!item) continue;
      if (!item.channelsPath && sameObj(x, item)) {
        allowed = true;
        break;
      }
      if (item.channelsPath) {
        var normalized = this.normalizeItem(item, i);
        var meta = this.channelMeta(normalized);
        var list = meta && meta.channels || [];
        for (var j = 0; j < list.length; j++) {
          if (sameObj(x, this.channelInstallRaw(normalized, list[j]))) {
            allowed = true;
            break;
          }
        }
      }
    }
    if (!allowed) return 'toast://目录已变化或版本详情未同步，请刷新后再导入';
    return origImportRule.call(this, raw);
  };

  // Context-free lazyRule actions (no closures, no new Function; core loader substituted at build time)
  function syncActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.syncCatalog !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    var loading = false;
    try {
      showLoading('正在同步目录与版本…');
      loading = true;
      var x = r.syncCatalog();
      if (r.clearPresenceCache) r.clearPresenceCache();
      hideLoading();
      loading = false;
      if (!x || !x.ok) return 'toast://同步失败，已保留旧缓存：' + String(x && x.error || '网络异常');
      try { refreshPage(false); } catch (re) {}
      if (x.unified) return 'toast://目录与版本已同步（' + String(x.source || '集中索引') + '）';
      return 'toast://主目录已同步（版本详情可按需刷新）';
    } catch (e) {
      if (loading) try { hideLoading(); } catch (he) {}
      return 'toast://同步异常：' + String(e && e.message || e);
    }
  }
  function importActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.importRule !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    return r.importRule(a);
  }
  function openActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.findById !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    var x = r.findById(a, false);
    return x ? r.openRule(x) : 'toast://规则不存在';
  }
  function refreshChannelActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.refreshChannel !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    showLoading('正在刷新版本…');
    var res = r.refreshChannel(a);
    hideLoading();
    if (!res || !res.ok) return 'toast://刷新失败，保留旧数据：' + String(res && res.error || '网络异常');
    try { refreshPage(false); } catch (re) {}
    return 'toast://版本列表已更新';
  }
  function toggleFavActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.toggleFav !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    var x = r.findById(a, false);
    if (!x) return 'toast://规则不存在';
    var on = r.toggleFav(x);
    try { refreshPage(false); } catch (re) {}
    return 'toast://' + (on ? '已收藏' : '已取消收藏');
  }
  function removeInstalledActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.removeInstalled !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    r.removeInstalled(a);
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清除本地版本记录';
  }
  function clearSearchActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.clearSearchHistory !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    r.clearSearchHistory();
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清空搜索历史';
  }
  function clearHistoryActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.clearImportHistory !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    r.clearImportHistory();
    r.clearRecent();
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清空历史记录';
  }
  function clearCacheActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.clearCatalogCacheOnly !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    r.clearCatalogCacheOnly();
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清理目录缓存（用户数据与本地程序未受影响）';
  }
  function toggleProbeActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore'); } catch (e1) {}
    if (!r || typeof r.setSetting !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/规则仓库本地实验版/main.js")); }
    var cur = r.installProbeEnabled && r.installProbeEnabled();
    r.setSetting('install_probe', cur ? '0' : '1');
    try { refreshPage(false); } catch (re) {}
    return 'toast://已' + (cur ? '关闭' : '开启') + '按需安装探测';
  }

  R.workspaceStaticAction = function (kind) {
    if (String(kind || '') !== 'sync') return origWorkspaceStaticAction.call(this, kind);
    return $('#noLoading#').lazyRule(syncActionFn);
  };

  // ---- Native App Store UI Helpers ----

  function buildDynamicCategories(items) {
    var order = ['video', 'comic', 'novel', 'book', 'music', 'tools', 'cloud', 'aggregate', 'other'];
    var counts = {};
    for (var i = 0; i < items.length; i++) {
      var c = String(items[i].category || 'other');
      counts[c] = (counts[c] || 0) + 1;
    }
    var out = [{ id: 'all', label: '全部', count: items.length }];
    var used = {};
    for (var j = 0; j < order.length; j++) {
      var key = order[j];
      if (counts[key] > 0) {
        out.push({ id: key, label: catLabel(key), count: counts[key] });
        used[key] = true;
      }
    }
    var extraKeys = Object.keys(counts);
    for (var k = 0; k < extraKeys.length; k++) {
      var ek = extraKeys[k];
      if (!used[ek] && counts[ek] > 0) {
        out.push({ id: ek, label: catLabel(ek), count: counts[ek] });
      }
    }
    return out;
  }

  function storeCardRows(self, item, useLivePresence) {
    var group = String(item.entryType || '') === 'channel-group' || !!(item.raw && item.raw.channelsPath);
    var st;
    if (useLivePresence && !group) {
      st = self.nativeStatusMeta(item);
    } else {
      st = self.fastStatusMeta(item);
    }
    var fav = !!self._fastFavSet()[String(item.id || '')];
    var ver = self.nativeVersionText ? self.nativeVersionText(item) : String(item.version || '--');
    var titleText = String(item.name || '未命名') + (fav ? ' ★' : '');
    // Hiker 8.83 avatar is single-line: left=title, right=desc. Keep desc strictly short (<=4 chars) so it never overlaps title/icon!
    var badgeHtml = '<font color="' + st.color + '"><b>' + escHtml(st.label) + '</b></font>';

    var detailUrl = 'hiker://page/ruleRepoDetail?rule=&simple=true&id=' + encodeURIComponent(String(item.id || ''));
    var extra = {
      lineVisible: false,
      pageTitle: String(item.name || '规则详情'),
      hc_repo_item_id: String(item.id || ''),
      id: 'tk-store-card-' + String(item.id || '')
    };

    var longClick = [
      {
        title: fav ? '取消收藏' : '收藏',
        js: $.toString(function (id) {
          var r = $.require('hiker://page/ruleRepoCore');
          var x = r.findById(id, false);
          if (!x) return 'toast://规则不存在';
          var on = r.toggleFav(x);
          refreshPage(false);
          return 'toast://' + (on ? '已收藏' : '已取消收藏');
        }, item.id)
      }
    ];
    if (!group) {
      longClick.unshift({
        title: st.label === '可更新' ? '更新规则' : '导入 / 覆盖',
        js: $.toString(function (raw) {
          return $.require('hiker://page/ruleRepoCore').importRule(raw);
        }, JSON.stringify(item.raw))
      });
      longClick.unshift({
        title: '打开规则',
        js: $.toString(function (id) {
          var r = $.require('hiker://page/ruleRepoCore');
          var x = r.findById(id, false);
          return x ? r.openRule(x) : 'toast://规则不存在';
        }, item.id)
      });
    }
    extra.longClick = longClick;

    var catText = catLabel(item.category, item.categoryName);
    var subText = item.subCategory && item.subCategory !== catText ? (' · ' + item.subCategory) : '';
    var brief = shortText(item.desc || '', 26);
    var metaLine = '<font color="#1677FF">' + escHtml(catText) + '</font>'
      + '<font color="#8A8F98">' + escHtml(subText) + ' · v' + escHtml(ver) + '</font>'
      + (brief ? '<br><font color="#667085">' + escHtml(brief) + '</font>' : '');

    return [
      {
        title: titleText,
        desc: badgeHtml,
        img: self.iconOf(item),
        pic_url: self.iconOf(item),
        url: detailUrl,
        col_type: 'avatar',
        extra: extra
      },
      {
        title: metaLine,
        col_type: 'rich_text',
        url: detailUrl,
        extra: {
          textSize: 12,
          lineSpacing: 2,
          lineVisible: true,
          pageTitle: String(item.name || '规则详情'),
          hc_repo_item_id: String(item.id || '')
        }
      }
    ];
  }

  function pushStoreCard(d, self, item, useLivePresence) {
    var pair = storeCardRows(self, item, useLivePresence);
    d.push(pair[0]);
    d.push(pair[1]);
  }

  // ---- Page 1: Fast Native App Store Homepage ----
  R.home = function () {
    resetMem();
    setPageTitle('规则仓库');
    var items = this.items(false);
    var d = [];

    // 1. Search bar
    d.push({
      title: '搜索',
      desc: '搜索规则名称、分类或关键词',
      col_type: 'input',
      url: $.toString(function () {
        var kw = String(input || '').trim();
        return 'hiker://page/ruleRepoSearch?rule=&simple=true&kw=' + encodeURIComponent(kw);
      }),
      extra: {
        titleVisible: true,
        defaultValue: ''
      }
    });

    // 2. Compact 4-item management shortcuts (<=3 Chinese chars so text_4 never truncates)
    d.push({
      title: '同步',
      col_type: 'text_4',
      url: this.workspaceStaticAction('sync'),
      extra: { lineVisible: false }
    });
    d.push({
      title: '已安装',
      col_type: 'text_4',
      url: 'hiker://page/ruleRepoCategory?rule=&simple=true&view=installed',
      extra: { lineVisible: false, pageTitle: '已安装规则' }
    });
    d.push({
      title: '更新',
      col_type: 'text_4',
      url: 'hiker://page/ruleRepoUpdates?rule=&simple=true',
      extra: { lineVisible: false, pageTitle: '更新与版本中心' }
    });
    d.push({
      title: '管理',
      col_type: 'text_4',
      url: 'hiker://page/ruleRepoSettings?rule=&simple=true',
      extra: { lineVisible: false, pageTitle: '管理与设置' }
    });

    // 3. Dynamic non-empty category tabs (scroll_button is plain text in Hiker 8.83 — never put HTML tags!)
    var activeCat = String(getMyVar('hc_tk_home_cat', 'all') || 'all');
    var cats = buildDynamicCategories(items);
    var favCount = Object.keys(this._fastFavSet()).length;
    if (favCount > 0) {
      cats.push({ id: 'favorites', label: '★ 收藏', count: favCount });
    }
    var validCat = false;
    for (var ci = 0; ci < cats.length; ci++) {
      if (cats[ci].id === activeCat) { validCat = true; break; }
    }
    if (!validCat) activeCat = 'all';

    for (var cj = 0; cj < cats.length; cj++) {
      var c = cats[cj];
      var isOn = c.id === activeCat;
      d.push({
        title: (isOn ? '● ' : '') + c.label + ' ' + c.count,
        col_type: 'scroll_button',
        url: $('#noLoading#').lazyRule(function (catId) {
          putMyVar('hc_tk_home_cat', catId);
          refreshPage(false);
          return 'hiker://empty';
        }, c.id),
        extra: { lineVisible: false }
      });
    }

    // 4. Filter items for active tab
    var favSet = this._fastFavSet();
    var filtered = [];
    for (var fi = 0; fi < items.length; fi++) {
      var it = items[fi];
      if (activeCat === 'all') filtered.push(it);
      else if (activeCat === 'favorites') { if (favSet[String(it.id || '')]) filtered.push(it); }
      else if (String(it.category || 'other') === activeCat) filtered.push(it);
    }

    // 5. Status bar (offline-ready + cache freshness)
    var syncMeta = this.catalogSyncMeta();
    var statusText = '<small><font color="#5B6472">共 ' + filtered.length + ' 个规则 · 离线可用 · ' + escHtml(syncMeta.label) + '</font></small>';
    if (syncMeta.lastError) {
      statusText += '<br><small><font color="#D97706">上次同步失败（已保留旧数据）：' + escHtml(shortText(syncMeta.lastError, 48)) + '</font></small>';
    }
    d.push({
      title: statusText,
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { textSize: 12, lineVisible: true }
    });

    // 6. Store rule list
    if (!filtered.length) {
      d.push({
        title: '当前分类暂无规则',
        desc: '点击上方「同步」或切换其他分类',
        col_type: 'text_center_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    } else {
      for (var ri = 0; ri < filtered.length; ri++) {
        pushStoreCard(d, this, filtered[ri], false);
      }
    }

    setResult(d);
  };

  // ---- Page 2: Detail & Inline Version Center ----
  R.detailPage = function () {
    resetMem();
    var params = typeof MY_PARAMS === 'object' && MY_PARAMS ? MY_PARAMS : {};
    var id = String(params.hc_repo_item_id || getParam('id') || '');
    var item = this.findById(id, false);
    if (!item) {
      setPageTitle('规则详情');
      setResult([{
        title: '未找到该规则',
        desc: '目录可能已更新，请返回首页重新同步。',
        col_type: 'text_center_1',
        url: 'hiker://empty'
      }]);
      return;
    }

    setPageTitle(item.name || '规则详情');
    var d = [];
    var group = String(item.entryType || '') === 'channel-group' || !!(item.raw && item.raw.channelsPath);
    var fav = this.isFav(item);
    var syncMeta = this.catalogSyncMeta();

    // Hero (keep desc short so title never truncates on single-line avatar)
    var heroVer = this.nativeVersionText ? this.nativeVersionText(item) : String(item.version || '--');
    d.push({
      title: String(item.name || '未命名') + (fav ? ' ★' : ''),
      desc: '<font color="#1677FF">v' + escHtml(heroVer) + '</font>',
      img: this.iconOf(item),
      pic_url: this.iconOf(item),
      col_type: 'avatar',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });

    if (item.desc) {
      d.push({
        title: '<font color="#475467">' + escHtml(item.desc) + '</font>',
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { textSize: 13, lineSpacing: 3, lineVisible: false }
      });
    }

    // Primary actions
    if (!group) {
      var st = this.nativeStatusMeta(item);
      d.push({
        title: st.label === '可更新' ? '更新到最新版' : '导入 / 安装',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(importActionFn, JSON.stringify(item.raw)),
        extra: { lineVisible: false }
      });
      d.push({
        title: '打开规则',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(openActionFn, item.id),
        extra: { lineVisible: false }
      });
    } else {
      d.push({
        title: '刷新版本列表',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(refreshChannelActionFn, item.id),
        extra: { lineVisible: false }
      });
      d.push({
        title: fav ? '取消收藏' : '加入收藏',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(toggleFavActionFn, item.id),
        extra: { lineVisible: false }
      });
    }

    // Secondary action row for non-group
    if (!group) {
      d.push({
        title: fav ? '取消收藏' : '加入收藏',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(toggleFavActionFn, item.id),
        extra: { lineVisible: false }
      });
      d.push({
        title: '清除版本记录',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(removeInstalledActionFn, item.id),
        extra: { lineVisible: false }
      });
    }

    // Metadata summary
    var localVer = this.installedVersion(item) || '未记录';
    var infoLines = [
      '分类：' + catLabel(item.category, item.categoryName) + (item.subCategory ? ' / ' + item.subCategory : ''),
      '模式：' + (item.mode === 'remote' ? '远程规则' : '本地规则'),
      '本地记录版本：' + localVer,
      '目录状态：' + syncMeta.label
    ];
    d.push({
      title: '<small><font color="#666666">' + escHtml(infoLines.join('\n')).replace(/\n/g, '<br>') + '</font></small>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: true }
    });

    // Version Center for channel-group rules
    if (group) {
      var meta = this.channelMeta(item);
      var channels = meta && Array.isArray(meta.channels) ? meta.channels : [];
      d.push({
        title: '<b>版本中心（共 ' + channels.length + ' 个可用版本）</b>',
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
      if (!channels.length) {
        d.push({
          title: '暂无可用版本数据',
          desc: '请点击上方「刷新版本列表」获取最新版本信息',
          col_type: 'text_center_1',
          url: 'hiker://empty'
        });
      } else {
        for (var ci = 0; ci < channels.length; ci++) {
          var ch = channels[ci];
          var chRaw = this.channelInstallRaw(item, ch);
          var chTag = ch.channel === 'stable' ? '正式版' : (ch.channel === 'test' ? '测试版' : (ch.channel === 'local' ? '本地版' : String(ch.label || ch.channel || '版本')));
          var chTitle = chTag + ' · ' + String(ch.displayVersion || ch.version || '--');
          var chDesc = (ch.updatedAt ? ch.updatedAt + ' · ' : '') + shortText(ch.desc || '', 60);
          if (Array.isArray(ch.highlights) && ch.highlights.length) {
            chDesc += '\n亮点：' + ch.highlights.slice(0, 3).join(' / ');
          }
          d.push({
            title: chTitle,
            desc: chDesc,
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(importActionFn, JSON.stringify(chRaw)),
            extra: { lineVisible: true }
          });
        }
      }
    }

    setResult(d);
  };

  R.channelPage = function (parent) {
    if (parent && parent.id) {
      if (typeof MY_PARAMS === 'object' && MY_PARAMS) MY_PARAMS.hc_repo_item_id = String(parent.id);
    }
    return this.detailPage();
  };

  // ---- Page 3: Native Search Page ----
  R.searchPage = function () {
    resetMem();
    setPageTitle('搜索规则');
    var kw = String(getParam('kw') || getMyVar('hc_tk_search_kw', '') || '').trim();
    if (kw) {
      try { this.recordSearch(kw); } catch (e) {}
    }
    var d = [];

    d.push({
      title: '搜索',
      desc: '输入规则名称、分类、标签或简介关键词',
      col_type: 'input',
      url: $.toString(function () {
        putMyVar('hc_tk_search_kw', String(input || '').trim());
        refreshPage(false);
        return 'hiker://empty';
      }),
      extra: {
        defaultValue: kw,
        titleVisible: true
      }
    });

    if (!kw) {
      var hist = this.searchHistory();
      if (hist.length) {
        d.push({
          title: '<b>最近搜索</b>',
          col_type: 'rich_text',
          url: 'hiker://empty',
          extra: { lineVisible: false }
        });
        for (var hi = 0; hi < hist.length; hi++) {
          d.push({
            title: hist[hi],
            col_type: 'flex_button',
            url: $('#noLoading#').lazyRule(function (k) {
              putMyVar('hc_tk_search_kw', k);
              refreshPage(false);
              return 'hiker://empty';
            }, hist[hi])
          });
        }
        d.push({
          title: '清空搜索历史',
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(clearSearchActionFn)
        });
      } else {
        d.push({
          title: '输入关键词开始搜索',
          desc: '离线可直接搜索全部已缓存规则',
          col_type: 'text_center_1',
          url: 'hiker://empty'
        });
      }
      setResult(d);
      return;
    }

    var q = kw.toLowerCase();
    var all = this.items(false);
    var matched = [];
    for (var i = 0; i < all.length; i++) {
      var x = all[i];
      var hay = [x.name, x.id, x.desc, x.categoryName, catLabel(x.category), x.subCategory].concat(x.tags || []).join(' ').toLowerCase();
      if (hay.indexOf(q) >= 0) matched.push(x);
    }

    d.push({
      title: '<small><font color="#5B6472">关键词「' + escHtml(kw) + '」找到 ' + matched.length + ' 个结果</font></small>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });

    if (!matched.length) {
      d.push({
        title: '未找到匹配规则',
        desc: '换个关键词试试，或返回首页同步最新目录',
        col_type: 'text_center_1',
        url: 'hiker://empty'
      });
    } else {
      for (var mi = 0; mi < matched.length; mi++) {
        pushStoreCard(d, this, matched[mi], false);
      }
    }
    setResult(d);
  };

  // ---- Page 4: Installed / Favorites / Category View ----
  R.categoryPage = function () {
    resetMem();
    var view = String(getParam('view') || 'installed');
    var all = this.items(false);
    var d = [];

    if (view === 'favorites') {
      setPageTitle('我的收藏');
      var favSet = this._fastFavSet();
      var favs = all.filter(function (x) { return !!favSet[String(x.id || '')]; });
      if (!favs.length) {
        d.push({ title: '暂无收藏规则', desc: '在规则详情页点击「加入收藏」或长按首页卡片即可收藏', col_type: 'text_center_1', url: 'hiker://empty' });
      } else {
        for (var fi = 0; fi < favs.length; fi++) pushStoreCard(d, this, favs[fi], false);
      }
      setResult(d);
      return;
    }

    // Default: Installed rules (on-demand host presence probe happens HERE, not on homepage!)
    setPageTitle('已安装规则');
    this.clearPresenceCache && this.clearPresenceCache();
    var installed = [];
    for (var i = 0; i < all.length; i++) {
      var x = all[i];
      if (this.actualInstalled ? this.actualInstalled(x) : !!this.installedVersion(x)) {
        installed.push(x);
      }
    }
    d.push({
      title: '<small><font color="#5B6472">已检测到 ' + installed.length + ' 个已安装或有记录的规则（按需探测，不影响首页速度）</font></small>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    if (!installed.length) {
      d.push({ title: '暂未检测到已安装规则', desc: '从首页或版本中心导入规则后会显示在这里', col_type: 'text_center_1', url: 'hiker://empty' });
    } else {
      for (var ii = 0; ii < installed.length; ii++) pushStoreCard(d, this, installed[ii], true);
    }
    setResult(d);
  };

  // ---- Page 5: Updates & Version Centers ----
  R.updatesPage = function () {
    resetMem();
    setPageTitle('更新与版本中心');
    var all = this.items(false);
    var syncMeta = this.catalogSyncMeta();
    var d = [];

    d.push({
      title: '立即同步目录与全部版本',
      desc: syncMeta.label + (syncMeta.lastError ? ' · 上次失败：' + shortText(syncMeta.lastError, 32) : ''),
      col_type: 'text_1',
      url: this.workspaceStaticAction('sync'),
      extra: { lineVisible: true }
    });

    var updatable = [];
    var groups = [];
    for (var i = 0; i < all.length; i++) {
      var x = all[i];
      var isGroup = String(x.entryType || '') === 'channel-group' || !!(x.raw && x.raw.channelsPath);
      if (isGroup) groups.push(x);
      else if (this.fastStatusMeta(x).label === '可更新') updatable.push(x);
    }

    d.push({
      title: '<b>可更新规则（' + updatable.length + '）</b>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    if (!updatable.length) {
      d.push({
        title: '当前已记录规则均无待更新项',
        desc: '点击上方按钮可联网检查最新集中索引',
        col_type: 'text_center_1',
        url: 'hiker://empty'
      });
    } else {
      for (var ui = 0; ui < updatable.length; ui++) pushStoreCard(d, this, updatable[ui], false);
    }

    d.push({
      title: '<b>多版本规则（版本中心 · ' + groups.length + '）</b>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    for (var gi = 0; gi < groups.length; gi++) {
      pushStoreCard(d, this, groups[gi], false);
    }

    setResult(d);
  };

  // ---- Page 6: History ----
  R.historyPage = function () {
    resetMem();
    setPageTitle('安装与使用历史');
    var d = [];
    var imports = this.importHistory();
    var recents = this.readList(this.recentKey);

    d.push({
      title: '<b>最近导入（' + imports.length + '）</b>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    if (!imports.length) {
      d.push({ title: '暂无导入记录', col_type: 'text_center_1', url: 'hiker://empty' });
    } else {
      for (var i = 0; i < Math.min(imports.length, 20); i++) {
        var x = imports[i];
        d.push({
          title: String(x.name || x.id || '未命名') + (x.version ? ' · ' + x.version : ''),
          desc: fmtTime(x.time) || '已记录',
          col_type: 'text_1',
          url: 'hiker://page/ruleRepoDetail?rule=&simple=true&id=' + encodeURIComponent(String(x.id || ''))
        });
      }
    }

    d.push({
      title: '<b>最近访问（' + recents.length + '）</b>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    if (!recents.length) {
      d.push({ title: '暂无访问记录', col_type: 'text_center_1', url: 'hiker://empty' });
    } else {
      for (var j = 0; j < Math.min(recents.length, 20); j++) {
        var rItem = recents[j];
        d.push({
          title: String(rItem.name || rItem.id || '未命名'),
          desc: fmtTime(rItem.time) || '最近查看',
          col_type: 'text_1',
          url: 'hiker://page/ruleRepoDetail?rule=&simple=true&id=' + encodeURIComponent(String(rItem.id || ''))
        });
      }
    }

    if (imports.length || recents.length) {
      d.push({
        title: '清空历史记录',
        desc: '仅清除导入与访问历史，不影响收藏和本地程序',
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(clearHistoryActionFn)
      });
    }
    setResult(d);
  };

  // ---- Page 7: Settings & Management Hub ----
  R.settingsPage = function () {
    resetMem();
    setPageTitle('管理与设置');
    var syncMeta = this.catalogSyncMeta();
    var probeOn = this.installProbeEnabled ? this.installProbeEnabled() : true;
    var d = [];

    d.push({
      title: '<b>常用管理</b>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    d.push({
      title: '我的收藏',
      desc: '查看已收藏的规则（' + this.favIds().length + ' 项）',
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoCategory?rule=&simple=true&view=favorites',
      extra: { pageTitle: '我的收藏' }
    });
    d.push({
      title: '安装与使用历史',
      desc: '查看最近导入和打开记录',
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoHistory?rule=&simple=true',
      extra: { pageTitle: '安装与使用历史' }
    });
    d.push({
      title: '同步规则目录与版本',
      desc: syncMeta.label,
      col_type: 'text_1',
      url: this.workspaceStaticAction('sync')
    });

    d.push({
      title: '<b>本地程序与缓存</b>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    d.push({
      title: '本地文件修复与更新',
      desc: '重新安装、升级或修复 hiker://files/tiankong/规则仓库本地实验版/main.js（不删用户数据）',
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoUpdate?rule=&simple=true',
      extra: { pageTitle: '本地安装与更新' }
    });
    d.push({
      title: '清理目录缓存',
      desc: '仅清理远程同步的目录缓存并恢复内置快照；绝不删除本地程序、收藏与历史',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(clearCacheActionFn)
    });
    d.push({
      title: '已安装状态探测：' + (probeOn ? '已开启' : '已关闭'),
      desc: '仅在「已安装」和「详情」页按需探测，首页不执行逐项探测',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(toggleProbeActionFn)
    });
    d.push({
      title: '关于本地实验版 V7',
      desc: '查看本地路径、版本、离线机制与同步状态',
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoAbout?rule=&simple=true',
      extra: { pageTitle: '关于规则仓库' }
    });

    setResult(d);
  };

  // ---- Page 8: About ----
  R.aboutPage = function () {
    resetMem();
    setPageTitle('关于规则仓库');
    var syncMeta = this.catalogSyncMeta();
    var d = [
      {
        title: 'Tiankong 规则仓库 · 本地实验版 V7',
        desc: '基于 Stable 3.5.5 (Build 389) 内核 · 原生应用商店 UI · 统一目录与版本同步',
        col_type: 'long_text',
        url: 'hiker://empty'
      },
      {
        title: '本地运行路径',
        desc: 'hiker://files/tiankong/规则仓库本地实验版/main.js\n正常打开首页零网络请求，断网可浏览已缓存目录与版本中心。',
        col_type: 'long_text',
        url: 'hiker://empty'
      },
      {
        title: '当前目录同步状态',
        desc: syncMeta.label + (syncMeta.source ? '\n来源：' + syncMeta.source : '') + (syncMeta.lastError ? '\n最近失败：' + syncMeta.lastError : ''),
        col_type: 'long_text',
        url: 'hiker://empty'
      },
      {
        title: '覆盖升级机制说明',
        desc: '原版海阔视界导入新规则时不会触发自动回调。重新导入新版口令后，首次打开将自动比对本地程序与目标版本，引导一键备份升级并保留全部用户数据。',
        col_type: 'long_text',
        url: 'hiker://empty'
      }
    ];
    setResult(d);
  };
})(HikerRuleRepo,"{\"schema\":8,\"revision\":\"202609152300\",\"name\":\"天空的海阔云仓库\",\"updated\":\"2026-09-15 23:00\",\"taxonomy\":{\"categories\":[{\"id\":\"tools\",\"name\":\"工具\"},{\"id\":\"video\",\"name\":\"视频\"},{\"id\":\"comic\",\"name\":\"漫画\"},{\"id\":\"cloud\",\"name\":\"网盘\"},{\"id\":\"aggregate\",\"name\":\"聚合\"}],\"tagOrder\":[\"远程\",\"测试\",\"本地\",\"搜索\",\"收藏\",\"评论\",\"漫画\",\"多画质\",\"短剧\",\"演员\",\"标签\",\"管理\",\"版本\",\"界面\"]},\"items\":[{\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"version\":\"Stable 3.5.5 / Test 3.5.6-rc25\",\"desc\":\"Stable 3.5.5 / Build389 继续冻结。Test RC25 / Build415 保留已实机通过的轻同步、本地统一版本目录与本地图标包；普通远程规则导入改由海阔原生 home_rule_url 立即接管，避免规则仓库在 lazyRule 内 Raw/API 串行下载导致整页卡死。\",\"path\":\"apps/tools/rule-repo/rule_repo_remote_v355.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/tools/rule-repo/channels.json\",\"category\":\"tools\",\"categoryName\":\"工具\",\"subCategory\":\"仓库管理\",\"tags\":[\"远程\",\"测试\",\"管理\",\"搜索\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":0,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"id\":\"rule-repo-test-upgrade\",\"name\":\"规则仓库 RC25 升级\",\"version\":\"Test 3.5.6-rc25 · Build415\",\"desc\":\"从 RC24 覆盖升级到 RC25。RC25 专门修复导入普通小程序时前台长时间阻塞；升级后导入动作交给海阔原生远程导入器。\",\"path\":\"apps/tools/rule-repo/rule_repo_test_v162.txt\",\"entryType\":\"single\",\"category\":\"tools\",\"categoryName\":\"工具\",\"subCategory\":\"仓库管理\",\"tags\":[\"远程\",\"测试\",\"管理\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":0.1,\"featured\":false,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"version\":\"Stable 1.9.0 / Test 1.9.1-test.3 / Local 1.8.2\",\"desc\":\"Test 1.9.1-test.3 / Build19103 已获用户实机确认正常。测试版采用 Local Module Manager 2.2.0 + require(file://) 的 Local-First 运行链；Stable 1.9.0 和纯本地 1.8.2 保持不变。\",\"path\":\"apps/video/huangdou/huangdou_remote_v2.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huangdou/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短剧\",\"tags\":[\"远程\",\"测试\",\"本地\",\"短剧\",\"专题\",\"搜索\",\"收藏\",\"历史\",\"界面\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":10,\"featured\":true,\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"},{\"id\":\"mdai\",\"name\":\"麻豆AI\",\"version\":\"Stable 2.8.0 / Test 2.9.0-test.2 / Local 2.6.3\",\"desc\":\"Test 2.9.0-test.2 / Build29002 按开发指南 2.12 从 Stable 2.8.0 重建显式 Core/Community/UI/Page 模块：发现 Feed + 片库 Catalog、视频/帖子只读评论、详情简介/评论同页 Tab、搜索状态机；Test2 已修复短剧详情选集 sel/count/rk 作用域回归。Stable 2.8.0 与 Local 2.6.3 保持不变。\",\"path\":\"apps/video/mdai/mdai_remote_v2.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/mdai/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"本地\",\"视频\",\"短剧\",\"评论\",\"收藏\",\"界面\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-27\",\"sort\":20,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/mdai_official.png\"},{\"id\":\"madou\",\"name\":\"麻豆传媒\",\"version\":\"Stable 0.1.0 / Test 0.1.0-test.13\",\"desc\":\"Stable 0.1.0 / Build10114 由 Test13 晋级；保留标签、相关推荐、详情缓存、收藏历史及已验证播放链。\",\"path\":\"apps/video/madou/madou_remote_stable_v1_b10114.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/madou/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":25,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg?v=2026082401\"},{\"id\":\"hanime1\",\"name\":\"Hanime1\",\"version\":\"Stable 2.0.1 / Test 2.0.0-test.40\",\"desc\":\"Stable 2.0.1 / Build20040 已阶段性晋级；搜索链恢复，账号、片单、头像、更多回复和整体 UI 继续在 Test 迭代。\",\"path\":\"apps/video/hanime1/hanime1_remote_stable_v6_b20040.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/hanime1/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"动漫漫画\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"多画质\",\"收藏\",\"评论\",\"演员\",\"标签\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-22\",\"sort\":30,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"},{\"id\":\"acfun\",\"name\":\"ACFun\",\"version\":\"Stable 0.4.9 / Test 1.0.0-alpha11 / Web 1.2.0-web3\",\"desc\":\"正式版、原生协议研究 Test 与网页兜底 Web 三线并存；Web3 保留海阔原生首页/分类/搜索/详情与 APP 风格 Flutter H5 终端。\",\"path\":\"apps/video/acfun/acfun_remote_v5.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/acfun/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"评论\",\"收藏\",\"标签\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":40,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"id\":\"acfun-web\",\"name\":\"ACFun·网页版\",\"version\":\"Web 1.2.0-web3 · Build 11003\",\"desc\":\"ACFun 网页兜底 Web3；主界面为海阔原生 UI，最终视频/漫画终端使用 APP 风格 Flutter H5。\",\"path\":\"apps/video/acfun/acfun_remote_web_v120.txt\",\"entryType\":\"single\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"视频\",\"漫画\",\"搜索\",\"收藏\",\"评论\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":41,\"featured\":false,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"version\":\"Test 0.1.0-test.20\",\"desc\":\"Test20 补齐排行榜、创作者、小说、有声、社区与漫画阅读链，保留已验证的封面与免费长视频/试看链。\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_remote_test_v20_b10120.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tangtoutiao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"评论\",\"漫画\",\"多画质\",\"分类\",\"小说\",\"有声\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":45,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\"},{\"id\":\"javbus\",\"name\":\"JavBus\",\"version\":\"Stable 2.0.0 / Test 2.0.1-test.1\",\"desc\":\"Stable 2.0.0 / Build20005 继续冻结；Test 2.0.1-test.1 / Build20101 的 Local-First Runtime 已获用户基础实机确认正常（12 源、106804 bytes）；Shared Playback 与域名控制面均已进入本地包。\",\"path\":\"apps/video/javbus/javbus_remote_v2_b20005.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javbus/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"演员\",\"收藏\",\"搜索\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":50,\"featured\":true,\"icon\":\"https://www.javbus.com/favicon.ico\"},{\"id\":\"myav\",\"name\":\"MyAv\",\"version\":\"Stable 0.1.0 / Test 0.1.1-test.1\",\"desc\":\"Stable 0.1.0 / Build10112 继续冻结；Test 0.1.1-test.1 / Build10201 的 Local-First Runtime 已获用户基础实机确认正常（28 源、152195 bytes）；Shared Playback 与应用图标均已进入本地包，完整业务回归仍未宣称通过。\",\"path\":\"apps/video/myav/myav_remote_stable_v1_b10112.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/myav/channels.json\",\"category\":\"video\",\"categoryName\":\"影视资料\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":55,\"featured\":true,\"icon\":\"https://thumbsnap.com/i/uc3CZiMx.jpg\"},{\"id\":\"pornhub\",\"name\":\"Pornhub\",\"version\":\"Stable 0.1.0 / Test 0.1.1-test.2\",\"desc\":\"Stable 0.1.0 / Build10108 继续冻结。Test1 / Build10201 首装被远程残留硬门禁拦截并冻结；Test2 / Build10202 使用精确源码 marker、确定性 C.bootstrap/资产根本地化和逐模块残留定位，31 源闭包不变，等待实机验证。\",\"path\":\"apps/video/pornhub/pornhub_remote_stable_v2_b10108.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/pornhub/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\",\"评论\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":57,\"featured\":true,\"icon\":\"https://www.pornhub.com/favicon.ico\"},{\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"version\":\"Stable 3.9.42 / Test 3.9.45-test.7 / Local 3.9.41\",\"desc\":\"Stable 3.9.42 继续冻结；Test 3.9.45-test.7 / Build2026082904 修正资讯对象字段显示和正文图文顺序，并将资讯从更多页移到首页内容频道最后。\",\"path\":\"cloud/javdb/v3.9.42/javdb_v3.9.42_cloud.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javdb/channels.json\",\"category\":\"video\",\"categoryName\":\"影视资料\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"本地\",\"搜索\",\"标签\",\"评论\",\"收藏\",\"演员\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-29\",\"sort\":60,\"featured\":true,\"icon\":\"https://javdb.com/favicon.ico\"},{\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"version\":\"Stable 0.1.0 / Test 0.1.0-test.5\",\"desc\":\"Stable 0.1.0 / Build10106 已晋级；保留图片解密、图文详情、HLS 播放、评论楼中楼、搜索、分类、本地收藏和历史。\",\"path\":\"apps/video/51chigua/51chigua_remote_stable_v1_b10106.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/51chigua/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"远程\",\"测试\",\"搜索\",\"收藏\",\"评论\",\"视频\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":58,\"featured\":true,\"icon\":\"https://51cg1.com/favicon.ico\"},{\"id\":\"911baoliao\",\"name\":\"911爆料\",\"version\":\"Test 0.1.0-test.3\",\"desc\":\"Test3 使用 jsDelivr/WebRaw/Raw 多镜像回退，修复 raw GitHub 不可达造成的 Bootstrap 启动失败。\",\"path\":\"apps/video/911baoliao/911baoliao_remote_test_v3_b10103.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/911baoliao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"爆料资讯\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":58.5,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/911baoliao/assets/icon.svg?v=10103\"},{\"id\":\"xvideos\",\"name\":\"XVideos\",\"version\":\"Test 0.1.1-test.1\",\"desc\":\"Test 0.1.1-test.1 / Build10201 基于 Test7 / Build10107 原业务链完成 Local-First 迁移：15 层业务模块 + Local Overlay + 24 个 SVG 共 40 源进入本地 Runtime，历史 lazyRule Bootstrap 重入改走本地 Shim；等待实机验证。\",\"path\":\"apps/video/xvideos/xvideos_remote_test_localfirst_v1_b10201.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xvideos/channels_v8_b10201_r1.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\",\"评论\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-26\",\"sort\":59,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/xvideos/assets/brand.svg?v=2026082528\"},{\"id\":\"tangxincyuan\",\"name\":\"溏心次元\",\"version\":\"Test 0.1.0-test.5\",\"desc\":\"Test5 使用原生请求 + WebView 浏览器环境双传输层应对 Cloudflare；不伪造 clearance、不破解验证码。\",\"path\":\"apps/video/tangxincyuan/tangxincyuan_remote_test_v6_b10105.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tangxincyuan/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"分类\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":59.5,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608235\"},{\"id\":\"javmenu\",\"name\":\"JavMenu\",\"version\":\"Test 0.1.0-test.3\",\"desc\":\"Test3 延续重构后的列表、发现、女优榜、详情演员/标签与共享播放链，并继续修复解析兼容。\",\"path\":\"apps/video/javmenu/javmenu_remote_test_v3_b10103.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javmenu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"sort\":59.8,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/javmenu/assets/icon.svg?v=10103\"},{\"id\":\"18av\",\"name\":\"18AV\",\"version\":\"Test 0.1.0-test.4\",\"desc\":\"Test4 修复 Rhino 正则重复上限导致的启动失败，保留二级路由隔离、详情/播放重构、搜索、评分与图片解析。\",\"path\":\"apps/video/18av/18av_remote_test_v4_b10104.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/18av/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"小说\",\"界面\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"sort\":59.7,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\"},{\"id\":\"yeshe\",\"name\":\"夜社短剧\",\"version\":\"Test 0.1.0-test.6\",\"desc\":\"Test6 修正分类名与媒体类型不一致：有声/写真实际按视频播放；漫画独立为图片阅读，详情取消超大预览并新增纵向 Reader；小说继续文本链。\",\"path\":\"apps/video/yeshe/yeshe_remote_test_v6_b10106.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/yeshe/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短剧\",\"tags\":[\"远程\",\"测试\",\"视频\",\"短剧\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"漫画\",\"小说\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-29\",\"sort\":46,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@c5ef26fb06a13904b6ce9830a179cacdbfa8cb04/apps/video/yeshe/assets/icon_v1.svg\"},{\"id\":\"xchina\",\"name\":\"小黄书\",\"version\":\"Test 0.1.0-test.6 · Build 10106\",\"desc\":\"Test6 测试入口；先以单版本卡片接入规则仓库，避免首页同步加载额外 channels 元数据。小说、漫画、套图/自拍、视频及 X5 live Cookie 逻辑保持 Test6 不变。\",\"path\":\"apps/video/xchina/xchina_remote_test_v6_b10106.txt\",\"entryType\":\"single\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"分类\",\"小说\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-09-15\",\"sort\":59.75,\"featured\":false,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xchina/assets/icon.png\"}]}","{\"apps/tools/rule-repo/channels.json\":{\"schema\":4,\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"namingPolicy\":\"rule-repo-split-name-exception\",\"versionPolicy\":\"stable-test-local-lineage-v1\",\"updatedAt\":\"2026-08-26 00:03\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"version\":\"3.5.5\",\"build\":389,\"displayVersion\":\"Stable 3.5.5 · Build 389 · 救援基线\",\"path\":\"apps/tools/rule-repo/rule_repo_remote_v355.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"recommended\":true,\"desc\":\"已验证稳定救援基线；RC41 第2/3次启动和Stable功能一致性实机通过前不晋级。\",\"highlights\":[\"Stable 3.5.5 完整可用\",\"当前唯一产品稳定基准\",\"继续承担Test救援入口\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"rule-repo-test\",\"name\":\"我的规则仓库·测试版\",\"version\":\"3.5.6-rc41\",\"baseVersion\":\"3.5.5\",\"targetVersion\":\"3.5.6\",\"build\":431,\"displayVersion\":\"Test 3.5.6-rc41 · Build 431 · Resilient Startup Capsule\",\"path\":\"apps/tools/rule-repo/rule_repo_test_v178_startup_fallback.txt\",\"importRef\":\"c9f9ce2ec768c70464ef13a432c8f614ca7ad57a\",\"mode\":\"local-startup-capsule-multi-mirror\",\"updatedAt\":\"2026-08-26\",\"recommended\":false,\"desc\":\"RC40 首次启动因单一 jsDelivr Loader 失败；RC41 仅把启动入口改为 Raw/GitHub Raw/jsDelivr 三镜像 Resolver，业务 Runtime 仍完全等于 Stable3.5.5。\",\"highlights\":[\"Stable3.5.5业务/UI/详情/导入完全不改\",\"启动Resolver三镜像 fallback\",\"Loader成功后安装本地Bootstrap+Manager\",\"39模块仍使用Build389海阔require缓存\",\"三镜像都失败时回退Stable Bootstrap\",\"无Test自更新\",\"Stable 3.5.5不变\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"}]},\"apps/video/huangdou/channels.json\":{\"schema\":4,\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"versionPolicy\":\"stable-test-local-lineage-v1\",\"updatedAt\":\"2026-08-24 23:58\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"version\":\"1.9.0\",\"build\":19006,\"displayVersion\":\"Stable 1.9.0 · Remote\",\"path\":\"apps/video/huangdou/huangdou_remote_v2.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"1.9 产品级重构正式版 · 由 Test6 原样晋级\",\"highlights\":[\"首页/片库/专题/搜索/我的/详情完成 1.9 重构\",\"付费/需授权集数使用稳定可见【锁】标识\",\"播放继续使用会话保持 + Token + HLS 预检，不绕过官网权限\",\"正式业务模块与 Test6 完全一致\"],\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huangdou-test\",\"name\":\"黄豆短剧\",\"version\":\"1.9.1-test.3\",\"baseVersion\":\"1.9.0\",\"targetVersion\":\"1.9.1\",\"build\":19103,\"displayVersion\":\"Test 1.9.1-test.3 · Native Local-First\",\"path\":\"apps/video/huangdou/huangdou_remote_test_v9.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-24\",\"recommended\":false,\"desc\":\"Local Module Manager 2.2.0 + 海阔原生 require(file://) 的黄豆 Local-First 试点\",\"highlights\":[\"正常启动只读取 Build19103 本地模块包，不访问 GitHub/CDN\",\"首次安装、包缺失或主动升级时才下载远端模块\",\"Core 1.8.2 与 Detail Test5 固定基线作为本地只读资产安装\",\"UI 图标统一落在稳定本地资产目录，不再绑定单个 Build 缓存目录\",\"业务页面、收藏历史和播放协议继续保持 Stable 1.9.0\",\"当前为 Test，等待实机完成首次安装、二次启动和断 GitHub 验证\"],\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"},{\"channel\":\"local\",\"label\":\"本地版\",\"id\":\"huangdou-local\",\"name\":\"黄豆短剧 本地版\",\"version\":\"1.8.2-local.1\",\"baseVersion\":\"1.8.2\",\"derivedFromChannel\":\"stable\",\"derivedFromVersion\":\"1.8.2\",\"build\":18202,\"displayVersion\":\"Local 1.8.2 · Pure Local\",\"path\":\"huangdou.txt\",\"codec\":\"javdb_retitle_remote\",\"forcedTitle\":\"黄豆短剧 本地版\",\"forcedRuleVersion\":2026082208,\"mode\":\"local\",\"updatedAt\":\"2026-08-22\",\"recommended\":false,\"desc\":\"原完整本地版 · 暂保持 1.8.2 派生基线，可与 Remote Stable/Test 独立并存\",\"highlights\":[\"完整业务代码内置\",\"与 Remote Stable/Test 独立并存\",\"本次 Test 试点不重打 Local\"],\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"}]},\"apps/video/mdai/channels.json\":{\"schema\":4,\"id\":\"mdai\",\"name\":\"麻豆AI\",\"versionPolicy\":\"stable-test-local-lineage-v1\",\"updatedAt\":\"2026-08-27 00:24\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"mdai\",\"name\":\"麻豆AI\",\"version\":\"2.8.0\",\"build\":28003,\"displayVersion\":\"Stable 2.8.0 · Remote\",\"path\":\"apps/video/mdai/mdai_remote_v2.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"2.8 产品级 UI 重构正式版 · 当前稳定恢复基线\",\"highlights\":[\"Stable 2.8.0 保持冻结\",\"真实 PNG 官方图标已固化\",\"正式/测试同名覆盖\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/mdai_official.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"mdai-test\",\"name\":\"麻豆AI\",\"version\":\"2.9.0-test.2\",\"baseVersion\":\"2.8.0\",\"targetVersion\":\"2.9.0\",\"build\":29002,\"displayVersion\":\"Test 2.9.0-test.2 · UI + Comments\",\"path\":\"apps/video/mdai/mdai_remote_test_v11.txt\",\"mode\":\"remote-local-first-native-require\",\"updatedAt\":\"2026-08-27\",\"recommended\":false,\"desc\":\"开发指南 2.12 重构版 · 修复短剧详情选集 sel 作用域回归\",\"highlights\":[\"从 Stable 2.8.0 重建显式 Core/Community/UI/Page 模块\",\"首页重新按发现 Feed + 片库 Catalog 分工\",\"视频详情简介/评论同页 Tab，帖子正文/评论同页 Tab\",\"评论只读浏览，无账号、发评和回复写操作\",\"搜索改 idle/hot/history/result 状态机\",\"沿用 Stable 已验证 PlaybackAdapter\",\"Test2 修复短剧选集范围变量作用域\",\"Local Module Manager 2.2.0 + require(file://)\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/mdai/assets/mdai_official.png\"},{\"channel\":\"local\",\"label\":\"本地版\",\"id\":\"mdai-local\",\"name\":\"麻豆AI 本地版\",\"version\":\"2.6.3-local.1\",\"baseVersion\":\"2.6.3\",\"derivedFromChannel\":\"stable\",\"derivedFromVersion\":\"2.6.3\",\"build\":26302,\"displayVersion\":\"Local 2.6.3 · Pure Local\",\"path\":\"mdai.txt\",\"codec\":\"javdb_retitle_remote\",\"forcedTitle\":\"麻豆AI 本地版\",\"forcedRuleVersion\":2026082207,\"mode\":\"local\",\"updatedAt\":\"2026-08-22\",\"recommended\":false,\"desc\":\"原完整本地版 · 暂保持 2.6.3 派生基线，可与 Remote Stable/Test 独立并存\",\"highlights\":[\"导入输出程序名固定为 麻豆AI 本地版\",\"完整业务代码内置\",\"本轮 2.9 不重打 Local\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/mdai_official.png\"}]},\"apps/video/madou/channels.json\":{\"schema\":4,\"id\":\"madou\",\"name\":\"麻豆传媒\",\"versionPolicy\":\"remote-stable-test-v1\",\"updatedAt\":\"2026-08-25 07:53\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"madou\",\"name\":\"麻豆传媒\",\"version\":\"0.1.0\",\"build\":10114,\"displayVersion\":\"Stable 0.1.0 · Build 10114\",\"path\":\"apps/video/madou/madou_remote_stable_v1_b10114.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个麻豆传媒正式版，由 Test13 按用户明确要求晋级。标签与相关推荐默认加载，详情使用30分钟结构化缓存；播放保持已验证的直链优先、否则 video:// 网页媒体自动提取；收藏/历史继续使用规则私有文件，Stable Bootstrap 采用 direct immutable loader 避开旧 setItem 饱和状态。\",\"highlights\":[\"标签与相关推荐默认开启\",\"30分钟结构化详情缓存\",\"直链优先 + video:// 已验证播放策略\",\"收藏/历史私有文件存储\",\"direct immutable Stable loader\",\"同级分类原页切换\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"madou-test\",\"name\":\"麻豆传媒\",\"version\":\"0.1.1-test.1\",\"baseVersion\":\"0.1.0\",\"targetVersion\":\"0.1.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Build 10201 · Local-First\",\"path\":\"apps/video/madou/madou_remote_test_v14_b10201.txt\",\"mode\":\"remote-local-first-native-require\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"从 Stable 0.1.0 rebase，只迁移 Local-First 交付/点击重载架构；业务、存储和播放合同保持不变。\",\"highlights\":[\"Local Module Manager 2.2.0 + require(file://)\",\"正常二次启动直接读取 Build10201 本地包\",\"Test10 Performance 源与快捷 SVG 本地化\",\"旧 lazyRule Bootstrap 回调改走固定本地 Action Bootstrap\",\"保留 Test12 私有文件存储救援\",\"保留 Test13 直链优先 + video:// 播放\",\"Stable 0.1.0 不动\",\"等待实机验证\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg\"}]},\"apps/video/hanime1/channels.json\":{\"schema\":4,\"id\":\"hanime1\",\"name\":\"Hanime1\",\"versionPolicy\":\"remote-stable-20101-local-first-test\",\"updatedAt\":\"2026-08-25 18:24\",\"legacy\":{\"version\":\"1.2.1\",\"build\":12100,\"path\":\"hanime1.txt\",\"note\":\"Historical local rule only; no longer a channel baseline.\"},\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"hanime1\",\"name\":\"Hanime1\",\"version\":\"2.0.1\",\"build\":20040,\"displayVersion\":\"Stable 2.0.1 · Build20040 · User-approved Test40 baseline\",\"path\":\"apps/video/hanime1/hanime1_remote_stable_v6_b20040.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-22\",\"recommended\":true,\"desc\":\"阶段性正式基线；业务继续保持 Test40 已验证状态。Stable 仍走历史 Remote recovery chain，本轮不改正式版。\",\"highlights\":[\"搜索链与 Test40 性能隔离继续保持\",\"上一 Stable 2.0.0 / Build20029 保留回退\",\"本轮 Local-First 仅在 Test 验证\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"hanime1-test\",\"name\":\"Hanime1\",\"version\":\"2.0.2-test.1\",\"baseVersion\":\"2.0.1\",\"targetVersion\":\"2.0.2\",\"build\":20101,\"displayVersion\":\"Test 2.0.2-test.1 · Build20101 · Local-First\",\"path\":\"apps/video/hanime1/hanime1_remote_test_localfirst_v1_b20101.txt\",\"importRef\":\"c26431aa3372bdba46f38523155a031d25f76d09\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"从 Stable 2.0.1 原业务链本地化：91 个历史模块首次按原顺序生成 base/mid/upper 三个本地 bundle，后续正常启动只读本地 Entry + 3 bundle，不再走 Remote Manager/Bootstrap/recovery loader。\",\"highlights\":[\"业务基线严格来自 Stable 2.0.1 / Test40\",\"91 模块顺序冻结到 immutable source ref\",\"首次安装构建 3 个本地 bundle\",\"正常启动不访问 GitHub/CDN\",\"设置页移除远程 Bootstrap 更新回调\",\"更新继续由“我的规则仓库”统一管理\",\"Stable 2.0.1 不变\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"}]},\"apps/video/acfun/channels.json\":{\"schema\":4,\"id\":\"acfun\",\"name\":\"ACFun\",\"versionPolicy\":\"stable-localfirst-test-native-candidate-web-v3\",\"updatedAt\":\"2026-08-25 20:17\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"acfun\",\"name\":\"ACFun\",\"version\":\"0.4.9\",\"build\":149,\"displayVersion\":\"Stable 0.4.9 · Build 149 · Shell 5.11.3\",\"path\":\"apps/video/acfun/acfun_remote_v5.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-21\",\"recommended\":true,\"desc\":\"当前实机可用正式基线；继续冻结。\",\"highlights\":[\"真实 Build149\",\"当前正式恢复基线\",\"本轮不修改 Stable\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"acfun-test\",\"name\":\"ACFun·测试版\",\"version\":\"0.5.0-test.3\",\"baseVersion\":\"0.4.9\",\"targetVersion\":\"0.5.0\",\"build\":50003,\"displayVersion\":\"Test 0.5.0-test.3 · Build 50003 · Isolated Local-First\",\"path\":\"apps/video/acfun/acfun_remote_test_localfirst_v3_b50003.txt\",\"importRef\":\"3d6b51dd97def4a3c30a73cb1d024aba589fe160\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"针对 Test50001/50002 相同行848错误的隔离验证版：规则标题改为 ACFun·测试版、主模块改为 acfun50003、本地目录改为 b50003，彻底避开旧 ACFun 私有 KV 与 page module 缓存；业务仍来自 Stable0.4.9。\",\"highlights\":[\"独立规则标题 ACFun·测试版\",\"全新 page module acfun50003\",\"全新 b50003 本地目录\",\"继续使用文件型 Storage Guard\",\"Stable0.4.9 八模块业务基线不变\",\"Test50001/50002 冻结保留\",\"Candidate/Web 不变\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"channel\":\"web\",\"label\":\"网页版\",\"id\":\"acfun-web\",\"name\":\"ACFun·网页版\",\"version\":\"1.2.0-web3\",\"build\":11003,\"displayVersion\":\"Web 1.2.0-web3 · Build 11003 · Native Shell 1.2\",\"path\":\"apps/video/acfun/acfun_remote_web_v120.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":false,\"desc\":\"独立网页终端兜底，保持不变。\",\"highlights\":[\"与 Stable/Test 隔离\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"}]},\"apps/video/tangtoutiao/channels.json\":{\"schema\":4,\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"versionPolicy\":\"test-first-local-first-v2\",\"updatedAt\":\"2026-08-25 19:11\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tangtoutiao-test\",\"name\":\"汤头条\",\"version\":\"0.1.0-test.21\",\"baseVersion\":\"0.1.0-test.20\",\"targetVersion\":\"0.1.0\",\"build\":10121,\"displayVersion\":\"Test 0.1.0-test.21 · Build 10121 · Local-First\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_remote_test_v21_b10121.txt\",\"importRef\":\"3958f5816d9c49ae546cb79e93bf26b87dd54f6c\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":true,\"desc\":\"在 Test20 当前唯一业务基线上只迁移代码交付/启动：25 个既有模块保持原顺序，再追加 1 个 Local-First 设置覆盖层；首次安装后正常启动直接加载本地 26 模块，不再经过 Remote Manager/Bootstrap。\",\"highlights\":[\"Test20 业务链原样保留，不重写 Provider/播放/图片/内容协议\",\"Local Module Manager 2.2.0 + native require(file://)\",\"正常启动不访问 GitHub/CDN 程序代码\",\"Test16 封面链保持不变\",\"Test10/Test15 免费长视频与官方试看保持不变\",\"Test20 小说/有声/社区/漫画内容契约保持不变\",\"短视频约 2–3 秒仍为已知未解决问题\",\"Test19 继续作为已知可启动恢复点\",\"无 Stable，Test21 实机通过前不建立正式版\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\"}]},\"apps/video/javbus/channels.json\":{\"schema\":4,\"id\":\"javbus\",\"name\":\"JavBus\",\"versionPolicy\":\"remote-stable-localfirst-test-v2\",\"updatedAt\":\"2026-08-25 20:42\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javbus\",\"name\":\"JavBus\",\"version\":\"2.0.0\",\"build\":20005,\"displayVersion\":\"Stable 2.0.0 · Remote\",\"path\":\"apps/video/javbus/javbus_remote_v2_b20005.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个本项目自有远程正式版：重写版完整功能 + 域名失效自动切换\",\"highlights\":[\"域名失败自动切换并记住最后成功域名\",\"alpha3 磁力主链已有实机成功记录\",\"预览使用原图，第三方播放紧凑三列\",\"磁力长按：迅雷 / PikPak / 123云盘 / 光鸭云盘\",\"本轮 Local-First 只在 Test 验证，Stable 不变\"],\"icon\":\"https://www.javbus.com/favicon.ico\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javbus-test\",\"name\":\"JavBus\",\"version\":\"2.0.1-test.1\",\"baseVersion\":\"2.0.0\",\"baseBuild\":20005,\"targetVersion\":\"2.0.1\",\"build\":20101,\"displayVersion\":\"Test 2.0.1-test.1 · Local-First\",\"path\":\"apps/video/javbus/javbus_remote_test_localfirst_v1_b20101.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"从 Stable 2.0.0 重新 rebase；首次安装完整本地 Runtime，后续正常启动使用本地 Entry + require(file://)，不加载 Remote Manager/远程 Runtime。\",\"highlights\":[\"业务/API/UI/收藏严格继承 Stable 2.0.0\",\"alpha3 已实机验证的磁力 Parser/AJAX 主链不修改\",\"Core / Compat / Runtime / alpha2-alpha4 / Stable Patch 完整本地化\",\"Shared JAV Playback 1.0.0-test.4 与 123AV 图标进入本地包\",\"播放 lazyRule 点击时重新进入本地 javbus，不再抓远程 Playback Manager\",\"domains.json 本地化；普通启动不再每 6 小时读取 GitHub 控制面\",\"设置页保留手动同步域名列表\",\"旧 alpha4 保留为 Stable 晋级来源与历史对照\",\"Stable 2.0.0 / Latest 不变\"],\"icon\":\"https://www.javbus.com/favicon.ico\"}]},\"apps/video/myav/channels.json\":{\"schema\":4,\"id\":\"myav\",\"name\":\"MyAv\",\"versionPolicy\":\"remote-stable-localfirst-test-v2\",\"updatedAt\":\"2026-09-25 01:25\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"myav\",\"name\":\"MyAv\",\"version\":\"0.1.0\",\"build\":10112,\"displayVersion\":\"Stable 0.1.0 · Build 10112\",\"path\":\"apps/video/myav/myav_remote_stable_v1_b10112.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个 MyAv 正式版，由 Test11 晋级；后续增强继续先走 Test，Stable 不变。\",\"highlights\":[\"有码 / 欧美 / 国产 / 无码多频道资料\",\"高级筛选结果链与完整 Ttype=2 控制链分离\",\"九类片商 / 演员 / TAG 索引与实体页\",\"影片收藏与演员收藏独立本地保存及独立排版\",\"磁力点击复制，长按调用云盘小程序\",\"MissAV / 123AV / Jable 共享播放 SDK\"],\"icon\":\"https://thumbsnap.com/i/uc3CZiMx.jpg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"myav-test\",\"name\":\"MyAv\",\"version\":\"0.1.1-test.5\",\"baseVersion\":\"0.1.0\",\"baseBuild\":10112,\"targetVersion\":\"0.1.1\",\"build\":10205,\"displayVersion\":\"Test 0.1.1-test.5 · 自定义搜索图标化\",\"path\":\"apps/video/myav/myav_remote_test_v5_b10205.txt\",\"mode\":\"remote-local-first-overlay\",\"updatedAt\":\"2026-09-25\",\"recommended\":false,\"desc\":\"继承 Test4 页面型搜索适配与 Test3 已验证磁链调用；参照 JavDB v3 将自定义搜索移动到快捷操作下方，并增加站点图标和配置管理。\",\"highlights\":[\"自定义搜索从影片资料底部移动到快捷操作图标组之后\",\"站点默认使用 icon_round_small_4 图标卡，可切换 icon_small_4\",\"新增 显示名@@小程序名@@图片链接 配置格式\",\"图片链接留空时优先自动读取目标小程序 icon\",\"旧版 显示名|规则名 与现有 myav_external_search_targets_v1 配置继续兼容\",\"管理页支持添加、修改、删除、排序、清空和展示样式切换\",\"MyAv 搜索页的自定义搜索目标同步使用图标卡\",\"115 / 迅雷 / PikPak / 光鸭 / 123 磁链调用完全继承已验证 Test3\",\"Stable / Latest 不变，等待实机截图验收\"],\"icon\":\"https://thumbsnap.com/i/uc3CZiMx.jpg\"}]},\"apps/video/pornhub/channels.json\":{\"schema\":5,\"id\":\"pornhub\",\"name\":\"Pornhub\",\"versionPolicy\":\"remote-stable-standalone-localfirst-v2-test\",\"updatedAt\":\"2026-08-26 08:02\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pornhub\",\"name\":\"Pornhub\",\"version\":\"0.1.0\",\"build\":10108,\"displayVersion\":\"Stable 0.1.0 · Build 10108\",\"path\":\"apps/video/pornhub/pornhub_remote_stable_v2_b10108.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"Stable 0.1.0 / Build10108 继续冻结；作为当前日用与 V2 回归基线。\",\"highlights\":[\"首页账号推荐与紧凑图标工作区\",\"搜索 / 分类 / 创作者原生页面\",\"评论只读与创作者真实头像\",\"影片 / 创作者 / 片单本地收藏\",\"Pornhub 在线收藏与订阅入口\",\"HLS 多画质播放\",\"Shorts /shorties 适配\",\"片单 chunk 分页适配\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/pornhub/assets/icon.svg?v=2026082355\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"pornhub-test\",\"name\":\"Pornhub\",\"version\":\"0.2.0-test.2\",\"baseVersion\":\"0.1.0\",\"baseBuild\":10108,\"targetVersion\":\"0.2.0\",\"build\":20002,\"displayVersion\":\"Test 0.2.0-test.2 · Device Fix 2\",\"path\":\"apps/video/pornhub/pornhub_remote_test_v4_b20002.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-26\",\"recommended\":false,\"desc\":\"V2 Test1 实机确认分类/详情跨页参数未反解码，导致标题显示 %E7... 且请求 URL 失效；Test2 修复统一参数恢复边界，并重做创作者中心排版。等待实机复测。\",\"highlights\":[\"修复 hiker://page 参数在实机仍为 percent-encoded 的问题\",\"分类名称和分类 URL 进入 Provider 前统一恢复\",\"视频详情 URL 进入 Detail Provider 前统一恢复\",\"创作者中心改为演员 / 频道 / 模特 / 用户四宫格图标入口\",\"人物结果改为 icon_2_round 双列圆图卡片，不再使用长单列 avatar\",\"新增频道与模特本地图标，首装一起进入本地 Runtime 资产闭包\",\"Provider / Parser / Session / Playback 业务模型保持 V2 Test1 不变\",\"Stable 0.1.0 / Build10108 与 Latest 继续完全不动\"],\"icon\":\"https://www.pornhub.com/favicon.ico\"}]},\"apps/video/javdb/channels.json\":{\"schema\":4,\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"versionPolicy\":\"remote-stable-localfirst-product-ui-test-local-lineage-v3\",\"updatedAt\":\"2026-09-22 16:30\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"version\":\"3.9.42\",\"build\":2026082301,\"displayVersion\":\"Stable 3.9.42 · Remote\",\"path\":\"cloud/javdb/v3.9.42/javdb_v3.9.42_cloud.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"远程代码正式版 · 当前业务稳定基线；已确认存在 GitHub Raw 单点启动风险\",\"highlights\":[\"APP 分类/排行/演员补齐与映射修正\",\"首页/我的/更多 UI 收敛\",\"共享 JAV Playback Stable\",\"Shell 直接依赖 GitHub Raw runtime，网络异常时可能报 JDBCLOUD 未定义\",\"Stable 3.9.41 完整保留可回退\",\"当前 Product/UI 大改继续只在 Test 验证，Stable 不变\"],\"icon\":\"https://javdb.com/favicon.ico\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javdb-v3-test\",\"name\":\"JavDB v3\",\"version\":\"3.9.50-test.1\",\"baseVersion\":\"3.9.42\",\"targetVersion\":\"3.9.50\",\"build\":2026092204,\"displayVersion\":\"Test 3.9.50-test.1 · VIP Live HLS No-Preload\",\"path\":\"cloud/javdb/v3.9.50-test.1/javdb_v3.9.50_test1_livehls.txt\",\"mode\":\"flattened-local-first-direct-over-3.9.44\",\"updatedAt\":\"2026-09-22\",\"recommended\":false,\"desc\":\"根据 3.9.49 实机反馈撤销 VIP 后台 m3u8 缓存换链：播放页仍保持快速进入，普通 VIP HLS 始终走实时直链，并使用 #noPre# 禁止海阔提前预解析时效性地址；长按保留原始线路与本地索引备用线路做 A/B。\",\"highlights\":[\"彻底移除 Test49 的后台 cacheM3u8 预热和 updateItem 自动换链，避免远端签名分片被旧本地索引锁死\",\"VIP HLS 正常点击改为实时直链 + #noPre#，不再预解析/预加载时效地址\",\"播放页面继续沿用扁平 Local-First 结构，保持 Test49 已确认的快速进入速度\",\"长按提供 原始VIP播放，可直接比较海阔默认预加载行为\",\"长按保留 本地索引播放（备用），仅手动触发，不再自动替换正常播放线路\",\"磁链大小 / 高清 / 4K / 字幕与长按 调用115 全部保留\",\"Stable 3.9.42 / Latest 均未修改；重点验证拖动 10/30/60 分钟后能否快速恢复而不是长期卡死\"],\"icon\":\"https://javdb.com/favicon.ico\"},{\"channel\":\"local\",\"label\":\"本地版\",\"id\":\"javdb-v3-local\",\"name\":\"JavDB v3 本地版\",\"version\":\"3.9.41-local\",\"baseVersion\":\"3.9.41\",\"derivedFromChannel\":\"stable\",\"derivedFromVersion\":\"3.9.41\",\"build\":2026082103,\"displayVersion\":\"Local 3.9.41 · Pure Local\",\"codec\":\"javdb_local_build\",\"meta\":\"cloud/javdb/v3.9.41/release_meta.json\",\"runtime\":\"cloud/javdb/v3.9.41/runtime.js\",\"localTitle\":\"JavDB v3 本地版\",\"localRuleVersion\":2026082103,\"stripAuthor\":true,\"mode\":\"local\",\"updatedAt\":\"2026-08-21\",\"recommended\":false,\"desc\":\"纯本地完整代码 · 导入后不依赖私人 GitHub 运行\",\"highlights\":[\"基于 Stable 3.9.41 派生\",\"规则名 JavDB v3 本地版\",\"可与正式/测试版同时保留\",\"导入时执行最终规则隐私扫描\"],\"icon\":\"https://javdb.com/favicon.ico\"}]},\"apps/video/51chigua/channels.json\":{\"schema\":4,\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"versionPolicy\":\"remote-stable-localfirst-test-v1\",\"updatedAt\":\"2026-08-25 23:31\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"version\":\"0.1.0\",\"build\":10106,\"displayVersion\":\"Stable 0.1.0 · Build 10106\",\"path\":\"apps/video/51chigua/51chigua_remote_stable_v1_b10106.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个正式版，由已实机验证的 Test5 原样晋级。保留加密封面、图文详情、DPlayer/HLS 播放、真实评论 JSON、官方评论头像、独立搜索、分类中心、本地收藏和历史。\",\"highlights\":[\"Test5 原样晋级，无业务逻辑变化\",\"加密封面与正文图片解密\",\"DPlayer/HLS 原生播放\",\"/comments/<postId>.json 真实评论\",\"评论统一 51CG 官方头像\",\"独立搜索页\",\"分类中心与快捷分类\",\"本地收藏与历史\"],\"icon\":\"https://51cg1.com/favicon.ico\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"51chigua-test\",\"name\":\"51吃瓜\",\"version\":\"0.1.1-test.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Local-First\",\"path\":\"apps/video/51chigua/51chigua_remote_test_localfirst_v1_b10201.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"Local-First 基础实机已通过：设备诊断显示 Build10201、本地 Runtime 已就绪、Source 9bfc77fe270c、18源、68653 bytes。当前只确认交付/Runtime 基础闭环，未扩大宣称完整业务回归。\",\"highlights\":[\"用户实机确认 Local-First Runtime ready\",\"Source 9bfc77fe270c · 18源 · 68653 bytes\",\"10 层 Stable 业务链原顺序冻结\",\"11 个代码单元 + 7 个 SVG = 18 源完整本地闭包\",\"历史 Bootstrap lazyRule 点击重入改走本地 Shim\",\"搜索/分类/收藏/历史/评论等仓库 SVG 本地化\",\"图片 AES 继续使用海阔内置 crypto-java.js\",\"最终 Runtime 保留私人仓库/Remote Manager 硬门禁\",\"完整图片/搜索/评论/播放业务回归尚未宣称通过\",\"Stable 0.1.0 / Latest 不变\"],\"icon\":\"https://51cg1.com/favicon.ico\"}]},\"apps/video/911baoliao/channels.json\":{\"schema\":4,\"id\":\"911baoliao\",\"name\":\"911爆料\",\"versionPolicy\":\"remote-test-localfirst-v1\",\"updatedAt\":\"2026-08-25 23:31\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"911baoliao-test\",\"name\":\"911爆料\",\"version\":\"0.1.1-test.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Local-First\",\"path\":\"apps/video/911baoliao/911baoliao_remote_test_localfirst_v1_b10201.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":true,\"desc\":\"从当前 Test5 / Build10105 原业务基线派生 Local-First：8 层 Test5 代码原顺序冻结，新增 1 层本地交付 Overlay，并把程序 icon.svg 纳入本地包；历史 C.bootstrap 点击重入改走本地 Bootstrap Shim。\",\"highlights\":[\"Test5 / Build10105 继续作为业务恢复基线\",\"8 层 Test5 + 1 Local Overlay + 1 SVG = 10 源完整本地闭包\",\"严格 /archives/<数字>/ 正文合同保持不变\",\"Test5 封面 Parser 与媒体交付保持不变\",\"收藏等历史 lazyRule 重入改走本地 Bootstrap Shim\",\"911 程序图标本地化，Shell 图标直接内嵌 data URI\",\"每源精确 marker + 私人仓库残留硬门禁\",\"正常二次启动不再加载 Remote Manager / 远程业务模块\",\"等待海阔实机验证\"],\"icon\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgcng9IjU2IiBmaWxsPSIjMTcxOTFmIi8+PHBhdGggZD0iTTU1IDcwaDE0NnYxMTZINTV6IiBmaWxsPSIjMjQyODMyIi8+PHBhdGggZD0iTTc2IDkyaDEwNHYxOEg3NnptMCAzNGg4MHYxOEg3NnptMCAzNGg5NHYxOEg3NnoiIGZpbGw9IiNmNWY2ZjgiLz48Y2lyY2xlIGN4PSIxOTMiIGN5PSI2NCIgcj0iMzEiIGZpbGw9IiNlNTM5MzUiLz48cGF0aCBkPSJNMTg3IDQ1aDEydjI1aC0xMnptMCAzMmgxMnYxMmgtMTJ6IiBmaWxsPSIjZmZmIi8+PC9zdmc+\"}]},\"apps/video/xvideos/channels_v8_b10201_r1.json\":{\"schema\":4,\"id\":\"xvideos\",\"name\":\"XVideos\",\"versionPolicy\":\"remote-test-localfirst-v1\",\"updatedAt\":\"2026-08-25 23:58\",\"republish\":\"test-localfirst-011t1-r1\",\"cloudSnapshot\":\"apps/video/xvideos/channels_v8_b10201_r1.json\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xvideos-test\",\"name\":\"XVideos\",\"version\":\"0.1.1-test.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Local-First\",\"path\":\"apps/video/xvideos/xvideos_remote_test_localfirst_v1_b10201.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":true,\"desc\":\"从 Test7 / Build10107 原样派生，只迁移交付与启动控制面。15 层 Test7 业务代码 + Local Overlay + 24 个 SVG 共 40 源进入本地 Runtime；历史 C.bootstrap/ROOT Bootstrap 重入统一切到本地 Shim。\",\"highlights\":[\"Test7 15 层业务模块原顺序冻结\",\"16 个代码单元 + 24 个 SVG = 40 源本地闭包\",\"Shell 程序图标直接内置 data URI\",\"历史 lazyRule Bootstrap 点击重入改走本地 Shim\",\"Test5 私有文件存储救援与 X5 Cookie 边界保持不变\",\"Test5/Test6 已验证详情与最高画质播放主链保持不变\",\"Test7 短字段人物/频道/账号协议保持不变\",\"Test7 WebView 评论恢复链保持不变\",\"最终 Runtime 保留私人仓库与历史 Bootstrap 硬门禁\",\"无 Stable；Test7 / Build10107 继续作为回退业务基线\",\"等待海阔实机验证\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/xvideos/assets/brand.svg?v=2026082528\"}]},\"apps/video/tangxincyuan/channels.json\":{\"schema\":4,\"id\":\"tangxincyuan\",\"name\":\"溏心次元\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-23 22:05\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tangxincyuan-test\",\"name\":\"溏心次元\",\"version\":\"0.1.0-test.5\",\"build\":10105,\"displayVersion\":\"Test 0.1.0-test.5 · Shell 1.0.0-test.6 · Build 10105\",\"path\":\"apps/video/tangxincyuan/tangxincyuan_remote_test_v6_b10105.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"Test5 根据实机结果调整验证链：X5 已能通过官网安全验证，但 getCookie 仍为空，因此不再把 Cookie 可见性作为唯一成功条件；新增 fetchCodeByWebView 浏览器源码传输兜底。\",\"highlights\":[\"X5 验证后不再强制要求 getCookie 成功\",\"fetchCodeByWebView 渲染源码兜底\",\"普通请求命中 Challenge 时自动转浏览器源码\",\"原生 Cookie / 浏览器源码双传输诊断\",\"首页/分类/搜索/详情统一复用传输层\",\"不伪造 clearance、不破解验证码\",\"CDN Direct 4.0 / Build10105\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608235\"}]},\"apps/video/javmenu/channels.json\":{\"schema\":4,\"id\":\"javmenu\",\"name\":\"JavMenu\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-24 00:40\",\"cloudSnapshot\":\"apps/video/javmenu/channels_v3_b10103.json\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javmenu-test\",\"name\":\"JavMenu\",\"version\":\"0.1.0-test.3\",\"build\":10103,\"displayVersion\":\"Test 0.1.0-test.3 · Build 10103\",\"path\":\"apps/video/javmenu/javmenu_remote_test_v3_b10103.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"recommended\":true,\"desc\":\"JavMenu Test3 为 Test2 解析回归的恢复版：不再锁死 .video-list-item，恢复真实详情链接广覆盖识别；同一影片多个链接合并后择优取标题/封面，主动过滤 watermark/logo/loading；保留 Test2 已修复的图标、分类、女优、详情演员/标签与试看媒体过滤。\",\"highlights\":[\"冻结 Test2 单选择器回归\",\"影片详情链接多结构识别\",\"同影片重复 Anchor 合并\",\"多图片 / srcset / background-image 择优封面\",\"watermark / logo / loading 过滤\",\"保留 Test2 分类与女优页\",\"保留演员 / 标签语义过滤\",\"保留正式播放与试看隔离\",\"解析诊断增加 detailAnchors / images 统计\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/javmenu/assets/icon.svg?v=10103\"}]},\"apps/video/18av/channels.json\":{\"schema\":4,\"id\":\"18av\",\"name\":\"18AV\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-24 00:37\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"18av-test\",\"name\":\"18AV\",\"version\":\"0.1.0-test.4\",\"build\":10104,\"displayVersion\":\"Test 0.1.0-test.4 · Build 10104\",\"path\":\"apps/video/18av/18av_remote_test_v4_b10104.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"recommended\":true,\"desc\":\"18AV 实机紧急修复版：修复 Test3 core 在海阔/Rhino 中因正则重复上限 {0,250000} 超过 50000 而启动失败；Test3 的二级路由、详情、播放线路、搜索和漫画/写真解析功能保持不变。\",\"highlights\":[\"修复 Test3 首页启动即报 最大值50000太大\",\"保持 av18_* 二级路由隔离\",\"保持详情页与播放线路重构\",\"保持 fc_search 视频搜索\",\"保持 Large_cgurl 脚本图片解析\",\"Test3 不可变，Test4 通过独立 Hotfix Bundle 修复\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\"}]},\"apps/video/yeshe/channels.json\":{\"schema\":4,\"id\":\"yeshe\",\"name\":\"夜社短剧\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-29 23:52\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"yeshe-test\",\"name\":\"夜社短剧\",\"version\":\"0.1.0-test.6\",\"build\":10106,\"displayVersion\":\"Test 0.1.0-test.6 · Build 10106\",\"path\":\"apps/video/yeshe/yeshe_remote_test_v6_b10106.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-29\",\"recommended\":true,\"desc\":\"Test6 根据实机确认修正媒体语义：有声和写真虽然是分类名称，但站内实际按视频播放，因此统一进入视频详情/播放链；漫画继续图片阅读，并把漫画详情与图片阅读拆成两个独立页面。\",\"highlights\":[\"有声分类改为视频详情与视频播放，不再按音频处理\",\"写真分类改为视频详情与视频播放，不再按图片图集处理\",\"动漫/视频/有声/写真统一使用 Video Detail Adapter\",\"只有漫画使用 Comic/Image Adapter，小说使用 Text Adapter\",\"漫画详情取消三张超大 inline 预览图，只保留紧凑信息与“开始阅读”\",\"新增 yesheReader 独立纵向阅读页，图片按原比例连续滚动，返回一次回详情\",\"漫画图片列表继续复用当前 Referer/User-Agent Header\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@c5ef26fb06a13904b6ce9830a179cacdbfa8cb04/apps/video/yeshe/assets/icon_v1.svg\"}]}}",["https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/work/tiankong-rule-repo-local-20261205/tiankong-tests/rule-repo-local-v6/catalog-index.json","https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@work/tiankong-rule-repo-local-20261205/tiankong-tests/rule-repo-local-v6/catalog-index.json"]);
return HikerRuleRepo;
})()
