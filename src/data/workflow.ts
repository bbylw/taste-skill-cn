export type Step = {
  /** 步骤名（刻意不用 01/02/03 编号 —— 这种编号本身就是需要判失败的套路） */
  name: string;
  title: string;
  body: string;
  /** 这一步用到的脚本 / 文件 */
  tool?: string;
};

export const STEPS: Step[] = [
  {
    name: '分类',
    title: '先把客户归到六类业务里',
    body: '每个页面在动手前先声明自己是 software、gaming、tech（技术硬件）、product、service 还是 place。这个分类决定后面发什么牌：科技与游戏页才配 shader、滚动场景和 3D 物件；咖啡馆、酒店、商店、工作室与服务类页面只用照片、字体和平涂颜色。',
  },
  {
    name: '发牌',
    title: '按行业发配色、字体与首屏版式',
    body: 'start.mjs 按业务类型和行业（--trade cafe、--trade "developer tool"）发一套配色与一组 Google Fonts，并输出 <head> 链接和 :root 令牌。deal.mjs 再从十一种实测过的首屏版式里发一张：split、centred、product、photo、place、collage、editorial、word、film、statement、triptych。',
    tool: 'scripts/start.mjs · assets/layout/deal.mjs',
  },
  {
    name: '起步',
    title: '从一个共享系统开始，而不是从空白画布',
    body: '所有构建都从 assets/starter.html、system.css 与 layout.css 起步：桌面 1440×900 下一个区块占一屏，左右内容边缘对齐，导航固定，页脚是单屏的 footer.closing。版式先按屏幕逐块规划，再写标记。',
    tool: 'assets/starter.html',
  },
  {
    name: '构建',
    title: '真实的产品界面、真实照片、真实图标',
    body: '软件与科技页用 assets/ui 里的产品界面片段、feature-card 面板与节点图来展示产品；地点、商店、餐饮与非技术产品页以策展照片、字体和平涂颜色为主。photos.mjs 按行业发照片并强制重量预算，icons.mjs 把真实品牌与界面图标解析成本地 SVG，页脚只留一行可展开的署名。',
    tool: 'scripts/photos.mjs · scripts/icons.mjs',
  },
  {
    name: '动效',
    title: '每一页都有入场与一个发牌 moment',
    body: '首屏在加载时入场一次：h1 逐行升起，正文与按钮跟上，图片从 1.05 落定，全程约一秒；无脚本、打印与 reduced motion 下直接按静态呈现。每页再发一个 moment，长页两个。shader、滚动场景与 3D 物件只出现在 software、tech 和 gaming 页，并受四个 WebGL 上下文的上限约束。',
    tool: 'scripts/effects.mjs · scripts/moments.mjs',
  },
  {
    name: '过闸',
    title: '在真实浏览器里量，再用完成闸门收尾',
    body: 'consistency.mjs 通过 HTTP 在 headless Chrome 里以 1440、1024、820、768、390 渲染页面，逐条判 PASS / WARN / FAIL。gate.mjs 守住收尾：最多三轮，必须做到没有可修的 FAIL，最后只输出一行 GATE: PASS / FAIL / OPEN / SETUP / ERROR / OFF。',
    tool: 'scripts/consistency.mjs · scripts/gate.mjs',
  },
];

/** 六类业务与它们拿到的效果预算 */
export const PAGE_KINDS: { kind: string; note: string }[] = [
  { kind: 'software', note: '软件产品：展示真实产品界面，可拿 shader、场景与 moment。' },
  { kind: 'gaming', note: '游戏：世界与角色优先，可拿 shader、场景与 3D 物件。' },
  { kind: 'tech', note: '技术硬件：产品在真实场景中的照片、部件与爆炸图。' },
  { kind: 'product', note: '非技术产品：真实照片、产品视图与克制的动效。' },
  { kind: 'service', note: '服务：照片与字体主导，一个或两个 moment。' },
  { kind: 'place', note: '地点：咖啡馆、酒店、商店、工作室，零 WebGL。' },
];

/** 十一种首屏版式 */
export const HERO_LAYOUTS = [
  'split',
  'centred',
  'product',
  'photo',
  'place',
  'collage',
  'editorial',
  'word',
  'film',
  'statement',
  'triptych',
];

/** 技能里的工具 */
export const TOOLS: { name: string; note: string }[] = [
  { name: 'scripts/start.mjs', note: '按行业发配色与 Google Fonts，输出 <head> 与 :root 令牌。' },
  { name: 'assets/layout/deal.mjs', note: '发十一种实测过的首屏版式；check.mjs 用超长标题做压力测试。' },
  { name: 'scripts/photos.mjs', note: '按行业发策展照片，控制图片重量，写页脚署名行。' },
  { name: 'scripts/icons.mjs', note: '把真实品牌与界面图标解析成本地 SVG。' },
  { name: 'scripts/effects.mjs', note: '为科技、游戏与软件页发 shader 地面。' },
  { name: 'scripts/moments.mjs', note: '为每一类页面发入场与滚动 moment。' },
  { name: 'scripts/gate.mjs', note: '完成闸门：最多三轮，直到没有可修的 FAIL。' },
  { name: 'scripts/copy-lint.mjs', note: '约 30ms 扫一页，统计模型腔与文案套路。' },
  { name: 'scripts/consistency.mjs', note: '真实浏览器检查器，多宽度逐条判 PASS / WARN / FAIL。' },
  { name: 'scripts/perf.mjs', note: '页面重量与速度。' },
  { name: 'scripts/shoot.mjs', note: '整页与逐区块截图。' },
];

/** 检查器会直接判失败的项目 */
export const GATE_FAIL: string[] = [
  '页面出现空白视觉，或 shader 在真实浏览器里没有跑起来',
  '文本或按钮的对比度低于 WCAG 门槛',
  '网格、分栏或内容左右边缘没有对齐',
  '区块高度漂移，相邻区块互相侵占',
  '占位文案，或编造的街道门牌号',
  '首屏没有入场动效（hero-enter）',
  '整页没有任何发牌的 moment（moment-none）',
  '手机宽度下文字压文字、图片压按钮、固定栏盖住内容（collide）',
  '可点目标小于 32px 高或 24px 宽，且与相邻目标过近（tap-size）',
  '区块内部空白超过 50%（empty-area）',
  '文案检查器判定为模型腔（copy-lint）',
  '产品页的图片从不展示产品，或反复使用同一个视图',
];

/** 检查器会给出警告的项目 */
export const GATE_WARN: string[] = [
  '区块内部空白在 35% 到 50% 之间',
  '可点目标在 32 到 44px 之间，或相邻目标间距偏小',
  '同一个实物整件出现在超过三个区块（same-object）',
  '手机首屏的折叠线下才出现关键内容',
  'Web 字体从未真正加载（font-load）',
  '慢速网络下图片出现空洞',
];

/** 照片的来源与许可 */
export const PHOTO_SOURCES: { name: string; note: string }[] = [
  { name: '客户自有照片', note: '优先级最高；没有时才使用库里的替身照片，并明确标注。' },
  { name: 'Wikimedia Commons', note: '品牌自带离线 WebP 照片集，可按行业发牌。' },
  { name: 'Unsplash', note: '与 Commons 一起构成按行业策展的照片库。' },
];

export const PHOTO_LICENSES = ['公共领域（Public Domain）', 'CC0', 'CC BY', 'CC BY-SA'];

export const PHOTO_CLI: { flag: string; note: string }[] = [
  { flag: 'search', note: '向 Wikimedia Commons 检索大尺寸、允许许可的 JPEG' },
  { flag: 'fetch', note: '下载检索结果，像库里的照片一样使用并记录署名' },
  { flag: 'credits', note: '打印页脚那一行可展开的署名' },
  { flag: '--draft-lead', note: '客户还没有照片时，允许库照片作为草案主图' },
  { flag: 'TASTE_SKILL_RECENT', note: '跨项目共享最近用过的照片与配色，避免两家店从同一张图开始' },
];

export const REQUIREMENTS: { label: string; value: string; note: string }[] = [
  {
    label: '运行时',
    value: 'Node 22+',
    note: '技能里的所有脚本都直接跑在 Node 22 上，不安装任何依赖',
  },
  {
    label: '浏览器',
    value: 'Chrome · Edge · Chromium',
    note: '检查器通过真实浏览器渲染页面；不在标准路径时用 CHROME_PATH 指定',
  },
  {
    label: '可选',
    value: 'ffmpeg',
    note: '用于 WebP 输出与首屏照片的手机裁切；没有它也能构建',
  },
  {
    label: '密钥',
    value: '不需要',
    note: '全程不用 API Key；自带的 Commons 照片可离线使用',
  },
  {
    label: '网络',
    value: '仅在下载时需要',
    note: '额外照片、Google Fonts 与品牌图标需要联网；其余步骤可离线完成',
  },
];

export const TESTING = {
  headline: '44 个站点的实测，把问题修进 2.5.1',
  body: '上游用 44 个站点测试了 2.5.0，随后把暴露的问题修进 2.5.1：构建会一直迭代到检查器干净，每一页都有一点动效，没有照片的产品用真实替身照片展示，配色贴合行业，文案有自己的声音，手机上没有任何东西压在别的东西上。技能自带的页面模型现在在 1440 与 390 两个宽度都能通过检查器。',
};
