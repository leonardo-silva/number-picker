function sortear() {
  const quantity = parseInt(document.getElementById('quantidade').value);
  const from = parseInt(document.getElementById('de').value);
  const until = parseInt(document.getElementById('ate').value);

  if (inputOk(quantity, from, until)) {
    const drawnNumbers = [];
    for (let i = 1; i <= quantity; i++) {
      let num;
      do {
        num = getRandomIntInclusive(from, until);
      } while(drawnNumbers.includes(num));
      drawnNumbers.push(num);
    }

    setResultInnerTag('resultado', drawnNumbers);
    changeElementClass('btn-reiniciar', 'container__botao-desabilitado', 'container__botao');
  } else {
    alert('Quantidade de números sorteados tem que ser um valor positivo menor do que a quantidade de números a considerar (max - min + 1)');
  }  
}

function getRandomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function inputOk(quantity, from, until) {
  if ((quantity <= 0) || (quantity >= until - from + 1))
    return false;
  return true;
}

function reiniciar() {
  changeElementClass('btn-reiniciar', 'container__botao', 'container__botao-desabilitado');
  setResultInnerTag('resultado', ' nenhum até agora');
  document.getElementById('quantidade').value = '';
  document.getElementById('de').value = '';
  document.getElementById('ate').value = '';
}

function changeElementClass(elementId, oldClass, newClass) {
  const element = document.getElementById(elementId);
  element.classList.remove(oldClass);
  element.classList.add(newClass);
}

function setResultInnerTag(tag, innerText) {
  const result = document.getElementById(tag);
  result.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${innerText}</label>`;
}