const trigramByPattern = {
  111: { name: '乾', symbol: '☰' },
  110: { name: '兌', symbol: '☱' },
  101: { name: '離', symbol: '☲' },
  100: { name: '震', symbol: '☳' },
  '011': { name: '巽', symbol: '☴' },
  '010': { name: '坎', symbol: '☵' },
  '001': { name: '艮', symbol: '☶' },
  '000': { name: '坤', symbol: '☷' },
};

const hexagramTable = {
  乾: { 乾: [1, '乾為天'], 兌: [10, '天澤履'], 離: [13, '天火同人'], 震: [25, '天雷無妄'], 巽: [44, '天風姤'], 坎: [6, '天水訟'], 艮: [33, '天山遯'], 坤: [12, '天地否'] },
  兌: { 乾: [43, '澤天夬'], 兌: [58, '兌為澤'], 離: [49, '澤火革'], 震: [17, '澤雷隨'], 巽: [28, '澤風大過'], 坎: [47, '澤水困'], 艮: [31, '澤山咸'], 坤: [45, '澤地萃'] },
  離: { 乾: [14, '火天大有'], 兌: [38, '火澤睽'], 離: [30, '離為火'], 震: [21, '火雷噬嗑'], 巽: [50, '火風鼎'], 坎: [64, '火水未濟'], 艮: [56, '火山旅'], 坤: [35, '火地晉'] },
  震: { 乾: [34, '雷天大壯'], 兌: [54, '雷澤歸妹'], 離: [55, '雷火豐'], 震: [51, '震為雷'], 巽: [32, '雷風恆'], 坎: [40, '雷水解'], 艮: [62, '雷山小過'], 坤: [16, '雷地豫'] },
  巽: { 乾: [9, '風天小畜'], 兌: [61, '風澤中孚'], 離: [37, '風火家人'], 震: [42, '風雷益'], 巽: [57, '巽為風'], 坎: [59, '風水渙'], 艮: [53, '風山漸'], 坤: [20, '風地觀'] },
  坎: { 乾: [5, '水天需'], 兌: [60, '水澤節'], 離: [63, '水火既濟'], 震: [3, '水雷屯'], 巽: [48, '水風井'], 坎: [29, '坎為水'], 艮: [39, '水山蹇'], 坤: [8, '水地比'] },
  艮: { 乾: [26, '山天大畜'], 兌: [41, '山澤損'], 離: [22, '山火賁'], 震: [27, '山雷頤'], 巽: [18, '山風蠱'], 坎: [4, '山水蒙'], 艮: [52, '艮為山'], 坤: [23, '山地剝'] },
  坤: { 乾: [11, '地天泰'], 兌: [19, '地澤臨'], 離: [36, '地火明夷'], 震: [24, '地雷復'], 巽: [46, '地風升'], 坎: [7, '地水師'], 艮: [15, '地山謙'], 坤: [2, '坤為地'] },
};

function lineToYinYang(value) {
  return value === '7' || value === '9' ? '陽' : '陰';
}

function lineToPattern(value) {
  return lineToYinYang(value) === '陽' ? '1' : '0';
}

function getTrigram(lines) {
  const pattern = lines.map(lineToPattern).join('');
  return { ...trigramByPattern[pattern], pattern };
}

function getHexagram(lowerTrigram, upperTrigram) {
  const [number, name] = hexagramTable[upperTrigram.name][lowerTrigram.name];
  return {
    number,
    name,
    symbol: String.fromCodePoint(0x4dc0 + number - 1),
  };
}

function getChangedLines(lines) {
  return lines.map((line) => (line === '6' ? '7' : line === '9' ? '8' : line));
}

function calculateHexagrams(lines) {
  const lowerTrigram = getTrigram(lines.slice(0, 3));
  const upperTrigram = getTrigram(lines.slice(3, 6));
  const originalHexagram = getHexagram(lowerTrigram, upperTrigram);
  const changedLines = getChangedLines(lines);
  const changedLowerTrigram = getTrigram(changedLines.slice(0, 3));
  const changedUpperTrigram = getTrigram(changedLines.slice(3, 6));
  const changedHexagram = getHexagram(changedLowerTrigram, changedUpperTrigram);
  const movingLines = lines
    .map((line, index) => (line === '6' || line === '9' ? index : null))
    .filter((index) => index !== null);

  return {
    lines,
    movingLines,
    lowerTrigram,
    upperTrigram,
    originalHexagram,
    changedLines,
    changedHexagram,
  };
}

if (typeof window !== 'undefined') {
  window.hexagramTools = { calculateHexagrams, getChangedLines, getTrigram };
}

if (typeof module !== 'undefined') {
  module.exports = { calculateHexagrams, getChangedLines, getTrigram };
}
