/* 离线翻译引擎：面向生物/演化资料、拉丁学名与英文研究文本
 * 目标：任何新载入的物种/资料字段即使缺少中文翻译，也会自动生成中文名或中文描述，
 * 不会再把纯英文/拉丁文直接显示在游戏界面里。
 * 用法：
 *   CellTranslator.translateText('Great white shark')
 *   CellTranslator.translateSpeciesName('Carcharodon carcharias')
 *   CellTranslator.localizeEvolutionData(EVO_DATA)
 *   CellTranslator.observe(document.getElementById('treeInfo'))
 */
(function(global){
  "use strict";
  if(global.CellTranslator) return;
  var CJK_RE=/[\u3400-\u9fff]/;
  var ASCII_WORD_RE=/[A-Za-z][A-Za-z'\-]*/;
  var PHRASES={
    'great white shark':'大白鲨','blue whale':'蓝鲸','sperm whale':'抹香鲸','humpback whale':'座头鲸',
    'killer whale':'虎鲸','manta ray':'蝠鲼','whale shark':'鲸鲨','hammerhead shark':'双髻鲨',
    'common name':'中文名','scientific name':'学名','data source':'数据来源','research grade':'研究级观测',
    'estimated body length':'估算体长','body length':'体长','life span':'寿命','life cycle':'生命周期',
    'conservation status':'保护等级','deep sea':'深海','coral reef':'珊瑚礁','fresh water':'淡水',
    'natural history':'自然史','fossil record':'化石记录','living fossil':'活化石','early tetrapod':'早期四足动物',
    'lobe-finned fish':'肉鳍鱼','ray-finned fish':'辐鳍鱼','cartilaginous fish':'软骨鱼','bony fish':'硬骨鱼',
    'jawless fish':'无颌鱼','stem group':'干群','stem tetrapod':'四足形类','land transition':'登陆过渡',
    'common ancestor':'共同祖先','evolutionary tree':'演化树','mass extinction':'大灭绝','cambrian explosion':'寒武纪大爆发'
  };
  var WORDS={
    a:'一',an:'一',the:'',and:'与',or:'或',of:'之',in:'于',on:'在',at:'于',to:'至',for:'为',from:'来自',with:'具',without:'无',is:'是',are:'是',was:'是',were:'是',be:'为',been:'曾',has:'具有',have:'具有',had:'曾有',can:'能够',could:'可能',will:'将',would:'会',may:'可能',lives:'栖息',live:'生活',living:'现存',found:'发现于',known:'已知',called:'称为',feeds:'摄食',eats:'吃',grows:'生长',grow:'生长',reaches:'可达',reach:'达到',measured:'测量',ranges:'范围',includes:'包括',produces:'产生',uses:'利用',survived:'幸存',
    common:'普通',scientific:'科学',name:'名称',description:'描述',habitat:'栖息地',diet:'食性',size:'体型',length:'体长',weight:'体重',
    lifespan:'寿命',reproduction:'繁殖',predator:'捕食者',prey:'猎物',ocean:'海洋',marine:'海洋',freshwater:'淡水',fresh:'淡',
    water:'水',coral:'珊瑚',reef:'礁',coast:'海岸',deep:'深',sea:'海',land:'陆地',air:'空气',forest:'森林',desert:'沙漠',grassland:'草原',
    fish:'鱼',shark:'鲨鱼',ray:'鳐',whale:'鲸',dolphin:'海豚',seal:'海豹',turtle:'龟',frog:'蛙',toad:'蟾蜍',salamander:'蝾螈',
    lizard:'蜥蜴',snake:'蛇',crocodile:'鳄',bird:'鸟',mammal:'哺乳动物',amphibian:'两栖动物',reptile:'爬行动物',
    vertebrate:'脊椎动物',invertebrate:'无脊椎动物',chordate:'脊索动物',tunicate:'尾索动物',lancelet:'文昌鱼',lamprey:'七鳃鳗',
    hagfish:'盲鳗',coelacanth:'腔棘鱼',lungfish:'肺鱼',tetrapod:'四足动物',dinosaur:'恐龙',primate:'灵长类',rodent:'啮齿类',
    plant:'植物',animal:'动物',fungus:'真菌',bacteria:'细菌',virus:'病毒',microbe:'微生物',algae:'藻类',moss:'苔藓',fern:'蕨类',
    tree:'树',flower:'花',seed:'种子',leaf:'叶',root:'根',cell:'细胞',nucleus:'细胞核',gene:'基因',dna:'DNA',species:'物种',
    genus:'属',family:'科',order:'目',class:'纲',phylum:'门',kingdom:'界',domain:'域',taxonomy:'分类学',evolution:'演化',
    ancient:'古老',extinct:'已灭绝',living:'现存',fossil:'化石',modern:'现代',early:'早期',late:'晚期',primitive:'原始',
    giant:'巨型',small:'小型',large:'大型',tiny:'微小',marine:'海洋',terrestrial:'陆生',aquatic:'水生',nocturnal:'夜行',
    herbivore:'植食性',carnivore:'肉食性',omnivore:'杂食性',filter:'滤食',feeder:'摄食者',hunter:'猎手',predation:'捕食',
    one:'一',two:'二',three:'三',four:'四',five:'五',six:'六',seven:'七',eight:'八',nine:'九',ten:'十',hundred:'百',thousand:'千',million:'百万',
    northern:'北方',southern:'南方',eastern:'东方',western:'西方',atlantic:'大西洋',pacific:'太平洋',indian:'印度',australian:'澳洲',
    african:'非洲',asian:'亚洲',european:'欧洲',american:'美洲',chinese:'中国',japanese:'日本',common:'普通',great:'大',white:'白',
    black:'黑',red:'红',blue:'蓝',green:'绿',yellow:'黄',golden:'金',silver:'银',spotted:'斑点',striped:'条纹',giant:'巨型',dwarf:'矮小',
    unknown:'未知',data:'数据',source:'来源',observation:'观测',observations:'观测记录',estimated:'估算',body:'身体',research:'研究',
    grade:'级别',country:'国家',region:'地区',distribution:'分布',status:'状态',conservation:'保护',least:'无危',concern:'关注',
    vulnerable:'易危',endangered:'濒危',critical:'极危',extinct:'灭绝',species:'物种',subspecies:'亚种',hybrid:'杂交',native:'原生',
    endemic:'特有',introduced:'引入',predator:'捕食者',prey:'猎物',diet:'食物',feeding:'摄食',mating:'交配',breeding:'繁殖',
    eggs:'卵',larva:'幼体',larvae:'幼体',juvenile:'幼年',adult:'成年',male:'雄性',female:'雌性',population:'种群',migration:'迁徙',
    depth:'深度',temperature:'温度',salinity:'盐度',oxygen:'氧气',carbon:'碳',photosynthesis:'光合作用',respiration:'呼吸',
    skeleton:'骨骼',bone:'骨',cartilage:'软骨',fin:'鳍',tail:'尾',head:'头',jaw:'颌',tooth:'牙齿',teeth:'牙齿',scale:'鳞片',
    gill:'鳃',lung:'肺',heart:'心脏',brain:'脑',eye:'眼',skin:'皮肤',shell:'贝',spine:'脊柱',limb:'肢',wing:'翼',feather:'羽毛',
    fur:'毛',hair:'毛',horn:'角',claw:'爪',tentacle:'触手',ciliate:'纤毛',flagellum:'鞭毛',spore:'孢子',colony:'群体',
    solitary:'独居',social:'群居',symbiosis:'共生',parasite:'寄生',host:'宿主',pathogen:'病原体',infection:'感染',immune:'免疫'
  };
  var ROOT_LIST=[
    ['paleo','古'],['proto','原'],['micro','微'],['macro','大'],['mega','巨'],['neo','新'],['pseudo','伪'],['poly','多'],
    ['mono','单'],['diplo','双'],['tetra','四'],['penta','五'],['octo','八'],['multi','多'],['uni','单'],['eu','真'],
    ['hydro','水'],['aqua','水'],['aero','气'],['photo','光'],['phyto','植'],['zoo','动'],['bacter','菌'],['myc','菌'],
    ['vir','病毒'],['ichthy','鱼'],['pisc','鱼'],['saur','蜥'],['dino','恐龙'],['pter','翼'],['pod','足'],['derm','皮'],
    ['soma','体'],['cephal','头'],['caud','尾'],['spin','刺'],['dent','齿'],['don','齿'],['morph','形'],['opsis','似'],
    ['oides','拟'],['ensis','产'],['anus','近'],['cola','栖'],['phil','喜'],['phag','食'],['vor','食'],['carn','肉'],
    ['herb','草'],['omni','杂'],['fer','产'],['gen','生'],['glyph','纹'],['macul','斑'],['stri','纹'],['line','线'],
    ['punct','点'],['rub','红'],['alb','白'],['nigr','黑'],['flav','黄'],['virid','绿'],['caerul','蓝'],['aur','金'],
    ['arg','银'],['long','长'],['brev','短'],['magn','大'],['parv','小'],['lat','宽'],['angust','狭'],['robust','壮'],
    ['grac','细'],['glabr','光'],['trop','热'],['bor','北'],['austr','南'],['occid','西'],['orient','东'],['pelag','远洋'],
    ['bentho','底栖'],['crypt','隐'],['chrom','色'],['rhin','鼻'],['gnath','颌'],['stoma','口'],['cardia','心'],['gastr','胃'],
    ['neur','神经'],['ocul','眼'],[' ophthalm','眼'],['squam','鳞'],['pinna','鳍'],['branch','鳃'],['pulmo','肺'],['oste','骨'],
    ['chondr','软骨'],['scler','硬'],['lept','细'],['pachy','厚'],['xanth','黄'],['erythr','红'],['cyan','蓝'],['melan','黑'],
    ['leuc','白'],['chlor','绿'],['rose','粉'],['viol','紫'],['aurant','橙'],['argyr','银'],['chrys','金'],['hipp','马'],
    ['hippo','马'],['hippos','马'],['hippocampus','海马'],['campus','海马'],['elephant','象'],['rhino','犀'],['camel','骆驼'],
    ['felis','猫'],['canis','犬'],['ursus','熊'],['panther','豹'],['leo','狮'],['tigris','虎'],['taurus','牛'],['equus','马'],
    ['sus','猪'],['ovis','羊'],['capra','山羊'],['cervus','鹿'],['bos','牛'],['aquila','雕'],['corvus','鸦'],['passer','雀'],
    ['anas','鸭'],['cygnus','天鹅'],['larus','鸥'],['columba','鸽'],['buteo','鵟'],['milvus','鸢'],['falco','隼'],['psitta','鹦'],
    ['testudo','龟'],['gecko','守宫'],['anolis','安乐蜥'],['serpens','蛇'],['rana','蛙'],['bufo','蟾蜍'],['salamandra','蝾螈'],
    ['triton','蝾螈'],['ambystoma','钝口螈'],['latimeria','腔棘鱼'],['protopterus','肺鱼'],['neoceratodus','肺鱼'],['lepido','鳞'],
    ['siren','鳗螈'],['amphiuma','两栖鲵'],['ichthyostega','鱼石螈'],['acanthostega','棘螈'],['tiktaalik','提塔利克鱼']
  ].sort(function(a,b){return b[0].length-a[0].length;});
  var SUFFIX_LIST=[
    [/viridae$/,'病毒科'],[/idae$/,'科'],[/inae$/,'亚科'],[/aceae$/,'科'],[/ales$/,'目'],[/formes$/,'目'],[/virus$/,'病毒'],
    [/bacter$/,'杆菌'],[/coccus$/,'球菌'],[/myces$/,'菌'],[/spora$/,'孢'],[/poda$/,'足'],[/derma$/,'皮'],[/morpha$/,'形'],
    [/saur$/,'蜥'],[/don$/,'齿'],[/ichthys$/,'鱼'],[/pterus$/,'翼'],[/cephalus$/,'头'],[/cauda$/,'尾'],[/phaga$/,'食'],[/vora$/,'食'],
    [/cola$/,'栖'],[/ensis$/,'产'],[/oides$/,'拟'],[/opsis$/,'似']
  ];
  var DIGRAPHS={ae:'埃',oe:'厄',au:'奥',ei:'艾',ia:'亚',io:'奥',ou:'乌',ch:'克',ph:'夫',th:'斯',sh:'什',qu:'库',gu:'古',ca:'卡',co:'科',cu:'库',ce:'塞',ci:'西',cy:'赛',ba:'巴',be:'贝',bi:'比',bo:'博',bu:'布',da:'达',de:'德',di:'迪',do:'多',du:'杜',fa:'法',fe:'费',fi:'菲',fo:'福',fu:'富',ga:'加',ge:'格',gi:'吉',go:'戈',ha:'哈',he:'赫',hi:'希',ho:'霍',hu:'胡',ja:'贾',je:'杰',ji:'吉',jo:'乔',ju:'朱',ka:'卡',ke:'克',ki:'基',ko:'科',ku:'库',la:'拉',le:'莱',li:'利',lo:'洛',lu:'卢',ma:'马',me:'梅',mi:'米',mo:'莫',mu:'穆',na:'纳',ne:'内',ni:'尼',no:'诺',nu:'努',pa:'帕',pe:'佩',pi:'皮',po:'波',pu:'普',ra:'拉',re:'雷',ri:'里',ro:'罗',ru:'鲁',sa:'萨',se:'塞',si:'西',so:'索',su:'苏',ta:'塔',te:'特',ti:'蒂',to:'托',tu:'图',va:'瓦',ve:'维',vi:'维',vo:'沃',vu:'武',za:'扎',ze:'泽',zi:'齐',zo:'佐',zu:'祖'};
  var LETTERS={a:'阿',b:'布',c:'克',d:'德',e:'埃',f:'夫',g:'格',h:'赫',i:'伊',j:'吉',k:'克',l:'尔',m:'姆',n:'恩',o:'奥',p:'普',q:'库',r:'尔',s:'斯',t:'特',u:'乌',v:'维',w:'维',x:'克',y:'伊',z:'兹'};
  var EXACT_SPECIES={
    'carcharodon carcharias':'大白鲨','rhincodon typus':'鲸鲨','latimeria chalumnae':'西印度洋腔棘鱼','latimeria menadoensis':'苏拉威西腔棘鱼',
    'neoceratodus forsteri':'澳洲肺鱼','protopterus annectens':'西非肺鱼','lepidosiren paradoxa':'美洲肺鱼','danio rerio':'斑马鱼',
    'cyprinus carpio':'鲤','carassius auratus':'鲫','salmo salar':'大西洋鲑','oncorhynchus mykiss':'虹鳟','gadus morhua':'大西洋鳕',
    'thunnus thynnus':'大西洋蓝鳍金枪鱼','hippocampus kuda':'库达海马','mola mola':'翻车鲀','takifugu rubripes':'红鳍东方鲀',
    'xiphias gladius':'剑鱼','acipenser sturio':'欧洲鲟','polyodon spathula':'匙吻鲟','lepisosteus oculatus':'眼斑雀鳝','amia calva':'弓鳍鱼',
    'panderichthys rhombolepis':'潘氏鱼','tiktaalik roseae':'提塔利克鱼','acanthostega gunnari':'棘螈','ichthyostega stensioei':'鱼石螈',
    'gogonasus andrewsae':'戈戈纳鱼','osteolepis macrolepidotus':'大鳞骨鳞鱼','crassigyrinus scoticus':'苏格兰厚蛙螈',
    'branchiostoma lanceolatum':'欧洲文昌鱼','petromyzon marinus':'海七鳃鳗','myxine glutinosa':'大西洋盲鳗','ciona intestinalis':'肠海鞘',
    'squalus acanthias':'白斑角鲨','carcharhinus leucas':'公牛鲨','sphyrna zygaena':'锤头双髻鲨','mobula birostris':'双吻前口蝠鲼',
    'rana temporaria':'林蛙','bufo bufo':'大蟾蜍','ambystoma mexicanum':'美西钝口螈','danio rerio':'斑马鱼','homo sapiens':'智人',
    'mus musculus':'小家鼠','rattus norvegicus':'褐家鼠','canis lupus':'灰狼','felis catus':'家猫','panthera leo':'狮','panthera tigris':'虎',
    'ursus maritimus':'北极熊','ailuropoda melanoleuca':'大熊猫','orcinus orca':'虎鲸','balaenoptera musculus':'蓝鲸','physeter macrocephalus':'抹香鲸'
  };
  var cache=new Map();
  var stats={species:0,texts:0,generated:0,cacheHits:0};
  function hasCJK(s){ return CJK_RE.test(String(s||'')); }
  function hasLatin(s){ return /[A-Za-z]/.test(String(s||'')); }
  function normalize(s){ return String(s||'').trim().toLowerCase().replace(/\s+/g,' '); }
  function transliterateWord(w){
    var s=String(w||'').toLowerCase().replace(/[^a-z]/g,''); var out='',i=0;
    while(i<s.length){
      var two=s.slice(i,i+2); if(DIGRAPHS[two]){out+=DIGRAPHS[two];i+=2;continue;}
      var ch=s[i]; out+=LETTERS[ch]||''; i++;
    }
    return out;
  }
  function translateLatinWord(word){
    var w=normalize(word).replace(/[^a-z\-]/g,'');
    if(!w)return '';
    if(WORDS[w])return WORDS[w];
    var suffix='';for(var i=0;i<SUFFIX_LIST.length;i++){if(SUFFIX_LIST[i][0].test(w)){suffix=SUFFIX_LIST[i][1];break;}}
    var rest=w,out='',matched=false;
    for(var k=0;k<ROOT_LIST.length;k++){
      var root=ROOT_LIST[k][0]; if(root.length>=2&&rest.indexOf(root)===0){out+=ROOT_LIST[k][1];rest=rest.slice(root.length);matched=true;if(rest.length<3)break;}
    }
    if(matched){
      if(rest.length>=3)out+=transliterateWord(rest);
      if(suffix&&out.indexOf(suffix)<0)out+=suffix;
      return out||transliterateWord(w);
    }
    if(suffix&&w.length>=5){ var stem=w.slice(0,Math.max(1,w.length-3)); return transliterateWord(stem)+suffix; }
    return transliterateWord(w)||('未定名'+w.slice(0,3));
  }
  function translateSpeciesName(sci){
    var raw=String(sci||'').trim(); if(!raw)return ''; if(hasCJK(raw))return raw;
    var key=normalize(raw); if(EXACT_SPECIES[key])return EXACT_SPECIES[key];
    if(cache.has('sp:'+key)){stats.cacheHits++;return cache.get('sp:'+key);}
    var parts=raw.replace(/[(),]/g,' ').split(/\s+/).filter(Boolean);
    var out='';
    for(var i=0;i<parts.length;i++){
      var p=parts[i]; if(/^[A-Z][a-z]+$/.test(p)||/^[a-z]+$/.test(p)){out+=translateLatinWord(p);} else if(/^[A-Za-z]+$/.test(p)){out+=translateLatinWord(p);}
    }
    if(!out||!hasCJK(out))out=transliterateWord(key);
    cache.set('sp:'+key,out); stats.generated++; return out;
  }
  function translateText(text){
    if(text==null)return '';
    var str=String(text); if(!hasLatin(str))return str;
    var key=normalize(str); if(PHRASES[key])return PHRASES[key];
    if(cache.has('tx:'+key)){stats.cacheHits++;return cache.get('tx:'+key);}
    var out=str.replace(/[A-Za-z][A-Za-z'\-]*(?:\s+[A-Za-z][A-Za-z'\-]*)*/g,function(run){
      var rn=normalize(run); if(PHRASES[rn])return PHRASES[rn];
      var rr=run;
      Object.keys(PHRASES).sort(function(a,b){return b.length-a.length;}).forEach(function(ph){
        if(rr.toLowerCase().indexOf(ph)>=0){ var esc=ph.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); rr=rr.replace(new RegExp(esc,'gi'),PHRASES[ph]); }
      });
      var words=rr.split(/\s+/),res='';
      for(var i=0;i<words.length;i++){
        var w=words[i],lw=w.toLowerCase();
        if(Object.prototype.hasOwnProperty.call(WORDS,lw)){res+=WORDS[lw];continue;}
        var t=translateLatinWord(w);
        res+=t||w;
      }
      return res||run;
    });
    if(!hasCJK(out))out=translateSpeciesName(str);
    cache.set('tx:'+key,out); stats.texts++; return out;
  }
  function zhSpeciesName(sp){
    if(!sp)return '';
    if(sp.common&&hasCJK(sp.common))return sp.common;
    if(sp.common&&!hasLatin(sp.common))return sp.common;
    return translateSpeciesName(sp.sci)||translateText(sp.common||sp.sci||'');
  }
  function localizeEvolutionData(data){
    if(!data)return stats;
    var generated=0;
    for(var big in data){
      if(!Object.prototype.hasOwnProperty.call(data,big))continue;
      var bd=data[big]; if(!bd)continue;
      if(bd.name&&!hasCJK(bd.name))bd.name=translateText(bd.name);
      if(bd.desc&&!hasCJK(bd.desc))bd.desc=translateText(bd.desc);
      var clades=bd.clades||[];
      for(var ci=0;ci<clades.length;ci++){
        var cl=clades[ci];
        if(!cl.zh||!hasCJK(cl.zh))cl.zh=translateSpeciesName(cl.latin||cl.key||'');
        if(cl.desc&&!hasCJK(cl.desc))cl.desc=translateText(cl.desc);
        var sps=cl.species||[];
        for(var si=0;si<sps.length;si++){
          var sp=sps[si]; stats.species++;
          if(!sp.common||!hasCJK(sp.common)){
            var had=sp.common||'';
            sp.common=zhSpeciesName(sp)||translateText(had)||translateSpeciesName(sp.sci)||('物种'+si);
            generated++; stats.generated++;
          }
          if(sp.notes&&!hasCJK(sp.notes))sp.notes=translateText(sp.notes);
        }
      }
    }
    stats.lastLocalized=generated;
    return stats;
  }
  var SKIP_TAGS={SCRIPT:1,STYLE:1,CANVAS:1,CODE:1,PRE:1,TEXTAREA:1};
  function shouldSkip(el){
    if(!el||el.nodeType!==1)return false;
    if(SKIP_TAGS[el.tagName])return true;
    if(el.classList&&(el.classList.contains('notranslate')||el.classList.contains('no-translate')))return true;
    if(el.hasAttribute&&(el.hasAttribute('data-no-translate')||el.getAttribute('translate')==='no'))return true;
    return false;
  }
  function translateTextNode(node){
    if(!node||node.nodeType!==3)return;
    var p=node.parentElement; if(shouldSkip(p))return;
    var v=node.nodeValue; if(!v||!hasLatin(v)||hasCJK(v))return;
    var t=v.trim(); if(t.length<2)return;
    var tr=translateText(v); if(tr&&tr!==v)node.nodeValue=tr;
  }
  function translateAttrs(el){
    if(!el||el.nodeType!==1||shouldSkip(el))return;
    ['title','placeholder','alt','aria-label'].forEach(function(attr){
      if(!el.hasAttribute(attr))return; var v=el.getAttribute(attr); if(!v||!hasLatin(v)||hasCJK(v))return;
      var tr=translateText(v); if(tr&&tr!==v)el.setAttribute(attr,tr);
    });
  }
  function translateDom(root){
    if(!root)return root;
    if(root.nodeType===3){translateTextNode(root);return root;}
    if(root.nodeType!==1)return root;
    if(shouldSkip(root))return root;
    translateAttrs(root);
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null,false);
    var n;
    while(n=walker.nextNode()){
      if(n.nodeType===3)translateTextNode(n); else if(n.nodeType===1){if(!shouldSkip(n))translateAttrs(n);}
    }
    return root;
  }
  var observers=[];
  function observe(root){
    if(!root||root.__cellTranslatorObserved)return;
    root.__cellTranslatorObserved=true; translateDom(root);
    try{
      var mo=new MutationObserver(function(muts){
        for(var i=0;i<muts.length;i++){
          var m=muts[i];
          if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)translateDom(m.addedNodes[j]);}
          else if(m.type==='characterData')translateTextNode(m.target);
          else if(m.type==='attributes'&&m.target&&m.target.nodeType===1)translateAttrs(m.target);
        }
      });
      mo.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','alt','aria-label']});
      observers.push(mo);
    }catch(e){}
  }
  function autoObserve(){
    ['treeInfo','mutCard','codexDetail','hud'].forEach(function(id){var el=document.getElementById(id);if(el)observe(el);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',autoObserve);
  else setTimeout(autoObserve,0);
  function addTerm(en,zh){ if(en&&zh){PHRASES[normalize(en)]=zh;WORDS[normalize(en)]=zh;cache.clear();} }
  global.CellTranslator={
    version:1,
    translateText:translateText,
    translateSpeciesName:translateSpeciesName,
    translateLatinWord:translateLatinWord,
    zhSpeciesName:zhSpeciesName,
    localizeEvolutionData:localizeEvolutionData,
    translateDom:translateDom,
    observe:observe,
    addTerm:addTerm,
    hasCJK:hasCJK,
    hasLatin:hasLatin,
    stats:function(){return {species:stats.species,texts:stats.texts,generated:stats.generated,cacheHits:stats.cacheHits,lastLocalized:stats.lastLocalized||0,observers:observers.length};},
    dictionary:{phrases:PHRASES,words:WORDS,exactSpecies:EXACT_SPECIES}
  };
})(window);
