export type Faq = {
  q: string;
  a: string;
  /** 色带左上角的小标签，用作主题词而不是编号 */
  tag: string;
};

export const FAQ: Faq[] = [
  {
    q: '这个技能需要什么前置条件？',
    a: 'Node 22 或更高版本，以及一个已安装的 Chrome、Edge 或 Chromium（不在标准路径时设置 CHROME_PATH）。ffmpeg 是可选项，用于 WebP 输出和首屏照片的手机裁切。它不安装任何东西，也不需要 API Key；自带的 Commons 照片可以离线使用，只有下载额外照片、Google Fonts 或品牌图标时才需要联网。',
    tag: '前置条件',
  },
  {
    q: '页面里的照片从哪里来？我能用吗？',
    a: '优先使用客户自己的照片。客户还没有照片时，技能从按行业策展的照片库里发牌（包含自带的 Wikimedia Commons WebP 照片集与 Unsplash 照片），或者用 photos.mjs 检索 Commons 上允许许可的大尺寸图片。库里的照片只用于行业与材质细节，或明确标注为客户尚未提供照片时的草案替身，不会冒充成客户自己的房间、员工或产品，并统一署在页脚那一行可展开的署名里。',
    tag: '照片',
  },
  {
    q: '支持 React、Vue、Svelte、纯 HTML 吗？',
    a: '支持。空文件夹会用 assets/starter.html 生成静态页面；已有的 React、Vue、Svelte、Astro 或 Tailwind 项目会在自己的技术栈里构建，技能素材从项目的 public 目录提供；要求 Next.js 时会构建静态导出，并在构建后的页面上检查。',
    tag: '框架',
  },
  {
    q: '什么时候会用到 shader 或滚动效果？',
    a: '只有 software、tech（技术硬件）和 gaming 页面会拿到 shader、滚动场景与 3D 物件，并且受四个 WebGL 上下文的上限约束，手机与 reduced motion 下都有静态回退。地点、商店、咖啡馆、酒店、工作室、服务和日常实体产品保持安静：照片、锐利的字体与平涂颜色，只保留首屏入场和一两个照片或字体主导的 moment。',
    tag: '动效',
  },
  {
    q: '以前的那些技能去哪了？',
    a: '现在仓库里只有 design-taste-frontend 一个技能。soft、minimalist、brutalist、gpt-taste、Stitch、v1 与 v2-experimental 搬到 Leonxlnx/taste-skill-classics；imagegen-frontend-web、imagegen-frontend-mobile、brandkit 与 image-to-code 搬到 Leonxlnx/imagegen-skills，安装名都没有变。redesign-existing-projects 已并入默认技能，full-output-enforcement 已移除。',
    tag: '版本',
  },
  {
    q: 'Taste Skill 有官方代币吗？',
    a: '没有。本项目没有任何官方代币、硬币或加密项目。任何使用作者姓名、形象或本项目名义的代币都与作者无关，也未获得认可。',
    tag: '声明',
  },
];
