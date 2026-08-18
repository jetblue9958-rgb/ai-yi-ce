const { calculateHexagrams } = require('./src/hexagram.js');

const trigramPatterns = {
  乾: '111',
  兌: '110',
  離: '101',
  震: '100',
  巽: '011',
  坎: '010',
  艮: '001',
  坤: '000',
};

const expectedHexagrams = {
  乾: { 乾: '乾為天', 兌: '天澤履', 離: '天火同人', 震: '天雷無妄', 巽: '天風姤', 坎: '天水訟', 艮: '天山遯', 坤: '天地否' },
  兌: { 乾: '澤天夬', 兌: '兌為澤', 離: '澤火革', 震: '澤雷隨', 巽: '澤風大過', 坎: '澤水困', 艮: '澤山咸', 坤: '澤地萃' },
  離: { 乾: '火天大有', 兌: '火澤睽', 離: '離為火', 震: '火雷噬嗑', 巽: '火風鼎', 坎: '火水未濟', 艮: '火山旅', 坤: '火地晉' },
  震: { 乾: '雷天大壯', 兌: '雷澤歸妹', 離: '雷火豐', 震: '震為雷', 巽: '雷風恆', 坎: '雷水解', 艮: '雷山小過', 坤: '雷地豫' },
  巽: { 乾: '風天小畜', 兌: '風澤中孚', 離: '風火家人', 震: '風雷益', 巽: '巽為風', 坎: '風水渙', 艮: '風山漸', 坤: '風地觀' },
  坎: { 乾: '水天需', 兌: '水澤節', 離: '水火既濟', 震: '水雷屯', 巽: '水風井', 坎: '坎為水', 艮: '水山蹇', 坤: '水地比' },
  艮: { 乾: '山天大畜', 兌: '山澤損', 離: '山火賁', 震: '山雷頤', 巽: '山風蠱', 坎: '山水蒙', 艮: '艮為山', 坤: '山地剝' },
  坤: { 乾: '地天泰', 兌: '地澤臨', 離: '地火明夷', 震: '地雷復', 巽: '地風升', 坎: '地水師', 艮: '地山謙', 坤: '坤為地' },
};

const trigramNames = Object.keys(trigramPatterns);

function staticLinesForTrigram(name) {
  return trigramPatterns[name].split('').map((bit) => (bit === '1' ? '7' : '8'));
}

function movingLinesForTrigram(name) {
  return trigramPatterns[name].split('').map((bit) => (bit === '1' ? '9' : '6'));
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${expected}, received ${actual}`);
  }
}

function assertArrayEqual(actual, expected, message) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`${message}: expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`);
  }
}

let verifiedHexagrams = 0;

for (const upperName of trigramNames) {
  for (const lowerName of trigramNames) {
    const lines = [...staticLinesForTrigram(lowerName), ...staticLinesForTrigram(upperName)];
    const result = calculateHexagrams(lines);

    assertEqual(result.lowerTrigram.name, lowerName, `${upperName}/${lowerName} lower trigram`);
    assertEqual(result.upperTrigram.name, upperName, `${upperName}/${lowerName} upper trigram`);
    assertEqual(result.originalHexagram.name, expectedHexagrams[upperName][lowerName], `${upperName}/${lowerName} original hexagram`);
    assertEqual(result.changedHexagram.name, expectedHexagrams[upperName][lowerName], `${upperName}/${lowerName} unchanged hexagram for static lines`);
    assertArrayEqual(result.movingLines, [], `${upperName}/${lowerName} moving lines for static input`);
    verifiedHexagrams += 1;
  }
}

const movingCaseLines = [...movingLinesForTrigram('坎'), ...movingLinesForTrigram('離')];
const movingCase = calculateHexagrams(movingCaseLines);
assertEqual(movingCase.originalHexagram.name, '火水未濟', 'moving case original hexagram');
assertEqual(movingCase.changedHexagram.name, '水火既濟', 'all-moving case changed hexagram');
assertArrayEqual(movingCase.changedLines, ['7', '8', '7', '8', '7', '8'], 'all-moving case changed lines');
assertArrayEqual(movingCase.movingLines, [0, 1, 2, 3, 4, 5], 'all-moving case moving line indexes');

console.log(`All hexagram calculation tests passed. Verified ${verifiedHexagrams} original hexagrams plus moving-line transformation checks.`);
