// 山海药庐 离线缓存（tools/build_web.py 生成，别手改）
const VERSION = "987aa618b5", SHELL = "shanhai-" + VERSION, PACKS = "shanhai-packs", FONTS = "shanhai-fonts", MOST = 200e6;
const FILES = ["./", "index.html", "app.js", "catalog.js", "style.css", "manifest.webmanifest", "icons/icon-512.png", "icons/icon-192.png", "icons/icon-180.png", "icons/icon-32.png"];
const FIRST = ["packs/80ff48ef5a10.bin", "packs/af40fe5ec938.bin", "packs/75fd54715df6.bin", "packs/fb6cfe1cae89.bin", "packs/3c6482a01e66.bin", "packs/4484c89dda73.bin", "packs/2b93ab023c1a.bin", "packs/a4c8cfcc490a.bin", "packs/69be3387928c.bin", "packs/4cef986959d6.bin", "packs/74c785dc3ab4.bin", "packs/0058ce0a782b.bin", "packs/df87565722dc.bin", "packs/da18cb515998.bin", "packs/7261aaa7442b.bin", "packs/f276cdf8e266.bin", "packs/3bdb1ffbd1a6.bin", "packs/62ee1ef1c338.bin", "packs/e0faacee4077.bin", "packs/94abbb458bae.bin", "packs/7e04835d7969.bin"], LATER = [["packs/856b09ce2c2c.bin", 1070258], ["packs/4c6fcb8ca1c7.bin", 736488], ["packs/ead0c1c05529.bin", 1219952], ["packs/aa42a30852d7.bin", 368420], ["packs/14f02ba4a79a.bin", 986254], ["packs/fae83dbf2d4c.bin", 978908], ["packs/c3a950bbf782.bin", 1209338], ["packs/0e5741cc94f8.bin", 628596], ["packs/a0ea4023520c.bin", 575370], ["packs/7ded3c2e1fc9.bin", 1167840], ["packs/5b37fabe2f8f.bin", 636306], ["packs/25e71cb4f43a.bin", 984562], ["packs/bc8958f93686.bin", 636468], ["packs/dea542cedefc.bin", 1179434], ["packs/262edee7a18c.bin", 1133478], ["packs/7007529d455b.bin", 326726], ["packs/e044c9e45332.bin", 990284], ["packs/46fdef67025f.bin", 1124734], ["packs/c4c3c88d52e7.bin", 538090], ["packs/7e8eebdd8ff2.bin", 756172], ["packs/67a635c8f85f.bin", 716850], ["packs/87becb773b93.bin", 835078], ["packs/a4ef3d3029b2.bin", 946466], ["packs/f27d0dd415d9.bin", 706474], ["packs/0be9b307ee5d.bin", 473788], ["packs/9dc9ae9c5dea.bin", 1051144], ["packs/e725393c0bb6.bin", 595520], ["packs/a5c669624c01.bin", 837684], ["packs/4ef5120f0294.bin", 701082], ["packs/f12582114f98.bin", 480944], ["packs/583303049f40.bin", 782026], ["packs/c10b61b0440c.bin", 338370], ["packs/17805f7da5c8.bin", 863096], ["packs/68053cba8117.bin", 365378], ["packs/1ff1e5e8055d.bin", 698712], ["packs/ef4f3181fe39.bin", 735526], ["packs/e68316cd2328.bin", 401624], ["packs/608f180daba7.bin", 593576], ["packs/5bdcb0a9524b.bin", 413252], ["packs/f6f2708eb5ec.bin", 857630], ["packs/407230d7e9ed.bin", 600170], ["packs/8050ace32100.bin", 732942], ["packs/90e5508ebf92.bin", 1143576], ["packs/09ebf5b1f89a.bin", 583964], ["packs/bbf764b5aef7.bin", 789810], ["packs/ce87c7f752b1.bin", 604002], ["packs/3967b0e53003.bin", 886784], ["packs/1a7f70c43cef.bin", 615430], ["packs/a47c41a18687.bin", 689080], ["packs/25e91533a4e1.bin", 623638], ["packs/dd5feefaf747.bin", 784900], ["packs/27294e009593.bin", 1226636], ["packs/6c84f0854447.bin", 784736], ["packs/c430777cefad.bin", 333468], ["packs/6ad7a7db48db.bin", 581288], ["packs/bbb8affb66a6.bin", 1023896], ["packs/56e717de45e8.bin", 886270], ["packs/339493cb2eeb.bin", 458264], ["packs/46843ab9ef5d.bin", 335606], ["packs/acd7f3081d8c.bin", 832996], ["packs/f8b68968c882.bin", 442994], ["packs/97d563b1917a.bin", 701558], ["packs/71834078eb1c.bin", 502186], ["packs/3cb8d2aaad74.bin", 164792]]; // 图包：开场要用的 / 用到才下的 [地址, 字节数]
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
  await (await caches.open(SHELL)).addAll(FILES);
  await each(FIRST, 4, async u => { const r = await grab(full(u)); if (!r.ok) throw new Error(u + " " + r.status); });
  if (registration.active) await fill(); // 是更新、不是第一次装：把还没有的包也先下齐，换过去以后马上断网也不缺图
  await self.skipWaiting();
})()));
// 旧版的缓存先不清：旧页面可能还开着，要用。等新版的页面打开了再清（下面的 message）
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => { if (e.data && e.data.v === VERSION) e.waitUntil(tidy().then(() => Promise.all([warmFonts().catch(() => {}), fill()])).catch(() => {})); });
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
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;700&display=swap", USED = "—“”…‹›⁻→↔−─▸▾★✓✗➜　、。〇《》「」一丁七万丈三上下不与专且世丘丙业丛东丝丢两个中丰串丹为主举久么义之乌乍乎乏乐乔乘九也乡书买乱乳了事二于亏云互五井些亡交产亮亲人亿什仁今介仍从仑仓他仗付仙代令以们仰仲件价任份伍伏伐休众优伙会伞传伤伯估伴伸似但位低住体何余作你佩佬使例供依侧侯侵便保信修俯倍倒倔候倚借值倾假偏做停健偶偷傅储催像僵儿兀元兄充先光免兑兔兜入全八公六兰共关兴兵其具典养兼兽内册再冒写军农冠冬冯冰冲决况冷净准凉减凑凝几凭凳凶出击函刀刃分切刑划列刘则刚创初删判刨利别刮到制刷刺刻削前剑剧剩剪割剿劈力劝办功加务动助劫励劲势募勤勺勾匀包化北匠区医匾十千升午半华协单卖南博卜占卡卢卧卫印却卷历厉压厌厚原厨去县参又叉及双反发取受变叠口古句另只叫可台史右叶号司吃各合同名后吏吐向吒吓吕吗君吞吟否吧含听启吴吸吹吼呆告员呛呜呢周味呼命和咔咕咙咚咬咱咳品哆响哒哨哪哭哮唇唐唤售唱啃商啊啦啪啼喂喃喉喘喜喝喷嗓嗝嗦嗽嘟嘴嘶噎噗器噪噼嚓嚷囊四回因团园囱围固国图圃圆圈土在地场址均坊坏坐块坛坠坡垂型垫垮城域培基堂堆塌塘塞填境墓墙增墟墨壁壤士声壳壶处备复夏夔夕外多夜够大天太夫央失头夸夹夺奇奉奏奔奖套女她好如妆妖妙妥妪始姑姓姚姜姿威娃娘娥娲婆婴嫂嫌嫦子孔字存孙孟季学孩它宅守安宋完宗官定宜宝实审客宣室宫害宴家容宽寄密富寒察寨寸对导寿封射将小少尔尖尘尚尝尤就尹尺尽尾局屁层居屈屋屏屑展属屯山岁岔岗岳岸峡峨崔崩巅巍巡巢工左巨差己已巴巾币市布师帘帝带帧席帮常幅幌幕幡干平年并幸广庄庆床序庐库应底庙府废度座康廓廖延建开弃弄式弓引弟张弦弧弯弱弹强归当录形彩彭影往征径待很律徐徒得御循微徵德心必忍志忘忙忧快忽怀态怎怒怕急性怪总恢恭息恶悄悠悬情惊惜想愈意感愿慌慢慰憋懂懒戏成我或战戚截戬戳戴户房所扁扇手才扎扑打扔托扛扣执扩扫扬扭扯扶批找承技抄把抓投抖折抛抟抠抡抢护报抬抵抹抽拄担拆拉拍拐拔拖招拟拢拥拦拧拨括拱拳拴拼拽拾拿持挂指按挑挖挠挡挣挤挨挪振挺捂捅捉捎捕损捡换捣捧据捷捺掀掇授掉掌排探接控推揉描提插握揣揭搅搓搜搬搭摆摇摊摔摘摞撇撑撒撕撞撤撩撬播撺擂操擎擦攒支收改攻放故效敌救教敛敢散数敲整敷文斑斗料斜斥斧断新方施旁旋旗无既日旧早时旺昆明昏易星映春昨是昼显晃晏晒晓晕晚普景晴晶晾暂暑暖暗暴曲更曹曾替最月有服望朝期木未末本札术朱朵机朽杂权杆杌李杏材村杖杜束条来杨杵松板极枕林枚果枝枢枣枪枫枯架柄某染柜查柱柳柴柿栀标栏树栓栗校样根格栽桀桂桃框案桌桑档桥桨桩桶梁梅梢梦梨梭梯梼检棉棍棚棵椅椭楚楣楼概榜槐槛槽模横樵橙檐欠次欢欣款歇歌止正此步武歪死残段殿毂母每毒比毕毛毫毯氏民气氛水永汁求汉汗江池汤汪汽沈沉沌沙没河治沼沿泄泉法泛泡波泥泼泽洇洗洞洪活派流浅测济浏浑浓浪浮浴海涂消涌涎涟润涨淋淌淡深混添清渐渔渗渡渣温渭渲渴游湿溅源溜溪滑滚滞满滤滩滴漂漏演漪漫潘潭潮激濡瀑灌火灯灰灵灶灸炉炊炎炭炮炷炸点炼烁烂烘烛烟烧烫热烽焚焦焰然煎照煮熊熏熟熬燕爆爪爬爱父爷片版牌牙牛牡牢物牵特犬状犹狐狗独狰狸狼猎猛猜獠玄率玉王玕玦玩环现玺珀珍珠班球琅理琉琢琥琮琳琵琶瑜瑾璃璧瓜瓢瓣瓦甘甜生用甩田由甲电画界畔留略疏疗疫疲疹疼病症痒痕痛瘟瘦瘫瘴瘸登白百的皇皮盆益盏盖盘盛目盯直相盾省眉看真眼着睛睡瞒瞧瞬瞰矛矢知矩短矮石矾矿码砂砍研砖破砸硬确碎碗碰碴碾磁磨示礼祖祝神祟祠祥福禹离禾秀私秋种秒租秦秧积称移稀程稍稠稳稻稼稿穗穴究穷空穿突窄窑窖窗窜窝立竖站竞章童端竹笃笔笛符第笼等筋筐筑答筛筝筹签简箍箔算管箭箱篓篝篮篷簇簧籍米类籽粉粒粗粘粥粮精糊系素索紧紫累絮红约级纯纱纵纸纹线练组细织终绊绍经绑结绕绘给绝统绣继绪续绳维绷绸绿缀缓缕编缝缠缨缩缸缺罄罐网罗罚罩罪置羁群羽羿翅翎翔翘翻翼耀老考者而耐耕耙耳耷职联聚肉肌肘肚股肤肥肩肯肿胀胃背胜胡胳胸能脆脉脊脐脑脖脚脱脸腊腌腐腥腰腾腿膀膊膏膛膝膨臂自至臼舌舍舞舟航般船良色艳艺艾节芒芝芤芦芪芯花芽苍苏苔苗若苦英范茱茶草荒荡药荷莫莲获菊菖菜营萧萸落董葫蒋蒙蒲蒸蓄蓝蔡薄薛藉藏藤虎虚虫虬蚀蚩蛇蛊蛋蛙蛰蜡蝉蟀蟋血行衔街衙衣补表衫衰袁袅袋袍被袭袱裁裂装裕裙裳裹褥西要覆见观规视览觉角解触言誊计认讨让议记讲许讹论设证识诉诊词译试诛话询该详语误说请读谁调谜谢谭谱谷豆象豹贝负财责贤败账货质贪购贯贴贵费贺贼贾资赋赏赔赖赛赢赤走赵赶起超越趟足趴趾跃跄跑距跟跨跪路跳跺踉踏踢踩踪踮蹄蹦蹬蹲蹿身躯躲躺车转轮软轴轻载辅辉辋辐辑输辙辟辨边达过迈迎近返还这进远连迟述迷迹追退送适逃选透逐递途逗通逝速造逢逻逼遇遍道遣遮避邑邓那邪邮邱邵邹邻郊郎郑郝部郭都配酒酸醒采里重野量金鉴针钉钟钩钮钱钵钹钻铁铃铛铜银铺销锁锄锅锋错锚锣锤锦键镇镜长门闪闭问闲间闹闻阁阎队防阳阴阵阶阻阿附际陆陈降限院除险陶随隐隔隘难雁集雇雕雨雪零雷雾需霆震霖霜露青静靠面鞋韩音页顶项顺顾顿预领颈频颗题颜额颠颤风飘飞食餮饕饥饭饱饺饼馆首馗香马驯驱驾验骜骤骨高髯鬼魂魏魔鱼鲤鸟鸡鸢鸾鹊鹏鹤鹿麦麻黄黎黑默鼎鼓鼠鼻齐龙龚龟！（）＋，：；＝？～";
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
