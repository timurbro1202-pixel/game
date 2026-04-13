

const block = document.getElementById('block');
const answer = document.getElementById('answer');
const yes = document.getElementById('yes');
const no = document.getElementById('no');
const ok = document.getElementById('ok');




function getRandomInScreen() {
    const maxX = window.innerWidth - 250;
    const maxY = window.innerHeight - 150;

    const randomX = Math.floor(Math.random() * (maxX + 1));
    const randomY = Math.floor(Math.random() * (maxY + 1));

    return { x: randomX, y: randomY };
}

no.onmouseenter = () => {
    const positionValue = getRandomInScreen();
    block.style.top = positionValue.y + 'px';
    block.style.left = positionValue.x + 'px';
}

yes.onclick = () => {
    block.style.display = 'none';
    answer.style.display = 'block';
}

ok.onclick = () => {
    block.style.display = 'block';
    answer.style.display = 'none';
    block.style.top = 'calc(50% - 50px)';
    block.style.left = 'calc(50% - 100px)';
}
