
const LIMITE = 2550;

const builds = {
buddha:{
farm:[50,50,0,0],
pvp:[40,40,20,0],
espada:[30,30,40,0]
},
magma:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
light:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
dough:{
farm:[20,25,0,55],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
portal:{
farm:[40,30,30,0],
pvp:[35,30,35,0],
espada:[30,30,40,0]
},
kitsune:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
dragon:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
ice:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
leopard:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
},
rumble:{
farm:[15,25,0,60],
pvp:[25,25,0,50],
espada:[15,25,60,0]
}
};

const explicacoes = {
buddha:"Prioriza sobrevivência e combate corpo a corpo.",
magma:"Prioriza dano das habilidades da Magma.",
light:"Prioriza dano e alcance das habilidades.",
dough:"Prioriza dano das habilidades e sobrevivência.",
portal:"Prioriza combate equilibrado com mobilidade.",
kitsune:"Prioriza dano das habilidades.",
dragon:"Prioriza dano das habilidades.",
ice:"Prioriza dano e controle das habilidades.",
leopard:"Prioriza dano das habilidades.",
rumble:"Prioriza dano e habilidades elétricas."
};

function montarBuild(){
 const nivel=Number(document.getElementById("nivel").value);
 const fruta=document.getElementById("fruta").value;
 const estilo=document.getElementById("estilo").value;

 if(!Number.isInteger(nivel)||nivel<1||nivel>9999){
  alert("Digite um nível válido!");
  return;
 }

 const pontos=(nivel-1)*3;
 const percentuais=builds[fruta][estilo];

 const nomes=["Soco","Defesa","Espada","Fruta"];
 const classes=["soco","defesa","espada","fruta"];

 // Distribuição inicial
 let valores=percentuais.map(p=>
  Math.floor(pontos*p/100)
 );

 // Calcula as sobras decimais
 let sobras=percentuais.map((p,i)=>({
  indice:i,
  sobra:(pontos*p/100)%1
 }));

 // Ordena da maior sobra para a menor
 sobras.sort((a,b)=>b.sobra-a.sobra);

 // Distribui todos os pontos restantes
 let restante=pontos-valores.reduce((a,b)=>a+b,0);

 for(let i=0;i<sobras.length && restante>0;i++){
  if(percentuais[sobras[i].indice]>0){
   valores[sobras[i].indice]++;
   restante--;
  }
 }

 let utilizado=valores.reduce((a,b)=>a+b,0);

 let html=`
 <h2 style="text-align:center;color:#f5c542">
 ${fruta.toUpperCase()}
 </h2>
 <p><strong>Build sugerida: ${
 estilo==="farm"?"Farm / Upar":
 estilo==="pvp"?"PvP":"Espada"
 }</strong></p>
 <p>${explicacoes[fruta]}</p>
 `;

 percentuais.forEach((p,i)=>{
  html+=`
  <div class="stat">
   <div class="info">
    <strong>${nomes[i]}</strong>
    <span>${p}% — ${valores[i].toLocaleString("pt-BR")}</span>
   </div>
   <div class="barra">
    <div class="progresso ${classes[i]}"
     style="width:${valores[i]/LIMITE*100}%"></div>
   </div>
  </div>`;
 });

 html+=`
 <div class="total">
 Nível: ${nivel}<br><br>
 Pontos disponíveis: ${pontos.toLocaleString("pt-BR")}<br><br>
 Pontos utilizados: ${utilizado.toLocaleString("pt-BR")}<br><br>
 Pontos restantes: ${pontos-utilizado}
 </div>
 <p class="aviso">
 Todos os pontos disponíveis são distribuídos.
 Limite por atributo: 2.550 pontos.
 </p>`;

 document.getElementById("resultado").innerHTML=html;
}

montarBuild();
