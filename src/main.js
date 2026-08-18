const lineLabels = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];
const lineMeanings = {
  6: '陰動',
  7: '陽靜',
  8: '陰靜',
  9: '陽動',
};

const selectedLines = ['', '', '', '', '', ''];
const resultList = document.querySelector('#result-list');
const lineSelects = document.querySelectorAll('[data-line-index]');
const calculateButton = document.querySelector('#calculate-button');
const hexagramPanel = document.querySelector('#hexagram-panel');
const hexagramSummary = document.querySelector('#hexagram-summary');

function renderResults() {
  resultList.innerHTML = '';

  lineLabels.forEach((label, index) => {
    const value = selectedLines[index];
    const resultItem = document.createElement('li');

    resultItem.innerHTML = `
      <span class="line-name">${label}</span>
      <span class="line-value">${value || '尚未輸入'}</span>
      <span class="line-meaning">${value ? lineMeanings[value] : '尚未輸入'}</span>
    `;

    resultList.appendChild(resultItem);
  });
}

function renderHexagramSummary() {
  if (selectedLines.some((line) => line === '')) {
    hexagramPanel.hidden = false;
    hexagramSummary.innerHTML = '<p class="notice">請先完成六個爻的輸入，再計算卦象。</p>';
    return;
  }

  const calculation = window.hexagramTools.calculateHexagrams(selectedLines);
  const movingLineText = calculation.movingLines.length
    ? calculation.movingLines.map((index) => lineLabels[index]).join('、')
    : '無';
  const lineText = calculation.lines
    .map((line, index) => `${lineLabels[index]}：${line}（${lineMeanings[line]}）`)
    .join('；');

  hexagramPanel.hidden = false;
  hexagramSummary.innerHTML = `
    <div class="summary-item summary-item-wide">
      <span>六爻</span>
      <strong>${lineText}</strong>
    </div>
    <div class="summary-item">
      <span>動爻</span>
      <strong>${movingLineText}</strong>
    </div>
    <div class="summary-item">
      <span>下卦</span>
      <strong>${calculation.lowerTrigram.name} ${calculation.lowerTrigram.symbol}</strong>
    </div>
    <div class="summary-item">
      <span>上卦</span>
      <strong>${calculation.upperTrigram.name} ${calculation.upperTrigram.symbol}</strong>
    </div>
    <div class="summary-item">
      <span>本卦</span>
      <strong>${calculation.originalHexagram.name} ${calculation.originalHexagram.symbol}</strong>
    </div>
    <div class="summary-item">
      <span>變卦</span>
      <strong>${calculation.changedHexagram.name} ${calculation.changedHexagram.symbol}</strong>
    </div>
  `;
}

lineSelects.forEach((select) => {
  select.addEventListener('change', (event) => {
    const lineIndex = Number(event.target.dataset.lineIndex);
    selectedLines[lineIndex] = event.target.value;
    renderResults();
    hexagramPanel.hidden = true;
  });
});

calculateButton.addEventListener('click', renderHexagramSummary);

renderResults();
