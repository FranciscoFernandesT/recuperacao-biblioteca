const form = document.querySelector('#form-livro');
const listaEl = document.querySelector('#lista-livros');
const mensagemErro = document.querySelector('#mensagem-erro');

async function carregarLivros() {
  try {
    const response = await fetch("/livros");

    if (!response.ok) {
      mostrarErro('Erro ao buscar livros');
      return;
    }

    const livros = await response.json();

    renderizarLivros(livros);
    return;
  } catch (error) {
    mostrarErro(error.message);
  }
}

function mostrarErro(msg) {
  mensagemErro.textContent = msg;
  mensagemErro.classList.remove('oculto');
}

// ----- TAREFA 1: renderizar os livros na tela -----
function renderizarLivros(livros) {
  listaEl.innerHTML = '';

  livros.forEach((livro) => {
    const li = document.createElement('li');

    li.classList.add(
      livro.disponivel === 1 ? 'disponivel' : 'indisponivel'
    );

    li.innerHTML = `
      <strong>${livro.titulo}</strong>
      <span>Autor: ${livro.autor}</span>
      <span>Ano: ${livro.ano}</span>
      <span>Status: ${livro.disponivel === 1 ? 'Disponível' : 'Emprestado'}</span>
    `;

    const btnStatus = document.createElement('button');
    btnStatus.textContent = livro.disponivel === 1 ? 'Emprestar' : 'Devolver';
    btnStatus.addEventListener('click', () => alternarStatus(livro));

    const btnRemover = document.createElement('button');
    btnRemover.textContent = 'Remover';
    btnRemover.addEventListener('click', () => removerLivro(livro.id));

    li.appendChild(btnStatus);
    li.appendChild(btnRemover);

    listaEl.appendChild(li);
  });
}

// ----- TAREFA 2: cadastrar um novo livro (POST) -----
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const titulo = form.querySelector('[name="titulo"]').value;
  const autor = form.querySelector('[name="autor"]').value;
  const ano = form.querySelector('[name="ano"]').value;

  try {
    const response = await fetch('/livros', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        titulo,
        autor,
        ano
      })
    });

    if (!response.ok) {
      mostrarErro('Erro ao cadastrar livro.');
      return;
    }

    form.reset();
    await carregarLivros();
  } catch (error) {
    mostrarErro(error.message);
  }
});

// ----- TAREFA 3: remover um livro (DELETE) -----
async function removerLivro(id) {
  try {
    const res = await fetch(`livros/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      mostrarErro('Erro ao remover livro.');
      return;
    }

    await carregarLivros();
  } catch (error) {
    mostrarErro(error.message);
  }
}

// ----- TAREFA 4: emprestar / devolver um livro (PUT) -----
async function alternarStatus(livro) {
  // Não sei fazer essa
}

carregarLivros();
