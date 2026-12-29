// 山海药庐 离线缓存（tools/build_web.py 生成，别手改）
const VERSION = "e422ea7a08", SHELL = "shanhai-" + VERSION, PACKS = "shanhai-packs", FONTS = "shanhai-fonts", MOST = 200e6;
const FILES = ["./", "index.html", "app.js", "catalog.js", "style.css", "manifest.webmanifest", "icons/icon-512.png", "icons/icon-192.png", "icons/icon-180.png", "icons/icon-32.png"];
const FIRST = ["packs/80ff48ef5a10.bin", "packs/af40fe5ec938.bin", "packs/75fd54715df6.bin", "packs/fb6cfe1cae89.bin", "packs/3c6482a01e66.bin", "packs/f686bf1059cc.bin", "packs/c37b4c674198.bin", "packs/225346a0a5dc.bin", "packs/19dcb486393e.bin", "packs/a953e908d405.bin", "packs/99213545bd33.bin", "packs/4cef986959d6.bin", "packs/74c785dc3ab4.bin", "packs/0058ce0a782b.bin", "packs/f4de35f20df8.bin", "packs/da18cb515998.bin", "packs/7261aaa7442b.bin", "packs/f276cdf8e266.bin", "packs/b268fb166217.bin", "packs/62ee1ef1c338.bin", "packs/194ec7f5af11.bin", "packs/fd66579bc712.bin", "packs/7e04835d7969.bin"], LATER = [["packs/4e100a0a9081.bin", 1142138], ["packs/4c6fcb8ca1c7.bin", 736488], ["packs/ead0c1c05529.bin", 1219952], ["packs/aa42a30852d7.bin", 368420], ["packs/14f02ba4a79a.bin", 986254], ["packs/fae83dbf2d4c.bin", 978908], ["packs/c3a950bbf782.bin", 1209338], ["packs/0e5741cc94f8.bin", 628596], ["packs/a0ea4023520c.bin", 575370], ["packs/7ded3c2e1fc9.bin", 1167840], ["packs/5b37fabe2f8f.bin", 636306], ["packs/25e71cb4f43a.bin", 984562], ["packs/bc8958f93686.bin", 636468], ["packs/dea542cedefc.bin", 1179434], ["packs/262edee7a18c.bin", 1133478], ["packs/7007529d455b.bin", 326726], ["packs/e044c9e45332.bin", 990284], ["packs/46fdef67025f.bin", 1124734], ["packs/638315cf19ec.bin", 1074540], ["packs/7e8eebdd8ff2.bin", 756172], ["packs/67a635c8f85f.bin", 716850], ["packs/d85a5d43a070.bin", 775678], ["packs/87becb773b93.bin", 835078], ["packs/a4ef3d3029b2.bin", 946466], ["packs/b0653ec70856.bin", 1178146], ["packs/de1e0ec6b1bb.bin", 928850], ["packs/0be9b307ee5d.bin", 473788], ["packs/9dc9ae9c5dea.bin", 1051144], ["packs/e725393c0bb6.bin", 595520], ["packs/a5c669624c01.bin", 837684], ["packs/8cbcad4ecd07.bin", 922666], ["packs/147a3da751e9.bin", 512842], ["packs/3a8e0c494a3b.bin", 501670], ["packs/e7debb69924a.bin", 460538], ["packs/c10b61b0440c.bin", 338370], ["packs/532a89ca87e2.bin", 1139104], ["packs/f31c55da57a0.bin", 350922], ["packs/68053cba8117.bin", 365378], ["packs/8f0cb09e2b20.bin", 754304], ["packs/c13934e04539.bin", 539820], ["packs/ef4f3181fe39.bin", 735526], ["packs/e68316cd2328.bin", 401624], ["packs/608f180daba7.bin", 593576], ["packs/5bdcb0a9524b.bin", 413252], ["packs/f6f2708eb5ec.bin", 857630], ["packs/407230d7e9ed.bin", 600170], ["packs/8050ace32100.bin", 732942], ["packs/90e5508ebf92.bin", 1143576], ["packs/09ebf5b1f89a.bin", 583964], ["packs/bbf764b5aef7.bin", 789810], ["packs/ce87c7f752b1.bin", 604002], ["packs/3967b0e53003.bin", 886784], ["packs/1a7f70c43cef.bin", 615430], ["packs/a47c41a18687.bin", 689080], ["packs/08cac07f3883.bin", 600200], ["packs/25e91533a4e1.bin", 623638], ["packs/dd5feefaf747.bin", 784900], ["packs/27294e009593.bin", 1226636], ["packs/99579f21179f.bin", 751450], ["packs/44e9f3b6f1a2.bin", 604640], ["packs/7d49b79bd25c.bin", 350186], ["packs/34c19a5ff5c9.bin", 395686], ["packs/bff0cf975702.bin", 336196], ["packs/8bf2807342fd.bin", 1185098], ["packs/fca5361c7638.bin", 1112768], ["packs/7bcc4f52936e.bin", 337400], ["packs/3c1bf819e0be.bin", 440654], ["packs/15affd95324d.bin", 374294], ["packs/baba6c3ffac2.bin", 718576], ["packs/fd6c2cc3f971.bin", 402408], ["packs/0148623869aa.bin", 459346], ["packs/01fe952353be.bin", 632026], ["packs/48ca4425fda3.bin", 924330], ["packs/f8b68968c882.bin", 442994], ["packs/97d563b1917a.bin", 701558], ["packs/71834078eb1c.bin", 502186], ["packs/d81c52c3dc81.bin", 525038], ["packs/2d314f1d8aa3.bin", 407844], ["packs/731bcaaa46c5.bin", 428948], ["packs/7167d1f91829.bin", 435894], ["packs/d98bbeaf0c41.bin", 590018], ["packs/97e6019c0229.bin", 626042], ["packs/557b7151dc29.bin", 607880], ["packs/34a378b2f856.bin", 74348], ["packs/6e9c6f7b7f75.bin", 46820], ["packs/e6f3f6a309f5.bin", 225930], ["packs/f06df9139311.bin", 386969], ["packs/475cab7bd478.bin", 607547], ["packs/6b15fe7a6480.bin", 275734], ["packs/425ab4886d68.bin", 390992], ["packs/4842b218f044.bin", 575920], ["packs/2b326b82d4ef.bin", 390992], ["packs/427619aebc38.bin", 490828], ["packs/7d487140b44c.bin", 477444], ["packs/600ec82597e3.bin", 517726], ["packs/c209b47b6141.bin", 395380], ["packs/a13cb35f89ba.bin", 546238], ["packs/cf795472ae17.bin", 510126], ["packs/6e082270199e.bin", 518862], ["packs/986e81b9f212.bin", 386969], ["packs/66c08c74c5f3.bin", 563354], ["packs/e34300a162e2.bin", 543914], ["packs/88518ddad634.bin", 545304], ["packs/ff8590e70c59.bin", 628590], ["packs/4cd34b274a20.bin", 390992], ["packs/082fc774c124.bin", 472070], ["packs/94b074b793f3.bin", 514886], ["packs/dce1b1659a93.bin", 537906], ["packs/6773a4b33db3.bin", 573928], ["packs/ac24eff1f39e.bin", 578394], ["packs/17c64b076545.bin", 386969], ["packs/560cdb6e3513.bin", 551182], ["packs/842031f7a01e.bin", 620554], ["packs/7ec0b7cdc818.bin", 365392], ["packs/16504b1f33f1.bin", 605086], ["packs/65051124d7e4.bin", 41804], ["packs/357cab3a01de.bin", 118408], ["packs/a07a6852c22b.bin", 569360], ["packs/a6840cde7b1c.bin", 122691], ["packs/c06d4e55bd89.bin", 408578], ["packs/610d1ffb6b0f.bin", 61636], ["packs/6a0d6f7d80f3.bin", 442718], ["packs/03138cff7c6a.bin", 582539], ["packs/303575e856c2.bin", 1013708], ["packs/eb35e987f613.bin", 853534], ["packs/1c78869579a0.bin", 879884], ["packs/15980ecfb2e0.bin", 849946], ["packs/da41053d05ef.bin", 30392], ["packs/463aab21e272.bin", 271178], ["packs/c368d2bf7cd5.bin", 1738392], ["packs/358990817d3b.bin", 497161], ["packs/5136a3fe9b0c.bin", 682334], ["packs/79ad140a37ab.bin", 652100], ["packs/54f764a181c2.bin", 662550]]; // 图包：开场要用的 / 用到才下的 [地址, 字节数]
// 拿一包图：存过就用存的，没存过去下、存一份。同一包同时有好几处要，只下一次
const busy = new Map();
function grab(u) {
  if (!busy.has(u)) busy.set(u, (async () => {
    const c = await caches.open(PACKS), x = await c.match(u);
    if (x) return x;
    const r = await fetch(u);
    if (r.ok) await c.put(u, r.clone()).catch(() => {}); // 手机空间不够就不存，照样能玩
    return r;
  })().finally(() => busy.delete(u)));
  return busy.get(u).then(r => r.clone());
}
const full = u => new URL(u, registration.scope).href;
async function each(list, n, f) { const q = list.slice(); await Promise.all(Array.from({ length: n }, async () => { while (q.length) await f(q.shift()); })); }
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(SHELL); // 带上版本号去要：浏览器、网站中间存的旧文件不算数
  await each(FILES, 4, async u => { const r = await fetch(full(u) + "?v=" + VERSION, { cache: "reload" }); if (!r.ok) throw new Error(u + " " + r.status); await c.put(full(u), r); });
  if (!(await (await c.match(full("index.html"))).text()).includes(VERSION)) throw new Error("页面还是旧的，下回再装");
  await each(FIRST, 4, async u => { const r = await grab(full(u)); if (!r.ok) throw new Error(u + " " + r.status); });
  if (registration.active) await Promise.race([fill(), new Promise(ok => setTimeout(ok, 45e3))]); // 是更新：尽量先把新包下齐；网慢就先换过去，剩下的换好再补
  await self.skipWaiting();
})()));
// 旧版的缓存先不清：旧页面可能还开着，要用。等新版的页面打开了再清（下面的 message）
self.addEventListener("activate", e => e.waitUntil((async () => {
  await self.clients.claim();
  // 问每个开着的页面：你会自己换新版吗（js/xin.js 会答）。不答的是 2026-12-29 以前的旧页面，它一直停在旧版上，替它重新打开一次；进度它每五秒存一回，关页面时也存
  await Promise.all((await self.clients.matchAll({ type: "window" })).map(async w => {
    const hui = await new Promise(ok => { const m = new MessageChannel(); m.port1.onmessage = () => ok(true); w.postMessage({ hui: 1 }, [m.port2]); setTimeout(() => ok(false), 4000); });
    if (!hui) { const u = new URL(w.url); u.searchParams.set("huan", "1"); try { w.navigate(u.href).catch(() => {}); } catch { /* 这个浏览器不让：下次打开就是新的 */ } } // 别等它：翻页要等这里交接完，等它就互相卡死
  }));
})()));
self.addEventListener("message", e => {
  if (e.data && e.data.ask) return void e.ports[0]?.postMessage({ v: VERSION });
   if (e.data && e.data.v === VERSION) e.waitUntil(tidy().then(() => Promise.all([warmFonts().catch(() => {}), fill()])).catch(() => {})); });
async function tidy() {
  if ((await self.clients.matchAll()).length > 1) return;
  for (const k of await caches.keys()) if (k.startsWith("shanhai-") && ![SHELL, PACKS, FONTS].includes(k)) await caches.delete(k);
  const c = await caches.open(PACKS), keep = new Set([...FIRST, ...LATER.map(x => x[0])].map(full));
  for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
}
// 其余的图包在后台慢慢存，断网也能玩；太多就存到 200 MB 为止，剩下的用到再下
async function fill() {
  let sum = 0;
  await each(LATER.filter(x => (sum += x[1]) <= MOST), 2, x => grab(full(x[0])).catch(() => {}));
}
// 字体：谷歌字体的样式表里每一段 @font-face 管一段字（unicode-range），游戏里用到的字落在哪几段，就把那几段的字体文件存下来，断网也是毛笔字
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;700&display=swap", USED = "–—“”…‹›⁻→↔−①②③④⑤⑥⑦─▸▾★✓✗➜　、。〇《》「」〔〕一丁七万丈三上下不与专且世丘丙业丛东丝丢两严个丫中丰串临丸丹为主丽举久么之乌乍乎乏乐乔乘乙九也乡书买乱乳了事二于亏云互五井亚些亡交产亭亮亲人亿什仁今介仍从仑仓他仗付仙仟代令以们仰仲件价任份伍伏伐休众优伙会伞传伤伯估伴伸伺似但位低住体何余作你佩佬佰使例供依侧侯侵便保信俩修俯倍倒倔候倚借值倾假偏做停健偶偷傅储催像僵儿兀元兄充兆先光免兑兔兜入全八公六兰共关兴兵其具典兹养兼兽内册再冒写军农冠冬冯冰冲决况冷冻净准凉减凑凝几凡凭凳凶出击函凿刀刃分切刑划列刘则刚创初删判刨利别刮到制刷券刹刺刻削前剑剧剩剪副割剿劈力劝办功加务动助劫励劲劳势勒募勤勺勾匀包化北匠匣区医匾十千升午半华协单卖南博卜占卡卢卧卫印却卷卸历厉压厌厚原厨去县叁参又叉及双反发取受变叠口古句另叨只叫可台史右叶号司叹叼吃各合同名后吏吐向吒吓吕吗君吞吟否吧含听吭启吴吵吸吹吼呀呆告呗员呛呜呢呦周味呼命和咔咕咙咚咣咦咬咯咱咳咸咽哀品哄哆哈响哎哒哗哟哥哨哪哭哮哼唇唐唤售唯唱唾啃啄商啊啥啦啪啼喂喃喉喊喘喜喝喷嗒嗓嗝嗡嗦嗽嘀嘘嘟嘴嘶噎噗噜器噪噼嚏嚓嚷嚼囊四回因团囫园困囱围囵固国图圃圆圈土在地场址均坊坏坐坑块坛坠坡坦坨垂垄型垫垮埋城域培基堂堆堕堵塌塘塞填境墓墙增墟墨墩壁壤士声壳壶壹处备复夏夔夕外多夜够大天太夫央夯失头夸夹夺奇奉奏奔奖套女奶她好如妆妇妖妙妥妪始姐姑姓姚姜姿威娃娘娥娲婆婴媳嫂嫌嫦嫩子孔字存孙孟季学孩宁它宅守安宋完宗官定宜宝实审客宣室宫害宴家容宽宿寄密富寐寒寝察寨寸对导寿封射将小少尔尖尘尚尝尤就尹尺尽尾尿局屁层居屈屋屎屏屑展属屯山岁岔岗岳岸峡峨峰崔崖崩崴巅巍川巡巢工左巧巨巫差己已巴巷巾币市布师帐帕帘帚帝带帧席帮常帽幅幌幕幡干平年并幸广庄庆床序庐库应底店庙府废度座康廓廖延建开弃弄式弓引弟张弦弧弯弱弹强归当录形彩彭影彻往征径待很律徐徒得御循微徵德心必忌忍志忘忙忧快念忽怀态怎怒怕急性怪总恢恭息恶悄悠您悬情惊惑惜惦想愈意感愿慌慢慰憋懂懒懵戊戏成我或战戚截戬戳戴户房所扁扇手才扎扑扒打扔托扛扣执扩扫扬扭扯扰扶批找承技抄把抓投抖折抛抟抠抡抢护报抬抱抵抹抻抽拄担拆拉拍拎拐拔拖招拜拟拢拥拦拧拨括拱拳拴拼拽拾拿持挂指按挎挑挖挠挡挣挤挨挪振挺捂捅捆捉捌捎捏捕捞损捡换捣捧据捶捷捺掀掇授掉掌掏掐排掖掠探接控推掰揉描提插握揣揪揭搁搂搅搓搜搬搭搽摆摇摊摔摘摞摸撅撇撑撒撕撞撤撩撬播撮撺擂操擎擦攒攥支收改攻放故效敌救教敛敢散数敲整敷文斑斗料斜斥斧断新方施旁旋旗无日旧早时旺昆明昏易星映春昨是昼显晃晏晒晓晕晚晨普景晴晶晾暂暑暖暗暴曲更曹曾替最月有服望朝期木未末本札术朱朴朵机朽杂权杆杌李杏材村杖杜杞束条来杨杵杷松板极枇枕林枚果枝枢枣枪枫枯架枸柄柏某柒染柔柜查柱柳柴柿栀标栏树栓栗校株样核根格栽桀桂桃框案桌桑桔档桥桨桩桶梁梅梗梢梦梨梭梯梳梼检棉棍棚棠棵椅椭楂楚楣楷楼概榖榜槐槛槽模横樵橘橙檐欠次欢欣款歇歌止正此步武歪死残段殿毂母每毒比毕毛毫毯毽氏民气氛水永汁求汉汗江池汤汪汽沈沉沌沙沛沟没沫河油治沼沾沿泄泉法泛泡波泥注泪泻泼泽洇洗洞洪活派流浅测济浏浑浓浪浮浴海涂消涌涎涟润涨涩淋淌淡淮深混添清渍渐渔渗渡渣温渭渲渴游湿溅源溜溢溪溺滑滚滞满滤滩滴漂漆漏演漪漫潘潭潮澡激濡瀑灌火灭灯灰灵灶灸炉炊炎炒炖炭炮炷炸点炼烁烂烘烛烟烤烦烧烫热烽焐焚焦焰然煎照煮熊熏熟熬燎燕燥爆爪爬爱父爷爹片版牌牙牛牡牢物牵特犬犯状犹狐狗狠独狰狸狼猎猛猜獠玄率玉王玕玖玦玩环现玺珀珍珠班球琅理琉琢琥琮琳琴琵琶瑜瑶瑾璃璧瓜瓢瓣瓦甘甜生甥用甩田由甲电画界畔留略疏疑疗疟疥疫疮疲疳疹疼疾病症痒痕痛痢痰瘆瘟瘦瘫瘴瘸瘿登白百的皇皋皮皱盆益盏盐盖盘盛目盯直相盾省眉看真眨眼着睁睛睡瞄瞅瞎瞒瞧瞬瞰瞳矛矢知矩短矮石矾矿码砂砍研砖破砸础硬确碍碎碗碟碰碴碾磁磕磨示礼祖祝神祟祠祥福禹离禾秀私秋种科秒租秦秧积称移稀程稍稠稳稻稼稿穗穴究穷空穿突窄窑窖窗窜窝窟窫窳窿立竖站竞章童端竹竿笃笆笑笔笛笠符第笼等筋筐筑答筛筝筷筹签简箍箔箕算管箭箱篓篝篮篱篷篾簇簧簸簿籍米类籽粉粒粗粘粥粮精糊糕糖糙糠系素索紧紫累絮纟红约级纪纯纱纵纸纹线练组细织终绊绍经绑结绕绘给络绝绞统绣继绪绫续绳维绵绷绸绺绽绿缀缓缕编缝缠缨缩缸缺罄罐网罗罚罩罪置署羁羊群羽羿翅翎翔翘翻翼耀老考者而耐耕耗耙耳耷耸耽耿聊职联聚肆肉肋肌肘肚肝股肤肥肩肯育肿胀胃背胖胜胡胭胳胸能脂脆脉脊脐脑脓脖脚脱脸腊腌腐腕腥腮腰腻腾腿膀膊膏膛膝膨臂自臭至致臼舀舅舌舍舒舔舞舟航般舱船良色艳艺艾节芍芎芒芝芤芦芪芯花芷芽苍苏苓苔苗若苦英范茅茎茬茯茱茵茶草荒荔荡荫药荷莫莲获菊菖菜萆萝营萧萸落董葫葱葵蒂蒋蒙蒲蒸蒿蓄蓝蔡蔫薄薛薰藉藏藤藻蘸虎虚虫虬虾蚀蚁蚂蚊蚕蚩蛀蛇蛊蛋蛙蛰蜂蜜蜡蜷蝉蟀蟋蟠血行衔街衙衡衣补表衫衬衰袁袄袅袋袍袖被袭袱裁裂装裕裙裤裳裹褂褥褪西要覆见观规视览觉角解触言誊计认讨让议记讲许讹论设证识诉诊词译试诛话询该详语误诱说请读谁调谜谢谭谱谷豆象豹贝负财责贤败账货质贩贪贫购贯贰贴贵费贺贼贾资赋赏赔赖赛赠赢赤赫赭走赵赶起趁超越趟足趴趾跃跄跑跛距跟跤跨跪路跳跺踉踏踢踩踪踮蹄蹚蹦蹬蹭蹲蹿身躯躲躺车转轮软轰轴轻载辅辈辉辋辐辑输辙辟辨辰边达过迈迎运近返还这进远连迟述迷迹追退送适逃选透逐递途逗通逝速造逢逻逼遇遍道遣遮避邑邓邢那邦邪邮邱邵邹邻郊郎郑郝部郭都配酒酱酸醋醒采里重野量金鉴针钉钟钥钩钮钱钵钹钻铁铃铛铜银铺锁锄锅锈锋错锚锣锤锦键锹镇镜镶长门闪闭问闲间闷闹闻阁阎队防阳阴阵阶阻阿附际陆陈降限院除险陪陶陷随隐隔隘难雀雁集雇雕雚雨雪零雷雾需霆震霖霜露青静非靠面靶鞋韩韭音页顶项顺顾顿预领颈颊频颗题颜额颠颤风飘飞食餮饕饥饭饱饺饼饿馆馍首馗香马驮驯驱驴驾驿验骑骜骤骨高髯髻鬃鬼魂魏魔鱼鲜鲤鸟鸡鸢鸾鹊鹏鹤鹿麦麻黄黎黏黑默鼎鼓鼠鼻齐龙龚龟！（）＋，：；＝？～";
async function warmFonts() {
  const c = await caches.open(FONTS);
  const mark = FONT_CSS + "&v=" + VERSION; if (await c.match(mark)) return; // 每一版查一次：新用到的字也补上，存过的不重下
  const res = await fetch(FONT_CSS);
  if (!res.ok) return;
  const css = await res.clone().text();
  await c.put(FONT_CSS, res);
  const codes = [...USED].map(ch => ch.codePointAt(0)), want = [];
  for (const face of css.match(/@font-face\s*{[^}]*}/g) || []) {
    const url = (face.match(/url\(([^)]+)\)/) || [])[1], ur = (face.match(/unicode-range:\s*([^;}]+)/) || [])[1];
    if (!url || !ur) continue;
    const rs = ur.split(",").map(x => x.trim().replace(/^U\+/i, "").split("-").map(h => parseInt(h.replace(/\?/g, "0"), 16)));
    if (codes.some(cp => rs.some(([a, b]) => cp >= a && cp <= (b ?? a)))) want.push(url.replace(/["']/g, ""));
  }
  let all = true;
  for (let i = 0; i < want.length; i += 6)
    await Promise.all(want.slice(i, i + 6).map(u => c.match(u).then(x => x || fetch(u, { mode: "cors" }).then(r => r.ok ? c.put(u, r) : (all = false)).catch(() => { all = false; }))));
  if (!all) return; // 没下全，下次再补
  for (const r of await c.keys()) if (r.url.includes("&v=")) await c.delete(r);
  await c.put(mark, new Response(""));
}
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // 打开页面：先用这一版存好的页面（断网也能开）；其余文件先查这一版的，再查旧版的，都没有再上网拿、顺手存下
    if (/\/packs\/\w+\.bin$/.test(u.pathname)) { e.respondWith(grab(u.origin + u.pathname)); return; }
    e.respondWith((async () => {
      const c = await caches.open(SHELL), x = await c.match(r.mode === "navigate" ? "index.html" : r, { ignoreSearch: true }) || (r.mode === "navigate" ? null : await caches.match(r, { ignoreSearch: true }));
      if (x) return x;
      const res = await fetch(r);
      if (res.ok && r.mode !== "navigate") c.put(r, res.clone());
      return res;
    })());
    return;
  }
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(FONTS).then(c => c.match(r).then(x => {
      const net = fetch(r).then(res => { c.put(r, res.clone()); return res; }).catch(() => x);
      return x || net;
    })));
  }
});
