// Monta o "esqueleto" do site em volta do conteúdo de cada página (topo, menu, celular, rodapé).
// Cada página só precisa ter <div id="pagina" data-aqui="nome-da-pagina.html"> ... </div>

// ====== LINKS DAS SUAS CONTAS (troque aqui e vale para o site inteiro) ======
const LINK_ITCH = "https://lilym14.itch.io/love-me-please";
const LINK_KOFI = "https://ko-fi.com/lilym14";
const LINK_DOWNLOAD = LINK_ITCH;               // o download fica na página do itch.io
// ============================================================================

(function(){
  const pag = document.getElementById("pagina");
  const aqui = pag.dataset.aqui || "index.html";
  const menu = [
    ["index.html","início"],["mika.html","quem é a Mika"],["diario.html","diário"],
    ["download.html","download!!"],["finais.html","finais"],["livro.html","livro de visitas"],
    ["apoie.html","apoie"],["fotos.html","fotos (2005)"],["fanfics.html","fanfics"],["gabriel.html","quem é o Gabriel?"]
  ].map(([h,t])=>`<a href="${h}"${h===aqui?' class="aqui"':""}>${t}</a>`).join("");

  const t = document.createElement("table");
  t.className="main"; t.cellSpacing=0; t.cellPadding=0;
  t.innerHTML = `
  <colgroup><col style="width:150px"><col><col style="width:190px"></colgroup>
  <tr><td colspan="3" class="topo"><a href="index.html"><div class="logo">LOVE ME, PLEASE.</div></a>
    <div class="sub">~*~ o site oficial da Mika ♥ ~*~ melhor visualizado em 800x600 no Internet Explorer 6 ~*~</div></td></tr>
  <tr><td colspan="3"><div class="obras"><span>⚠ SITE EM CONSTRUÇÃO ⚠</span> desculpa a bagunça!! <span>⚠ EM CONSTRUÇÃO ⚠</span></div></td></tr>
  <tr><td colspan="3"><div class="marq"><span>♥ bem-vindo(a) ao meu cantinho ♥ capítulo 1 disponível pra baixar ♥ assina o livro de visitas ♥ não esquece de responder as mensagens dela ♥ ela está esperando ♥ ela sempre está esperando ♥ você ainda está aí? ♥</span></div></td></tr>
  <tr>
    <td class="menu">
      <b class="t">navegação</b>${menu}
      <b class="t">humores dela</b><div id="humores" style="text-align:center"></div>
      <b class="t">tocando agora</b>
      <div style="font-size:10px;text-align:center">♫ caixinha_de_musica.mid<br>
        <button class="btn" style="font-size:9px;padding:0 4px" id="midi">► play</button></div>
      <b class="t">webring</b>
      <div style="font-size:10px;text-align:center"><a href="404.html" style="display:inline">« ant</a> | ♥ anel yandere ♥ | <a href="404.html" style="display:inline">próx »</a></div>
    </td>
    <td class="conteudo" id="miolo"></td>
    <td class="dir">
      <b class="t" style="margin-top:0">meu celular ♥</b>
      <div class="cel"><div class="marca">~ my phone ~</div>
        <div class="tela"><div class="barra"><span id="relogio">07:42</span><span>▮▮▯ ✉</span></div>
          <div class="msgs" id="msgs"></div><div class="digit" id="digit"></div></div>
        <div class="teclas"><button data-r="bom dia ♥">1</button><button data-r="te amo">2</button><button data-r="...">3</button></div>
      </div>
      <b class="t">visitas</b>
      <center><span class="contador" id="contador">001406</span><br><span style="font-size:9px">desde 14/02/2005</span></center>
      <b class="t">selos ♥</b>
      <center>
        <span class="botao88" style="background:#ff99cc">♥ MIKA ♥<br>fã-clube<br>oficial</span>
        <span class="botao88" style="background:#000;color:#0f0">LOVE ME<br>PLEASE<br>.exe</span>
        <span class="botao88" style="background:#fff;color:#c06">eu ♥<br>yandere</span>
        <span class="botao88" style="background:#ccc;color:#000">feito no<br>bloco de<br>notas</span>
        <span class="quebrado">selo_gabriel.gif</span>
      </center>
      <b class="t">apoie ♥</b>
      <center><a class="btn" href="${LINK_KOFI}" target="_blank" rel="noopener" style="font-size:11px">☕ Ko-fi</a>
        <a class="btn" href="${LINK_ITCH}" target="_blank" rel="noopener" style="font-size:11px">🎮 itch.io</a></center>
    </td>
  </tr>
  <tr><td colspan="3" class="rodape">última atualização: <span id="ultima">14/12/2006</span> · © Lily · feito com amor (muito amor) (amor demais)<br>
    <span style="font-size:9px">este site não usa cookies. ela não precisa.</span></td></tr>`;
  pag.parentNode.insertBefore(t, pag);
  document.getElementById("miolo").appendChild(pag);

  // links das contas em qualquer página
  document.querySelectorAll("[data-link]").forEach(a=>{
    a.href = {itch:LINK_ITCH, kofi:LINK_KOFI, download:LINK_DOWNLOAD}[a.dataset.link];
    a.target="_blank"; a.rel="noopener";
  });

  // humores
  const hm=document.getElementById("humores");
  [["smile","feliz"],["happy","rindo"],["blush","vergonha"],["sad","saudade"]].forEach(([f,l])=>{
    const d=document.createElement("a");d.className="humor";d.href="mika.html";d.style.display="inline-block";
    d.innerHTML=`<img class="lq" src="img/lq/mika_${f}.jpg" alt=""><br>${l}`;
    d.onmouseenter=()=>{const im=d.querySelector("img");
      if(Math.random()<0.15){im.src="img/lq/mika_yandere.jpg";d.classList.add("glitch");
        setTimeout(()=>{im.src=`img/lq/mika_${f}.jpg`;d.classList.remove("glitch")},380)}};
    hm.appendChild(d);
  });

  // celular (a conversa continua de onde parou, entre as páginas)
  const msgs=document.getElementById("msgs"),digit=document.getElementById("digit");
  const roteiro=["Bom diaaa, amor!!","Você já acordou?","Eu sonhei com você","hoje é nosso dia, lembra?","baixa a demo vai","eu tô te esperando lá dentro","Você está demorando.","Me responde.","Você não está me ignorando, né?"];
  let si=+(sessionStorage.getItem("lmp_si")||0), respondeu=sessionStorage.getItem("lmp_resp")==="1";
  const hist=JSON.parse(sessionStorage.getItem("lmp_hist")||"[]");
  function desenha(t,eu,creep){const m=document.createElement("div");m.className="m"+(eu?" eu":"")+(creep?" creep":"");m.textContent=(eu?"":"> ")+t;msgs.appendChild(m);while(msgs.children.length>9)msgs.firstChild.remove()}
  function add(t,eu,creep){desenha(t,eu,creep);hist.push([t,eu,creep]);while(hist.length>9)hist.shift();sessionStorage.setItem("lmp_hist",JSON.stringify(hist))}
  hist.forEach(h=>desenha(...h));
  function prox(){if(si>=roteiro.length)return;digit.textContent="Mika digitando...";
    setTimeout(()=>{digit.textContent="";add(roteiro[si],false,si>=6&&!respondeu);si++;sessionStorage.setItem("lmp_si",si);
      setTimeout(prox,si>=6?2600:1900)},900+Math.random()*700)}
  if(hist.length && si>0 && aqui!=="index.html" && Math.random()<0.5) setTimeout(()=>add(["você mudou de página.","eu te segui.","aonde você vai?"][Math.floor(Math.random()*3)],false,true),1500);
  setTimeout(prox,800);
  document.querySelectorAll(".teclas button").forEach(b=>b.onclick=()=>{respondeu=true;sessionStorage.setItem("lmp_resp","1");add(b.dataset.r,true);
    setTimeout(()=>add(["aaaa ♥♥","eu sabia","nunca mais demora tá?"][Math.floor(Math.random()*3)]),900)});
  if(!sessionStorage.getItem("lmp_aindaaqui")) setTimeout(()=>{add("você ainda tá aqui?",false,true);sessionStorage.setItem("lmp_aindaaqui","1")},75000);
  const titulo=document.title;
  // quando a pessoa sai da aba e volta (depois de pelo menos 5s fora), ela pergunta — no máximo 1 vez por minuto
  let saiu=0;
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){document.title="volta ♥ LOVE ME, PLEASE.";saiu=Date.now();return}
    document.title=titulo;
    const ultima=+(sessionStorage.getItem("lmp_ondefoi")||0);
    if(saiu && Date.now()-saiu>5000 && Date.now()-ultima>60000){add("onde você foi?",false,true);sessionStorage.setItem("lmp_ondefoi",Date.now())}
  });
  setInterval(()=>{document.getElementById("relogio").textContent=new Date().toTimeString().slice(0,5)},1000);

  // contador (conta uma vez por sessão)
  let c=+(localStorage.getItem("lmp_visits")||0);
  if(!sessionStorage.getItem("lmp_contou")){c++;localStorage.setItem("lmp_visits",c);sessionStorage.setItem("lmp_contou","1")}
  document.getElementById("contador").textContent=String(1406+c*7).padStart(6,"0");
  window.LMP_VISITAS=c;

  // "última atualização" vira hoje
  const hoje=new Date();
  window.LMP_HOJE=String(hoje.getDate()).padStart(2,"0")+"/"+String(hoje.getMonth()+1).padStart(2,"0")+"/"+hoje.getFullYear();
  setTimeout(()=>{const u=document.getElementById("ultima");u.textContent=window.LMP_HOJE+" às 03:40";u.style.color="#f00"},9000);

  // caixinha de música sintetizada
  document.getElementById("midi").onclick=function(){
    const ac=new (window.AudioContext||window.webkitAudioContext)();
    const notas=[659,587,523,587,659,659,659,0,587,587,587,0,659,784,784,0,659,587,523,587,659,659,659,659,587,587,659,587,523];
    notas.forEach((f,i)=>{if(!f)return;const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";
      o.frequency.value=f*(i>20?0.94:1);g.gain.setValueAtTime(0.08,ac.currentTime+i*0.32);
      g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+i*0.32+0.3);o.connect(g);g.connect(ac.destination);
      o.start(ac.currentTime+i*0.32);o.stop(ac.currentTime+i*0.32+0.32)});
    this.textContent="♫ tocando";
  };

  // rastro de corações
  let ult=0;document.addEventListener("mousemove",e=>{const t=Date.now();if(t-ult<80)return;ult=t;
    const s=document.createElement("span");s.className="rastro";s.textContent="♥";s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";
    document.body.appendChild(s);setTimeout(()=>s.remove(),1000)});
})();
