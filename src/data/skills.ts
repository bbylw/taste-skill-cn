export type Skill = {
  /** 仓库中的文件夹名 */
  folder: string;
  /** 传给 `--skill` 的安装名（取自 SKILL.md frontmatter 的 name） */
  installName: string;
  /** 显示名 */
  label: string;
  /** 一句话定位 */
  tagline: string;
  /** 详细说明 */
  summary: string;
  /** 什么时候用它 */
  useWhen: string[];
  /** 分组标签，用于色块配色 */
  group: 'default' | 'moved';
  /** 特殊徽标，例如 Beta */
  badge?: string;
};

/** 默认技能：仓库里唯一一个「做设计」的技能 */
export const DEFAULT_SKILL: Skill = {
  folder: 'taste-skill',
  installName: 'design-taste-frontend',
  label: 'taste-skill',
  tagline: '2.5.1 · 默认技能',
  summary:
    '面向专业公司网站的艺术指导：先把客户归到 software、gaming、tech、product、service 或 place 中的一类，再逐屏规划页面。它从一套共享的 HTML/CSS 基础起步，发出配色、字体与首屏版式，用真实照片、真实品牌图标和真实产品界面构建，最后由真实浏览器里的检查器与完成闸门逐条验证。',
  useWhen: [
    '从零做一个对外的公司网站或营销页面',
    '重构一个「看起来像 AI 做的」现有页面',
    '需要艺术指导、真实素材流程与可量化的验收标准',
  ],
  group: 'default',
};

/** 技能文件夹里装了什么 */
export const SKILL_CONTENTS: { k: string; v: string }[] = [
  { k: 'SKILL.md', v: '主指令：业务分类、构建路线、重设计路线与完成闸门' },
  {
    k: 'references/',
    v: '二十余份参考文件：版式、系统、照片、图标、卡片、图表、动效、文案与闸门',
  },
  { k: 'library/', v: 'palettes.json 与 type.json：按行业发牌的配色与 Google Fonts 组合' },
  {
    k: 'scripts/',
    v: 'start、deal、photos、icons、effects、moments、consistency、gate、copy-lint、perf、shoot',
  },
  {
    k: 'assets/',
    v: 'starter.html、system.css/js，以及 ui、diagrams、icons、photos、effects、moments、scenes、objects、layout、backgrounds、motion',
  },
];

/** 已迁出默认仓库或状态发生变化的安装名 */
export type MovedGroup = {
  /** 分组状态标签，例如「已迁出」「已合并或移除」 */
  kicker: string;
  title: string;
  note: string;
  repoLabel: string;
  repoUrl: string;
  code: string;
  /** 代码块上方的一句话说明 */
  codeNote?: string;
  items: { name: string; installName: string; note: string }[];
};

export const MOVED_GROUPS: MovedGroup[] = [
  {
    kicker: '已迁出',
    title: '经典技能',
    note: '七个旧技能整体搬到独立仓库，安装名与文件都没有变。',
    repoLabel: 'Leonxlnx/taste-skill-classics',
    repoUrl: 'https://github.com/Leonxlnx/taste-skill-classics',
    code: 'npx skills add https://github.com/Leonxlnx/taste-skill-classics --skill "high-end-visual-design"',
    items: [
      {
        name: 'high-end-visual-design',
        installName: 'high-end-visual-design',
        note: '冷静、精致的界面：柔和对比、充足留白、弹性动效。',
      },
      {
        name: 'minimalist-ui',
        installName: 'minimalist-ui',
        note: '编辑型产品界面，克制的配色，清晰的结构。',
      },
      {
        name: 'industrial-brutalist-ui',
        installName: 'industrial-brutalist-ui',
        note: '强硬的机械感语言：瑞士字体、锐利的尺度对比。',
      },
      {
        name: 'gpt-taste',
        installName: 'gpt-taste',
        note: '面向 GPT 与 Codex 的更严格变体。',
      },
      {
        name: 'stitch-design-taste',
        installName: 'stitch-design-taste',
        note: '为 Google Stitch 准备的规则，可导出 DESIGN.md。',
      },
      {
        name: 'design-taste-frontend-v1',
        installName: 'design-taste-frontend-v1',
        note: '最初的 taste-skill，原样保留。',
      },
      {
        name: 'design-taste-frontend-v2-experimental',
        installName: 'design-taste-frontend-v2-experimental',
        note: '单文件、三旋钮驱动的上一版默认技能，已冻结。',
      },
    ],
  },
  {
    kicker: '已迁出',
    title: '图像生成技能',
    note: '只产出设计图、不写代码，四个技能整体搬到独立仓库。',
    repoLabel: 'Leonxlnx/imagegen-skills',
    repoUrl: 'https://github.com/Leonxlnx/imagegen-skills',
    code: 'npx skills add https://github.com/Leonxlnx/imagegen-skills --skill "imagegen-frontend-web"',
    items: [
      {
        name: 'imagegen-frontend-web',
        installName: 'imagegen-frontend-web',
        note: '网站构图：首屏、落地页、多区块页面。',
      },
      {
        name: 'imagegen-frontend-mobile',
        installName: 'imagegen-frontend-mobile',
        note: 'iOS、Android 与跨平台的移动端屏幕与流程。',
      },
      {
        name: 'brandkit',
        installName: 'brandkit',
        note: '品牌套件板：Logo 方向、配色、字体与应用。',
      },
      {
        name: 'image-to-code',
        installName: 'image-to-code',
        note: '先生成参考图、再分析，最后实现与之一致的前端。',
      },
    ],
  },
  {
    kicker: '状态变化',
    title: '已合并或移除',
    note: '两个旧安装名不再单独存在。',
    repoLabel: 'Leonxlnx/taste-skill',
    repoUrl: 'https://github.com/Leonxlnx/taste-skill',
    code: 'npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"',
    codeNote: '已并入默认技能，安装它即可',
    items: [
      {
        name: 'redesign-existing-projects',
        installName: 'redesign-existing-projects',
        note: '已并入 design-taste-frontend：它会在改动前先在真实浏览器里审计现有页面。',
      },
      {
        name: 'full-output-enforcement',
        installName: 'full-output-enforcement',
        note: '已移除。同样的问题请看 Leonxlnx/unlazy。',
      },
    ],
  },
];

/** v1 / v2-experimental 共有的三个旋钮（现在位于经典技能仓库） */
export const DIALS: { name: string; low: string; high: string }[] = [
  { name: 'DESIGN_VARIANCE', low: '居中、规整', high: '非对称、现代' },
  { name: 'MOTION_INTENSITY', low: '只有悬停微动效', high: '滚动驱动' },
  { name: 'VISUAL_DENSITY', low: '宽敞通透', high: '密集' },
];
