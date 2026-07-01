const csvInput = document.getElementById('csvInput');
const btnLoad = document.getElementById('btnLoad');
const btnSort = document.getElementById('btnSort');
const container = document.getElementById('visualization');
const logDisplay = document.getElementById('log');
const currentKeyDisplay = document.getElementById('currentKey');
const comparingWithDisplay = document.getElementById('comparingWith');

let array = [];
const DELAY_MS = 800; 

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function logMessage(msg) {
    const p = document.createElement('p');
    p.innerHTML = msg; 
    logDisplay.appendChild(p);
    logDisplay.scrollTop = logDisplay.scrollHeight;
}

function renderBars() {
    container.innerHTML = '';
    const maxVal = Math.max(...array, 1); 
    
    array.forEach((value, index) => {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.id = `bar-${index}`;
        const height = (value / maxVal) * 300;
        bar.style.height = `${Math.max(height, 35)}px`;
        bar.innerText = value.toString();
        container.appendChild(bar);
    });
}

btnLoad.addEventListener('click', () => {
    const rawData = csvInput.value;
    if (!rawData) return logMessage("⚠️ Erro: Insira alguns números primeiro.");
    
    array = rawData.split(',').map(item => parseInt(item.trim())).filter(num => !isNaN(num));
    if (array.length === 0) return logMessage("⚠️ Erro: Nenhum número válido encontrado.");
    
    logDisplay.innerHTML = '';
    logMessage(`Vetor original carregado: <strong>[${array.join(', ')}]</strong>`);
    renderBars();
    
    currentKeyDisplay.innerText = '-';
    comparingWithDisplay.innerText = '-';
    
    btnSort.disabled = false;
});

btnSort.addEventListener('click', async () => {
    btnSort.disabled = true;
    btnLoad.disabled = true;
    logMessage("--- INICIANDO A ORDENAÇÃO ---");

    const bars = document.getElementsByClassName('bar');
    bars[0].classList.add('sorted'); 

    for (let i = 1; i < array.length; i++) {
        let chave = array[i];
        let j = i - 1;

        currentKeyDisplay.innerText = chave;
        logMessage(`📍 Passo ${i}: Puxando a chave <strong>[${chave}]</strong>`);
        

        bars[i].classList.remove('sorted');
        bars[i].classList.add('empty');
        await sleep(DELAY_MS);

        while (j >= 0) {
            comparingWithDisplay.innerText = array[j];
            bars[j].classList.add('compare'); 
            await sleep(DELAY_MS);

            if (array[j] > chave) {
                logMessage(`  ↳ <strong>${array[j]}</strong> é maior que <strong>${chave}</strong>. Empurrando pra direita...`);
                
                array[j + 1] = array[j];
                
                bars[j + 1].style.height = bars[j].style.height;
                bars[j + 1].innerText = bars[j].innerText;
                bars[j + 1].classList.remove('empty');
                bars[j + 1].classList.add('sorted');
                
                bars[j].classList.add('empty'); 
                bars[j].classList.remove('compare');
                
                j = j - 1;
                await sleep(DELAY_MS / 2); 
            } else {
                logMessage(`  ↳ <strong>${array[j]}</strong> não é maior que <strong>${chave}</strong>. Encontramos o local!`);
                bars[j].classList.remove('compare');
                break; 
            }
        }
        
        array[j + 1] = chave;
        const maxVal = Math.max(...array);
        const newHeight = (chave / maxVal) * 300;
        
        bars[j + 1].style.height = `${Math.max(newHeight, 35)}px`;
        bars[j + 1].innerText = chave.toString();
        bars[j + 1].classList.remove('empty');
        bars[j + 1].classList.add('sorted'); 
        
        comparingWithDisplay.innerText = '-';
        
        for(let k = 0; k <= i; k++) {
             bars[k].classList.add('sorted');
        }
        
        await sleep(DELAY_MS);
    }

    currentKeyDisplay.innerText = 'CONCLUÍDO';
    comparingWithDisplay.innerText = 'CONCLUÍDO';
    logMessage(`<br>✅ === VETOR FINAL ORDENADO: <strong>[${array.join(', ')}]</strong> ===`);
    btnLoad.disabled = false;
});