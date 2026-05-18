import type { Locale } from './i18n';

export type Domain = 'art' | 'music' | 'manzai' | 'manga' | 'movie';

export interface Criterion {
  /** 評価軸のキー（記事 frontmatter から参照する識別子） */
  key: string;
  /** ローカライズされたラベル */
  label: Record<Locale, string>;
  /** プロが何を見ているかを一行で */
  description: Record<Locale, string>;
  /** 「型」の代表例（簡潔に） */
  examples: Record<Locale, string[]>;
}

export const criteriaByDomain: Record<Domain, Criterion[]> = {
  art: [
    {
      key: 'composition',
      label: { ja: '構図', en: 'Composition' },
      description: {
        ja: '画面のどこに何を置くかで、視線の流れと心理的な圧が決まる。',
        en: 'Where elements sit on the canvas decides eye flow and emotional weight.',
      },
      examples: {
        ja: ['三分割法', '黄金比', 'シンメトリー', '対角線構図'],
        en: ['Rule of Thirds', 'Golden Ratio', 'Symmetry', 'Diagonal Composition'],
      },
    },
    {
      key: 'symbolism',
      label: { ja: '象徴', en: 'Symbolism' },
      description: {
        ja: 'モチーフが表面の意味の裏に隠す、文化的・心理的な含意。',
        en: 'The cultural or psychological meaning a motif carries beneath its surface.',
      },
      examples: {
        ja: ['ヴァニタス（頭蓋骨＝死）', '光＝救済', '果物＝豊穣'],
        en: ['Vanitas (skull = death)', 'Light = salvation', 'Fruit = abundance'],
      },
    },
    {
      key: 'color',
      label: { ja: '色彩', en: 'Color' },
      description: {
        ja: '色相・明度・彩度の組み合わせが、画面の温度と感情の方向を決める。',
        en: 'Hue, value, and saturation set the temperature and emotional direction of a piece.',
      },
      examples: {
        ja: ['補色対比', '同系色', '低彩度', '局所的アクセント'],
        en: ['Complementary Contrast', 'Analogous', 'Low Saturation', 'Local Accent'],
      },
    },
  ],
  music: [
    {
      key: 'chord-progression',
      label: { ja: 'コード進行', en: 'Chord Progression' },
      description: {
        ja: '和音の連なりが、聴き手に「次はこうなる」という期待を作る。',
        en: 'A sequence of chords creates an expectation of what comes next.',
      },
      examples: {
        ja: ['カノン進行', '王道進行', 'ツー・ファイブ', 'マイナーIV'],
        en: ['Canon Progression', 'Royal Road', 'ii–V–I', 'Minor IV'],
      },
    },
    {
      key: 'modulation',
      label: { ja: '転調', en: 'Modulation' },
      description: {
        ja: '途中でキーを変えることで、景色が切り替わる効果を作る。',
        en: 'Changing key mid-song shifts the emotional landscape.',
      },
      examples: {
        ja: ['半音上げサビ', '同主調転調', 'ピボットコード'],
        en: ['Half-step up at chorus', 'Parallel-key shift', 'Pivot chord'],
      },
    },
    {
      key: 'dissonance',
      label: { ja: '外し', en: 'Dissonance / Surprise' },
      description: {
        ja: '予想されたコードや音を意図的に外して、緊張と驚きを生む。',
        en: 'Deliberately breaking the expected note or chord to create tension and surprise.',
      },
      examples: {
        ja: ['偽終止', 'テンションノート', '裏コード', 'リズムの食い'],
        en: ['Deceptive cadence', 'Tension notes', 'Tritone substitution', 'Syncopation'],
      },
    },
  ],
  manzai: [
    {
      key: 'turning',
      label: { ja: '転回', en: 'Turning' },
      description: {
        ja: 'ボケとツッコミの立場・関係性が途中で逆転する。観客の脳が再配置される瞬間。',
        en: 'The roles of boke and tsukkomi reverse mid-bit, forcing the audience to remap who is who.',
      },
      examples: {
        ja: ['ツッコミが本気で動揺する', '正論役が論破される', '弱者が突然強者になる'],
        en: [
          'Tsukkomi genuinely panics',
          'The logical one gets out-argued',
          'The weak suddenly become strong',
        ],
      },
    },
    {
      key: 'universality',
      label: { ja: '普遍性', en: 'Universality' },
      description: {
        ja: '時代・地域・属性を超えて、誰が見ても「あるある」と思える素材を選ぶ強さ。',
        en: 'Material that lands across eras, regions, and demographics — the universal "yeah, that".',
      },
      examples: {
        ja: ['家族の会話', '通学・通勤', '体の不調', '初対面の気まずさ'],
        en: ['Family conversations', 'Commuting', 'Body aches', 'Awkward first meetings'],
      },
    },
    {
      key: 'time-management',
      label: { ja: 'タイムオーバー', en: 'Time Management' },
      description: {
        ja: '制限時間内で起承転結を完結させる構成力。落ちの位置で印象が決まる。',
        en: 'Completing setup, build, twist, and punchline within the time limit. Where the punch lands defines the bit.',
      },
      examples: {
        ja: ['M-1 4分のラスト30秒', '掴みは15秒以内', '中盤の山を二つ'],
        en: ['Final 30 sec of a 4-min M-1 set', 'Hook within 15 sec', 'Two peaks in the middle'],
      },
    },
  ],
  manga: [
    {
      key: 'editor-criteria',
      label: { ja: '編集者の評価軸', en: "Editor's Criteria" },
      description: {
        ja: '編集部が最初の数ページで見ているのは「絵」ではなく「読みたくなる引力」。',
        en: 'In the first few pages, editors look not for art skill but for narrative pull.',
      },
      examples: {
        ja: ['1ページ目で世界がわかる', '主人公の動機が明確', 'ヒキの強さ'],
        en: ['First page sets the world', 'Clear protagonist motive', 'Strong cliffhanger'],
      },
    },
    {
      key: 'submission-wall',
      label: { ja: '持ち込みの壁', en: 'Submission Wall' },
      description: {
        ja: '持ち込みで弾かれる作品の共通点は、絵ではなく「読ませる設計」が無いこと。',
        en: 'Rejected submissions usually fail not on art, but on lack of design that compels reading.',
      },
      examples: {
        ja: ['説明セリフ過多', '主人公が受け身', 'コマ割りが単調'],
        en: ['Over-explained dialogue', 'Passive protagonist', 'Monotone panel layout'],
      },
    },
    {
      key: 'panel-layout',
      label: { ja: 'コマ割り', en: 'Panel Layout' },
      description: {
        ja: '視線誘導とリズム。読者の目を意図した順序で動かす設計。',
        en: 'Eye-tracking and rhythm. Designing the order in which readers see panels.',
      },
      examples: {
        ja: ['ヒキの大コマ', 'モブシーンの密度', '見開き', 'タチキリ', '間'],
        en: ['Hook panels', 'Mob density', 'Two-page spread', 'Bleed', 'Pacing space'],
      },
    },
  ],
  movie: [
    {
      key: 'story-structure',
      label: { ja: 'ストーリー構造', en: 'Story Structure' },
      description: {
        ja: '三幕構成・ヒーローズジャーニーなど、観客の感情曲線を設計する型。',
        en: "Three-act, hero's journey, and other templates that engineer the audience's emotional curve.",
      },
      examples: {
        ja: ['三幕構成', 'ヒーローズジャーニー', 'セーブ・ザ・キャット'],
        en: ['Three-Act Structure', "Hero's Journey", 'Save the Cat'],
      },
    },
    {
      key: 'pacing',
      label: { ja: 'ペーシング', en: 'Pacing' },
      description: {
        ja: 'シーンの長さ・カット割り・無音の使い方で、観客の集中を支配する。',
        en: 'Scene length, cut rhythm, and silence control where the audience leans in.',
      },
      examples: {
        ja: ['ロングテイク', '高速カット', '間（ま）', 'モンタージュ'],
        en: ['Long take', 'Fast cuts', 'Pregnant pause', 'Montage'],
      },
    },
    {
      key: 'character-arc',
      label: { ja: 'キャラクター変容', en: 'Character Arc' },
      description: {
        ja: '主人公が始めと終わりで何が変わったか。「変化の幅」が物語の手応えになる。',
        en: "What changes in the protagonist from start to end. The size of that change is the story's weight.",
      },
      examples: {
        ja: ['ポジティブアーク', 'ネガティブアーク', 'フラットアーク'],
        en: ['Positive arc', 'Negative arc', 'Flat arc'],
      },
    },
  ],
};

/** ドメインに属する criterion を key で取得（無ければ undefined） */
export function findCriterion(domain: Domain, key: string): Criterion | undefined {
  return criteriaByDomain[domain].find((c) => c.key === key);
}

/** 記事 frontmatter の criteria[] を実体に解決する（不明 key は warn して弾く） */
export function resolveCriteria(domain: Domain, keys: string[] | undefined): Criterion[] {
  if (!keys?.length) return [];
  return keys
    .map((key) => {
      const found = findCriterion(domain, key);
      if (!found) {
        console.warn(`[criteria] unknown key "${key}" for domain "${domain}"`);
      }
      return found;
    })
    .filter((c): c is Criterion => c !== undefined);
}
