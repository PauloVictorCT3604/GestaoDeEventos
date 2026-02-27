const participantes = [];

function atualizarRelogio() {
  const relogio = document.getElementById('relogio');
  if (!relogio) return;
  const agora = new Date();
  relogio.textContent = agora.toLocaleString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

window.addEventListener('load', () => {
  alert('🎉 Bem-vindo(a) ao sistema de cadastro de participantes!');
});

const checkNovidades = document.getElementById('novidades');
const blocoAssuntos  = document.getElementById('bloco-assuntos');

checkNovidades.addEventListener('change', () => {
  if (checkNovidades.checked) {
    blocoAssuntos.classList.add('visivel');
  } else {
    blocoAssuntos.classList.remove('visivel');
    blocoAssuntos.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  }
});

function validarFormulario(nome, email, ingresso) {
  let valido = true;

  document.getElementById('erro-nome').textContent = '';
  document.getElementById('erro-email').textContent = '';
  document.getElementById('erro-ingresso').textContent = '';

  if (!nome.trim()) {
    document.getElementById('erro-nome').textContent = 'Informe o nome do participante.';
    valido = false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    document.getElementById('erro-email').textContent = 'Informe o e-mail.';
    valido = false;
  } else if (!regexEmail.test(email)) {
    document.getElementById('erro-email').textContent = 'E-mail inválido.';
    valido = false;
  }

  if (!ingresso) {
    document.getElementById('erro-ingresso').textContent = 'Selecione o tipo de ingresso.';
    valido = false;
  }

  return valido;
}

function renderizarLista() {
  const lista = document.getElementById('lista-participantes');
  const aviso = document.getElementById('lista-vazia');
  lista.innerHTML = '';

  if (participantes.length === 0) {
    aviso.style.display = 'block';
    return;
  }

  aviso.style.display = 'none';

  participantes.forEach((p, index) => {
    const li = document.createElement('li');
    li.classList.add('participante');

    if (p.ingresso === 'VIP') {
      li.classList.add('participante-vip');
    } else if (p.ingresso === 'Convidado') {
      li.classList.add('participante-convidado');
    }

    const presencaTexto = p.presenca ? '✅ Confirmado' : '⏳ Pendente';
    const assuntosTexto = p.assuntos.length > 0 ? `Interesses: ${p.assuntos.join(', ')}` : '';

    li.innerHTML = `
      <div class="participante-info">
        <span class="participante-nome">${p.nome} <span class="badge">${p.ingresso}</span></span>
        <span class="participante-detalhe">${p.email}</span>
        <span class="participante-detalhe">${presencaTexto}</span>
        ${assuntosTexto ? `<span class="participante-detalhe">${assuntosTexto}</span>` : ''}
      </div>
      <button class="btn-remover" aria-label="Remover ${p.nome}">Remover</button>
    `;

    li.querySelector('.btn-remover').addEventListener('click', () => {
      participantes.splice(index, 1);
      console.log(`Participante removido: ${p.nome}`);
      renderizarLista();
    });

    lista.appendChild(li);
  });
}

const form = document.getElementById('form-cadastro');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nome      = document.getElementById('nome').value;
  const email     = document.getElementById('email').value;
  const presenca  = document.getElementById('presenca').checked;
  const ingresso  = document.getElementById('ingresso').value;
  const novidades = document.getElementById('novidades').checked;

  const assuntos = [];
  if (novidades) {
    document.querySelectorAll('input[name="assuntos"]:checked').forEach((cb) => {
      assuntos.push(cb.value);
    });
  }

  if (!validarFormulario(nome, email, ingresso)) return;

  const participante = {
    id: Date.now(),
    nome,
    email,
    presenca,
    ingresso,
    novidades,
    assuntos,
  };

  participantes.push(participante);
  console.log('Participante cadastrado:', participante);
  console.log('Lista atual:', participantes);

  renderizarLista();

  form.reset();
  blocoAssuntos.classList.remove('visivel');
});
