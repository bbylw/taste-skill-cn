export type ChangeGroup = {
  heading: string;
  items: string[];
  /** 列表类型：bullet 或 checked */
  kind?: 'bullet' | 'plain';
};

export type Release = {
  version: string;
  date: string;
  /** 是否当前版本 */
  current?: boolean;
  /** 一句话摘要 */
  summary: string;
  groups: ChangeGroup[];
};

/** 内容取自上游 CHANGELOG.md，按中文阅读习惯重组 */
export const RELEASES: Release[] = [
  {
    version: '2.5.1',
    date: '2026-11-07',
    current: true,
    summary:
      '对 2.5.0 的 44 个站点实测：构建会一直迭代到检查器干净，每一页都动一点，没有照片的产品用照片展示，配色贴合行业，手机上没有任何东西压在别的东西上。',
    groups: [
      {
        heading: '完成闸门',
        items: [
          'gate.mjs 在构建第一步启动，gate.mjs index.html 跑检查器与版式检查，最后只留一行：GATE: PASS / FAIL / OPEN / SETUP / ERROR / OFF。',
          '最多三轮；两个检查器 WARN 被升为 FAIL：首屏没有入场（hero-enter）与整页没有发牌 moment（moment-none）。',
          '误判的 FAIL 可在 .taste-skill/waivers.json 里带理由豁免，最多五个；报告开头列出 GATE 行、豁免与所有未关闭的 FAIL。',
          '在 Claude Code 里作为 Stop hook 运行；Codex 与 Antigravity 用各自的 hook 文件调用同一条命令。闸门不会困住 Agent：拦截次数有上限，崩溃或框架壳只拦一次。',
        ],
      },
      {
        heading: '每一页都有动效',
        items: [
          '每个首屏加载时入场一次：h1 逐行升起，正文与按钮跟上，图片从 1.05 落定，全程约一秒；无脚本、打印与 reduced motion 下按静态呈现。',
          '每页发一个 moment，长页两个。咖啡馆、商店、工作室与服务只用照片与字体主导的 moment，零 WebGL。',
          '新增 photo-chapters、picture-develops、word-highlight、pinned-chapters；退役 lines-rise、window-parallax、word-rotate。',
        ],
      },
      {
        heading: '产品与照片',
        items: [
          '没有客户照片的实体产品、硬件或游戏，用同类物品的授权替身照片展示，并逐张列进报告。',
          'photos.mjs search 向 Wikimedia Commons 检索大尺寸、允许许可的 JPEG，排除 NC / ND、绘画、地图、Logo 与渲染图。',
          '只有简报表明确要求 3D 或渲染时，才制作产品渲染；游戏没有美术时，用其世界设定的替身照片压上大字名称。',
          '设置 TASTE_SKILL_RECENT 可跨项目共享最近用过的照片与配色，避免两家店从同一张照片开始。',
        ],
      },
      {
        heading: '配色、文案与无障碍',
        items: [
          '每套配色标注适用行业，start.mjs deal --trade cafe 会优先发该行业的牌；新增八套浅色配色，地点类行业有七到十三套可发。',
          '新增文案层 copy-voice、copy-registers、copy-moves、copy-tells 与 copy-lint.mjs，约 30ms 扫一页；模型腔超过预算即 FAIL，品牌名里的词只 WARN。',
          '检查器新增可访问名称、alt、可见标签、标题层级、Tab 焦点环、跳转链接、菜单状态、lang、标题、描述与分享标签检查。',
          'starter 增加 head 区块、跳转链接、lang 与带逐字段错误提示的 booking-form。',
        ],
      },
      {
        heading: '手机与检查器',
        items: [
          '手机上区块至少一屏并随内容增长，不再固定高度把最后几行压到下一屏；链接、导航名、页脚链接与小按钮都是 44px 目标。',
          '新增 collide（文字压文字、图片压按钮、固定栏盖内容）、tap-size 与 320 宽度检查；empty-area 在 35% 警告、50% 失败。',
          '修掉六个会误判技能自带首屏的假阳性；11 个首屏 demo、starter 与两个 in-page 页面在 1440 与 390 全部无 FAIL。',
          '空文件夹生成静态页面；现有项目用自己的技术栈；要求 Next.js 时构建静态导出并在构建后的页面上检查。',
        ],
      },
    ],
  },
  {
    version: '2.5.0',
    date: '2026-11-05',
    summary:
      '围绕 figma.com、x.ai 级别的专业公司网站彻底重建，替换 2.1.x 的方向表与应用界面流水线。',
    groups: [
      {
        heading: '重建后的页面系统',
        items: [
          '所有构建从 starter.html、system.css、system.js 与 assets/layout 起步；首屏独占第一屏，正文区块与页脚按 1440×900 规划成一到两屏。',
          'deal.mjs 发十一种实测过的首屏版式：split、centred、product、photo、place、collage、editorial、word、film、statement、triptych。',
          '页面先声明业务类型：software、gaming、tech、product、service 或 place；shader、滚动场景与 3D 物件只发给前三类，并受四个 WebGL 上下文上限约束。',
        ],
      },
      {
        heading: '真实素材与检查',
        items: [
          'assets/ui 提供 19 个真实产品界面片段，配合 feature card 面板、交互组件与节点图展示软件产品。',
          'photos.mjs 按行业发 Unsplash 与 Commons 照片，控制图片重量，禁止图片说明，统一写一行页脚署名。',
          'icons.mjs 把真实品牌、文件类型与界面图标解析成本地 SVG；不再手绘假图标。',
          'consistency.mjs 替换 inspect.mjs 与 lint.mjs，在 1440、1024、768、390 上运行 100 多项真实浏览器检查。',
          '没有照片的实体产品用 JSON 规格在真实材质里渲染，产品首屏必须占内容宽度的 60% 以上；同一个实物整件最多出现在三个区块。',
        ],
      },
    ],
  },
  {
    version: '2.1.5',
    date: '2026-10-25',
    summary: '社区反馈的一批修复。',
    groups: [
      {
        heading: '修复',
        items: [
          'charts.js 与 Stage.split 会转义插入的文字，用户数据里的图表标签或标题不能再注入标记。',
          '同时使用多个平板宽度时，--widths 不再丢失 1024 与 768 的截图。',
          '每个控件都能用键盘操作并有可访问名称；控件用自身形态解释自己，而不是靠旁边的一句话。',
          'Boska、Erode 与 Sentient 请求斜体字重，浏览器不再伪造斜体。',
          'edge-text 在读者真正看到文字的位置测量，被省略号截断的行不再误判。',
          '最后一步检查改为在生产构建上运行；检查器发现 Vite、webpack 或 Next 开发服务器时会警告。',
        ],
      },
    ],
  },
  {
    version: '2.1.4',
    date: '2026-10-20',
    summary: '修掉浏览器 profile 互相删除的问题，并让清理变得安全。',
    groups: [
      {
        heading: '修复',
        items: [
          '一次检查可能删掉另一次仍在运行的检查所用的 Chrome profile；现在每个 profile 带 owner 文件，只在确认机器与进程都已死亡时才清理。',
          '没有 owner 文件的旧 profile 不会被自动删除，需要手动清理临时目录里的 ad-chrome-* 文件夹。',
        ],
      },
    ],
  },
  {
    version: '2.1.3',
    date: '2026-10-19',
    summary: '一个仓库，一个技能。design-taste-frontend 本身没有变化。',
    groups: [
      {
        heading: '仓库结构',
        items: [
          '经典技能搬到 Leonxlnx/taste-skill-classics：high-end-visual-design、minimalist-ui、industrial-brutalist-ui、gpt-taste、stitch-design-taste、design-taste-frontend-v1 与 design-taste-frontend-v2-experimental，安装名与文件不变。',
          '品牌、图像生成与 redesign 的指针文件夹被移除；imagegen 系列已在 Leonxlnx/imagegen-skills，redesign 已并入 design-taste-frontend。',
          '移除 research/laziness、过时的 skills/llms.txt、skill.sh 与未使用的图片。',
          'README 改用语标，TasteCode 横幅在暗色模式下更醒目，徽章更少，社区赞助者始终显示。',
        ],
      },
    ],
  },
  {
    version: '2.1.2',
    date: '2026-10-19',
    summary: '修掉技能在 Claude Code 里静默不加载的问题。',
    groups: [
      {
        heading: '修复',
        items: [
          'description 里未加引号的冒号让 YAML frontmatter 解析失败，技能被静默丢弃；现在改成折叠块标量。',
          '新增 frontmatter 测试与 GitHub Actions：每次推送都检查所有 SKILL.md、插件清单、注册表与脚本语法。',
        ],
      },
    ],
  },
  {
    version: '2.1.1',
    date: '2026-10-19',
    summary: '只需要记住一个技能，其余旧技能改为按名调用。',
    groups: [
      {
        heading: '变化',
        items: [
          '经典技能改为按名显式调用，不再被模型自动选中。',
          '重设计并入 taste-skill：SKILL.md 增加完整的改造路线，先在真实浏览器里记录改动前，再保留技术栈、内容与有效的部分，依次改字体、颜色、框架与组件状态。',
          '图像生成技能搬到 Leonxlnx/imagegen-skills，安装名不变。',
          'full-output-enforcement 被移除；Claude Code 分成 taste-skill 与 taste-skill-classics 两个插件。',
        ],
      },
    ],
  },
  {
    version: '2.1.0',
    date: '2026-10-19',
    summary: '为滚动场景打地基，并让应用界面成为默认技能的一部分。',
    groups: [
      {
        heading: '新增',
        items: [
          'assets/scenes 的 stage.js 与 stage.css：用原生滚动驱动粘性舞台，可选 Lenis 平滑，触摸与 reduced motion 下关闭。',
          'scenes.mjs 在桌面与手机上逐段拍摄场景，inspect.mjs --film 拍整段滚动，场景没启动或静止即判失败。',
          '软件产品页面把展示的每个界面片段都建成真实应用的一部分：真实数据、真实图表、真实空态。',
          '新增应用界面路线：仪表盘、后台、设置与收件箱有自己的构建流程与检查规则。',
        ],
      },
    ],
  },
  {
    version: '2.0.0',
    date: '2026-10-13',
    current: false,
    summary: 'taste-skill 变成 v2：从一份说明书变成一个带方向库、真实图片流程和真实浏览器检查器的技能文件夹。',
    groups: [
      {
        heading: '仓库变化',
        items: [
          'taste-skill（安装名 design-taste-frontend）现在是 v2，一个全新的技能。安装名没有变。',
          '原来的默认版本 v2 (experimental) 保留为 taste-skill-v2-experimental（安装名 design-taste-frontend-v2-experimental）。',
          'v1 原样保留为 taste-skill-v1（安装名 design-taste-frontend-v1）。',
          '新增 CHANGELOG.md。',
          'Codex 可以把整个集合装成插件（.codex-plugin/、.agents/plugins/）。',
          '插件清单版本号统一为 2.0.0。',
          'skill.sh 现在同时接受安装名与文件夹名。',
          '移除了不再使用的赞助与 README 图片、scripts/ 里的一次性素材脚本，以及与 v2 相冲突的旧 Copilot 指令。',
        ],
      },
      {
        heading: 'v2 怎么工作',
        items: [
          '盘点：动手设计前，先列出这个客户独有的东西。',
          '抽牌：draw.mjs 从二十个研究方向里发三张牌，Agent 挑一张；随后脚本从方向库里发出字体系统、配色、首屏构图与分区构图。每个蓝图下方都会标注它与家规冲突的地方。',
          '立论：用一句话把客户自己的素材与那个方向的手法系在一起，并与最近的竞争者比对；再给访客一件能做的事。',
          '构建：内容写全；项目没有照片时，从开放馆藏里找主题真实世界的图片并署名。',
          '过闸：lint.mjs 扫源码，inspect.mjs 在真实浏览器里以 1440 / 768 / 390 三个宽度测量并判失败。',
          '回看：Agent 用自己的截图按评分表批判自己，修掉最差的三处，最多三轮。',
        ],
      },
      {
        heading: '真实图片与动效成为硬性要求',
        items: [
          'few-pictures：整页少于四张真实图片直接失败。照片、档案图像、影像、位图作品都算，SVG 手绘不算。',
          'no-real-pictures / no-footage：真实照片少于两张、或完全没有影像时给出警告。',
          'still-page：会动的元素少于 8 个失败，少于 16 个警告。计数覆盖 CSS 动画、过渡、Web Animations 与脚本驱动的变换。',
          'assets.mjs --video 可以检索开放许可的影像片段，用于静音循环播放。',
          '旧的「一处动效、其余不动」预算被取消；但每个区块都用同一套淡入上移，仍然禁止。',
        ],
      },
      {
        heading: '测试与成本',
        items: [
          '五轮盲评、六个需求：v2 的页面过检查器时各 0 次失败，无技能的页面 8 到 13 次。',
          '最后一轮的三个需求里，v2 得 7.7，无技能 7.8，另一款设计技能 7.2。',
          '一次完整构建约 30 到 45 分钟、几十万 tokens。',
        ],
      },
    ],
  },
  {
    version: 'v2-experimental',
    date: '上一版默认',
    summary: '单文件、三旋钮驱动的重写版。保留了旋钮哲学，加上结构、硬性规则与 Agent 真正能照做的实现模式。已冻结，不再迭代。',
    groups: [
      {
        heading: '新增章节',
        items: [
          '§0 需求推断：动手写代码前先读场，声明一句话的设计判断。',
          '§2 需求到设计系统的映射：认出 Material / Fluent / Carbon / Polaris 等体系时，直接用官方包。',
          '§8 暗色模式协议：默认双模式，按项目声明令牌策略，强制对比度与层级对齐。',
          '§11 改造协议：先判断模式（全新 / 保持 / 大改），审计之后再动手。',
          '§12 区块库契约：用可迭代、有出处的方式扩充真实区块实现。',
          '§13 明确的边界：仪表盘、数据表、多步表单、原生移动端等不在范围内。',
          '§14 交付前检查清单。',
        ],
      },
      {
        heading: '被强化的禁令',
        items: [
          '全页禁止出现长破折号（em-dash），标题、正文、按钮、替代文本一律算。',
          '禁止「00 / INDEX」「06 · how it works」这类编号式小标签。',
          '禁止首屏出现版本号、装饰性状态点、滚动提示、图片上的胶囊标签。',
          '禁止用 div 拼假的界面截图，禁止在列表每一行上下加细线。',
          '禁止手写 SVG 图标，改用 Phosphor / HugeIcons / Radix / Tabler。',
        ],
      },
      {
        heading: '设计规则',
        items: [
          '全页只有一个强调色，一套圆角系统。',
          '每个 CTA 必须通过 WCAG AA 对比度。',
          '主标题不超过两行，副文案不超过 20 个词。',
          '整页锁定一种主题，不允许中途明暗翻转。',
        ],
      },
      {
        heading: '动效',
        items: [
          '动效库统一到 Motion（motion/react，Framer Motion 的新名字）。',
          '给出 GSAP 粘性堆叠与横向平移的标准代码骨架。',
          '禁止 window scroll 监听、用 React state 做滚动计算、在 rAF 循环里改 React state。',
          'MOTION_INTENSITY 大于 3 时必须处理 prefers-reduced-motion。',
        ],
      },
    ],
  },
  {
    version: 'v1',
    date: '最初的版本',
    summary: '最初的发布：旋钮驱动的理念、反套路规则、以及一套模式名参考词汇。保存在 skills/taste-skill-v1/，安装名 design-taste-frontend-v1。',
    groups: [],
  },
];
