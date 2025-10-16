"use strict";(()=>{async function l(){return await(await fetch("/api/leiloes")).json()}function r(n){let a=document.getElementById("app");a.innerHTML="";let o=document.createElement("ul");n.forEach(e=>{let t=document.createElement("li");t.textContent=`${e.id} - ${e.descricao} (${e.status})`,o.appendChild(t)}),a.appendChild(o);let i=document.createElement("form");i.innerHTML=`
    <h3>Dar lance</h3>
    <label>Usu\xE1rio: <input name="usuario" required></label>
    <label>Leil\xE3o: <select name="leilao">${n.map(e=>`<option value="${e.id}">${e.id}</option>`).join("")}</select></label>
    <label>Valor: <input name="valor" type="number" step="0.01" required></label>
    <button type="submit">Enviar</button>
  `,i.addEventListener("submit",async e=>{e.preventDefault();let t=new FormData(i),c=t.get("usuario"),u=t.get("leilao"),d=Number(t.get("valor")),s=await(await fetch("/api/lance",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id_usuario:c,id_leilao:u,valor_do_lance:d})})).json();alert(s.message||s.error||"OK")}),a.appendChild(i)}async function m(){let n=await l();r(n),setInterval(async()=>{let a=await l();r(a)},2e3)}m();})();
