/* Tiankong Rule Repo V4.0.4 (stable-v4, pruned 14/39 modules): base commit 508e7271c8c2710cbf8438a9a36cc34f9a681166. */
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
/* Initial catalog sha256:b01211799eccf04f664ca7962d123d602c4f3153aa64c5930e4b17121345e88d */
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
  R.tiankongPresenceCachePath = R.tiankongLocalCorePath.replace(/\/main\.js$/, '/presence-cache.json');
  R.tiankongInstalledCachePath = R.tiankongLocalCorePath.replace(/\/main\.js$/, '/installed-cache.json');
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
      var f = new java.io.File(new java.net.URI(uri.replace(/ /g, '%20')));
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
          var f = new java.io.File(new java.net.URI(uri.replace(/ /g, '%20')));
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
          var f = new java.io.File(new java.net.URI(uri.replace(/ /g, '%20')));
          if (f.exists() === true && f.isFile() === true) f.delete();
        }
      }
    } catch (e) {}
  }

  R._readFileUtf8 = readFileUtf8;
  R._writeFileUtf8 = writeFileUtf8;
  R._deleteFileIfExists = deleteFileIfExists;

  // Strict Semver + Prerelease version comparator (fixes "4.0.0-test.1 > 4.0.0" & "Stable 4.0.2 > 4.0.2" bugs)
  function parseSemverParts(v) {
    var raw = String(v || '')
      .replace(/^\s*(?:Stable|Test|Local|正式版|测试版|本地版|本地|remote-)\s*/i, '')
      .replace(/^v(?=\d)/i, '')
      .replace(/\s*·.*$/, '')
      .replace(/^\s+|\s+$/g, '');
    var m = raw.match(/(\d+(?:\.\d+)*)(?:-([0-9A-Za-z.\-]+))?/);
    if (!m) return { core: [], pre: [], valid: false };
    var core = m[1].split('.').map(function (n) { return parseInt(n, 10) || 0; });
    var pre = m[2] ? m[2].split('.') : [];
    return { core: core, pre: pre, valid: true };
  }
  R.versionCmp = function (a, b) {
    var pa = parseSemverParts(a), pb = parseSemverParts(b);
    if (!pa.valid && !pb.valid) {
      var sa = String(a || ''), sb = String(b || '');
      return sa === sb ? 0 : (sa > sb ? 1 : -1);
    }
    if (pa.valid !== pb.valid) return pa.valid ? 1 : -1;
    var n = Math.max(pa.core.length, pb.core.length), i;
    for (i = 0; i < n; i++) {
      var na = pa.core[i] || 0, nb = pb.core[i] || 0;
      if (na !== nb) return na > nb ? 1 : -1;
    }
    // Same core version: stable (no prerelease) > prerelease (-test.N / -rc.N / etc.)
    if (!pa.pre.length && !pb.pre.length) return 0;
    if (!pa.pre.length) return 1;
    if (!pb.pre.length) return -1;
    var pn = Math.max(pa.pre.length, pb.pre.length);
    for (i = 0; i < pn; i++) {
      if (i >= pa.pre.length) return -1;
      if (i >= pb.pre.length) return 1;
      var xa = pa.pre[i], yb = pb.pre[i];
      var isNumA = /^\d+$/.test(xa), isNumB = /^\d+$/.test(yb);
      if (isNumA && isNumB) {
        var ia = parseInt(xa, 10), ib = parseInt(yb, 10);
        if (ia !== ib) return ia > ib ? 1 : -1;
      } else if (isNumA !== isNumB) {
        return isNumA ? -1 : 1;
      } else if (xa !== yb) {
        return xa > yb ? 1 : -1;
      }
    }
    return 0;
  };

  // Context-independent installed map (merges installed-cache.json + hc_repo_installed_v3 + hc_tk_local_repo_installed_v3)
  var origInstalledMap = R.installedMap;
  function mergeInstalledEntry(target, k, entry) {
    if (!k || !entry || typeof entry !== 'object') return;
    var cur = target[k];
    if (!cur) { target[k] = entry; return; }
    var nt = Number(entry.time || 0), ct = Number(cur.time || 0);
    if (nt > ct) { target[k] = entry; return; }
    if (nt === ct && entry.version && (!cur.version || R.versionCmp(entry.version, cur.version) > 0)) {
      target[k] = entry;
    }
  }
  R.installedMap = function () {
    var out = {};
    var k;
    var srcs = [
      function () { return R.safeJson(getItem('hc_tk_local_repo_installed_v3', '{}'), {}); },
      function () { return origInstalledMap ? origInstalledMap.call(R) : R.safeJson(getItem(R.installedKey, '{}'), {}); },
      function () { var fr = readFileUtf8(R.tiankongInstalledCachePath); return fr ? R.safeJson(fr, {}) : {}; }
    ];
    for (var s = 0; s < srcs.length; s++) {
      try {
        var obj = srcs[s]();
        if (obj && typeof obj === 'object') {
          for (k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) mergeInstalledEntry(out, k, obj[k]);
        }
      } catch (e) {}
    }
    return out;
  };
  R._saveInstalledMapBoth = function (map) {
    var serialized = JSON.stringify(map || {});
    writeFileUtf8(R.tiankongInstalledCachePath, serialized);
    try { setItem(R.installedKey, serialized); } catch (e) {}
    if (R._mem) R._mem.installedMap = map || {};
  };
  R.recordInstalled = function (item) {
    if (!item || !item.id) return;
    var o = this.installedMap();
    var entry = {
      version: String(item.version || ''),
      build: Number(item.build || (item.raw && (item.raw.build || item.raw.ruleVersion)) || 0),
      channel: String(item.channel || (item.raw && item.raw.channel) || ''),
      time: Date.now(),
      name: String(item.name || '')
    };
    o[String(item.id)] = entry;
    var parentId = String(item.parentId || (item.raw && item.raw.parentId) || '');
    if (parentId && parentId !== String(item.id)) {
      o[parentId] = entry;
    }
    this._saveInstalledMapBoth(o);
  };
  R.removeInstalled = function (id) {
    var key = String(id || '');
    if (!key) return;
    var o = this.installedMap();
    delete o[key];
    this._saveInstalledMapBoth(o);
  };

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
      id: String(c.id || parent.id || ''), parentId: String(parent.id || ''), channel: String(c.channel || ''),
      build: Number(c.build || c.ruleVersion || 0),
      name: String(c.name || parent.name || ''), version: String(c.version || ''), desc: String(c.desc || ''), path: String(c.path || ''),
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
    var res = origImportRule.call(this, raw);
    if (typeof res === 'string' && res.indexOf('海阔视界') === 0) {
      try {
        var pid = String(x.parentId || x.id || '');
        var recItem = {
          id: String(x.id || pid),
          parentId: pid,
          name: String(x.name || ''),
          version: String(x.version || ''),
          build: Number(x.build || x.ruleVersion || 0),
          channel: String(x.channel || ''),
          raw: x
        };
        this.recordInstalled(recItem);
        if (pid && typeof this._updatePresenceEntry === 'function') {
          this._updatePresenceEntry(pid, {
            installed: true,
            version: recItem.version,
            build: recItem.build,
            channel: recItem.channel,
            isLocalFirst: String(x.mode || '') === 'local'
          });
        }
      } catch (recErr) {}
    }
    return res;
  };

  // Context-free lazyRule actions (bind explicit ?rule= so fba.parseLazyRule runs in the right rule context!)
  function syncActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.syncCatalog !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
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
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    var cur = r.installProbeEnabled && r.installProbeEnabled();
    r.setSetting('install_probe', cur ? '0' : '1');
    try { refreshPage(false); } catch (re) {}
    return 'toast://已' + (cur ? '关闭' : '开启') + '按需安装探测';
  }

  function scanPresenceActionFn() {
    var r = null;
    try { r = $.require('hiker://page/ruleRepoCore?rule=我的规则仓库'); } catch (e1) {}
    if (!r || typeof r.refreshPresenceSnapshot !== 'function') { r = eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/我的规则仓库/main.js")); }
    var loading = false;
    try {
      showLoading('正在扫描本机已安装规则…');
      loading = true;
      var snap = r.refreshPresenceSnapshot();
      var payload = typeof r.buildStorePayload === 'function' ? r.buildStorePayload('home', '', false) : null;
      hideLoading();
      loading = false;
      try { refreshPage(false); } catch (re) {}
      if (payload && payload.stats) {
        return 'toast://已扫描本机：' + payload.stats.installed + ' 个已安装，' + payload.stats.updates + ' 个可更新';
      }
      var cnt = 0, k;
      if (snap && snap.map) { for (k in snap.map) if (snap.map[k] && (snap.map[k] === true || snap.map[k].installed)) cnt++; }
      return 'toast://已扫描本机：' + cnt + ' 个已安装';
    } catch (e) {
      if (loading) try { hideLoading(); } catch (he) {}
      return 'toast://扫描失败：' + String(e && e.message || e);
    }
  }
  R.workspaceStaticAction = function (kind) {
    if (String(kind || '') === 'scanPresence') {
      return $(this.workspaceActionUrl('scan-presence')).lazyRule(scanPresenceActionFn);
    }
    if (String(kind || '') !== 'sync') {
      return typeof origWorkspaceStaticAction === 'function' ? origWorkspaceStaticAction.call(this, kind) : 'hiker://empty';
    }
    return $(this.workspaceActionUrl('sync')).lazyRule(syncActionFn);
  };
  R._storeScanPresenceLazy = function () { return $(this.workspaceActionUrl('scan-presence')).lazyRule(scanPresenceActionFn); };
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
})(HikerRuleRepo,"{\"schema\":8,\"revision\":\"202612262319\",\"name\":\"天空的海阔云仓库\",\"updated\":\"2026-12-26\",\"taxonomy\":{\"categories\":[{\"id\":\"tools\",\"name\":\"工具\"},{\"id\":\"video\",\"name\":\"视频\"},{\"id\":\"comic\",\"name\":\"漫画\"},{\"id\":\"cloud\",\"name\":\"网盘\"},{\"id\":\"aggregate\",\"name\":\"聚合\"}],\"tagOrder\":[\"远程\",\"测试\",\"本地\",\"搜索\",\"收藏\",\"评论\",\"漫画\",\"多画质\",\"短剧\",\"演员\",\"标签\",\"管理\",\"版本\",\"界面\"]},\"items\":[{\"name\":\"花都影视\",\"path\":\"apps/video/huadu/huadu_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/huadu/assets/logo.png\",\"desc\":\"花都影视 · 18+。动态分类导航、标签库与多线路 HLS 播放。\",\"id\":\"huadu\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huadu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"分类\",\"标签\",\"多画质\",\"搜索\",\"收藏\"],\"sort\":107,\"featured\":true},{\"name\":\"7MMTV\",\"path\":\"apps/video/7mmtv/7mmtv_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/7mmtv/assets/logo.png\",\"desc\":\"7MMTV · 18+。9 大频道与 H漫画，零 eval 内置 AES 解密与多画质 SP/VH 原生 HLS 直连播放。\",\"id\":\"7mmtv\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/7mmtv/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"本地\",\"测试\",\"视频\",\"漫画\",\"演员\",\"多画质\",\"搜索\",\"收藏\"],\"sort\":106,\"featured\":true},{\"name\":\"AI小视频\",\"path\":\"apps/video/aisxp/aisxp_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/aisxp/assets/logo.png\",\"desc\":\"AI小视频 · 18+。AI成人短剧与漫剧、多集续播、动态 Worker 池签名解析与原生 HLS 双线直连播放。\",\"id\":\"aisxp\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/aisxp/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"漫剧\",\"AI\",\"搜索\",\"收藏\"],\"sort\":105,\"featured\":true},{\"name\":\"牛C网\",\"path\":\"apps/video/niuc/niuc_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/8a1ca6b58da1dace75045ea61f370e141c382069/apps/video/niuc/assets/logo.png\",\"desc\":\"牛C网 · 18+。PikPak 直连 PikPak 小程序，磁力链接一键调用 PikPak / 115 / 迅雷 / 光鸭云盘。\",\"id\":\"niuc\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/niuc/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"PikPak\",\"磁力\",\"115\",\"迅雷\",\"光鸭\",\"搜索\",\"收藏\"],\"sort\":104,\"featured\":true},{\"name\":\"黄桃短剧\",\"path\":\"apps/video/huangtao/huangtao_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/6a707e014aadf31649d757e4cc9bda7fc0b3235f/apps/video/huangtao/assets/logo.png\",\"desc\":\"黄桃短剧 · 18+。AI短剧/漫剧/魔改/美女、排行榜、专题、社区图文与小说阅读，内置加密图解密与原生 CDN 播放。\",\"id\":\"huangtao\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huangtao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"漫剧\",\"小说\",\"社区\",\"搜索\",\"收藏\"],\"sort\":103,\"featured\":true},{\"name\":\"2048成人短剧\",\"path\":\"apps/video/ai2048/ai2048_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/373db13f9d17cdfffe64aed61707668503b5e108/apps/video/ai2048/assets/logo.png\",\"desc\":\"2048成人短剧 · 18+。短剧剧场、导演合集、双模式多集续播、XOR-100 解密与双线 HLS 原生播放。\",\"id\":\"ai2048\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/ai2048/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"导演\",\"搜索\",\"收藏\",\"2048\"],\"sort\":102,\"featured\":true},{\"name\":\"porn吃瓜网\",\"path\":\"apps/video/porncgw/porncgw_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/cb43ead183bb6196ddbebda464c868322fbb33e3/apps/video/porncgw/assets/logo.png\",\"desc\":\"porn吃瓜网 · 18+。吃瓜爆料、短视频、长视频、AI短剧与社区帖子，内置加密图解密与动态 CDN 原生播放。\",\"id\":\"porncgw\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/porncgw/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"吃瓜\",\"短剧\",\"帖子\",\"搜索\",\"收藏\"],\"sort\":101,\"featured\":true},{\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"version\":\"Stable 4.0.3\",\"desc\":\"Tiankong 规则仓库 V4.0.0 正式版（Build 500）：本地优先运行、集中版本索引同步、现代应用商店 UI 与安全覆盖升级，保留 V3.5.5 救援恢复入口。\",\"path\":\"apps/tools/rule-repo/rule_repo_local_v403_b505.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/tools/rule-repo/channels.json\",\"category\":\"tools\",\"categoryName\":\"工具\",\"subCategory\":\"仓库管理\",\"tags\":[\"远程\",\"测试\",\"管理\",\"搜索\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":0,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"},{\"id\":\"magnetjun\",\"name\":\"磁力君.简\",\"version\":\"Stable 2.0.0\",\"desc\":\"磁力君.简 2.0.0-test.2（Build 2026122401）：升级混合模式规则管理（11 个内置直链源打底 + 支持单独导入 RSS/JSON/HTML/脚本规则、删除、置顶/上下排序、自定义分类与单源测速）。\",\"path\":\"apps/tools/magnetjun/magnetjun_local_v200_b2026122402.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/tools/magnetjun/channels.json\",\"category\":\"tools\",\"categoryName\":\"工具\",\"subCategory\":\"磁力搜索\",\"tags\":[\"本地\",\"测试\",\"搜索\",\"界面\",\"多源\",\"磁力\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":15,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/tools/magnetjun/assets/v1/logo.png\"},{\"id\":\"jav-playback\",\"name\":\"JAV 聚合播放引擎\",\"category\":\"工具\",\"subCategory\":\"共享脚本\",\"type\":\"tool\",\"mode\":\"local\",\"version\":\"Stable 2.0.0\",\"build\":20007,\"updatedAt\":\"2026-12-26\",\"path\":\"shared/jav-playback/jav_playback_local_v200_b20007.txt\",\"channelsPath\":\"shared/jav-playback/channels.json\",\"icon\":\"https://www.google.com/s2/favicons?domain=missav.ai&sz=128\",\"desc\":\"新增 GetAV，按影片选择无码或原版，优先所选版本的最高可识别画质。保留原六个来源。\",\"tags\":[\"共享脚本\",\"JAV播放\",\"本地优先\"]},{\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"version\":\"Stable 2.1.0\",\"desc\":\"黄豆短剧 V2.0.0 正式版（Build 20000）：已完成 Tiankong 本地优先迁移，程序代码与图标全部本地化运行，保留全部原有功能与用户数据。\",\"path\":\"apps/video/huangdou/huangdou_local_v210_b21002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huangdou/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短剧\",\"tags\":[\"远程\",\"测试\",\"本地\",\"短剧\",\"专题\",\"搜索\",\"收藏\",\"历史\",\"界面\",\"版本\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":10,\"featured\":true,\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"},{\"id\":\"huangguo\",\"name\":\"黄果短剧\",\"version\":\"Stable 2.0.1\",\"desc\":\"黄果短剧 V2.0.1 正式版（Build 20008）：免费官网 huangguoai.com 全集免费直连播放，AES 封面解密、本地高清 PNG 图标、完整 TOP 20 三大榜单、全子页面下拉翻页与无限评论。\",\"path\":\"apps/video/huangguo/huangguo_local_v201.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huangguo/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短剧\",\"tags\":[\"测试\",\"本地\",\"短剧\",\"专题\",\"搜索\",\"收藏\",\"历史\",\"标签\",\"界面\",\"版本\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"sort\":11,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huangguo/assets/v2/logo.png\"},{\"id\":\"mdai\",\"name\":\"麻豆AI\",\"version\":\"Stable 3.0.0\",\"desc\":\"麻豆AI V3.0.0 正式版（Build 30003）：全面重构本地优先架构，接入实时后端 mdaiapi + SPA 自动探测、XOR-100 加密封面解密、本地 .m3u8 强制 HLS 流畅播放、原创短剧剧场、社区吃瓜与全子页面下拉翻页。\",\"path\":\"apps/video/mdai/mdai_local_v300.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/mdai/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"本地\",\"视频\",\"短剧\",\"评论\",\"收藏\",\"界面\",\"版本\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"sort\":20,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/v3/logo.png\"},{\"id\":\"madou\",\"name\":\"麻豆传媒\",\"version\":\"Stable 0.2.0\",\"desc\":\"Stable 0.1.0 / Build10114 由 Test13 晋级；保留标签、相关推荐、详情缓存、收藏历史及已验证播放链。\",\"path\":\"apps/video/madou/madou_local_v020_b10202.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/madou/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"分类\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":25,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg?v=2026082401\"},{\"id\":\"hanime1\",\"name\":\"Hanime1\",\"version\":\"Stable 2.0.1 / Test 2.2.0-test.8\",\"desc\":\"Stable 2.0.1 / Build20040 已阶段性晋级；搜索链恢复，账号、片单、头像、更多回复和整体 UI 继续在 Test 迭代。\",\"path\":\"apps/video/hanime1/hanime1_remote_stable_v6_b20040.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/hanime1/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"动漫漫画\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"多画质\",\"收藏\",\"评论\",\"演员\",\"标签\",\"版本\",\"界面\"],\"mode\":\"remote\",\"updatedAt\":\"2026-12-26\",\"sort\":30,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"},{\"id\":\"acfun\",\"name\":\"ACFun\",\"version\":\"Stable 2.0.0\",\"desc\":\"ACFun V2.0.0 正式版（Build 20003）：原生 2.0.0 协议 + CloudFront 6 线路容灾 + v2/m3u8/play 本地 HLS 极速播放 + XOR-100 图片/漫画/小说解码 + 樱花红全新 UI，零 GitHub 依赖。\",\"path\":\"apps/video/acfun/acfun_local_v200.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/acfun/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"本地\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"评论\",\"收藏\",\"标签\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"sort\":40,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/acfun/assets/v2/logo.png\"},{\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"version\":\"Stable 0.2.0\",\"desc\":\"Test20 补齐排行榜、创作者、小说、有声、社区与漫画阅读链，保留已验证的封面与免费长视频/试看链。\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_local_v020_b10202.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tangtoutiao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"评论\",\"漫画\",\"多画质\",\"分类\",\"小说\",\"有声\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":45,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\"},{\"id\":\"javbus\",\"name\":\"JavBus\",\"version\":\"Stable 3.0.0\",\"desc\":\"Stable 2.0.0 / Build20005 继续冻结；Test 3.0.0-test.1 / Build30001 全量重构（Crimson-Obsidian UI + 10 枚本地 PNG 图标、自动年龄 Cookie 与域名容灾、8组多选组合筛选、共享 JAV 聚合播放引擎、长按磁链云盘直连与自定义搜索）。\",\"path\":\"apps/video/javbus/javbus_local_v300_b30002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javbus/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"演员\",\"收藏\",\"搜索\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":50,\"featured\":true,\"icon\":\"https://www.javbus.com/favicon.ico\"},{\"id\":\"myav\",\"name\":\"MyAv\",\"version\":\"Stable 1.0.0\",\"desc\":\"Stable 0.1.0 / Build10112 继续冻结；Test 1.0.0-test.2（Build 20002）补全无码/FC2/在线视频 6 大频道与 atob 解包、#Magnet-cont Base64 磁力解码、Ttype=2 全部 9 维筛选与 14 类索引、td 详情作用域及 5 区搜索，并保留「JAV 聚合播放引擎」、云盘长按与「自定义搜索」。\",\"path\":\"apps/video/myav/myav_local_v100_b20004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/myav/channels.json\",\"category\":\"video\",\"categoryName\":\"影视资料\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":55,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/v1/logo.png\"},{\"id\":\"pornhub\",\"name\":\"Pornhub\",\"version\":\"Stable 1.0.0\",\"desc\":\"Stable 0.1.0 / Build10108 保持不动；Test 1.0.0-test.3 / Build10403 重构 X5 自动登录、修复详情页「评论 (,)」与 SEO 废话、修复创作者页文字重叠并升级 icon_small_4 工具栏。\",\"path\":\"apps/video/pornhub/pornhub_local_v100_b10404.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/pornhub/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\",\"评论\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":57,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/v1/logo.png\"},{\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"version\":\"Stable 4.1.0\",\"desc\":\"正式版 4.0.0 保持不变。测试版 4.1.0-test.7 使用网页数据和海阔原生短评列表，支持原页重试，保留登录状态和本地数据。\",\"path\":\"apps/video/javdb/javdb_v3_local_v410_b2026121604.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javdb/channels.json\",\"category\":\"video\",\"categoryName\":\"影视资料\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"本地\",\"搜索\",\"标签\",\"评论\",\"收藏\",\"演员\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":60,\"featured\":true,\"icon\":\"https://javdb.com/favicon.ico\",\"build\":2026121604},{\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"version\":\"Stable 0.3.1\",\"desc\":\"51吃瓜 V0.3.1 正式版（Build 10306）：本地优先零广告纯图阅读，BlogPosting AES 封面、纯正文实拍图集（全屏连看）、高对比原生 HLS 视频、28 官方分类全页下拉翻页与无限评论。\",\"path\":\"apps/video/51chigua/51chigua_local_v031.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/51chigua/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"远程\",\"测试\",\"搜索\",\"收藏\",\"评论\",\"视频\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"sort\":58,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/v3/logo.png\"},{\"id\":\"911baoliao\",\"name\":\"911爆料\",\"version\":\"Stable 1.0.0\",\"desc\":\"911爆料 V1.0.0-test.1（Build 20001）：参考51吃瓜全面重写，911bla.com 动态线路探测、AES封面解密、纯正文图集（pics://）、多线无广告HLS播放与分页评论，零GitHub依赖。\",\"path\":\"apps/video/911baoliao/911baoliao_local_v100_b20002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/911baoliao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"评论\",\"分类\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":58.5,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/911baoliao/assets/v1/logo.png\"},{\"id\":\"xvideos\",\"name\":\"XVideos\",\"version\":\"Stable 1.0.0\",\"desc\":\"Test 1.0.0-test.3 / Build10303 重构 X5 自动登录与真实账号列表接口，修复创作者裸路径主页与头像、清除裸 HTML 标签、扩充拉丁实体解码并归一化标准画质（1080P/480P/360P）。\",\"path\":\"apps/video/xvideos/xvideos_local_v100_b10304.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xvideos/channels_v8_b10201_r1.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"历史\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\",\"评论\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":59,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xvideos/assets/v1/logo.png\"},{\"id\":\"javmenu\",\"name\":\"JavMenu\",\"version\":\"Stable 1.0.0\",\"desc\":\"JavMenu V1.0.0-test.1（Build 20001）：全新翠影 UI 重写 + 原站直连 HLS 秒播 + JavDB v3 同款「JAV 聚合播放引擎」、长按磁链云盘播放与「自定义搜索」，零 GitHub 依赖。\",\"path\":\"apps/video/javmenu/javmenu_local_v100_b20002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javmenu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"影视资料\",\"tags\":[\"远程\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":59.8,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javmenu/assets/v1/logo.png\"},{\"id\":\"18av\",\"name\":\"18AV\",\"version\":\"Stable 1.0.0\",\"desc\":\"18AV 正式版 1.0.0，默认中文主站，支持视频、漫画、写真、小说、收藏与历史记录。\",\"path\":\"apps/video/18av/18av_local_v100_b20004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/18av/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"正式\",\"视频\",\"漫画\",\"写真\",\"小说\",\"搜索\",\"收藏\",\"历史\",\"多画质\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"sort\":59.7,\"featured\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\"},{\"id\":\"xchina\",\"name\":\"小黄书\",\"version\":\"Stable 1.0.0\",\"desc\":\"小黄书 V1.0.0（Build 10006）正式版：直连免 CF 镜像 xchina01.com，极速 HLS 视频播放、套图/自拍（含配套 MP4）、小说目录/正文阅读器与有声版 MP3、人气模特与 68+ 实时分类。\",\"path\":\"apps/video/xchina/xchina_local_v100.txt\",\"entryType\":\"channel-group\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"远程\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"分类\",\"小说\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"sort\":59.75,\"featured\":false,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xchina/assets/v1/logo.png\",\"channelsPath\":\"apps/video/xchina/channels.json\"},{\"id\":\"shise\",\"name\":\"视色\",\"version\":\"Stable 1.0.0\",\"desc\":\"视色 V1.0.0-test.1（Build 20001）：参考小黄书全面重写，直连 shise.me、无广告 720p HLS 极速起播、57+ 官方系列分类、pics:// 截屏预览与演员关注，零 GitHub 依赖。\",\"path\":\"apps/video/shise/shise_local_v100_b20002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/shise/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"分类\",\"搜索\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":59.76,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/shise/assets/v1/logo.png\"},{\"id\":\"txvlog\",\"name\":\"糖心Vlog\",\"version\":\"Stable 1.0.1\",\"desc\":\"完整保留毛玻璃大轮播 Hero、抖音式竖屏 Vlog 播放器与女优/排行/暗网/社区/写真/短剧全套精美 UI，本地优先零 GitHub 依赖并彻底修复全站视频多线路播放。\",\"path\":\"apps/video/txvlog/txvlog_local_v101_b10103.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/txvlog/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"写真\",\"社区\",\"搜索\",\"分类\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":47,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txvlog/assets/v1/logo.png\"},{\"id\":\"missav\",\"name\":\"MissAV\",\"version\":\"Stable 2.0.0\",\"desc\":\"仅测试版。默认主站切换为 missav.ai，新增完整演员收藏（收藏分页双视图/女优页/长按）、醒目中文字幕/无码等标签，以及播放默认最高画质自动解析。\",\"path\":\"apps/video/missav/missav_local_v200_b20004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/missav/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"分类\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":50,\"featured\":false,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/missav/assets/v110/logo.png\"},{\"id\":\"oneapp\",\"name\":\"ONE一个\",\"version\":\"Stable 1.0.0\",\"desc\":\"移植书源零阻塞直连与多线播放：日更/发现/图集/写真/漫画/原生专辑/MP4直连与多线切线/电台音频/300s缓存，零GitHub依赖。\",\"path\":\"apps/video/oneapp/oneapp_local_v100_b10007.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/oneapp/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"图文\",\"图集\",\"写真\",\"漫画\",\"专辑\",\"搜索\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":48,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/oneapp/assets/v1/logo.png\"},{\"id\":\"91hub\",\"name\":\"91Hub\",\"version\":\"Stable 1.0.0\",\"desc\":\"91Hub V1.0.0 正式版（Build 10003）：直连 91hubw.com、AES-CBC 封面/配图解密、本地 HLS 极速播放、27 大分类、岛国AV、短视频、吃瓜爆料、三列竖封面小说阅读与全站搜索，零 GitHub 依赖。\",\"path\":\"apps/video/91hub/91hub_local_v100.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/91hub/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合视频\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"标签\",\"小说\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"sort\":49,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/91hub/assets/v1/logo.png\"},{\"id\":\"91short\",\"name\":\"91短视频\",\"version\":\"Stable 1.0.0\",\"desc\":\"91短视频 V1.0.0 正式版（Build 10006）：基于实机验证通过的 Test.5，本地优先运行，保留现有功能。\",\"path\":\"apps/video/91short/91short_local_v100.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/91short/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短视频\",\"tags\":[\"本地\",\"测试\",\"视频\",\"演员\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"sort\":49.5,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/91short/assets/v1/logo.png\"},{\"name\":\"糖心\",\"path\":\"apps/video/tangxin/tangxin_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txvlog/assets/v1/logo.png\",\"desc\":\"糖心 · 分类、标签和 UP 作品独立分页，重整作者识别与详情推荐，新增榜单和社区图文。需原版糖心VLOG 第34版，播放沿用原包。\",\"id\":\"tangxin\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tangxin/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"收藏\",\"搜索\",\"分类\"],\"sort\":61,\"featured\":false},{\"name\":\"麻豆社\",\"path\":\"apps/video/madouclub/madouclub_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/118f63261e7d600a5ce0e35c6a9d938454c36917/apps/video/madouclub/assets/logo-10002.png\",\"desc\":\"麻豆社 · 更新当前作品播放解析，分离播放与收藏等操作，修正应用和导航图标。\",\"id\":\"madouclub\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/madouclub/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":62,\"featured\":false},{\"name\":\"肉视频\",\"path\":\"apps/video/rouvod/rouvod_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d1489833780e6d70803863c0f3009714e2deda2a/apps/video/rouvod/assets/logo.png\",\"desc\":\"肉视频 · 仅限成年人。简体中文界面、精选轮播、分组目录、搜索、精选人气榜、收藏与稍后看。\",\"id\":\"rouvod\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/rouvod/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":63,\"featured\":false},{\"name\":\"JAVDAY\",\"path\":\"apps/video/javday/javday_local_v100_b10005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d76be9312994ba2e4774090b1ca09dbb8629a7fe/apps/video/javday/assets/logo.png\",\"desc\":\"JAVDAY 1.0.0-test.4（Build 10004）：去除年龄验证提示，打开直进首页与搜索；完整保留原站分集标题、小数集号和番外。\",\"id\":\"javday\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/javday/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":64,\"featured\":false},{\"name\":\"91三级片\",\"path\":\"apps/video/91sanji/91sanji_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/f7e99c7c942ee1aeb854ea7e2bb60be52295c400/apps/video/91sanji/assets/logo.png\",\"desc\":\"91三级片 1.0.0-test.6（Build 10006）：修复全部封面、演员头像（pic.xafakw.cn）与 HLS 播放（yd-vwbr-long.bustvg.cn）因 CDN 域名轮换导致的失效问题。\",\"id\":\"91sanji\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/91sanji/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":65,\"featured\":false},{\"name\":\"91社\",\"path\":\"apps/video/91shex/91shex_local_v100_b10005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/f9157a525a077c3e7fe51772c36c73963a8f7fd1/apps/video/91shex/assets/logo.png\",\"desc\":\"91社 1.0.0-test.4（Build 10004）：去除年龄验证弹窗，修复播放地址域名轮换（bustvg.cn 等）与 x-cdn-auth 请求头，修复加密封面域名轮换（xafakw.cn 等）。\",\"id\":\"91shex\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/91shex/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":66,\"featured\":false},{\"name\":\"123AV\",\"path\":\"apps/video/123av/123av_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/123av/assets/logo.png\",\"desc\":\"123AV · 仅限成年人。点播直接获取视频流，首页独立导航，影片及演员分开收藏。\",\"id\":\"123av\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/123av/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":67,\"featured\":false},{\"name\":\"TaiAV\",\"path\":\"apps/video/taiav/taiav_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/taiav/assets/logo.png\",\"desc\":\"TaiAV · 仅限成年人。分区精选、周月年榜、标签订阅、短剧选集和本地收藏。\",\"id\":\"taiav\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/taiav/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":68,\"featured\":false},{\"name\":\"她欲\",\"path\":\"apps/video/tayu/tayu_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tayu/assets/logo.png\",\"desc\":\"她欲 · 仅限成年人。修复视频、合集、主题、演员和指南图片，分类增加原站分组与 AV 标签入口。\",\"id\":\"tayu\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/tayu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"收藏\",\"搜索\",\"分类\"],\"sort\":69,\"featured\":false},{\"name\":\"每日大赛\",\"path\":\"apps/video/mrds/mrds_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/19788009ddb864e1b39876a6002657069462029a/apps/video/mrds/assets/logo.png\",\"desc\":\"每日大赛 · 仅限成年人。分类、搜索、图文、原生视频与评论，支持楼中楼、收藏和阅读历史。\",\"id\":\"mrds\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/mrds/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"本地\",\"测试\",\"图文\",\"搜索\",\"收藏\",\"评论\",\"视频\"],\"sort\":70,\"featured\":false},{\"name\":\"GetAV\",\"path\":\"apps/video/getav/getav_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/getav/assets/logo.png\",\"desc\":\"GetAV · 21+。中文片库、标签封面和本地收藏，优先最高可识别画质。\",\"id\":\"getav\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/getav/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"分类\"],\"sort\":71,\"featured\":false},{\"id\":\"pikpak\",\"name\":\"PikPak\",\"version\":\"Stable 1.0.0\",\"desc\":\"PikPak 网盘 1.0.0-test.2（Build 2026122302）：修复官方网页已登录但校验不通过（明文 deviceid、域名/验证码隔离、captcha 与过期令牌自动自愈、脱敏诊断），完整保留跨小程序 Magnet 调用与播放策略。\",\"path\":\"apps/cloud/pikpak/pikpak_local_v100_b2026122303.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/cloud/pikpak/channels.json\",\"category\":\"cloud\",\"categoryName\":\"网盘\",\"subCategory\":\"云盘播放\",\"tags\":[\"本地\",\"测试\",\"搜索\",\"收藏\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":58,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/cloud/pikpak/assets/v1/logo.png\"},{\"id\":\"pan115\",\"name\":\"115.简\",\"version\":\"Stable 2.0.0\",\"desc\":\"115.简 2.0.0-test.3（Build 2026122303）：修复磁链调用报 decode fail!（lixianssp 强制 115Browser UA，离线流程切回 baseClient），支持 10008 去重与秒离复查，保留全部 2.0.0-test.2 修复。\",\"path\":\"apps/cloud/pan115/pan115_local_v200_b2026122304.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/cloud/pan115/channels.json\",\"category\":\"cloud\",\"categoryName\":\"网盘\",\"subCategory\":\"云盘播放\",\"tags\":[\"本地\",\"测试\",\"搜索\",\"收藏\",\"多画质\",\"版本\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":59,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/cloud/pan115/assets/v1/logo.png\"},{\"name\":\"九色\",\"path\":\"apps/video/jiuse/jiuse_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/b469aa199a407e025394070819a99582c86f0524/apps/video/jiuse/assets/logo.png\",\"desc\":\"九色 · 18+。三频道、标签搜索与本地收藏，部分播放源受原站限制。\",\"id\":\"jiuse\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/jiuse/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"分类\"],\"sort\":72,\"featured\":false},{\"id\":\"sehuatang\",\"name\":\"色花堂\",\"version\":\"Stable 1.0.0\",\"desc\":\"色花堂 1.0.0-test.3（Build 2026122303）：优化首页 UI（单行 5 图标、搜索框与滑动标签修正、首屏直显 7 大分区与子版块网格）。\",\"path\":\"apps/aggregate/sehuatang/sehuatang_local_v100_b2026122304.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/aggregate/sehuatang/channels.json\",\"category\":\"aggregate\",\"categoryName\":\"聚合\",\"subCategory\":\"论坛社区\",\"tags\":[\"本地\",\"测试\",\"搜索\",\"收藏\",\"评论\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":60,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/aggregate/sehuatang/assets/v1/logo.png\"},{\"name\":\"KanAV\",\"path\":\"apps/video/kanav/kanav_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/kanav/assets/logo.png\",\"desc\":\"KanAV · 18+。原生分类、热榜、标签筛选、搜索与本地收藏。\",\"id\":\"kanav\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/kanav/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"分类\"],\"sort\":73,\"featured\":false},{\"id\":\"xhongyan\",\"name\":\"X红颜\",\"version\":\"Stable 1.0.0\",\"desc\":\"X红颜 · 18+。精品推荐、四大分类与三排序、470+ 标签广场、全站搜索、按需评论、预览图集与实时签名 MP4 直链起播。\",\"path\":\"apps/video/xhongyan/xhongyan_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xhongyan/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"标签\",\"评论\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":74,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xhongyan/assets/logo.png\"},{\"id\":\"rxing\",\"name\":\"R星精选\",\"version\":\"Stable 1.0.0\",\"desc\":\"R星精选 · 18+。修复视频/漫画/小说查看更多、演员主页与搜索无法下拉加载更多（补齐 page=fypage），视频专题新增排序切换。\",\"path\":\"apps/aggregate/rxing/rxing_local_v100_b10006.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/aggregate/rxing/channels.json\",\"category\":\"aggregate\",\"categoryName\":\"聚合\",\"subCategory\":\"综合多媒体\",\"tags\":[\"本地\",\"测试\",\"视频\",\"漫画\",\"小说\",\"搜索\",\"收藏\",\"演员\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":61,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/aggregate/rxing/assets/logo.png\"},{\"id\":\"sehu\",\"name\":\"色虎视频\",\"version\":\"Stable 1.0.0\",\"desc\":\"色虎视频 · 18+。修复首页/详情页图标、改用原生 Java BitSet 极速解密大封面并修复详情页标签点击跳转。\",\"path\":\"apps/video/sehu/sehu_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/sehu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"漫画\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":75,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/7f3c17fbbed7c4857581a5cd4cdd3293e226d207/apps/video/sehu/assets/logo.png\"},{\"name\":\"溏心次元\",\"path\":\"apps/video/txcy/txcy_local_v100_b20005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txcy/assets/logo.png\",\"desc\":\"溏心次元 · 18+。89 项封面分类墙、大分类下二级子分类、详情页可点击标签/频道/演员与简介、想看列表与纯净 UI。\",\"id\":\"txcy\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/txcy/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"分类\",\"演员\"],\"sort\":76,\"featured\":false},{\"id\":\"motv\",\"name\":\"MOTV\",\"version\":\"Stable 1.0.0\",\"desc\":\"MOTV · 全中文字幕影院。黑金精致 UI，原站 10 大分区、多维安全标签筛选、搜索、多集选集、HLS 高清中字直连播放与会员专享诚实标识。\",\"path\":\"apps/video/motv/motv_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/motv/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"标签\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":77,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/motv/assets/logo.png\"},{\"id\":\"kissjav\",\"name\":\"KissJAV\",\"version\":\"Stable 1.0.0\",\"desc\":\"KissJAV · 亚洲高清影院。修复二级详情页报错（getParam 遮蔽、ruleRepoCore 路径、韩/日文 URL 编码直连 200 OK 与 img 字段对齐）。\",\"path\":\"apps/video/kissjav/kissjav_local_v100_b10004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/kissjav/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"片单\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":78,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/kissjav/assets/logo.png\"},{\"id\":\"cospie\",\"name\":\"Cospie\",\"version\":\"Stable 1.0.0\",\"desc\":\"Cospie · 高画质 Cosplay 合集。莓粉主题 UI，14 个精选分类、分类/标签/Coser 目录、ID/关键词搜索、相关推荐与内置嗅探播放。\",\"path\":\"apps/video/cospie/cospie_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/cospie/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"Cosplay\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":79,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/cospie/assets/logo.png\"},{\"id\":\"guru\",\"name\":\"Guru\",\"version\":\"Stable 1.0.0\",\"desc\":\"Guru · 汉化高清影院（jav.guru）。自动最高画质直连（零弹窗选画质），SB 1080p 优先，全量打通 VI/JK/LU/VO 直连 HLS。\",\"path\":\"apps/video/guru/guru_local_v100_b10005.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/guru/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"演员\",\"标签\",\"汉化\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":80,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/guru/assets/logo.png\"},{\"id\":\"pinksnake\",\"name\":\"粉蛇短视频\",\"version\":\"Stable 1.0.0\",\"desc\":\"粉蛇短视频（pinksnake.cc）。点击卡片直接播放最高画质 HLS，支持随机推荐、18 个分类筛选、搜索、长按收藏与多集选集。\",\"path\":\"apps/video/pinksnake/pinksnake_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/pinksnake/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"短视频\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":81,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pinksnake/assets/logo.png\"},{\"id\":\"avbebe\",\"name\":\"Avbebe\",\"version\":\"Stable 1.0.0\",\"desc\":\"Avbebe · 动漫与高清影院（avbebe.com）。修复多集动漫详情页仅显示一集问题，全面支持单帖多集与跨帖同系列全集直连播放。\",\"path\":\"apps/video/avbebe/avbebe_local_v100_b10004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/avbebe/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"动漫\",\"短剧\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":82,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/avbebe/assets/logo.png\"},{\"id\":\"hlcgw\",\"name\":\"黑料吃瓜网\",\"version\":\"Stable 1.0.0\",\"desc\":\"黑料吃瓜网（hlcgw.com）。AES-128 图片自动解密、二段解包高清 HLS 直连播放，支持图文全屏图集、安全分类与搜索。\",\"path\":\"apps/video/hlcgw/hlcgw_local_v100_b10002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/hlcgw/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"本地\",\"测试\",\"视频\",\"吃瓜\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":83,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/ab44b9d59dcaafd6553a009cf155885db84afa1f/apps/video/hlcgw/assets/logo.png\"},{\"id\":\"huanggua\",\"name\":\"黄瓜网\",\"version\":\"Stable 1.0.0\",\"desc\":\"黄瓜网（w4e.jcvaldfa.cc）。琥珀金主题 UI，4 镜像切换、AI 短剧多集列表、实时最高画质 HLS 直连播放与图集浏览。\",\"path\":\"apps/video/huanggua/huanggua_local_v100_b10004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huanggua/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"本地\",\"测试\",\"视频\",\"吃瓜\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":84,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huanggua/assets/logo.png\"},{\"id\":\"avporn\",\"name\":\"AVPorn\",\"version\":\"Stable 1.0.0\",\"desc\":\"AVPorn（aplovesoon.com）。官方 API 直连、绯红影院 UI、AES 封面与头像解密，完整还原日本/国产/短视频/短剧/女优/标签/合集与智能搜索。\",\"path\":\"apps/video/avporn/avporn_local_v100_b10004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/avporn/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短剧\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":85,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/avporn/assets/logo.png\"},{\"name\":\"黄色仓库\",\"path\":\"apps/video/hsck/hsck_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/67edb4c54e5d794776cd442e1addb60084fdff12/apps/video/hsck/assets/logo.png\",\"desc\":\"黄色仓库 · 18+。原生分类、搜索、想看、收藏与自定义域名。\",\"id\":\"hsck\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/hsck/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"分类\"],\"sort\":86,\"featured\":false},{\"id\":\"mogu\",\"name\":\"蘑菇视频\",\"version\":\"Stable 1.0.0\",\"desc\":\"蘑菇视频。AliDNS 自动追踪线路、MD5+AES-128 封面解密、短视频点击直接播放、8 大安全分类筛选与高清 HLS 直连。\",\"path\":\"apps/video/mogu/mogu_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/mogu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"短视频\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":87,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/50ffeb2af9343dd8a42b3de90334fa978f79d5b6/apps/video/mogu/assets/logo.png\"},{\"name\":\"西瓜短剧\",\"path\":\"apps/video/xiguaai/xiguaai_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xiguaai/assets/logo.png\",\"desc\":\"西瓜短剧 · 18+。原生选集、分集评论、题材榜单、收藏与想看。\",\"id\":\"xiguaai\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xiguaai/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"短剧\",\"选集\"],\"sort\":88,\"featured\":false},{\"name\":\"橘子短剧\",\"path\":\"apps/video/juzidj/juzidj_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/4e7510b16ea99ea68fdabde9eea498ab419452c6/apps/video/juzidj/assets/logo.png\",\"desc\":\"橘子短剧 · 18+。原生选集、题材搜索、收藏与想看。\",\"id\":\"juzidj\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/juzidj/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"短剧\",\"选集\"],\"sort\":89,\"featured\":false},{\"id\":\"pornlulu\",\"name\":\"Pornlulu\",\"version\":\"Stable 1.0.0\",\"desc\":\"Pornlulu（pornlulu.net）。紫罗兰 UI、56 个安全分类筛选、4 档排序、最高画质 HLS 直连播放与连播跳转。\",\"path\":\"apps/video/pornlulu/pornlulu_local_v100_b10002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/pornlulu/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"分类\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":90,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/34b2b65cf3b5a95fabf3ba9b22bac08636ed56a9/apps/video/pornlulu/assets/logo.png\"},{\"id\":\"xiongmao\",\"name\":\"熊猫视频\",\"version\":\"Stable 1.0.0\",\"desc\":\"熊猫视频（gg11gg.com）。直连 JSON 接口，集传媒/视频/电影多线 HLS、图集 pics:// 与小说阅读于一体。\",\"path\":\"apps/video/xiongmao/xiongmao_local_v100_b10002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xiongmao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"图集\",\"小说\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":91,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d19a3cd7e63560a730158ed7a6075c0960ff7214/apps/video/xiongmao/assets/logo.png\"},{\"id\":\"hiporn\",\"name\":\"嗨碰\",\"version\":\"Stable 1.0.0\",\"desc\":\"嗨碰（hiporn.net）。烈焰橙红 UI、国产原创、每日热榜按日切换、标签与搜索多维筛选、实时签名 HLS 直连播放。\",\"path\":\"apps/video/hiporn/hiporn_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/hiporn/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"热榜\",\"标签\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":92,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hiporn/assets/logo.png\"},{\"id\":\"jjri\",\"name\":\"久久热\",\"version\":\"Stable 1.0.0\",\"desc\":\"久久热（jjri.cc）。日落玫瑰红 UI、13 大安全频道与 200+ 子分类、双 CDN 切换、去广告 HLS 直连播放。\",\"path\":\"apps/video/jjri/jjri_local_v100_b10002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/jjri/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"分类\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":93,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/858fcfe342e9b3cd90637b7810f249b386665b21/apps/video/jjri/assets/logo.png\"},{\"id\":\"huangtui\",\"name\":\"黄推长视频\",\"version\":\"Stable 1.0.0\",\"desc\":\"黄推长视频（134x.com）。单列 X/Twitter 风格长视频信息流，真实封面批量缓存，默认最高画质 HLS 直连秒开（失败自动回退官方代理）。\",\"path\":\"apps/video/huangtui/huangtui_local_v100_b10005.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/huangtui/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"排行\",\"话题\",\"搜索\",\"收藏\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":94,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huangtui/assets/logo.png\"},{\"id\":\"xfuliji\",\"name\":\"X福利姬\",\"version\":\"Stable 1.0.0\",\"desc\":\"X福利姬（xfuliji.org）。清爽浅色 X/Twitter 图文视频信息流，默认最高画质免选分辨率播放，支持热门用户、收藏夹与高清原图画廊。\",\"path\":\"apps/video/xfuliji/xfuliji_local_v100_b10004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xfuliji/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"图文\",\"用户\",\"收藏夹\",\"搜索\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":95,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xfuliji/assets/logo.png\"},{\"id\":\"cableav\",\"name\":\"CableAV\",\"version\":\"Stable 1.0.0\",\"desc\":\"CableAV（cableav.video）。新增独立作者收藏（与影片收藏分开管理），八大频道 + 动态子分类 + 3500+ 女优名录 + 高清 HLS 直连。\",\"path\":\"apps/video/cableav/cableav_local_v100_b10004.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/cableav/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"分类\",\"女优\",\"精选\",\"搜索\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":96,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/cableav/assets/logo.png\"},{\"name\":\"MAX成人短剧\",\"path\":\"apps/video/maxduanju/maxduanju_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/maxduanju/assets/logo.png\",\"desc\":\"MAX成人短剧 · 18+。精选、热播、连载、标签检索、原生选集和本地片单。\",\"id\":\"maxduanju\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/maxduanju/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"短剧\",\"选集\",\"MAX\"],\"sort\":97,\"featured\":false},{\"id\":\"xhamster\",\"name\":\"xHamster\",\"version\":\"Stable 1.0.0\",\"desc\":\"xHamster（zh.xhamster.com）。官方笑脸仓鼠图标，withStatusCode 状态码诊断、5 镜像自动容灾（含直连 zh.xhamster19.com）与最高画质 HLS 播放。\",\"path\":\"apps/video/xhamster/xhamster_local_v100_b10003.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xhamster/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"分类\",\"明星\",\"频道\",\"片单\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":97,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/da4723d9b8755a64ba2fe5f78e2c70f6eea7b0c6/apps/video/xhamster/assets/logo.png\"},{\"name\":\"杏仁话题榜\",\"path\":\"apps/video/xingren/xingren_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/ab8ce88919efb0323fde4d516b8c689a42a1978a/apps/video/xingren/assets/logo.png\",\"desc\":\"杏仁话题榜 · 18+。今日头条、热瓜榜、分组栏目、全部话题、图文详情与公开片单。\",\"id\":\"xingren\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xingren/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"吃瓜资讯\",\"tags\":[\"本地\",\"测试\",\"视频\",\"话题\",\"搜索\",\"图集\",\"收藏\",\"杏仁\"],\"sort\":98,\"featured\":false},{\"id\":\"xiaohuangniao\",\"name\":\"小黄鸟\",\"version\":\"Stable 1.0.0\",\"desc\":\"小黄鸟（xiaohuangniao.me）。金黄暖橙推文流 UI，官方小黄鸟图标，抖推短视频、92+ 安全分类、博主主页、多清晰度 MP4/HLS 直连与高清图集。\",\"path\":\"apps/video/xiaohuangniao/xiaohuangniao_local_v100_b10002.txt\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/xiaohuangniao/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合影院\",\"tags\":[\"本地\",\"测试\",\"视频\",\"推文\",\"分类\",\"博主\",\"图集\",\"界面\"],\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"sort\":99,\"featured\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/936ab40bb7e1023fc124e5842bb10b3bfeac73f3/apps/video/xiaohuangniao/assets/logo.png\"},{\"name\":\"柚子短剧\",\"path\":\"apps/video/youzidj/youzidj_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/c61fbeef70f761db4ade2f3a2b3fcea2846c94e2/apps/video/youzidj/assets/logo.png\",\"desc\":\"柚子短剧 · 18+。恢复全部频道、分类及关键词搜索，保留完整集名、工作室和短评。\",\"id\":\"youzidj\",\"version\":\"Stable 1.0.0\",\"entryType\":\"channel-group\",\"channelsPath\":\"apps/video/youzidj/channels.json\",\"category\":\"video\",\"categoryName\":\"视频\",\"subCategory\":\"综合内容\",\"tags\":[\"本地\",\"测试\",\"视频\",\"搜索\",\"收藏\",\"短剧\",\"短评\",\"柚子\"],\"sort\":100,\"featured\":false}],\"updatedAt\":\"2026-12-26 23:19\"}","{\"apps/video/huadu/channels.json\":{\"schema\":4,\"id\":\"huadu\",\"name\":\"花都影视\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huadu\",\"name\":\"花都影视\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/huadu/huadu_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/huadu/assets/logo.png\",\"desc\":\"花都影视 · 18+。动态分类导航、标签库与多线路 HLS 播放。\",\"highlights\":[\"同步 12 个分组、165 个子分类及备用导航\",\"放宽题材关键词限制，保留必要保护\",\"自动更新分类缓存，详情标签完整显示\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"花都影视\",\"path\":\"apps/video/huadu/huadu_local_v100_test3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/huadu/assets/logo.png\",\"desc\":\"花都影视 · 18+。动态分类导航、标签库与多线路 HLS 播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huadu-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"同步 12 个分组、165 个子分类及备用导航\",\"放宽题材关键词限制，保留必要保护\",\"自动更新分类缓存，详情标签完整显示\"]}]},\"apps/video/7mmtv/channels.json\":{\"schema\":4,\"id\":\"7mmtv\",\"name\":\"7MMTV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"7mmtv\",\"name\":\"7MMTV\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/7mmtv/7mmtv_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/7mmtv/assets/logo.png\",\"desc\":\"7MMTV · 18+。无码破解、中字AV、有码、素人、无码厂牌与 H漫画，内置纯 ES5 AES-128-CBC 线路解密与多画质原生 HLS 直连。\",\"highlights\":[\"修复 180×180 品牌 logo.png 的 PNG Chunk CRC32 编码错误，规则仓库与本地缓存图标正常显示\",\"升级 BUILD 10002 自动刷新本地图标缓存，并补齐完整 PNG Chunk/CRC32/IDAT 解压单测\",\"保留 9 大频道、零 eval 内置 AES-128-CBC 解密、多画质 SP/VH 原生 HLS 直连与 H漫画 pics:// 阅读\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"7MMTV\",\"path\":\"apps/video/7mmtv/7mmtv_local_v100_test2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/7mmtv/assets/logo.png\",\"desc\":\"7MMTV · 18+。无码破解、中字AV、有码、素人、无码厂牌与 H漫画，内置纯 ES5 AES-128-CBC 线路解密与多画质原生 HLS 直连。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"7mmtv-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"修复 180×180 品牌 logo.png 的 PNG Chunk CRC32 编码错误，规则仓库与本地缓存图标正常显示\",\"升级 BUILD 10002 自动刷新本地图标缓存，并补齐完整 PNG Chunk/CRC32/IDAT 解压单测\",\"保留 9 大频道、零 eval 内置 AES-128-CBC 解密、多画质 SP/VH 原生 HLS 直连与 H漫画 pics:// 阅读\"]}]},\"apps/video/aisxp/channels.json\":{\"schema\":4,\"id\":\"aisxp\",\"name\":\"AI小视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"aisxp\",\"name\":\"AI小视频\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/aisxp/aisxp_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/aisxp/assets/logo.png\",\"desc\":\"AI小视频 · 18+。专注 AI 成人短剧与漫剧，原生 HLS 双线直连极速播放、完整多集选集续播与官方镜像容灾。\",\"highlights\":[\"修复 180×180 品牌 logo.png 的 PNG Chunk CRC32 编码错误，规则仓库与本地缓存图标正常显示\",\"升级 BUILD 10002 自动刷新本地图标缓存，并补齐完整 PNG Chunk/CRC32/IDAT 解压单测\",\"保留精选首页、AI成人短剧、AI成人漫剧、热播总榜、动态 Worker 池签名解析与原生 HLS 双线直连播放\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"AI小视频\",\"path\":\"apps/video/aisxp/aisxp_local_v100_test2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/a1c435cd7abeb343f1c51a62a93343da16b01cb1/apps/video/aisxp/assets/logo.png\",\"desc\":\"AI小视频 · 18+。专注 AI 成人短剧与漫剧，原生 HLS 双线直连极速播放、完整多集选集续播与官方镜像容灾。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"aisxp-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"修复 180×180 品牌 logo.png 的 PNG Chunk CRC32 编码错误，规则仓库与本地缓存图标正常显示\",\"升级 BUILD 10002 自动刷新本地图标缓存，并补齐完整 PNG Chunk/CRC32/IDAT 解压单测\",\"保留精选首页、AI成人短剧、AI成人漫剧、热播总榜、动态 Worker 池签名解析与原生 HLS 双线直连播放\"]}]},\"apps/video/niuc/channels.json\":{\"schema\":4,\"id\":\"niuc\",\"name\":\"牛C网\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"niuc\",\"name\":\"牛C网\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/niuc/niuc_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/8a1ca6b58da1dace75045ea61f370e141c382069/apps/video/niuc/assets/logo.png\",\"desc\":\"牛C网 · 18+。PikPak 直连 PikPak 小程序播放，磁力链接一键调用 PikPak / 115 / 迅雷 / 光鸭云盘 小程序，覆盖 11 大分类与分页搜索。\",\"highlights\":[\"修复二级详情页直接报 ArticleListModel IllegalArgumentException：移除 hiker://page/detail 的保留参数 ?url=，改为传递数字资源编号 ?id=<id>\",\"修复分类页 / 搜索页标题显示为 thumbnail：先剥离超长 SVG base64 占位图再解析卡片，放宽截断并提取 cat-float 分类标签，禁止回退 thumbnail alt\",\"同步移除光鸭云盘调用链接中的冗余 &url= 参数，并兼容旧版 test.1 已保存的收藏/稍看/历史记录\",\"保留 PikPak 直连、磁力四大云盘一键调用、长按菜单、默认播放器设置与站点诊断\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"牛C网\",\"path\":\"apps/video/niuc/niuc_local_v100_test2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/8a1ca6b58da1dace75045ea61f370e141c382069/apps/video/niuc/assets/logo.png\",\"desc\":\"牛C网 · 18+。PikPak 直连 PikPak 小程序播放，磁力链接一键调用 PikPak / 115 / 迅雷 / 光鸭云盘 小程序，覆盖 11 大分类与分页搜索。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"niuc-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"修复二级详情页直接报 ArticleListModel IllegalArgumentException：移除 hiker://page/detail 的保留参数 ?url=，改为传递数字资源编号 ?id=<id>\",\"修复分类页 / 搜索页标题显示为 thumbnail：先剥离超长 SVG base64 占位图再解析卡片，放宽截断并提取 cat-float 分类标签，禁止回退 thumbnail alt\",\"同步移除光鸭云盘调用链接中的冗余 &url= 参数，并兼容旧版 test.1 已保存的收藏/稍看/历史记录\",\"保留 PikPak 直连、磁力四大云盘一键调用、长按菜单、默认播放器设置与站点诊断\"]}]},\"apps/video/huangtao/channels.json\":{\"schema\":4,\"id\":\"huangtao\",\"name\":\"黄桃短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huangtao\",\"name\":\"黄桃短剧\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/huangtao/huangtao_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/6a707e014aadf31649d757e4cc9bda7fc0b3235f/apps/video/huangtao/assets/logo.png\",\"desc\":\"黄桃短剧 · 18+。AI短剧、AI漫剧、AI魔改、AI美女、排行榜、专题、社区图文与小说阅读，内置 AES-128-CBC 加密图解密与动态 CDN 原生播放。\",\"highlights\":[\"全新开发 Local-First 小程序：黄桃琥珀 #D97706 主题与原站官方 180×180 图标，覆盖 9 大一级板块\",\"完整支持 AI短剧/漫剧/魔改/美女、TOP51 排行榜、专题专辑、热门标签、短剧社区图文及小说目录+章节阅读器\",\"内置 AES-128-CBC 图片解密（Packages.java.* 零 &&）与 POST 动态 x-cdn-auth / x-cdn-app 原生分集播放\",\"短剧详情支持追更/收藏/稍看/续播记录/正倒序与网格·列表双模式选集，兼容海阔 8.83 $.toString 输入框\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"黄桃短剧\",\"path\":\"apps/video/huangtao/huangtao_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/6a707e014aadf31649d757e4cc9bda7fc0b3235f/apps/video/huangtao/assets/logo.png\",\"desc\":\"黄桃短剧 · 18+。AI短剧、AI漫剧、AI魔改、AI美女、排行榜、专题、社区图文与小说阅读，内置 AES-128-CBC 加密图解密与动态 CDN 原生播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huangtao-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"全新开发 Local-First 小程序：黄桃琥珀 #D97706 主题与原站官方 180×180 图标，覆盖 9 大一级板块\",\"完整支持 AI短剧/漫剧/魔改/美女、TOP51 排行榜、专题专辑、热门标签、短剧社区图文及小说目录+章节阅读器\",\"内置 AES-128-CBC 图片解密（Packages.java.* 零 &&）与 POST 动态 x-cdn-auth / x-cdn-app 原生分集播放\",\"短剧详情支持追更/收藏/稍看/续播记录/正倒序与网格·列表双模式选集，兼容海阔 8.83 $.toString 输入框\"]}]},\"apps/video/ai2048/channels.json\":{\"schema\":4,\"id\":\"ai2048\",\"name\":\"2048成人短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"ai2048\",\"name\":\"2048成人短剧\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/ai2048/ai2048_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/373db13f9d17cdfffe64aed61707668503b5e108/apps/video/ai2048/assets/logo.png\",\"desc\":\"2048成人短剧 · 18+。短剧剧场、热播榜、导演合集、多集选集续播、视频库与吃瓜帖，内置 XOR-100 图片解密与双线 HLS 播放。\",\"highlights\":[\"恢复视频库分类 23\",\"减少关键词误拦截，保留必要保护\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"2048成人短剧\",\"path\":\"apps/video/ai2048/ai2048_local_v100_test2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/373db13f9d17cdfffe64aed61707668503b5e108/apps/video/ai2048/assets/logo.png\",\"desc\":\"2048成人短剧 · 18+。短剧剧场、热播榜、导演合集、多集选集续播、视频库与吃瓜帖，内置 XOR-100 图片解密与双线 HLS 播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"ai2048-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"恢复视频库分类 23\",\"减少关键词误拦截，保留必要保护\"]}]},\"apps/video/porncgw/channels.json\":{\"schema\":4,\"id\":\"porncgw\",\"name\":\"porn吃瓜网\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"porncgw\",\"name\":\"porn吃瓜网\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/porncgw/porncgw_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/cb43ead183bb6196ddbebda464c868322fbb33e3/apps/video/porncgw/assets/logo.png\",\"desc\":\"porn吃瓜网 · 18+。吃瓜爆料、短视频、长视频、AI短剧与社区帖子，内置 AES-128-CBC 加密图解密与动态 CDN 原生播放。\",\"highlights\":[\"全新开发 Local-First 小程序：绯红 #DA1C2A 主题与官方 128×128 图标，覆盖 10 大一级频道及二级子分类\",\"REST JSON + SSR 混合架构：免登录浏览列表、视频详情、AI 短剧多集选集、相关推荐、评论、吃瓜社区图文与标签广场\",\"内置 AES-128-CBC 加密封面/配图解密，POST 播放携带 rejectCoding 与动态 x-cdn-auth / x-cdn-app 请求头\",\"兼容海阔 8.83：搜索与域名输入框采用 $.toString，子页完整注册，支持本地收藏/稍看/历史与网络/播放诊断\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"porn吃瓜网\",\"path\":\"apps/video/porncgw/porncgw_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/cb43ead183bb6196ddbebda464c868322fbb33e3/apps/video/porncgw/assets/logo.png\",\"desc\":\"porn吃瓜网 · 18+。吃瓜爆料、短视频、长视频、AI短剧与社区帖子，内置 AES-128-CBC 加密图解密与动态 CDN 原生播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"porncgw-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"全新开发 Local-First 小程序：绯红 #DA1C2A 主题与官方 128×128 图标，覆盖 10 大一级频道及二级子分类\",\"REST JSON + SSR 混合架构：免登录浏览列表、视频详情、AI 短剧多集选集、相关推荐、评论、吃瓜社区图文与标签广场\",\"内置 AES-128-CBC 加密封面/配图解密，POST 播放携带 rejectCoding 与动态 x-cdn-auth / x-cdn-app 请求头\",\"兼容海阔 8.83：搜索与域名输入框采用 $.toString，子页完整注册，支持本地收藏/稍看/历史与网络/播放诊断\"]}]},\"apps/tools/rule-repo/channels.json\":{\"schema\":4,\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"targetVersion\":\"4.0.3\",\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"rule-repo\",\"name\":\"我的规则仓库\",\"version\":\"4.0.3\",\"build\":505,\"displayVersion\":\"正式版 4.0.3\",\"path\":\"apps/tools/rule-repo/rule_repo_local_v403_b505.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\",\"desc\":\"彻底修复「全部已安装却只显示 3 个」、「JavDB v3 误报有新版」与「其它小程序新版不提示」：新增跨上下文 presence-cache.json / installed-cache.json，读取本机真实 rule.version 与 /releases/<ver>/main.js，严格 Semver 预发布比较与分通道更新检测，提供一键离线「扫描本机」按钮。\",\"highlights\":[\"跨上下文持久化已安装扫描与导入记录（presence-cache.json / installed-cache.json）\",\"读取本机真实规则版本与通道，消除 JavDB v3 旧记录导致的永久误报\",\"修复 Semver 预发布比较（4.0.0 > 4.0.0-test.3）与分通道更新检测\",\"详情页频道卡片标明「当前已安装 / 有新版」，管理与更新页新增一键「扫描本机」\"],\"promotedFrom\":\"4.0.3-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"rule-repo-test\",\"name\":\"我的规则仓库\",\"version\":\"4.0.3-test.1\",\"baseVersion\":\"4.0.2\",\"targetVersion\":\"4.0.3\",\"build\":504,\"displayVersion\":\"测试版 4.0.3-test.1 · Build 504 · 修复已安装与新版检测\",\"path\":\"apps/tools/rule-repo/rule_repo_test_v403_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-23\",\"recommended\":false,\"desc\":\"彻底修复「全部已安装却只显示 3 个」、「JavDB v3 误报有新版」与「其它小程序新版不提示」：新增跨上下文 presence-cache.json / installed-cache.json，读取本机真实 rule.version 与 /releases/<ver>/main.js，严格 Semver 预发布比较与分通道更新检测，提供一键离线「扫描本机」按钮。\",\"highlights\":[\"跨上下文持久化已安装扫描与导入记录（presence-cache.json / installed-cache.json）\",\"读取本机真实规则版本与通道，消除 JavDB v3 旧记录导致的永久误报\",\"修复 Semver 预发布比较（4.0.0 > 4.0.0-test.3）与分通道更新检测\",\"详情页频道卡片标明「当前已安装 / 有新版」，管理与更新页新增一键「扫描本机」\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/tools/rule-repo/assets/icon.svg\"}]},\"apps/tools/magnetjun/channels.json\":{\"schema\":1,\"id\":\"magnetjun\",\"name\":\"磁力君.简\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"ruleVersion\":2026122401,\"release\":\"apps/tools/magnetjun/releases/2.0.0-test.2/release.json\",\"status\":\"active-test-pending-device-validation\",\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"magnetjun\",\"name\":\"磁力君.简\",\"version\":\"2.0.0\",\"build\":2026122402,\"displayVersion\":\"正式版 2.0.0\",\"path\":\"apps/tools/magnetjun/magnetjun_local_v200_b2026122402.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/tools/magnetjun/assets/v1/logo.png\",\"desc\":\"升级混合模式搜索源管理：保留 11 个实测可用内置直链引擎打底，新增自定义规则单独导入（RSS/JSON/HTML/脚本/订阅链接）、导出、删除、排序（置顶/上移/下移）、自定义分类及单源测速。\",\"highlights\":[\"混合模式：11 个内置直链高速引擎稳定保底，不可误删、随时可恢复默认\",\"单独导入自定义规则：免写代码支持 RSS / JSON / HTML 模板，同时兼容旧版 ciliSimpleRules 脚本与 HTTPS 订阅链接\",\"完整管理操作：支持删除自定义源、导出备份 JSON、置顶/上移/下移自定义排序（同步影响首页标签栏顺序）\",\"自定义分类分组：支持新建/删除分组、自由修改每个引擎所属分类，一键按分组并发搜索\",\"新增单源立即测速，保留 2.0.0-test.1 摘要支持无损覆盖升级\"],\"promotedFrom\":\"2.0.0-test.2\"},{\"channel\":\"test\",\"label\":\"测试版（本地优先重构）\",\"name\":\"磁力君.简\",\"version\":\"2.0.0-test.2\",\"build\":2026122401,\"ruleVersion\":2026122401,\"path\":\"apps/tools/magnetjun/magnetjun_local_test_v200_t2.txt\",\"release\":\"apps/tools/magnetjun/releases/2.0.0-test.2/release.json\",\"mode\":\"local\",\"recommended\":false,\"status\":\"active-test-pending-device-validation\",\"updatedAt\":\"2026-12-24\",\"desc\":\"升级混合模式搜索源管理：保留 11 个实测可用内置直链引擎打底，新增自定义规则单独导入（RSS/JSON/HTML/脚本/订阅链接）、导出、删除、排序（置顶/上移/下移）、自定义分类及单源测速。\",\"highlights\":[\"混合模式：11 个内置直链高速引擎稳定保底，不可误删、随时可恢复默认\",\"单独导入自定义规则：免写代码支持 RSS / JSON / HTML 模板，同时兼容旧版 ciliSimpleRules 脚本与 HTTPS 订阅链接\",\"完整管理操作：支持删除自定义源、导出备份 JSON、置顶/上移/下移自定义排序（同步影响首页标签栏顺序）\",\"自定义分类分组：支持新建/删除分组、自由修改每个引擎所属分类，一键按分组并发搜索\",\"新增单源立即测速，保留 2.0.0-test.1 摘要支持无损覆盖升级\"]}]},\"shared/jav-playback/channels.json\":{\"schema\":4,\"id\":\"jav-playback\",\"name\":\"JAV 聚合播放引擎\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"jav-playback\",\"name\":\"JAV 聚合播放引擎\",\"version\":\"2.0.0\",\"build\":20007,\"displayVersion\":\"正式版 2.0.0\",\"path\":\"shared/jav-playback/jav_playback_local_v200_b20007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://www.google.com/s2/favicons?domain=missav.ai&sz=128\",\"desc\":\"新增 GetAV，按影片选择无码或原版，优先所选版本的最高可识别画质。保留原六个来源。\",\"highlights\":[\"GetAV 位于 MissAV 后，共七个来源\",\"按可用版本选片，匹配画质和字幕\",\"实站取源与手机播放待验\"],\"promotedFrom\":\"2.0.0-test.6\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"jav-playback-test\",\"name\":\"JAV 聚合播放引擎\",\"version\":\"2.0.0-test.6\",\"build\":20006,\"displayVersion\":\"测试版 2.0.0-test.6 · GetAV 选版\",\"path\":\"shared/jav-playback/jav_playback_local_test_v200_t6.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-23\",\"recommended\":false,\"desc\":\"新增 GetAV，按影片选择无码或原版，优先所选版本的最高可识别画质。保留原六个来源。\",\"highlights\":[\"GetAV 位于 MissAV 后，共七个来源\",\"按可用版本选片，匹配画质和字幕\",\"实站取源与手机播放待验\"],\"icon\":\"https://www.google.com/s2/favicons?domain=missav.ai&sz=128\"}]},\"apps/video/huangdou/channels.json\":{\"schema\":4,\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"targetVersion\":\"2.0.0\",\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huangdou\",\"name\":\"黄豆短剧\",\"version\":\"2.1.0\",\"build\":21002,\"displayVersion\":\"正式版 2.1.0\",\"path\":\"apps/video/huangdou/huangdou_local_v210_b21002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\",\"desc\":\"对照原站 hddj.tv 全面升级：修复二级详情页封面（优先走站点 /cdn-img/ 代理防裂图）与播放列表（兼容 /watch/details/ ID、多规则选集解析与直连 m3u8 回退）；新增博主专区、会员专区、厂牌专区共 10 大分类、详情页标签点击联动及最新 7 条备用域名池。\",\"highlights\":[\"修复二级页封面与播放列表失效（/cdn-img/ 图片代理 + 4 层选集解析 + 直连 m3u8 回退）\",\"同步原站新增「博主专区」「会员专区」「厂牌专区」共 10 大完整分类\",\"新增详情页可点击标签（/video-tag/）联动浏览同类短剧\",\"新增设置内「封面图片线路切换」与 7 条最新备用域名自动探测\"],\"promotedFrom\":\"2.1.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huangdou-test\",\"name\":\"黄豆短剧\",\"version\":\"2.1.0-test.1\",\"baseVersion\":\"1.9.0\",\"targetVersion\":\"2.0.0\",\"build\":21001,\"displayVersion\":\"测试版 2.1.0-test.1 · 详情修复 + 10大专区 + 标签联动\",\"path\":\"apps/video/huangdou/huangdou_local_test_v210_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":false,\"desc\":\"对照原站 hddj.tv 全面升级：修复二级详情页封面（优先走站点 /cdn-img/ 代理防裂图）与播放列表（兼容 /watch/details/ ID、多规则选集解析与直连 m3u8 回退）；新增博主专区、会员专区、厂牌专区共 10 大分类、详情页标签点击联动及最新 7 条备用域名池。\",\"highlights\":[\"修复二级页封面与播放列表失效（/cdn-img/ 图片代理 + 4 层选集解析 + 直连 m3u8 回退）\",\"同步原站新增「博主专区」「会员专区」「厂牌专区」共 10 大完整分类\",\"新增详情页可点击标签（/video-tag/）联动浏览同类短剧\",\"新增设置内「封面图片线路切换」与 7 条最新备用域名自动探测\"],\"icon\":\"https://d3rorc0p4i1kyz.cloudfront.net/assets/sites/4/logo/195feebd61ee417086f0287acde8671a.png\"}]},\"apps/video/huangguo/channels.json\":{\"schema\":4,\"id\":\"huangguo\",\"name\":\"黄果短剧\",\"versionPolicy\":\"test-first-v1\",\"updatedAt\":\"2026-12-06 18:43\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huangguo\",\"name\":\"黄果短剧\",\"version\":\"2.0.1\",\"baseVersion\":\"2.0.1-test.1\",\"targetVersion\":\"2.0.1\",\"build\":20008,\"displayVersion\":\"Stable 2.0.1 · Build 20008\",\"path\":\"apps/video/huangguo/huangguo_local_v201.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":true,\"desc\":\"黄果短剧 V2.0.1 正式版（Build 20008）：免费官网 huangguoai.com 全集免费直连播放，AES 封面解密、本地高清 PNG 图标、完整 TOP 20 三大榜单、全子页面下拉翻页与无限评论。\",\"highlights\":[\"全集免费播放 + H.264/HEVC 切换\",\"AES-128-CBC 封面解密 + 8 枚本地 PNG 图标\",\"完整 TOP 20 三大榜单 + 全子页面下拉无限翻页\",\"单剧续播记忆 + 无限翻页全部评论\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huangguo/assets/v2/logo.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huangguo-test\",\"name\":\"黄果短剧\",\"version\":\"2.0.1-test.1\",\"baseVersion\":\"2.0.0\",\"targetVersion\":\"2.0.0\",\"build\":20007,\"displayVersion\":\"Test 2.0.1-test.1 · Build 20007\",\"path\":\"apps/video/huangguo/huangguo_local_test_v201_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":false,\"desc\":\"黄果短剧 V2.0.1-test.1（Build 20007）：同步修复片库、专题/标签列表、今日最新、搜索与全部评论子页面的下拉无限翻页（补充 &p=fypage）；仅更新测试版通道，正式版 Stable 2.0.0 保持不动。\",\"highlights\":[\"切换至免费官网 https://huangguoai.com（含官方 /go-home/ 7 条备用线路自动探测），全集免费播放\",\"直连官方 POST /api/videos/<id>/episodes/<ep>/playback（GET /m3m/play 兜底），自动携带 CDN 鉴权头，支持 H.264/HEVC 切换\",\"纯 Java AES-128-CBC（f5d965df75336270 / 97b60394abc2fbe1）解密官网高清封面，明文图自动直通\",\"彻底修复图标不显示：8 枚 96x96 高清 PNG 图标首次运行自动写入本地 icons/*.png（彻底替代 Glide 不兼容的 data:image/svg+xml）\",\"对照官方 APK 新增：单剧续播进度记忆、20+ 官方标签广场、4 大片库专区 + 三列/双列切换、实时热搜词与详情页热门短评\",\"仅发布测试版通道，等待真机验收\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huangguo/assets/v2/logo.png\"}]},\"apps/video/mdai/channels.json\":{\"schema\":4,\"id\":\"mdai\",\"name\":\"麻豆AI\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-06 18:43\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"mdai\",\"name\":\"麻豆AI\",\"version\":\"3.0.0\",\"baseVersion\":\"3.0.0-test.2\",\"targetVersion\":\"3.0.0\",\"build\":30003,\"displayVersion\":\"Stable 3.0.0 · Build 30003\",\"path\":\"apps/video/mdai/mdai_local_v300.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":true,\"desc\":\"麻豆AI V3.0.0 正式版（Build 30003）：全面重构本地优先架构，接入实时后端 mdaiapi + SPA 自动探测、XOR-100 加密封面解密、本地 .m3u8 强制 HLS 流畅播放、原创短剧剧场、社区吃瓜与全子页面下拉翻页。\",\"highlights\":[\"官方实时后端 + SPA 自动探测永不失联\",\"纯 Java XOR-100 (2020-zq3-888) 封面解密 + 7 枚本地 PNG 图标\",\"官方 gwbe 解码 + 本地 cache_play.m3u8 强制 HLS 稳定播放\",\"完整视频/短剧剧场/社区吃瓜/实时热搜四大模块与全页翻页\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/v3/logo.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"mdai-test\",\"name\":\"麻豆AI\",\"version\":\"3.0.0-test.2\",\"baseVersion\":\"3.0.0-test.1\",\"build\":30002,\"displayVersion\":\"Test 3.0.0-test.2 · Build 30002\",\"path\":\"apps/video/mdai/mdai_local_test_v300_t2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":false,\"desc\":\"麻豆AI V3.0.0-test.2（Build 30002）：彻底修复全部视频播放失败（点击时从官方 gwbe 解码接口拉取最新 #EXTM3U 写入本地 cache_play.m3u8 强制 ExoPlayer 识别 HLS，解决扩展名推断与 auth_key 过期），并修复全部分类/短剧/社区/搜索/评论子页面下拉翻页（补充 &p=fypage）。\",\"highlights\":[\"修复首页打不开：切换至官方最新 API 后端 mdaiapi.2346dv1m.work/api/v1，并支持从 mdcmai4.xyz 自动探测轮换接口\",\"新增纯 Java XOR-100（2020-zq3-888）封面解密，兼容 coverEncrypted/jhimage/hr-ai 加密图与相对路径代理图\",\"7 枚 96x96 本地落盘 PNG 图标 + 全新蓝紫赛博 AI 视觉风格（零 GitHub 运行期依赖）\",\"完整四大模块：视频首页与多维筛选（排序+时间）、原创短剧剧场（全集选集+续播记忆）、社区吃瓜（纯图连看+视频+评论）、实时热搜榜与历史\",\"保留既有收藏与观看历史，仅更新测试版通道，正式版 Stable 2.8.0 保持不动\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/mdai/assets/v3/logo.png\"}]},\"apps/video/madou/channels.json\":{\"schema\":4,\"id\":\"madou\",\"name\":\"麻豆传媒\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"madou\",\"name\":\"麻豆传媒\",\"version\":\"0.2.0\",\"build\":10202,\"displayVersion\":\"正式版 0.2.0\",\"path\":\"apps/video/madou/madou_local_v020_b10202.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg\",\"desc\":\"Tiankong 本地优先迁移测试版：程序代码打包至 hiker://files/tiankong/麻豆传媒/main.js，日常启动不依赖 GitHub，与正式版同名可直接覆盖升级或回退。\",\"highlights\":[\"本地优先零 GitHub 启动\",\"独立目录 hiker://files/tiankong/麻豆传媒/\",\"与正式版同名可互相覆盖升级/回退\",\"保留既有用户数据与设置\"],\"promotedFrom\":\"0.2.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"madou-test\",\"name\":\"麻豆传媒\",\"version\":\"0.2.0-test.1\",\"baseVersion\":\"0.1.0\",\"build\":10201,\"displayVersion\":\"测试版 0.2.0-test.1 · Tiankong 本地优先\",\"path\":\"apps/video/madou/madou_local_test_0_2_0_test_1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"recommended\":false,\"desc\":\"Tiankong 本地优先迁移测试版：程序代码打包至 hiker://files/tiankong/麻豆传媒/main.js，日常启动不依赖 GitHub，与正式版同名可直接覆盖升级或回退。\",\"highlights\":[\"本地优先零 GitHub 启动\",\"独立目录 hiker://files/tiankong/麻豆传媒/\",\"与正式版同名可互相覆盖升级/回退\",\"保留既有用户数据与设置\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/madou/assets/icon.svg\"}]},\"apps/video/hanime1/channels.json\":{\"schema\":4,\"id\":\"hanime1\",\"name\":\"Hanime1\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26 23:19\",\"legacy\":{\"version\":\"1.2.1\",\"build\":12100,\"path\":\"hanime1.txt\",\"note\":\"Historical local rule only; no longer a channel baseline.\"},\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"hanime1\",\"name\":\"Hanime1\",\"version\":\"2.0.1\",\"build\":20040,\"displayVersion\":\"Stable 2.0.1 · Build20040 · User-approved Test40 baseline\",\"path\":\"apps/video/hanime1/hanime1_remote_stable_v6_b20040.txt\",\"mode\":\"remote\",\"updatedAt\":\"2026-08-22\",\"recommended\":true,\"desc\":\"阶段性正式基线；业务继续保持 Test40 已验证状态。Stable 仍走历史 Remote recovery chain，本轮不改正式版。\",\"highlights\":[\"搜索链与 Test40 性能隔离继续保持\",\"上一 Stable 2.0.0 / Build20029 保留回退\",\"本轮 Local-First 仅在 Test 验证\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"hanime1-test\",\"name\":\"Hanime1\",\"version\":\"2.2.0-test.8\",\"baseVersion\":\"2.0.1\",\"build\":22008,\"displayVersion\":\"测试版 2.2.0-test.8 · Build 22008\",\"path\":\"apps/video/hanime1/hanime1_local_test_2_2_0_test_8.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":false,\"desc\":\"修复漫画空列表和验证入口，增加网页加载、文字模式和分页。\",\"highlights\":[\"漫画首页空列表自动重试\",\"网页加载与文字列表\",\"修正验证入口并支持翻页\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/v2/logo.png\"}]},\"apps/video/acfun/channels.json\":{\"schema\":4,\"id\":\"acfun\",\"name\":\"ACFun\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-07 20:58\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"acfun\",\"name\":\"ACFun\",\"version\":\"2.0.0\",\"build\":20003,\"displayVersion\":\"Stable 2.0.0 · Build 20003 · Tiankong 本地优先正式版\",\"path\":\"apps/video/acfun/acfun_local_v200.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"recommended\":true,\"desc\":\"经用户真机验收同意由 2.0.0-test.2 晋级正式版：ACFun 2.0.0 原生协议、CloudFront 6 线路容灾、v2/m3u8/play 本地 HLS 极速播放、XOR-100 封面/漫画/小说解码、樱花红全新 UI，零 GitHub 运行期依赖。\",\"highlights\":[\"正式版 2.0.0 · Build 20003\",\"CloudFront 6 线路自动容灾 + v2 HLS 极速播放\",\"精选/里番/动漫/视频/漫画(全屏连看)/小说/有声/社区/全站搜索\",\"8 枚本地 PNG 图标 · 零 GitHub 运行期依赖\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/acfun/assets/v2/logo.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"acfun-test\",\"name\":\"ACFun\",\"version\":\"2.0.0-test.2\",\"baseVersion\":\"0.4.9\",\"build\":20002,\"displayVersion\":\"测试版 2.0.0-test.2 · Build 20002 · 修复乱码/漫画/帖子/播放按钮\",\"path\":\"apps/video/acfun/acfun_local_test_v200_t2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"recommended\":false,\"desc\":\"修复标题/搜索/专题名 URL 乱码、彻底修复漫画 pics:// 零 && 拆分问题、修复视频播放按钮文字可见性、修复社区帖子详情解包与配图、优化封面多 CDN 回退与有声音频头。\",\"highlights\":[\"ACFun 2.0.0 原生协议 + CloudFront 6 线路自动容灾\",\"全新 v2/m3u8/play 本地 HLS 极速起播\",\"精选/里番/动漫/视频/漫画/小说/有声/社区/全站5类搜索\",\"8 枚本地高清 PNG 图标 · 樱花红全新 UI\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/acfun/assets/v2/logo.png\"}]},\"apps/video/tangtoutiao/channels.json\":{\"schema\":4,\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"tangtoutiao\",\"name\":\"汤头条\",\"version\":\"0.2.0\",\"build\":10202,\"displayVersion\":\"正式版 0.2.0\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_local_v020_b10202.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\",\"desc\":\"Tiankong 本地优先迁移测试版：程序代码打包至 hiker://files/tiankong/汤头条/main.js，日常启动不依赖 GitHub，与正式版同名可直接覆盖升级或回退。\",\"highlights\":[\"本地优先零 GitHub 启动\",\"独立目录 hiker://files/tiankong/汤头条/\",\"与正式版同名可互相覆盖升级/回退\",\"保留既有用户数据与设置\"],\"promotedFrom\":\"0.2.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tangtoutiao-test\",\"name\":\"汤头条\",\"version\":\"0.2.0-test.1\",\"baseVersion\":\"0.1.0-test.21\",\"build\":10201,\"displayVersion\":\"测试版 0.2.0-test.1 · Tiankong 本地优先\",\"path\":\"apps/video/tangtoutiao/tangtoutiao_local_test_0_2_0_test_1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-05\",\"recommended\":false,\"desc\":\"Tiankong 本地优先迁移测试版：程序代码打包至 hiker://files/tiankong/汤头条/main.js，日常启动不依赖 GitHub，与正式版同名可直接覆盖升级或回退。\",\"highlights\":[\"本地优先零 GitHub 启动\",\"独立目录 hiker://files/tiankong/汤头条/\",\"与正式版同名可互相覆盖升级/回退\",\"保留既有用户数据与设置\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangtoutiao/assets/icon.svg\"}]},\"apps/video/javbus/channels.json\":{\"schema\":4,\"id\":\"javbus\",\"name\":\"JavBus\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javbus\",\"name\":\"JavBus\",\"version\":\"3.0.0\",\"build\":30002,\"displayVersion\":\"正式版 3.0.0\",\"path\":\"apps/video/javbus/javbus_local_v300_b30002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/assets/v3/logo.png\",\"desc\":\"V3.0.0-test.1 架构重构版（Crimson-Obsidian UI + 10枚本地PNG图标 + 自动年龄门禁Cookie/域名容灾 + 8组多标签组合筛选 + 共享JAV聚合播放引擎 + 长按磁链6路云盘直连 + 自定义搜索），保留历史收藏与2.1.0-test.1升级摘要。\",\"highlights\":[\"自动年龄 Cookie + 多域名容灾切换，有码/无码与8组多选筛选全量正常加载\",\"集成共享「JAV 聚合播放引擎」（10源），含内置兜底方案\",\"磁力列表支持字幕/高清/4K筛选，长按直连 115 / 迅雷 / PikPak / 光鸭 / 123云盘 / 复制\",\"完整「自定义搜索」管理器，详/搜/播三页同步渲染\"],\"promotedFrom\":\"3.0.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javbus-test\",\"name\":\"JavBus\",\"version\":\"3.0.0-test.1\",\"baseVersion\":\"2.0.0\",\"build\":30001,\"displayVersion\":\"测试版 3.0.0-test.1 · V3 架构重构\",\"path\":\"apps/video/javbus/javbus_local_test_v300_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-15\",\"recommended\":false,\"desc\":\"V3.0.0-test.1 架构重构版（Crimson-Obsidian UI + 10枚本地PNG图标 + 自动年龄门禁Cookie/域名容灾 + 8组多标签组合筛选 + 共享JAV聚合播放引擎 + 长按磁链6路云盘直连 + 自定义搜索），保留历史收藏与2.1.0-test.1升级摘要。\",\"highlights\":[\"自动年龄 Cookie + 多域名容灾切换，有码/无码与8组多选筛选全量正常加载\",\"集成共享「JAV 聚合播放引擎」（10源），含内置兜底方案\",\"磁力列表支持字幕/高清/4K筛选，长按直连 115 / 迅雷 / PikPak / 光鸭 / 123云盘 / 复制\",\"完整「自定义搜索」管理器，详/搜/播三页同步渲染\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/assets/v3/logo.png\"}]},\"apps/video/myav/channels.json\":{\"schema\":4,\"id\":\"myav\",\"name\":\"MyAv\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"myav\",\"name\":\"MyAv\",\"version\":\"1.0.0\",\"build\":20004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/myav/myav_local_v100_b20004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/v1/logo.png\",\"desc\":\"修复中文关键词重复编码，首页、全局搜索、历史和站内重搜使用相同关键词。支持直接改词、清空、翻页和加载失败重试。\",\"highlights\":[\"修复标题、输入框和搜索历史显示百分号编码\",\"改词与清空即时生效，重复历史自动合并\",\"修复中文翻页，欧美和国产区补齐内容、女优、片商搜索\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"myav-test\",\"name\":\"MyAv\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"0.1.0\",\"build\":20003,\"displayVersion\":\"测试版 1.0.0-test.3 · 搜索修复\",\"path\":\"apps/video/myav/myav_local_test_v100_t3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-15\",\"recommended\":false,\"desc\":\"修复中文关键词重复编码，首页、全局搜索、历史和站内重搜使用相同关键词。支持直接改词、清空、翻页和加载失败重试。\",\"highlights\":[\"修复标题、输入框和搜索历史显示百分号编码\",\"改词与清空即时生效，重复历史自动合并\",\"修复中文翻页，欧美和国产区补齐内容、女优、片商搜索\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/v1/logo.png\"}]},\"apps/video/pornhub/channels.json\":{\"schema\":5,\"id\":\"pornhub\",\"name\":\"Pornhub\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pornhub\",\"name\":\"Pornhub\",\"version\":\"1.0.0\",\"build\":10404,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/pornhub/pornhub_local_v100_b10404.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/v1/logo.png\",\"desc\":\"单文件 Local-First 测试版 1.0.0-test.3 (Build 10403)：重构官方登录系统（X5 容器自动捕获 Cookie + 内置浏览器 + 手动 Cookie 三重登录，耐受 Cookie 轮换并自动识别用户名）；修复详情页「评论 (,)」、过滤 SEO 模板文案、移除技术术语；修复创作者主页头像与文字重叠并升级 icon_small_4 四图标工具栏；补齐复制专用 PNG 图标（共 10 枚），全站统一 web://。\",\"highlights\":[\"重构官方登录：X5 容器自动捕获 Cookie + web:// 浏览器登录 + 手动 Cookie 兜底，Cookie 轮换不掉线\",\"修复详情页异常：杜绝「评论 (,)」、过滤 SEO 模板废话、精简播放按钮文案、选项卡改 flex_button 高亮\",\"修复创作者主页：头部改为短文案不再与头像重叠，操作栏升级 icon_small_4，创作者类型中文化\",\"新增复制专用 PNG 图标（共 10 枚），扩充拉丁实体解码，全站 x5:// 统一替换 web://\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"pornhub-test\",\"name\":\"Pornhub\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"0.1.0\",\"build\":10403,\"displayVersion\":\"测试版 1.0.0-test.3 · 登录与详情页修复\",\"path\":\"apps/video/pornhub/pornhub_local_test_v100_t3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-22\",\"recommended\":false,\"desc\":\"单文件 Local-First 测试版 1.0.0-test.3 (Build 10403)：重构官方登录系统（X5 容器自动捕获 Cookie + 内置浏览器 + 手动 Cookie 三重登录，耐受 Cookie 轮换并自动识别用户名）；修复详情页「评论 (,)」、过滤 SEO 模板文案、移除技术术语；修复创作者主页头像与文字重叠并升级 icon_small_4 四图标工具栏；补齐复制专用 PNG 图标（共 10 枚），全站统一 web://。\",\"highlights\":[\"重构官方登录：X5 容器自动捕获 Cookie + web:// 浏览器登录 + 手动 Cookie 兜底，Cookie 轮换不掉线\",\"修复详情页异常：杜绝「评论 (,)」、过滤 SEO 模板废话、精简播放按钮文案、选项卡改 flex_button 高亮\",\"修复创作者主页：头部改为短文案不再与头像重叠，操作栏升级 icon_small_4，创作者类型中文化\",\"新增复制专用 PNG 图标（共 10 枚），扩充拉丁实体解码，全站 x5:// 统一替换 web://\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/v1/logo.png\"}]},\"apps/video/javdb/channels.json\":{\"schema\":4,\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javdb-v3\",\"name\":\"JavDB v3\",\"version\":\"4.1.0\",\"build\":2026121604,\"displayVersion\":\"正式版 4.1.0\",\"path\":\"apps/video/javdb/javdb_v3_local_v410_b2026121604.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javdb/assets/v4/logo.png\",\"desc\":\"在小程序内直接展示影片短评，支持原生翻页和重试，移除自动打开影片网页的回退。\",\"highlights\":[\"通过影片短评标签直接请求评论，按作者、日期和正文原生排版\",\"移除网页评论展示，保留主动登录与验证\",\"加载异常时原页重试，区分无评论和权限不足\"],\"promotedFrom\":\"4.1.0-test.7\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javdb-v3-test\",\"name\":\"JavDB v3\",\"version\":\"4.1.0-test.7\",\"baseVersion\":\"4.0.0\",\"build\":2026121603,\"displayVersion\":\"测试版 4.1.0-test.7 · 原生短评\",\"path\":\"apps/video/javdb/javdb_local_test_v410_t7.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-16\",\"recommended\":false,\"desc\":\"在小程序内直接展示影片短评，支持原生翻页和重试，移除自动打开影片网页的回退。\",\"highlights\":[\"通过影片短评标签直接请求评论，按作者、日期和正文原生排版\",\"移除网页评论展示，保留主动登录与验证\",\"加载异常时原页重试，区分无评论和权限不足\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javdb/assets/v4/logo.png\"}]},\"apps/video/51chigua/channels.json\":{\"schema\":4,\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-06 18:43\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"51chigua\",\"name\":\"51吃瓜\",\"version\":\"0.3.1\",\"baseVersion\":\"0.3.1-test.1\",\"targetVersion\":\"0.3.1\",\"build\":10306,\"displayVersion\":\"Stable 0.3.1 · Build 10306\",\"path\":\"apps/video/51chigua/51chigua_local_v031.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":true,\"desc\":\"51吃瓜 V0.3.1 正式版（Build 10306）：本地优先零广告纯图阅读，BlogPosting AES 封面、纯正文实拍图集（全屏连看）、高对比原生 HLS 视频、28 官方分类全页下拉翻页与无限评论。\",\"highlights\":[\"Test5 精确封面匹配 + AES-128-CBC 解密\",\"二级页严格提取 .post-content 实拍原图，彻底过滤广告 GIF/表情包\",\"高对比原生 HLS 视频播放 + 28 官方分类下拉翻页\",\"7 枚本地 PNG 图标 + 无限翻页真实评论\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/v3/logo.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"51chigua-test\",\"name\":\"51吃瓜\",\"version\":\"0.3.1-test.1\",\"baseVersion\":\"0.3.0\",\"build\":10305,\"displayVersion\":\"Test 0.3.1-test.1 · Build 10305\",\"path\":\"apps/video/51chigua/51chigua_local_test_v031_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":false,\"desc\":\"51吃瓜 V0.3.1-test.1（Build 10305）：修复全部分类、标签、搜索与评论子页面只能看到第 1 页无法下拉翻页的问题（为分页子页面补充 &p=fypage）；仅更新测试版通道，正式版 Stable 0.3.0 保持不动。\",\"highlights\":[\"合入 Test5 BlogPosting + [a-z]-bg-loader-url 封面协议 + 纯 Java AES-128-CBC 解密，彻底修复列表封面破图\",\"二级详情页严格限定 .post-content 作用域，提取 [a-z]-image-loader-url 实拍原图，彻底过滤广告 GIF、表情包与主题图标，支持 pics:// 全屏图集连看\",\"内置 7 枚 96x96 本地落盘 PNG 图标（零 GitHub 依赖、100% Glide 兼容）与全新西瓜红 Tiankong UI\",\"完整收录 28 个官方分组分类、原生 DPlayer HLS 播放、/comments/<id>.json 无限翻页评论（含楼中楼回复）\",\"仅更新测试版通道，正式版 Stable 0.1.0 保持不动\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/v3/logo.png\"}]},\"apps/video/911baoliao/channels.json\":{\"schema\":4,\"id\":\"911baoliao\",\"name\":\"911爆料\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"911baoliao\",\"name\":\"911爆料\",\"version\":\"1.0.0\",\"build\":20002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/911baoliao/911baoliao_local_v100_b20002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/911baoliao/assets/v1/logo.png\",\"desc\":\"参考 51吃瓜架构全面重写为单文件本地优先闭包：支持 911bla.com 动态域名探测与多线路切换、BlogPosting AES 封面解密、纯 .post-content 实拍图集与正文（零广告 GIF/pgx-slot）、多线路无广告 HLS 视频原生直连及无限评论翻页。\",\"highlights\":[\"单文件本地优先闭包（hiker://files/tiankong/911爆料/main.js），零 GitHub 运行期依赖\",\"支持 911bla.com 官方回家页 Base64 自动解码探测最新 CloudFront 与镜像域名，一键切线\",\"BlogPosting AES-128-CBC 封面解密 + 纯 .post-content 正文图集（pics:// 全屏连看，过滤广告 GIF 与诱导段）\",\"DPlayer 多线路 HLS 原生直连播放（#isVideo=true#，过滤 pre_ads 并暴露全部播放线路）与评论下拉翻页\",\"保留老版收藏/历史存储键并纳入历史 SHA-256 安全升级，内置 7 枚 96x96 本地 PNG 图标\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"911baoliao-test\",\"name\":\"911爆料\",\"version\":\"1.0.0-test.1\",\"build\":20001,\"displayVersion\":\"测试版 1.0.0-test.1 · Build 20001 · 参考51吃瓜全面重写（动态探测/纯正文图集/多线HLS）\",\"path\":\"apps/video/911baoliao/911baoliao_local_test_v100_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"参考 51吃瓜架构全面重写为单文件本地优先闭包：支持 911bla.com 动态域名探测与多线路切换、BlogPosting AES 封面解密、纯 .post-content 实拍图集与正文（零广告 GIF/pgx-slot）、多线路无广告 HLS 视频原生直连及无限评论翻页。\",\"highlights\":[\"单文件本地优先闭包（hiker://files/tiankong/911爆料/main.js），零 GitHub 运行期依赖\",\"支持 911bla.com 官方回家页 Base64 自动解码探测最新 CloudFront 与镜像域名，一键切线\",\"BlogPosting AES-128-CBC 封面解密 + 纯 .post-content 正文图集（pics:// 全屏连看，过滤广告 GIF 与诱导段）\",\"DPlayer 多线路 HLS 原生直连播放（#isVideo=true#，过滤 pre_ads 并暴露全部播放线路）与评论下拉翻页\",\"保留老版收藏/历史存储键并纳入历史 SHA-256 安全升级，内置 7 枚 96x96 本地 PNG 图标\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/911baoliao/assets/v1/logo.png\"}]},\"apps/video/xvideos/channels_v8_b10201_r1.json\":{\"schema\":4,\"id\":\"xvideos\",\"name\":\"XVideos\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"republish\":\"test-localfirst-100t3-r1\",\"cloudSnapshot\":\"apps/video/xvideos/channels_v8_b10201_r1.json\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xvideos\",\"name\":\"XVideos\",\"version\":\"1.0.0\",\"build\":10304,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xvideos/xvideos_local_v100_b10304.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xvideos/assets/v1/logo.png\",\"desc\":\"单文件 Local-First 测试版 1.0.0-test.3 (Build 10303)：重构官方登录系统（X5 容器自动捕获 Cookie + 内置浏览器 + 手动 Cookie 三重登录，对接真实 /videos-i-like、/watch-later、/history 接口并耐受 Cookie 轮换）；修复裸路径创作者主页（/profiles/<slug> API 与 /prof-video-click/ URL 归一化 + .profile-pic 头像 + icon_small_4 工具栏）；清除裸 HTML 标签、扩充拉丁实体解码与标准画质归一化（1080P/720P/480P/360P）。\",\"highlights\":[\"重构官方登录：X5 容器自动捕获 Cookie + web:// 浏览器登录 + 手动 Cookie 兜底，Cookie 轮换不自动掉线\",\"对接真实账号列表：/videos-i-like、/watch-later、/history 及官方片单浏览器直达\",\"修复创作者主页：裸路径自动回落 /profiles/<slug> API、归一化 /prof-video-click/ 链接并解析真实 JPG 头像\",\"修复详情与二级页 UI：去除裸 <b>/<font> 标签、解码 org&iacute;a 等拉丁实体、归一化 1074P→1080P、创作者改用 icon_small_4\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xvideos-test\",\"name\":\"XVideos\",\"version\":\"1.0.0-test.3\",\"build\":10303,\"displayVersion\":\"测试版 1.0.0-test.3 · 登录与创作者主页修复\",\"path\":\"apps/video/xvideos/xvideos_local_test_v100_t3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-22\",\"recommended\":false,\"desc\":\"单文件 Local-First 测试版 1.0.0-test.3 (Build 10303)：重构官方登录系统（X5 容器自动捕获 Cookie + 内置浏览器 + 手动 Cookie 三重登录，对接真实 /videos-i-like、/watch-later、/history 接口并耐受 Cookie 轮换）；修复裸路径创作者主页（/profiles/<slug> API 与 /prof-video-click/ URL 归一化 + .profile-pic 头像 + icon_small_4 工具栏）；清除裸 HTML 标签、扩充拉丁实体解码与标准画质归一化（1080P/720P/480P/360P）。\",\"highlights\":[\"重构官方登录：X5 容器自动捕获 Cookie + web:// 浏览器登录 + 手动 Cookie 兜底，Cookie 轮换不自动掉线\",\"对接真实账号列表：/videos-i-like、/watch-later、/history 及官方片单浏览器直达\",\"修复创作者主页：裸路径自动回落 /profiles/<slug> API、归一化 /prof-video-click/ 链接并解析真实 JPG 头像\",\"修复详情与二级页 UI：去除裸 <b>/<font> 标签、解码 org&iacute;a 等拉丁实体、归一化 1074P→1080P、创作者改用 icon_small_4\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xvideos/assets/v1/logo.png\"}]},\"apps/video/javmenu/channels.json\":{\"schema\":4,\"id\":\"javmenu\",\"name\":\"JavMenu\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"cloudSnapshot\":\"apps/video/javmenu/channels_v3_b10103.json\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javmenu\",\"name\":\"JavMenu\",\"version\":\"1.0.0\",\"build\":20002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/javmenu/javmenu_local_v100_b20002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javmenu/assets/v1/logo.png\",\"desc\":\"JavMenu V1.0.0-test.1（Build 20001）：放弃失效旧包，采用纯正则极速解析与翠影黑金全新 UI（10 枚 96×96 本地 PNG 图标）；恢复原站直连多线路 HLS 视频（带 Referer 免嗅探秒播）并全面合入 JavDB v3 同款「JAV 聚合播放引擎」、长按磁链调用云盘播放（115/迅雷/PikPak/光鸭动态发现/123云盘）及「自定义搜索」配置联动。\",\"highlights\":[\"彻底重构为单文件本地优先闭合体（hiker://files/tiankong/JavMenu/main.js），零 GitHub 运行期依赖\",\"纯正则实站解析 javmenu.com：过滤占位图，原生直连多线路 data-m3u8 视频（#isVideo=true#）\",\"对齐 JavDB v3 热加载「JAV 聚合播放引擎」（10 源免升级同步）及内置 10 源兜底\",\"长按磁链 6 项云盘菜单：115 / 迅雷 / PikPak / 光鸭（动态发现磁力页面）/ 123云盘 / 复制磁链 + 中字/4K/高清筛选\",\"内置「自定义搜索」（显示名@@小程序名@@图片链接）增删改排序与 4 种展示样式，详情与搜索页联动\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javmenu-test\",\"name\":\"JavMenu\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"0.1.0-test.3\",\"build\":20001,\"displayVersion\":\"测试版 1.0.0-test.1 · Build 20001 · 翠影重写（直连HLS + 聚合引擎/云盘磁链/自定义搜索）\",\"path\":\"apps/video/javmenu/javmenu_local_test_v100_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"JavMenu V1.0.0-test.1（Build 20001）：放弃失效旧包，采用纯正则极速解析与翠影黑金全新 UI（10 枚 96×96 本地 PNG 图标）；恢复原站直连多线路 HLS 视频（带 Referer 免嗅探秒播）并全面合入 JavDB v3 同款「JAV 聚合播放引擎」、长按磁链调用云盘播放（115/迅雷/PikPak/光鸭动态发现/123云盘）及「自定义搜索」配置联动。\",\"highlights\":[\"彻底重构为单文件本地优先闭合体（hiker://files/tiankong/JavMenu/main.js），零 GitHub 运行期依赖\",\"纯正则实站解析 javmenu.com：过滤占位图，原生直连多线路 data-m3u8 视频（#isVideo=true#）\",\"对齐 JavDB v3 热加载「JAV 聚合播放引擎」（10 源免升级同步）及内置 10 源兜底\",\"长按磁链 6 项云盘菜单：115 / 迅雷 / PikPak / 光鸭（动态发现磁力页面）/ 123云盘 / 复制磁链 + 中字/4K/高清筛选\",\"内置「自定义搜索」（显示名@@小程序名@@图片链接）增删改排序与 4 种展示样式，详情与搜索页联动\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javmenu/assets/v1/logo.png\"}]},\"apps/video/18av/channels.json\":{\"schema\":4,\"id\":\"18av\",\"name\":\"18AV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-13 18:55\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"18av\",\"name\":\"18AV\",\"version\":\"1.0.0\",\"build\":20004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/18av/18av_local_v100_b20004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":true,\"desc\":\"18AV 正式版 1.0.0，默认中文主站，支持视频、漫画、写真、小说、收藏与历史记录。\",\"highlights\":[\"默认使用中文主站，保留备用线路\",\"图集分批阅读与图片加载方式切换\",\"沿用测试版名称和本地目录，保留收藏与历史\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\",\"promotedFrom\":\"1.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"18av-test\",\"name\":\"18AV\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0-test.2\",\"build\":20003,\"displayVersion\":\"测试版 1.0.0-test.3 · 中文主站\",\"path\":\"apps/video/18av/18av_local_test_v1_0_0_test_3_b20003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"已晋级正式版 1.0.0，保留原测试入口供回退。\",\"highlights\":[\"默认切换至中文主站\",\"保留备用线路，刷新后仍可选主站\",\"旧收藏链接跟随当前线路\"],\"icon\":\"https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/18av/assets/icon.svg?v=10104\"}]},\"apps/video/xchina/channels.json\":{\"schema\":4,\"id\":\"xchina\",\"name\":\"小黄书\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-06 21:54\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xchina\",\"name\":\"小黄书\",\"version\":\"1.0.0\",\"build\":10006,\"displayVersion\":\"Stable 1.0.0 · Build 10006\",\"path\":\"apps/video/xchina/xchina_local_v100.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":true,\"desc\":\"小黄书 V1.0.0（Build 10006）正式版：基于零 Cloudflare 镜像 xchina01.com 从头重构的纯净本地小程序，支持极速 HLS 视频播放、高清套图与自拍（含配套短视频 MP4）、小说目录/正文阅读器与有声版 MP3、人气模特主页、68+ 实时官方分类与全站翻页搜索。\",\"highlights\":[\"彻底告别旧版补丁叠床与人机验证拦截，直连免 CF 镜像 xchina01.com，单文件本地闭包零 GitHub 运行期依赖\",\"视频极速起播：复用暖连接预解析 master.m3u8 -> index.m3u8 写入本地 cache_play.m3u8，显著缩短首帧等待时间\",\"套图与业余自拍全适配：支持 /photos/、/photos2/、/amateurs/ 等多目录路径与 Accept: image/* 请求头，按图集 ID 精准过滤广告并支持配套 MP4 短视频\",\"小说完整体验：支持书目封面与元数据、30 章分组目录、完整正文阅读器、有声版 MP3 收听、自动记忆阅读进度及上下章切换\",\"8 枚 96x96 本地 PNG 图标 + 琥珀金 UI + 全页面下拉翻页 + 收藏/关注/浏览历史本地持久化\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xchina/assets/v1/logo.png\",\"promotedFrom\":\"1.0.0-test.5\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xchina-test\",\"name\":\"小黄书\",\"version\":\"1.0.0-test.5\",\"build\":10005,\"displayVersion\":\"Test 1.0.0-test.5 · Build 10005\",\"path\":\"apps/video/xchina/xchina_local_test_v100_t5.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-06\",\"recommended\":false,\"desc\":\"小黄书 V1.0.0-test.5（Build 10005）：修复模特主页进入的老/高清套图（/photos2/ 等多目录路径）显示 0 张图问题，并按当前图集 ID 精准过滤底部相关推荐缩略图。\",\"highlights\":[\"支持 /photos/、/photos2/、/amateurs/ 等全部图床分目录路径，彻底修复模特主页套图「未解析到正文图片」问题\",\"按当前图集 ID 精准提取本套图实拍原图，避免混入页面底部相关推荐封面\",\"保留套图 Accept: image/* 请求头、配套短视频 MP4、小说完整章节+有声版 MP3、视频 HLS 本地 cache_play.m3u8 极速起播及我的页清晰排版\",\"仅发布测试版通道，等待真机验收\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xchina/assets/v1/logo.png\",\"baseVersion\":\"1.0.0-test.4\"}]},\"apps/video/shise/channels.json\":{\"schema\":4,\"id\":\"shise\",\"name\":\"视色\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"shise\",\"name\":\"视色\",\"version\":\"1.0.0\",\"build\":20002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/shise/shise_local_v100_b20002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/shise/assets/v1/logo.png\",\"desc\":\"参考小黄书 V1.0.0 架构全面重写：直连 shise.me / tw.shise.me，详情页直接解析 VideoPlayer 720p 无广告 HLS（本地 cache_play.m3u8 极速起播，彻底替代旧版失效 player.html 与 17 秒 69Lover 广告嗅探），支持 57+ 官方系列分类与自动跳转翻页、截屏 pics:// 预览、演员主页与关注收藏。\",\"highlights\":[\"彻底重写为单文件本地优先闭包（hiker://files/tiankong/视色/main.js），零 GitHub 运行期依赖\",\"小黄书同款极速无广告 HLS 起播：直接解析 master.m3u8 -> 本地 cache_play.m3u8，告别 17 秒广告与 webRule 嗅探\",\"修复 series-* 分类翻页重定向问题：自动识别并缓存规范分页前缀，所有分类/搜索/演员主页支持无限下拉翻页\",\"完整还原影片信息、编号/时长/日期、pics:// 截屏预览、出演演员主页与关注、收藏与历史记录\",\"内置 8 枚 96x96 本地 PNG 图标（玫瑰绯红主题），支持 shise.me / tw.shise.me 与双列/三列排版切换\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"shise-test\",\"name\":\"视色\",\"version\":\"1.0.0-test.1\",\"build\":20001,\"displayVersion\":\"测试版 1.0.0-test.1 · Build 20001 · 参考小黄书全面重写（零广告 HLS 直连）\",\"path\":\"apps/video/shise/shise_local_test_v100_t1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"参考小黄书 V1.0.0 架构全面重写：直连 shise.me / tw.shise.me，详情页直接解析 VideoPlayer 720p 无广告 HLS（本地 cache_play.m3u8 极速起播，彻底替代旧版失效 player.html 与 17 秒 69Lover 广告嗅探），支持 57+ 官方系列分类与自动跳转翻页、截屏 pics:// 预览、演员主页与关注收藏。\",\"highlights\":[\"彻底重写为单文件本地优先闭包（hiker://files/tiankong/视色/main.js），零 GitHub 运行期依赖\",\"小黄书同款极速无广告 HLS 起播：直接解析 master.m3u8 -> 本地 cache_play.m3u8，告别 17 秒广告与 webRule 嗅探\",\"修复 series-* 分类翻页重定向问题：自动识别并缓存规范分页前缀，所有分类/搜索/演员主页支持无限下拉翻页\",\"完整还原影片信息、编号/时长/日期、pics:// 截屏预览、出演演员主页与关注、收藏与历史记录\",\"内置 8 枚 96x96 本地 PNG 图标（玫瑰绯红主题），支持 shise.me / tw.shise.me 与双列/三列排版切换\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/shise/assets/v1/logo.png\"}]},\"apps/video/txvlog/channels.json\":{\"schema\":4,\"id\":\"txvlog\",\"name\":\"糖心Vlog\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"txvlog\",\"name\":\"糖心Vlog\",\"version\":\"1.0.1\",\"build\":10103,\"displayVersion\":\"正式版 1.0.1\",\"path\":\"apps/video/txvlog/txvlog_local_v101_b10103.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txvlog/assets/v1/logo.png\",\"desc\":\"保留现有界面，点击刷新播放地址，免费影片支持 HEVC 地址回退和播放器内多线路切换。待真机验证。\",\"highlights\":[\"沿用现有首页、详情、竖屏 Vlog 与剧集布局\",\"单线直连，多线优先所选线路，短剧免费集点击时取址\",\"仅使用服务端返回的可用地址，实际播放待真机验证\"],\"promotedFrom\":\"1.0.1-test.2\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"txvlog-test\",\"name\":\"糖心Vlog\",\"version\":\"1.0.1-test.2\",\"build\":10102,\"displayVersion\":\"测试版 1.0.1-test.2 · Build 10102\",\"path\":\"apps/video/txvlog/txvlog_local_test_v101_t2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"保留现有界面，点击刷新播放地址，免费影片支持 HEVC 地址回退和播放器内多线路切换。待真机验证。\",\"highlights\":[\"沿用现有首页、详情、竖屏 Vlog 与剧集布局\",\"单线直连，多线优先所选线路，短剧免费集点击时取址\",\"仅使用服务端返回的可用地址，实际播放待真机验证\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txvlog/assets/v1/logo.png\"}]},\"apps/video/missav/channels.json\":{\"schema\":4,\"id\":\"missav\",\"name\":\"MissAV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"missav\",\"name\":\"MissAV\",\"version\":\"2.0.0\",\"build\":20004,\"displayVersion\":\"正式版 2.0.0\",\"path\":\"apps/video/missav/missav_local_v200_b20004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/missav/assets/v110/logo.png\",\"desc\":\"仅测试版。默认主站切换为 missav.ai，新增完整演员收藏（收藏分页含影片/演员双视图、女优详情与长按收藏）、列表中文字幕/无码流出/无码/4K/VR醒目标签，以及播放默认最高画质（自动展开 master 清单最高分辨率）。\",\"highlights\":[\"默认直连主站 missav.ai（支持 missav.ai / missav.live / missav.ws / missav9.net 四线路切换）\",\"完整演员收藏功能：「收藏」页分影片/演员两栏展示，女优页与长按均支持一键收藏\",\"醒目标识中字/无码流出/无码/英字/4K/VR标签；默认最高画质优先（支持 master 清单自动解析）\"],\"promotedFrom\":\"2.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"missav-test\",\"name\":\"MissAV\",\"version\":\"2.0.0-test.3\",\"build\":20003,\"displayVersion\":\"测试版 2.0.0-test.3 · Build 20003\",\"path\":\"apps/video/missav/missav_local_test_v200_t3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"仅测试版。默认主站切换为 missav.ai，新增完整演员收藏（收藏分页含影片/演员双视图、女优详情与长按收藏）、列表中文字幕/无码流出/无码/4K/VR醒目标签，以及播放默认最高画质（自动展开 master 清单最高分辨率）。\",\"highlights\":[\"默认直连主站 missav.ai（支持 missav.ai / missav.live / missav.ws / missav9.net 四线路切换）\",\"完整演员收藏功能：「收藏」页分影片/演员两栏展示，女优页与长按均支持一键收藏\",\"醒目标识中字/无码流出/无码/英字/4K/VR标签；默认最高画质优先（支持 master 清单自动解析）\"]}]},\"apps/video/oneapp/channels.json\":{\"schema\":4,\"id\":\"oneapp\",\"name\":\"ONE一个\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"oneapp\",\"name\":\"ONE一个\",\"version\":\"1.0.0\",\"build\":10007,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/oneapp/oneapp_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/oneapp/assets/v1/logo.png\",\"desc\":\"参考「ONE一个·全能版」书源重构播放内核：移除点击播放前串行测活，主按钮与快捷选线 0ms 直连播放；补全电台 audio_download 与 #isMusic=true#；内置 Hiker 多线 {urls, names}、按需 batchFetch 测速优选、按需懒加载 hls.js 网页播放器及 300s 详情/合集缓存。\",\"highlights\":[\"0ms 极速直连起播：移除点击时的串行网络测活，直链优先支持原生预加载与秒开\",\"全协议多线路切线：内置 Hiker 多线连播 {urls, names} 与详情页快捷线路条，自动过滤 /encry/ 与失效域名\",\"补全电台音频与 HLS 隔离：支持 audio_download 与 #isMusic=true#，视频/电台/HLS 域名池互不串线\",\"升级网页播放器与按需测速：MP4/MP3 原生直放无阻塞，按需懒加载 hls.js + 12 秒超时自动切线，支持 batchFetch 并发测速优选\",\"300s 详情与专辑缓存：切换简介/评论或收藏刷新不再重复请求接口，保留全部 1.0.0-test.1~test.5 安全升级摘要\"],\"promotedFrom\":\"1.0.0-test.6\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"oneapp-test\",\"name\":\"ONE一个\",\"version\":\"1.0.0-test.6\",\"build\":10006,\"displayVersion\":\"测试版 1.0.0-test.6 · Build 10006 · 移植书源零阻塞直连 + 多线切线 + 电台音频\",\"path\":\"apps/video/oneapp/oneapp_local_test_v100_t6.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"recommended\":false,\"desc\":\"参考「ONE一个·全能版」书源重构播放内核：移除点击播放前串行测活，主按钮与快捷选线 0ms 直连播放；补全电台 audio_download 与 #isMusic=true#；内置 Hiker 多线 {urls, names}、按需 batchFetch 测速优选、按需懒加载 hls.js 网页播放器及 300s 详情/合集缓存。\",\"highlights\":[\"0ms 极速直连起播：移除点击时的串行网络测活，直链优先支持原生预加载与秒开\",\"全协议多线路切线：内置 Hiker 多线连播 {urls, names} 与详情页快捷线路条，自动过滤 /encry/ 与失效域名\",\"补全电台音频与 HLS 隔离：支持 audio_download 与 #isMusic=true#，视频/电台/HLS 域名池互不串线\",\"升级网页播放器与按需测速：MP4/MP3 原生直放无阻塞，按需懒加载 hls.js + 12 秒超时自动切线，支持 batchFetch 并发测速优选\",\"300s 详情与专辑缓存：切换简介/评论或收藏刷新不再重复请求接口，保留全部 1.0.0-test.1~test.5 安全升级摘要\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/oneapp/assets/v1/logo.png\"}]},\"apps/video/91hub/channels.json\":{\"schema\":4,\"id\":\"91hub\",\"name\":\"91Hub\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-07 21:24\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"91hub\",\"name\":\"91Hub\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"Stable 1.0.0 · Build 10003 · Tiankong 本地优先正式版\",\"path\":\"apps/video/91hub/91hub_local_v100.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"recommended\":true,\"desc\":\"经用户真机验收同意由 1.0.0-test.2 晋级正式版：直连 91hubw.com、AES-128-CBC 封面与吃瓜配图解密、Dean Edwards Packer 解包本地 HLS 极速播放、27 大分类/岛国AV/短视频/吃瓜爆料/三列竖封面小说阅读器与全站搜索。\",\"highlights\":[\"正式版 1.0.0 · Build 10003\",\"AES-128-CBC 封面与吃瓜配图高清解密\",\"本地 cache_play.m3u8 极速 HLS 起播\",\"27 大分类 + 岛国AV + 短视频 + 吃瓜 + 小说 + 全站搜索\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/91hub/assets/v1/logo.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"91hub-test\",\"name\":\"91Hub\",\"version\":\"1.0.0-test.2\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2 · Build 10002 · 修复小说封面列表与吃瓜标题\",\"path\":\"apps/video/91hub/91hub_local_test_v100_t2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"recommended\":false,\"desc\":\"修复全部小说/原创专区等分类列表为空问题并升级为三列竖封面卡片，修复吃瓜详情页标题显示原始 HTML 标签问题。\",\"highlights\":[\"直连 91hubw.com 零 Cloudflare 拦截\",\"AES-128-CBC 封面与吃瓜配图高清解密\",\"本地 cache_play.m3u8 极速 HLS 起播\",\"27 大分类 + 岛国AV + 短视频 + 吃瓜 + 小说 + 全站搜索\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/91hub/assets/v1/logo.png\"}]},\"apps/video/91short/channels.json\":{\"schema\":4,\"id\":\"91short\",\"name\":\"91短视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-07 22:12\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"91short\",\"name\":\"91短视频\",\"version\":\"1.0.0\",\"build\":10006,\"displayVersion\":\"Stable 1.0.0 · Build 10006 · 本地优先正式版\",\"path\":\"apps/video/91short/91short_local_v100.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"recommended\":true,\"desc\":\"经用户实机确认，1.0.0-test.5 晋级正式版；保留原业务功能和本地安装机制。\",\"highlights\":[\"正式版 1.0.0 · Build 10006\",\"双列圆形头像目录经用户确认正常\",\"保留其他已实现功能和本地优先架构\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/91short/assets/v1/logo.png\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"91short-test\",\"name\":\"91短视频\",\"version\":\"1.0.0-test.5\",\"build\":10005,\"displayVersion\":\"测试版 1.0.0-test.5 · Build 10005 · 双列头像目录\",\"path\":\"apps/video/91short/91short_local_test_v100_t5.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-07\",\"recommended\":false,\"desc\":\"Test.5 已由用户确认正常，作为正式版晋级基线与历史回退入口保留。\",\"highlights\":[\"双列圆形头像目录，移除目录中的作品海报\",\"同一容器多条记录解析与去重\",\"保留其他模块及本地安装方式\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/91short/assets/v1/logo.png\"}]},\"apps/video/tangxin/channels.json\":{\"schema\":4,\"id\":\"tangxin\",\"name\":\"糖心\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"tangxin\",\"name\":\"糖心\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/tangxin/tangxin_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txvlog/assets/v1/logo.png\",\"desc\":\"糖心 · 分类、标签和 UP 作品独立分页，重整作者识别与详情推荐，新增榜单和社区图文。需原版糖心VLOG 第34版，播放沿用原包。\",\"highlights\":[\"导入原版糖心VLOG 第34版，或将其 rule.json 放在 hiker://files/tiankong/糖心/\",\"分类、标签和 UP 作品独立打开，支持分组浏览和排序\",\"详情不再把当前用户当成 UP，展示分类标签与推荐作品\",\"新增糖女郎、榜单、短剧目录和社区图文入口\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"糖心\",\"path\":\"apps/video/tangxin/tangxin_local_test_v1_0_0_test_3_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txvlog/assets/v1/logo.png\",\"desc\":\"糖心 · 分类、标签和 UP 作品独立分页，重整作者识别与详情推荐，新增榜单和社区图文。需原版糖心VLOG 第34版，播放沿用原包。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tangxin-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0-test.2\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3 · 分类与详情\",\"recommended\":false,\"highlights\":[\"导入原版糖心VLOG 第34版，或将其 rule.json 放在 hiker://files/tiankong/糖心/\",\"分类、标签和 UP 作品独立打开，支持分组浏览和排序\",\"详情不再把当前用户当成 UP，展示分类标签与推荐作品\",\"新增糖女郎、榜单、短剧目录和社区图文入口\"]}]},\"apps/video/madouclub/channels.json\":{\"schema\":4,\"id\":\"madouclub\",\"name\":\"麻豆社\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"madouclub\",\"name\":\"麻豆社\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/madouclub/madouclub_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/118f63261e7d600a5ce0e35c6a9d938454c36917/apps/video/madouclub/assets/logo-10002.png\",\"desc\":\"麻豆社 · 更新当前作品播放解析，分离播放与收藏等操作，修正应用和导航图标。\",\"highlights\":[\"按当前作品加载播放清单，失败时保留网页入口\",\"播放独立成行，标题显示作品名\",\"补齐应用图标，收藏与稍后看改用星标和书签\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"麻豆社\",\"path\":\"apps/video/madouclub/madouclub_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-13\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/118f63261e7d600a5ce0e35c6a9d938454c36917/apps/video/madouclub/assets/logo-10002.png\",\"desc\":\"麻豆社 · 更新当前作品播放解析，分离播放与收藏等操作，修正应用和导航图标。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"madouclub-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0-test.1\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"按当前作品加载播放清单，失败时保留网页入口\",\"播放独立成行，标题显示作品名\",\"补齐应用图标，收藏与稍后看改用星标和书签\"]}]},\"apps/video/rouvod/channels.json\":{\"schema\":4,\"id\":\"rouvod\",\"name\":\"肉视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"rouvod\",\"name\":\"肉视频\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/rouvod/rouvod_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d1489833780e6d70803863c0f3009714e2deda2a/apps/video/rouvod/assets/logo.png\",\"desc\":\"首次主动确认年满 18 周岁后在本机记住，重新打开无需重复确认。可到设置重置。保留原有收藏、历史与稍后看。\",\"highlights\":[\"升级后首次确认一次，首页、详情与搜索共用本机状态\",\"设置中可单独重置年龄确认\",\"首次确认前不加载内容\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"肉视频\",\"path\":\"apps/video/rouvod/rouvod_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-15\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d1489833780e6d70803863c0f3009714e2deda2a/apps/video/rouvod/assets/logo.png\",\"desc\":\"首次主动确认年满 18 周岁后在本机记住，重新打开无需重复确认。可到设置重置。保留原有收藏、历史与稍后看。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"rouvod-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2 · 记住本机确认\",\"recommended\":false,\"highlights\":[\"升级后首次确认一次，首页、详情与搜索共用本机状态\",\"设置中可单独重置年龄确认\",\"首次确认前不加载内容\"]}]},\"apps/video/javday/channels.json\":{\"schema\":4,\"id\":\"javday\",\"name\":\"JAVDAY\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"javday\",\"name\":\"JAVDAY\",\"version\":\"1.0.0\",\"build\":10005,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/javday/javday_local_v100_b10005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d76be9312994ba2e4774090b1ca09dbb8629a7fe/apps/video/javday/assets/logo.png\",\"desc\":\"JAVDAY · 去除年龄验证提示，打开直进首页与搜索；完整保留原站分集标题、小数集号、番外与原生点播。\",\"highlights\":[\"彻底移除每次进入重复弹出的年龄验证页与 accept 门禁\",\"保留 1.0.0-test.1/2/3 摘要，支持无损覆盖升级\",\"保留原站分集标题和顺序，支持小数集及番外\"],\"promotedFrom\":\"1.0.0-test.4\"},{\"name\":\"JAVDAY\",\"path\":\"apps/video/javday/javday_local_test_v1_0_0_test_4_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-24\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d76be9312994ba2e4774090b1ca09dbb8629a7fe/apps/video/javday/assets/logo.png\",\"desc\":\"JAVDAY · 去除年龄验证提示，打开直进首页与搜索；完整保留原站分集标题、小数集号、番外与原生点播。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"javday-test\",\"version\":\"1.0.0-test.4\",\"baseVersion\":\"1.0.0-test.3\",\"build\":10004,\"displayVersion\":\"测试版 1.0.0-test.4\",\"recommended\":false,\"highlights\":[\"彻底移除每次进入重复弹出的年龄验证页与 accept 门禁\",\"保留 1.0.0-test.1/2/3 摘要，支持无损覆盖升级\",\"保留原站分集标题和顺序，支持小数集及番外\"]}]},\"apps/video/91sanji/channels.json\":{\"schema\":4,\"id\":\"91sanji\",\"name\":\"91三级片\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"91sanji\",\"name\":\"91三级片\",\"version\":\"1.0.0\",\"build\":10007,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/91sanji/91sanji_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/f7e99c7c942ee1aeb854ea7e2bb60be52295c400/apps/video/91sanji/assets/logo.png\",\"desc\":\"91三级片 · 修复全部封面、演员头像与播放地址因 CDN 域名轮换（xafakw.cn / bustvg.cn）导致的失效问题，并支持动态 x-cdn-auth 请求头。\",\"highlights\":[\"修复封面与演员头像域名轮换（pic.xafakw.cn 等），继续沿用 crypto-image-protocol.js AES 解密\",\"修复单片/剧集 HLS 播放域名轮换（yd-vwbr-long.bustvg.cn 等）并动态注入 x-cdn-auth 请求头\",\"保留 1.0.0-test.1~5 摘要，支持无损覆盖升级与全部本地收藏/关注/历史\"],\"promotedFrom\":\"1.0.0-test.6\"},{\"name\":\"91三级片\",\"path\":\"apps/video/91sanji/91sanji_local_test_v1_0_0_test_6_b10006.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-24\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/f7e99c7c942ee1aeb854ea7e2bb60be52295c400/apps/video/91sanji/assets/logo.png\",\"desc\":\"91三级片 · 修复全部封面、演员头像与播放地址因 CDN 域名轮换（xafakw.cn / bustvg.cn）导致的失效问题，并支持动态 x-cdn-auth 请求头。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"91sanji-test\",\"version\":\"1.0.0-test.6\",\"baseVersion\":\"1.0.0\",\"build\":10006,\"displayVersion\":\"测试版 1.0.0-test.6\",\"recommended\":false,\"highlights\":[\"修复封面与演员头像域名轮换（pic.xafakw.cn 等），继续沿用 crypto-image-protocol.js AES 解密\",\"修复单片/剧集 HLS 播放域名轮换（yd-vwbr-long.bustvg.cn 等）并动态注入 x-cdn-auth 请求头\",\"保留 1.0.0-test.1~5 摘要，支持无损覆盖升级与全部本地收藏/关注/历史\"]}]},\"apps/video/91shex/channels.json\":{\"schema\":4,\"id\":\"91shex\",\"name\":\"91社\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"91shex\",\"name\":\"91社\",\"version\":\"1.0.0\",\"build\":10005,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/91shex/91shex_local_v100_b10005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/f9157a525a077c3e7fe51772c36c73963a8f7fd1/apps/video/91shex/assets/logo.png\",\"desc\":\"91社 · 移除年龄验证弹窗，修复 HLS/封面域名轮换导致的无法播放与封面缺失，保留全部图文动态、专题、短剧选集与原生点播。\",\"highlights\":[\"彻底移除每次进入重复弹出的年龄验证页与播放门禁\",\"修复 HLS 播放域名轮换（yd-bmke-hls.bustvg.cn 等）并动态注入 x-cdn-auth 请求头\",\"修复加密封面域名轮换（pic.xafakw.cn 等），继续沿用 crypto-worker.js 解密规则\",\"保留 1.0.0-test.1/2/3 摘要，支持无损覆盖升级与本地收藏/关注/历史\"],\"promotedFrom\":\"1.0.0-test.4\"},{\"name\":\"91社\",\"path\":\"apps/video/91shex/91shex_local_test_v1_0_0_test_4_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-24\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/f9157a525a077c3e7fe51772c36c73963a8f7fd1/apps/video/91shex/assets/logo.png\",\"desc\":\"91社 · 移除年龄验证弹窗，修复 HLS/封面域名轮换导致的无法播放与封面缺失，保留全部图文动态、专题、短剧选集与原生点播。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"91shex-test\",\"version\":\"1.0.0-test.4\",\"baseVersion\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"测试版 1.0.0-test.4\",\"recommended\":false,\"highlights\":[\"彻底移除每次进入重复弹出的年龄验证页与播放门禁\",\"修复 HLS 播放域名轮换（yd-bmke-hls.bustvg.cn 等）并动态注入 x-cdn-auth 请求头\",\"修复加密封面域名轮换（pic.xafakw.cn 等），继续沿用 crypto-worker.js 解密规则\",\"保留 1.0.0-test.1/2/3 摘要，支持无损覆盖升级与本地收藏/关注/历史\"]}]},\"apps/video/123av/channels.json\":{\"schema\":4,\"id\":\"123av\",\"name\":\"123AV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"123av\",\"name\":\"123AV\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/123av/123av_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/123av/assets/logo.png\",\"desc\":\"123AV · 仅限成年人。点播直接获取视频流，首页独立导航，影片及演员分开收藏。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复点击播放显示封面，改用原生 HLS 播放\",\"新片、热门等主导航只在首页显示，分类保留本页筛选\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"123AV\",\"path\":\"apps/video/123av/123av_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/123av/assets/logo.png\",\"desc\":\"123AV · 仅限成年人。点播直接获取视频流，首页独立导航，影片及演员分开收藏。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"123av-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复点击播放显示封面，改用原生 HLS 播放\",\"新片、热门等主导航只在首页显示，分类保留本页筛选\"]}]},\"apps/video/taiav/channels.json\":{\"schema\":4,\"id\":\"taiav\",\"name\":\"TaiAV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"taiav\",\"name\":\"TaiAV\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/taiav/taiav_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/taiav/assets/logo.png\",\"desc\":\"TaiAV · 仅限成年人。分区精选、周月年榜、标签订阅、短剧选集和本地收藏。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"按原站分区，支持搜索、热门排行和随机换片\",\"分类原页切换，影片和标签独立收藏\",\"单片与剧集按需获取 HLS 地址\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"TaiAV\",\"path\":\"apps/video/taiav/taiav_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/taiav/assets/logo.png\",\"desc\":\"TaiAV · 仅限成年人。分区精选、周月年榜、标签订阅、短剧选集和本地收藏。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"taiav-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"按原站分区，支持搜索、热门排行和随机换片\",\"分类原页切换，影片和标签独立收藏\",\"单片与剧集按需获取 HLS 地址\"]}]},\"apps/video/tayu/channels.json\":{\"schema\":4,\"id\":\"tayu\",\"name\":\"她欲\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"tayu\",\"name\":\"她欲\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/tayu/tayu_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tayu/assets/logo.png\",\"desc\":\"她欲 · 仅限成年人。修复视频、合集、主题、演员和指南图片，分类增加原站分组与 AV 标签入口。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复部分封面、头像和文章插图空白，压缩正文多余空行\",\"分类新增选片、内容主题和情景剧情，支持展开与原页返回\",\"保留完整标签分页、收藏、订阅和历史\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"她欲\",\"path\":\"apps/video/tayu/tayu_local_v100_test2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tayu/assets/logo.png\",\"desc\":\"她欲 · 仅限成年人。修复视频、合集、主题、演员和指南图片，分类增加原站分组与 AV 标签入口。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"tayu-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复部分封面、头像和文章插图空白，压缩正文多余空行\",\"分类新增选片、内容主题和情景剧情，支持展开与原页返回\",\"保留完整标签分页、收藏、订阅和历史\"]}]},\"apps/video/mrds/channels.json\":{\"schema\":4,\"id\":\"mrds\",\"name\":\"每日大赛\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"mrds\",\"name\":\"每日大赛\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/mrds/mrds_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/19788009ddb864e1b39876a6002657069462029a/apps/video/mrds/assets/logo.png\",\"desc\":\"每日大赛 · 仅限成年人。分类、搜索、图文、原生视频与评论，支持楼中楼、收藏和阅读历史。\",\"highlights\":[\"按站点菜单加载分类，支持中文搜索和原页切换\",\"正文图片与全屏图集，点击视频时刷新播放地址\",\"原生评论与楼中楼按页展示，阅读和搜索记录可暂停\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"每日大赛\",\"path\":\"apps/video/mrds/mrds_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-17\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/19788009ddb864e1b39876a6002657069462029a/apps/video/mrds/assets/logo.png\",\"desc\":\"每日大赛 · 仅限成年人。分类、搜索、图文、原生视频与评论，支持楼中楼、收藏和阅读历史。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"mrds-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"按站点菜单加载分类，支持中文搜索和原页切换\",\"正文图片与全屏图集，点击视频时刷新播放地址\",\"原生评论与楼中楼按页展示，阅读和搜索记录可暂停\"]}]},\"apps/video/getav/channels.json\":{\"schema\":4,\"id\":\"getav\",\"name\":\"GetAV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"getav\",\"name\":\"GetAV\",\"version\":\"1.0.0\",\"build\":10007,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/getav/getav_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/getav/assets/logo.png\",\"desc\":\"GetAV · 21+。中文片库、标签封面和本地收藏，优先最高可识别画质。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"读取主清单各档画质并保留音轨，新增画质与字幕检测\",\"加载动态字幕轨，支持本地字幕缓存\",\"读取异步评论列表，原站兼容性待真机验证\"],\"promotedFrom\":\"1.0.0-test.6\"},{\"name\":\"GetAV\",\"path\":\"apps/video/getav/getav_local_v100_test5.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/getav/assets/logo.png\",\"desc\":\"GetAV · 21+。中文片库、标签封面和本地收藏，优先最高可识别画质。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"getav-test\",\"version\":\"1.0.0-test.6\",\"baseVersion\":\"1.0.0\",\"build\":10006,\"displayVersion\":\"测试版 1.0.0-test.6\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"读取主清单各档画质并保留音轨，新增画质与字幕检测\",\"加载动态字幕轨，支持本地字幕缓存\",\"读取异步评论列表，原站兼容性待真机验证\"]}]},\"apps/cloud/pikpak/channels.json\":{\"schema\":4,\"id\":\"pikpak\",\"name\":\"PikPak\",\"versionPolicy\":\"test-first-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"targetVersion\":\"1.0.0\",\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pikpak\",\"name\":\"PikPak\",\"version\":\"1.0.0\",\"build\":2026122303,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/cloud/pikpak/pikpak_local_v100_b2026122303.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/cloud/pikpak/assets/v1/logo.png\",\"desc\":\"修复官方网页已登录但校验不通过的问题：补齐明文 deviceid 提取、PikPak 域名与 api-drive 验证码隔离、captcha_required/过期令牌自动自愈与脱敏诊断，支持从 1.0.0-test.1 平滑升级。\",\"highlights\":[\"修复明文 localStorage deviceid/ _deviceid 提取，防止校验时 DeviceID 不一致\",\"严格过滤 mypikpak.com/.net 请求，仅从 api-drive 捕获 X-Captcha-Token（避免 signin 验证码与第三方 Token 污染）\",\"verifyWebAccess 支持 captcha_required/captcha_invalid 自动重签与过期 access_token 自动 refresh 自愈\",\"WebView 桥接优先 fy_bridge_app 并显式绑定 rule=PikPak，新增「已登录完成 · 立即校验并接入」与失败「重试校验」按钮\",\"新增无 Token 泄露的脱敏校验诊断信息，保留 100% 播放与 fxlj 磁力联动契约\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"pikpak-test\",\"name\":\"PikPak\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0-test.1\",\"targetVersion\":\"1.0.0\",\"build\":2026122302,\"displayVersion\":\"Test 1.0.0-test.2 · Build 2026122302\",\"path\":\"apps/cloud/pikpak/pikpak_local_test_v100_t2.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-23\",\"recommended\":false,\"desc\":\"修复官方网页已登录但校验不通过的问题：补齐明文 deviceid 提取、PikPak 域名与 api-drive 验证码隔离、captcha_required/过期令牌自动自愈与脱敏诊断，支持从 1.0.0-test.1 平滑升级。\",\"highlights\":[\"修复明文 localStorage deviceid/ _deviceid 提取，防止校验时 DeviceID 不一致\",\"严格过滤 mypikpak.com/.net 请求，仅从 api-drive 捕获 X-Captcha-Token（避免 signin 验证码与第三方 Token 污染）\",\"verifyWebAccess 支持 captcha_required/captcha_invalid 自动重签与过期 access_token 自动 refresh 自愈\",\"WebView 桥接优先 fy_bridge_app 并显式绑定 rule=PikPak，新增「已登录完成 · 立即校验并接入」与失败「重试校验」按钮\",\"新增无 Token 泄露的脱敏校验诊断信息，保留 100% 播放与 fxlj 磁力联动契约\"]}]},\"apps/cloud/pan115/channels.json\":{\"schema\":1,\"id\":\"pan115\",\"name\":\"115.简\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"ruleVersion\":2026122303,\"release\":\"apps/cloud/pan115/releases/2.0.0-test.3/release.json\",\"installer\":\"apps/cloud/pan115/releases/1.2.0/installer.js\",\"status\":\"active-test-pending-device-validation\",\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pan115\",\"name\":\"115.简\",\"version\":\"2.0.0\",\"build\":2026122304,\"displayVersion\":\"正式版 2.0.0\",\"path\":\"apps/cloud/pan115/pan115_local_v200_b2026122304.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/cloud/pan115/assets/v1/logo.png\",\"desc\":\"修复磁链离线调用报 decode fail!（lixianssp 强制 115Browser UA，离线页与操作切回 baseClient），增强 10008 去重、秒离等待与单条错误透出，支持从 2.0.0-test.1/test.2 平滑升级。\",\"highlights\":[\"addOfflineTaskURIs() 固定携带 115Browser/27.0.5.7 UA，修复 lixianssp 返回非 JSON decode fail!\",\"offline() / offlineResult() 及离线中心操作统一改用 baseClient()，避免被 Chrome UA 触发解密失败\",\"新增 10008 已存在任务深翻去重、秒离 1.2s 自动复查与单条 result[0].state===false 错误透出\",\"完成但无主视频时显式提示打开结果目录，避免空白区域\",\"保留 2.0.0-test.1 与 2.0.0-test.2 摘要，支持无损本地升级与全部磁链/播放契约\"],\"promotedFrom\":\"2.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版（本地优先重构）\",\"name\":\"115.简\",\"version\":\"2.0.0-test.3\",\"build\":2026122303,\"ruleVersion\":2026122303,\"path\":\"apps/cloud/pan115/pan115_local_test_v200_t3.txt\",\"release\":\"apps/cloud/pan115/releases/2.0.0-test.3/release.json\",\"mode\":\"local\",\"recommended\":false,\"status\":\"active-test-pending-device-validation\",\"updatedAt\":\"2026-12-23\",\"desc\":\"修复磁链离线调用报 decode fail!（lixianssp 强制 115Browser UA，离线页与操作切回 baseClient），增强 10008 去重、秒离等待与单条错误透出，支持从 2.0.0-test.1/test.2 平滑升级。\",\"highlights\":[\"addOfflineTaskURIs() 固定携带 115Browser/27.0.5.7 UA，修复 lixianssp 返回非 JSON decode fail!\",\"offline() / offlineResult() 及离线中心操作统一改用 baseClient()，避免被 Chrome UA 触发解密失败\",\"新增 10008 已存在任务深翻去重、秒离 1.2s 自动复查与单条 result[0].state===false 错误透出\",\"完成但无主视频时显式提示打开结果目录，避免空白区域\",\"保留 2.0.0-test.1 与 2.0.0-test.2 摘要，支持无损本地升级与全部磁链/播放契约\"]},{\"channel\":\"candidate\",\"label\":\"历史候选版\",\"name\":\"115.简·候选\",\"version\":\"1.1.0-rc1\",\"build\":2026092110,\"ruleVersion\":2026092110,\"release\":\"apps/cloud/pan115/releases/1.1.0-rc1/release.json\",\"installer\":\"apps/cloud/pan115/releases/1.1.0-rc1/installer.js\",\"recommended\":false,\"status\":\"promoted-to-stable\",\"desc\":\"历史候选基线。\"}]},\"apps/video/jiuse/channels.json\":{\"schema\":4,\"id\":\"jiuse\",\"name\":\"九色\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"jiuse\",\"name\":\"九色\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/jiuse/jiuse_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/b469aa199a407e025394070819a99582c86f0524/apps/video/jiuse/assets/logo.png\",\"desc\":\"九色 · 18+。三频道、标签搜索与本地收藏，部分播放源受原站限制。\",\"highlights\":[\"九色、蝌蚪、精品和标签索引\",\"本地收藏，浏览与搜索记录默认关闭\",\"部分源仅返回短片段，手机播放待验\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"九色\",\"path\":\"apps/video/jiuse/jiuse_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-23\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/b469aa199a407e025394070819a99582c86f0524/apps/video/jiuse/assets/logo.png\",\"desc\":\"九色 · 18+。三频道、标签搜索与本地收藏，部分播放源受原站限制。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"jiuse-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"九色、蝌蚪、精品和标签索引\",\"本地收藏，浏览与搜索记录默认关闭\",\"部分源仅返回短片段，手机播放待验\"]}]},\"apps/aggregate/sehuatang/channels.json\":{\"schema\":4,\"id\":\"sehuatang\",\"name\":\"色花堂\",\"versionPolicy\":\"test-first-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"targetVersion\":\"1.0.0\",\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"sehuatang\",\"name\":\"色花堂\",\"version\":\"1.0.0\",\"build\":2026122304,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/aggregate/sehuatang/sehuatang_local_v100_b2026122304.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/aggregate/sehuatang/assets/v1/logo.png\",\"desc\":\"首页 UI 精细优化：单行 5 枚紧凑快捷图标、修正搜索框占位与按钮文案、横向滑动导读与分区标签、首屏直显论坛分区与双列子版块。\",\"highlights\":[\"修复 icon_small_5 导致图标巨大换行为 3+2 的问题，改用标准单行 icon_5\",\"修复搜索框与自定义域名输入框 title/desc 写反的问题\",\"导读与 7 大分区切换改为横向单行 scroll_button，修复选中态 textColor 高亮\",\"紧凑化首页层次，今日发帖数以 (+N) 内嵌于子版块标题，首屏直显版块网格\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"sehuatang-test\",\"name\":\"色花堂\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0-test.2\",\"targetVersion\":\"1.0.0\",\"build\":2026122303,\"displayVersion\":\"Test 1.0.0-test.3 · Build 2026122303\",\"path\":\"apps/aggregate/sehuatang/sehuatang_local_test_v100_t3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-23\",\"recommended\":false,\"desc\":\"首页 UI 精细优化：单行 5 枚紧凑快捷图标、修正搜索框占位与按钮文案、横向滑动导读与分区标签、首屏直显论坛分区与双列子版块。\",\"highlights\":[\"修复 icon_small_5 导致图标巨大换行为 3+2 的问题，改用标准单行 icon_5\",\"修复搜索框与自定义域名输入框 title/desc 写反的问题\",\"导读与 7 大分区切换改为横向单行 scroll_button，修复选中态 textColor 高亮\",\"紧凑化首页层次，今日发帖数以 (+N) 内嵌于子版块标题，首屏直显版块网格\"],\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/aggregate/sehuatang/assets/v1/logo.png\"}]},\"apps/video/kanav/channels.json\":{\"schema\":4,\"id\":\"kanav\",\"name\":\"KanAV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"kanav\",\"name\":\"KanAV\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/kanav/kanav_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/kanav/assets/logo.png\",\"desc\":\"KanAV · 18+。原生分类、热榜、标签筛选、搜索与本地收藏。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"分类、热榜与标签检索\",\"本地收藏和可选历史记录\",\"手机播放和拖动待验\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"KanAV\",\"path\":\"apps/video/kanav/kanav_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/kanav/assets/logo.png\",\"desc\":\"KanAV · 18+。原生分类、热榜、标签筛选、搜索与本地收藏。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"kanav-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"分类、热榜与标签检索\",\"本地收藏和可选历史记录\",\"手机播放和拖动待验\"]}]},\"apps/video/xhongyan/channels.json\":{\"schema\":4,\"id\":\"xhongyan\",\"name\":\"X红颜\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xhongyan\",\"name\":\"X红颜\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xhongyan/xhongyan_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xhongyan/assets/logo.png\",\"desc\":\"X红颜 · 18+。胭脂绯红 Local-First 新开发版，支持精品推荐/最新/精选/原档/OnlyFans/网黄/品牌、分类三排序、470+ 标签广场、全站搜索、按需评论、预览图集与实时签名 MP4 直链起播。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"纯本地 Local-First 单文件架构，无广告解析、无年龄验证拦截\",\"支持首页双分区、最新、精选、四大分类与最新/最热/高分三排序\",\"实时解析 player_data 时效签名 MP4 直链（自动兼容加密解码与 CDN 302 跳转）\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"X红颜\",\"path\":\"apps/video/xhongyan/xhongyan_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xhongyan/assets/logo.png\",\"desc\":\"X红颜 · 18+。胭脂绯红 Local-First 新开发版，支持精品推荐/最新/精选/原档/OnlyFans/网黄/品牌、分类三排序、470+ 标签广场、全站搜索、按需评论、预览图集与实时签名 MP4 直链起播。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xhongyan-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0-test.1\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"纯本地 Local-First 单文件架构，无广告解析、无年龄验证拦截\",\"支持首页双分区、最新、精选、四大分类与最新/最热/高分三排序\",\"实时解析 player_data 时效签名 MP4 直链（自动兼容加密解码与 CDN 302 跳转）\"]}]},\"apps/aggregate/rxing/channels.json\":{\"schema\":4,\"id\":\"rxing\",\"name\":\"R星精选\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"rxing\",\"name\":\"R星精选\",\"version\":\"1.0.0\",\"build\":10006,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/aggregate/rxing/rxing_local_v100_b10006.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/aggregate/rxing/assets/logo.png\",\"desc\":\"R星精选 · 18+。修复视频/漫画/小说「查看更多」、演员主页与搜索二级页无法下拉翻页的问题（自动注入 page=fypage），并为视频专题新增排序切换。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复视频/漫画/小说专题查看更多、每天更新、演员主页与聚合搜索无法翻页的问题（补齐 page=fypage）\",\"视频专题查看更多新增「最新 / 最多浏览 / 最多收藏」排序切换，翻页只追加卡片不重复顶栏\",\"保留原版玫瑰粉 UI、23 枚本地高清图标、简介修复、视频详情与收藏、抖阴短视频默认直播\"],\"promotedFrom\":\"1.0.0-test.5\"},{\"name\":\"R星精选\",\"path\":\"apps/aggregate/rxing/rxing_local_test_v1_0_0_test_4_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/aggregate/rxing/assets/logo.png\",\"desc\":\"R星精选 · 18+。修复视频/漫画/小说「查看更多」、演员主页与搜索二级页无法下拉翻页的问题（自动注入 page=fypage），并为视频专题新增排序切换。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"rxing-test\",\"version\":\"1.0.0-test.5\",\"baseVersion\":\"1.0.0-test.3\",\"build\":10005,\"displayVersion\":\"测试版 1.0.0-test.5\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复视频/漫画/小说专题查看更多、每天更新、演员主页与聚合搜索无法翻页的问题（补齐 page=fypage）\",\"视频专题查看更多新增「最新 / 最多浏览 / 最多收藏」排序切换，翻页只追加卡片不重复顶栏\",\"保留原版玫瑰粉 UI、23 枚本地高清图标、简介修复、视频详情与收藏、抖阴短视频默认直播\"]}]},\"apps/video/sehu/channels.json\":{\"schema\":4,\"id\":\"sehu\",\"name\":\"色虎视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"sehu\",\"name\":\"色虎视频\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/sehu/sehu_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/7f3c17fbbed7c4857581a5cd4cdd3293e226d207/apps/video/sehu/assets/logo.png\",\"desc\":\"色虎视频 · 18+。修复首页分类与详情页工具图标不显示、改用原生 Java BitSet 极速 XOR 解密大体积封面（提速并修复大图加载失败）、补齐 search 路由修复详情页标签点击无反应。\",\"highlights\":[\"修复首页分类与详情页收藏/想看/复制/网页图标不显示（改为 file:// 本地 PNG 缓存）\",\"改用原生 Java BitSet.xor 极速解密封面，消除 JS 逐字节循环瓶颈，修复大体积 PNG 视频/专题封面超时失败\",\"补齐 rule.pages 中的 search 路由，修复二级详情页标签点击与全站搜索跳转无反应\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"色虎视频\",\"path\":\"apps/video/sehu/sehu_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-25\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/7f3c17fbbed7c4857581a5cd4cdd3293e226d207/apps/video/sehu/assets/logo.png\",\"desc\":\"色虎视频 · 18+。修复首页分类与详情页工具图标不显示、改用原生 Java BitSet 极速 XOR 解密大体积封面（提速并修复大图加载失败）、补齐 search 路由修复详情页标签点击无反应。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"sehu-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0-test.2\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"修复首页分类与详情页收藏/想看/复制/网页图标不显示（改为 file:// 本地 PNG 缓存）\",\"改用原生 Java BitSet.xor 极速解密封面，消除 JS 逐字节循环瓶颈，修复大体积 PNG 视频/专题封面超时失败\",\"补齐 rule.pages 中的 search 路由，修复二级详情页标签点击与全站搜索跳转无反应\"]}]},\"apps/video/txcy/channels.json\":{\"schema\":4,\"id\":\"txcy\",\"name\":\"溏心次元\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"txcy\",\"name\":\"溏心次元\",\"version\":\"1.0.0\",\"build\":20005,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/txcy/txcy_local_v100_b20005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txcy/assets/logo.png\",\"desc\":\"溏心次元 · 18+。升级为原站 89 项封面分类墙、大分类下二级子分类栏（子分类间保持可见）、详情页可点击标签/频道/演员与简介、想看列表与纯净 UI。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"分类页改为 3 列封面分类墙（89 个原站系列/片商封面 + 本地筛选 + 主频道快捷栏）\",\"所有大分类下解析并缓存二级小分类栏，切换子分类后保持同级栏可见\",\"详情页新增可点击 #标签（进入标签页 + 一键全站搜索）、所属频道、参演演员、简介与 4 键图标工具栏（收藏/想看/复制/原网页）\"],\"promotedFrom\":\"1.0.0-test.4\"},{\"name\":\"溏心次元\",\"path\":\"apps/video/txcy/txcy_local_v100_test3.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/txcy/assets/logo.png\",\"desc\":\"溏心次元 · 18+。升级为原站 89 项封面分类墙、大分类下二级子分类栏（子分类间保持可见）、详情页可点击标签/频道/演员与简介、想看列表与纯净 UI。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"txcy-test\",\"version\":\"1.0.0-test.4\",\"baseVersion\":\"1.0.0\",\"build\":20004,\"displayVersion\":\"测试版 1.0.0-test.4\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"分类页改为 3 列封面分类墙（89 个原站系列/片商封面 + 本地筛选 + 主频道快捷栏）\",\"所有大分类下解析并缓存二级小分类栏，切换子分类后保持同级栏可见\",\"详情页新增可点击 #标签（进入标签页 + 一键全站搜索）、所属频道、参演演员、简介与 4 键图标工具栏（收藏/想看/复制/原网页）\"]}]},\"apps/video/motv/channels.json\":{\"schema\":4,\"id\":\"motv\",\"name\":\"MOTV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"motv\",\"name\":\"MOTV\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/motv/motv_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/motv/assets/logo.png\",\"desc\":\"MOTV · 全中文字幕影院。黑金精致 UI，支持首页原站 10 大分区、300+ 安全多维标签筛选、关键词搜索、剧集选集、AES-128 HLS 直连播放与内置中文字幕，诚实标识会员专享并支持可选 Cookie 配置。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"黑金质感 UI，完整呈现原站 10 大分区（日本HD、欧美HD、日本有码、日本无码、国产原创、欧美风情、动画、OnlyFans、同性影集、AI剧集）\",\"支持 10 维度安全标签筛选（默认 337 个标签，内置本地搜索过滤）与按最新/最热/评分三档排序分页\",\"免费影片直连 wbm3u8 HLS 高清流并自动挂载内置简体中文字幕，多集剧集支持选集切换\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"MOTV\",\"path\":\"apps/video/motv/motv_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/motv/assets/logo.png\",\"desc\":\"MOTV · 全中文字幕影院。黑金精致 UI，支持首页原站 10 大分区、300+ 安全多维标签筛选、关键词搜索、剧集选集、AES-128 HLS 直连播放与内置中文字幕，诚实标识会员专享并支持可选 Cookie 配置。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"motv-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"黑金质感 UI，完整呈现原站 10 大分区（日本HD、欧美HD、日本有码、日本无码、国产原创、欧美风情、动画、OnlyFans、同性影集、AI剧集）\",\"支持 10 维度安全标签筛选（默认 337 个标签，内置本地搜索过滤）与按最新/最热/评分三档排序分页\",\"免费影片直连 wbm3u8 HLS 高清流并自动挂载内置简体中文字幕，多集剧集支持选集切换\"]}]},\"apps/video/kissjav/channels.json\":{\"schema\":4,\"id\":\"kissjav\",\"name\":\"KissJAV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"kissjav\",\"name\":\"KissJAV\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/kissjav/kissjav_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/kissjav/assets/logo.png\",\"desc\":\"KissJAV · 亚洲高清影院。修复二级详情页参数读取遮蔽、$.require 路径错误、韩/日文 URL 路径百分号编码直连 200 OK 与卡片 img 字段对齐。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复 local getParam 遮蔽海阔宿主全局 getParam() 导致二级详情页无法读取 id/slug 的问题\",\"修复 $.require(\\\"hiker://page/ruleRepoCore\\\") → $.require(\\\"ruleRepoCore\\\")，恢复播放/收藏/想看/设置动作\",\"新增 encodeUrlPath() 对韩/日文路径段百分号编码并精简详情路由为 {id, slug}，Android OkHttp 直连 200 OK（零 301 跳转）\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"KissJAV\",\"path\":\"apps/video/kissjav/kissjav_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/kissjav/assets/logo.png\",\"desc\":\"KissJAV · 亚洲高清影院。修复二级详情页参数读取遮蔽、$.require 路径错误、韩/日文 URL 路径百分号编码直连 200 OK 与卡片 img 字段对齐。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"kissjav-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复 local getParam 遮蔽海阔宿主全局 getParam() 导致二级详情页无法读取 id/slug 的问题\",\"修复 $.require(\\\"hiker://page/ruleRepoCore\\\") → $.require(\\\"ruleRepoCore\\\")，恢复播放/收藏/想看/设置动作\",\"新增 encodeUrlPath() 对韩/日文路径段百分号编码并精简详情路由为 {id, slug}，Android OkHttp 直连 200 OK（零 301 跳转）\"]}]},\"apps/video/cospie/channels.json\":{\"schema\":4,\"id\":\"cospie\",\"name\":\"Cospie\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"cospie\",\"name\":\"Cospie\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/cospie/cospie_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/cospie/assets/logo.png\",\"desc\":\"Cospie · 高画质 Cosplay 合集。莓粉主题 UI，自动携带 age_ok=1 年龄确认 Cookie，支持 14 个精选分类、160+ 分类与热门 Coser 目录、关键词/ID 直达搜索、相关推荐与内置 video:// 嗅探播放（附 web:// 过验证入口）。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"延续原站莓粉主题 #B6228B / #F51772 / #FFF1F5，内置 12 枚本地 PNG 图标并磁盘缓存为 file:// URI\",\"支持 14 个精选分类、4 档排序、162 个分类 / 30 个标签 / 30 位热门 Coser 全目录与本地筛选\",\"支持关键词与视频 ID 直达搜索、/api/related 相关推荐、收藏/想看/历史与双列/三列布局切换\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"Cospie\",\"path\":\"apps/video/cospie/cospie_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/cospie/assets/logo.png\",\"desc\":\"Cospie · 高画质 Cosplay 合集。莓粉主题 UI，自动携带 age_ok=1 年龄确认 Cookie，支持 14 个精选分类、160+ 分类与热门 Coser 目录、关键词/ID 直达搜索、相关推荐与内置 video:// 嗅探播放（附 web:// 过验证入口）。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"cospie-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"延续原站莓粉主题 #B6228B / #F51772 / #FFF1F5，内置 12 枚本地 PNG 图标并磁盘缓存为 file:// URI\",\"支持 14 个精选分类、4 档排序、162 个分类 / 30 个标签 / 30 位热门 Coser 全目录与本地筛选\",\"支持关键词与视频 ID 直达搜索、/api/related 相关推荐、收藏/想看/历史与双列/三列布局切换\"]}]},\"apps/video/guru/channels.json\":{\"schema\":4,\"id\":\"guru\",\"name\":\"Guru\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"guru\",\"name\":\"Guru\",\"version\":\"1.0.0\",\"build\":10005,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/guru/guru_local_v100_b10005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/guru/assets/logo.png\",\"desc\":\"Guru · 汉化高清影院（jav.guru）。优化全线路播放：自动直连最高画质（零弹窗选画质/选线路），STREAM SB 1080p 优先，新增 VI（vidara 1080p）、JK（maxstream 720p）、VO（VOE 2026 解码保留音轨）直连 HLS，并修复 LU 内联 Chrome UA。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"自动播放改为直接返回单条带内联请求头的直连播放地址（url;{Referer@&&Origin@&&User-Agent@}#isVideo=true#），不再弹出手动选线路/选画质对话框\",\"自动解析 master.m3u8 并选择最高 RESOLUTION/BANDWIDTH 分辨率（SB/VI 直连 1080p），检测到独立 TYPE=AUDIO 音轨时保留 master 避免无声\",\"调整为 STREAM SB 优先，并补齐 STREAM VI（vidara.to POST /api/stream 1080p）、STREAM JK（maxstream.org 720p）、STREAM VO（VOE 2026 JSON 解码）与 STREAM LU（720p 内联 UA）全部 5 条直连线路\"],\"promotedFrom\":\"1.0.0-test.4\"},{\"name\":\"Guru\",\"path\":\"apps/video/guru/guru_local_test_v1_0_0_test_3_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/guru/assets/logo.png\",\"desc\":\"Guru · 汉化高清影院（jav.guru）。优化全线路播放：自动直连最高画质（零弹窗选画质/选线路），STREAM SB 1080p 优先，新增 VI（vidara 1080p）、JK（maxstream 720p）、VO（VOE 2026 解码保留音轨）直连 HLS，并修复 LU 内联 Chrome UA。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"guru-test\",\"version\":\"1.0.0-test.4\",\"baseVersion\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"测试版 1.0.0-test.4\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"自动播放改为直接返回单条带内联请求头的直连播放地址（url;{Referer@&&Origin@&&User-Agent@}#isVideo=true#），不再弹出手动选线路/选画质对话框\",\"自动解析 master.m3u8 并选择最高 RESOLUTION/BANDWIDTH 分辨率（SB/VI 直连 1080p），检测到独立 TYPE=AUDIO 音轨时保留 master 避免无声\",\"调整为 STREAM SB 优先，并补齐 STREAM VI（vidara.to POST /api/stream 1080p）、STREAM JK（maxstream.org 720p）、STREAM VO（VOE 2026 JSON 解码）与 STREAM LU（720p 内联 UA）全部 5 条直连线路\"]}]},\"apps/video/pinksnake/channels.json\":{\"schema\":4,\"id\":\"pinksnake\",\"name\":\"粉蛇短视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pinksnake\",\"name\":\"粉蛇短视频\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/pinksnake/pinksnake_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pinksnake/assets/logo.png\",\"desc\":\"粉蛇短视频（pinksnake.cc）。点击卡片直接播放最高画质 HLS（零中间页、零弹窗选画质），支持随机推荐无重复翻页、18 个安全分类筛选、关键词搜索、长按收藏与多集短剧选集播放。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"点击任意视频卡片直接起播最高画质 HLS/MP4（带内联 Referer 与无分号 Chrome UA），无需进入详情页或手动选画质\",\"支持随机推荐（基于 shuffle 令牌无重复翻页）与最新更新双模式，一键换一批\",\"内置 18 个安全分类筛选与去重区分，支持关键词搜索与本地搜索历史\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"粉蛇短视频\",\"path\":\"apps/video/pinksnake/pinksnake_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pinksnake/assets/logo.png\",\"desc\":\"粉蛇短视频（pinksnake.cc）。点击卡片直接播放最高画质 HLS（零中间页、零弹窗选画质），支持随机推荐无重复翻页、18 个安全分类筛选、关键词搜索、长按收藏与多集短剧选集播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"pinksnake-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"点击任意视频卡片直接起播最高画质 HLS/MP4（带内联 Referer 与无分号 Chrome UA），无需进入详情页或手动选画质\",\"支持随机推荐（基于 shuffle 令牌无重复翻页）与最新更新双模式，一键换一批\",\"内置 18 个安全分类筛选与去重区分，支持关键词搜索与本地搜索历史\"]}]},\"apps/video/avbebe/channels.json\":{\"schema\":4,\"id\":\"avbebe\",\"name\":\"Avbebe\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"avbebe\",\"name\":\"Avbebe\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/avbebe/avbebe_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/avbebe/assets/logo.png\",\"desc\":\"Avbebe · 动漫与高清影院（avbebe.com）。修复多集动漫详情页仅显示单集问题，全面支持全部 4 种多集结构（AI剧 data-series、FV Player 多集选项卡、JNews 同系列轮播与 Elementor 同系列轮播）。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"新增识别单帖多集 FV Player 选项卡（fv_flowplayer_tabs），完整保留「第一集 · 7:41」等分集名称与时长（如 357969 / 233326 / 196815）\",\"新增识别跨帖同系列动漫：优先解析 JNews「全部集數&漫畫」轮播（jeg_carousel_post，如 231817 完整 6 卷），并支持 Elementor 循环轮播（e-loop-item，自动过滤 >40 条的厂商大全）\",\"支持 aria-label 兜底标题与智能精简集数标签（如「第1巻」–「● 第6巻」），点击任意集数直接播放高清直连 HLS\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"Avbebe\",\"path\":\"apps/video/avbebe/avbebe_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/avbebe/assets/logo.png\",\"desc\":\"Avbebe · 动漫与高清影院（avbebe.com）。修复多集动漫详情页仅显示单集问题，全面支持全部 4 种多集结构（AI剧 data-series、FV Player 多集选项卡、JNews 同系列轮播与 Elementor 同系列轮播）。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"avbebe-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"新增识别单帖多集 FV Player 选项卡（fv_flowplayer_tabs），完整保留「第一集 · 7:41」等分集名称与时长（如 357969 / 233326 / 196815）\",\"新增识别跨帖同系列动漫：优先解析 JNews「全部集數&漫畫」轮播（jeg_carousel_post，如 231817 完整 6 卷），并支持 Elementor 循环轮播（e-loop-item，自动过滤 >40 条的厂商大全）\",\"支持 aria-label 兜底标题与智能精简集数标签（如「第1巻」–「● 第6巻」），点击任意集数直接播放高清直连 HLS\"]}]},\"apps/video/hlcgw/channels.json\":{\"schema\":4,\"id\":\"hlcgw\",\"name\":\"黑料吃瓜网\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"hlcgw\",\"name\":\"黑料吃瓜网\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/hlcgw/hlcgw_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/ab44b9d59dcaafd6553a009cf155885db84afa1f/apps/video/hlcgw/assets/logo.png\",\"desc\":\"黑料吃瓜网（hlcgw.com）。绯红西瓜主题 UI，内置 AES-128-CBC 图片自动解密与二段 P.A.C.K.E.R. + Base64 data-config 高清 HLS 直连播放，支持全屏 pics:// 图集浏览、12 个安全分类与关键词搜索。\",\"highlights\":[\"内置原生 AES-128-CBC 图片解密回调（自动跳过明文图、兼容 pics:// 全屏图集浏览），同时兼容首页 z-image-loader-url 与搜索/分类页 loadBannerDirect 封面\",\"支持二段 P.A.C.K.E.R. 解包 /player.php?enc=... 并解码 Base64 data-config，点击直接起播高清 HLS（零弹窗选画质）\",\"内置 13 个精选频道、12 个安全分类、标签筛选、搜索历史、热门搜索、收藏/想看/历史与相邻文章跳转\",\"严格屏蔽乱伦、学生黑料、偷拍、猎奇重口与广告分类，并全量执行安全词过滤\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"黑料吃瓜网\",\"path\":\"apps/video/hlcgw/hlcgw_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/ab44b9d59dcaafd6553a009cf155885db84afa1f/apps/video/hlcgw/assets/logo.png\",\"desc\":\"黑料吃瓜网（hlcgw.com）。绯红西瓜主题 UI，内置 AES-128-CBC 图片自动解密与二段 P.A.C.K.E.R. + Base64 data-config 高清 HLS 直连播放，支持全屏 pics:// 图集浏览、12 个安全分类与关键词搜索。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"hlcgw-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"内置原生 AES-128-CBC 图片解密回调（自动跳过明文图、兼容 pics:// 全屏图集浏览），同时兼容首页 z-image-loader-url 与搜索/分类页 loadBannerDirect 封面\",\"支持二段 P.A.C.K.E.R. 解包 /player.php?enc=... 并解码 Base64 data-config，点击直接起播高清 HLS（零弹窗选画质）\",\"内置 13 个精选频道、12 个安全分类、标签筛选、搜索历史、热门搜索、收藏/想看/历史与相邻文章跳转\",\"严格屏蔽乱伦、学生黑料、偷拍、猎奇重口与广告分类，并全量执行安全词过滤\"]}]},\"apps/video/huanggua/channels.json\":{\"schema\":4,\"id\":\"huanggua\",\"name\":\"黄瓜网\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huanggua\",\"name\":\"黄瓜网\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/huanggua/huanggua_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huanggua/assets/logo.png\",\"desc\":\"黄瓜网（w4e.jcvaldfa.cc）。琥珀金主题 UI，内置 4 个可用镜像切换、17 个安全频道与 80+ 热门标签、AI 成人短剧多集列表、实时 HLS 最高画质直连播放与 pics:// 全屏图集浏览。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复点击卡片/按钮报「找不到 %E9%BB%84%E7%93%9C%E7%BD%91 这个小程序」的路由跳转问题（统一改为 rule=）\",\"修复首页/设置页顶部标题栏截断（改为全宽 icon_1_left_pic），并清除非 rich_text 控件中的原始 HTML 标签（频道胶囊/播放按钮/分栏/镜像选中态改为纯文本 + extra 配色）\",\"修复首页搜索框、搜索页输入框与自定义域名输入框的占位符/按钮文案颠倒问题\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"黄瓜网\",\"path\":\"apps/video/huanggua/huanggua_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huanggua/assets/logo.png\",\"desc\":\"黄瓜网（w4e.jcvaldfa.cc）。琥珀金主题 UI，内置 4 个可用镜像切换、17 个安全频道与 80+ 热门标签、AI 成人短剧多集列表、实时 HLS 最高画质直连播放与 pics:// 全屏图集浏览。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huanggua-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复点击卡片/按钮报「找不到 %E9%BB%84%E7%93%9C%E7%BD%91 这个小程序」的路由跳转问题（统一改为 rule=）\",\"修复首页/设置页顶部标题栏截断（改为全宽 icon_1_left_pic），并清除非 rich_text 控件中的原始 HTML 标签（频道胶囊/播放按钮/分栏/镜像选中态改为纯文本 + extra 配色）\",\"修复首页搜索框、搜索页输入框与自定义域名输入框的占位符/按钮文案颠倒问题\"]}]},\"apps/video/avporn/channels.json\":{\"schema\":4,\"id\":\"avporn\",\"name\":\"AVPorn\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"avporn\",\"name\":\"AVPorn\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/avporn/avporn_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/avporn/assets/logo.png\",\"desc\":\"AVPorn（aplovesoon.com）。官方 REST API 直连，绯红影院主题 UI，内置 AES-128-CBC/ECB 封面与女优头像自动解密、多图床 CDN 与 4 镜像切换，完整还原日本AV、国产精选、短视频、短剧、女优库、标签排行、专题中心、精品合集与智能搜索。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"彻底清除全部 14 个页面非 rich_text 控件中的 <b>/<font> 原始 HTML 乱码，统一改为纯文本 + extra 配色\",\"修复首页/设置页头部截断（改为全宽 icon_1_left_pic）、首页分节头占半行错位（改为全宽 text_1）与 3 处输入框文案颠倒\",\"新增「专题中心」与「专题详情」（解析 __NUXT_DATA__ 639 篇专题及详情页收录影片直达链接），并在首页快捷胶囊增加专题入口\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"AVPorn\",\"path\":\"apps/video/avporn/avporn_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/avporn/assets/logo.png\",\"desc\":\"AVPorn（aplovesoon.com）。官方 REST API 直连，绯红影院主题 UI，内置 AES-128-CBC/ECB 封面与女优头像自动解密、多图床 CDN 与 4 镜像切换，完整还原日本AV、国产精选、短视频、短剧、女优库、标签排行、专题中心、精品合集与智能搜索。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"avporn-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"彻底清除全部 14 个页面非 rich_text 控件中的 <b>/<font> 原始 HTML 乱码，统一改为纯文本 + extra 配色\",\"修复首页/设置页头部截断（改为全宽 icon_1_left_pic）、首页分节头占半行错位（改为全宽 text_1）与 3 处输入框文案颠倒\",\"新增「专题中心」与「专题详情」（解析 __NUXT_DATA__ 639 篇专题及详情页收录影片直达链接），并在首页快捷胶囊增加专题入口\"]}]},\"apps/video/hsck/channels.json\":{\"schema\":4,\"id\":\"hsck\",\"name\":\"黄色仓库\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"hsck\",\"name\":\"黄色仓库\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/hsck/hsck_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/67edb4c54e5d794776cd442e1addb60084fdff12/apps/video/hsck/assets/logo.png\",\"desc\":\"黄色仓库 · 18+。原生分类、搜索、想看、收藏与自定义域名。\",\"highlights\":[\"分类目录与分页检索\",\"原生播放、收藏与想看\",\"可更换域名，真机播放待验\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"黄色仓库\",\"path\":\"apps/video/hsck/hsck_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/67edb4c54e5d794776cd442e1addb60084fdff12/apps/video/hsck/assets/logo.png\",\"desc\":\"黄色仓库 · 18+。原生分类、搜索、想看、收藏与自定义域名。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"hsck-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"分类目录与分页检索\",\"原生播放、收藏与想看\",\"可更换域名，真机播放待验\"]}]},\"apps/video/mogu/channels.json\":{\"schema\":4,\"id\":\"mogu\",\"name\":\"蘑菇视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"mogu\",\"name\":\"蘑菇视频\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/mogu/mogu_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/50ffeb2af9343dd8a42b3de90334fa978f79d5b6/apps/video/mogu/assets/logo.png\",\"desc\":\"蘑菇视频。内置 AliDNS 自动追踪最新接口域名、原生 AES-128-CBC（MD5 文件名密钥）封面与头像自动解密、首页精选大横幅、全站热播榜/热议榜与 3 档排序，短视频点击直接播放，长视频直连高清 HLS。\",\"highlights\":[\"修复所有封面/头像不显示的 URL 双拼 Bug（改为 $().image(...) 空接收器，杜绝双倍 URL），解密模式升级为 AES/CBC/NoPadding + 手动 PKCS7 校验\",\"升级首页视觉：官方精选首条展示全宽 Hero 大横幅，5 宫格快捷入口新增「热播榜 / 热议榜」，短视频副标题补充博主名且保持点击直接播放\",\"分类与首页均升级 3 档排序（最新更新 / 最多观看 / 热议最多），详情页新增 pics:// 封面大图预览并过滤空标签\",\"保留 AliDNS 自动追踪域名、严格安全过滤与零原始 HTML 泄漏规范\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"蘑菇视频\",\"path\":\"apps/video/mogu/mogu_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/50ffeb2af9343dd8a42b3de90334fa978f79d5b6/apps/video/mogu/assets/logo.png\",\"desc\":\"蘑菇视频。内置 AliDNS 自动追踪最新接口域名、原生 AES-128-CBC（MD5 文件名密钥）封面与头像自动解密、首页精选大横幅、全站热播榜/热议榜与 3 档排序，短视频点击直接播放，长视频直连高清 HLS。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"mogu-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"修复所有封面/头像不显示的 URL 双拼 Bug（改为 $().image(...) 空接收器，杜绝双倍 URL），解密模式升级为 AES/CBC/NoPadding + 手动 PKCS7 校验\",\"升级首页视觉：官方精选首条展示全宽 Hero 大横幅，5 宫格快捷入口新增「热播榜 / 热议榜」，短视频副标题补充博主名且保持点击直接播放\",\"分类与首页均升级 3 档排序（最新更新 / 最多观看 / 热议最多），详情页新增 pics:// 封面大图预览并过滤空标签\",\"保留 AliDNS 自动追踪域名、严格安全过滤与零原始 HTML 泄漏规范\"]}]},\"apps/video/xiguaai/channels.json\":{\"schema\":4,\"id\":\"xiguaai\",\"name\":\"西瓜短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xiguaai\",\"name\":\"西瓜短剧\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xiguaai/xiguaai_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xiguaai/assets/logo.png\",\"desc\":\"西瓜短剧 · 18+。原生选集、分集评论、题材榜单、收藏与想看。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"精选、最新、追更与三类榜单\",\"按集播放、评论和选集记录\",\"可更换域名，真机播放待验\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"西瓜短剧\",\"path\":\"apps/video/xiguaai/xiguaai_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xiguaai/assets/logo.png\",\"desc\":\"西瓜短剧 · 18+。原生选集、分集评论、题材榜单、收藏与想看。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xiguaai-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"精选、最新、追更与三类榜单\",\"按集播放、评论和选集记录\",\"可更换域名，真机播放待验\"]}]},\"apps/video/juzidj/channels.json\":{\"schema\":4,\"id\":\"juzidj\",\"name\":\"橘子短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"juzidj\",\"name\":\"橘子短剧\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/juzidj/juzidj_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/4e7510b16ea99ea68fdabde9eea498ab419452c6/apps/video/juzidj/assets/logo.png\",\"desc\":\"橘子短剧 · 18+。原生选集、题材搜索、收藏与想看。\",\"highlights\":[\"精选与分类标签\",\"按集播放和选集记录\",\"可更换域名，真机播放待验\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"橘子短剧\",\"path\":\"apps/video/juzidj/juzidj_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/4e7510b16ea99ea68fdabde9eea498ab419452c6/apps/video/juzidj/assets/logo.png\",\"desc\":\"橘子短剧 · 18+。原生选集、题材搜索、收藏与想看。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"juzidj-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"精选与分类标签\",\"按集播放和选集记录\",\"可更换域名，真机播放待验\"]}]},\"apps/video/pornlulu/channels.json\":{\"schema\":4,\"id\":\"pornlulu\",\"name\":\"Pornlulu\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"pornlulu\",\"name\":\"Pornlulu\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/pornlulu/pornlulu_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/34b2b65cf3b5a95fabf3ba9b22bac08636ed56a9/apps/video/pornlulu/assets/logo.png\",\"desc\":\"Pornlulu（pornlulu.net）。紫罗兰影院 UI、56 个安全分类与 4 档排序、最高画质 HLS 直连播放、上一部/下一部连播，搜索自动兼容 HTTP 492 人机验证提示与本地分类/缓存匹配。\",\"highlights\":[\"紫罗兰品牌 UI（#8A5CFF），12 枚本地磁盘缓存 PNG 图标，零原始 HTML 泄漏\",\"支持 56 个安全分类分组浏览（严格屏蔽不安全分类与关键词）及 4 档排序（最新 / 最多播放 / 热门推荐 / 最多点赞）\",\"详情页自动清理标题 Vue 模板占位符，支持最高画质 HLS 直连播放、上一部/下一部跳转、收藏/稍后再看/观看历史\",\"搜索支持实时请求与 HTTP 492 人机验证友好降级（内置浏览器链接 + 本地分类与影片缓存匹配）\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"Pornlulu\",\"path\":\"apps/video/pornlulu/pornlulu_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/34b2b65cf3b5a95fabf3ba9b22bac08636ed56a9/apps/video/pornlulu/assets/logo.png\",\"desc\":\"Pornlulu（pornlulu.net）。紫罗兰影院 UI、56 个安全分类与 4 档排序、最高画质 HLS 直连播放、上一部/下一部连播，搜索自动兼容 HTTP 492 人机验证提示与本地分类/缓存匹配。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"pornlulu-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"紫罗兰品牌 UI（#8A5CFF），12 枚本地磁盘缓存 PNG 图标，零原始 HTML 泄漏\",\"支持 56 个安全分类分组浏览（严格屏蔽不安全分类与关键词）及 4 档排序（最新 / 最多播放 / 热门推荐 / 最多点赞）\",\"详情页自动清理标题 Vue 模板占位符，支持最高画质 HLS 直连播放、上一部/下一部跳转、收藏/稍后再看/观看历史\",\"搜索支持实时请求与 HTTP 492 人机验证友好降级（内置浏览器链接 + 本地分类与影片缓存匹配）\"]}]},\"apps/video/xiongmao/channels.json\":{\"schema\":4,\"id\":\"xiongmao\",\"name\":\"熊猫视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xiongmao\",\"name\":\"熊猫视频\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xiongmao/xiongmao_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d19a3cd7e63560a730158ed7a6075c0960ff7214/apps/video/xiongmao/assets/logo.png\",\"desc\":\"熊猫视频（gg11gg.com）。直连官方 JSON 接口，支持传媒/视频/电影（多线 HLS 播放）、精选图集（pics:// 全屏看图 + 中文路径自动编码）与小说阅读（上下篇连读），自动过滤外部广告与不安全分类。\",\"highlights\":[\"熊猫深海蓝金 UI（#19233F / #D97706），定制熊猫 Logo 与 12 枚本地磁盘缓存 PNG 图标\",\"支持传媒、视频、电影多线 HLS 播放，可切换线路 1/2/3 与默认播放线路\",\"内置精选图集（pics:// 全屏看图 + 中文图片路径 percent-encoding）与小说阅读（段落清洗 + 上下篇）\",\"严格过滤站内 20 个外部广告菜单与不安全分类/关键词，支持视频/图集/小说三模搜索\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"熊猫视频\",\"path\":\"apps/video/xiongmao/xiongmao_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/d19a3cd7e63560a730158ed7a6075c0960ff7214/apps/video/xiongmao/assets/logo.png\",\"desc\":\"熊猫视频（gg11gg.com）。直连官方 JSON 接口，支持传媒/视频/电影（多线 HLS 播放）、精选图集（pics:// 全屏看图 + 中文路径自动编码）与小说阅读（上下篇连读），自动过滤外部广告与不安全分类。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xiongmao-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"熊猫深海蓝金 UI（#19233F / #D97706），定制熊猫 Logo 与 12 枚本地磁盘缓存 PNG 图标\",\"支持传媒、视频、电影多线 HLS 播放，可切换线路 1/2/3 与默认播放线路\",\"内置精选图集（pics:// 全屏看图 + 中文图片路径 percent-encoding）与小说阅读（段落清洗 + 上下篇）\",\"严格过滤站内 20 个外部广告菜单与不安全分类/关键词，支持视频/图集/小说三模搜索\"]}]},\"apps/video/hiporn/channels.json\":{\"schema\":4,\"id\":\"hiporn\",\"name\":\"嗨碰\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"hiporn\",\"name\":\"嗨碰\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/hiporn/hiporn_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hiporn/assets/logo.png\",\"desc\":\"嗨碰（hiporn.net）。烈焰橙红 UI、国产原创/每日热榜/标签多维筛选、搜索筛选（排序/时长/画幅）与实时签名 HLS 直连播放。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"烈焰橙红品牌 UI（#DF4723），定制火焰 Logo 与 12 枚本地磁盘缓存 PNG 图标，零原始 HTML 泄漏\",\"支持首页精选、每日热榜按日期切换（/hot/YYYYMMDD）、标签多维筛选（排序 / 时间 / 画幅）及搜索筛选（排序 / 时长 / 画幅）\",\"播放时实时重新抓取 window.HIPORN_WATCH.player.url 最新签名 HLS 地址，并自动跳过分页溢出跳转首页\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"嗨碰\",\"path\":\"apps/video/hiporn/hiporn_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hiporn/assets/logo.png\",\"desc\":\"嗨碰（hiporn.net）。烈焰橙红 UI、国产原创/每日热榜/标签多维筛选、搜索筛选（排序/时长/画幅）与实时签名 HLS 直连播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"hiporn-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"烈焰橙红品牌 UI（#DF4723），定制火焰 Logo 与 12 枚本地磁盘缓存 PNG 图标，零原始 HTML 泄漏\",\"支持首页精选、每日热榜按日期切换（/hot/YYYYMMDD）、标签多维筛选（排序 / 时间 / 画幅）及搜索筛选（排序 / 时长 / 画幅）\",\"播放时实时重新抓取 window.HIPORN_WATCH.player.url 最新签名 HLS 地址，并自动跳过分页溢出跳转首页\"]}]},\"apps/video/jjri/channels.json\":{\"schema\":4,\"id\":\"jjri\",\"name\":\"久久热\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"jjri\",\"name\":\"久久热\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/jjri/jjri_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/858fcfe342e9b3cd90637b7810f249b386665b21/apps/video/jjri/assets/logo.png\",\"desc\":\"久久热（jjri.cc）。日落玫瑰红 UI、13 大安全频道与 200+ 子分类、双 CDN 播放与封面线路切换、无广告卡片清洗与 HLS 直连播放。\",\"highlights\":[\"日落玫瑰红品牌 UI（#E15B64），定制双环 Logo 与 12 枚本地磁盘缓存 PNG 图标，零原始 HTML 泄漏\",\"动态解析首页 13 大安全频道与 207 个子分类（彻底屏蔽不安全分组与分类），首页精选限流防卡顿\",\"支持双 CDN 播放与封面线路自动同步（5fgvd.oshaeo.com / hn45r4e.oshaeo.com），实测 2/2 HLS 就绪\",\"严格过滤列表页 .tp5-module-ad 广告卡片，影片标签走站内 /search/<kw>/ 避免 /tag/ 超时\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"久久热\",\"path\":\"apps/video/jjri/jjri_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/858fcfe342e9b3cd90637b7810f249b386665b21/apps/video/jjri/assets/logo.png\",\"desc\":\"久久热（jjri.cc）。日落玫瑰红 UI、13 大安全频道与 200+ 子分类、双 CDN 播放与封面线路切换、无广告卡片清洗与 HLS 直连播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"jjri-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"日落玫瑰红品牌 UI（#E15B64），定制双环 Logo 与 12 枚本地磁盘缓存 PNG 图标，零原始 HTML 泄漏\",\"动态解析首页 13 大安全频道与 207 个子分类（彻底屏蔽不安全分组与分类），首页精选限流防卡顿\",\"支持双 CDN 播放与封面线路自动同步（5fgvd.oshaeo.com / hn45r4e.oshaeo.com），实测 2/2 HLS 就绪\",\"严格过滤列表页 .tp5-module-ad 广告卡片，影片标签走站内 /search/<kw>/ 避免 /tag/ 超时\"]}]},\"apps/video/huangtui/channels.json\":{\"schema\":4,\"id\":\"huangtui\",\"name\":\"黄推长视频\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"huangtui\",\"name\":\"黄推长视频\",\"version\":\"1.0.0\",\"build\":10005,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/huangtui/huangtui_local_v100_b10005.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huangtui/assets/logo.png\",\"desc\":\"黄推长视频（134x.com）。单列 X/Twitter 风格长视频信息流，真实封面批量加载与缓存，默认锁定最高画质 HLS 直连播放（1–3小时长片秒开，失败自动回退 134X 官方代理）。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复长视频播放失败：改用单档位本地最高画质清单（huangtui_best.m3u8），避开 8.5MB+ MP4 moov 探测超时与无后缀 /api/hls 协议误判\",\"默认优先 Twitter 直连 HLS（实测提速约 5 倍，秒开 1–3 小时视频），保留独立音轨并跳过分辨率选择框\",\"内置直连 ↔ 134X 官方代理自动回退机制，详情页保留「备用：HLS 代理」与最高画质「备用：MP4 直连」\"],\"promotedFrom\":\"1.0.0-test.4\"},{\"name\":\"黄推长视频\",\"path\":\"apps/video/huangtui/huangtui_local_test_v1_0_0_test_3_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/huangtui/assets/logo.png\",\"desc\":\"黄推长视频（134x.com）。单列 X/Twitter 风格长视频信息流，真实封面批量加载与缓存，默认锁定最高画质 HLS 直连播放（1–3小时长片秒开，失败自动回退 134X 官方代理）。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"huangtui-test\",\"version\":\"1.0.0-test.4\",\"baseVersion\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"测试版 1.0.0-test.4\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"修复长视频播放失败：改用单档位本地最高画质清单（huangtui_best.m3u8），避开 8.5MB+ MP4 moov 探测超时与无后缀 /api/hls 协议误判\",\"默认优先 Twitter 直连 HLS（实测提速约 5 倍，秒开 1–3 小时视频），保留独立音轨并跳过分辨率选择框\",\"内置直连 ↔ 134X 官方代理自动回退机制，详情页保留「备用：HLS 代理」与最高画质「备用：MP4 直连」\"]}]},\"apps/video/xfuliji/channels.json\":{\"schema\":4,\"id\":\"xfuliji\",\"name\":\"X福利姬\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xfuliji\",\"name\":\"X福利姬\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xfuliji/xfuliji_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xfuliji/assets/logo.png\",\"desc\":\"X福利姬（xfuliji.org）。还原原站清爽浅色 X/Twitter 图文视频信息流，默认自动锁定最高画质播放（免手动选分辨率且保留独立音轨），支持热门内容、最新更新、热门用户、热门收藏夹与账号主页翻页。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"默认自动最高画质播放：自动解析 Twitter 主 m3u8 清单，按分辨率像素与码率锁定最高清晰度（横屏 1280x720 / 竖屏 720x960）\",\"保留独立音轨不静音：生成仅含单条最高清晰度的本地播放清单（保留对应 audio-128000 音轨绝对地址），跳过海阔分辨率弹窗\",\"兼容混流 HLS 与 MP4，解析失败时自动平滑回退主清单保证可播\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"X福利姬\",\"path\":\"apps/video/xfuliji/xfuliji_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/xfuliji/assets/logo.png\",\"desc\":\"X福利姬（xfuliji.org）。还原原站清爽浅色 X/Twitter 图文视频信息流，默认自动锁定最高画质播放（免手动选分辨率且保留独立音轨），支持热门内容、最新更新、热门用户、热门收藏夹与账号主页翻页。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xfuliji-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"默认自动最高画质播放：自动解析 Twitter 主 m3u8 清单，按分辨率像素与码率锁定最高清晰度（横屏 1280x720 / 竖屏 720x960）\",\"保留独立音轨不静音：生成仅含单条最高清晰度的本地播放清单（保留对应 audio-128000 音轨绝对地址），跳过海阔分辨率弹窗\",\"兼容混流 HLS 与 MP4，解析失败时自动平滑回退主清单保证可播\"]}]},\"apps/video/cableav/channels.json\":{\"schema\":4,\"id\":\"cableav\",\"name\":\"CableAV\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"cableav\",\"name\":\"CableAV\",\"version\":\"1.0.0\",\"build\":10004,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/cableav/cableav_local_v100_b10004.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/cableav/assets/logo.png\",\"desc\":\"CableAV（cableav.video）。黑金琥珀精美 UI，新增独立作者收藏功能（与影片收藏分开管理），覆盖八大频道、动态片商子分类、3500+ 女优名录与高清 HLS 直连。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"新增独立「收藏作者」功能：支持在女优主页、片商/作者子分类页及影片详情页一键收藏，使用独立存储 cav_favActor\",\"「我的片库」拆分为四个清晰标签：收藏影片 / 收藏作者 / 稍后再看 / 浏览历史，独立浏览与清空互不影响\",\"收藏作者自动保留封面/头像、类型标签（女优主页 / 作者频道）与作品数量，点击直达对应主页\"],\"promotedFrom\":\"1.0.0-test.3\"},{\"name\":\"CableAV\",\"path\":\"apps/video/cableav/cableav_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/cableav/assets/logo.png\",\"desc\":\"CableAV（cableav.video）。黑金琥珀精美 UI，新增独立作者收藏功能（与影片收藏分开管理），覆盖八大频道、动态片商子分类、3500+ 女优名录与高清 HLS 直连。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"cableav-test\",\"version\":\"1.0.0-test.3\",\"baseVersion\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"测试版 1.0.0-test.3\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"新增独立「收藏作者」功能：支持在女优主页、片商/作者子分类页及影片详情页一键收藏，使用独立存储 cav_favActor\",\"「我的片库」拆分为四个清晰标签：收藏影片 / 收藏作者 / 稍后再看 / 浏览历史，独立浏览与清空互不影响\",\"收藏作者自动保留封面/头像、类型标签（女优主页 / 作者频道）与作品数量，点击直达对应主页\"]}]},\"apps/video/maxduanju/channels.json\":{\"schema\":4,\"id\":\"maxduanju\",\"name\":\"MAX成人短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"maxduanju\",\"name\":\"MAX成人短剧\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/maxduanju/maxduanju_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/maxduanju/assets/logo.png\",\"desc\":\"MAX成人短剧 · 18+。精选、热播、连载、标签检索、原生选集和本地片单。\",\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"精选、最新、热播榜及五个频道\",\"单集与分集播放，优先高清\",\"可更换域名和图床，真机播放待验\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"MAX成人短剧\",\"path\":\"apps/video/maxduanju/maxduanju_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/maxduanju/assets/logo.png\",\"desc\":\"MAX成人短剧 · 18+。精选、热播、连载、标签检索、原生选集和本地片单。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"maxduanju-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"重绘 180×180 高辨识度品牌图标并切换图标地址为 main 分支浮动链接（后续优化图标免改地址）\",\"精选、最新、热播榜及五个频道\",\"单集与分集播放，优先高清\",\"可更换域名和图床，真机播放待验\"]}]},\"apps/video/xhamster/channels.json\":{\"schema\":4,\"id\":\"xhamster\",\"name\":\"xHamster\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xhamster\",\"name\":\"xHamster\",\"version\":\"1.0.0\",\"build\":10003,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xhamster/xhamster_local_v100_b10003.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/da4723d9b8755a64ba2fe5f78e2c70f6eea7b0c6/apps/video/xhamster/assets/logo.png\",\"desc\":\"xHamster（zh.xhamster.com）。原站官方图标，补齐 withStatusCode 状态码诊断、5 官方镜像自动容灾（含直连 nginx 节点 zh.xhamster19.com）与设置页快捷切换/优选；保留影片、创作者、自定义片单分离收藏及最高画质 HLS 播放。\",\"highlights\":[\"修复真机 OkHttp fetch() 吞错仅提示「页面返回为空」的问题：启用 withStatusCode 状态码诊断，清晰区分 HTTP 403/503(Cloudflare/风控)、451(地区限制)、429、重定向、status=0 连接失败及空响应\",\"新增 5 个已验证官方镜像自动容灾与持久化记忆（zh.xhamster.com / 直连 nginx 镜像 zh.xhamster19.com / zh.xhamster1.desi / zh.xhamster46.desi / xhamster.com），设置页支持一键切换与测速优选\",\"替换为原站官方图标（apple-touch-icon-v2.png 180×180 笑脸仓鼠），告别简陋大 X 图标\",\"保留全部分类、明星榜、精选频道、4K 超清、5 维搜索筛选、「我的片库」五栏分离管理与默认最高画质音画合流 HLS 播放\"],\"promotedFrom\":\"1.0.0-test.2\"},{\"name\":\"xHamster\",\"path\":\"apps/video/xhamster/xhamster_local_test_v1_0_0_test_2_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/da4723d9b8755a64ba2fe5f78e2c70f6eea7b0c6/apps/video/xhamster/assets/logo.png\",\"desc\":\"xHamster（zh.xhamster.com）。原站官方图标，补齐 withStatusCode 状态码诊断、5 官方镜像自动容灾（含直连 nginx 节点 zh.xhamster19.com）与设置页快捷切换/优选；保留影片、创作者、自定义片单分离收藏及最高画质 HLS 播放。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xhamster-test\",\"version\":\"1.0.0-test.2\",\"baseVersion\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"测试版 1.0.0-test.2\",\"recommended\":false,\"highlights\":[\"修复真机 OkHttp fetch() 吞错仅提示「页面返回为空」的问题：启用 withStatusCode 状态码诊断，清晰区分 HTTP 403/503(Cloudflare/风控)、451(地区限制)、429、重定向、status=0 连接失败及空响应\",\"新增 5 个已验证官方镜像自动容灾与持久化记忆（zh.xhamster.com / 直连 nginx 镜像 zh.xhamster19.com / zh.xhamster1.desi / zh.xhamster46.desi / xhamster.com），设置页支持一键切换与测速优选\",\"替换为原站官方图标（apple-touch-icon-v2.png 180×180 笑脸仓鼠），告别简陋大 X 图标\",\"保留全部分类、明星榜、精选频道、4K 超清、5 维搜索筛选、「我的片库」五栏分离管理与默认最高画质音画合流 HLS 播放\"]}]},\"apps/video/xingren/channels.json\":{\"schema\":4,\"id\":\"xingren\",\"name\":\"杏仁话题榜\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xingren\",\"name\":\"杏仁话题榜\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xingren/xingren_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/ab8ce88919efb0323fde4d516b8c689a42a1978a/apps/video/xingren/assets/logo.png\",\"desc\":\"杏仁话题榜 · 18+。今日头条、热瓜榜、分组栏目、全部话题、图文详情与公开片单。\",\"highlights\":[\"原站 22 个分类、话题计数和跳页\",\"作者、图集、收藏和稍后看\",\"首次可能需要原站滑块验证，真机播放待验\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"杏仁话题榜\",\"path\":\"apps/video/xingren/xingren_local_v100_test1.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/ab8ce88919efb0323fde4d516b8c689a42a1978a/apps/video/xingren/assets/logo.png\",\"desc\":\"杏仁话题榜 · 18+。今日头条、热瓜榜、分组栏目、全部话题、图文详情与公开片单。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xingren-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"原站 22 个分类、话题计数和跳页\",\"作者、图集、收藏和稍后看\",\"首次可能需要原站滑块验证，真机播放待验\"]}]},\"apps/video/xiaohuangniao/channels.json\":{\"schema\":4,\"id\":\"xiaohuangniao\",\"name\":\"小黄鸟\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"xiaohuangniao\",\"name\":\"小黄鸟\",\"version\":\"1.0.0\",\"build\":10002,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/xiaohuangniao/xiaohuangniao_local_v100_b10002.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/936ab40bb7e1023fc124e5842bb10b3bfeac73f3/apps/video/xiaohuangniao/assets/logo.png\",\"desc\":\"小黄鸟（xiaohuangniao.me）。复刻原站金黄暖橙推文流排版，内置官方 128×128 小黄鸟图标，覆盖热门黄推、抖推短视频、92+ 安全封面分类、博主主页、多清晰度 MP4/HLS 直连播放、高清图集、推文/用户双维搜索与分离收藏。\",\"highlights\":[\"复刻原站金黄暖橙品牌 UI 与推文流卡片排版（作者栏 + 正文 + 大图封面 + 直连播放/互动栏），嵌入官方 128×128 小黄鸟图标与 11 枚定制 PNG 图标\",\"完整 9 页功能：热门黄推/长片/抖推/最新四流首页、抖推视频筛选、92+ 可视化封面分类、标签合集、博主主页、多清晰度/图集详情页、推文/博主双维搜索、四栏分离片库与网络诊断\",\"自动过滤置顶推广广告与不安全内容，支持最高码率 MP4 与 HLS m3u8 偏好切换，内置 withStatusCode 状态码诊断\",\"支持原站推文流 / 双列大图 / 左图右文三种排版自由切换，保留自定义域名与一键测速诊断\"],\"promotedFrom\":\"1.0.0-test.1\"},{\"name\":\"小黄鸟\",\"path\":\"apps/video/xiaohuangniao/xiaohuangniao_local_test_v1_0_0_test_1_b10001.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/936ab40bb7e1023fc124e5842bb10b3bfeac73f3/apps/video/xiaohuangniao/assets/logo.png\",\"desc\":\"小黄鸟（xiaohuangniao.me）。复刻原站金黄暖橙推文流排版，内置官方 128×128 小黄鸟图标，覆盖热门黄推、抖推短视频、92+ 安全封面分类、博主主页、多清晰度 MP4/HLS 直连播放、高清图集、推文/用户双维搜索与分离收藏。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"xiaohuangniao-test\",\"version\":\"1.0.0-test.1\",\"baseVersion\":\"1.0.0\",\"build\":10001,\"displayVersion\":\"测试版 1.0.0-test.1\",\"recommended\":false,\"highlights\":[\"复刻原站金黄暖橙品牌 UI 与推文流卡片排版（作者栏 + 正文 + 大图封面 + 直连播放/互动栏），嵌入官方 128×128 小黄鸟图标与 11 枚定制 PNG 图标\",\"完整 9 页功能：热门黄推/长片/抖推/最新四流首页、抖推视频筛选、92+ 可视化封面分类、标签合集、博主主页、多清晰度/图集详情页、推文/博主双维搜索、四栏分离片库与网络诊断\",\"自动过滤置顶推广广告与不安全内容，支持最高码率 MP4 与 HLS m3u8 偏好切换，内置 withStatusCode 状态码诊断\",\"支持原站推文流 / 双列大图 / 左图右文三种排版自由切换，保留自定义域名与一键测速诊断\"]}]},\"apps/video/youzidj/channels.json\":{\"schema\":4,\"id\":\"youzidj\",\"name\":\"柚子短剧\",\"versionPolicy\":\"tiankong-two-channel-v1\",\"updatedAt\":\"2026-12-26\",\"channels\":[{\"channel\":\"stable\",\"label\":\"正式版\",\"id\":\"youzidj\",\"name\":\"柚子短剧\",\"version\":\"1.0.0\",\"build\":10007,\"displayVersion\":\"正式版 1.0.0\",\"path\":\"apps/video/youzidj/youzidj_local_v100_b10007.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"recommended\":true,\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/c61fbeef70f761db4ade2f3a2b3fcea2846c94e2/apps/video/youzidj/assets/logo.png\",\"desc\":\"柚子短剧 · 18+。恢复全部频道、分类及关键词搜索，保留完整集名、工作室和短评。\",\"highlights\":[\"恢复校园分类和 AI 换脸频道\",\"取消标题、集名、工作室和搜索词过滤\"],\"promotedFrom\":\"1.0.0-test.6\"},{\"name\":\"柚子短剧\",\"path\":\"apps/video/youzidj/youzidj_local_v100_test6.txt\",\"mode\":\"local\",\"updatedAt\":\"2026-12-26\",\"icon\":\"https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/c61fbeef70f761db4ade2f3a2b3fcea2846c94e2/apps/video/youzidj/assets/logo.png\",\"desc\":\"柚子短剧 · 18+。恢复全部频道、分类及关键词搜索，保留完整集名、工作室和短评。\",\"channel\":\"test\",\"label\":\"测试版\",\"id\":\"youzidj-test\",\"version\":\"1.0.0-test.6\",\"baseVersion\":\"1.0.0\",\"build\":10006,\"displayVersion\":\"测试版 1.0.0-test.6\",\"recommended\":false,\"highlights\":[\"恢复校园分类和 AI 换脸频道\",\"取消标题、集名、工作室和搜索词过滤\"]}]}}",["https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/catalog-index.json","https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/catalog-index.json","https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/work/tiankong-rule-repo-local-20261205/tiankong-catalog/catalog-index.json","https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@work/tiankong-rule-repo-local-20261205/tiankong-catalog/catalog-index.json"],"hiker://files/tiankong/我的规则仓库/main.js",{"channel":"stable","version":"4.0.4","build":506,"displayVersion":"V4.0.4"});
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

  // Read-only lookup merging installed-cache.json + hc_repo_installed_v3 + hc_tk_local_repo_installed_v3
  R._readMergedInstalledMap = function () {
    return this.installedMap();
  };

  // Parse a raw Hiker rule string returned by request('hiker://home@' + title)
  function parseHostRuleJson(raw) {
    var str = String(raw || '').trim();
    if (!str || str === 'null') return null;
    var mark = '￥home_rule￥';
    var p = str.indexOf(mark);
    if (p >= 0) str = str.substring(p + mark.length);
    else {
      p = str.indexOf('{');
      if (p >= 0) str = str.substring(p);
    }
    try {
      var o = JSON.parse(str);
      return o && typeof o === 'object' ? o : null;
    } catch (e) {
      return null;
    }
  }

  function channelOfVer(ver) {
    var s = String(ver || '');
    if (!s) return '';
    if (/-(?:test|rc|alpha|beta|dev|pre)\b/i.test(s)) return 'test';
    return 'stable';
  }

  function isLegacyDateBuild(b) {
    var n = Number(b || 0);
    return n >= 2026010100 && n <= 2026109999;
  }

  R.inspectHostRule = function (item) {
    if (!item) return null;
    var id = String(item.id || '');
    if (id === 'rule-repo') {
      return {
        installed: true,
        version: String(this.tiankongLocalVersion || '').replace(/^V/i, ''),
        build: Number(this.build || 0),
        channel: String(this.tiankongReleaseChannel || 'stable'),
        isLocalFirst: true
      };
    }
    if (!this.installProbeEnabled || !this.installProbeEnabled()) return null;
    var title = this.presenceTitle ? this.presenceTitle(item) : String(item.name || '');
    if (!title) return null;
    var raw = '';
    try { raw = request('hiker://home@' + title); } catch (e) { return null; }
    var rule = parseHostRuleJson(raw);
    if (!rule) {
      // Special fallback for shared playback engine stored as a local JS file rather than a home rule
      if (id === 'jav-playback' && typeof this._readFileUtf8 === 'function') {
        var engCode = this._readFileUtf8('hiker://files/tiankong/shared/jav-playback/main.js');
        if (engCode) {
          var em = engCode.match(/version\s*[:=]\s*['"](\d+\.\d+(?:\.\d+)?(?:-[0-9A-Za-z.]+)?)['"]/);
          var eb = engCode.match(/build\s*[:=]\s*(\d+)/);
          var ev = em ? em[1] : '';
          var eBuild = eb ? Number(eb[1]) : 0;
          var eCh = ev ? channelOfVer(ev) : '';
          var jMeta = this.channelMeta ? this.channelMeta(item) : null;
          var jList = jMeta && Array.isArray(jMeta.channels) ? jMeta.channels : [];
          if (ev && jList.length) {
            for (var ji = 0; ji < jList.length; ji++) {
              var jc = jList[ji];
              if (jc && String(jc.channel || '') === 'stable' && String(jc.promotedFrom || '') === ev && jc.version) {
                ev = String(jc.version);
                eBuild = Number(jc.build || jc.ruleVersion || eBuild);
                eCh = 'stable';
                break;
              }
            }
          }
          return {
            installed: true,
            version: ev,
            build: eBuild,
            channel: eCh,
            isLocalFirst: true
          };
        }
      }
      return { installed: false };
    }
    var hostBuild = Number(rule.version || 0);
    var fr = String(rule.find_rule || '');
    var isLocalFirst = fr.indexOf('hiker://files/tiankong/') >= 0;
    var hostVer = '';
    var hostCh = '';

    // 1. Highest fidelity: match rule.version (integer Build) against known channels.json builds first
    //    (promoted stable entries may reuse a pinned test main.js asset URL while bumping rule.version = test.build + 1)
    var chMeta = this.channelMeta ? this.channelMeta(item) : null;
    var chList = chMeta && Array.isArray(chMeta.channels) ? chMeta.channels : [];
    if (hostBuild > 0 && chList.length) {
      for (var ci = 0; ci < chList.length; ci++) {
        var c = chList[ci];
        var cb = Number(c && (c.build || c.ruleVersion) || 0);
        if (cb > 0 && cb === hostBuild && c.version) {
          hostVer = String(c.version);
          hostCh = String(c.channel || channelOfVer(hostVer));
          break;
        }
      }
    }

    // 2. Fallback: semantic version embedded in Local-First main.js URL inside find_rule
    if (!hostVer) {
      var relM = fr.match(/\/releases\/(\d+\.\d+(?:\.\d+)?(?:-[0-9A-Za-z.]+)?)\/main\.js/i);
      if (relM) {
        hostVer = relM[1];
        hostCh = channelOfVer(hostVer);
      }
    }

    // 3. Fallback: semantic version in installer heading inside find_rule
    if (!hostVer) {
      var hdM = fr.match(/(?:测试版|正式版|本地版|V)\s*(\d+\.\d+(?:\.\d+)?(?:-[0-9A-Za-z.]+)?)/);
      if (hdM) {
        hostVer = hdM[1];
        hostCh = channelOfVer(hostVer);
      }
    }

    // 4. Fallback: infer channel from hostBuild compared to channel builds
    if (!hostCh && hostBuild > 0 && chList.length) {
      for (var cj = 0; cj < chList.length; cj++) {
        var c2 = chList[cj];
        if (c2 && Number(c2.build || c2.ruleVersion || 0) === hostBuild) {
          hostCh = String(c2.channel || '');
          break;
        }
      }
    }

    return {
      installed: true,
      version: hostVer,
      build: hostBuild,
      channel: hostCh,
      isLocalFirst: isLocalFirst
    };
  };

  // Context-independent presence snapshot (shared via presence-cache.json between parseLazyRule & find_rule!)
  R._readPresenceSnapshot = function () {
    try {
      if (this.tiankongPresenceCachePath && typeof this._readFileUtf8 === 'function') {
        var fileRaw = this._readFileUtf8(this.tiankongPresenceCachePath);
        if (fileRaw) {
          var fp = this.safeJson(fileRaw, null);
          if (fp && fp.map && typeof fp.map === 'object') return fp;
        }
      }
    } catch (e0) {}
    try {
      var raw = getItem(this.presenceSnapKey, '');
      if (!raw) return null;
      var obj = this.safeJson(raw, null);
      if (obj && obj.map && typeof obj.map === 'object') return obj;
    } catch (e) {}
    return null;
  };

  R._savePresenceSnapshot = function (snap) {
    var serialized = JSON.stringify(snap);
    if (this.tiankongPresenceCachePath && typeof this._writeFileUtf8 === 'function') {
      this._writeFileUtf8(this.tiankongPresenceCachePath, serialized);
    }
    try { setItem(this.presenceSnapKey, serialized); } catch (e) {}
  };

  R._updatePresenceEntry = function (id, info) {
    id = String(id || '');
    if (!id) return;
    var snap = this._readPresenceSnapshot() || { ts: 0, map: {} };
    snap.map[id] = info;
    snap.ts = Date.now();
    this._savePresenceSnapshot(snap);
  };

  R.refreshPresenceSnapshot = function (items) {
    var list = Array.isArray(items) ? items : this.items(false);
    var map = {};
    this.clearPresenceCache && this.clearPresenceCache();
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var id = String(it && it.id || '');
      if (!id) continue;
      if (id === 'rule-repo') {
        map[id] = {
          installed: true,
          version: String(this.tiankongLocalVersion || '').replace(/^V/i, ''),
          build: Number(this.build || 0),
          channel: String(this.tiankongReleaseChannel || 'stable'),
          isLocalFirst: true
        };
        continue;
      }
      var info = this.inspectHostRule ? this.inspectHostRule(it) : null;
      if (info && typeof info === 'object') {
        map[id] = info;
        if (this._presenceCache) this._presenceCache[id] = !!info.installed;
      }
    }
    var snap = { ts: Date.now(), map: map };
    this._savePresenceSnapshot(snap);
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
    var hasPresenceScan = !!(presSnap && Number(presSnap.ts || 0) > 0);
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

      var verInfo = this.resolvedVersionInfo(it);
      var chMeta = isGroup ? this.channelMeta(it) : null;
      var chList = chMeta && Array.isArray(chMeta.channels) ? chMeta.channels : [];
      var stableCh = null, testCh = null;
      for (var sci = 0; sci < chList.length; sci++) {
        var cc = chList[sci];
        if (!cc) continue;
        if (String(cc.channel || '') === 'stable' && !stableCh) stableCh = cc;
        else if (String(cc.channel || '') === 'test' && !testCh) testCh = cc;
      }

      // Aggregate install record across parent id AND all channel ids (fixes javdb-v3 vs javdb-v3-test split!)
      var bestRec = instMap[id] || null;
      for (var rci = 0; rci < chList.length; rci++) {
        var cid = String(chList[rci] && chList[rci].id || '');
        if (!cid || cid === id || !instMap[cid]) continue;
        var cr = instMap[cid];
        if (!bestRec || Number(cr.time || 0) > Number(bestRec.time || 0)) bestRec = cr;
      }

      // Read rich host presence entry (backward compatible with legacy boolean snapshots)
      var hasHostPres = Object.prototype.hasOwnProperty.call(presMap, id);
      var rawPres = hasHostPres ? presMap[id] : null;
      var hostObj = (rawPres && typeof rawPres === 'object') ? rawPres : (rawPres === true ? { installed: true } : (rawPres === false ? { installed: false } : null));
      var isInstalled = isSelf || (hostObj ? !!hostObj.installed : !!bestRec);

      // Determine true local version/build/channel: host inspection > aggregated import record
      var localVer = '';
      var localBuild = 0;
      var localCh = '';
      if (isSelf) {
        localVer = String(this.tiankongLocalVersion || '').replace(/^V/i, '');
        localBuild = Number(this.build || 0);
        localCh = String(this.tiankongReleaseChannel || 'stable');
      } else if (isInstalled) {
        if (hostObj && hostObj.version) {
          localVer = String(hostObj.version);
          localBuild = Number(hostObj.build || 0);
          localCh = String(hostObj.channel || channelOfVer(localVer));
        } else if (bestRec && bestRec.version) {
          localVer = String(bestRec.version);
          localBuild = Number(bestRec.build || 0);
          localCh = String(bestRec.channel || channelOfVer(localVer));
        }
        if (!localBuild && hostObj && hostObj.build) localBuild = Number(hostObj.build || 0);
        if (!localCh && hostObj && hostObj.channel) localCh = String(hostObj.channel || '');
      }

      // Channel-aware update detection (never falsely prompts stable users for test, always checks test users for newer test!)
      var targetCh = null;
      var targetVer = verInfo.compareVer || it.version;
      var targetBuild = 0;
      if (isGroup && chList.length) {
        if (localCh === 'test' && testCh) {
          targetCh = testCh;
        } else if (localCh === 'stable' && stableCh) {
          targetCh = stableCh;
        } else if (testCh && !stableCh) {
          targetCh = testCh;
        } else if (stableCh && !testCh) {
          targetCh = stableCh;
        } else if (testCh && stableCh) {
          // Unknown local channel: compare against newer channel when localVer is known
          targetCh = localVer && this.versionCmp(String(testCh.version || ''), String(stableCh.version || '')) > 0 ? testCh : stableCh;
        }
        if (targetCh) {
          targetVer = String(targetCh.version || targetVer);
          targetBuild = Number(targetCh.build || targetCh.ruleVersion || 0);
        }
      }

      var isUpdate = false;
      if (!isSelf && isInstalled && localVer) {
        var cmp = this.versionCmp(targetVer, localVer);
        if (cmp > 0) isUpdate = true;
        else if (cmp === 0 && targetBuild > 0 && localBuild > 0 && targetBuild > localBuild && !isLegacyDateBuild(localBuild)) {
          isUpdate = true;
        }
        // If user is on test channel and stable has strictly higher semantic version, also flag update
        if (!isUpdate && localCh === 'test' && stableCh && stableCh !== targetCh && stableCh.version) {
          if (this.versionCmp(String(stableCh.version), localVer) > 0) {
            isUpdate = true;
            targetCh = stableCh;
            targetVer = String(stableCh.version);
          }
        }
      }
      if (isInstalled) stats.installed++;
      if (isUpdate) stats.updates++;

      var statusLabel = isSelf ? ('当前 ' + this.tiankongLocalVersion) : (isUpdate ? '可更新' : (isInstalled ? '已安装' : '未安装'));
      var cardVerDisplay = isSelf
        ? ('本地 ' + this.tiankongLocalVersion)
        : (isUpdate ? ('v' + localVer + ' → v' + targetVer) : (isInstalled && localVer ? ('v' + localVer) : verInfo.display));

      var channels = [];
      if (isGroup) {
        for (var j = 0; j < chList.length; j++) {
          var c = chList[j];
          var chRaw = this.channelInstallRaw(it, c);
          var chKey = String(c.channel || '');
          var chVer = String(c.version || '');
          var chBuild = Number(c.build || c.ruleVersion || 0);
          var isChCurrent = false, isChNewer = false;
          if (isInstalled && localVer && (localCh === chKey || (!localCh && chList.length === 1))) {
            var cCmp = this.versionCmp(chVer, localVer);
            if (cCmp === 0 && !(chBuild > 0 && localBuild > 0 && chBuild > localBuild && !isLegacyDateBuild(localBuild))) isChCurrent = true;
            else if (cCmp > 0 || (cCmp === 0 && chBuild > localBuild && !isLegacyDateBuild(localBuild))) isChNewer = true;
          }
          channels.push({
            channel: chKey,
            label: chKey === 'stable' ? '正式版' : (chKey === 'test' ? '测试版' : (chKey === 'local' ? '本地版' : String(c.label || chKey || '版本'))),
            recommended: !!c.recommended || chKey === 'stable',
            version: String(c.displayVersion || c.version || '--'),
            updatedAt: String(c.updatedAt || ''),
            desc: String(c.desc || ''),
            highlights: Array.isArray(c.highlights) ? c.highlights.slice(0, 5) : [],
            isCurrent: isChCurrent,
            isNewer: isChNewer,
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
        version: cardVerDisplay,
        targetVersion: targetVer,
        distSummary: verInfo.distSummary,
        localVersion: isSelf ? ('本地 ' + this.tiankongLocalVersion) : (localVer ? ('v' + localVer + (localCh === 'test' ? '（测试）' : (localCh === 'stable' ? '（正式）' : ''))) : (isInstalled ? '已安装（旧版壳）' : '未安装')),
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
      hasPresenceScan: hasPresenceScan,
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
        scanPresence: this.workspaceStaticAction('scanPresence'),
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
        + (!DATA.hasPresenceScan ? '<div class="tk-panel" style="margin:6px 0 8px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px"><span style="font-size:12px;color:var(--tk-muted)">尚未扫描本机已装规则，点击校准统计与更新提示</span><button class="tk-act" data-static="scanPresence">扫描</button></div>' : '')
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
              + '<div class="tk-ch-top"><div class="tk-ch-badges"><span class="tk-tag ' + badgeCls + '">' + esc(ch.label) + '</span>' + (ch.isCurrent ? '<span class="tk-tag green">当前已安装</span>' : (ch.isNewer ? '<span class="tk-tag amber">有新版</span>' : (ch.recommended ? '<span class="tk-tag green">推荐</span>' : ''))) + '</div><span class="tk-ch-date">' + esc(ch.updatedAt || '') + '</span></div>'
              + '<div class="tk-ch-ver">' + esc(ch.version) + '</div>'
              + (ch.desc ? '<div class="tk-ch-desc">' + esc(ch.desc) + '</div>' : '')
              + (hlHtml ? '<div class="tk-ch-hl">' + hlHtml + '</div>' : '')
              + '<button class="tk-ch-btn ' + (ch.isNewer || ch.recommended ? 'pri' : '') + '" data-ch-import="' + i + '" data-pid="' + esc(p.id) + '">' + (ch.isCurrent ? '重新导入此版本' : (ch.isNewer ? '更新到此版本' : '导入此版本')) + '</button>'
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
      html += '<button class="tk-ch-btn pri" style="margin:0 0 8px" data-static="scanPresence">扫描本机已装规则并检查更新</button>';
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
        + '<button class="tk-menu-item" data-static="scanPresence"><div><div class="tk-menu-t">扫描本机已安装规则（离线校准）</div><div class="tk-menu-d">直接读取手机端已装小程序与真实版本，立即修正统计与更新提示</div></div><span class="tk-menu-arr">›</span></button>'
        + '<button class="tk-menu-item" data-native-page="hiker://page/ruleRepoCategory?rule=&simple=true&view=installed" data-native-title="已安装规则"><div><div class="tk-menu-t">已安装规则（查看列表）</div><div class="tk-menu-d">按需浏览本机已安装小程序</div></div><span class="tk-menu-arr">›</span></button>'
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
