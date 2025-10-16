type Leilao = { id: string; descricao: string; status: string; data_inicio: string | null; data_fim: string | null };

async function fetchLeiloes(): Promise<Leilao[]> {
  const r = await fetch('/api/leiloes');
  return await r.json();
}

function render(leiloes: Leilao[]) {
  const app = document.getElementById('app')!;
  app.innerHTML = '';

  const lista = document.createElement('ul');
  leiloes.forEach(l => {
    const li = document.createElement('li');
    li.textContent = `${l.id} - ${l.descricao} (${l.status})`;
    lista.appendChild(li);
  });
  app.appendChild(lista);

  const form = document.createElement('form');
  form.innerHTML = `
    <h3>Dar lance</h3>
    <label>Usuário: <input name="usuario" required></label>
    <label>Leilão: <select name="leilao">${leiloes.map(l=>`<option value="${l.id}">${l.id}</option>`).join('')}</select></label>
    <label>Valor: <input name="valor" type="number" step="0.01" required></label>
    <button type="submit">Enviar</button>
  `;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form as HTMLFormElement);
    const id_usuario = fd.get('usuario') as string;
    const id_leilao = fd.get('leilao') as string;
    const valor_do_lance = Number(fd.get('valor'));
    const res = await fetch('/api/lance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id_usuario, id_leilao, valor_do_lance }) });
    const j = await res.json();
    alert(j.message || j.error || 'OK');
  });
  app.appendChild(form);
}

async function main(){
  const leiloes = await fetchLeiloes();
  render(leiloes);
  setInterval(async ()=>{ const l = await fetchLeiloes(); render(l); }, 2000);
}

main();
