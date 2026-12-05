/* Tiankong Rule Repo V4.0.2 (stable-v4, pruned 14/39 modules): base commit 508e7271c8c2710cbf8438a9a36cc34f9a681166. */
(function(){

/* repository apps/tools/rule-repo/releases/3.4.1/repository.js sha256:b346adfcfe351266611c1c347850c30c5d3261d7095e8ade38a9a77c2e90d0fe */
try {
/* 我的规则仓库 Core v3.4.1 - repository/data/import layer hotfix */
var HikerRuleRepo={
version:'3.4.1',build:341,schema:7,title:'我的规则仓库',repo:'huoguotiankong/asset-core-7f3',branch:'main',manifestPath:'manifest.json',
cacheKey:'hc_repo_manifest_v3',cacheTsKey:'hc_repo_manifest_v3_ts',recentKey:'hc_repo_recent_v3',favKey:'hc_repo_favs_v3',installedKey:'hc_repo_installed_v3',searchHistoryKey:'hc_repo_search_history_v3',importHistoryKey:'hc_repo_import_history_v3',statePrefix:'hc_repo_v3_',defaultCacheMs:60000,iconRoot:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/tools/rule-repo/assets/',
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
R.filterState=function(){return{keyword:String(getMyVar('hc_repo_kw','')||'').trim(),view:String(getMyVar('hc_repo_view','all')||'all'),category:String(getMyVar('hc_repo_category','all')||'all'),subCategory:String(getMyVar('hc_repo_sub','all')||'all'),tag:String(getMyVar('hc_repo_tag','all')||'all'),sort:String(getMyVar('hc_repo_sort','default')||'default'),mode:String(getMyVar('hc_repo_mode','all')||'all')};};
R.matchKeyword=function(item,kw){kw=String(kw||'').trim().toLowerCase();if(!kw)return true;var hay=[item.name,item.version,item.desc,item.categoryName,item.subCategory,(item.tags||[]).join(' '),item.mode].join(' ').toLowerCase(),p=kw.split(/\s+/).filter(Boolean);for(var i=0;i<p.length;i++)if(hay.indexOf(p[i])<0)return false;return true;};
R.applyFilters=function(items,state){state=state||this.filterState();var self=this,favs=this.favIds(),recent=this.recentIds(),installed=this.installedMap();var a=items.filter(function(x){if(state.view==='installed'&&!installed[x.id])return false;if(state.view==='updates'&&self.statusOf(x)!=='可更新')return false;if(state.view==='favorites'&&favs.indexOf(x.id)<0)return false;if(state.view==='recent'&&recent.indexOf(x.id)<0)return false;if(state.category!=='all'&&x.category!==state.category)return false;if(state.subCategory!=='all'&&x.subCategory!==state.subCategory)return false;if(state.tag!=='all'&&(x.tags||[]).indexOf(state.tag)<0)return false;if(state.mode!=='all'&&x.mode!==state.mode)return false;return self.matchKeyword(x,state.keyword);});if(state.view==='recent'){var order={};recent.forEach(function(id,i){order[id]=i;});a.sort(function(x,y){return(order[x.id]==null?9999:order[x.id])-(order[y.id]==null?9999:order[y.id]);});return a;}if(state.sort==='name')a.sort(function(x,y){return x.name.localeCompare(y.name);});else if(state.sort==='updated')a.sort(function(x,y){return String(y.updatedAt||'').localeCompare(String(x.updatedAt||''));});else if(state.sort==='version')a.sort(function(x,y){return self.versionCmp(y.version,x.version);});else a.sort(function(x,y){return x.sort-y.sort;});return a;};
R.categoryCounts=function(items){var out={all:items.length};items.forEach(function(x){out[x.category]=(out[x.category]||0)+1;});return out;};
R.categories=function(items){var count=this.categoryCounts(items),b=[{id:'all',name:'全部'},{id:'video',name:'视频'},{id:'comic',name:'漫画'},{id:'cloud',name:'网盘'},{id:'tools',name:'工具'},{id:'aggregate',name:'聚合'}];return b.filter(function(x){return x.id==='all'||count[x.id];}).map(function(x){x.count=count[x.id]||0;return x;});};
R.subCategoryCounts=function(items,category){var o={};items.forEach(function(x){if(category!=='all'&&x.category!==category)return;o[x.subCategory]=(o[x.subCategory]||0)+1;});return o;};
R.subCategories=function(items,category){var c=this.subCategoryCounts(items,category),a=[{id:'all',name:'全部子类',count:Object.keys(c).reduce(function(n,k){return n+c[k];},0)}];Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).forEach(function(k){a.push({id:k,name:k,count:c[k]});});return a;};
R.tagsFor=function(items,state){var c={};items.forEach(function(x){if(state.category!=='all'&&x.category!==state.category)return;if(state.subCategory!=='all'&&x.subCategory!==state.subCategory)return;if(state.mode!=='all'&&x.mode!==state.mode)return;(x.tags||[]).forEach(function(t){c[t]=(c[t]||0)+1;});});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).slice(0,24).map(function(t){return{name:t,count:c[t]};});};
R.popularTags=function(items,limit){var c={};items.forEach(function(x){(x.tags||[]).forEach(function(t){c[t]=(c[t]||0)+1;});});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).slice(0,limit||10).map(function(t){return{name:t,count:c[t]};});};
R.filterSummary=function(state){state=state||this.filterState();var p=[];if(state.category!=='all')p.push('分类 '+this.categoryName(state.category));if(state.subCategory!=='all')p.push('子类 '+state.subCategory);if(state.tag!=='all')p.push('#'+state.tag);if(state.mode!=='all')p.push(state.mode==='remote'?'远程':'本地');if(state.sort!=='default')p.push({updated:'最近更新',name:'名称',version:'版本'}[state.sort]||state.sort);return p.length?p.join(' · '):'全部程序 · 默认排序';};
R.clearAdvancedFilters=function(){['hc_repo_sub','hc_repo_tag','hc_repo_sort','hc_repo_mode'].forEach(function(k){clearMyVar(k);});};
R.clearAllFilters=function(){['hc_repo_kw','hc_repo_view','hc_repo_category','hc_repo_sub','hc_repo_tag','hc_repo_sort','hc_repo_mode'].forEach(function(k){clearMyVar(k);});};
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
R.selectionKey='hc_repo_selection_v35';
R.batchModeKey='hc_repo_batch_mode_v35';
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
R.restoreState=function(text){var x=this.safeJson(text,null);if(!x||x.id!=='rule-repo-state')throw new Error('备份格式不正确');if(Array.isArray(x.favorites))this.writeList(this.favKey,x.favorites);if(x.installed&&typeof x.installed==='object')setItem(this.installedKey,JSON.stringify(x.installed));if(Array.isArray(x.recent))this.writeList(this.recentKey,x.recent);if(Array.isArray(x.searchHistory))this.writeList(this.searchHistoryKey,x.searchHistory);if(Array.isArray(x.importHistory))this.writeList(this.importHistoryKey,x.importHistory);if(x.settings&&x.settings.cache_ms!=null)this.setSetting('cache_ms',String(x.settings.cache_ms));var f=x.filters||{},map={keyword:'hc_repo_kw',view:'hc_repo_view',category:'hc_repo_category',subCategory:'hc_repo_sub',tag:'hc_repo_tag',sort:'hc_repo_sort',mode:'hc_repo_mode'};Object.keys(map).forEach(function(k){if(f[k]!=null)putMyVar(map[k],String(f[k]));});return true;};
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
 var name="我的规则仓库";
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
})("hiker://files/tiankong/我的规则仓库/main.js"));}catch(e2){throw new Error('动作 Core 加载失败'+(first?'（页面模块：'+first+'）':'')+'；Bootstrap：'+String(e2.message||e2));}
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
})("hiker://files/tiankong/我的规则仓库/main.js"));}catch(e2){throw new Error('动作 Core 加载失败'+(first?'（页面模块：'+first+'）':'')+'；Bootstrap：'+String(e2.message||e2));}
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
   if(k==='recordSearch'){var q=String(getVar('hc_repo_hybrid_search','')||'').trim();if(q)r.recordSearch(q);return'toast://';}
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
R.cacheKey='hc_repo_manifest_v3';
R.cacheTsKey='hc_repo_manifest_v3_ts';
R.recentKey='hc_repo_recent_v3';
R.favKey='hc_repo_favs_v3';
R.installedKey='hc_repo_installed_v3';
R.searchHistoryKey='hc_repo_search_history_v3';
R.importHistoryKey='hc_repo_import_history_v3';
R.statePrefix='hc_repo_v3_';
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
/* Initial catalog sha256:6b70fd22dbbfe1f8a7363cee29b4228110b5e092813473e95c619d8d2453f1a7 */
(function tiankongLocalV6Patch(R, seedManifestJson, seedChannelsJson, catalogIndexUrls, coreFilePath, releaseMeta) {
  var origImportRule = R.importRule;
  var origWorkspaceStaticAction = R.workspaceStaticAction;
  if (typeof R._readManifestCache !== 'function' || typeof origImportRule !== 'function') {
    throw new Error('本地目录策略不兼容');
  }

  var metaCfg = releaseMeta && typeof releaseMeta === 'object' ? releaseMeta : {};
  var releaseChannel = String(metaCfg.channel || 'experimental');
  var isStableRelease = releaseChannel === 'stable';
  R.tiankongLocalVersion = String(metaCfg.displayVersion || 'V10');
  R.tiankongReleaseChannel = releaseChannel;
  if ((isStableRelease || releaseChannel === 'test') && metaCfg.version) R.version = String(metaCfg.version);
  if ((isStableRelease || releaseChannel === 'test') && metaCfg.build) R.build = Number(metaCfg.build);
  R.tiankongLocalCorePath = String(coreFilePath || 'hiker://files/tiankong/规则仓库本地实验版/main.js');
  R.tiankongCatalogCachePath = R.tiankongLocalCorePath.replace(/\/main\.js$/, '/catalog-cache.json');
  R.tiankongBaselineLabel = '3.5.5 (Build 389)';
  var ns = (isStableRelease || String(metaCfg.channel || '') === 'test') ? 'hc_repo_' : 'hc_tk_local_repo_';
  R.unifiedCatalogKey = ns + 'unified_catalog_v1';
  R.unifiedSyncErrKey = ns + 'unified_sync_err_v1';
  R.catalogIndexUrls = Array.isArray(catalogIndexUrls) ? catalogIndexUrls.slice() : [];
  R._mem = { catalog: null, items: null, favSet: null, installedMap: null };

  // Context-independent local file cache helpers (fixes fba.parseLazyRule rule-context mismatch!)
  function readFileUtf8(hikerPath) {
    try {
      if (typeof getPath !== 'function' || typeof java === 'undefined' || !java || !java.io || !java.io.File) return '';
      var uri = getPath(hikerPath);
      if (typeof uri !== 'string' || uri.indexOf('file:///') !== 0) return '';
      var f = new java.io.File(new java.net.URI(uri));
      if (f.exists() !== true || f.isFile() !== true) return '';
      var inp = null, out = new java.io.ByteArrayOutputStream(), count = 0;
      try {
        inp = new java.io.FileInputStream(f);
        var buf = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 8192), n;
        while ((n = Number(inp.read(buf))) > 0) {
          count += n;
          if (count > 2 * 1024 * 1024) return '';
          out.write(buf, 0, n);
        }
        return String(new java.lang.String(out.toByteArray(), 'UTF-8'));
      } finally {
        try { if (inp !== null) inp.close(); } finally { out.close(); }
      }
    } catch (e) { return ''; }
  }

  function writeFileUtf8(hikerPath, text) {
    try {
      if (typeof getPath === 'function' && typeof java !== 'undefined' && java && java.io && java.io.FileOutputStream) {
        var uri = getPath(hikerPath);
        if (typeof uri === 'string' && uri.indexOf('file:///') === 0) {
          var f = new java.io.File(new java.net.URI(uri));
          var p = f.getParentFile();
          if (p !== null && p.exists() !== true) p.mkdirs();
          var fos = null;
          try {
            fos = new java.io.FileOutputStream(f, false);
            var bytes = new java.lang.String(String(text || '')).getBytes('UTF-8');
            fos.write(bytes);
            fos.flush();
            return true;
          } finally {
            if (fos !== null) try { fos.close(); } catch (ce) {}
          }
        }
      }
    } catch (e1) {}
    try {
      if (typeof writeHexFile === 'function') {
        var b = unescape(encodeURIComponent(String(text || ''))), out = [];
        for (var i = 0; i < b.length; i++) out.push(('0' + b.charCodeAt(i).toString(16)).slice(-2));
        writeHexFile(hikerPath, out.join(''));
        return true;
      }
    } catch (e2) {}
    return false;
  }

  function deleteFileIfExists(hikerPath) {
    try {
      if (typeof getPath === 'function' && typeof java !== 'undefined' && java && java.io && java.io.File) {
        var uri = getPath(hikerPath);
        if (typeof uri === 'string' && uri.indexOf('file:///') === 0) {
          var f = new java.io.File(new java.net.URI(uri));
          if (f.exists() === true && f.isFile() === true) f.delete();
        }
      }
    } catch (e) {}
  }

  // Non-destructive one-time user data merge from V10 experimental (hc_tk_local_repo_*) into official V4.0.0 (hc_repo_*)
  if (isStableRelease) {
    try {
      if (getItem('hc_repo_v4_migrated_exp', '') !== '1') {
        var expFavs = R.safeJson(getItem('hc_tk_local_repo_favs_v3', '[]'), []);
        if (Array.isArray(expFavs) && expFavs.length) {
          var curFavs = R.favIds();
          var changedFav = false;
          for (var mf = 0; mf < expFavs.length; mf++) {
            var fid = String(expFavs[mf] || '');
            if (fid && curFavs.indexOf(fid) < 0) { curFavs.push(fid); changedFav = true; }
          }
          if (changedFav) R.writeList(R.favKey, curFavs);
        }
        var expInst = R.safeJson(getItem('hc_tk_local_repo_installed_v3', '{}'), {});
        if (expInst && typeof expInst === 'object') {
          var curInst = R.installedMap();
          var changedInst = false;
          for (var ik in expInst) {
            if (Object.prototype.hasOwnProperty.call(expInst, ik) && !curInst[ik]) {
              curInst[ik] = expInst[ik];
              changedInst = true;
            }
          }
          if (changedInst) setItem(R.installedKey, JSON.stringify(curInst));
        }
        var expHist = R.safeJson(getItem('hc_tk_local_repo_import_history_v3', '[]'), []);
        if (Array.isArray(expHist) && expHist.length) {
          var curHist = R.importHistory();
          var seenH = {};
          for (var sh = 0; sh < curHist.length; sh++) seenH[String(curHist[sh] && curHist[sh].id || '')] = true;
          var changedH = false;
          for (var eh = 0; eh < expHist.length; eh++) {
            var hid = String(expHist[eh] && expHist[eh].id || '');
            if (hid && !seenH[hid]) { curHist.push(expHist[eh]); seenH[hid] = true; changedH = true; }
          }
          if (changedH) R.writeList(R.importHistoryKey, curHist.slice(0, 40));
        }
        setItem('hc_repo_v4_migrated_exp', '1');
      }
    } catch (migErr) {}
  }

  // Unified high-contrast palette (light & dark mode friendly; primary text uses Hiker native default color)
  var COLOR_PRIMARY = '#1677FF';
  var COLOR_SUCCESS = '#16A34A';
  var COLOR_WARN = '#D97706';
  var COLOR_MUTED = '#6B7280';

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

  function fmtShortTime(ts) {
    var n = Number(ts || 0);
    if (!n || !isFinite(n)) return '';
    var d = new Date(n);
    function pad(v) { return v < 10 ? '0' + v : String(v); }
    return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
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

  function isUpgradeHelper(item) {
    if (!item) return false;
    var id = String(item.id || '').toLowerCase();
    var name = String(item.name || '');
    return id.indexOf('upgrade') >= 0 || name.indexOf('升级') >= 0;
  }

  function computeManifestUpdated(manifest, channels) {
    var latest = manifest && manifest.updated ? String(manifest.updated).trim() : '';
    var chMap = channels || {};
    var keys = Object.keys(chMap);
    for (var i = 0; i < keys.length; i++) {
      var u = chMap[keys[i]] && chMap[keys[i]].updatedAt ? String(chMap[keys[i]].updatedAt).trim() : '';
      if (u && u > latest) latest = u;
    }
    return latest;
  }

  // Lightweight self-provided compatibility helpers (replacing pruned legacy UI modules)
  R.workspaceActionSeed = 'https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/';
  R.workspaceActionUrl = function (kind) {
    return this.workspaceActionSeed + '?action=' + encodeURIComponent(String(kind || 'action'));
  };
  R.channelInstallRaw = function (parent, c) {
    return {
      id: String(c.id || ''), name: String(c.name || parent.name || ''), version: String(c.version || ''), desc: String(c.desc || ''), path: String(c.path || ''),
      codec: String(c.codec || ''), meta: String(c.meta || ''), runtime: String(c.runtime || ''), localTitle: String(c.localTitle || ''), localRuleVersion: c.localRuleVersion,
      stripAuthor: !!c.stripAuthor, forcedTitle: String(c.forcedTitle || ''), forcedRuleVersion: c.forcedRuleVersion, bytes: c.bytes, sha256: String(c.sha256 || ''),
      baseVersion: String(c.baseVersion || ''), derivedFromChannel: String(c.derivedFromChannel || ''), derivedFromVersion: String(c.derivedFromVersion || ''), targetVersion: String(c.targetVersion || ''),
      category: parent.category, categoryName: parent.categoryName, subCategory: parent.subCategory,
      tags: ['版本', String(c.channel || '') === 'stable' ? '正式' : (String(c.channel || '') === 'test' ? '测试' : (String(c.channel || '') === 'local' ? '本地' : '其它'))],
      mode: String(c.mode || 'remote'), updatedAt: String(c.updatedAt || ''), icon: String(c.icon || this.iconOf(parent)), openTitle: String(c.openTitle || c.name || parent.name || '')
    };
  };
  R.nativeVersionText = function (item) {
    var s = String(this.cleanVersion ? this.cleanVersion(item && item.version || '') : (item && item.version || ''))
      .replace(/^Stable\s*/i, '')
      .replace(/\s*·.*$/, '')
      .trim();
    var m = s.match(/(\d+\.\d+(?:\.\d+)?(?:-[0-9A-Za-z.]+)?)/);
    if (m) s = m[1].replace(/-b\d+$/i, '');
    if (s.length > 18) s = s.slice(0, 18) + '…';
    return s || '--';
  };

  R.nativeStatusMeta = function (item) {
    if (String(item && item.id || '') === 'rule-repo') {
      return { label: '当前 ' + this.tiankongLocalVersion, color: COLOR_SUCCESS };
    }
    var group = String(item && item.entryType || '') === 'channel-group' || !!(item && item.raw && item.raw.channelsPath);
    if (group) return { label: '版本中心', color: COLOR_PRIMARY };
    var st = this.actualStatus ? this.actualStatus(item) : this.statusOf(item);
    if (st === '可更新') return { label: '可更新', color: COLOR_WARN };
    if (st === '已安装') return { label: '已安装', color: COLOR_SUCCESS };
    if (st === '已记录' || st === '已同步') return { label: '已记录', color: COLOR_SUCCESS };
    return { label: '未安装', color: COLOR_MUTED };
  };

  // ---- Local Self-Version & Runtime Inspection (0 network, <1ms) ----
  R.selfRuntimeInfo = function () {
    var corePath = this.tiankongLocalCorePath;
    var metaPath = corePath.replace(/\/main\.js$/, '/.tiankong-core-meta.json');
    var coreBytes = 0, coreSha8 = '', installedAt = 0, exists = false;
    try {
      if (typeof getPath === 'function' && typeof java !== 'undefined' && java && java.io && java.io.File) {
        var uri = getPath(corePath);
        if (typeof uri === 'string' && uri.indexOf('file:///') === 0) {
          var f = new java.io.File(new java.net.URI(uri));
          if (f.exists() === true && f.isFile() === true) {
            exists = true;
            if (typeof f.length === 'function') coreBytes = Number(f.length() || 0);
          }
        }
        var mUri = getPath(metaPath);
        if (typeof mUri === 'string' && mUri.indexOf('file:///') === 0) {
          var mf = new java.io.File(new java.net.URI(mUri));
          if (mf.exists() === true && mf.isFile() === true) {
            var mi = null, mo = new java.io.ByteArrayOutputStream();
            try {
              mi = new java.io.FileInputStream(mf);
              var buf = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 1024), n;
              while ((n = Number(mi.read(buf))) > 0) mo.write(buf, 0, n);
              var parsed = JSON.parse(String(new java.lang.String(mo.toByteArray(), 'UTF-8')));
              if (parsed) {
                if (parsed.sha256) coreSha8 = String(parsed.sha256).slice(0, 8);
                if (parsed.updatedAt) installedAt = Number(parsed.updatedAt || 0);
                if (!coreBytes && parsed.length) coreBytes = Number(parsed.length || 0);
              }
            } finally {
              try { if (mi !== null) mi.close(); } finally { mo.close(); }
            }
          }
        }
      }
    } catch (e) {}

    var repoItem = null;
    try { repoItem = this.findById('rule-repo', false); } catch (e2) {}
    return {
      localVersion: this.tiankongLocalVersion,
      baselineVersion: this.tiankongBaselineLabel,
      distVersion: repoItem ? String(repoItem.version || '--') : '--',
      runMode: '本地优先运行（不依赖 GitHub 启动）',
      corePath: corePath,
      coreExists: exists,
      coreBytes: coreBytes,
      coreKb: coreBytes > 0 ? Math.round(coreBytes / 1024) + ' KB' : '--',
      coreSha8: coreSha8 || '--',
      installedAt: installedAt,
      installedAtText: installedAt ? fmtTime(installedAt) : '未知'
    };
  };

  function readSeedBundle() {
    var m = JSON.parse(seedManifestJson);
    var ch = JSON.parse(seedChannelsJson);
    return {
      schema: 2,
      isSeed: true,
      channelsSynced: true,
      syncedAt: 0,
      indexUpdatedAt: computeManifestUpdated(m, ch),
      source: '内置离线快照',
      manifest: m,
      channels: ch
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
    // 1. Primary: context-independent local file cache (shared reliably between WebView parseLazyRule & find_rule!)
    var fileRaw = readFileUtf8(this.tiankongCatalogCachePath);
    if (fileRaw) {
      var fp = this.safeJson(fileRaw, null);
      if (fp && fp.manifest && Array.isArray(fp.manifest.items) && isValidChannelsMap(fp.channels)) {
        if (!fp.indexUpdatedAt) fp.indexUpdatedAt = computeManifestUpdated(fp.manifest, fp.channels);
        this._mem.catalog = fp;
        return fp;
      }
    }
    // 2. Fallback: rule-private getItem cache
    var raw = '';
    try { raw = getItem(this.unifiedCatalogKey, ''); } catch (e) {}
    if (raw) {
      var parsed = this.safeJson(raw, null);
      if (parsed && parsed.manifest && Array.isArray(parsed.manifest.items) && isValidChannelsMap(parsed.channels)) {
        if (!parsed.indexUpdatedAt) parsed.indexUpdatedAt = computeManifestUpdated(parsed.manifest, parsed.channels);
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
        schema: 2,
        isSeed: false,
        channelsSynced: false,
        syncedAt: Number(getItem(this.cacheTsKey, '0') || 0),
        indexUpdatedAt: computeManifestUpdated(legacy, mergedChannels),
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
    var idxUpdated = String(bundle.indexUpdatedAt || computeManifestUpdated(bundle.manifest, bundle.channels) || '');
    var toSave = {
      schema: 2,
      isSeed: false,
      channelsSynced: !!bundle.channelsSynced,
      syncedAt: now,
      indexUpdatedAt: idxUpdated,
      source: String(bundle.source || '云端'),
      manifest: bundle.manifest,
      channels: bundle.channels || {}
    };
    var serialized = JSON.stringify(toSave);
    writeFileUtf8(this.tiankongCatalogCachePath, serialized);
    try { setItem(this.unifiedCatalogKey, serialized); } catch (e0) {}
    try { setItem(this.cacheKey, JSON.stringify(toSave.manifest)); } catch (e1) {}
    try { setItem(this.cacheTsKey, String(now)); } catch (e2) {}
    if (toSave.manifest && toSave.manifest.revision && this.manifestRevisionKey) {
      try { setItem(this.manifestRevisionKey, String(toSave.manifest.revision)); } catch (e3) {}
    }
    try { setItem(this.unifiedSyncErrKey, ''); } catch (e4) {}
    resetMem();
    this._mem.catalog = toSave;
    return toSave;
  };

  R.catalogSyncMeta = function () {
    var bundle = this._readUnifiedCatalog();
    var lastErr = '';
    try { lastErr = String(getItem(this.unifiedSyncErrKey, '') || ''); } catch (e) {}
    var idxTime = String(bundle.indexUpdatedAt || (bundle.manifest && bundle.manifest.updated) || '--');
    var devSync = bundle.isSeed ? '未手动同步' : (fmtTime(bundle.syncedAt) || '刚刚');
    var shortBar = bundle.isSeed
      ? ('内置快照 · 索引 ' + idxTime)
      : ('索引 ' + idxTime + ' · 本机同步 ' + (fmtShortTime(bundle.syncedAt) || '刚刚'));
    var label = bundle.isSeed
      ? ('内置离线快照（索引发布于 ' + idxTime + '）')
      : ('索引发布 ' + idxTime + ' · 本机同步 ' + devSync + (bundle.channelsSynced ? ' · 含版本目录' : ' · 仅主目录'));
    return {
      isSeed: !!bundle.isSeed,
      channelsSynced: !!bundle.channelsSynced,
      syncedAt: Number(bundle.syncedAt || 0),
      indexUpdatedAt: idxTime,
      deviceSyncedText: devSync,
      source: String(bundle.source || ''),
      lastError: lastErr,
      shortBar: shortBar,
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
    if (String(item && item.id || '') === 'rule-repo') {
      return { label: '当前 ' + this.tiankongLocalVersion, color: COLOR_SUCCESS };
    }
    var group = String(item && item.entryType || '') === 'channel-group' || !!(item && item.raw && item.raw.channelsPath);
    if (group) return { label: '版本中心', color: COLOR_PRIMARY };
    var rec = this._fastInstalledMap()[String(item && item.id || '')];
    var localVer = rec && rec.version ? String(rec.version) : '';
    if (!localVer) return { label: '未安装', color: COLOR_MUTED };
    if (this.versionCmp(item.version, localVer) > 0) return { label: '可更新', color: COLOR_WARN };
    return { label: '已记录', color: COLOR_SUCCESS };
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
        var label = u.indexOf('/main/') >= 0 || u.indexOf('@main/') >= 0 ? '正式集中索引' : '实验集中索引';
        var t = this._fetchTextUrl(u + sep + 't=' + Date.now(), 'catalog-index.json', label);
        return { text: t, source: label };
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
          indexUpdatedAt: String(parsed.indexUpdatedAt || parsed.updated || computeManifestUpdated(parsed.manifest, parsed.channels)),
          source: fetched.source
        });
        return {
          ok: true,
          fresh: true,
          unified: true,
          usingCache: false,
          source: saved.source,
          syncedAt: saved.syncedAt,
          indexUpdatedAt: saved.indexUpdatedAt,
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
        indexUpdatedAt: computeManifestUpdated(x, nextChannels),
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
        indexUpdatedAt: savedPartial.indexUpdatedAt,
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
        syncedAt: Date.now(),
        indexUpdatedAt: computeManifestUpdated(bundle.manifest, nextChannels),
        source: bundle.source || '按需刷新频道'
      });
      return { ok: true, meta: meta };
    } catch (e) {
      return { ok: false, error: String(e && e.message || e) };
    }
  };

  R.clearCatalogCacheOnly = function () {
    deleteFileIfExists(this.tiankongCatalogCachePath);
    try { clearItem(this.unifiedCatalogKey); } catch (e) {}
    try { clearItem(this.unifiedSyncErrKey); } catch (e2) {}
    try { this.clearManifestCache(); } catch (e3) {}
    resetMem();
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

  // Context-free lazyRule actions (bind explicit ?rule= so fba.parseLazyRule runs in the right rule context!)
  function syncActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.syncCatalog !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    var loading = false;
    try {
      showLoading('正在同步目录与版本…');
      loading = true;
      var x = r.syncCatalog();
      if (r.clearPresenceCache) r.clearPresenceCache();
      if (x && x.ok && typeof r.refreshPresenceSnapshot === 'function' && (!r.installProbeEnabled || r.installProbeEnabled())) {
        try { r.refreshPresenceSnapshot(); } catch (pe) {}
      }
      hideLoading();
      loading = false;
      if (!x || !x.ok) return 'toast://同步失败，已保留旧缓存：' + String(x && x.error || '网络异常');
      try { refreshPage(false); } catch (re) {}
      if (x.unified) return 'toast://目录与版本已同步（索引 ' + String(x.indexUpdatedAt || '--') + '）';
      return 'toast://主目录已同步（版本详情可按需刷新）';
    } catch (e) {
      if (loading) try { hideLoading(); } catch (he) {}
      return 'toast://同步异常：' + String(e && e.message || e);
    }
  }
  function importActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.importRule !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    return r.importRule(a);
  }
  function openActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.findById !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    var x = r.findById(a, false);
    return x ? r.openRule(x) : 'toast://规则不存在';
  }
  function refreshChannelActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.refreshChannel !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    showLoading('正在刷新版本…');
    var res = r.refreshChannel(a);
    hideLoading();
    if (!res || !res.ok) return 'toast://刷新失败，保留旧数据：' + String(res && res.error || '网络异常');
    try { refreshPage(false); } catch (re) {}
    return 'toast://版本列表已更新';
  }
  function toggleFavActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.toggleFav !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    var x = r.findById(a, false);
    if (!x) return 'toast://规则不存在';
    var on = r.toggleFav(x);
    try { refreshPage(false); } catch (re) {}
    return 'toast://' + (on ? '已收藏' : '已取消收藏');
  }
  function removeInstalledActionFn(a) {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.removeInstalled !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    r.removeInstalled(a);
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清除本地版本记录';
  }
  function clearSearchActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.clearSearchHistory !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    r.clearSearchHistory();
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清空搜索历史';
  }
  function clearHistoryActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.clearImportHistory !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    r.clearImportHistory();
    r.clearRecent();
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清空历史记录';
  }
  function clearCacheActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.clearCatalogCacheOnly !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    r.clearCatalogCacheOnly();
    try { refreshPage(false); } catch (re) {}
    return 'toast://已清理目录缓存（用户数据与本地程序未受影响）';
  }
  function toggleProbeActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.setSetting !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    var cur = r.installProbeEnabled && r.installProbeEnabled();
    r.setSetting('install_probe', cur ? '0' : '1');
    try { refreshPage(false); } catch (re) {}
    return 'toast://已' + (cur ? '关闭' : '开启') + '按需安装探测';
  }

  R.workspaceStaticAction = function (kind) {
    if (String(kind || '') !== 'sync') {
      return typeof origWorkspaceStaticAction === 'function' ? origWorkspaceStaticAction.call(this, kind) : 'hiker://empty';
    }
    return $(this.workspaceActionUrl('sync')).lazyRule(syncActionFn);
  };
  R._storeImportLazy = function (raw) { return $(this.workspaceActionUrl('import')).lazyRule(importActionFn, JSON.stringify(raw)); };
  R._storeOpenLazy = function (id) { return $(this.workspaceActionUrl('open')).lazyRule(openActionFn, String(id || '')); };
  R._storeFavLazy = function (id) { return $(this.workspaceActionUrl('fav')).lazyRule(toggleFavActionFn, String(id || '')); };
  R._storeRefreshChLazy = function (id) { return $(this.workspaceActionUrl('refresh-ch')).lazyRule(refreshChannelActionFn, String(id || '')); };
  R._storeRemoveInstLazy = function (id) { return $(this.workspaceActionUrl('clear-rec')).lazyRule(removeInstalledActionFn, String(id || '')); };
  R._storeClearCacheLazy = function () { return $(this.workspaceActionUrl('clear-cache')).lazyRule(clearCacheActionFn); };
  R._storeClearHistoryLazy = function () { return $(this.workspaceActionUrl('clear-history')).lazyRule(clearHistoryActionFn); };
  R._storeToggleProbeLazy = function () { return $(this.workspaceActionUrl('toggle-probe')).lazyRule(toggleProbeActionFn); };

  // ---- Native App Store UI Helpers (V8 Compact + High-Contrast + Dark-Mode Safe) ----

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
    var isSelf = String(item.id || '') === 'rule-repo';
    var group = String(item.entryType || '') === 'channel-group' || !!(item.raw && item.raw.channelsPath);
    var st = (useLivePresence && !group && !isSelf) ? self.nativeStatusMeta(item) : self.fastStatusMeta(item);
    var fav = !!self._fastFavSet()[String(item.id || '')];
    var ver = self.nativeVersionText(item);
    // Bold title uses Hiker default foreground color -> high contrast in both light & dark modes!
    var titleText = '<b>' + escHtml(String(item.name || '未命名')) + '</b>' + (fav ? ' ★' : '');
    // Hiker 8.83 avatar is single-line: left=title, right=desc. Keep desc <=6 chars so it never overlaps!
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

    // Compact single-line subtitle (cuts per-card height by ~35% vs 2-line rich_text!)
    var catText = isUpgradeHelper(item) ? '升级工具' : catLabel(item.category, item.categoryName);
    var verPart = isSelf ? ('本地 ' + self.tiankongLocalVersion + ' · 基线 ' + ver) : ('v' + ver);
    var brief = shortText(isSelf ? '本地优先运行 · 点击查看版本中心' : (item.desc || item.subCategory || ''), 20);
    var metaLine = '<font color="' + COLOR_PRIMARY + '">' + escHtml(catText) + '</font>'
      + ' <font color="' + COLOR_MUTED + '">· ' + escHtml(verPart) + (brief ? ' · ' + escHtml(brief) : '') + '</font>';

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
          lineSpacing: 0,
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

  // ---- Page 1: Fast Compact Native App Store Homepage ----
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
      extra: { titleVisible: true, defaultValue: '' }
    });

    // 2. Compact 4-item management shortcuts (<=3 Chinese chars so text_4 never truncates)
    d.push({ title: '同步', col_type: 'text_4', url: this.workspaceStaticAction('sync'), extra: { lineVisible: false } });
    d.push({ title: '已安装', col_type: 'text_4', url: 'hiker://page/ruleRepoCategory?rule=&simple=true&view=installed', extra: { lineVisible: false, pageTitle: '已安装规则' } });
    d.push({ title: '更新', col_type: 'text_4', url: 'hiker://page/ruleRepoUpdates?rule=&simple=true', extra: { lineVisible: false, pageTitle: '更新与版本中心' } });
    d.push({ title: '管理', col_type: 'text_4', url: 'hiker://page/ruleRepoSettings?rule=&simple=true', extra: { lineVisible: false, pageTitle: '管理与设置' } });

    // 3. Dynamic non-empty category tabs (scroll_button is plain text in Hiker 8.83)
    var activeCat = String(getMyVar('hc_tk_home_cat', 'all') || 'all');
    var cats = buildDynamicCategories(items);
    var favCount = Object.keys(this._fastFavSet()).length;
    if (favCount > 0) cats.push({ id: 'favorites', label: '★ 收藏', count: favCount });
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

    // 4. Filter items & separate regular apps from legacy upgrade tools
    var favSet = this._fastFavSet();
    var regular = [], helpers = [];
    for (var fi = 0; fi < items.length; fi++) {
      var it = items[fi];
      var hit = false;
      if (activeCat === 'all') hit = true;
      else if (activeCat === 'favorites') hit = !!favSet[String(it.id || '')];
      else hit = String(it.category || 'other') === activeCat;
      if (!hit) continue;
      if (isUpgradeHelper(it)) helpers.push(it);
      else regular.push(it);
    }

    // 5. Compact status bar distinguishing index publish time vs device sync time
    var syncMeta = this.catalogSyncMeta();
    var totalShown = regular.length + helpers.length;
    var statusText = '<font color="' + COLOR_MUTED + '">本地 ' + this.tiankongLocalVersion + ' · 共 ' + totalShown + ' 项 · ' + escHtml(syncMeta.shortBar) + '</font>';
    if (syncMeta.lastError) {
      statusText += '<br><font color="' + COLOR_WARN + '">上次同步失败（已保留旧缓存）：' + escHtml(shortText(syncMeta.lastError, 40)) + '</font>';
    }
    d.push({
      title: statusText,
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { textSize: 12, lineSpacing: 0, lineVisible: true }
    });

    // 6. Store rule list (regular apps first, legacy upgrade tools grouped cleanly at bottom)
    if (!totalShown) {
      d.push({
        title: '当前分类暂无规则',
        desc: '点击上方「同步」或切换其他分类',
        col_type: 'text_center_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    } else {
      for (var ri = 0; ri < regular.length; ri++) {
        pushStoreCard(d, this, regular[ri], false);
      }
      if (helpers.length) {
        d.push({
          title: '<font color="' + COLOR_MUTED + '"><b>历史 / 辅助升级入口（' + helpers.length + '）</b></font>',
          col_type: 'rich_text',
          url: 'hiker://empty',
          extra: { textSize: 12, lineVisible: false }
        });
        for (var hi = 0; hi < helpers.length; hi++) {
          pushStoreCard(d, this, helpers[hi], false);
        }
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
      setResult([{ title: '未找到该规则', desc: '目录可能已更新，请返回首页重新同步。', col_type: 'text_center_1', url: 'hiker://empty' }]);
      return;
    }

    setPageTitle(item.name || '规则详情');
    var d = [];
    var isSelf = String(item.id || '') === 'rule-repo';
    var group = String(item.entryType || '') === 'channel-group' || !!(item.raw && item.raw.channelsPath);
    var fav = this.isFav(item);
    var syncMeta = this.catalogSyncMeta();
    var heroVer = isSelf ? ('本地 ' + this.tiankongLocalVersion) : ('v' + this.nativeVersionText(item));

    // Hero (short right desc so title never truncates on single-line avatar)
    d.push({
      title: '<b>' + escHtml(String(item.name || '未命名')) + '</b>' + (fav ? ' ★' : ''),
      desc: '<font color="' + (isSelf ? COLOR_SUCCESS : COLOR_PRIMARY) + '"><b>' + escHtml(heroVer) + '</b></font>',
      img: this.iconOf(item),
      pic_url: this.iconOf(item),
      col_type: 'avatar',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });

    if (item.desc) {
      d.push({
        title: escHtml(item.desc),
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { textSize: 13, lineSpacing: 3, lineVisible: false }
      });
    }

    // Dedicated Local Runtime Status card when viewing rule-repo itself!
    if (isSelf) {
      var selfInfo = this.selfRuntimeInfo();
      var runtimeLines = [
        '<b>当前本地运行状态</b>',
        '实际运行版本：<font color="' + COLOR_SUCCESS + '"><b>本地实验版 ' + escHtml(selfInfo.localVersion) + '</b></font>',
        '业务代码基线：' + escHtml(selfInfo.baselineVersion),
        '远端分发版本：' + escHtml(selfInfo.distVersion),
        '运行模式：' + escHtml(selfInfo.runMode),
        '本地 Core：' + escHtml(selfInfo.coreKb) + ' · 校验 ' + escHtml(selfInfo.coreSha8) + ' · 安装于 ' + escHtml(selfInfo.installedAtText)
      ];
      d.push({
        title: runtimeLines.join('<br>'),
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { textSize: 12, lineSpacing: 3, lineVisible: true }
      });
    }

    // Primary actions (clear distinction between single-app open/import vs channel-group refresh/fav)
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

    // Metadata summary (for non-self items or sync metadata)
    var localVer = isSelf ? ('本地实验版 ' + this.tiankongLocalVersion) : (this.installedVersion(item) || '未记录');
    var infoLines = [
      '分类：' + catLabel(item.category, item.categoryName) + (item.subCategory ? ' / ' + item.subCategory : ''),
      '运行方式：' + (isSelf ? '本地优先（当前实验版） / 远端分发（正式版）' : (item.mode === 'remote' ? '远程规则' : '本地规则')),
      '本地记录：' + localVer,
      '索引发布：' + syncMeta.indexUpdatedAt + ' · 本机同步：' + syncMeta.deviceSyncedText
    ];
    d.push({
      title: '<font color="' + COLOR_MUTED + '">' + escHtml(infoLines.join('\n')).replace(/\n/g, '<br>') + '</font>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { textSize: 12, lineSpacing: 2, lineVisible: true }
    });

    // Version Center for channel-group rules
    if (group) {
      var meta = this.channelMeta(item);
      var channels = meta && Array.isArray(meta.channels) ? meta.channels : [];
      d.push({
        title: '<b>版本中心（共 ' + channels.length + ' 个可用版本 · 点击导入）</b>',
        col_type: 'rich_text',
        url: 'hiker://empty',
        extra: { textSize: 13, lineVisible: false }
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
          var chTitle = '【' + chTag + '】' + String(ch.displayVersion || ch.version || '--');
          var descParts = [];
          if (ch.updatedAt) descParts.push('更新：' + ch.updatedAt);
          if (ch.desc) descParts.push(shortText(ch.desc, 68));
          if (Array.isArray(ch.highlights) && ch.highlights.length) {
            descParts.push('亮点：' + ch.highlights.slice(0, 3).join(' · '));
          }
          d.push({
            title: chTitle,
            desc: descParts.join('\n'),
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
      extra: { defaultValue: kw, titleVisible: true }
    });

    if (!kw) {
      var hist = this.searchHistory();
      if (hist.length) {
        d.push({ title: '<b>最近搜索</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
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
        d.push({ title: '清空搜索历史', col_type: 'text_center_1', url: $('#noLoading#').lazyRule(clearSearchActionFn) });
      } else {
        d.push({ title: '输入关键词开始搜索', desc: '离线可直接搜索全部已缓存规则', col_type: 'text_center_1', url: 'hiker://empty' });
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
      title: '<font color="' + COLOR_MUTED + '">关键词「' + escHtml(kw) + '」找到 ' + matched.length + ' 个结果</font>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { textSize: 12, lineVisible: true }
    });

    if (!matched.length) {
      d.push({ title: '未找到匹配规则', desc: '换个关键词试试，或返回首页同步最新目录', col_type: 'text_center_1', url: 'hiker://empty' });
    } else {
      for (var mi = 0; mi < matched.length; mi++) pushStoreCard(d, this, matched[mi], false);
    }
    setResult(d);
  };

  // ---- Page 4: Installed / Favorites View ----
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

    setPageTitle('已安装规则');
    this.clearPresenceCache && this.clearPresenceCache();
    var installed = [];
    for (var i = 0; i < all.length; i++) {
      var x = all[i];
      if (this.actualInstalled ? this.actualInstalled(x) : !!this.installedVersion(x)) installed.push(x);
    }
    d.push({
      title: '<font color="' + COLOR_MUTED + '">已检测到 ' + installed.length + ' 个已安装或有记录的规则（按需探测，不影响首页速度）</font>',
      col_type: 'rich_text',
      url: 'hiker://empty',
      extra: { textSize: 12, lineVisible: true }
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
      desc: syncMeta.label + (syncMeta.lastError ? '\n上次失败：' + shortText(syncMeta.lastError, 40) : ''),
      col_type: 'text_1',
      url: this.workspaceStaticAction('sync'),
      extra: { lineVisible: true }
    });

    var updatable = [], groups = [];
    for (var i = 0; i < all.length; i++) {
      var x = all[i];
      var isGroup = String(x.entryType || '') === 'channel-group' || !!(x.raw && x.raw.channelsPath);
      if (isGroup) groups.push(x);
      else if (this.fastStatusMeta(x).label === '可更新') updatable.push(x);
    }

    d.push({ title: '<b>可更新规则（' + updatable.length + '）</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
    if (!updatable.length) {
      d.push({ title: '当前已记录规则均无待更新项', desc: '点击上方按钮可联网检查最新集中索引', col_type: 'text_center_1', url: 'hiker://empty' });
    } else {
      for (var ui = 0; ui < updatable.length; ui++) pushStoreCard(d, this, updatable[ui], false);
    }

    d.push({ title: '<b>多版本规则（版本中心 · ' + groups.length + '）</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
    for (var gi = 0; gi < groups.length; gi++) pushStoreCard(d, this, groups[gi], false);

    setResult(d);
  };

  // ---- Page 6: History ----
  R.historyPage = function () {
    resetMem();
    setPageTitle('安装与使用历史');
    var d = [];
    var imports = this.importHistory();
    var recents = this.readList(this.recentKey);

    d.push({ title: '<b>最近导入（' + imports.length + '）</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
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

    d.push({ title: '<b>最近访问（' + recents.length + '）</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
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
    var selfInfo = this.selfRuntimeInfo();
    var probeOn = this.installProbeEnabled ? this.installProbeEnabled() : true;
    var d = [];

    d.push({
      title: '<font color="' + COLOR_SUCCESS + '"><b>当前运行：本地实验版 ' + escHtml(selfInfo.localVersion) + '</b></font> · <font color="' + COLOR_MUTED + '">基线 ' + escHtml(selfInfo.baselineVersion) + ' · Core ' + escHtml(selfInfo.coreKb) + '</font>',
      col_type: 'rich_text',
      url: 'hiker://page/ruleRepoAbout?rule=&simple=true',
      extra: { textSize: 12, lineVisible: true }
    });

    d.push({ title: '<b>常用管理</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
    d.push({ title: '我的收藏', desc: '查看已收藏的规则（' + this.favIds().length + ' 项）', col_type: 'text_1', url: 'hiker://page/ruleRepoCategory?rule=&simple=true&view=favorites', extra: { pageTitle: '我的收藏' } });
    d.push({ title: '安装与使用历史', desc: '查看最近导入和打开记录', col_type: 'text_1', url: 'hiker://page/ruleRepoHistory?rule=&simple=true', extra: { pageTitle: '安装与使用历史' } });
    d.push({ title: '同步规则目录与版本', desc: syncMeta.label, col_type: 'text_1', url: this.workspaceStaticAction('sync') });

    d.push({ title: '<b>本地程序与缓存</b>', col_type: 'rich_text', url: 'hiker://empty', extra: { textSize: 13, lineVisible: false } });
    d.push({ title: '本地文件修复与更新', desc: '重新安装、升级或修复 ' + selfInfo.corePath + '（不删用户数据）', col_type: 'text_1', url: 'hiker://page/ruleRepoUpdate?rule=&simple=true', extra: { pageTitle: '本地安装与更新' } });
    d.push({ title: '清理目录缓存', desc: '仅清理远程同步的目录缓存并恢复内置快照；绝不删除本地程序、收藏与历史', col_type: 'text_1', url: $('#noLoading#').lazyRule(clearCacheActionFn) });
    d.push({ title: '已安装状态探测：' + (probeOn ? '已开启' : '已关闭'), desc: '仅在「已安装」和「详情」页按需探测，首页不执行逐项探测', col_type: 'text_1', url: $('#noLoading#').lazyRule(toggleProbeActionFn) });
    d.push({ title: '关于本地实验版 ' + selfInfo.localVersion, desc: '查看本地版本、Core 校验、同步状态与升级机制', col_type: 'text_1', url: 'hiker://page/ruleRepoAbout?rule=&simple=true', extra: { pageTitle: '关于规则仓库' } });

    setResult(d);
  };

  // ---- Page 8: About & Runtime Diagnostics ----
  R.aboutPage = function () {
    resetMem();
    setPageTitle('关于规则仓库');
    var syncMeta = this.catalogSyncMeta();
    var selfInfo = this.selfRuntimeInfo();
    var d = [
      {
        title: 'Tiankong 规则仓库 · 本地实验版 ' + selfInfo.localVersion,
        desc: '实际运行版本：本地实验版 ' + selfInfo.localVersion
          + '\n业务代码基线：Stable ' + selfInfo.baselineVersion + '（已裁剪 25 个遗留 WebView/UI 模块）'
          + '\n远端分发版本：' + selfInfo.distVersion
          + '\n运行模式：' + selfInfo.runMode,
        col_type: 'long_text',
        url: 'hiker://empty'
      },
      {
        title: '本地 Core 文件状态',
        desc: '路径：' + selfInfo.corePath
          + '\n大小：' + selfInfo.coreKb + (selfInfo.coreBytes ? '（' + selfInfo.coreBytes + ' 字节）' : '')
          + '\n校验前缀：' + selfInfo.coreSha8
          + '\n最近安装时间：' + selfInfo.installedAtText,
        col_type: 'long_text',
        url: 'hiker://empty'
      },
      {
        title: '集中目录同步状态',
        desc: '索引发布时间：' + syncMeta.indexUpdatedAt
          + '\n本机最近同步：' + syncMeta.deviceSyncedText
          + (syncMeta.source ? '\n同步来源：' + syncMeta.source : '')
          + (syncMeta.lastError ? '\n最近失败：' + syncMeta.lastError : ''),
        col_type: 'long_text',
        url: 'hiker://empty'
      },
      {
        title: '覆盖升级机制说明',
        desc: '原版海阔视界导入新规则时不会触发自动回调。重新导入新版口令后，首次打开将自动比对本地 Core 与目标版本，引导一键备份升级并完整保留用户数据。',
        col_type: 'long_text',
        url: 'hiker://empty'
      }
    ];
    setResult(d);
  };
})(HikerRuleRepo,"{\"schema\":8,\"revision\":\"202609152300\",\"name\":\"天空的海阔云仓库\",\"updated\":\"2026-12-05 23:39\",\"taxonomy\":{\"categories\":[{\"id\":\"tools\",\"name\":\"工具\"},{\"id\":\"video\",\"name\":\"视频\"},{\"id\":\"comic\",\"name\":\"漫画\"},{\"id\":\"cloud\",\"name\":\"网盘\"},{\"id\":\"aggregate\",\"name\":\"聚合\"}],\"tagOrder\":[\"远程\",\"测试\",\"本地\",\"搜索\",\"收藏\",\"评论\",\"漫画\",\"多画质\",\"短剧\",\"演员\",\"标签\",\"管理\",\"版本\",\"界面\"]},\"items\":[{\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"version\":\"Stable 4.0.2\",\"desc\":\"Tiankong 规则仓库 V4.0.0 正式版（Build 500）：本地优先运行、集中版本索引同步、现代应用商店 UI 与安全覆盖升级，保留 V3.5.5 救援恢复入口。\",\"path\":\"apps/tools/rule-repo/rule_repo_local_v402.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/tools/rule-repo/channels.json\",\"category\":\"tools\",\"categoryName\":\"工具\",\"subCategory\":\"仓库管理\",\"tags\":[\"远程\",\"测试\",\"管理\",\"搜索\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"sort\":0,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"id\":\"rule-repo-test-upgrade\",\"name\":\"规则仓库 RC25 升级\",\"version\":\"Test 3.5.6-rc25 · Build415\",\"desc\":\"从 RC24 覆盖升级到 RC25。RC25 专门修复导入普通小程序时前台长时间阻塞；升级后导入动作交给海阔原生远程导入器。\",\"path\":\"apps/tools/rule-repo/rule_repo_test_v162.txt\",\"entryType\":\"single\",\"category\":\"tools\",\"categoryName\":\"工具\",\"subCategory\":\"仓库管理\",\"tags\":[\"远程\",\"测试\",\"管理\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":0.1,\"featured\":false,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"version\":\"Stable 1.9.0 / Test 2.0.0\",\"desc\":\"黄豆短剧 V2.0.0 正式版（Build 20000）：已完成 Tiankong 本地优先迁移，程序代码与图标全部本地化运行，保留全部原有功能与用户数据。\",\"path\":\"apps/video/huangdou/huangdou_remote_v2.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huangdou/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短剧\",\"tags\":[\"远程\",\"测试\",\"本地\",\"短剧\",\"专题\",\"搜索\",\"收藏\",\"历史\",\"界面\",\"版本\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"sort\":10,\"featured\":true,\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"},{\"id\":\"mdai\",\"name\":\"麻豆AI\",\"version\":\"Stable 2.8.0 / Test 2.9.0-test.2 / Local 2.6.3\",\"desc\":\"Test 2.9.0-test.2 / Build29002 按开发指南 2.12 从 Stable 2.8.0 重建显式 Core/Community/UI/Page 模块：发现 Feed + 片库 Catalog、视频/帖子只读评论、详情简介/评论同页 Tab、搜索状态机；Test2 已修复短剧详情选集 sel/count/rk 作用域回归。Stable 2.8.0 与 Local 2.6.3 保持不变。\",\"path\":\"apps/video/mdai/mdai_remote_v2.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/mdai/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"本地\",\"视频\",\"短剧\",\"评论\",\"收藏\",\"界面\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-27\",\"sort\":20,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/mdai_official.png\"},{\"id\":\"madou\",\"name\":\"麻豆传媒\",\"version\":\"Stable 0.1.0 / Test 0.1.0-test.13\",\"desc\":\"Stable 0.1.0 / Build10114 由 Test13 晋级；保留标签、相关推荐、详情缓存、收藏历史及已验证播放链。\",\"path\":\"apps/video/madou/madou_remote_stable_v1_b10114.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/madou/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":25,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg?v=2026082401\"},{\"id\":\"hanime1\",\"name\":\"Hanime1\",\"version\":\"Stable 2.0.1 / Test 2.0.0-test.40\",\"desc\":\"Stable 2.0.1 / Build20040 已阶段性晋级；搜索链恢复，账号、片单、头像、更多回复和整体 UI 继续在 Test 迭代。\",\"path\":\"apps/video/hanime1/hanime1_remote_stable_v6_b20040.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/hanime1/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"动漫漫画\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"多画质\",\"收藏\",\"评论\",\"演员\",\"标签\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-22\",\"sort\":30,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"},{\"id\":\"acfun\",\"name\":\"ACFun\",\"version\":\"Stable 0.4.9 / Test 1.0.0-alpha11 / Web 1.2.0-web3\",\"desc\":\"正式版、原生协议研究 Test 与网页兜底 Web 三线并存；Web3 保留海阔原生首页/分类/搜索/详情与 APP 风格 Flutter H5 终端。\",\"path\":\"apps/video/acfun/acfun_remote_v5.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/acfun/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"评论\",\"收藏\",\"标签\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":40,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"id\":\"acfun-web\",\"name\":\"ACFun·网页版\",\"version\":\"Web 1.2.0-web3 · Build 11003\",\"desc\":\"ACFun 网页兜底 Web3；主界面为海阔原生 UI，最终视频/漫画终端使用 APP 风格 Flutter H5。\",\"path\":\"apps/video/acfun/acfun_remote_web_v120.txt\",\"entryType\":\"single\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"视频\",\"漫画\",\"搜索\",\"收藏\",\"评论\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":41,\"featured\":false,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"version\":\"Test 0.1.0-test.20\",\"desc\":\"Test20 补齐排行榜、创作者、小说、有声、社区与漫画阅读链，保留已验证的封面与免费长视频/试看链。\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_remote_test_v20_b10120.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tangtoutiao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"评论\",\"漫画\",\"多画质\",\"分类\",\"小说\",\"有声\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":45,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\"},{\"id\":\"javbus\",\"name\":\"JavBus\",\"version\":\"Stable 2.0.0 / Test 2.0.1-test.1\",\"desc\":\"Stable 2.0.0 / Build20005 继续冻结；Test 2.0.1-test.1 / Build20101 的 Local-First Runtime 已获用户基础实机确认正常（12 源、106804 bytes）；Shared Playback 与域名控制面均已进入本地包。\",\"path\":\"apps/video/javbus/javbus_remote_v2_b20005.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javbus/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"演员\",\"收藏\",\"搜索\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":50,\"featured\":true,\"icon\":\"https://www.javbus.com/favicon.ico\"},{\"id\":\"myav\",\"name\":\"MyAv\",\"version\":\"Stable 0.1.0 / Test 0.1.1-test.1\",\"desc\":\"Stable 0.1.0 / Build10112 继续冻结；Test 0.1.1-test.1 / Build10201 的 Local-First Runtime 已获用户基础实机确认正常（28 源、152195 bytes）；Shared Playback 与应用图标均已进入本地包，完整业务回归仍未宣称通过。\",\"path\":\"apps/video/myav/myav_remote_stable_v1_b10112.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/myav/channels.json\",\"category\":\"video\",\"categoryName\":\"影视资料\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":55,\"featured\":true,\"icon\":\"https://thumbsnap.com/i/uc3CZiMx.jpg\"},{\"id\":\"pornhub\",\"name\":\"Pornhub\",\"version\":\"Stable 0.1.0 / Test 0.1.1-test.2\",\"desc\":\"Stable 0.1.0 / Build10108 继续冻结。Test1 / Build10201 首装被远程残留硬门禁拦截并冻结；Test2 / Build10202 使用精确源码 marker、确定性 C.bootstrap/资产根本地化和逐模块残留定位，31 源闭包不变，等待实机验证。\",\"path\":\"apps/video/pornhub/pornhub_remote_stable_v2_b10108.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/pornhub/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\",\"评论\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-25\",\"sort\":57,\"featured\":true,\"icon\":\"https://www.pornhub.com/favicon.ico\"},{\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"version\":\"Stable 3.9.42 / Test 3.9.45-test.7 / Local 3.9.41\",\"desc\":\"Stable 3.9.42 继续冻结；Test 3.9.45-test.7 / Build2026082904 修正资讯对象字段显示和正文图文顺序，并将资讯从更多页移到首页内容频道最后。\",\"path\":\"cloud/javdb/v3.9.42/javdb_v3.9.42_cloud.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javdb/channels.json\",\"category\":\"video\",\"categoryName\":\"影视资料\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"本地\",\"搜索\",\"标签\",\"评论\",\"收藏\",\"演员\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-29\",\"sort\":60,\"featured\":true,\"icon\":\"https://javdb.com/favicon.ico\"},{\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"version\":\"Stable 0.1.0 / Test 0.1.0-test.5\",\"desc\":\"Stable 0.1.0 / Build10106 已晋级；保留图片解密、图文详情、HLS 播放、评论楼中楼、搜索、分类、本地收藏和历史。\",\"path\":\"apps/video/51chigua/51chigua_remote_stable_v1_b10106.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/51chigua/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"远程\",\"测试\",\"搜索\",\"收藏\",\"评论\",\"视频\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":58,\"featured\":true,\"icon\":\"https://51cg1.com/favicon.ico\"},{\"id\":\"911baoliao\",\"name\":\"911爆料\",\"version\":\"Test 0.1.0-test.3\",\"desc\":\"Test3 使用 jsDelivr/WebRaw/Raw 多镜像回退，修复 raw GitHub 不可达造成的 Bootstrap 启动失败。\",\"path\":\"apps/video/911baoliao/911baoliao_remote_test_v3_b10103.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/911baoliao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"爆料资讯\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":58.5,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/911baoliao/assets/icon.svg?v=10103\"},{\"id\":\"xvideos\",\"name\":\"XVideos\",\"version\":\"Test 0.1.1-test.1\",\"desc\":\"Test 0.1.1-test.1 / Build10201 基于 Test7 / Build10107 原业务链完成 Local-First 迁移：15 层业务模块 + Local Overlay + 24 个 SVG 共 40 源进入本地 Runtime，历史 lazyRule Bootstrap 重入改走本地 Shim；等待实机验证。\",\"path\":\"apps/video/xvideos/xvideos_remote_test_localfirst_v1_b10201.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xvideos/channels_v8_b10201_r1.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\",\"评论\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-26\",\"sort\":59,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/xvideos/assets/brand.svg?v=2026082528\"},{\"id\":\"tangxincyuan\",\"name\":\"溏心次元\",\"version\":\"Test 0.1.0-test.5\",\"desc\":\"Test5 使用原生请求 + WebView 浏览器环境双传输层应对 Cloudflare；不伪造 clearance、不破解验证码。\",\"path\":\"apps/video/tangxincyuan/tangxincyuan_remote_test_v6_b10105.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tangxincyuan/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"分类\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"sort\":59.5,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608235\"},{\"id\":\"javmenu\",\"name\":\"JavMenu\",\"version\":\"Test 0.1.0-test.3\",\"desc\":\"Test3 延续重构后的列表、发现、女优榜、详情演员/标签与共享播放链，并继续修复解析兼容。\",\"path\":\"apps/video/javmenu/javmenu_remote_test_v3_b10103.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javmenu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"sort\":59.8,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/javmenu/assets/icon.svg?v=10103\"},{\"id\":\"18av\",\"name\":\"18AV\",\"version\":\"Test 0.1.0-test.4\",\"desc\":\"Test4 修复 Rhino 正则重复上限导致的启动失败，保留二级路由隔离、详情/播放重构、搜索、评分与图片解析。\",\"path\":\"apps/video/18av/18av_remote_test_v4_b10104.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/18av/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"小说\",\"界面\",\"版本\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"sort\":59.7,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\"},{\"id\":\"yeshe\",\"name\":\"夜社短剧\",\"version\":\"Test 0.1.0-test.6\",\"desc\":\"Test6 修正分类名与媒体类型不一致：有声/写真实际按视频播放；漫画独立为图片阅读，详情取消超大预览并新增纵向 Reader；小说继续文本链。\",\"path\":\"apps/video/yeshe/yeshe_remote_test_v6_b10106.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/yeshe/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短剧\",\"tags\":[\"远程\",\"测试\",\"视频\",\"短剧\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"漫画\",\"小说\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-08-29\",\"sort\":46,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@c5ef26fb06a13904b6ce9830a179cacdbfa8cb04/apps/video/yeshe/assets/icon_v1.svg\"},{\"id\":\"xchina\",\"name\":\"小黄书\",\"version\":\"Test 0.1.0-test.6 · Build 10106\",\"desc\":\"Test6 测试入口；先以单版本卡片接入规则仓库，避免首页同步加载额外 channels 元数据。小说、漫画、套图/自拍、视频及 X5 live Cookie 逻辑保持 Test6 不变。\",\"path\":\"apps/video/xchina/xchina_remote_test_v6_b10106.txt\",\"entryType\":\"single\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"分类\",\"小说\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-09-15\",\"sort\":59.75,\"featured\":false,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xchina/assets/icon.png\"}]}","{\"apps/tools/rule-repo/channels.json\":{\"schema\":4,\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-05 23:39\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"version\":\"4.0.2\",\"build\":503,\"displayVersion\":\"正式版 4.0.2 · Build 503\",\"path\":\"apps/tools/rule-repo/rule_repo_local_v402.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"recommended\":true,\"desc\":\"正式版 4.0.2：集成跨上下文文件缓存同步（catalog-cache.json）、严格双通道管理、Tiankong Design System 现代应用商店 UI 与精简本地核心。\",\"highlights\":[\"跨上下文文件缓存同步（彻底修复同步刷新）\",\"本地优先零联网启动\",\"Tiankong Design System 现代 UI\",\"严格正式/测试双通道同名互覆盖\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"rule-repo-test\",\"name\":\"我的规则仓库\",\"version\":\"4.0.2-test.1\",\"baseVersion\":\"4.0.1\",\"targetVersion\":\"4.0.2\",\"build\":502,\"displayVersion\":\"测试版 4.0.2-test.1 · Build 502 · 跨上下文文件缓存同步\",\"path\":\"apps/tools/rule-repo/rule_repo_test_v402_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"recommended\":false,\"desc\":\"彻底修复 WebView 同步不生效问题：集中目录缓存改存本地文件 catalog-cache.json（跨上下文共享），所有动作显式绑定 ?rule=我的规则仓库，内置最新目录种子；与正式版同名可直接互相覆盖升级/回退。\",\"highlights\":[\"修复 WebView 跨上下文同步失效\",\"目录缓存独立文件 catalog-cache.json\",\"严格双通道（正式/测试同名互覆盖）\",\"内置最新目录与版本种子\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"}]},\"apps/video/huangdou/channels.json\":{\"schema\":4,\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-05 23:27\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"version\":\"1.9.0\",\"build\":19006,\"displayVersion\":\"正式版 1.9.0 · Build 19006\",\"path\":\"apps/video/huangdou/huangdou_remote_v2.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"当前已真机验证的稳定正式版。\",\"highlights\":[\"原 1.9.0 稳定正式版\",\"可与测试版 2.0.0 同名互覆盖回退\"],\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huangdou-test\",\"name\":\"黄豆短剧\",\"version\":\"2.0.0\",\"baseVersion\":\"1.9.0\",\"targetVersion\":\"2.0.0\",\"build\":20000,\"displayVersion\":\"测试版 2.0.0 · Build 20000 · Tiankong 本地优先\",\"path\":\"apps/video/huangdou/huangdou_local_v200.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"recommended\":false,\"desc\":\"Tiankong 本地优先迁移测试版：完整业务代码与 4 个本地 SVG 图标内联至 hiker://files/tiankong/黄豆短剧/main.js，零 GitHub 启动依赖；待真机验收通过后晋级正式版。\",\"highlights\":[\"本地优先零 GitHub 启动\",\"完整内联 1.9.0 业务模块与播放链\",\"与正式版同名可直接覆盖升级/回退\",\"保留全部收藏与观看记录\"],\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"}]},\"apps/video/mdai/channels.json\":{\"schema\":4,\"id\":\"mdai\",\"name\":\"麻豆AI\",\"versionPolicy\":\"stable-test-local-lineage-v1\",\"updatedAt\":\"2026-08-27 00:24\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"mdai\",\"name\":\"麻豆AI\",\"version\":\"2.8.0\",\"build\":28003,\"displayVersion\":\"Stable 2.8.0 · Remote\",\"path\":\"apps/video/mdai/mdai_remote_v2.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"2.8 产品级 UI 重构正式版 · 当前稳定恢复基线\",\"highlights\":[\"Stable 2.8.0 保持冻结\",\"真实 PNG 官方图标已固化\",\"正式/测试同名覆盖\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/mdai_official.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"mdai-test\",\"name\":\"麻豆AI\",\"version\":\"2.9.0-test.2\",\"baseVersion\":\"2.8.0\",\"targetVersion\":\"2.9.0\",\"build\":29002,\"displayVersion\":\"Test 2.9.0-test.2 · UI + Comments\",\"path\":\"apps/video/mdai/mdai_remote_test_v11.txt\",\"mode\":\"remote-local-first-native-require\",\"updatedAt\":\"2026-08-27\",\"recommended\":false,\"desc\":\"开发指南 2.12 重构版 · 修复短剧详情选集 sel 作用域回归\",\"highlights\":[\"从 Stable 2.8.0 重建显式 Core/Community/UI/Page 模块\",\"首页重新按发现 Feed + 片库 Catalog 分工\",\"视频详情简介/评论同页 Tab，帖子正文/评论同页 Tab\",\"评论只读浏览，无账号、发评和回复写操作\",\"搜索改 idle/hot/history/result 状态机\",\"沿用 Stable 已验证 PlaybackAdapter\",\"Test2 修复短剧选集范围变量作用域\",\"Local Module Manager 2.2.0 + require(file://)\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/mdai/assets/mdai_official.png\"},{\"channel\":\"local\",\"label\":\"本地版\",\"id\":\"mdai-local\",\"name\":\"麻豆AI 本地版\",\"version\":\"2.6.3-local.1\",\"baseVersion\":\"2.6.3\",\"derivedFromChannel\":\"stable\",\"derivedFromVersion\":\"2.6.3\",\"build\":26302,\"displayVersion\":\"Local 2.6.3 · Pure Local\",\"path\":\"mdai.txt\",\"codec\":\"javdb_retitle_remote\",\"forcedTitle\":\"麻豆AI 本地版\",\"forcedRuleVersion\":2026082207,\"mode\":\"local\",\"updatedAt\":\"2026-08-22\",\"recommended\":false,\"desc\":\"原完整本地版 · 暂保持 2.6.3 派生基线，可与 Remote Stable/Test 独立并存\",\"highlights\":[\"导入输出程序名固定为 麻豆AI 本地版\",\"完整业务代码内置\",\"本轮 2.9 不重打 Local\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/mdai_official.png\"}]},\"apps/video/madou/channels.json\":{\"schema\":4,\"id\":\"madou\",\"name\":\"麻豆传媒\",\"versionPolicy\":\"remote-stable-test-v1\",\"updatedAt\":\"2026-08-25 07:53\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"madou\",\"name\":\"麻豆传媒\",\"version\":\"0.1.0\",\"build\":10114,\"displayVersion\":\"Stable 0.1.0 · Build 10114\",\"path\":\"apps/video/madou/madou_remote_stable_v1_b10114.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个麻豆传媒正式版，由 Test13 按用户明确要求晋级。标签与相关推荐默认加载，详情使用30分钟结构化缓存；播放保持已验证的直链优先、否则 video:// 网页媒体自动提取；收藏/历史继续使用规则私有文件，Stable Bootstrap 采用 direct immutable loader 避开旧 setItem 饱和状态。\",\"highlights\":[\"标签与相关推荐默认开启\",\"30分钟结构化详情缓存\",\"直链优先 + video:// 已验证播放策略\",\"收藏/历史私有文件存储\",\"direct immutable Stable loader\",\"同级分类原页切换\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"madou-test\",\"name\":\"麻豆传媒\",\"version\":\"0.1.1-test.1\",\"baseVersion\":\"0.1.0\",\"targetVersion\":\"0.1.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Build 10201 · Local-First\",\"path\":\"apps/video/madou/madou_remote_test_v14_b10201.txt\",\"mode\":\"remote-local-first-native-require\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"从 Stable 0.1.0 rebase，只迁移 Local-First 交付/点击重载架构；业务、存储和播放合同保持不变。\",\"highlights\":[\"Local Module Manager 2.2.0 + require(file://)\",\"正常二次启动直接读取 Build10201 本地包\",\"Test10 Performance 源与快捷 SVG 本地化\",\"旧 lazyRule Bootstrap 回调改走固定本地 Action Bootstrap\",\"保留 Test12 私有文件存储救援\",\"保留 Test13 直链优先 + video:// 播放\",\"Stable 0.1.0 不动\",\"等待实机验证\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg\"}]},\"apps/video/hanime1/channels.json\":{\"schema\":4,\"id\":\"hanime1\",\"name\":\"Hanime1\",\"versionPolicy\":\"remote-stable-20101-local-first-test\",\"updatedAt\":\"2026-08-25 18:24\",\"legacy\":{\"version\":\"1.2.1\",\"build\":12100,\"path\":\"hanime1.txt\",\"note\":\"Historical local rule only; no longer a channel baseline.\"},\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"hanime1\",\"name\":\"Hanime1\",\"version\":\"2.0.1\",\"build\":20040,\"displayVersion\":\"Stable 2.0.1 · Build20040 · User-approved Test40 baseline\",\"path\":\"apps/video/hanime1/hanime1_remote_stable_v6_b20040.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-22\",\"recommended\":true,\"desc\":\"阶段性正式基线；业务继续保持 Test40 已验证状态。Stable 仍走历史 Remote recovery chain，本轮不改正式版。\",\"highlights\":[\"搜索链与 Test40 性能隔离继续保持\",\"上一 Stable 2.0.0 / Build20029 保留回退\",\"本轮 Local-First 仅在 Test 验证\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"hanime1-test\",\"name\":\"Hanime1\",\"version\":\"2.0.2-test.1\",\"baseVersion\":\"2.0.1\",\"targetVersion\":\"2.0.2\",\"build\":20101,\"displayVersion\":\"Test 2.0.2-test.1 · Build20101 · Local-First\",\"path\":\"apps/video/hanime1/hanime1_remote_test_localfirst_v1_b20101.txt\",\"importRef\":\"c26431aa3372bdba46f38523155a031d25f76d09\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"从 Stable 2.0.1 原业务链本地化：91 个历史模块首次按原顺序生成 base/mid/upper 三个本地 bundle，后续正常启动只读本地 Entry + 3 bundle，不再走 Remote Manager/Bootstrap/recovery loader。\",\"highlights\":[\"业务基线严格来自 Stable 2.0.1 / Test40\",\"91 模块顺序冻结到 immutable source ref\",\"首次安装构建 3 个本地 bundle\",\"正常启动不访问 GitHub/CDN\",\"设置页移除远程 Bootstrap 更新回调\",\"更新继续由“我的规则仓库”统一管理\",\"Stable 2.0.1 不变\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"}]},\"apps/video/acfun/channels.json\":{\"schema\":4,\"id\":\"acfun\",\"name\":\"ACFun\",\"versionPolicy\":\"stable-localfirst-test-native-candidate-web-v3\",\"updatedAt\":\"2026-08-25 20:17\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"acfun\",\"name\":\"ACFun\",\"version\":\"0.4.9\",\"build\":149,\"displayVersion\":\"Stable 0.4.9 · Build 149 · Shell 5.11.3\",\"path\":\"apps/video/acfun/acfun_remote_v5.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-21\",\"recommended\":true,\"desc\":\"当前实机可用正式基线；继续冻结。\",\"highlights\":[\"真实 Build149\",\"当前正式恢复基线\",\"本轮不修改 Stable\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"acfun-test\",\"name\":\"ACFun·测试版\",\"version\":\"0.5.0-test.3\",\"baseVersion\":\"0.4.9\",\"targetVersion\":\"0.5.0\",\"build\":50003,\"displayVersion\":\"Test 0.5.0-test.3 · Build 50003 · Isolated Local-First\",\"path\":\"apps/video/acfun/acfun_remote_test_localfirst_v3_b50003.txt\",\"importRef\":\"3d6b51dd97def4a3c30a73cb1d024aba589fe160\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"针对 Test50001/50002 相同行848错误的隔离验证版：规则标题改为 ACFun·测试版、主模块改为 acfun50003、本地目录改为 b50003，彻底避开旧 ACFun 私有 KV 与 page module 缓存；业务仍来自 Stable0.4.9。\",\"highlights\":[\"独立规则标题 ACFun·测试版\",\"全新 page module acfun50003\",\"全新 b50003 本地目录\",\"继续使用文件型 Storage Guard\",\"Stable0.4.9 八模块业务基线不变\",\"Test50001/50002 冻结保留\",\"Candidate/Web 不变\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"},{\"channel\":\"web\",\"label\":\"网页版\",\"id\":\"acfun-web\",\"name\":\"ACFun·网页版\",\"version\":\"1.2.0-web3\",\"build\":11003,\"displayVersion\":\"Web 1.2.0-web3 · Build 11003 · Native Shell 1.2\",\"path\":\"apps/video/acfun/acfun_remote_web_v120.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":false,\"desc\":\"独立网页终端兜底，保持不变。\",\"highlights\":[\"与 Stable/Test 隔离\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/acfun.svg\"}]},\"apps/video/tangtoutiao/channels.json\":{\"schema\":4,\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"versionPolicy\":\"test-first-local-first-v2\",\"updatedAt\":\"2026-08-25 19:11\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tangtoutiao-test\",\"name\":\"汤头条\",\"version\":\"0.1.0-test.21\",\"baseVersion\":\"0.1.0-test.20\",\"targetVersion\":\"0.1.0\",\"build\":10121,\"displayVersion\":\"Test 0.1.0-test.21 · Build 10121 · Local-First\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_remote_test_v21_b10121.txt\",\"importRef\":\"3958f5816d9c49ae546cb79e93bf26b87dd54f6c\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":true,\"desc\":\"在 Test20 当前唯一业务基线上只迁移代码交付/启动：25 个既有模块保持原顺序，再追加 1 个 Local-First 设置覆盖层；首次安装后正常启动直接加载本地 26 模块，不再经过 Remote Manager/Bootstrap。\",\"highlights\":[\"Test20 业务链原样保留，不重写 Provider/播放/图片/内容协议\",\"Local Module Manager 2.2.0 + native require(file://)\",\"正常启动不访问 GitHub/CDN 程序代码\",\"Test16 封面链保持不变\",\"Test10/Test15 免费长视频与官方试看保持不变\",\"Test20 小说/有声/社区/漫画内容契约保持不变\",\"短视频约 2–3 秒仍为已知未解决问题\",\"Test19 继续作为已知可启动恢复点\",\"无 Stable，Test21 实机通过前不建立正式版\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\"}]},\"apps/video/javbus/channels.json\":{\"schema\":4,\"id\":\"javbus\",\"name\":\"JavBus\",\"versionPolicy\":\"remote-stable-localfirst-test-v2\",\"updatedAt\":\"2026-08-25 20:42\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javbus\",\"name\":\"JavBus\",\"version\":\"2.0.0\",\"build\":20005,\"displayVersion\":\"Stable 2.0.0 · Remote\",\"path\":\"apps/video/javbus/javbus_remote_v2_b20005.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个本项目自有远程正式版：重写版完整功能 + 域名失效自动切换\",\"highlights\":[\"域名失败自动切换并记住最后成功域名\",\"alpha3 磁力主链已有实机成功记录\",\"预览使用原图，第三方播放紧凑三列\",\"磁力长按：迅雷 / PikPak / 123云盘 / 光鸭云盘\",\"本轮 Local-First 只在 Test 验证，Stable 不变\"],\"icon\":\"https://www.javbus.com/favicon.ico\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javbus-test\",\"name\":\"JavBus\",\"version\":\"2.0.1-test.1\",\"baseVersion\":\"2.0.0\",\"baseBuild\":20005,\"targetVersion\":\"2.0.1\",\"build\":20101,\"displayVersion\":\"Test 2.0.1-test.1 · Local-First\",\"path\":\"apps/video/javbus/javbus_remote_test_localfirst_v1_b20101.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"从 Stable 2.0.0 重新 rebase；首次安装完整本地 Runtime，后续正常启动使用本地 Entry + require(file://)，不加载 Remote Manager/远程 Runtime。\",\"highlights\":[\"业务/API/UI/收藏严格继承 Stable 2.0.0\",\"alpha3 已实机验证的磁力 Parser/AJAX 主链不修改\",\"Core / Compat / Runtime / alpha2-alpha4 / Stable Patch 完整本地化\",\"Shared JAV Playback 1.0.0-test.4 与 123AV 图标进入本地包\",\"播放 lazyRule 点击时重新进入本地 javbus，不再抓远程 Playback Manager\",\"domains.json 本地化；普通启动不再每 6 小时读取 GitHub 控制面\",\"设置页保留手动同步域名列表\",\"旧 alpha4 保留为 Stable 晋级来源与历史对照\",\"Stable 2.0.0 / Latest 不变\"],\"icon\":\"https://www.javbus.com/favicon.ico\"}]},\"apps/video/myav/channels.json\":{\"schema\":4,\"id\":\"myav\",\"name\":\"MyAv\",\"versionPolicy\":\"remote-stable-localfirst-test-v2\",\"updatedAt\":\"2026-09-25 01:25\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"myav\",\"name\":\"MyAv\",\"version\":\"0.1.0\",\"build\":10112,\"displayVersion\":\"Stable 0.1.0 · Build 10112\",\"path\":\"apps/video/myav/myav_remote_stable_v1_b10112.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个 MyAv 正式版，由 Test11 晋级；后续增强继续先走 Test，Stable 不变。\",\"highlights\":[\"有码 / 欧美 / 国产 / 无码多频道资料\",\"高级筛选结果链与完整 Ttype=2 控制链分离\",\"九类片商 / 演员 / TAG 索引与实体页\",\"影片收藏与演员收藏独立本地保存及独立排版\",\"磁力点击复制，长按调用云盘小程序\",\"MissAV / 123AV / Jable 共享播放 SDK\"],\"icon\":\"https://thumbsnap.com/i/uc3CZiMx.jpg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"myav-test\",\"name\":\"MyAv\",\"version\":\"0.1.1-test.5\",\"baseVersion\":\"0.1.0\",\"baseBuild\":10112,\"targetVersion\":\"0.1.1\",\"build\":10205,\"displayVersion\":\"Test 0.1.1-test.5 · 自定义搜索图标化\",\"path\":\"apps/video/myav/myav_remote_test_v5_b10205.txt\",\"mode\":\"remote-local-first-overlay\",\"updatedAt\":\"2026-09-25\",\"recommended\":false,\"desc\":\"继承 Test4 页面型搜索适配与 Test3 已验证磁链调用；参照 JavDB v3 将自定义搜索移动到快捷操作下方，并增加站点图标和配置管理。\",\"highlights\":[\"自定义搜索从影片资料底部移动到快捷操作图标组之后\",\"站点默认使用 icon_round_small_4 图标卡，可切换 icon_small_4\",\"新增 显示名@@小程序名@@图片链接 配置格式\",\"图片链接留空时优先自动读取目标小程序 icon\",\"旧版 显示名|规则名 与现有 myav_external_search_targets_v1 配置继续兼容\",\"管理页支持添加、修改、删除、排序、清空和展示样式切换\",\"MyAv 搜索页的自定义搜索目标同步使用图标卡\",\"115 / 迅雷 / PikPak / 光鸭 / 123 磁链调用完全继承已验证 Test3\",\"Stable / Latest 不变，等待实机截图验收\"],\"icon\":\"https://thumbsnap.com/i/uc3CZiMx.jpg\"}]},\"apps/video/pornhub/channels.json\":{\"schema\":5,\"id\":\"pornhub\",\"name\":\"Pornhub\",\"versionPolicy\":\"remote-stable-standalone-localfirst-v2-test\",\"updatedAt\":\"2026-08-26 08:02\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pornhub\",\"name\":\"Pornhub\",\"version\":\"0.1.0\",\"build\":10108,\"displayVersion\":\"Stable 0.1.0 · Build 10108\",\"path\":\"apps/video/pornhub/pornhub_remote_stable_v2_b10108.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"Stable 0.1.0 / Build10108 继续冻结；作为当前日用与 V2 回归基线。\",\"highlights\":[\"首页账号推荐与紧凑图标工作区\",\"搜索 / 分类 / 创作者原生页面\",\"评论只读与创作者真实头像\",\"影片 / 创作者 / 片单本地收藏\",\"Pornhub 在线收藏与订阅入口\",\"HLS 多画质播放\",\"Shorts /shorties 适配\",\"片单 chunk 分页适配\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/pornhub/assets/icon.svg?v=2026082355\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"pornhub-test\",\"name\":\"Pornhub\",\"version\":\"0.2.0-test.2\",\"baseVersion\":\"0.1.0\",\"baseBuild\":10108,\"targetVersion\":\"0.2.0\",\"build\":20002,\"displayVersion\":\"Test 0.2.0-test.2 · Device Fix 2\",\"path\":\"apps/video/pornhub/pornhub_remote_test_v4_b20002.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-26\",\"recommended\":false,\"desc\":\"V2 Test1 实机确认分类/详情跨页参数未反解码，导致标题显示 %E7... 且请求 URL 失效；Test2 修复统一参数恢复边界，并重做创作者中心排版。等待实机复测。\",\"highlights\":[\"修复 hiker://page 参数在实机仍为 percent-encoded 的问题\",\"分类名称和分类 URL 进入 Provider 前统一恢复\",\"视频详情 URL 进入 Detail Provider 前统一恢复\",\"创作者中心改为演员 / 频道 / 模特 / 用户四宫格图标入口\",\"人物结果改为 icon_2_round 双列圆图卡片，不再使用长单列 avatar\",\"新增频道与模特本地图标，首装一起进入本地 Runtime 资产闭包\",\"Provider / Parser / Session / Playback 业务模型保持 V2 Test1 不变\",\"Stable 0.1.0 / Build10108 与 Latest 继续完全不动\"],\"icon\":\"https://www.pornhub.com/favicon.ico\"}]},\"apps/video/javdb/channels.json\":{\"schema\":4,\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"versionPolicy\":\"remote-stable-localfirst-product-ui-test-local-lineage-v3\",\"updatedAt\":\"2026-09-22 16:30\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"version\":\"3.9.42\",\"build\":2026082301,\"displayVersion\":\"Stable 3.9.42 · Remote\",\"path\":\"cloud/javdb/v3.9.42/javdb_v3.9.42_cloud.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"远程代码正式版 · 当前业务稳定基线；已确认存在 GitHub Raw 单点启动风险\",\"highlights\":[\"APP 分类/排行/演员补齐与映射修正\",\"首页/我的/更多 UI 收敛\",\"共享 JAV Playback Stable\",\"Shell 直接依赖 GitHub Raw runtime，网络异常时可能报 JDBCLOUD 未定义\",\"Stable 3.9.41 完整保留可回退\",\"当前 Product/UI 大改继续只在 Test 验证，Stable 不变\"],\"icon\":\"https://javdb.com/favicon.ico\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javdb-v3-test\",\"name\":\"JavDB v3\",\"version\":\"3.9.50-test.1\",\"baseVersion\":\"3.9.42\",\"targetVersion\":\"3.9.50\",\"build\":2026092204,\"displayVersion\":\"Test 3.9.50-test.1 · VIP Live HLS No-Preload\",\"path\":\"cloud/javdb/v3.9.50-test.1/javdb_v3.9.50_test1_livehls.txt\",\"mode\":\"flattened-local-first-direct-over-3.9.44\",\"updatedAt\":\"2026-09-22\",\"recommended\":false,\"desc\":\"根据 3.9.49 实机反馈撤销 VIP 后台 m3u8 缓存换链：播放页仍保持快速进入，普通 VIP HLS 始终走实时直链，并使用 #noPre# 禁止海阔提前预解析时效性地址；长按保留原始线路与本地索引备用线路做 A/B。\",\"highlights\":[\"彻底移除 Test49 的后台 cacheM3u8 预热和 updateItem 自动换链，避免远端签名分片被旧本地索引锁死\",\"VIP HLS 正常点击改为实时直链 + #noPre#，不再预解析/预加载时效地址\",\"播放页面继续沿用扁平 Local-First 结构，保持 Test49 已确认的快速进入速度\",\"长按提供 原始VIP播放，可直接比较海阔默认预加载行为\",\"长按保留 本地索引播放（备用），仅手动触发，不再自动替换正常播放线路\",\"磁链大小 / 高清 / 4K / 字幕与长按 调用115 全部保留\",\"Stable 3.9.42 / Latest 均未修改；重点验证拖动 10/30/60 分钟后能否快速恢复而不是长期卡死\"],\"icon\":\"https://javdb.com/favicon.ico\"},{\"channel\":\"local\",\"label\":\"本地版\",\"id\":\"javdb-v3-local\",\"name\":\"JavDB v3 本地版\",\"version\":\"3.9.41-local\",\"baseVersion\":\"3.9.41\",\"derivedFromChannel\":\"stable\",\"derivedFromVersion\":\"3.9.41\",\"build\":2026082103,\"displayVersion\":\"Local 3.9.41 · Pure Local\",\"codec\":\"javdb_local_build\",\"meta\":\"cloud/javdb/v3.9.41/release_meta.json\",\"runtime\":\"cloud/javdb/v3.9.41/runtime.js\",\"localTitle\":\"JavDB v3 本地版\",\"localRuleVersion\":2026082103,\"stripAuthor\":true,\"mode\":\"local\",\"updatedAt\":\"2026-08-21\",\"recommended\":false,\"desc\":\"纯本地完整代码 · 导入后不依赖私人 GitHub 运行\",\"highlights\":[\"基于 Stable 3.9.41 派生\",\"规则名 JavDB v3 本地版\",\"可与正式/测试版同时保留\",\"导入时执行最终规则隐私扫描\"],\"icon\":\"https://javdb.com/favicon.ico\"}]},\"apps/video/51chigua/channels.json\":{\"schema\":4,\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"versionPolicy\":\"remote-stable-localfirst-test-v1\",\"updatedAt\":\"2026-08-25 23:31\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"version\":\"0.1.0\",\"build\":10106,\"displayVersion\":\"Stable 0.1.0 · Build 10106\",\"path\":\"apps/video/51chigua/51chigua_remote_stable_v1_b10106.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"首个正式版，由已实机验证的 Test5 原样晋级。保留加密封面、图文详情、DPlayer/HLS 播放、真实评论 JSON、官方评论头像、独立搜索、分类中心、本地收藏和历史。\",\"highlights\":[\"Test5 原样晋级，无业务逻辑变化\",\"加密封面与正文图片解密\",\"DPlayer/HLS 原生播放\",\"/comments/<postId>.json 真实评论\",\"评论统一 51CG 官方头像\",\"独立搜索页\",\"分类中心与快捷分类\",\"本地收藏与历史\"],\"icon\":\"https://51cg1.com/favicon.ico\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"51chigua-test\",\"name\":\"51吃瓜\",\"version\":\"0.1.1-test.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Local-First\",\"path\":\"apps/video/51chigua/51chigua_remote_test_localfirst_v1_b10201.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":false,\"desc\":\"Local-First 基础实机已通过：设备诊断显示 Build10201、本地 Runtime 已就绪、Source 9bfc77fe270c、18源、68653 bytes。当前只确认交付/Runtime 基础闭环，未扩大宣称完整业务回归。\",\"highlights\":[\"用户实机确认 Local-First Runtime ready\",\"Source 9bfc77fe270c · 18源 · 68653 bytes\",\"10 层 Stable 业务链原顺序冻结\",\"11 个代码单元 + 7 个 SVG = 18 源完整本地闭包\",\"历史 Bootstrap lazyRule 点击重入改走本地 Shim\",\"搜索/分类/收藏/历史/评论等仓库 SVG 本地化\",\"图片 AES 继续使用海阔内置 crypto-java.js\",\"最终 Runtime 保留私人仓库/Remote Manager 硬门禁\",\"完整图片/搜索/评论/播放业务回归尚未宣称通过\",\"Stable 0.1.0 / Latest 不变\"],\"icon\":\"https://51cg1.com/favicon.ico\"}]},\"apps/video/911baoliao/channels.json\":{\"schema\":4,\"id\":\"911baoliao\",\"name\":\"911爆料\",\"versionPolicy\":\"remote-test-localfirst-v1\",\"updatedAt\":\"2026-08-25 23:31\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"911baoliao-test\",\"name\":\"911爆料\",\"version\":\"0.1.1-test.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Local-First\",\"path\":\"apps/video/911baoliao/911baoliao_remote_test_localfirst_v1_b10201.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":true,\"desc\":\"从当前 Test5 / Build10105 原业务基线派生 Local-First：8 层 Test5 代码原顺序冻结，新增 1 层本地交付 Overlay，并把程序 icon.svg 纳入本地包；历史 C.bootstrap 点击重入改走本地 Bootstrap Shim。\",\"highlights\":[\"Test5 / Build10105 继续作为业务恢复基线\",\"8 层 Test5 + 1 Local Overlay + 1 SVG = 10 源完整本地闭包\",\"严格 /archives/<数字>/ 正文合同保持不变\",\"Test5 封面 Parser 与媒体交付保持不变\",\"收藏等历史 lazyRule 重入改走本地 Bootstrap Shim\",\"911 程序图标本地化，Shell 图标直接内嵌 data URI\",\"每源精确 marker + 私人仓库残留硬门禁\",\"正常二次启动不再加载 Remote Manager / 远程业务模块\",\"等待海阔实机验证\"],\"icon\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgcng9IjU2IiBmaWxsPSIjMTcxOTFmIi8+PHBhdGggZD0iTTU1IDcwaDE0NnYxMTZINTV6IiBmaWxsPSIjMjQyODMyIi8+PHBhdGggZD0iTTc2IDkyaDEwNHYxOEg3NnptMCAzNGg4MHYxOEg3NnptMCAzNGg5NHYxOEg3NnoiIGZpbGw9IiNmNWY2ZjgiLz48Y2lyY2xlIGN4PSIxOTMiIGN5PSI2NCIgcj0iMzEiIGZpbGw9IiNlNTM5MzUiLz48cGF0aCBkPSJNMTg3IDQ1aDEydjI1aC0xMnptMCAzMmgxMnYxMmgtMTJ6IiBmaWxsPSIjZmZmIi8+PC9zdmc+\"}]},\"apps/video/xvideos/channels_v8_b10201_r1.json\":{\"schema\":4,\"id\":\"xvideos\",\"name\":\"XVideos\",\"versionPolicy\":\"remote-test-localfirst-v1\",\"updatedAt\":\"2026-08-25 23:58\",\"republish\":\"test-localfirst-011t1-r1\",\"cloudSnapshot\":\"apps/video/xvideos/channels_v8_b10201_r1.json\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xvideos-test\",\"name\":\"XVideos\",\"version\":\"0.1.1-test.1\",\"build\":10201,\"displayVersion\":\"Test 0.1.1-test.1 · Local-First\",\"path\":\"apps/video/xvideos/xvideos_remote_test_localfirst_v1_b10201.txt\",\"mode\":\"remote-local-first\",\"updatedAt\":\"2026-08-25\",\"recommended\":true,\"desc\":\"从 Test7 / Build10107 原样派生，只迁移交付与启动控制面。15 层 Test7 业务代码 + Local Overlay + 24 个 SVG 共 40 源进入本地 Runtime；历史 C.bootstrap/ROOT Bootstrap 重入统一切到本地 Shim。\",\"highlights\":[\"Test7 15 层业务模块原顺序冻结\",\"16 个代码单元 + 24 个 SVG = 40 源本地闭包\",\"Shell 程序图标直接内置 data URI\",\"历史 lazyRule Bootstrap 点击重入改走本地 Shim\",\"Test5 私有文件存储救援与 X5 Cookie 边界保持不变\",\"Test5/Test6 已验证详情与最高画质播放主链保持不变\",\"Test7 短字段人物/频道/账号协议保持不变\",\"Test7 WebView 评论恢复链保持不变\",\"最终 Runtime 保留私人仓库与历史 Bootstrap 硬门禁\",\"无 Stable；Test7 / Build10107 继续作为回退业务基线\",\"等待海阔实机验证\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/xvideos/assets/brand.svg?v=2026082528\"}]},\"apps/video/tangxincyuan/channels.json\":{\"schema\":4,\"id\":\"tangxincyuan\",\"name\":\"溏心次元\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-23 22:05\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tangxincyuan-test\",\"name\":\"溏心次元\",\"version\":\"0.1.0-test.5\",\"build\":10105,\"displayVersion\":\"Test 0.1.0-test.5 · Shell 1.0.0-test.6 · Build 10105\",\"path\":\"apps/video/tangxincyuan/tangxincyuan_remote_test_v6_b10105.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-23\",\"recommended\":true,\"desc\":\"Test5 根据实机结果调整验证链：X5 已能通过官网安全验证，但 getCookie 仍为空，因此不再把 Cookie 可见性作为唯一成功条件；新增 fetchCodeByWebView 浏览器源码传输兜底。\",\"highlights\":[\"X5 验证后不再强制要求 getCookie 成功\",\"fetchCodeByWebView 渲染源码兜底\",\"普通请求命中 Challenge 时自动转浏览器源码\",\"原生 Cookie / 浏览器源码双传输诊断\",\"首页/分类/搜索/详情统一复用传输层\",\"不伪造 clearance、不破解验证码\",\"CDN Direct 4.0 / Build10105\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608235\"}]},\"apps/video/javmenu/channels.json\":{\"schema\":4,\"id\":\"javmenu\",\"name\":\"JavMenu\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-24 00:40\",\"cloudSnapshot\":\"apps/video/javmenu/channels_v3_b10103.json\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javmenu-test\",\"name\":\"JavMenu\",\"version\":\"0.1.0-test.3\",\"build\":10103,\"displayVersion\":\"Test 0.1.0-test.3 · Build 10103\",\"path\":\"apps/video/javmenu/javmenu_remote_test_v3_b10103.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"recommended\":true,\"desc\":\"JavMenu Test3 为 Test2 解析回归的恢复版：不再锁死 .video-list-item，恢复真实详情链接广覆盖识别；同一影片多个链接合并后择优取标题/封面，主动过滤 watermark/logo/loading；保留 Test2 已修复的图标、分类、女优、详情演员/标签与试看媒体过滤。\",\"highlights\":[\"冻结 Test2 单选择器回归\",\"影片详情链接多结构识别\",\"同影片重复 Anchor 合并\",\"多图片 / srcset / background-image 择优封面\",\"watermark / logo / loading 过滤\",\"保留 Test2 分类与女优页\",\"保留演员 / 标签语义过滤\",\"保留正式播放与试看隔离\",\"解析诊断增加 detailAnchors / images 统计\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/javmenu/assets/icon.svg?v=10103\"}]},\"apps/video/18av/channels.json\":{\"schema\":4,\"id\":\"18av\",\"name\":\"18AV\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-24 00:37\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"18av-test\",\"name\":\"18AV\",\"version\":\"0.1.0-test.4\",\"build\":10104,\"displayVersion\":\"Test 0.1.0-test.4 · Build 10104\",\"path\":\"apps/video/18av/18av_remote_test_v4_b10104.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-24\",\"recommended\":true,\"desc\":\"18AV 实机紧急修复版：修复 Test3 core 在海阔/Rhino 中因正则重复上限 {0,250000} 超过 50000 而启动失败；Test3 的二级路由、详情、播放线路、搜索和漫画/写真解析功能保持不变。\",\"highlights\":[\"修复 Test3 首页启动即报 最大值50000太大\",\"保持 av18_* 二级路由隔离\",\"保持详情页与播放线路重构\",\"保持 fc_search 视频搜索\",\"保持 Large_cgurl 脚本图片解析\",\"Test3 不可变，Test4 通过独立 Hotfix Bundle 修复\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\"}]},\"apps/video/yeshe/channels.json\":{\"schema\":4,\"id\":\"yeshe\",\"name\":\"夜社短剧\",\"versionPolicy\":\"remote-test-v1\",\"updatedAt\":\"2026-08-29 23:52\",\"channels\":[{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"yeshe-test\",\"name\":\"夜社短剧\",\"version\":\"0.1.0-test.6\",\"build\":10106,\"displayVersion\":\"Test 0.1.0-test.6 · Build 10106\",\"path\":\"apps/video/yeshe/yeshe_remote_test_v6_b10106.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-29\",\"recommended\":true,\"desc\":\"Test6 根据实机确认修正媒体语义：有声和写真虽然是分类名称，但站内实际按视频播放，因此统一进入视频详情/播放链；漫画继续图片阅读，并把漫画详情与图片阅读拆成两个独立页面。\",\"highlights\":[\"有声分类改为视频详情与视频播放，不再按音频处理\",\"写真分类改为视频详情与视频播放，不再按图片图集处理\",\"动漫/视频/有声/写真统一使用 Video Detail Adapter\",\"只有漫画使用 Comic/Image Adapter，小说使用 Text Adapter\",\"漫画详情取消三张超大 inline 预览图，只保留紧凑信息与“开始阅读”\",\"新增 yesheReader 独立纵向阅读页，图片按原比例连续滚动，返回一次回详情\",\"漫画图片列表继续复用当前 Referer/User-Agent Header\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@c5ef26fb06a13904b6ce9830a179cacdbfa8cb04/apps/video/yeshe/assets/icon_v1.svg\"}]}}",["https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/catalog-index.json","https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/catalog-index.json","https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/work/tiankong-rule-repo-local-20261205/tiankong-catalog/catalog-index.json","https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@work/tiankong-rule-repo-local-20261205/tiankong-catalog/catalog-index.json"],"hiker://files/tiankong/我的规则仓库/main.js",{"channel":"stable","version":"4.0.2","build":503,"displayVersion":"V4.0.2"});
(function tiankongLocalV9WebUi(R, designSystemCss, localIconMapJson) {
  R.tiankongUiVersion = 'V10-TDS';
  R.presenceSnapKey = (R.tiankongReleaseChannel === 'stable' || R.tiankongReleaseChannel === 'test' ? 'hc_repo_' : 'hc_tk_local_repo_') + 'presence_snap_v1';
  R.presenceSnapTtlMs = 10 * 60 * 1000;
  var localIcons = {};
  try {
    var parsedIcons = JSON.parse(localIconMapJson || '{}');
    localIcons = (parsedIcons && parsedIcons.icons) ? parsedIcons.icons : (parsedIcons || {});
  } catch (e) {}

  R.localBrandIconDataUrl = function (id) {
    var entry = localIcons[String(id || '')];
    if (entry && entry.svg) {
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(String(entry.svg));
    }
    return '';
  };

  R.bestStoreIcon = function (item) {
    var id = String(item && item.id || '');
    var rawUrl = String(this.iconOf(item) || '');
    var localSvg = this.localBrandIconDataUrl(id);
    // Prefer embedded 100% offline brand SVG for unreliable external hosts (CloudFront, favicon.ico, thumbsnap) or missing URLs
    var unreliableExternal = !rawUrl || /cloudfront\.net|thumbsnap\.com|favicon\.ico/i.test(rawUrl);
    if (localSvg && unreliableExternal) return localSvg;
    return rawUrl || localSvg;
  };

  // Read-only lookup of legacy official installed map to seed accurate installed/updatable counts (never writes to hc_repo_*)
  R._readMergedInstalledMap = function () {
    var own = this._fastInstalledMap();
    var merged = {};
    var k;
    try {
      var legacyRaw = getItem('hc_repo_installed_v3', '');
      if (legacyRaw) {
        var legacy = this.safeJson(legacyRaw, {});
        if (legacy && typeof legacy === 'object') {
          for (k in legacy) if (Object.prototype.hasOwnProperty.call(legacy, k)) merged[k] = legacy[k];
        }
      }
    } catch (e) {}
    for (k in own) if (Object.prototype.hasOwnProperty.call(own, k)) merged[k] = own[k];
    return merged;
  };

  // Fast cached presence snapshot: 0 host request() calls on normal homepage open when cache is present!
  R._readPresenceSnapshot = function () {
    try {
      var raw = getItem(this.presenceSnapKey, '');
      if (!raw) return null;
      var obj = this.safeJson(raw, null);
      if (obj && obj.map && typeof obj.map === 'object') return obj;
    } catch (e) {}
    return null;
  };

  R.refreshPresenceSnapshot = function (items) {
    var list = Array.isArray(items) ? items : this.items(false);
    var map = {};
    this.clearPresenceCache && this.clearPresenceCache();
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var id = String(it && it.id || '');
      if (!id) continue;
      if (id === 'rule-repo') { map[id] = true; continue; }
      var p = this.rulePresence ? this.rulePresence(it) : null;
      if (p === true || p === false) map[id] = p;
    }
    var snap = { ts: Date.now(), map: map };
    try { setItem(this.presenceSnapKey, JSON.stringify(snap)); } catch (e) {}
    return snap;
  };

  R.hybridCanWeb = function () {
    try {
      if (typeof getColTypes === 'function') {
        var a = getColTypes();
        return !Array.isArray(a) || a.indexOf('x5_webview_single') >= 0;
      }
      return true;
    } catch (e) {
      return true;
    }
  };

  R.hybridRuleName = function () {
    try { var x = getRule(); if (x && x.title) return String(x.title); } catch (e) {}
    try { if (typeof MY_RULE === 'object' && MY_RULE && MY_RULE.title) return String(MY_RULE.title); } catch (e2) {}
    return (this.tiankongReleaseChannel === 'stable' || this.tiankongReleaseChannel === 'test') ? '我的规则仓库' : '我的规则仓库·本地实验版';
  };

  R.hybridJson = function (value) {
    return JSON.stringify(value)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  };

  R.hybridDataUrl = function (html) {
    return 'data:text/html;base64,' + base64Encode(String(html || ''));
  };

  R.hybridWebItem = function (html, id) {
    return {
      title: '',
      url: this.hybridDataUrl(html),
      col_type: 'x5_webview_single',
      desc: 'float&&screen-100',
      extra: {
        id: 'tk-store-v10-' + String(id || 'main'),
        canBack: true,
        showProgress: false,
        jsLoadingInject: false,
        lineVisible: false,
        imgLongClick: false
      }
    };
  };

  R.storeCss = function () {
    return String(designSystemCss || '');
  };

  // Unified version resolver: prefers live synced channelMeta over stale manifest.version
  R.resolvedVersionInfo = function (item) {
    var isSelf = String(item && item.id || '') === 'rule-repo';
    var group = String(item && item.entryType || '') === 'channel-group' || !!(item && item.raw && item.raw.channelsPath);
    var fallbackVer = this.nativeVersionText(item);
    var res = {
      display: isSelf ? ('本地 ' + this.tiankongLocalVersion) : ('v' + fallbackVer),
      stableVer: '',
      testVer: '',
      distSummary: String(item && item.version || '--'),
      latestUpdatedAt: String(item && item.updatedAt || ''),
      compareVer: fallbackVer
    };
    if (group) {
      var meta = this.channelMeta(item);
      var list = meta && Array.isArray(meta.channels) ? meta.channels : [];
      var st = null, ts = null, lo = null;
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        var k = String(c && c.channel || '');
        if (k === 'stable' && !st) st = c;
        else if (k === 'test' && !ts) ts = c;
        else if (k === 'local' && !lo) lo = c;
        if (c && c.updatedAt && String(c.updatedAt) > res.latestUpdatedAt) {
          res.latestUpdatedAt = String(c.updatedAt);
        }
      }
      var parts = [];
      if (st && st.version) { res.stableVer = String(st.version); parts.push('正式 ' + st.version); }
      if (ts && ts.version) { res.testVer = String(ts.version); parts.push('测试 ' + ts.version); }
      if (!parts.length && lo && lo.version) parts.push('本地 ' + lo.version);
      if (parts.length) {
        res.distSummary = parts.join(' / ');
        res.compareVer = res.stableVer || res.testVer || fallbackVer;
        if (!isSelf) res.display = 'v' + res.compareVer;
      }
    }
    return res;
  };

  R.buildStorePayload = function (initialView, initialId, standalonePage) {
    var items = this.items(false);
    var favSet = this._fastFavSet();
    var instMap = this._readMergedInstalledMap();
    var presSnap = this._readPresenceSnapshot();
    var presMap = presSnap && presSnap.map ? presSnap.map : {};
    var syncMeta = this.catalogSyncMeta();
    var selfInfo = this.selfRuntimeInfo();

    var catOrder = ['video', 'comic', 'novel', 'book', 'music', 'tools', 'cloud', 'aggregate', 'other'];
    var catMap = { video: '影视', comic: '漫画', novel: '小说', book: '小说', music: '音乐', tools: '工具', cloud: '网盘', aggregate: '聚合', other: '其他' };
    var catCounts = {};
    var programs = [];
    var stats = { all: items.length, installed: 0, updates: 0, favorites: 0 };

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var id = String(it.id || '');
      var isSelf = id === 'rule-repo';
      var isGroup = String(it.entryType || '') === 'channel-group' || !!(it.raw && it.raw.channelsPath);
      var isHelper = id.toLowerCase().indexOf('upgrade') >= 0 || String(it.name || '').indexOf('升级') >= 0;
      var cat = String(it.category || 'other');
      catCounts[cat] = (catCounts[cat] || 0) + 1;

      var fav = !!favSet[id];
      if (fav) stats.favorites++;
      var rec = instMap[id];
      var recVer = rec && rec.version ? String(rec.version) : '';
      var hasHostPres = Object.prototype.hasOwnProperty.call(presMap, id);
      var isInstalled = isSelf || (hasHostPres ? !!presMap[id] : !!recVer);
      var verInfo = this.resolvedVersionInfo(it);
      var isUpdate = !isSelf && isInstalled && !!recVer && this.versionCmp(verInfo.compareVer || it.version, recVer) > 0;
      if (isInstalled) stats.installed++;
      if (isUpdate) stats.updates++;

      // Real status label — NEVER duplicates "版本中心" with the "选择版本" button!
      var statusLabel = isSelf ? ('当前 ' + this.tiankongLocalVersion) : (isUpdate ? '可更新' : (isInstalled ? '已安装' : '未安装'));

      var channels = [];
      if (isGroup) {
        var meta = this.channelMeta(it);
        var chList = meta && Array.isArray(meta.channels) ? meta.channels : [];
        for (var j = 0; j < chList.length; j++) {
          var c = chList[j];
          var chRaw = this.channelInstallRaw(it, c);
          var chKey = String(c.channel || '');
          channels.push({
            channel: chKey,
            label: chKey === 'stable' ? '正式版' : (chKey === 'test' ? '测试版' : (chKey === 'local' ? '本地版' : String(c.label || chKey || '版本'))),
            recommended: !!c.recommended || chKey === 'stable',
            version: String(c.displayVersion || c.version || '--'),
            updatedAt: String(c.updatedAt || ''),
            desc: String(c.desc || ''),
            highlights: Array.isArray(c.highlights) ? c.highlights.slice(0, 5) : [],
            importUrl: this._storeImportLazy(chRaw)
          });
        }
      }

      var localBrandSvg = this.localBrandIconDataUrl(id);
      programs.push({
        id: id,
        name: String(it.name || '未命名'),
        initial: String(it.name || '规').slice(0, 1),
        icon: this.bestStoreIcon(it),
        fallbackIcon: localBrandSvg,
        category: cat,
        categoryName: isHelper ? '升级工具' : (catMap[cat] || it.categoryName || '其他'),
        subCategory: String(it.subCategory || ''),
        isSelf: isSelf,
        isGroup: isGroup,
        isHelper: isHelper,
        version: verInfo.display,
        distSummary: verInfo.distSummary,
        localVersion: isSelf ? ('本地 ' + this.tiankongLocalVersion) : (recVer || (isInstalled ? '已安装（未记录版本）' : '未安装')),
        updatedAt: verInfo.latestUpdatedAt || String(it.updatedAt || ''),
        desc: isSelf ? '本地优先运行的 Tiankong 规则仓库，支持集中版本同步、离线浏览与安全覆盖升级。' : String(it.desc || ''),
        summary: isSelf ? '本地优先运行 · 点击查看版本中心' : String(it.desc || it.subCategory || '').replace(/\s+/g, ' ').trim().slice(0, 38),
        status: statusLabel,
        installed: isInstalled,
        update: isUpdate,
        favorite: fav,
        modeLabel: isSelf ? '本地运行' : (it.mode === 'remote' ? '远程规则' : '本地规则'),
        channels: channels,
        actions: {
          importUrl: !isGroup ? this._storeImportLazy(it.raw) : '',
          openUrl: !isGroup ? this._storeOpenLazy(id) : '',
          favUrl: this._storeFavLazy(id),
          refreshChUrl: isGroup ? this._storeRefreshChLazy(id) : '',
          clearRecUrl: !isGroup ? this._storeRemoveInstLazy(id) : ''
        }
      });
    }

    var categories = [{ id: 'all', label: '全部', count: items.length }];
    for (var ci = 0; ci < catOrder.length; ci++) {
      var ck = catOrder[ci];
      if (catCounts[ck] > 0) categories.push({ id: ck, label: catMap[ck] || ck, count: catCounts[ck] });
    }

    return {
      title: '规则仓库',
      ruleName: this.hybridRuleName(),
      localVersion: this.tiankongLocalVersion,
      versionLabel: (this.tiankongReleaseChannel === 'stable' ? '正式版 ' : (this.tiankongReleaseChannel === 'test' ? '测试版 ' : '本地实验版 ')) + this.tiankongLocalVersion + ((this.tiankongReleaseChannel === 'stable' || this.tiankongReleaseChannel === 'test') ? ' (Build ' + this.build + ')' : ''),
      standalonePage: !!standalonePage,
      initialView: String(initialView || 'home'),
      initialId: String(initialId || ''),
      stats: stats,
      categories: categories,
      programs: programs,
      sync: syncMeta,
      selfInfo: {
        localVersion: selfInfo.localVersion,
        baselineVersion: selfInfo.baselineVersion,
        distVersion: (function () {
          for (var k = 0; k < programs.length; k++) if (programs[k].isSelf) return programs[k].distSummary;
          return selfInfo.distVersion;
        })(),
        runMode: selfInfo.runMode,
        corePath: selfInfo.corePath,
        coreKb: selfInfo.coreKb,
        coreBytes: selfInfo.coreBytes,
        coreSha8: selfInfo.coreSha8,
        installedAtText: selfInfo.installedAtText
      },
      history: {
        imports: this.importHistory().slice(0, 20),
        opens: this.readList(this.recentKey).slice(0, 20)
      },
      probeEnabled: this.installProbeEnabled ? !!this.installProbeEnabled() : true,
      staticActions: {
        sync: this.workspaceStaticAction('sync'),
        clearCache: this._storeClearCacheLazy(),
        clearHistory: this._storeClearHistoryLazy(),
        toggleProbe: this._storeToggleProbeLazy()
      }
    };
  };

  // Client-side V10 App Store SPA (100% inline ES5, TDS classes, no dual bottom nav, safe-area aware)
  R.storeClientScript = function () {
    var state = { view: DATA.initialView || 'home', id: DATA.initialId || '', scope: 'all', cat: 'all', q: '', stack: [] };
    var host = document.getElementById('mainHost');
    var toastTimer = 0, busy = false, busyAt = 0;
    var PALETTE = ['#1677FF', '#0EA5E9', '#16A34A', '#D97706', '#7C3AED', '#E11D48', '#0D9488', '#4F46E5'];

    function esc(v) {
      return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function hashColor(str) {
      var h = 0, s = String(str || 'tk');
      for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
      return PALETTE[Math.abs(h) % PALETTE.length];
    }
    function bridge() {
      return typeof fba !== 'undefined' ? fba : (typeof fy_bridge_app !== 'undefined' ? fy_bridge_app : null);
    }
    function toast(msg) {
      var el = document.getElementById('toast');
      if (!el) return;
      el.textContent = String(msg || '操作完成');
      el.className = 'tk-toast show';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.className = 'tk-toast'; }, 2300);
    }
    function byId(id) {
      for (var i = 0; i < DATA.programs.length; i++) if (DATA.programs[i].id === id) return DATA.programs[i];
      return null;
    }
    function openNativePage(url, title, winId) {
      var b = bridge();
      if (!b || !url) { toast('当前环境暂不支持打开此页面'); return; }
      try {
        b.open(JSON.stringify({ rule: DATA.ruleName, title: title || DATA.title, url: url, group: '', col_type: '', findRule: '', preRule: '', extra: { newWindow: true, windowId: winId || 'tk-v10-page' } }));
      } catch (e) { toast('打开失败：' + String(e && e.message || e)); }
    }
    function runAction(url, mode, prog) {
      var b = bridge();
      if (!b) { toast('海阔桥接不可用'); return; }
      var now = Date.now();
      if (busy && now - busyAt < 800) { toast('正在处理，请稍候'); return; }
      busy = true; busyAt = now;
      try {
        if (mode === 'import') toast('正在准备导入…');
        if (mode === 'sync') toast('正在同步集中索引…');
        var res = url;
        if (url && url.indexOf('@lazyRule=') >= 0) {
          if (typeof b.parseLazyRule !== 'function') throw new Error('缺少 parseLazyRule 接口');
          res = b.parseLazyRule(url);
        }
        if (!res) return;
        res = String(res).replace(/^\s+|\s+$/g, '');
        if (res.indexOf('海阔视界') === 0) {
          if (typeof b.importRule !== 'function') { toast('当前版本不支持网页导入'); return; }
          b.importRule(res);
          return;
        }
        if (res.indexOf('rule://') === 0) { window.location.href = res; return; }
        if (res.indexOf('copy://') === 0) {
          if (typeof b.copy === 'function') { b.copy(res.substring(7)); toast('已复制到剪贴板'); }
          else toast('当前环境不支持复制');
          return;
        }
        if (res.indexOf('toast://') === 0) {
          var m = res.substring(8);
          if (m) toast(m);
          if (mode === 'fav' && prog) {
            prog.favorite = !prog.favorite;
            DATA.stats.favorites = Math.max(0, DATA.stats.favorites + (prog.favorite ? 1 : -1));
            render();
          } else if (mode === 'sync' || mode === 'refreshCh' || mode === 'clearCache' || mode === 'clearHistory' || mode === 'toggleProbe' || mode === 'clearRec') {
            if (b.refreshPage) setTimeout(function () { b.refreshPage(true); }, 450);
          }
          return;
        }
        if (/^(https?:\/\/|hiker:\/\/)/.test(res)) {
          openNativePage(res, prog ? prog.name : DATA.title, 'tk-v10-action');
          return;
        }
        toast('操作完成');
      } catch (e) {
        toast('操作失败：' + String(e && e.message || e));
      } finally {
        setTimeout(function () { busy = false; }, 600);
      }
    }

    // Layered icon: deterministic color monogram always underneath; remote/SVG img on top with no-referrer & graceful fallback
    function iconHtml(p, lg) {
      var bg = hashColor(p.id || p.name);
      var fb = '<span class="tk-icon-fb" style="background:' + bg + '">' + esc(p.initial) + '</span>';
      var img = p.icon
        ? '<img src="' + esc(p.icon) + '" referrerpolicy="no-referrer" loading="lazy" onerror="var f=this.getAttribute(\'data-fb\');if(f&&this.src!==f){this.src=f;this.removeAttribute(\'data-fb\');}else{this.remove();}"' + (p.fallbackIcon && p.fallbackIcon !== p.icon ? ' data-fb="' + esc(p.fallbackIcon) + '"' : '') + '>'
        : '';
      return '<div class="tk-icon' + (lg ? ' lg' : '') + '">' + fb + img + '</div>';
    }

    function segNavHtml(active) {
      return '<div class="tk-seg">'
        + '<button class="tk-seg-btn ' + (active === 'home' ? 'on' : '') + '" data-tab="home">商店</button>'
        + '<button class="tk-seg-btn ' + (active === 'updates' ? 'on' : '') + '" data-tab="updates">更新' + (DATA.stats.updates > 0 ? ' (' + DATA.stats.updates + ')' : '') + '</button>'
        + '<button class="tk-seg-btn ' + (active === 'settings' ? 'on' : '') + '" data-tab="settings">管理</button>'
        + '</div>';
    }

    function subHeadHtml(title) {
      // When opened via hiker://page/ standalone route, Hiker already renders its native system title bar — do not duplicate!
      if (DATA.standalonePage && state.stack.length === 0) return '';
      return '<div class="tk-subhead"><button class="tk-back" data-back>‹ 返回</button><div class="tk-sub-title">' + esc(title) + '</div></div>';
    }

    function cardHtml(p) {
      var stCls = p.isSelf ? 'green' : (p.update ? 'amber' : (p.installed ? 'green' : ''));
      var btnText = p.isSelf ? '详情' : (p.isGroup ? '选择版本' : (p.update ? '更新' : (p.installed ? '打开' : '获取')));
      var btnCls = p.isSelf ? 'green' : (p.update ? 'amber' : (p.installed && !p.isGroup ? 'green' : ''));
      var btnAct = p.isGroup || p.isSelf ? 'detail' : (p.update || !p.installed ? 'quickImport' : 'quickOpen');
      return '<div class="tk-card" data-open-detail="' + esc(p.id) + '">'
        + iconHtml(p, false)
        + '<div class="tk-card-body">'
        + '<div class="tk-card-top"><span class="tk-card-name">' + esc(p.name) + '</span>' + (p.favorite ? '<span class="tk-star">★</span>' : '') + '</div>'
        + '<div class="tk-card-sub"><span class="tk-tag ' + stCls + '">' + esc(p.status) + '</span><span class="tk-tag">' + esc(p.categoryName) + '</span><span class="tk-tag">' + esc(p.version) + '</span></div>'
        + '<div class="tk-card-desc">' + esc(p.summary) + '</div>'
        + '</div>'
        + '<button class="tk-act ' + btnCls + '" data-card-act="' + btnAct + '" data-pid="' + esc(p.id) + '">' + btnText + '</button>'
        + '</div>';
    }

    function filterPrograms() {
      var q = state.q.replace(/^\s+|\s+$/g, '').toLowerCase();
      var regular = [], helpers = [];
      for (var i = 0; i < DATA.programs.length; i++) {
        var p = DATA.programs[i];
        if (state.scope === 'installed' && !p.installed) continue;
        if (state.scope === 'updates' && !p.update) continue;
        if (state.scope === 'favorites' && !p.favorite) continue;
        if (state.cat !== 'all' && p.category !== state.cat) continue;
        if (q) {
          var hay = (p.name + ' ' + p.id + ' ' + p.categoryName + ' ' + p.desc + ' ' + p.version).toLowerCase();
          if (hay.indexOf(q) < 0) continue;
        }
        if (p.isHelper) helpers.push(p);
        else regular.push(p);
      }
      return { regular: regular, helpers: helpers };
    }

    function renderListOnly() {
      var el = document.getElementById('storeListHost');
      if (!el) return;
      var res = filterPrograms();
      var total = res.regular.length + res.helpers.length;
      if (!total) {
        el.innerHTML = '<div class="tk-empty"><div class="tk-empty-t">没有找到匹配的规则</div><div>试试切换分类、清空搜索词或点击右上角同步目录</div></div>';
        return;
      }
      var html = '<div class="tk-list">';
      for (var i = 0; i < res.regular.length; i++) html += cardHtml(res.regular[i]);
      html += '</div>';
      if (res.helpers.length) {
        html += '<div class="tk-sec"><span>辅助与历史升级入口</span><span>' + res.helpers.length + ' 项</span></div><div class="tk-list">';
        for (var j = 0; j < res.helpers.length; j++) html += cardHtml(res.helpers[j]);
        html += '</div>';
      }
      el.innerHTML = html;
    }

    function homeView() {
      var catsHtml = '';
      for (var i = 0; i < DATA.categories.length; i++) {
        var c = DATA.categories[i];
        catsHtml += '<button class="tk-cat ' + (state.cat === c.id ? 'on' : '') + '" data-cat="' + esc(c.id) + '">' + esc(c.label) + ' ' + c.count + '</button>';
      }
      var syncErr = DATA.sync.lastError ? '<span class="tk-meta-warn">· 上次同步失败（已保留旧数据）</span>' : '';
      return '<div class="tk-topbar">'
        + '<div class="tk-brand"><span class="tk-brand-title">规则仓库</span><span class="tk-pill-badge">' + esc(DATA.localVersion) + ' 本地</span></div>'
        + '<button class="tk-sync-btn" data-static="sync"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg><span>同步</span></button>'
        + '</div>'
        + segNavHtml('home')
        + '<div class="tk-search">'
        + '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
        + '<input id="searchInput" type="search" placeholder="搜索规则名称、分类或简介…" value="' + esc(state.q) + '">'
        + (state.q ? '<button class="tk-clear" data-clear-q>×</button>' : '')
        + '</div>'
        + '<div class="tk-overview">'
        + '<div class="tk-stat ' + (state.scope === 'all' ? 'on' : '') + '" data-scope="all"><div class="tk-stat-num">' + DATA.stats.all + '</div><div class="tk-stat-lbl">全部规则</div></div>'
        + '<div class="tk-stat ' + (state.scope === 'installed' ? 'on' : '') + '" data-scope="installed"><div class="tk-stat-num">' + DATA.stats.installed + '</div><div class="tk-stat-lbl">已安装</div></div>'
        + '<div class="tk-stat ' + (state.scope === 'updates' ? 'on' : '') + '" data-scope="updates"><div class="tk-stat-num">' + DATA.stats.updates + '</div><div class="tk-stat-lbl">可更新</div></div>'
        + '<div class="tk-stat ' + (state.scope === 'favorites' ? 'on' : '') + '" data-scope="favorites"><div class="tk-stat-num">' + DATA.stats.favorites + '</div><div class="tk-stat-lbl">收藏</div></div>'
        + '</div>'
        + '<div class="tk-cats">' + catsHtml + '</div>'
        + '<div class="tk-meta-bar"><span>' + esc(DATA.sync.shortBar) + '</span>' + syncErr + '</div>'
        + '<div id="storeListHost"></div>';
    }

    function detailView() {
      var p = byId(state.id);
      if (!p) return subHeadHtml('规则详情') + '<div class="tk-empty"><div class="tk-empty-t">未找到该规则</div></div>';
      var actionBtns = '';
      if (p.isGroup) {
        actionBtns = '<button class="tk-btn-pri" data-pid="' + esc(p.id) + '" data-act="refreshCh">刷新版本列表</button>'
          + '<button class="tk-btn-sec" data-pid="' + esc(p.id) + '" data-act="fav">' + (p.favorite ? '已收藏 ★' : '加入收藏') + '</button>';
      } else {
        actionBtns = '<button class="tk-btn-pri" data-pid="' + esc(p.id) + '" data-act="import">' + (p.update ? '更新到最新版' : '导入 / 安装') + '</button>'
          + '<button class="tk-btn-sec" data-pid="' + esc(p.id) + '" data-act="open">打开规则</button>';
      }

      var verCenter = '';
      if (p.isGroup) {
        verCenter += '<div class="tk-sec"><span>版本中心</span><span>共 ' + p.channels.length + ' 个版本</span></div>';
        if (!p.channels.length) {
          verCenter += '<div class="tk-empty"><div class="tk-empty-t">暂无可用版本</div><div>点击上方「刷新版本列表」获取</div></div>';
        } else {
          for (var i = 0; i < p.channels.length; i++) {
            var ch = p.channels[i];
            var badgeCls = ch.channel === 'stable' ? 'blue' : (ch.channel === 'test' ? 'amber' : 'indigo');
            var hlHtml = '';
            for (var h = 0; h < ch.highlights.length; h++) hlHtml += '<span class="tk-tag">' + esc(ch.highlights[h]) + '</span>';
            verCenter += '<div class="tk-ch">'
              + '<div class="tk-ch-top"><div class="tk-ch-badges"><span class="tk-tag ' + badgeCls + '">' + esc(ch.label) + '</span>' + (ch.recommended ? '<span class="tk-tag green">推荐</span>' : '') + '</div><span class="tk-ch-date">' + esc(ch.updatedAt || '') + '</span></div>'
              + '<div class="tk-ch-ver">' + esc(ch.version) + '</div>'
              + (ch.desc ? '<div class="tk-ch-desc">' + esc(ch.desc) + '</div>' : '')
              + (hlHtml ? '<div class="tk-ch-hl">' + hlHtml + '</div>' : '')
              + '<button class="tk-ch-btn ' + (ch.recommended ? 'pri' : '') + '" data-ch-import="' + i + '" data-pid="' + esc(p.id) + '">导入此版本</button>'
              + '</div>';
          }
        }
      }

      var extraActions = !p.isGroup
        ? '<div class="tk-menu"><button class="tk-menu-item" data-pid="' + esc(p.id) + '" data-act="fav"><div><div class="tk-menu-t">' + (p.favorite ? '取消收藏' : '加入收藏') + '</div></div><span class="tk-menu-arr">›</span></button><button class="tk-menu-item" data-pid="' + esc(p.id) + '" data-act="clearRec"><div><div class="tk-menu-t">清除本地版本记录</div><div class="tk-menu-d">仅清除仓库记录，不删除海阔中的规则</div></div><span class="tk-menu-arr">›</span></button></div>'
        : '';

      var selfNotice = p.isSelf
        ? '<div class="tk-panel"><div class="tk-panel-t">版本说明</div>'
          + '<div class="tk-kv"><span class="tk-kv-k">当前运行版本</span><span class="tk-kv-v" style="color:var(--tk-green)">' + esc(DATA.versionLabel) + '</span></div>'
          + '<div class="tk-kv"><span class="tk-kv-k">远端分发版本</span><span class="tk-kv-v">' + esc(p.distSummary) + '</span></div>'
          + '<div class="tk-kv"><span class="tk-kv-k">运行模式</span><span class="tk-kv-v">本地优先（不依赖 GitHub 启动）</span></div>'
          + '</div>'
        : '';

      return subHeadHtml(p.name)
        + '<div class="tk-hero">'
        + '<div class="tk-hero-top">' + iconHtml(p, true)
        + '<div class="tk-hero-info"><div class="tk-hero-name">' + esc(p.name) + (p.favorite ? ' <span class="tk-star">★</span>' : '') + '</div>'
        + '<div class="tk-hero-meta"><span class="tk-tag blue">' + esc(p.categoryName) + '</span><span class="tk-tag ' + (p.isSelf ? 'green' : '') + '">' + esc(p.version) + '</span>' + (p.updatedAt ? '<span>更新 ' + esc(p.updatedAt) + '</span>' : '') + '</div>'
        + '</div></div>'
        + '<div class="tk-hero-acts">' + actionBtns + '</div>'
        + '</div>'
        + (p.desc ? '<div class="tk-panel"><div class="tk-panel-t">应用简介</div><div class="tk-panel-p">' + esc(p.desc) + '</div></div>' : '')
        + selfNotice
        + verCenter
        + extraActions
        + '<div class="tk-panel"><div class="tk-panel-t">应用信息</div>'
        + '<div class="tk-kv"><span class="tk-kv-k">分类</span><span class="tk-kv-v">' + esc(p.categoryName + (p.subCategory ? ' / ' + p.subCategory : '')) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">运行方式</span><span class="tk-kv-v">' + esc(p.modeLabel) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">安装状态</span><span class="tk-kv-v">' + esc(p.localVersion) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">目录索引</span><span class="tk-kv-v">' + esc(DATA.sync.indexUpdatedAt) + '</span></div>'
        + '</div>';
    }

    function updatesView() {
      var up = [], grp = [];
      for (var i = 0; i < DATA.programs.length; i++) {
        var p = DATA.programs[i];
        if (p.update) up.push(p);
        if (p.isGroup) grp.push(p);
      }
      var html = '<div class="tk-topbar"><div class="tk-brand"><span class="tk-brand-title">更新与版本</span></div><button class="tk-sync-btn" data-static="sync">检查更新</button></div>'
        + (!DATA.standalonePage ? segNavHtml('updates') : '')
        + '<div class="tk-panel"><div class="tk-kv"><span class="tk-kv-k">索引发布时间</span><span class="tk-kv-v">' + esc(DATA.sync.indexUpdatedAt) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">本机最近同步</span><span class="tk-kv-v">' + esc(DATA.sync.deviceSyncedText) + '</span></div></div>';
      html += '<div class="tk-sec"><span>可更新规则</span><span>' + up.length + ' 项</span></div>';
      if (!up.length) html += '<div class="tk-empty"><div class="tk-empty-t">已记录规则暂无待更新项</div><div>点击右上角「检查更新」同步最新集中索引</div></div>';
      else { html += '<div class="tk-list">'; for (var u = 0; u < up.length; u++) html += cardHtml(up[u]); html += '</div>'; }
      html += '<div class="tk-sec"><span>版本中心（多版本规则）</span><span>' + grp.length + ' 项</span></div><div class="tk-list">';
      for (var g = 0; g < grp.length; g++) html += cardHtml(grp[g]);
      html += '</div>';
      return html;
    }

    function historyView() {
      var imps = DATA.history.imports || [], ops = DATA.history.opens || [];
      var html = subHeadHtml('安装与使用历史');
      html += '<div class="tk-sec"><span>最近导入</span><span>' + imps.length + ' 条</span></div>';
      if (!imps.length) html += '<div class="tk-empty"><div class="tk-empty-t">暂无导入记录</div></div>';
      else {
        html += '<div class="tk-menu">';
        for (var i = 0; i < imps.length; i++) {
          html += '<button class="tk-menu-item" data-open-detail="' + esc(imps[i].id) + '"><div><div class="tk-menu-t">' + esc(imps[i].name || imps[i].id) + '</div><div class="tk-menu-d">' + esc(imps[i].version || '') + '</div></div><span class="tk-menu-arr">›</span></button>';
        }
        html += '</div>';
      }
      if (imps.length || ops.length) {
        html += '<button class="tk-ch-btn" data-static="clearHistory">清空历史记录（保留收藏与本地程序）</button>';
      }
      return html;
    }

    function diagnosticsView() {
      var s = DATA.selfInfo;
      return subHeadHtml('本地运行诊断')
        + '<div class="tk-panel"><div class="tk-panel-t">运行版本与内核</div>'
        + '<div class="tk-kv"><span class="tk-kv-k">实际运行版本</span><span class="tk-kv-v" style="color:var(--tk-green)">' + esc(DATA.versionLabel) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">业务代码基线</span><span class="tk-kv-v">Stable ' + esc(s.baselineVersion) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">远端分发版本</span><span class="tk-kv-v">' + esc(s.distVersion) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">运行模式</span><span class="tk-kv-v">' + esc(s.runMode) + '</span></div>'
        + '</div>'
        + '<div class="tk-panel"><div class="tk-panel-t">本地 Core 文件状态</div>'
        + '<div class="tk-kv"><span class="tk-kv-k">文件路径</span><span class="tk-kv-v">' + esc(s.corePath) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">文件大小</span><span class="tk-kv-v">' + esc(s.coreKb + (s.coreBytes ? ' (' + s.coreBytes + ' B)' : '')) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">SHA-256 前缀</span><span class="tk-kv-v">' + esc(s.coreSha8) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">最近安装时间</span><span class="tk-kv-v">' + esc(s.installedAtText) + '</span></div>'
        + '</div>'
        + '<div class="tk-panel"><div class="tk-panel-t">集中目录索引状态</div>'
        + '<div class="tk-kv"><span class="tk-kv-k">索引发布时间</span><span class="tk-kv-v">' + esc(DATA.sync.indexUpdatedAt) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">本机最近同步</span><span class="tk-kv-v">' + esc(DATA.sync.deviceSyncedText) + '</span></div>'
        + '<div class="tk-kv"><span class="tk-kv-k">同步来源</span><span class="tk-kv-v">' + esc(DATA.sync.source || '内置快照') + '</span></div>'
        + (DATA.sync.lastError ? '<div class="tk-kv"><span class="tk-kv-k">最近同步错误</span><span class="tk-kv-v" style="color:var(--tk-amber)">' + esc(DATA.sync.lastError) + '</span></div>' : '')
        + '</div>'
        + '<button class="tk-ch-btn pri" data-native-page="hiker://page/ruleRepoUpdate?rule=&simple=true#noHistory#" data-native-title="本地安装与修复">打开本地程序安装 / 修复页</button>';
    }

    function settingsView() {
      return '<div class="tk-topbar"><div class="tk-brand"><span class="tk-brand-title">管理中心</span><span class="tk-pill-badge">' + esc(DATA.localVersion) + '</span></div></div>'
        + (!DATA.standalonePage ? segNavHtml('settings') : '')
        + '<div class="tk-sec"><span>我的内容</span></div>'
        + '<div class="tk-menu">'
        + '<button class="tk-menu-item" data-native-page="hiker://page/ruleRepoCategory?rule=&simple=true&view=installed" data-native-title="已安装规则"><div><div class="tk-menu-t">已安装规则（实时探测并校准计数）</div><div class="tk-menu-d">检测手机中实际已安装的小程序并刷新首页统计</div></div><span class="tk-menu-arr">›</span></button>'
        + '<button class="tk-menu-item" data-go="history"><div><div class="tk-menu-t">安装与使用历史</div><div class="tk-menu-d">查看最近导入和访问记录（' + DATA.history.imports.length + ' 条）</div></div><span class="tk-menu-arr">›</span></button>'
        + '</div>'
        + '<div class="tk-sec"><span>目录与缓存</span></div>'
        + '<div class="tk-menu">'
        + '<button class="tk-menu-item" data-static="sync"><div><div class="tk-menu-t">同步集中目录与版本</div><div class="tk-menu-d">' + esc(DATA.sync.shortBar) + '</div></div><span class="tk-menu-arr">›</span></button>'
        + '<button class="tk-menu-item" data-static="clearCache"><div><div class="tk-menu-t">清理目录缓存</div><div class="tk-menu-d">仅恢复内置快照，不删除本地程序与用户数据</div></div><span class="tk-menu-arr">›</span></button>'
        + '<button class="tk-menu-item" data-static="toggleProbe"><div><div class="tk-menu-t">按需安装探测：' + (DATA.probeEnabled ? '已开启' : '已关闭') + '</div><div class="tk-menu-d">仅在已安装页与同步时更新，首页始终零探测</div></div><span class="tk-menu-arr">›</span></button>'
        + '</div>'
        + '<div class="tk-sec"><span>维护与诊断</span></div>'
        + '<div class="tk-menu">'
        + '<button class="tk-menu-item" data-native-page="hiker://page/ruleRepoUpdate?rule=&simple=true#noHistory#" data-native-title="本地安装与修复"><div><div class="tk-menu-t">本地程序安装与修复</div><div class="tk-menu-d">安全备份升级或修复本地 main.js，保留用户数据</div></div><span class="tk-menu-arr">›</span></button>'
        + '<button class="tk-menu-item" data-go="diagnostics"><div><div class="tk-menu-t">本地运行诊断</div><div class="tk-menu-d">查看版本、Core 大小、校验值、文件路径与同步详情</div></div><span class="tk-menu-arr">›</span></button>'
        + '</div>';
    }

    function pushView(view, id) {
      state.stack.push({ view: state.view, id: state.id });
      state.view = view;
      state.id = id || '';
      render();
      host.scrollTop = 0;
    }
    function goBack() {
      var prev = state.stack.pop();
      if (prev) { state.view = prev.view; state.id = prev.id; render(); }
      else if (state.view !== 'home' && !DATA.standalonePage) { state.view = 'home'; state.id = ''; render(); }
      else { var b = bridge(); if (b && b.back) try { b.back(false); } catch (e) {} }
    }

    function render() {
      if (state.view === 'detail') host.innerHTML = detailView();
      else if (state.view === 'updates') host.innerHTML = updatesView();
      else if (state.view === 'history') host.innerHTML = historyView();
      else if (state.view === 'diagnostics') host.innerHTML = diagnosticsView();
      else if (state.view === 'settings') host.innerHTML = settingsView();
      else { host.innerHTML = homeView(); renderListOnly(); }
    }

    document.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== document) {
        if (t.getAttribute) {
          var cardAct = t.getAttribute('data-card-act');
          if (cardAct) {
            e.stopPropagation();
            var cp = byId(t.getAttribute('data-pid'));
            if (!cp) return;
            if (cardAct === 'detail') pushView('detail', cp.id);
            else if (cardAct === 'quickImport') runAction(cp.actions.importUrl, 'import', cp);
            else if (cardAct === 'quickOpen') runAction(cp.actions.openUrl, 'open', cp);
            return;
          }
          var openDet = t.getAttribute('data-open-detail');
          if (openDet) { pushView('detail', openDet); return; }
          if (t.hasAttribute('data-back')) { goBack(); return; }
          var tab = t.getAttribute('data-tab');
          if (tab) { state.stack = []; state.view = tab; state.id = ''; render(); host.scrollTop = 0; return; }
          var go = t.getAttribute('data-go');
          if (go) { pushView(go, ''); return; }
          var scope = t.getAttribute('data-scope');
          if (scope) { state.scope = scope; render(); return; }
          var cat = t.getAttribute('data-cat');
          if (cat) { state.cat = cat; render(); return; }
          if (t.hasAttribute('data-clear-q')) { state.q = ''; render(); return; }
          var stAct = t.getAttribute('data-static');
          if (stAct && DATA.staticActions[stAct]) { runAction(DATA.staticActions[stAct], stAct, null); return; }
          var np = t.getAttribute('data-native-page');
          if (np) { openNativePage(np, t.getAttribute('data-native-title') || DATA.title, 'tk-v10-native'); return; }
          var chIdx = t.getAttribute('data-ch-import');
          if (chIdx !== null) {
            var dp = byId(t.getAttribute('data-pid'));
            var chObj = dp && dp.channels[Number(chIdx)];
            if (chObj) runAction(chObj.importUrl, 'import', dp);
            return;
          }
          var act = t.getAttribute('data-act');
          if (act) {
            var p = byId(t.getAttribute('data-pid'));
            if (!p) return;
            if (act === 'import') runAction(p.actions.importUrl, 'import', p);
            else if (act === 'open') runAction(p.actions.openUrl, 'open', p);
            else if (act === 'fav') runAction(p.actions.favUrl, 'fav', p);
            else if (act === 'refreshCh') runAction(p.actions.refreshChUrl, 'refreshCh', p);
            else if (act === 'clearRec') runAction(p.actions.clearRecUrl, 'clearRec', p);
            return;
          }
        }
        t = t.parentNode;
      }
    });

    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'searchInput') {
        state.q = e.target.value || '';
        renderListOnly();
      }
    });

    render();
  };

  R.buildStoreHtml = function (initialView, initialId, standalonePage) {
    var data = this.buildStorePayload(initialView, initialId, standalonePage);
    return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><title>'
      + String(data.title || '规则仓库')
      + '</title><style>' + this.storeCss() + '</style></head><body><div class="tk-app' + (standalonePage ? ' standalone' : '') + '"><main id="mainHost" class="tk-main"></main></div><div id="toast" class="tk-toast"></div><script>var DATA='
      + this.hybridJson(data) + ';(' + this.storeClientScript.toString() + ')();<\/script></body></html>';
  };

  // Preserve V8 native renderers as fallback, and upgrade primary pages to V10 Store WebView!
  var nativeFallback = {
    home: R.home,
    detail: R.detailPage,
    updates: R.updatesPage,
    settings: R.settingsPage,
    history: R.historyPage,
    about: R.aboutPage,
    category: R.categoryPage
  };

  R.storePage = function (initialView, initialId, pageTitle, standalonePage, fallbackFn) {
    if (!this.hybridCanWeb()) return fallbackFn.call(this);
    try {
      this.resetRenderMem && this.resetRenderMem();
      setPageTitle(pageTitle || '规则仓库');
      var html = this.buildStoreHtml(initialView, initialId, !!standalonePage);
      setResult([this.hybridWebItem(html, initialView || 'home')]);
    } catch (e) {
      return fallbackFn.call(this);
    }
  };

  R.home = function () { return this.storePage('home', '', '规则仓库', false, nativeFallback.home); };
  R.updatesPage = function () { return this.storePage('updates', '', '更新与版本', true, nativeFallback.updates); };
  R.settingsPage = function () { return this.storePage('settings', '', '管理中心', true, nativeFallback.settings); };
  R.historyPage = function () { return this.storePage('history', '', '安装与使用历史', true, nativeFallback.history); };
  R.aboutPage = function () { return this.storePage('diagnostics', '', '本地运行诊断', true, nativeFallback.about); };
  R.detailPage = function () {
    var params = typeof MY_PARAMS === 'object' && MY_PARAMS ? MY_PARAMS : {};
    var id = String(params.hc_repo_item_id || getParam('id') || '');
    var item = this.findById(id, false);
    return this.storePage('detail', id, (item && item.name) || '规则详情', true, nativeFallback.detail);
  };
  // When user opens "已安装规则" (native page), also refresh the cached presence snapshot so homepage counts stay accurate!
  R.categoryPage = function () {
    try {
      var view = String(getParam('view') || 'installed');
      if (view === 'installed') this.refreshPresenceSnapshot();
    } catch (e) {}
    return nativeFallback.category.call(this);
  };
})(HikerRuleRepo,":root{--tk-bg:#F3F6FB;--tk-surface:#FFFFFF;--tk-surface2:#EDF1F7;--tk-border:rgba(15,23,42,.08);--tk-border-strong:rgba(15,23,42,.14);--tk-text:#0F172A;--tk-text2:#475569;--tk-text3:#64748B;--tk-primary:#1677FF;--tk-primary-soft:rgba(22,119,255,.12);--tk-green:#16A34A;--tk-green-soft:rgba(22,163,74,.13);--tk-amber:#D97706;--tk-amber-soft:rgba(217,119,6,.14);--tk-indigo:#4F46E5;--tk-indigo-soft:rgba(79,70,229,.12);--tk-danger:#DC2626;--tk-danger-soft:rgba(220,38,38,.12);--tk-shadow:0 2px 10px rgba(15,23,42,.045);--tk-r-sm:8px;--tk-r-md:13px;--tk-r-lg:16px;--tk-r-xl:18px}@media (prefers-color-scheme:dark){:root{--tk-bg:#0B0F17;--tk-surface:#141B26;--tk-surface2:#1D2636;--tk-border:rgba(255,255,255,.09);--tk-border-strong:rgba(255,255,255,.16);--tk-text:#F1F5F9;--tk-text2:#CBD5E1;--tk-text3:#94A3B8;--tk-primary:#3B82F6;--tk-primary-soft:rgba(59,130,246,.20);--tk-green:#22C55E;--tk-green-soft:rgba(34,197,94,.20);--tk-amber:#F59E0B;--tk-amber-soft:rgba(245,158,11,.20);--tk-indigo:#818CF8;--tk-indigo-soft:rgba(129,140,248,.20);--tk-danger:#F87171;--tk-danger-soft:rgba(248,113,113,.20);--tk-shadow:0 2px 14px rgba(0,0,0,.40)}}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;padding:0;height:100%;background:var(--tk-bg);color:var(--tk-text);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Noto Sans SC\",sans-serif;font-size:14px;line-height:1.45;overflow:hidden}.tk-app{display:flex;flex-direction:column;height:100%}.tk-main{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 14px 92px}.tk-app.standalone .tk-main{padding-top:58px}.tk-topbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.tk-brand{display:flex;align-items:center;gap:7px;min-width:0}.tk-brand-title{font-size:19px;font-weight:750;letter-spacing:-.2px;white-space:nowrap}.tk-pill-badge{font-size:11px;font-weight:600;color:var(--tk-green);background:var(--tk-green-soft);padding:2px 8px;border-radius:999px;white-space:nowrap}.tk-sync-btn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--tk-border-strong);background:var(--tk-surface);color:var(--tk-primary);font-size:12px;font-weight:600;padding:6px 12px;border-radius:999px;cursor:pointer;box-shadow:var(--tk-shadow)}.tk-sync-btn:active{opacity:.75}.tk-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:var(--tk-surface2);border:1px solid var(--tk-border);border-radius:12px;padding:3px;margin-bottom:10px}.tk-seg-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:none;background:transparent;color:var(--tk-text2);font-size:13px;font-weight:600;padding:7px 6px;border-radius:9px;cursor:pointer;transition:background .15s,color .15s}.tk-seg-btn.on{background:var(--tk-surface);color:var(--tk-primary);box-shadow:var(--tk-shadow)}.tk-search{display:flex;align-items:center;gap:8px;background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:14px;padding:9px 12px;margin-bottom:10px;box-shadow:var(--tk-shadow)}.tk-search svg{flex-shrink:0;color:var(--tk-text3)}.tk-search input{flex:1;border:none;outline:none;background:transparent;color:var(--tk-text);font-size:14px;min-width:0}.tk-search input::placeholder{color:var(--tk-text3)}.tk-clear{border:none;background:var(--tk-surface2);color:var(--tk-text2);width:20px;height:20px;border-radius:50%;font-size:12px;line-height:20px;padding:0;cursor:pointer}.tk-overview{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}.tk-stat{background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-md);padding:8px 4px;text-align:center;cursor:pointer;box-shadow:var(--tk-shadow)}.tk-stat.on{border-color:var(--tk-primary);background:var(--tk-primary-soft)}.tk-stat-num{font-size:16px;font-weight:750;line-height:1.2}.tk-stat-lbl{font-size:11px;color:var(--tk-text3);margin-top:2px}.tk-stat.on .tk-stat-num,.tk-stat.on .tk-stat-lbl{color:var(--tk-primary)}.tk-cats{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;scrollbar-width:none}.tk-cats::-webkit-scrollbar{display:none}.tk-cat{flex-shrink:0;border:1px solid var(--tk-border);background:var(--tk-surface);color:var(--tk-text2);font-size:12px;font-weight:600;padding:6px 12px;border-radius:999px;cursor:pointer}.tk-cat.on{background:var(--tk-primary);color:#fff;border-color:var(--tk-primary)}.tk-meta-bar{font-size:11px;color:var(--tk-text3);margin:0 2px 10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.tk-meta-warn{color:var(--tk-amber);font-weight:600}.tk-list{display:flex;flex-direction:column;gap:9px}.tk-card{display:flex;align-items:center;gap:12px;background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-lg);padding:11px 12px;box-shadow:var(--tk-shadow);cursor:pointer;text-align:left;width:100%}.tk-card:active{transform:scale(.992)}.tk-icon{position:relative;width:46px;height:46px;border-radius:12px;flex-shrink:0;overflow:hidden;display:flex;align-items:center;justify-content:center;border:1px solid var(--tk-border);background:var(--tk-surface2)}.tk-icon.lg{width:60px;height:60px;border-radius:15px}.tk-icon-fb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:#fff;user-select:none}.tk-icon.lg .tk-icon-fb{font-size:24px}.tk-icon img{position:relative;z-index:1;width:100%;height:100%;object-fit:cover;display:block;background:var(--tk-surface)}.tk-card-body{flex:1;min-width:0}.tk-card-top{display:flex;align-items:center;gap:5px;min-width:0}.tk-card-name{font-size:15px;font-weight:700;color:var(--tk-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tk-star{color:#F59E0B;font-size:13px;flex-shrink:0}.tk-card-sub{display:flex;align-items:center;gap:5px;margin-top:3px;flex-wrap:wrap}.tk-tag{font-size:10px;font-weight:600;padding:1px 6px;border-radius:6px;background:var(--tk-surface2);color:var(--tk-text2)}.tk-tag.blue{background:var(--tk-primary-soft);color:var(--tk-primary)}.tk-tag.green{background:var(--tk-green-soft);color:var(--tk-green)}.tk-tag.amber{background:var(--tk-amber-soft);color:var(--tk-amber)}.tk-tag.indigo{background:var(--tk-indigo-soft);color:var(--tk-indigo)}.tk-card-desc{font-size:12px;color:var(--tk-text3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tk-act{flex-shrink:0;border:none;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;background:var(--tk-primary-soft);color:var(--tk-primary)}.tk-act.green{background:var(--tk-green-soft);color:var(--tk-green)}.tk-act.amber{background:var(--tk-amber-soft);color:var(--tk-amber)}.tk-sec{font-size:12px;font-weight:700;color:var(--tk-text3);margin:14px 2px 8px;display:flex;align-items:center;justify-content:space-between}.tk-subhead{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;padding:6px 0 10px;margin-bottom:4px;background:var(--tk-bg)}.tk-back{display:inline-flex;align-items:center;gap:4px;height:34px;padding:0 11px;border-radius:999px;border:1px solid var(--tk-border-strong);background:var(--tk-surface);color:var(--tk-text);font-size:13px;font-weight:600;cursor:pointer;box-shadow:var(--tk-shadow)}.tk-sub-title{font-size:16px;font-weight:700;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tk-hero{background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-xl);padding:14px;box-shadow:var(--tk-shadow);margin-bottom:12px}.tk-hero-top{display:flex;gap:14px;align-items:center}.tk-hero-info{flex:1;min-width:0}.tk-hero-name{font-size:18px;font-weight:750;color:var(--tk-text)}.tk-hero-meta{font-size:12px;color:var(--tk-text3);margin-top:4px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.tk-hero-acts{display:flex;gap:10px;margin-top:14px}.tk-btn-pri{flex:1;border:none;border-radius:12px;padding:10px 12px;font-size:14px;font-weight:600;background:var(--tk-primary);color:#fff;cursor:pointer}.tk-btn-sec{flex:1;border:1px solid var(--tk-border-strong);border-radius:12px;padding:10px 12px;font-size:14px;font-weight:600;background:var(--tk-surface2);color:var(--tk-text);cursor:pointer}.tk-btn-pri:active,.tk-btn-sec:active{opacity:.8}.tk-panel{background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-lg);padding:13px 14px;box-shadow:var(--tk-shadow);margin-bottom:12px}.tk-panel-t{font-size:14px;font-weight:700;margin-bottom:8px;color:var(--tk-text)}.tk-panel-p{font-size:13px;color:var(--tk-text2);line-height:1.6;white-space:pre-line}.tk-kv{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--tk-border);font-size:13px}.tk-kv:last-child{border-bottom:none}.tk-kv-k{color:var(--tk-text3);flex-shrink:0}.tk-kv-v{color:var(--tk-text);font-weight:500;text-align:right;word-break:break-all}.tk-ch{background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-lg);padding:13px 14px;box-shadow:var(--tk-shadow);margin-bottom:10px}.tk-ch-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.tk-ch-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.tk-ch-ver{font-size:15px;font-weight:700;color:var(--tk-text);margin-top:6px}.tk-ch-date{font-size:11px;color:var(--tk-text3)}.tk-ch-desc{font-size:13px;color:var(--tk-text2);margin-top:6px;line-height:1.5}.tk-ch-hl{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.tk-ch-btn{margin-top:10px;width:100%;border:none;border-radius:10px;padding:9px;font-size:13px;font-weight:600;background:var(--tk-primary-soft);color:var(--tk-primary);cursor:pointer}.tk-ch-btn.pri{background:var(--tk-primary);color:#fff}.tk-menu{background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-lg);overflow:hidden;box-shadow:var(--tk-shadow);margin-bottom:12px}.tk-menu-item{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:none;background:transparent;padding:13px 14px;text-align:left;cursor:pointer;border-bottom:1px solid var(--tk-border);color:var(--tk-text)}.tk-menu-item:last-child{border-bottom:none}.tk-menu-item:active{background:var(--tk-surface2)}.tk-menu-t{font-size:14px;font-weight:600;color:var(--tk-text)}.tk-menu-d{font-size:12px;color:var(--tk-text3);margin-top:2px}.tk-menu-arr{color:var(--tk-text3);font-size:16px}.tk-empty{text-align:center;padding:34px 16px;color:var(--tk-text3);background:var(--tk-surface);border:1px solid var(--tk-border);border-radius:var(--tk-r-lg)}.tk-empty-t{font-size:15px;font-weight:600;color:var(--tk-text2);margin-bottom:4px}.tk-loading{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--tk-primary)}.tk-toast{position:fixed;left:50%;bottom:88px;transform:translateX(-50%) translateY(10px);background:rgba(15,23,42,.92);color:#fff;font-size:13px;padding:9px 16px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .18s,transform .18s;max-width:86%;text-align:center;z-index:99}.tk-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}","{\"schema\":1,\"revision\":\"202608242230\",\"generatedAt\":\"2026-08-24 22:30\",\"format\":\"bundled-svg-v1\",\"icons\":{\"rule-repo\":{\"type\":\"svg\",\"name\":\"rule-repo\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#55B5FF\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#2468F2\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><path d=\\\"M43 67c2-18 17-30 35-30 14 0 27 8 32 21 15 1 26 12 26 26 0 15-12 27-27 27H46c-15 0-27-11-27-26 0-12 9-23 24-24z\\\" fill=\\\"#fff\\\" opacity=\\\".96\\\"/>\\n<g fill=\\\"#2E76F6\\\"><rect x=\\\"48\\\" y=\\\"68\\\" width=\\\"24\\\" height=\\\"24\\\" rx=\\\"4\\\"/><rect x=\\\"77\\\" y=\\\"68\\\" width=\\\"24\\\" height=\\\"24\\\" rx=\\\"4\\\"/><rect x=\\\"48\\\" y=\\\"97\\\" width=\\\"24\\\" height=\\\"20\\\" rx=\\\"4\\\"/><rect x=\\\"77\\\" y=\\\"97\\\" width=\\\"24\\\" height=\\\"20\\\" rx=\\\"4\\\"/></g></svg>\"},\"huangdou\":{\"type\":\"svg\",\"name\":\"huangdou\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#FFDA28\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#FFB300\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">H</text></svg>\"},\"mdai\":{\"type\":\"svg\",\"name\":\"mdai\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#141018\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#281333\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><path d=\\\"M69 52 L69 108 L116 80 Z\\\" fill=\\\"#B14CFF\\\"/><path d=\\\"M85 60 L85 100 L119 80 Z\\\" fill=\\\"#47D7FF\\\" opacity=\\\".9\\\"/><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#B14CFF\\\" opacity=\\\".92\\\">AI</text></svg>\"},\"madou\":{\"type\":\"svg\",\"name\":\"madou\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#171717\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#0B0B0B\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFD54A\\\">M</text></svg>\"},\"hanime1\":{\"type\":\"svg\",\"name\":\"hanime1\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#111111\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#050505\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#F01625\\\">H</text></svg>\"},\"acfun\":{\"type\":\"svg\",\"name\":\"acfun\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#FFF4F6\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#FFE6EA\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#F4475B\\\">C</text></svg>\"},\"acfun-web\":{\"type\":\"svg\",\"name\":\"acfun-web\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#FFF4F6\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#FFE6EA\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#F4475B\\\">C</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#F4475B\\\" opacity=\\\".92\\\">WEB</text></svg>\"},\"tangtoutiao\":{\"type\":\"svg\",\"name\":\"tangtoutiao\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#FF6A5B\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#FF3D67\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">汤</text></svg>\"},\"javbus\":{\"type\":\"svg\",\"name\":\"javbus\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#E60012\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#B7000E\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">J</text></svg>\"},\"myav\":{\"type\":\"svg\",\"name\":\"myav\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#2B2B2B\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#111111\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"68\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">AV</text></svg>\"},\"pornhub\":{\"type\":\"svg\",\"name\":\"pornhub\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#171717\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#000000\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FF9900\\\">P</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#FF9900\\\" opacity=\\\".92\\\">HUB</text></svg>\"},\"javdb-v3\":{\"type\":\"svg\",\"name\":\"javdb-v3\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#F0007A\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#C90068\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">番</text></svg>\"},\"51chigua\":{\"type\":\"svg\",\"name\":\"51chigua\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#111111\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#050505\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"68\\\" font-weight=\\\"900\\\" fill=\\\"#FF3D83\\\">51</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#FF3D83\\\" opacity=\\\".92\\\">吃瓜</text></svg>\"},\"911baoliao\":{\"type\":\"svg\",\"name\":\"911baoliao\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#FF5A42\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#E8331D\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"50\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">911</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#FFFFFF\\\" opacity=\\\".92\\\">爆料</text></svg>\"},\"xvideos\":{\"type\":\"svg\",\"name\":\"xvideos\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#191919\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#050505\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"92\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#F03737\\\">X</text></svg>\"},\"tangxincyuan\":{\"type\":\"svg\",\"name\":\"tangxincyuan\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#FF7FB5\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#8F5BFF\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">糖</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#FFFFFF\\\" opacity=\\\".92\\\">次元</text></svg>\"},\"javmenu\":{\"type\":\"svg\",\"name\":\"javmenu\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#1F2937\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#111827\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"82\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">J</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#FFFFFF\\\" opacity=\\\".92\\\">MENU</text></svg>\"},\"18av\":{\"type\":\"svg\",\"name\":\"18av\",\"svg\":\"<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"160\\\" height=\\\"160\\\" viewBox=\\\"0 0 160 160\\\"><defs><linearGradient id=\\\"g\\\" x1=\\\"0\\\" y1=\\\"0\\\" x2=\\\"1\\\" y2=\\\"1\\\"><stop stop-color=\\\"#7D2AE8\\\"/><stop offset=\\\"1\\\" stop-color=\\\"#4A1B9A\\\"/></linearGradient></defs><rect width=\\\"160\\\" height=\\\"160\\\" rx=\\\"34\\\" fill=\\\"url(#g)\\\"/><text x=\\\"80\\\" y=\\\"82\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"68\\\" font-weight=\\\"900\\\" fill=\\\"#FFFFFF\\\">18</text><text x=\\\"80\\\" y=\\\"124\\\" text-anchor=\\\"middle\\\" font-family=\\\"Arial, sans-serif\\\" font-size=\\\"22\\\" font-weight=\\\"700\\\" fill=\\\"#FFFFFF\\\" opacity=\\\".92\\\">AV</text></svg>\"}}}");
var __required=["home","categoryPage","searchPage","updatesPage","detailPage","channelPage","historyPage","settingsPage","aboutPage","syncManifest","syncCatalog","refreshChannel","manifest","items","findById","importRule","openRule","workspaceAction","workspaceStaticAction","iconOf","uiIcon","uiIconState","iconCdn","channelMeta","selfRuntimeInfo","buildStoreHtml","buildStorePayload","resolvedVersionInfo","bestStoreIcon","localBrandIconDataUrl","refreshPresenceSnapshot"],__missing=[];for(var __i=0;__i<__required.length;__i++)if(typeof HikerRuleRepo[__required[__i]]!=="function")__missing.push(__required[__i]);if(__missing.length)throw new Error("本地运行时契约缺失："+__missing.join(", "));
return HikerRuleRepo;
})()
