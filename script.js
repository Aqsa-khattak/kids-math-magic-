
function clearOutput(id) {
  const box = document.getElementById(id);
  box.innerHTML = '<span class="placeholder-text">Cleared! Ready for new numbers.</span>';
}

// 1. Forward Counting
function generateForward() {
  const start = parseInt(document.getElementById('fwd-start').value);
  const end = parseInt(document.getElementById('fwd-end').value);
  const output = document.getElementById('fwd-output');

  if (isNaN(start) || isNaN(end)) {
    output.innerHTML = '<div class="error-msg">Please enter valid Start and End numbers!</div>';
    return;
  }

  if (start > end) {
    output.innerHTML = '<div class="error-msg">Start number should be smaller than or equal to End number!</div>';
    return;
  }

  if (end - start > 300) {
    output.innerHTML = '<div class="error-msg">Please keep the range under 300 numbers so it is easy to read!</div>';
    return;
  }

  let html = '';
  for (let i = start; i <= end; i++) {
    html += `<span class="badge badge-blue">${i}</span>`;
  }
  output.innerHTML = html;
}

// 2. Backward Counting
function generateBackward() {
  const start = parseInt(document.getElementById('bwd-start').value);
  const end = parseInt(document.getElementById('bwd-end').value);
  const output = document.getElementById('bwd-output');

  if (isNaN(start) || isNaN(end)) {
    output.innerHTML = '<div class="error-msg">Please enter valid numbers!</div>';
    return;
  }

  if (start < end) {
    output.innerHTML = '<div class="error-msg">Start From number should be bigger than or equal to End At!</div>';
    return;
  }

  if (start - end > 300) {
    output.innerHTML = '<div class="error-msg">Please keep the range under 300 numbers!</div>';
    return;
  }

  let html = '';
  for (let i = start; i >= end; i--) {
    html += `<span class="badge badge-orange">${i}</span>`;
  }
  output.innerHTML = html;
}

// 3. Multiplication Table
function generateTable() {
  const num = parseInt(document.getElementById('table-num').value);
  const len = parseInt(document.getElementById('table-len').value);
  const output = document.getElementById('table-output');

  if (isNaN(num) || isNaN(len) || len < 1) {
    output.innerHTML = '<div class="error-msg">Please enter a valid table number and length!</div>';
    return;
  }

  if (len > 50) {
    output.innerHTML = '<div class="error-msg">Maximum table length is 50!</div>';
    return;
  }

  let html = '<div class="table-list">';
  for (let i = 1; i <= len; i++) {
    html += `
      <div class="table-row">
        <span>${num} &times; ${i}</span>
        <span>= <strong>${num * i}</strong></span>
      </div>
    `;
  }
  html += '</div>';
  output.innerHTML = html;
}

// 4. Even & Odd Checker
function checkEvenOdd() {
  const num = parseInt(document.getElementById('eo-num').value);
  const output = document.getElementById('eo-output');

  if (isNaN(num)) {
    output.innerHTML = '<div class="error-msg">Please type a number first!</div>';
    return;
  }

  if (num % 2 === 0) {
    output.innerHTML = `
      <div class="eo-result-banner eo-even">
        🌟 <strong>${num}</strong> is an <strong>EVEN</strong> number!
      </div>
    `;
  } else {
    output.innerHTML = `
      <div class="eo-result-banner eo-odd">
        🎈 <strong>${num}</strong> is an <strong>ODD</strong> number!
      </div>
    `;
  }
}

function showEvenOddList() {
  const output = document.getElementById('eo-output');
  let evens = '';
  let odds = '';

  for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      evens += `<span class="mini-tag eo-even">${i}</span>`;
    } else {
      odds += `<span class="mini-tag eo-odd">${i}</span>`;
    }
  }

  output.innerHTML = `
    <div class="eo-columns">
      <div class="eo-col">
        <h4 style="color:#065f46;">Even (1–20)</h4>
        <div class="eo-col-tags">${evens}</div>
      </div>
      <div class="eo-col">
        <h4 style="color:#92400e;">Odd (1–20)</h4>
        <div class="eo-col-tags">${odds}</div>
      </div>
    </div>
  `;
}

// 5. Simple Kids Calculator
function calculate(operator) {
  const n1 = parseFloat(document.getElementById('calc-num1').value);
  const n2 = parseFloat(document.getElementById('calc-num2').value);
  const output = document.getElementById('calc-output');

  if (isNaN(n1) || isNaN(n2)) {
    output.innerHTML = '<div class="error-msg">Please enter both numbers!</div>';
    return;
  }

  let result;
  let symbol = operator;

  if (operator === '+') {
    result = n1 + n2;
  } else if (operator === '-') {
    result = n1 - n2;
    symbol = '−';
  } else if (operator === '*') {
    result = n1 * n2;
    symbol = '×';
  } else if (operator === '/') {
    if (n2 === 0) {
      output.innerHTML = '<div class="error-msg">Oops! You cannot divide by 0!</div>';
      return;
    }
    result = Number.isInteger(n1 / n2) ? n1 / n2 : (n1 / n2).toFixed(2);
    symbol = '÷';
  }

  output.innerHTML = `
    <div class="calc-banner">
      ${n1} ${symbol} ${n2} = <strong>${result}</strong> 🎉
    </div>
  `;
}

window.addEventListener('DOMContentLoaded', () => {
  generateForward();
  generateBackward();
  generateTable();
  checkEvenOdd();
});