
const tg = window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();}

let state = JSON.parse(localStorage.getItem('lolclicker')) || {
gold:0,
income:0,
champions:{garen:0,ashe:0,lux:0}
};

function save(){
localStorage.setItem('lolclicker',JSON.stringify(state));
}

function render(){
document.getElementById('gold').innerText='Gold: '+Math.floor(state.gold);
document.getElementById('owned').innerHTML=`
Garen: ${state.champions.garen}<br>
Ashe: ${state.champions.ashe}<br>
Lux: ${state.champions.lux}<br>
Income/sec: ${state.income}
`;
save();
}

document.getElementById('farm').onclick=()=>{
state.gold+=1;
render();
};

function buy(name,cost,income){
if(state.gold<cost) return alert('Недостаточно золота');
state.gold-=cost;
state.champions[name]++;
state.income+=income;
render();
}
window.buy=buy;

setInterval(()=>{
state.gold+=state.income;
render();
},1000);

render();
