export type Command = {
  id: string;
  label: string;
  /** 一句话说明 */
  note: string;
  /** 代码块内容（多行用 \n） */
  code: string;
  /** 语法提示：shell / claude / codex */
  lang: 'shell' | 'claude' | 'codex';
};

export const INSTALL_COMMANDS: Command[] = [
  {
    id: 'single',
    label: '安装默认技能',
    note: '用 npx skills CLI 安装 design-taste-frontend。这是本仓库现在唯一的技能。',
    code: 'npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"',
    lang: 'shell',
  },
  {
    id: 'upgrade',
    label: '已经装过？再跑一次就是升级',
    note: '安装名从没变过，重新运行同一条命令会原地覆盖旧版本，不需要改任何脚本。',
    code: 'npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"',
    lang: 'shell',
  },
  {
    id: 'classics',
    label: '安装经典技能',
    note: 'soft、minimalist、brutalist 等旧技能已搬到 taste-skill-classics，安装名保持不变。',
    code: 'npx skills add https://github.com/Leonxlnx/taste-skill-classics --skill "high-end-visual-design"',
    lang: 'shell',
  },
  {
    id: 'imagegen',
    label: '安装图像生成技能',
    note: 'imagegen-frontend-web、imagegen-frontend-mobile、brandkit、image-to-code 在 imagegen-skills 仓库。',
    code: 'npx skills add https://github.com/Leonxlnx/imagegen-skills --skill "imagegen-frontend-web"',
    lang: 'shell',
  },
];

export const PLUGIN_COMMANDS: Command[] = [
  {
    id: 'claude',
    label: 'Claude Code 插件',
    note: '在 Claude Code 里运行。技能带 taste-skill: 前缀，不会和你已有的技能撞名。之后用 /plugin update 升级。',
    code: '/plugin marketplace add Leonxlnx/taste-skill\n/plugin install taste-skill@taste-skill',
    lang: 'claude',
  },
  {
    id: 'codex',
    label: 'Codex 插件',
    note: '装完之后新开一个 Codex 会话，技能才会被加载。现在只加载 design-taste-frontend。',
    code: 'codex plugin marketplace add Leonxlnx/taste-skill\ncodex plugin add taste-skill@taste-skill',
    lang: 'codex',
  },
  {
    id: 'clone',
    label: '从克隆链接，而不是复制',
    note: './install.sh 会把技能软链到 Agent 的技能目录（--codex 指向 Codex，--all-agents 两个都指），一次 git pull 就能原地更新。Windows 的 Git Bash 会建真实链接或目录联接。',
    code: './install.sh --all-agents\n./install.sh --list',
    lang: 'shell',
  },
];
