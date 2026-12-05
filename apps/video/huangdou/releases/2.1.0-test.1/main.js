/* Tiankong 黄豆短剧 Local-First Core V2.1.0-test.1 (Build 21001) — 100% local, zero GitHub runtime dependency. */

(function(){

var HuangDouCoreV182=(function(){
  var instance=null;
  var EMBEDDED_CORE="\nconst hddj = {\n    title: '黄豆短剧',\n    version: '20260818-v1.8.2',\n    defaultHost: 'https://hddj.tv',\n    ua: 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',\n    categories: [\n        {name:'独家原创', path:'/category/yuandou/'},\n        {name:'魔改短剧', path:'/category/mgdj/'},\n        {name:'AI漫剧', path:'/category/ai/'},\n        {name:'二次元', path:'/category/erciyuan/'},\n        {name:'擦边短剧', path:'/category/cbdj/'},\n        {name:'真人短剧', path:'/category/real/'},\n        {name:'黑料', path:'/category/heiliao/'},\n        {name:'专题合集', path:'/topic/'}\n    ],\n    host: function(){\n        let h = getItem('hddj_host', this.defaultHost) || this.defaultHost;\n        return String(h).replace(/\\/+$/,'');\n    },\n    headers: function(ref){\n        return {\n            'User-Agent': this.ua,\n            'Referer': ref || (this.host() + '/'),\n            'Accept': 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8'\n        };\n    },\n    req: function(path, opts){\n        let url = /^https?:\\/\\//i.test(path) ? path : this.host() + path;\n        opts = opts || {};\n        opts.headers = Object.assign({}, this.headers(opts.referer), opts.headers || {});\n        return request(url, opts);\n    },\n    abs: function(u){\n        if(!u) return '';\n        u=String(u).replace(/&amp;/g,'&');\n        if(/^https?:\\/\\//i.test(u)) return u;\n        if(u.indexOf('//')===0) return 'https:'+u;\n        return this.host() + (u.charAt(0)==='/' ? u : '/'+u);\n    },\n    imgUrl: function(u){\n        // 参考已验证正常的阅读源：列表 img.dm-card-img@src、详情 a.dm-detail-poster img@src 直接使用。\n        return this.abs(u);\n    },\n    clean: function(v){\n        if(v==null) return '';\n        return String(v)\n            .replace(/<script[\\s\\S]*?<\\/script>/gi,' ')\n            .replace(/<style[\\s\\S]*?<\\/style>/gi,' ')\n            .replace(/<[^>]+>/g,' ')\n            .replace(/&nbsp;/gi,' ')\n            .replace(/&amp;/gi,'&')\n            .replace(/&quot;/gi,'\"')\n            .replace(/&#39;|&apos;/gi,\"'\")\n            .replace(/&lt;/gi,'<')\n            .replace(/&gt;/gi,'>')\n            .replace(/\\s+/g,' ')\n            .trim();\n    },\n    maskText: function(v){\n        let s=this.clean(v);\n        // 只处理界面显示文本，不改变 URL / ID / 播放参数。\n        let words = decodeURIComponent('%E5%81%B7%E6%8B%8D|%E6%97%A0%E7%A0%81|%E4%B9%B1%E4%BC%A6|%E8%B0%83%E6%95%99|%E6%80%A7%E7%88%B1|%E5%BC%BA%E5%A5%B8|%E6%B7%AB|%E8%82%8F%E4%BA%A4|%E5%86%85%E5%B0%84|%E9%A2%9C%E5%B0%84|%E6%BD%AE%E5%90%B9|%E8%90%9D%E8%8E%89|%E7%86%9F%E5%A5%B3|%E5%B0%91%E5%A6%87|%E4%BA%BA%E5%A6%BB|%E5%8F%A3%E4%BA%A4|%E6%80%A7%E4%BA%A4');\n        try{\n            return s.replace(new RegExp(words,'g'),function(m){return Array.from(m).join('\\u200B');});\n        }catch(e){return s;}\n    },\n    attr: function(s, name){\n        let m=String(s||'').match(new RegExp(name+'=[\"\\\\\\']([^\"\\\\\\']*)[\"\\\\\\']','i'));\n        return m?m[1]:'';\n    },\n    textByClass: function(s, cls){\n        let m=String(s||'').match(new RegExp('<[^>]+class=[\"\\\\\\'][^\"\\\\\\']*'+cls+'[^\"\\\\\\']*[\"\\\\\\'][^>]*>([\\\\s\\\\S]*?)<\\\\/[^>]+>','i'));\n        return m?this.clean(m[1]):'';\n    },\n    parseCards: function(html){\n        let out=[], seen={};\n        let re=/<article\\b[^>]*class=[\"'][^\"']*\\bdm-card\\b[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/article>/gi, m;\n        while((m=re.exec(html||''))){\n            let b=m[0];\n            let idm=b.match(/data-article-id=[\"']([^\"']+)[\"']/i);\n            let lm=b.match(/href=[\"']([^\"']*\\/series\\/details\\/[^\"']+\\.html)[\"']/i);\n            if(!lm) continue;\n            let url=this.abs(lm[1]);\n            let id=idm?idm[1]:(url.match(/\\/series\\/details\\/([^/.]+)\\.html/i)||[])[1]||url;\n            if(seen[id]) continue;\n            seen[id]=1;\n            let title='';\n            let tm=b.match(/class=[\"'][^\"']*dm-card-title[^\"']*[\"'][\\s\\S]*?<a[^>]*>([\\s\\S]*?)<\\/a>/i);\n            if(tm) title=this.maskText(tm[1]);\n            if(!title){\n                let am=b.match(/aria-label=[\"']([^\"']+)[\"']/i);\n                title=this.maskText(am?am[1]:'未命名');\n            }\n            // 先锁定完整 img 标签，再独立读取 src，避免误抓 onerror 里的 this.src 占位图。\n            let imgTag=b.match(/<img\\b[^>]*class=[\"'][^\"']*dm-card-img[^\"']*[\"'][^>]*>/i);\n            let img=imgTag?this.abs(this.attr(imgTag[0],'src')):'';\n            let heat=this.textByClass(b,'dm-card-heat-text');\n            let sub=this.textByClass(b,'dm-card-sub');\n            let ep='';\n            let epm=b.match(/class=[\"'][^\"']*dm-ep-badge[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/span>/i);\n            if(epm) ep=this.clean(epm[1]);\n            let tags=[];\n            let tr=/<a\\b[^>]*class=[\"'][^\"']*\\bdm-tag\\b[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/a>/gi, t;\n            while((t=tr.exec(b))) tags.push(this.maskText(t[1]));\n            out.push({id:id,title:title,url:url,img:img,heat:heat,sub:this.maskText(sub),ep:ep,tags:tags});\n        }\n        return out;\n    },\n    parseTopics: function(html){\n        let out=[], seen={};\n        let re=/<a\\b([^>]*class=[\"'][^\"']*\\bdm-topic-card\\b[^\"']*[\"'][^>]*)>([\\s\\S]*?)<\\/a>/gi,m;\n        while((m=re.exec(html||''))){\n            let attrs=m[1], body=m[2];\n            let href=this.attr(attrs,'href');\n            if(!href)continue;\n            let url=this.abs(href);\n            if(seen[url])continue;\n            seen[url]=1;\n\n            let title=this.attr(attrs,'title');\n            if(!title){\n                let tm=body.match(/class=[\"'][^\"']*dm-topic-name[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/h3>/i);\n                title=tm?this.maskText(tm[1]):'专题';\n            }else title=this.maskText(title);\n\n            let img='';\n            let it=body.match(/<img\\b[^>]*class=[\"'][^\"']*dm-topic-cover[^\"']*[\"'][^>]*>/i);\n            if(it)img=this.abs(this.attr(it[0],'src'));\n\n            let count='';\n            let cm=body.match(/class=[\"'][^\"']*dm-topic-count[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/span>/i);\n            if(cm)count=this.clean(cm[1]);\n\n            let desc='';\n            let dm=body.match(/class=[\"'][^\"']*dm-topic-desc[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/p>/i);\n            if(dm)desc=this.maskText(dm[1]);\n\n            out.push({title:title,url:url,img:img,count:count,desc:desc});\n        }\n        return out;\n    },\n    topicCard: function(x){\n        let poster=this.imgUrl(x.img);\n        return {\n            title:x.title,\n            desc:[x.count,x.desc].filter(Boolean).join(' · '),\n            pic_url:poster,\n            img:poster,\n            url:'hiker://page/hddjTopic?rule=&simple=true',\n            col_type:'movie_2',\n            extra:{\n                lineVisible:false,\n                pageTitle:x.title,\n                title:x.title,\n                hddj_topic_url:x.url\n            }\n        };\n    },\n\n    parseDetail: function(html, url){\n        let title='';\n        let m=html.match(/<h2\\b[^>]*class=[\"'][^\"']*dm-detail-title[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/h2>/i);\n        if(m) title=this.maskText(m[1]);\n        if(!title){\n            m=html.match(/<meta\\s+property=[\"']og:title[\"']\\s+content=[\"']([^\"']+)[\"']/i);\n            if(m) title=this.maskText(m[1].replace(/\\s*-\\s*[^-]+$/,''));\n        }\n        let img='';\n        // 详情海报也先截取 dm-detail-poster 内的 img 标签，再读真正 src。\n        m=html.match(/<a\\b[^>]*class=[\"'][^\"']*dm-detail-poster[^\"']*[\"'][\\s\\S]*?(<img\\b[^>]*>)/i);\n        if(m&&m[1]) img=this.abs(this.attr(m[1],'src'));\n        if(!img){\n            m=html.match(/<meta\\s+property=[\"']og:image[\"']\\s+content=[\"']([^\"']+)[\"']/i);\n            if(m) img=this.abs(m[1]);\n        }\n        let desc='';\n        m=html.match(/class=[\"'][^\"']*dm-detail-desc[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/p>/i);\n        if(m) desc=this.maskText(m[1].replace(/^\\s*剧情简介[:：]\\s*/,''));\n        if(!desc){\n            m=html.match(/<meta\\s+name=[\"']description[\"']\\s+content=[\"']([^\"']+)[\"']/i);\n            if(m) desc=this.maskText(m[1]);\n        }\n        let meta='';\n        m=html.match(/class=[\"'][^\"']*dm-detail-meta[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/p>/i);\n        if(m) meta=this.maskText(m[1]);\n        let heat='';\n        m=html.match(/class=[\"'][^\"']*dm-detail-heat[^\"']*[\"'][\\s\\S]*?<span>([^<]+)<\\/span>/i);\n        if(m) heat=this.clean(m[1]);\n\n        let id=(String(url).match(/\\/series\\/details\\/([^/.]+)\\.html/i)||[])[1]||'';\n        let eps=[];\n        let er=/<a\\b([^>]*class=[\"'][^\"']*\\bdm-ep\\b[^\"']*[\"'][^>]*)>([\\s\\S]*?)<\\/a>/gi,e;\n        while((e=er.exec(html))){\n            let attrs=e[1], body=e[2];\n            let no=this.attr(attrs,'data-ep') || this.clean(body).replace(/\\D+/g,'');\n            if(!no) continue;\n            let free=this.attr(attrs,'data-ep-free');\n            let method=this.attr(attrs,'data-pay-method');\n            let price=this.attr(attrs,'data-pay-price');\n            let locked=free==='0' || /\\bis-locked\\b/i.test(attrs);\n            eps.push({no:parseInt(no),locked:locked,method:method,price:price});\n        }\n        // 某些页面未渲染选集时，从 JSON-LD 的 VideoObject 补齐免费第一集。\n        if(!eps.length){\n            let cr=/\"name\":\"第(\\d+)集\"[\\s\\S]{0,500}?\"contentUrl\":\"([^\"]+)\"/g,c;\n            while((c=cr.exec(html))) eps.push({no:parseInt(c[1]),locked:false,method:'',price:'0'});\n        }\n        eps.sort((a,b)=>a.no-b.no);\n        return {id:id,title:title||'短剧详情',img:img,desc:desc,meta:meta,heat:heat,eps:eps,url:url};\n    },\n    section: function(title, sub){\n        title=this.maskText(title); sub=this.maskText(sub||'');\n        return {\n            title:'▌ '+title+(sub?'  '+sub:''),\n            url:'hiker://empty',\n            col_type:'text_1',\n            extra:{lineVisible:false}\n        };\n    },\n    compactHeat: function(v){\n        v=String(v||'').replace(/热度/g,'').trim();\n        return v.replace(/\\.0(?=万|亿)/g,'');\n    },\n    hotSort: function(list){\n        function n(v){\n            let s=String(v||'').replace(/热度/g,'').trim(), m=1;\n            if(s.indexOf('亿')>=0)m=100000000;\n            else if(s.indexOf('万')>=0)m=10000;\n            let x=parseFloat(s.replace(/[^\\d.]/g,''))||0;\n            return x*m;\n        }\n        return (list||[]).slice().sort((a,b)=>n(b.heat)-n(a.heat));\n    },\n    detailHeader: function(d,x){\n        let poster=this.imgUrl(x.img);\n        let meta=[];\n        if(x.meta)meta.push(x.meta);\n        if(x.heat)meta.push('🔥'+String(x.heat).replace(/热度/g,''));\n\n        // 使用独立左图详情卡，不让海报/标题组件侵入系统标题栏。\n        d.push({\n            title:x.title,\n            desc:meta.join(' · '),\n            pic_url:poster,\n            img:poster,\n            url:poster || 'hiker://empty',\n            col_type:'movie_1_left_pic',\n            extra:{lineVisible:false}\n        });\n    },\n    card: function(x, col){\n        let meta=[];\n        if(x.ep)meta.push(x.ep);\n        if(x.heat)meta.push('🔥'+this.compactHeat(x.heat));\n        if(x.tags&&x.tags.length)meta.push(x.tags[0]);\n        let poster=this.imgUrl(x.img);\n        return {\n            title:x.title,\n            desc:meta.join(' · '),\n            pic_url:poster,\n            img:poster,\n            url:'hiker://page/hddjDetail?rule=&simple=true',\n            col_type:col||'movie_2',\n            extra:{\n                lineVisible:false,\n                title:x.title,\n                pageTitle:x.title,\n                hddj_url:x.url\n            }\n        };\n    },\n    saveHistory: function(x){\n        try{\n            let a=JSON.parse(getItem('hddj_history','[]')); if(!Array.isArray(a))a=[];\n            a=a.filter(v=>v&&v.url!==x.url);\n            a.unshift({title:x.title,img:x.img,url:x.url,heat:x.heat||'',ep:x.ep||'',tags:x.tags||[]});\n            if(a.length>80)a=a.slice(0,80);\n            setItem('hddj_history',JSON.stringify(a));\n        }catch(e){}\n    },\n    getFavs: function(){\n        try{let a=JSON.parse(getItem('hddj_favs','[]'));return Array.isArray(a)?a:[];}catch(e){return [];}\n    },\n    getSearchHistory: function(){\n        try{let a=JSON.parse(getItem('hddj_search_history','[]'));return Array.isArray(a)?a:[];}catch(e){return [];}\n    },\n    saveSearchHistory: function(k){\n        k=String(k||'').trim(); if(!k)return;\n        let a=this.getSearchHistory().filter(x=>x!==k);\n        a.unshift(k); if(a.length>10)a=a.slice(0,10);\n        setItem('hddj_search_history',JSON.stringify(a));\n    },\n    episodeGroupSize: function(){\n        let n=parseInt(getItem('hddj_ep_group','30')||'30');\n        return n>0?n:30;\n    },\n    isFav: function(url){return this.getFavs().some(x=>x&&x.url===url);},\n    toggleFav: function(x){\n        let a=this.getFavs(), yes=a.some(v=>v&&v.url===x.url);\n        a=a.filter(v=>v&&v.url!==x.url);\n        if(!yes)a.unshift(x);\n        setItem('hddj_favs',JSON.stringify(a));\n        return !yes;\n    },\n    modeBtn: function(d,title,id){\n        let now=getMyVar('hddj_mode','home'), active=now===id;\n        d.push({\n            title:active?'““””<b><font color=#FFFFFF>'+title+'</font></b>':'‘‘’’<font color=#777785>'+title+'</font>',\n            url:$('#noLoading#').lazyRule((id)=>{\n                putMyVar('hddj_mode',id);\n                refreshPage(false);\n                return 'hiker://empty';\n            },id),\n            col_type:'scroll_button',\n            extra:{\n                backgroundColor:active?'#F2BC3B':'#08777785',\n                lineVisible:false\n            }\n        });\n    },\n    home: function(){\n        setPageTitle('黄豆短剧');\n        let d=[];\n        let mode=getMyVar('hddj_mode','home');\n\n        if(MY_PAGE===1){\n            // 原站式首屏：搜索框 + 横向分类，首屏不塞工具按钮。\n            d.push({\n                title:'请输入内容',\n                url:$('hiker://empty?page=fypage&kw=').rule(()=>{$.require('hddj').searchPage();}),\n                col_type:'input',\n                extra:{titleVisible:false}\n            });\n\n            this.modeBtn(d,'首页','home');\n            this.categories.forEach((c,i)=>this.modeBtn(d,c.name,'cat'+i));\n            d.push({col_type:'blank_block'});\n\n            // 高频工具固定在顶部，分类之后、内容之前。\n            d.push({\n                title:'♡ 收藏',\n                url:$('#noLoading#').lazyRule(()=>{putMyVar('hddj_mode','fav');refreshPage(false);return 'hiker://empty';}),\n                col_type:'text_3',\n                extra:{lineVisible:false}\n            });\n            d.push({\n                title:'🕘 历史',\n                url:$('#noLoading#').lazyRule(()=>{putMyVar('hddj_mode','history');refreshPage(false);return 'hiker://empty';}),\n                col_type:'text_3',\n                extra:{lineVisible:false}\n            });\n            d.push({\n                title:'⚙ 设置',\n                url:$('#noLoading#').lazyRule(()=>{putMyVar('hddj_mode','settings');refreshPage(false);return 'hiker://empty';}),\n                col_type:'text_3',\n                extra:{lineVisible:false}\n            });\n            d.push({col_type:'blank_block'});\n        }\n\n        try{\n            if(mode==='settings'){\n                this.settings(d);\n            }else if(mode==='fav'){\n                this.localList(d,'fav');\n            }else if(mode==='history'){\n                this.localList(d,'history');\n            }else if(mode.indexOf('cat')===0){\n                let idx=parseInt(mode.substring(3));\n                let c=this.categories[idx]||this.categories[0];\n                if(c.path==='/topic/') this.topicIndex(d);\n                else this.listPage(d,c.path,c.name,false);\n            }else{\n                this.homeFeed(d);\n            }\n        }catch(e){\n            d.push({\n                title:'加载失败',\n                desc:String(e.message||e),\n                url:'hiker://empty',\n                col_type:'text_center_1'\n            });\n        }\n\n\n\n        setResult(d);\n    },\n    homeFeed: function(d){\n        if(MY_PAGE>1)return;\n\n        let html=this.req('/');\n        let list=this.parseCards(html)||[];\n        if(!list.length){\n            d.push({title:'暂无内容',url:'hiker://empty',col_type:'text_center_1'});\n            return;\n        }\n\n        // 继续观看只显示最近三部，做成横向海报，不抢首屏。\n        try{\n            let his=JSON.parse(getItem('hddj_history','[]'));\n            if(Array.isArray(his)&&his.length){\n                let cont=his.filter(v=>v&&v.url).slice(0,3);\n                if(cont.length){\n                    d.push(this.section('继续观看',''));\n                    cont.forEach(v=>{\n                        if(v&&v.img)v.img=String(v.img).replace(/@Referer=.*$/,'');\n                        d.push(this.card(v,'movie_3'));\n                    });\n                    d.push({col_type:'blank_block'});\n                }\n            }\n        }catch(ignore){}\n\n        // 从首页现有内容里按热度自动挑推荐，不增加额外请求。\n        let hot=this.hotSort(list).slice(0,6);\n        if(hot.length){\n            d.push(this.section('热门推荐','高热短剧'));\n            hot.forEach(x=>d.push(this.card(x,'movie_3')));\n            d.push({col_type:'blank_block'});\n        }\n\n        // 原站核心体验：最新短剧双列海报墙。\n        d.push(this.section('最新短剧',''));\n        list.forEach(x=>d.push(this.card(x,'movie_2')));\n    },\n    topicIndex: function(d){\n        if(MY_PAGE>1)return;\n        let html=this.req('/topic/');\n        let list=this.parseTopics(html)||[];\n        d.push(this.section('专题合集',list.length?list.length+' 个专题':''));\n        if(!list.length){\n            d.push({\n                title:'暂无专题',\n                desc:'没有解析到专题卡片',\n                url:'hiker://empty',\n                col_type:'text_center_1'\n            });\n            return;\n        }\n        list.forEach(x=>d.push(this.topicCard(x)));\n    },\n    listPage: function(d,path,title){\n        if(MY_PAGE>1)return;\n        let html='',list=[];\n        try{\n            html=this.req(path);\n            list=this.parseCards(html)||[];\n        }catch(e){\n            d.push(this.section(title,'加载异常'));\n            d.push({\n                title:'当前分类加载失败',\n                desc:String(e.message||e),\n                url:'hiker://empty',\n                col_type:'text_center_1'\n            });\n            return;\n        }\n\n        d.push(this.section(title,''));\n        if(!list.length){\n            d.push({\n                title:'暂无内容',\n                desc:'当前分类没有解析到短剧',\n                url:'hiker://empty',\n                col_type:'text_center_1'\n            });\n            return;\n        }\n\n        list.forEach(x=>d.push(this.card(x,'movie_2')));\n    },\n    localList: function(d,type){\n        let a=[];\n        if(type==='fav') a=this.getFavs();\n        else{try{a=JSON.parse(getItem('hddj_history','[]'));}catch(e){a=[];}}\n        d.push(this.section(type==='fav'?'我的收藏':'观看历史',''));\n        if(!a.length){d.push({title:'暂无内容',url:'hiker://empty',col_type:'text_center_1'});return;}\n        a.forEach(x=>{\n            if(x&&x.img)x.img=String(x.img).replace(/@Referer=.*$/,'');\n            d.push(this.card(x,'movie_2'));\n        });\n    },\n    searchPage: function(){\n        setPageTitle('搜索');\n        let d=[];\n        let kw=getParam('kw')||getMyVar('hddj_search_kw','');\n\n        if(MY_PAGE===1){\n            d.push({\n                title:'搜索短剧、剧情、关键词',\n                url:$.toString((k)=>{putMyVar('hddj_search_kw',k);refreshPage(false);},'input'),\n                col_type:'input',\n                extra:{\n                    defaultValue:kw,\n                    onChange:$.toString((v)=>{putMyVar('hddj_search_kw',v);})\n                }\n            });\n\n            let his=this.getSearchHistory();\n            if(his.length){\n                d.push(this.section('搜索历史',''));\n                his.forEach(k=>d.push({\n                    title:this.maskText(k),\n                    url:$('#noLoading#').lazyRule((k)=>{putMyVar('hddj_search_kw',k);refreshPage(false);return 'hiker://empty';},k),\n                    col_type:'scroll_button',\n                    extra:{lineVisible:false}\n                }));\n                d.push({\n                    title:'清空',\n                    url:$('#noLoading#').lazyRule(()=>{setItem('hddj_search_history','[]');refreshPage(false);return 'toast://搜索历史已清空';}),\n                    col_type:'scroll_button',\n                    extra:{lineVisible:false}\n                });\n                d.push({col_type:'blank_block'});\n            }\n        }\n\n        kw=getMyVar('hddj_search_kw',kw);\n        if(!kw){\n            d.push({title:'输入关键词开始搜索',url:'hiker://empty',col_type:'text_center_1'});\n            setResult(d); return;\n        }\n\n        this.saveSearchHistory(kw);\n        try{\n            let html=this.req('/search/?keyword='+encodeURIComponent(kw));\n            let list=this.parseCards(html);\n            d.push(this.section('搜索结果',list.length+' 条'));\n            list.forEach(x=>d.push(this.card(x,'movie_2')));\n            if(!list.length)d.push({title:'暂无搜索结果',url:'hiker://empty',col_type:'text_center_1'});\n        }catch(e){\n            d.push({title:'搜索失败',desc:String(e.message||e),url:'hiker://empty',col_type:'text_center_1'});\n        }\n        setResult(d);\n    },\n    topicPage: function(url,title){\n        let d=[];\n        try{\n            let html=this.req(url);\n            let list=this.parseCards(html)||[];\n\n            let head=title||'专题';\n            let hm=html.match(/<h1\\b[^>]*class=[\"'][^\"']*dm-topic-title[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/h1>/i);\n            if(hm)head=this.maskText(hm[1]);\n\n            setPageTitle(head);\n\n            let intro='';\n            let im=html.match(/<div\\b[^>]*class=[\"'][^\"']*dm-topic-desc[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/div>/i)\n                || html.match(/<p\\b[^>]*class=[\"'][^\"']*dm-topic-desc[^\"']*[\"'][^>]*>([\\s\\S]*?)<\\/p>/i);\n            if(im)intro=this.maskText(im[1]);\n\n            if(intro){\n                d.push(this.section('专题简介',''));\n                d.push({title:intro,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});\n            }\n\n            d.push(this.section('专题短剧',list.length?list.length+' 部':''));\n            if(!list.length){\n                d.push({title:'当前专题暂无短剧',url:'hiker://empty',col_type:'text_center_1'});\n            }else{\n                list.forEach(x=>d.push(this.card(x,'movie_2')));\n            }\n        }catch(e){\n            setPageTitle(title||'专题');\n            d.push({\n                title:'专题加载失败',\n                desc:String(e.message||e),\n                url:'hiker://empty',\n                col_type:'text_center_1'\n            });\n        }\n        setResult(d);\n    },\n    detail: function(url){\n        let d=[];\n        try{\n            let html=this.req(url);\n            let x=this.parseDetail(html,url);\n            // 交给海阔系统标题栏做单行省略，避免人工截断长度在不同屏幕上不一致。\n            setPageTitle(x.title);\n            this.saveHistory({title:x.title,img:x.img,url:x.url,heat:x.heat,ep:x.meta,tags:[]});\n\n            this.detailHeader(d,x);\n\n            let fav=this.isFav(x.url);\n            let firstFree=x.eps.length?x.eps.find(e=>!e.locked):null;\n            let last=parseInt(getItem('hddj_last_'+x.id,'0')||'0');\n            let target=last>0?last:(firstFree?firstFree.no:0);\n\n            d.push({\n                title:fav?'❤ 已收藏':'♡ 收藏',\n                url:$('#noLoading#').lazyRule((obj)=>{let n=$.require('hddj').toggleFav(obj);refreshPage(false);return 'toast://'+(n?'已收藏':'已取消收藏');},{title:x.title,img:x.img,url:x.url,heat:x.heat,ep:x.meta,tags:[]}),\n                col_type:'text_3',extra:{lineVisible:false}\n            });\n            if(target){\n                d.push({\n                    title:last>0?'▶ 第'+last+'集':'▶ 播放',\n                    url:$('#noLoading#').lazyRule((id,ep)=>$.require('hddj').play(id,ep),x.id,target),\n                    col_type:'text_3',extra:{lineVisible:false}\n                });\n            }else{\n                d.push({title:'▶ 暂无免费集',url:'hiker://empty',col_type:'text_3',extra:{lineVisible:false}});\n            }\n            d.push({\n                title:getItem('hddj_reverse','0')==='1'?'⇅ 倒序':'⇅ 正序',\n                url:$('#noLoading#').lazyRule(()=>{setItem('hddj_reverse',getItem('hddj_reverse','0')==='1'?'0':'1');refreshPage(false);return 'hiker://empty';}),\n                col_type:'text_3',extra:{lineVisible:false}\n            });\n            if(x.desc){\n                d.push(this.section('简介',''));\n                d.push({title:x.desc,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});\n            }\n            if(x.eps.length){\n                d.push(this.section('选集',x.eps.length+' 集'));\n\n                let rev=getItem('hddj_reverse','0')==='1';\n                let eps=x.eps.slice(); if(rev)eps.reverse();\n                let last=parseInt(getItem('hddj_last_'+x.id,'0')||'0');\n\n                if(last>0){\n                    d.push({\n                        title:'▶ 上次看到第 '+last+' 集',\n                        url:$('#noLoading#').lazyRule((id,ep)=>$.require('hddj').play(id,ep),x.id,last),\n                        col_type:'text_1',\n                        extra:{lineVisible:false}\n                    });\n                }\n\n                // 长剧分组选集，避免几十上百集把详情页拉得过长。\n                let gs=this.episodeGroupSize();\n                let groups=Math.ceil(eps.length/gs);\n                let gkey='hddj_ep_group_now_'+x.id;\n                let gi=parseInt(getMyVar(gkey,'0')||'0');\n                if(gi<0||gi>=groups)gi=0;\n\n                if(groups>1){\n                    for(let g=0;g<groups;g++){\n                        let st=g*gs+1, ed=Math.min((g+1)*gs,eps.length);\n                        d.push({\n                            title:g===gi?'““””<b><font color=#FFFFFF>'+st+'-'+ed+'</font></b>':st+'-'+ed,\n                            url:$('#noLoading#').lazyRule((k,g)=>{putMyVar(k,String(g));refreshPage(false);return 'hiker://empty';},gkey,g),\n                            col_type:'scroll_button',\n                            extra:{backgroundColor:g===gi?'#F2BC3B':'#08777785',lineVisible:false}\n                        });\n                    }\n                    d.push({col_type:'blank_block'});\n                }\n\n                let show=groups>1?eps.slice(gi*gs,Math.min((gi+1)*gs,eps.length)):eps;\n                show.forEach(ep=>{\n                    let label='第'+ep.no+'集';\n                    if(ep.locked) label+=' 🔒';\n                    let current=last===ep.no;\n                    let watched=last>0 && ep.no<last && !ep.locked;\n                    if(current)label='▶ '+label;\n                    else if(watched)label='✓ '+label;\n\n                    d.push({\n                        title:label,\n                        url:ep.locked\n                            ? $('hiker://empty').lazyRule((u)=>'webRule://'+u,this.host()+'/watch/details/'+x.id+'.html?ep='+ep.no)\n                            : $('#noLoading#').lazyRule((id,no)=>$.require('hddj').play(id,no),x.id,ep.no),\n                        col_type:'text_3',\n                        extra:{lineVisible:false}\n                    });\n                });\n            }\n            let rel=this.parseCards(html).filter(v=>v&&v.url!==x.url).slice(0,6);\n            if(rel.length){\n                d.push(this.section('猜你喜欢','推荐'));\n                rel.forEach(v=>d.push(this.card(v,'movie_3')));\n            }\n            // 官网入口弱化到最后，只用于需要账号权限的场景。\n            d.push({col_type:'blank_block'});\n            d.push({title:'官网',desc:'登录 / 购买 / 解锁',url:'webRule://'+url,col_type:'text_center_1',extra:{lineVisible:false}});\n        }catch(e){\n            setPageTitle('详情加载失败');\n            d.push({title:'加载失败',desc:String(e.message||e),url:'hiker://empty',col_type:'text_center_1'});\n        }\n        setResult(d);\n    },\n    play: function(id, ep){\n        try{\n            // 先建立访客身份；站点会用同域 Cookie 维持会话。\n            try{this.req('/account/guest',{method:'POST',body:'',headers:{'Content-Type':'application/json'}});}catch(ignore){}\n            let txt=this.req('/play/token?r='+encodeURIComponent(id)+'&s='+encodeURIComponent(ep),{headers:{'Accept':'application/json'}});\n            let o=JSON.parse(txt||'{}');\n            if(!o.t) return 'toast://未取得播放令牌，可能是付费集或会话失效';\n            setItem('hddj_last_'+id,String(ep));\n            return this.host()+'/play/'+id+'/'+ep+'.m3u8?t='+encodeURIComponent(o.t)+'#isVideo=true#';\n        }catch(e){\n            return 'toast://播放失败：'+String(e.message||e);\n        }\n    },\n    settings: function(d){\n        d.push(this.section('设置','黄豆短剧'));\n        d.push({\n            title:'站点域名',\n            desc:this.host(),\n            url:$('#noLoading#').lazyRule(()=>{\n                let ops=['https://hddj.tv','https://hdmgdj.tv','https://huangdoudj.com'];\n                return 'select://'+JSON.stringify({title:'选择站点域名',options:ops,selectedIndex:Math.max(0,ops.indexOf($.require('hddj').host())),col:1,js:$.toString(()=>{setItem('hddj_host',input);refreshPage(false);toast('已切换域名');})});\n            }),col_type:'text_1'\n        });\n        d.push({\n            title:'卡片布局',desc:getItem('hddj_col','movie_2')==='movie_3'?'三列':'双列',\n            url:$('#noLoading#').lazyRule(()=>{\n                let ops=['movie_2','movie_3'];\n                return 'select://'+JSON.stringify({title:'列表布局',options:ops,selectedIndex:Math.max(0,ops.indexOf(getItem('hddj_col','movie_2'))),col:2,js:$.toString(()=>{setItem('hddj_col',input);refreshPage(false);})});\n            }),col_type:'text_1'\n        });\n        d.push({\n            title:'选集分组',\n            desc:getItem('hddj_ep_group','30')+' 集 / 组',\n            url:$('#noLoading#').lazyRule(()=>{\n                let now=getItem('hddj_ep_group','30');\n                let ops=['20','30','40','50'];\n                return 'select://'+JSON.stringify({\n                    title:'每组选集数量',\n                    options:ops,\n                    selectedIndex:Math.max(0,ops.indexOf(now)),\n                    col:2,\n                    js:$.toString(()=>{setItem('hddj_ep_group',input);refreshPage(false);})\n                });\n            }),\n            col_type:'text_1'\n        });\n        d.push({title:'文本兼容处理',desc:'已开启 · 仅处理显示文本，不改播放/接口参数',url:'toast://动态标题、简介等仅在显示层做兼容处理',col_type:'text_1'});\n        d.push({\n            title:'封面解析模式',\n            desc:'精确读取 img.src · 已规避 onerror 占位图干扰',\n            url:'toast://列表读取 img.dm-card-img 的真实 src；详情读取 dm-detail-poster 内 img 的真实 src',\n            col_type:'text_1'\n        });\n        d.push({\n            title:'接口测试',desc:this.host()+'/play/token',\n            url:$('#noLoading#').lazyRule(()=>{\n                try{let s=$.require('hddj').req('/');return 'toast://主页访问正常，长度 '+String(s.length);}catch(e){return 'toast://访问失败：'+String(e.message||e);}\n            }),col_type:'text_1'\n        });\n        d.push({\n            title:'清空观看历史',url:$('#noLoading#').lazyRule(()=>{setItem('hddj_history','[]');refreshPage(false);return 'toast://历史已清空';}),col_type:'text_1'\n        });\n        d.push({\n            title:'恢复默认设置',url:$('#noLoading#').lazyRule(()=>{clearItem('hddj_host');clearItem('hddj_col');clearItem('hddj_reverse');clearItem('hddj_ep_group');clearItem('hddj_search_history');refreshPage(false);return 'toast://已恢复默认设置';}),col_type:'text_center_1'\n        });\n        d.push({title:'版本 '+this.version,desc:'v1.8.2 · 设置入口上移 / 收藏历史设置常驻顶部 / 专题合集 / 热门推荐 / 双列海报墙 / 独立详情页 / 搜索历史 / 分组选集',url:'hiker://empty',col_type:'long_text'});\n    }\n};\n$.exports = hddj;\n";
  function module(){
    if(instance)return instance;
    var old=$.exports;
    eval(EMBEDDED_CORE);
    var core=$.exports;
    $.exports=old;
    if(!core||typeof core!=="object")throw new Error("黄豆短剧本地核心导出失败");
    instance=core;
    return instance;
  }
  return{build:"1.8.2-embedded",module:module};
})();

/* 黄豆短剧 Native UI Base 1.9.0-test.2 */
var HuangDouUIV190=(function(){
  var V='1.9.0-test.2';
  /* Local inline SVG icons */
  var DESIGN={brand:'#F2BC3B',active:'#FFF3D4',muted:'#7C8494',icons:{"library":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20x%3D%227%22%20y%3D%229%22%20width%3D%2222%22%20height%3D%2220%22%20rx%3D%225%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%2235%22%20y%3D%229%22%20width%3D%2222%22%20height%3D%2220%22%20rx%3D%225%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2235%22%20width%3D%2222%22%20height%3D%2220%22%20rx%3D%225%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3Crect%20x%3D%2235%22%20y%3D%2235%22%20width%3D%2222%22%20height%3D%2220%22%20rx%3D%225%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3C%2Fsvg%3E","topic":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20d%3D%22M10%2015a5%205%200%200%201%205-5h34a5%205%200%200%201%205%205v34a5%205%200%200%201-5%205H15a5%205%200%200%201-5-5z%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M20%2024h24M20%2033h24M20%2042h15%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E","mine":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2223%22%20r%3D%2211%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M13%2054c2-11%209-17%2019-17s17%206%2019%2017%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E","settings":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%229%22%20fill%3D%22none%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M32%208v7M32%2049v7M8%2032h7M49%2032h7M15%2015l5%205M44%2044l5%205M49%2015l-5%205M20%2044l-5%205%22%20stroke%3D%22%23F2BC3B%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E"}};
  function enc(v){return encodeURIComponent(String(v==null?'':v));}
  function qp(n,d){try{var v=getParam(n);return v==null||v===''?d:v;}catch(e){return d;}}
  function page(path,p){var u='hiker://page/'+path+'?rule=&simple=true';p=p||{};Object.keys(p).forEach(function(k){if(p[k]!=null&&String(p[k])!=='')u+='&'+enc(k)+'='+enc(p[k]);});return u;}
  function section(c,t,s,u){return{title:c.maskText(t),desc:s?c.maskText(s):(u?'更多 ›':''),url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function line(){return{col_type:'line_blank'};}
  function blank(){return{col_type:'blank_block'};}
  function empty(t,d){return{title:t||'暂无内容',desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function card(c,x,col){x=x||{};var poster=c.imgUrl(x.img||''),meta=[];if(x.ep)meta.push(x.ep);if(x.heat)meta.push('热度 '+c.compactHeat(x.heat));if(x.tags&&x.tags.length)meta.push(c.maskText(x.tags[0]));return{title:c.maskText(x.title||'未命名'),desc:meta.join(' · '),img:poster,pic_url:poster,url:page('hddjDetail',{hddj_url:x.url||'',hddj_title:x.title||'',hddj_cover:poster}),col_type:col||getItem('hddj_col_v190','movie_3'),extra:{lineVisible:false,hddj_url:x.url||'',hddj_title:x.title||'',hddj_cover:poster}};}
  function topicCard(c,x){x=x||{};var poster=c.imgUrl(x.img||'');return{title:c.maskText(x.title||'专题'),desc:[x.count,c.maskText(x.desc||'')].filter(Boolean).join(' · '),img:poster,pic_url:poster,url:page('hddjTopic',{hddj_topic_url:x.url||'',hddj_title:x.title||''}),col_type:'movie_2',extra:{lineVisible:false,hddj_topic_url:x.url||'',hddj_title:x.title||''}};}
  function quick(d,t,img,u){d.push({title:t,img:img,url:u,col_type:'icon_small_4',extra:{lineVisible:false}});}
  function stateUrl(key,value,clearKeys){return $('#noLoading#').lazyRule(function(k,v,cks){putMyVar(k,String(v));try{var a=JSON.parse(cks||'[]');for(var i=0;i<a.length;i++)clearMyVar(a[i]);}catch(e){}refreshPage(false);return'hiker://empty';},key,String(value),JSON.stringify(clearKeys||[]));}
  function chip(title,on,url,col){return{title:title,url:url,col_type:col||'flex_button',extra:{backgroundColor:on?DESIGN.active:'',lineVisible:false}};}
  return{version:V,design:DESIGN,enc:enc,qp:qp,page:page,section:section,line:line,blank:blank,empty:empty,card:card,topicCard:topicCard,quick:quick,stateUrl:stateUrl,chip:chip};
})();


/* 黄豆短剧 PlaybackAdapter 1.9.0-test.4 */
var HuangDouPlaybackV190=(function(){
  var V='1.9.0-test.4',KEY='hddj_play_strategy_v4',DIAG='hddj_play_diag_v4';
  function strategy(){var s=getItem(KEY,'direct');return /^(direct|web)$/.test(s)?s:'direct';}
  function saveDiag(o){try{o=o||{};o.time=new Date().getTime();setItem(DIAG,JSON.stringify(o));}catch(e){}}
  function diag(){try{return JSON.parse(getItem(DIAG,'{}')||'{}');}catch(e){return{};}}
  function episodePage(c,id,ep){return c.host()+'/watch/details/'+encodeURIComponent(id)+'.html?ep='+encodeURIComponent(ep);}
  function cookie(c){try{return String(getCookie(c.host())||'');}catch(e){return'';}}
  function tokenOnce(c,id,ep){
    var txt=c.req('/play/token?r='+encodeURIComponent(id)+'&s='+encodeURIComponent(ep),{headers:{'Accept':'application/json','Cache-Control':'no-cache'}}),o={};
    try{o=JSON.parse(txt||'{}');}catch(e){throw new Error('播放令牌响应不是 JSON');}
    return o&&o.t?String(o.t):'';
  }
  function token(c,id,ep){
    var t='';
    try{t=tokenOnce(c,id,ep);}catch(ignore){}
    if(t)return t;
    try{c.req('/account/guest',{method:'POST',body:'',headers:{'Content-Type':'application/json','Cache-Control':'no-cache'}});}catch(ignore2){}
    return tokenOnce(c,id,ep);
  }
  function headers(c,id,ep){
    var h={'User-Agent':c.ua,'Referer':episodePage(c,id,ep)},ck=cookie(c);
    if(ck)h.Cookie=ck;
    return h;
  }
  function headerValue(v){return String(v||'').replace(/;/g,'；；');}
  function playerUrl(url,h){
    var a=['User-Agent@'+headerValue(h['User-Agent']),'Referer@'+headerValue(h.Referer)];
    if(h.Cookie)a.push('Cookie@'+headerValue(h.Cookie));
    return url+';{'+a.join('&&')+'}';
  }
  function probe(c,url,id,ep){
    var h=headers(c,id,ep),raw=fetch(url,{headers:h,timeout:8000,withHeaders:true}),pack=null,body='',hs={};
    try{pack=JSON.parse(String(raw||''));}catch(e){}
    if(pack&&typeof pack==='object'&&pack.body!=null){body=String(pack.body||'');hs=pack.headers||{};}else body=String(raw||'');
    var ok=/^\s*#EXTM3U/i.test(body),sample=body.replace(/\s+/g,' ').slice(0,180),auth=/登录|會員|会员|金币|购买|付费|解锁|未授权|无权限|權限|forbidden|unauthorized|payment/i.test(body);
    return{ok:ok,auth:auth,html:/^\s*<!doctype html|^\s*<html/i.test(body),sample:sample,headers:hs,requestHeaders:h};
  }
  function authPrompt(c,id,ep,locked,msg){
    var ref=episodePage(c,id,ep),text=locked?'该集被官网标记为锁定内容，当前会话未取得可播放 HLS。是否打开官网完成登录/购买？':'当前站点会话未取得可播放 HLS。是否打开官网检查账号/权限？';
    saveDiag({ok:false,stage:'AUTH_FAIL',route:'official-web',strategy:strategy(),id:String(id),ep:Number(ep)||0,host:c.host(),locked:!!locked,error:String(msg||'')});
    return'confirm://'+text+'.js:'+JSON.stringify('web://'+ref);
  }
  function play(c,id,ep,locked){
    id=String(id||'').trim();ep=parseInt(ep||0);locked=!!locked;
    if(!id||!(ep>0)){saveDiag({ok:false,stage:'NO_SOURCE',route:'none',strategy:strategy(),id:id,ep:ep});return'toast://缺少剧集播放参数';}
    if(strategy()==='web')return'web://'+episodePage(c,id,ep);
    try{
      var t=token(c,id,ep);
      if(!t)return authPrompt(c,id,ep,locked,'未取得播放令牌');
      var u=c.host()+'/play/'+encodeURIComponent(id)+'/'+encodeURIComponent(ep)+'.m3u8?t='+encodeURIComponent(t),p=null;
      try{p=probe(c,u,id,ep);}catch(pe){
        var hh=headers(c,id,ep);setItem('hddj_last_'+id,String(ep));
        saveDiag({ok:true,stage:'PROBE_ERROR',route:'token-direct-with-session',strategy:'direct',id:id,ep:ep,host:c.host(),locked:locked,cookie:!!hh.Cookie,error:String(pe.message||pe)});
        return playerUrl(u,hh);
      }
      if(!p.ok){
        if(locked||p.auth||p.html)return authPrompt(c,id,ep,locked,p.sample||'媒体响应不是 HLS');
        saveDiag({ok:false,stage:'HLS_FAIL',route:'probe',strategy:'direct',id:id,ep:ep,host:c.host(),locked:locked,cookie:!!p.requestHeaders.Cookie,error:p.sample||'媒体响应不是 HLS'});
        return'toast://该集媒体响应不是有效 HLS，已记录播放诊断';
      }
      setItem('hddj_last_'+id,String(ep));
      saveDiag({ok:true,stage:'READY',route:'token-direct-with-session',strategy:'direct',id:id,ep:ep,host:c.host(),locked:locked,cookie:!!p.requestHeaders.Cookie,lines:1});
      return playerUrl(u,p.requestHeaders);
    }catch(e){
      saveDiag({ok:false,stage:'TOKEN_FAIL',route:'none',strategy:'direct',id:id,ep:ep,host:c.host(),locked:locked,error:String(e.message||e)});
      return'toast://播放失败：'+String(e.message||e);
    }
  }
  return{version:V,strategyKey:KEY,diagKey:DIAG,strategy:strategy,diag:diag,play:play,episodePage:episodePage};
})();


/* 黄豆短剧 Content Pages 1.9.0-test.1 */
var HuangDouContentV190=(function(){
  var U=HuangDouUIV190,D=U.design;
  var HOME='hddj_home_tab_v190',LIB='hddj_library_cat_v190',MINE='hddj_mine_tab_v190';
  var CATS=[
    {id:'yuandou',name:'独家原创',path:'/category/yuandou/'},
    {id:'up-zhubo',name:'博主专区',path:'/category/up-zhubo/'},
    {id:'vip-zone',name:'会员专区',path:'/category/vip-zone/'},
    {id:'brand',name:'厂牌专区',path:'/category/brand/'},
    {id:'mgdj',name:'魔改短剧',path:'/category/mgdj/'},
    {id:'ai',name:'AI漫剧',path:'/category/ai/'},
    {id:'erciyuan',name:'二次元',path:'/category/erciyuan/'},
    {id:'cbdj',name:'擦边短剧',path:'/category/cbdj/'},
    {id:'real',name:'真人短剧',path:'/category/real/'},
    {id:'heiliao',name:'黑料',path:'/category/heiliao/'}
  ];
  function catById(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i];return CATS[0];}
  function libraryEntry(id){return $('#noLoading#').lazyRule(function(v){putMyVar('hddj_library_cat_v190',String(v||'yuandou'));return'hiker://page/hddjLibrary?rule=&simple=true';},id||'yuandou');}
  function searchBox(c,d){d.push({title:'搜索短剧、剧情、关键词',col_type:'input',url:$.toString(function(){var w=String(input||'').trim();if(!w)return'toast://请输入关键词';putMyVar('hddj_search_kw',w);$.require('hddj').saveSearchHistory(w);return'hiker://page/hddjSearch?rule=&simple=true&kw='+encodeURIComponent(w);}),extra:{defaultValue:'',titleVisible:true,onChange:$.toString(function(){})}});}
  function header(c,d){
    searchBox(c,d);
    [['recommend','推荐'],['mgdj','魔改'],['ai','AI漫'],['real','真人']].forEach(function(a){d.push(U.chip(a[1],getMyVar(HOME,'recommend')===a[0],U.stateUrl(HOME,a[0]),'text_4'));});
    d.push(U.blank());
    U.quick(d,'片库',D.icons.library,U.page('hddjLibrary'));
    U.quick(d,'专题',D.icons.topic,U.page('hddjTopic',{index:'1'}));
    U.quick(d,'我的',D.icons.mine,U.page('hddjMine'));
    U.quick(d,'设置',D.icons.settings,U.page('hddjSettings'));
    d.push(U.line());
  }
  function continueWatching(c,d){try{var a=JSON.parse(getItem('hddj_history','[]')||'[]');if(Array.isArray(a)&&a.length){a=a.filter(function(x){return x&&x.url;}).slice(0,3);if(a.length){d.push(U.section(c,'继续观看','最近 '+a.length+' 部'));a.forEach(function(x){d.push(U.card(c,x,'movie_3'));});d.push(U.line());}}}catch(e){}
  }
  function recommendation(c,d){
    var html=c.req('/'),list=c.parseCards(html)||[];
    continueWatching(c,d);
    var hot=c.hotSort(list).slice(0,6);
    if(hot.length){d.push(U.section(c,'热门推荐','按当前热度'));hot.forEach(function(x){d.push(U.card(c,x,'movie_3'));});d.push(U.line());}
    d.push(U.section(c,'最近更新',list.length?list.length+' 部':''));
    list.forEach(function(x){d.push(U.card(c,x,'movie_3'));});
    if(!list.length)d.push(U.empty('首页暂无内容','稍后重试或进入片库'));
  }
  function categoryFeed(c,d,id){var cat=catById(id),html=c.req(cat.path),list=c.parseCards(html)||[];d.push(U.section(c,cat.name,'分类精选',libraryEntry(cat.id)));list.forEach(function(x){d.push(U.card(c,x,'movie_3'));});if(!list.length)d.push(U.empty('当前分类暂无内容'));}
  function home(c){var d=[],pg=MY_PAGE||1;setPageTitle('黄豆短剧');try{if(pg===1)header(c,d);if(pg>1){setResult(d);return;}var t=getMyVar(HOME,'recommend');if(t==='recommend')recommendation(c,d);else categoryFeed(c,d,t);}catch(e){d.push(U.empty('页面加载失败',String(e.message||e)));}setResult(d);}
  function library(c){var d=[],pg=MY_PAGE||1,catId=getMyVar(LIB,'yuandou')||'yuandou',cat=catById(catId);setPageTitle('短剧片库');try{if(pg===1){d.push(U.section(c,'全部分类','点击后原地切换'));CATS.forEach(function(x){d.push(U.chip(c.maskText(x.name),cat.id===x.id,U.stateUrl(LIB,x.id),'flex_button'));});d.push(U.line());d.push(U.section(c,cat.name,'全部作品'));}if(pg>1){setResult(d);return;}var list=c.parseCards(c.req(cat.path))||[];list.forEach(function(x){d.push(U.card(c,x,getItem('hddj_col_v190','movie_3')));});if(!list.length)d.push(U.empty('当前分类暂无内容','可切换其它分类'));}catch(e){d.push(U.empty('片库加载失败',String(e.message||e)));}setResult(d);}
  function topics(c){var d=[],pg=MY_PAGE||1;setPageTitle('专题合集');if(pg>1){setResult(d);return;}try{var a=c.parseTopics(c.req('/topic/'))||[];d.push(U.section(c,'专题合集',a.length?a.length+' 个专题':''));a.forEach(function(x){d.push(U.topicCard(c,x));});if(!a.length)d.push(U.empty('暂无专题','没有解析到专题卡片'));}catch(e){d.push(U.empty('专题加载失败',String(e.message||e)));}setResult(d);}
  function search(c){var d=[],pg=MY_PAGE||1,kw=String(U.qp('kw',getMyVar('hddj_search_kw',''))||'').trim();if(kw)putMyVar('hddj_search_kw',kw);setPageTitle('搜索');if(pg>1){setResult(d);return;}d.push({title:'搜索短剧、剧情、关键词',col_type:'input',url:$.toString(function(){var w=String(input||'').trim();if(!w)return'toast://请输入关键词';putMyVar('hddj_search_kw',w);$.require('hddj').saveSearchHistory(w);refreshPage(false);return'hiker://empty';}),extra:{defaultValue:kw,titleVisible:true,onChange:$.toString(function(){})}});try{if(!kw){var his=c.getSearchHistory();if(his.length){d.push(U.section(c,'最近搜索','点击直接搜索'));his.forEach(function(w){d.push(U.chip(c.maskText(w),false,$('#noLoading#').lazyRule(function(x){putMyVar('hddj_search_kw',x);refreshPage(false);return'hiker://empty';},w),'flex_button'));});}else d.push(U.empty('输入关键词开始搜索'));setResult(d);return;}c.saveSearchHistory(kw);var list=c.parseCards(c.req('/search/?keyword='+encodeURIComponent(kw)))||[];d.push(U.section(c,'搜索结果',list.length+' 条'));list.forEach(function(x){d.push(U.card(c,x,'movie_3'));});if(!list.length)d.push(U.empty('暂无搜索结果','尝试更短的关键词'));}catch(e){d.push(U.empty('搜索失败',String(e.message||e)));}setResult(d);}
  function mine(c){var d=[],mode=getMyVar(MINE,'fav')||'fav';setPageTitle('我的');d.push(U.chip('收藏',mode==='fav',U.stateUrl(MINE,'fav'),'text_2'));d.push(U.chip('历史',mode==='history',U.stateUrl(MINE,'history'),'text_2'));d.push(U.line());try{var a=[];if(mode==='fav')a=c.getFavs();else{try{a=JSON.parse(getItem('hddj_history','[]')||'[]');}catch(e){a=[];}}if(!Array.isArray(a))a=[];d.push(U.section(c,mode==='fav'?'我的收藏':'观看历史',a.length+' 条'));a.forEach(function(x){d.push(U.card(c,x,'movie_3'));});if(!a.length)d.push(U.empty(mode==='fav'?'还没有收藏':'还没有观看记录'));}catch(e){d.push(U.empty('读取本地记录失败',String(e.message||e)));}setResult(d);}
  return{version:'1.9.0-test.1',home:home,library:library,topics:topics,search:search,mine:mine,libraryEntry:libraryEntry};
})();


/* 黄豆短剧 Detail / Topic / Settings 1.9.0-test.5 */
var HuangDouDetailV190=(function(){
  var U=HuangDouUIV190,D=U.design;
  function navParam(name,def){
    try{if(typeof MY_PARAMS==='object'&&MY_PARAMS&&MY_PARAMS[name]!=null&&String(MY_PARAMS[name])!=='')return String(MY_PARAMS[name]);}catch(e){}
    return String(U.qp(name,def==null?'':def)||'');
  }
  function safeHttp(c,raw){raw=String(raw||'').trim();if(!raw)return '';if(/^https?:\/\//i.test(raw))return raw;if(raw.charAt(0)==='/')return c.abs(raw);return '';}
  function groupSize(){var n=parseInt(getItem('hddj_ep_group_v190','30')||'30');if(n<20)n=20;if(n>60)n=60;return n;}
  function detail(c,p){
    var d=[],raw=navParam('hddj_url',''),url=safeHttp(c,raw),hint=navParam('hddj_title','');
    if(!url){setPageTitle(hint||'详情加载失败');setResult([U.empty('详情地址无效','请返回列表重新进入')]);return;}
    try{
      var html=c.req(url),x=c.parseDetail(html,url);setPageTitle(x.title);c.saveHistory({title:x.title,img:x.img,url:x.url,heat:x.heat,ep:x.meta,tags:[]});
      var poster=c.imgUrl(x.img),meta=[];if(x.meta)meta.push(x.meta);if(x.heat)meta.push('热度 '+c.compactHeat(x.heat));
      d.push({title:x.title,desc:meta.join(' · '),img:poster,pic_url:poster,url:poster||'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});
      var last=parseInt(getItem('hddj_last_'+x.id,'0')||'0'),target=last>0?last:(x.eps.length?x.eps[0].no:0),fav=c.isFav(x.url),targetEp=null;
      for(var ti=0;ti<x.eps.length;ti++){if(x.eps[ti].no===target){targetEp=x.eps[ti];break;}}
      if(target)d.push({title:(targetEp&&targetEp.locked)?('【锁】第 '+target+' 集 · 付费/解锁'):(last>0?'继续第 '+last+' 集':'立即播放'),url:$('#noLoading#').lazyRule(function(id,ep,locked){return $.require('hddj').play(id,ep,locked);},x.id,target,!!(targetEp&&targetEp.locked)),col_type:'text_center_1',extra:{backgroundColor:D.active,lineVisible:false}});
      if(x.desc){d.push(U.line());d.push(U.section(c,'剧情简介',''));d.push({title:x.desc,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});}
      if(x.eps.length){
        d.push(U.line());
        var reverse=getItem('hddj_reverse_v190','0')==='1',eps=x.eps.slice();if(reverse)eps.reverse();
        d.push({title:'选集',desc:'共 '+x.eps.length+' 集 · '+(reverse?'倒序':'正序')+'（点击切换） · 【锁】为官网付费/需授权内容',url:$('#noLoading#').lazyRule(function(){setItem('hddj_reverse_v190',getItem('hddj_reverse_v190','0')==='1'?'0':'1');refreshPage(false);return'hiker://empty';}),col_type:'text_1',extra:{lineVisible:false}});
        var gs=groupSize(),groups=Math.ceil(eps.length/gs),gk='hddj_ep_group_v190_'+x.id,gi=parseInt(getMyVar(gk,'0')||'0');if(gi<0||gi>=groups)gi=0;
        if(groups>1){for(var g=0;g<groups;g++){var st=g*gs+1,ed=Math.min((g+1)*gs,eps.length);d.push(U.chip(st+'-'+ed,g===gi,U.stateUrl(gk,String(g)),'flex_button'));}d.push(U.blank());}
        var show=groups>1?eps.slice(gi*gs,Math.min((gi+1)*gs,eps.length)):eps;
        show.forEach(function(ep){
          var current=last===ep.no,label=ep.locked?('【锁】第'+ep.no+'集'):('第'+ep.no+'集');
          d.push({title:label,url:$('#noLoading#').lazyRule(function(id,no,locked){return $.require('hddj').play(id,no,locked);},x.id,ep.no,!!ep.locked),col_type:'text_4',extra:{backgroundColor:current?D.active:'',lineVisible:false}});
        });
      }
      var rel=c.parseCards(html).filter(function(v){return v&&v.url!==x.url;}).slice(0,6);if(rel.length){d.push(U.line());d.push(U.section(c,'猜你喜欢','相关短剧'));rel.forEach(function(v){d.push(U.card(c,v,'movie_3'));});}
      d.push(U.line());
      d.push({title:fav?'取消本地收藏':'加入本地收藏',url:$('#noLoading#').lazyRule(function(obj){var on=$.require('hddj').toggleFav(obj);refreshPage(false);return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');},{title:x.title,img:x.img,url:x.url,heat:x.heat,ep:x.meta,tags:[]}),col_type:'text_center_1',extra:{lineVisible:false}});
      d.push({title:'官网 / 登录解锁',url:url,col_type:'text_center_1',extra:{lineVisible:false}});
    }catch(e){setPageTitle(hint||'详情加载失败');d.push(U.empty('详情加载失败',String(e.message||e)));}
    setResult(d);
  }
  function topic(c){
    if(U.qp('index','')==='1')return HuangDouContentV190.topics(c);
    var d=[],raw=navParam('hddj_topic_url',''),url=safeHttp(c,raw),title=navParam('hddj_title','专题');if(!url){setPageTitle('专题合集');return HuangDouContentV190.topics(c);}try{var html=c.req(url),list=c.parseCards(html)||[],head=title,hm=html.match(/<h1\b[^>]*class=["'][^"']*dm-topic-title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i);if(hm)head=c.maskText(hm[1]);setPageTitle(head);var intro='',im=html.match(/<div\b[^>]*class=["'][^"']*dm-topic-desc[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)||html.match(/<p\b[^>]*class=["'][^"']*dm-topic-desc[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);if(im)intro=c.maskText(im[1]);if(intro){d.push(U.section(c,'专题简介',''));d.push({title:intro,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});d.push(U.line());}d.push(U.section(c,'专题短剧',list.length+' 部'));list.forEach(function(x){d.push(U.card(c,x,'movie_3'));});if(!list.length)d.push(U.empty('当前专题暂无短剧'));}catch(e){setPageTitle(title||'专题');d.push(U.empty('专题加载失败',String(e.message||e)));}setResult(d);
  }
  function settings(c,p){
    var d=[];setPageTitle('设置');d.push(U.section(c,'体验','界面与选集'));
    d.push({title:'片库布局',desc:getItem('hddj_col_v190','movie_3')==='movie_3'?'三列海报':'双列卡片',url:$('#noLoading#').lazyRule(function(){var ops=['三列海报','双列卡片'];return'select://'+JSON.stringify({title:'片库布局',options:ops,selectedIndex:getItem('hddj_col_v190','movie_3')==='movie_3'?0:1,col:2,js:$.toString(function(){setItem('hddj_col_v190',input==='三列海报'?'movie_3':'movie_2');refreshPage(false);})});}),col_type:'text_1'});
    d.push({title:'选集分组',desc:groupSize()+' 集 / 组',url:$('#noLoading#').lazyRule(function(){var ops=['20','30','40','50','60'];return'select://'+JSON.stringify({title:'每组选集数量',options:ops,selectedIndex:Math.max(0,ops.indexOf(getItem('hddj_ep_group_v190','30'))),col:3,js:$.toString(function(){setItem('hddj_ep_group_v190',input);refreshPage(false);})});}),col_type:'text_1'});
    d.push(U.line());d.push(U.section(c,'播放','会话保持与 HLS 预检'));
    var st=p.strategy(),name=st==='web'?'网页兼容':'会话直连（推荐）';
    d.push({title:'播放策略',desc:name,url:$('#noLoading#').lazyRule(function(){var ops=['会话直连（推荐）','网页兼容'];var now=getItem('hddj_play_strategy_v4','direct'),idx=now==='web'?1:0;return'select://'+JSON.stringify({title:'播放策略',options:ops,selectedIndex:idx,col:1,js:$.toString(function(){setItem('hddj_play_strategy_v4',input==='网页兼容'?'web':'direct');refreshPage(false);})});}),col_type:'text_1'});
    var dg=p.diag(),summary=dg&&dg.stage?(String(dg.stage)+' · '+String(dg.route||'')+(dg.ep?' · 第'+dg.ep+'集':'')):'暂无播放记录';d.push({title:'最近播放诊断',desc:summary,url:'toast://'+('stage='+(dg.stage||'NONE')+' route='+(dg.route||'')+(dg.ep?' ep='+dg.ep:'')+(dg.locked?' locked=1':'')+(dg.cookie?' cookie=1':'')+(dg.error?' error='+dg.error:'')),col_type:'text_1'});
    d.push({title:'账号 / 会员会话',desc:(function(){try{return getCookie(c.host())?'已检测到站点 Cookie · 点击打开官网':'未检测到登录会话 · 点击打开官网';}catch(e){return'点击打开官网登录/会员页面';}})(),url:'web://'+c.host()+'/',col_type:'text_1'});
    d.push(U.line());d.push(U.section(c,'网络','站点线路'));
    d.push({title:'当前域名',desc:c.host(),url:$('#noLoading#').lazyRule(function(){var ops=['https://hddj.tv','https://hdmgdj.tv','https://huangdoudj.com'];return'select://'+JSON.stringify({title:'站点域名',options:ops,selectedIndex:Math.max(0,ops.indexOf($.require('hddj').host())),col:1,js:$.toString(function(){setItem('hddj_host',input);refreshPage(false);})});}),col_type:'text_1'});
    d.push({title:'自动选择可用线路',desc:'仅点击时探测，不阻塞启动',url:$('#noLoading#').lazyRule(function(hosts,ua){for(var i=0;i<hosts.length;i++){try{var s=request(hosts[i]+'/',{timeout:5000,headers:{'User-Agent':ua}});if(String(s||'').indexOf('dm-card')>=0||String(s||'').indexOf('黄豆')>=0){setItem('hddj_host',hosts[i]);refreshPage(false);return'toast://已切换到 '+hosts[i];}}catch(e){}}return'toast://暂未找到可用线路';},['https://hddj.tv','https://hdmgdj.tv','https://huangdoudj.com'],c.ua),col_type:'text_1'});
    d.push(U.line());d.push(U.section(c,'本地数据','清理与恢复'));
    d.push({title:'清空观看历史',url:$('#noLoading#').lazyRule(function(){setItem('hddj_history','[]');return'toast://观看历史已清空';}),col_type:'text_1'});
    d.push({title:'清空搜索历史',url:$('#noLoading#').lazyRule(function(){setItem('hddj_search_history','[]');return'toast://搜索历史已清空';}),col_type:'text_1'});
    d.push({title:'恢复 1.9 默认设置',url:$('#noLoading#').lazyRule(function(){clearItem('hddj_col_v190');clearItem('hddj_ep_group_v190');clearItem('hddj_reverse_v190');clearItem('hddj_play_strategy_v2');clearItem('hddj_play_strategy_v3');clearItem('hddj_play_strategy_v4');clearMyVar('hddj_home_tab_v190');clearMyVar('hddj_library_cat_v190');clearMyVar('hddj_mine_tab_v190');refreshPage(false);return'toast://已恢复默认设置';}),col_type:'text_center_1'});
    d.push({title:'版本 1.9.0-test.5',desc:'付费/需授权剧集统一显示 🔒；播放协议继续沿用 Test4 会话保持 + Token + HLS 预检，不绕过官网权限',url:'hiker://empty',col_type:'long_text'});setResult(d);
  }
  return{version:'2.0.0-local',detail:detail,topic:topic,settings:settings};
})();


/* 黄豆短剧 1.9.0-test.6 composed runtime */
var HuangDouRemoteRuntime=(function(){
  var instance=null;
  function module(){
    if(instance)return instance;
    if(typeof HuangDouCoreV182!=='object'||typeof HuangDouUIV190!=='object'||typeof HuangDouPlaybackV190!=='object'||typeof HuangDouContentV190!=='object'||typeof HuangDouDetailV190!=='object')throw new Error('黄豆短剧 1.9 模块未完整加载');
    var c=HuangDouCoreV182.module(),p=HuangDouPlaybackV190;
    c.version='2.1.0-test.1 (Build 21001)';c.localCorePath="hiker://files/tiankong/黄豆短剧/main.js";
    c.home=function(){return HuangDouContentV190.home(c);};
    c.library=function(){return HuangDouContentV190.library(c);};
    c.search=function(){return HuangDouContentV190.search(c);};
    c.searchPage=c.search;
    c.mine=function(){return HuangDouContentV190.mine(c);};
    c.topics=function(){return HuangDouContentV190.topics(c);};
    c.topicPage=function(){return HuangDouDetailV190.topic(c);};
    c.detail=function(){return HuangDouDetailV190.detail(c,p);};
    c.settings=function(){return HuangDouDetailV190.settings(c,p);};
    c.play=function(id,ep,locked){return p.play(c,id,ep,locked);};
    instance=c;return instance;
  }
  return{build:21001,version:'2.1.0-test.1',local:true,corePath:"hiker://files/tiankong/黄豆短剧/main.js",module:module};
})();



(function(){
  var LIVE_DOMAINS = ['https://hddj.tv','https://hdmgdj.tv','https://huangdoudj.com','https://huangdoudj.net','https://huangdoudj.tv','https://aihddj.net','https://hdshort.tv'];
  function imgMode(){ return getItem('hddj_img_mode_v210', 'proxy') === 'direct' ? 'direct' : 'proxy'; }
  function isBadImg(u){ return !u || /placeholder|\.svg(?:\?|$)/i.test(String(u)); }

  /* Upgrade core.parseDetail & playback.play once runtime module is created */
  var origRuntimeMod = HuangDouRemoteRuntime.module;
  HuangDouRemoteRuntime.module = function(){
    var mod = origRuntimeMod.apply(this, arguments);
    if(!mod || mod.__v210Patched) return mod;
    mod.__v210Patched = true;

    var origParseDetail = mod.parseDetail;
    mod.parseDetail = function(html, url){
      var x = origParseDetail ? origParseDetail.call(this, html, url) : { id:'', title:'', img:'', desc:'', meta:'', heat:'', url:url, eps:[] };
      var s = String(html || '');

      /* 1. Robust ID extraction: /series/details/, /watch/details/, data-rid, data-video-src */
      if(!x.id){
        var im = String(url||'').match(/\/(?:series|watch)\/details\/([^/.?#]+)/i)
          || s.match(/data-rid=["']([a-zA-Z0-9_-]{8,})["']/i)
          || s.match(/data-video-src=["']\/play\/([^/"']+)\//i);
        if(im && im[1]) x.id = im[1];
      }

      /* 2. Robust Cover extraction: prefer site /cdn-img/ proxy (og:image) in proxy mode, else direct cover */
      var ogImg = '', ogM = s.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || s.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
      if(ogM && ogM[1]) ogImg = this.abs(ogM[1]);
      var dataCover = '', dcM = s.match(/data-video-cover=["']([^"']+)["']/i) || s.match(/data-poster=["']([^"']+)["']/i);
      if(dcM && dcM[1]) dataCover = this.abs(dcM[1]);
      var posterImg = '';
      var pm = s.match(/<a\b[^>]*class=["'][^"']*dm-detail-poster[^"']*["'][\s\S]*?(<img\b[^>]*>)/i);
      if(pm && pm[1]){
        var cand = this.attr(pm[1],'data-src') || this.attr(pm[1],'data-original') || this.attr(pm[1],'src');
        if(cand && !isBadImg(cand)) posterImg = this.abs(cand);
      }
      var paramImg = '';
      try{ if(typeof MY_PARAMS==='object'&&MY_PARAMS&&MY_PARAMS.hddj_img) paramImg = this.abs(String(MY_PARAMS.hddj_img)); }catch(e){}

      if(imgMode() === 'proxy'){
        x.img = (!isBadImg(ogImg) && ogImg) || (!isBadImg(posterImg) && posterImg) || (!isBadImg(dataCover) && dataCover) || (!isBadImg(x.img) && x.img) || paramImg || '';
      }else{
        x.img = (!isBadImg(posterImg) && posterImg) || (!isBadImg(dataCover) && dataCover) || (!isBadImg(ogImg) && ogImg) || (!isBadImg(x.img) && x.img) || paramImg || '';
      }

      /* 3. Robust 4-layer Episode List extraction */
      if(!Array.isArray(x.eps) || !x.eps.length){
        var eps = [], seen = {};
        var er = /<(?:a|button|div)\b([^>]*\bdata-ep=["'](\d+)["'][^>]*)>/gi, m;
        while((m = er.exec(s)) !== null){
          var no = parseInt(m[2], 10);
          if(!(no > 0) || seen[no]) continue;
          seen[no] = 1;
          var attrs = m[1] || '';
          var free = this.attr(attrs, 'data-ep-free');
          var method = this.attr(attrs, 'data-pay-method');
          var price = this.attr(attrs, 'data-pay-price');
          var locked = free === '0' || /\bis-locked\b/i.test(attrs);
          eps.push({ no: no, locked: locked, method: method, price: price });
        }
        if(!eps.length){
          var vm = s.match(/data-video-src=["']\/play\/[^/"']+\/(\d+)\.m3u8/i);
          if(vm) eps.push({ no: parseInt(vm[1], 10) || 1, locked: false, method: '', price: '0' });
        }
        if(!eps.length && x.meta){
          var tm = String(x.meta).match(/(?:更新至|共|全)\s*(\d+)\s*集/);
          if(tm){
            var total = Math.min(parseInt(tm[1], 10) || 0, 120);
            for(var k=1;k<=total;k++) eps.push({ no: k, locked: false, method: '', price: '0' });
          }
        }
        eps.sort(function(a,b){ return a.no - b.no; });
        x.eps = eps;
      }

      /* 4. Extract clickable /video-tag/.../ tags */
      var tags = [], tseen = {}, tr = /<a\b[^>]+href=["'](\/video-tag\/[^"'#?]+)["'][^>]*>([\s\S]*?)<\/a>/gi, tmm;
      while((tmm = tr.exec(s)) !== null && tags.length < 10){
        var tname = this.clean(tmm[2]);
        var turl = this.abs(tmm[1]);
        if(!tname || tname.length > 16 || tseen[turl]) continue;
        tseen[turl] = 1;
        tags.push({ name: tname, url: turl });
      }
      x.tags = tags;
      return x;
    };

    /* 5. Playback resilience: if /play/token fails, fallback to direct /play/<id>/<ep>.m3u8 */
    var origPlay = mod.play;
    mod.play = function(id, ep, locked){
      var res = origPlay ? origPlay.call(this, id, ep, locked) : '';
      if(res && String(res).indexOf('toast://') !== 0 && String(res).indexOf('confirm://') !== 0) return res;
      if(!locked && id && parseInt(ep||0) > 0){
        try{
          var directU = this.host() + '/play/' + encodeURIComponent(id) + '/' + encodeURIComponent(ep) + '.m3u8';
          var ref = this.host() + '/watch/details/' + encodeURIComponent(id) + '.html?ep=' + encodeURIComponent(ep);
          var testBody = String(fetch(directU, { headers:{ 'User-Agent': this.ua, 'Referer': ref }, timeout: 6500 }) || '');
          if(/^\s*#EXTM3U/i.test(testBody)){
            setItem('hddj_last_' + id, String(ep));
            return directU + ';{User-Agent@' + String(this.ua||'').replace(/;/g,'；；') + '&&Referer@' + ref + '}';
          }
        }catch(e){}
      }
      return res;
    };

    /* 6. New Tag Discovery Page: hddjTag (/video-tag/<slug>/) */
    mod.tagPage = function(){
      var U = HuangDouUIV190;
      var raw = '', title = '标签短剧';
      try{
        if(typeof MY_PARAMS==='object'&&MY_PARAMS){
          raw = String(MY_PARAMS.hddj_tag_url || '');
          title = String(MY_PARAMS.hddj_title || title);
        }
      }catch(e){}
      if(!raw) raw = String(U.qp('url', '') || '');
      var url = /^https?:\/\//i.test(raw) ? raw : (raw.charAt(0)==='/' ? this.abs(raw) : '');
      setPageTitle('标签 · ' + title);
      var d = [];
      if(!url){ d.push(U.empty('标签地址无效','请从短剧详情页点击标签进入')); setResult(d); return; }
      try{
        var page = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
        var reqUrl = page > 1 ? (url.replace(/\/$/, '') + '/page/' + page + '/') : url;
        var html = this.req(reqUrl);
        var list = this.parseCards(html) || [];
        if(page === 1) d.push(U.section(this, '#' + title, list.length + ' 部相关短剧'));
        var col = getItem('hddj_col_v190','movie_3')==='movie_2'?'movie_2':'movie_3';
        list.forEach(function(item){ d.push(U.card(mod, item, col)); });
        if(!list.length && page === 1) d.push(U.empty('该标签暂无更多短剧'));
      }catch(e){
        d.push(U.empty('标签页加载失败', String(e&&e.message||e)));
      }
      setResult(d);
    };

    /* 7. Hook detail() to inject clickable tags right under synopsis & pass hddj_img */
    var origDetail = mod.detail;
    mod.detail = function(){
      var self = this, origSet = setResult, captured = null;
      var lastParsed = null, origPD = self.parseDetail;
      self.parseDetail = function(h, u){ lastParsed = origPD.call(this, h, u); return lastParsed; };
      setResult = function(rows){ captured = rows; };
      try{ origDetail.call(self); }finally{ setResult = origSet; self.parseDetail = origPD; }
      if(Array.isArray(captured) && lastParsed && Array.isArray(lastParsed.tags) && lastParsed.tags.length){
        var insertAt = Math.min(2, captured.length);
        var tagRows = lastParsed.tags.map(function(t){
          return {
            title: '#' + t.name,
            col_type: 'scroll_button',
            url: 'hiker://page/hddjTag?rule=黄豆短剧&simple=true',
            extra: { hddj_tag_url: t.url, hddj_title: t.name }
          };
        });
        Array.prototype.splice.apply(captured, [insertAt, 0].concat(tagRows));
      }
      if(captured != null) origSet(captured);
    };

    return mod;
  };

  /* 8. Append V2.1.0 image mode toggle & expanded domain probe + local repair in settings() */
  var origSettings = HuangDouDetailV190.settings;
  if(typeof origSettings === 'function'){
    HuangDouDetailV190.settings = function(c, p){
      var origSetResult = setResult, captured = null;
      setResult = function(rows){ captured = rows; };
      try{ origSettings.call(this, c, p); }finally{ setResult = origSetResult; }
      if(Array.isArray(captured)){
        var m = imgMode();
        captured.unshift({
          title: '封面图片线路：' + (m==='proxy'?'站点代理 /cdn-img/（推荐）':'直连 CloudFront'),
          desc: '若二级页封面不显示，推荐保持「站点代理」',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(){
            var cur = getItem('hddj_img_mode_v210','proxy');
            setItem('hddj_img_mode_v210', cur==='proxy'?'direct':'proxy');
            refreshPage(false);
            return 'toast://已切换封面图片线路';
          })
        });
        captured.push({
          title: '探测最新备用域名池 (' + LIVE_DOMAINS.length + ' 条)',
          desc: '同步原站最新备用域名：hddj.tv / hdmgdj.tv / huangdoudj.com / huangdoudj.net 等',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(hosts, ua){
            for(var i=0;i<hosts.length;i++){
              try{
                var s = String(request(hosts[i]+'/', { timeout:5000, headers:{'User-Agent':ua} }) || '');
                if(s.indexOf('dm-card')>=0 || s.indexOf('黄豆')>=0){
                  setItem('hddj_host', hosts[i]);
                  refreshPage(false);
                  return 'toast://已切换可用域名：' + hosts[i];
                }
              }catch(e){}
            }
            return 'toast://暂未探测到可用线路';
          }, LIVE_DOMAINS, c.ua)
        });
        captured.push({ title:'本地运行状态 · V2.1.0-test.1 (Build 21001)', desc:'运行目录：' + "hiker://files/tiankong/黄豆短剧/main.js" + '（10 大专区 + 详情封面/选集修复 + 标签联动）', col_type:'long_text', url:'hiker://empty' });
        captured.push({ title:'本地程序安装 / 修复', desc:'重新安装或修复本地 main.js，完整保留收藏与观看记录', col_type:'text_1', url:'hiker://page/ruleRepoUpdate?rule=&simple=true' });
        setResult(captured);
      }
    };
  }
})();


if(typeof HuangDouRemoteRuntime!=="object"||typeof HuangDouRemoteRuntime.module!=="function")throw new Error("黄豆短剧本地运行时导出失败");

return HuangDouRemoteRuntime.module();

})()
