const emojis=['🍎','🍎','🚗','🚗','⚽','⚽','🐱','🐱','🎵','🎵','🌟','🌟','🍕','🍕','🎮','🎮'];
let firstCard=null,secondCard=null,lockBoard=false;

function shuffle(a){return a.sort(()=>Math.random()-0.5);}

function startGame(){
const board=document.getElementById('gameBoard');
board.innerHTML='';
shuffle([...emojis]).forEach(e=>{
const card=document.createElement('div');
card.className='card';
card.dataset.emoji=e;
card.setAttribute('role','button');
card.tabIndex=0;
card.setAttribute('aria-label','Memory card');
card.onclick=()=>flipCard(card);
card.onkeydown=(event)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();flipCard(card);}};
board.appendChild(card);
});
firstCard=secondCard=null;
lockBoard=false;
}

function flipCard(card){
if(lockBoard||card===firstCard||card.classList.contains('flipped')) return;
card.classList.add('flipped');
card.textContent=card.dataset.emoji;

if(!firstCard){firstCard=card;return;}
secondCard=card;

if(firstCard.dataset.emoji===secondCard.dataset.emoji){
firstCard=secondCard=null;
}else{
lockBoard=true;
setTimeout(()=>{
firstCard.classList.remove('flipped');
secondCard.classList.remove('flipped');
firstCard.textContent='';
secondCard.textContent='';
firstCard=secondCard=null;
lockBoard=false;
},800);
}
}
startGame();