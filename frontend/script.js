const API_URL = "http://127.0.0.1:8002";

const form = document.getElementById("form-pocao");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const pocao = {
    nome: document.getElementById("nome").value,
    efeito: document.getElementById("efeito").value,
    dificuldade: document.getElementById("dificuldade").value,
    preco_galeoes: parseFloat(document.getElementById("preco").value),
    ingrediente_principal: document.getElementById("ingrediente").value
  };

  try {
    const res = await fetch(`${API_URL}/pocoes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(pocao)
    });

    if (!res.ok) {
      mostrarFeedback("Erro ao cadastrar a poção.", "erro");
      return;
    }

    form.reset();
    mostrarFeedback("Poção cadastrada com sucesso.", "sucesso");
    listar();

  } catch (error) {
    mostrarFeedback("Não foi possível conectar com a API. Verifique se o backend está rodando.", "erro");
  }
});

async function listar() {
  mensagem.textContent = "";
  mensagem.className = "";

  try {
    const res = await fetch(`${API_URL}/pocoes`);
    const data = await res.json();

    mostrar(data);

  } catch (error) {
    mostrarFeedback("Erro ao carregar as poções.", "erro");
  }
}

async function filtrar() {
  const filtro = document.getElementById("filtro").value;

  let url = `${API_URL}/pocoes`;

  if (filtro !== "") {
    url += `?dificuldade=${encodeURIComponent(filtro)}`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();

    mensagem.textContent = "";
    mensagem.className = "";

    mostrar(data);

  } catch (error) {
    mostrarFeedback("Erro ao aplicar filtro.", "erro");
  }
}

async function buscar() {
  const id = document.getElementById("idBusca").value;

  if (!id) {
    mostrarFeedback("Digite um ID para buscar uma poção.", "aviso");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/pocoes/${id}`);

    if (res.status === 404) {
      mostrarFeedback("Nenhuma poção encontrada com esse ID.", "erro");
      lista.innerHTML = "";
      return;
    }

    const data = await res.json();

    mostrarFeedback("Poção encontrada com sucesso.", "sucesso");
    mostrar([data]);

  } catch (error) {
    mostrarFeedback("Erro ao buscar poção. Verifique se a API está ligada.", "erro");
  }
}

function mostrar(pocoes) {
  lista.innerHTML = "";

  if (pocoes.length === 0) {
    lista.innerHTML = "<p class='vazio'>Nenhuma poção encontrada.</p>";
    return;
  }

  pocoes.forEach(p => {
    lista.innerHTML += `
      <div class="card-pocao">
        <h3>${p.nome}</h3>
        <p><strong>ID:</strong> ${p.id}</p>
        <p><strong>Efeito:</strong> ${p.efeito}</p>
        <p><strong>Dificuldade:</strong> ${p.dificuldade}</p>
        <p><strong>Preço:</strong> ${p.preco_galeoes} galeões</p>
        <p><strong>Ingrediente principal:</strong> ${p.ingrediente_principal}</p>
      </div>
    `;
  });
}

function mostrarFeedback(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = `feedback ${tipo}`;

  setTimeout(() => {
    mensagem.textContent = "";
    mensagem.className = "";
  }, 4000);
}

listar();