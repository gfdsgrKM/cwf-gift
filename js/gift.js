/**
 * 1 天纪念日 · 礼物配置
 * ------------------------------------------------------------------
 * 想改名字、天数、情话、信，只需要改这个文件，其他代码都不用动。
 * 文案里可以用 {name} 和 {days}，会被自动替换成名字和天数。
 */
export const GIFT = {
  /** 对 TA 的称呼（中文）与英文写法 */
  name: 'CWF',
  nameEn: 'YOU',

  /** 落款 */
  from: ' hhhby',

  /** 在一起的天数（startDate 为 null 时使用） */
  days: 1,

  /**
   * 在一起的第一天，例如 '2026-06-26'。
   * 填了之后天数会按今天的日期自动计算（第一天算作“第 1 天”），上面的 days 就不再使用。
   */
  startDate: null,

  /** 网页标题 */
  title: 'CWF的元旦礼物 · {days} 天',

  /** 开场大标题 */
  headline: '希望{name}天天开心',

  /** 开场副标题 */
  subline: '元旦 · 新一年的第 {days} 天',

  /**
   * 花开到盛放时浮现的一句话，每种花一句（键是花种 id，顺序同花园列表）。
   */
  lines: {
    peony:      '借芍药说句珍重，愿友谊长存。',
    ranunculus: '洋牡丹花语是(受欢迎)愿你一直受欢迎、常开心。',
    tulip:      '郁金香开在还冷的风里。新的一年，愿你想要的都能慢慢开出来。',
    treepeony:  '牡丹开得再好看，也比不上你真正放松下来、开心的样子。',
    lotus:      '你在身边的时候，日子就像这朵荷花，安静又明亮。',
    rose:       '你值得最好的,你值得被认真对待，不是顺便(玫瑰没那方面的意思,你别有压力。)',
    iris:       '鸢尾是信使之花，替我把这句话带给你：遇见你真好。',
    camellia:   '山茶开在冬春，愿你被温柔以待，祝一切顺利。',
  },

  /** 八种花都看过之后出现的信（也可以点右上角的 ♡ 打开） */
  letter: {
    eyebrow: 'DAY {days} · FOR {nameEn}',
    title: '给你',
    paragraphs: [
      '{name}：',
      '元旦快乐！给最可爱最好看最好的神，礼物花了我不少时间希望你能开心啊',
      '新的一年，愿你少点烦心事，多点让自己开心的小事，想到和你当同桌的时候很多小事我都记着',
      '有你在的场合我会莫名开心，我挺开心的和你说话，你说话一直让我很舒服,你是我初中到高中最好的异性朋友,认识你我太开心了(元旦开心!!!)',
    ],
    sign: '{from}',
  },

  /** 八种花都盛放过之后，是否自动打开信 */
  autoFinale: true,
};

/** 计算在一起的天数 */
export function giftDays(g = GIFT) {
  if (g.startDate) {
    const [y, m, d] = String(g.startDate).split(/[-/.]/).map(Number);
    const start = new Date(y, (m || 1) - 1, d || 1);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const n = Math.round((today - start) / 86400000) + 1;
    if (Number.isFinite(n) && n > 0) return n;
  }
  return g.days;
}

/** 替换文案里的 {name} {days} {from} {nameEn} */
export function fill(text, g = GIFT) {
  const days = giftDays(g);
  return String(text ?? '')
    .replace(/\{name\}/g, g.name)
    .replace(/\{nameEn\}/g, g.nameEn)
    .replace(/\{from\}/g, g.from)
    .replace(/\{days\}/g, days);
}
