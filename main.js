function updatePrices() {
    const btcBase = 65000;
    const ethBase = 3500;
    
    const btcChangePercent = (Math.random() - 0.5) * 5; 
    const ethChangePercent = (Math.random() - 0.5) * 7;

    const btcPrice = btcBase * (1 + btcChangePercent / 100);
    const ethPrice = ethBase * (1 + ethChangePercent / 100);

    document.getElementById('btcPrice').textContent = `$${btcPrice.toFixed(2)}`;
    document.getElementById('ethPrice').textContent = `$${ethPrice.toFixed(2)}`;

    updateChange('btcChange', btcChangePercent);
    updateChange('ethChange', ethChangePercent);
}

function updateChange(id, percent) {
    const el = document.getElementById(id);
    el.textContent = `${percent > 0 ? '+' : ''}${percent.toFixed(2)}%`;
    el.classList.remove('up', 'down');
    el.classList.add(percent > 0 ? 'up' : 'down');
}

setInterval(updatePrices, 2000);

updatePrices();