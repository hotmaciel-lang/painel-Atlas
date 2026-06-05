let provedores = [];
let map;
let marker;

const supabaseAuth = window.supabase.createClient(
  SUPABASE_PROJECT_URL,
  SUPABASE_KEY
);

const telaLogin = document.getElementById("telaLogin");
const appPainel = document.getElementById("appPainel");

const txtLoginEmail = document.getElementById("txtLoginEmail");
const txtLoginSenha = document.getElementById("txtLoginSenha");
const btnEntrar = document.getElementById("btnEntrar");
const loginMensagem = document.getElementById("loginMensagem");
const btnSair = document.getElementById("btnSair");

const dataHoraSistema =
  document.getElementById("dataHoraSistema");

const avatarUsuario =
  document.getElementById("avatarUsuario");

const fotoUsuario =
  document.getElementById("fotoUsuario");

const nomeUsuario =
  document.getElementById("nomeUsuario");

const cargoUsuario =
  document.getElementById("cargoUsuario");

const txtBusca = document.getElementById("txtBusca");
const txtCep = document.getElementById("txtCep");
const btnBuscar = document.getElementById("btnBuscar");
const btnCep = document.getElementById("btnCep");
const cards = document.getElementById("cards");

const painelBoasVindas =
  document.getElementById("painelBoasVindas");

const metricProvedores =
  document.getElementById("metricProvedores");

const metricVips =
  document.getElementById("metricVips");

const metricLinks =
  document.getElementById("metricLinks");

const metricUsuarios =
  document.getElementById("metricUsuarios");

const resultado = document.getElementById("resultado");

const tituloPagina =
  document.getElementById("tituloPagina");

const areaBuscaProvedores =
  document.getElementById("areaBuscaProvedores");

const txtNovoNome = document.getElementById("txtNovoNome");
const txtNovoWhatsapp = document.getElementById("txtNovoWhatsapp");
const txtNovoWhatsappGC = document.getElementById("txtNovoWhatsappGC");
const txtNovoSite = document.getElementById("txtNovoSite");
const txtNovoUFs = document.getElementById("txtNovoUFs");
const btnSalvarProvedor = document.getElementById("btnSalvarProvedor");

const btnTelaProvedores =
  document.getElementById("btnTelaProvedores");

const btnTelaLinks =
  document.getElementById("btnTelaLinks");

const btnTelaCadastro =
  document.getElementById("btnTelaCadastro");

const btnTelaIA =
  document.getElementById("btnTelaIA");

const iaMensagens =
  document.getElementById("iaMensagens");

const txtPerguntaIA =
  document.getElementById("txtPerguntaIA");

const btnEnviarIA =
  document.getElementById("btnEnviarIA");

const telaCadastro =
  document.getElementById("telaCadastro");

const telaProvedores =
  document.getElementById("telaProvedores");

const btnNovoLink =
  document.getElementById("btnNovoLink");

const formNovoLink =
  document.getElementById("formNovoLink");

const txtLinkTitulo =
  document.getElementById("txtLinkTitulo");

const txtLinkUrl =
  document.getElementById("txtLinkUrl");

const txtLinkCategoria =
  document.getElementById("txtLinkCategoria");

const txtLinkDescricao =
  document.getElementById("txtLinkDescricao");

const btnSalvarLink =
  document.getElementById("btnSalvarLink");

const telaLinks =
  document.getElementById("telaLinks");

const telaIA =
  document.getElementById("telaIA");

const txtBuscaLinks =
  document.getElementById("txtBuscaLinks");

const resVip = document.getElementById("resVip");
const resProv = document.getElementById("resProv");
const resLocal = document.getElementById("resLocal");

const comboFat = document.getElementById("comboFat");
const arquivoFat = document.getElementById("arquivoFat");
const btnCopiarFat = document.getElementById("btnCopiarFat");

const btnTema =
  document.getElementById("btnTema");

let dadosFaturamento = [];

async function carregarPerfilUsuario(usuarioAuth) {
  if (!usuarioAuth || !usuarioAuth.email) return;

  try {
    const resposta = await fetch(
      `${SUPABASE_PROJECT_URL}/rest/v1/usuarios?email=eq.${usuarioAuth.email}`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    const dados = await resposta.json();

    if (!dados || dados.length === 0) return;

    const usuario = dados[0];

    nomeUsuario.textContent = usuario.nome;
    cargoUsuario.textContent = usuario.cargo;

    const iniciais = usuario.nome
      .split(" ")
      .map(parte => parte[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    avatarUsuario.textContent = iniciais;
    if (usuario.avatar_url) {

    fotoUsuario.src = usuario.avatar_url;

    fotoUsuario.classList.remove("hidden");

    avatarUsuario.style.display = "none";

    }

  } catch (erro) {
    console.error("Erro ao carregar perfil do usuario:", erro);
  }
}

function mostrarPainel() {
  telaLogin.classList.add("hidden");
  appPainel.classList.remove("app-hidden");
}

function mostrarLogin() {
  appPainel.classList.add("app-hidden");
  telaLogin.classList.remove("hidden");
}

async function fazerLogin() {
  const email = txtLoginEmail.value.trim();
  const senha = txtLoginSenha.value.trim();

  if (!email || !senha) {
    loginMensagem.textContent = "Preencha email e senha.";
    return;
  }

  loginMensagem.textContent = "Entrando...";

  const { data, error } =
    await supabaseAuth.auth.signInWithPassword({
      email: email,
      password: senha
    });

  if (error) {
    loginMensagem.textContent = "Email ou senha inválidos.";
    console.error(error);
    return;
  }

    await carregarPerfilUsuario(data.user);
    mostrarPainel();

  loginMensagem.textContent = "";
}

async function carregarMetricasIniciais() {
  metricProvedores.textContent = provedores.length;

  metricVips.textContent =
    provedores.filter(ehVip).length;

  try {
    const respostaLinks = await fetch(
      SUPABASE_LINKS_URL + "?select=id",
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    const links = await respostaLinks.json();

    metricLinks.textContent = links.length;
  } catch {
    metricLinks.textContent = "0";
  }

  try {
    const respostaUsuarios = await fetch(
      SUPABASE_PROJECT_URL + "/rest/v1/usuarios?select=id",
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    const usuarios = await respostaUsuarios.json();

    metricUsuarios.textContent = usuarios.length;
  } catch {
    metricUsuarios.textContent = "1";
  }
}


function iniciarMapa() {
  map = L.map("map").setView([-14.235, -51.9253], 4);

  L.tileLayer(
  "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    maxZoom: 19,
    attribution: "OpenStreetMap"
  }
).addTo(map);

  setTimeout(() => {
  map.invalidateSize();
  }, 500);

  setTimeout(() => {
    map.invalidateSize();
  }, 1200);

}

async function localizarNoMapa(texto) {
  if (!texto) return;

  const url =
    "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=" +
    encodeURIComponent(texto);

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (!dados || dados.length === 0) return;

    const local = dados[0];
    const lat = parseFloat(local.lat);
    const lon = parseFloat(local.lon);

    window.ultimaLatitude = lat;
    window.ultimaLongitude = lon;

    map.setView([lat, lon], 12);

    if (marker) {
      marker.remove();
    }

    marker = L.marker([lat, lon])
      .addTo(map)
      .bindPopup(local.display_name)
      .openPopup();
  } catch {
    console.log("Erro ao localizar no mapa.");
  }
}

async function carregarProvedores() {
  const resposta = await fetch(SUPABASE_URL, {
    method: "GET",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json"
    }
  });

  if (!resposta.ok) {
    throw new Error("Erro ao buscar dados no Supabase.");
  }

  provedores = await resposta.json();
}

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function ehVip(provedor) {
  const gc = String(provedor.whatsapp_gc || "");
  return gc.trim() !== "" && !gc.startsWith("http");
}

function extrairTagsUF(ufs) {
  if (!ufs) return [];

  return String(ufs)
    .split("/")
    .map(item => item.trim())
    .filter(Boolean)
    .map(item => {
      const match = item.match(/^(.+?)\((.+)\)$/);

      if (match) {
        return {
          uf: match[1].trim(),
          cidades: match[2].trim()
        };
      }

      return {
        uf: item,
        cidades: "Sem cidades detalhadas."
      };
    });
}

function criarCard(provedor) {
  const vip = ehVip(provedor);

  const nome = provedor.nome || "SEM NOME";
  const whats = provedor.whatsapp || "";
  const gc = provedor.whatsapp_gc || "";
  const site = provedor.link_web || "";
  const tags = extrairTagsUF(provedor.ufs);
  const distanciaTexto =
  provedor.distanciaKm !== undefined
    ? `${provedor.distanciaKm.toFixed(1)} km de distancia`
    : "";

  const card = document.createElement("article");
  card.className = vip ? "card vip" : "card";

  const numeroWhats = String(whats).replace(/\D/g, "");
  const numeroGc = String(gc).replace(/\D/g, "");

  card.innerHTML = `
    <div class="card-header">
      <div>
        <h2>${nome.toUpperCase()}</h2>
        <small>
          ${
            distanciaTexto
            ? distanciaTexto
            : vip
              ? "Atendimento prioritario"
              : "Provedor cadastrado"
          }
        </small>
      </div>

      ${vip ? `<span class="badge">ATENDIMENTO VIP</span>` : ""}
    </div>

    ${
      whats
        ? `
        <div class="field">
          <span>WHATSAPP ATENDIMENTO</span>

          <div class="contact-row">
            <div class="contact-value">${whats}</div>

            <button data-copy="${whats}">Copiar</button>

            <a href="https://wa.me/${numeroWhats}" target="_blank">
              Chamar
            </a>

            <button data-copy="Olá tudo bem? Você poderia verificar por gentileza se possuem viabilidade para um endereço?">
              Msg
            </button>
          </div>
        </div>`
        : ""
    }

    ${
      gc && !String(gc).startsWith("http")
        ? `
        <div class="field">
          <span>GERENTE DE CONTAS</span>

          <div class="contact-row">
            <div class="contact-value">${gc}</div>

            <button data-copy="${gc}">Copiar</button>

            <a href="https://wa.me/${numeroGc}" target="_blank">
              Chamar GC
            </a>
          </div>
        </div>`
        : ""
    }

    ${
      site && String(site).startsWith("http")
        ? `
        <div class="field">
          <span>SITE OFICIAL</span>

          <div class="site-row">
            <a href="${site}" target="_blank">
              Abrir Website
            </a>
          </div>
        </div>`
        : ""
    }

    ${
      tags.length
        ? `
        <div class="field">
          <span>COBERTURA - CLIQUE NA UF PARA VER CIDADES</span>

          <div class="tags">
            ${tags
              .map(
                tag =>
                  `<button class="tag" title="${tag.cidades}">${tag.uf}</button>`
              )
              .join("")}
          </div>
        </div>`
        : ""
    }
  `;

  card.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(btn.dataset.copy);

      const textoOriginal = btn.textContent;
      btn.textContent = "Copiado";

      setTimeout(() => {
        btn.textContent = textoOriginal;
      }, 1200);
    });
  });

  card.querySelectorAll(".tag").forEach(tag => {
    tag.addEventListener("click", () => {
      mostrarCobertura(tag.textContent, tag.title);
    });
  });

  return card;
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

async function buscar() {
  const termoOriginal = txtBusca.value.trim();
  salvarHistoricoPesquisa(termoOriginal);
  const termo = normalizar(termoOriginal);

  cards.innerHTML = "";
  painelBoasVindas.classList.add("hidden");

  if (!termo) {
    resultado.textContent = "Digite uma cidade, UF, CEP ou nome do provedor.";
    return;
  }

  window.ultimaLatitude = null;
  window.ultimaLongitude = null;

  await localizarNoMapa(termoOriginal);

  const encontrados = provedores.filter(p => {
    const texto = normalizar(
      `${p.nome} ${p.whatsapp} ${p.whatsapp_gc} ${p.link_web} ${p.ufs}`
    );

    return texto.includes(termo);
  });

  if (window.ultimaLatitude && window.ultimaLongitude) {
  encontrados.forEach(p => {
    if (p.latitude && p.longitude) {
      p.distanciaKm = calcularDistanciaKm(
        window.ultimaLatitude,
        window.ultimaLongitude,
        Number(p.latitude),
        Number(p.longitude)
      );
    }
  });

  encontrados.sort((a, b) => {
    const da = a.distanciaKm ?? 999999;
    const db = b.distanciaKm ?? 999999;

    return da - db;
  });
}

  const vips = encontrados.filter(ehVip);
  const comuns = encontrados.filter(p => !ehVip(p));

  resVip.textContent = vips.length;
  resProv.textContent = encontrados.length;
  resLocal.textContent = termoOriginal || "-";

  resultado.textContent =
    encontrados.length === 0
      ? `Nenhum resultado para: ${termoOriginal}`
      : `Resultados para: ${termoOriginal} - ${encontrados.length} provedor(es)`;

  [...vips, ...comuns].forEach(p => {
    cards.appendChild(criarCard(p));
  });

  localizarNoMapa(termoOriginal);

  setTimeout(() => {
  map.invalidateSize();
}, 300);

}

async function buscarCep() {
  const cep = txtCep.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    alert("Digite um CEP valido com 8 numeros.");
    return;
  }

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();

    if (dados.erro) {
      alert("CEP nao encontrado.");
      return;
    }

    txtBusca.value = dados.localidade;
    buscar();
    localizarNoMapa(`${dados.localidade} ${dados.uf}`);
  } catch {
    alert("Nao foi possivel consultar o CEP.");
  }
}

btnBuscar.addEventListener("click", buscar);
btnCep.addEventListener("click", buscarCep);

txtBusca.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    buscar();
  }
});

txtCep.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    buscarCep();
  }
});

async function iniciar() {
  iniciarMapa();

  try {
    await carregarProvedores();
    await carregarFaturamento();
    await carregarMetricasIniciais();

    resultado.textContent =
      "Base carregada. Digite uma cidade, UF ou provedor.";
  } catch (erro) {

    resultado.textContent =
      "Erro ao carregar dados. Verifique Supabase, chave e policies.";

    console.error(erro);
  }
}

async function carregarFaturamento() {
  const resposta = await fetch(SUPABASE_FAT_URL + "?select=*&order=uf.asc", {
    method: "GET",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json"
    }
  });

  if (!resposta.ok) {
    throw new Error("Erro ao carregar dados de faturamento.");
  }

  dadosFaturamento = await resposta.json();

  comboFat.innerHTML = `<option value="">-- Selecione a Unidade --</option>`;

  dadosFaturamento.forEach((item, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = item.uf;
    comboFat.appendChild(option);
  });
}

function copiarModeloFaturamento() {
  const index = comboFat.value;

  if (index === "") {
    alert("Selecione uma unidade primeiro.");
    return;
  }

  const linha = dadosFaturamento[Number(index)];

  if (!linha) {
    alert("Dados de faturamento nao encontrados.");
    return;
  }

  const texto = `CNPJ: ${linha.cnpj}
I.E.: ${linha.ie || "ISENTO"}
I.M.: ${linha.im || "ISENTO"}
Razao Social: ARION SERVICOS DE TELECOMUNICACOES LTDA
Nome Fantasia: ARION
Data de abertura: ${linha.data_abertura}

Nome responsavel: Vinicius Gremes Leite
Telefone Solicitante: +55 11 98919-6264
Telefone Agendamentos: +55 11 94577-5843

Email Solicitante: davi.maciel.arion@gmail.com
Email Arion: viabilidade.gro@grupoarion.com.br
Email BOLETOS: nfe@grupoarion.com.br

ENDERECO DE COBRANCA: ${linha.endereco}`;

  navigator.clipboard.writeText(texto);
  alert("Modelo Arion copiado.");
}

btnCopiarFat.addEventListener("click", copiarModeloFaturamento);



async function carregarLinks() {

  const listaLinks =
    document.getElementById("listaLinks");

    console.log("LISTA LINKS ELEMENTO:", listaLinks);

  listaLinks.innerHTML = "";

  try {

    const resposta = await fetch(
      SUPABASE_LINKS_URL + "?select=*",
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    const links = await resposta.json();

    window.linksCarregados = links;

    console.log("LINKS RECEBIDOS:", links);

    renderizarLinks(links);

  } catch (erro) {

    console.error("Erro ao carregar links:", erro);

  }

}

window.addEventListener("DOMContentLoaded", () => {

  supabaseAuth.auth.getSession().then(async ({ data }) => {

  if (data.session) {

    await carregarPerfilUsuario(
      data.session.user
    );

    mostrarPainel();

  } else {

    mostrarLogin();

  }

});

  btnSair.addEventListener("click", async () => {
    await supabaseAuth.auth.signOut();

    mostrarLogin();

    txtLoginSenha.value = "";
  });

  btnEntrar.addEventListener("click", fazerLogin);

  txtLoginSenha.addEventListener("keydown", event => {
    if (event.key === "Enter") {
    fazerLogin();
    }
  });
  const btnTelaProvedores = document.getElementById("btnTelaProvedores");
  const btnTelaLinks = document.getElementById("btnTelaLinks");
  const telaProvedores = document.getElementById("telaProvedores");
  const telaLinks = document.getElementById("telaLinks");

  btnTelaLinks.addEventListener("click", () => {
    telaCadastro.classList.add("hidden");
    telaProvedores.classList.add("hidden");
    telaIA.classList.add("hidden");

    telaLinks.classList.remove("hidden");

    areaBuscaProvedores.classList.add("hidden");
    tituloPagina.textContent = "Central de Links";

    carregarLinks();

    btnTelaLinks.classList.add("active");
    btnTelaProvedores.classList.remove("active");
    btnTelaCadastro.classList.remove("active");
    btnTelaIA.classList.remove("active");
  });

  btnTelaProvedores.addEventListener("click", () => {
    telaLinks.classList.add("hidden");
    telaCadastro.classList.add("hidden");
    telaIA.classList.add("hidden");

    telaProvedores.classList.remove("hidden");

    setTimeout(() => {
    map.invalidateSize();
    }, 300);
    areaBuscaProvedores.classList.remove("hidden");
    tituloPagina.textContent = "Busca de Provedores";

    btnTelaProvedores.classList.add("active");
    btnTelaLinks.classList.remove("active");
    btnTelaCadastro.classList.remove("active");
    btnTelaIA.classList.remove("active");
  });

  btnTelaCadastro.addEventListener("click", () => {

    telaProvedores.classList.add("hidden");
    telaLinks.classList.add("hidden");
    telaIA.classList.add("hidden");

    telaCadastro.classList.remove("hidden");
    areaBuscaProvedores.classList.add("hidden");
    tituloPagina.textContent = "Cadastro de Provedores";

    btnTelaCadastro.classList.add("active");

    btnTelaLinks.classList.remove("active");
    btnTelaProvedores.classList.remove("active");
    btnTelaIA.classList.remove("active");

  });

  btnTelaIA.addEventListener("click", () => {
    telaProvedores.classList.add("hidden");
    telaCadastro.classList.add("hidden");
    telaLinks.classList.add("hidden");

    telaIA.classList.remove("hidden");

    areaBuscaProvedores.classList.add("hidden");
    tituloPagina.textContent = "Atlas AI";

    btnTelaIA.classList.add("active");
    btnTelaProvedores.classList.remove("active");
    btnTelaLinks.classList.remove("active");
    btnTelaCadastro.classList.remove("active");
  });

  btnEnviarIA.addEventListener("click", enviarPerguntaIA);

    txtPerguntaIA.addEventListener("keydown", event => {
      if (event.key === "Enter") {
      enviarPerguntaIA();
    }
  });

  btnNovoLink.addEventListener("click", () => {

    formNovoLink.classList.toggle("hidden");

  });

  document
  .getElementById("btnFecharCobertura")
  .addEventListener("click", () => {
    document
      .getElementById("painelCobertura")
      .classList.add("hidden");
  });

  btnSalvarProvedor.addEventListener("click", async () => {
  const nome = txtNovoNome.value.trim();
  const whatsapp = txtNovoWhatsapp.value.trim();
  const whatsapp_gc = txtNovoWhatsappGC.value.trim();
  const link_web = txtNovoSite.value.trim();
  const ufs = txtNovoUFs.value.trim();

  if (!nome || !whatsapp || !ufs) {
    alert("Preencha pelo menos nome, WhatsApp e UFs.");
    return;
  }

  try {
    const resposta = await fetch(SUPABASE_URL, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        nome,
        whatsapp,
        whatsapp_gc,
        link_web,
        ufs
      })
    });

    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar provedor.");
    }

    txtNovoNome.value = "";
    txtNovoWhatsapp.value = "";
    txtNovoWhatsappGC.value = "";
    txtNovoSite.value = "";
    txtNovoUFs.value = "";

    await carregarProvedores();

    alert("Provedor cadastrado com sucesso.");
  } catch (erro) {
    console.error(erro);
    alert("Nao foi possivel cadastrar o provedor.");
  }
  });

    btnTema.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const claro =
      document.body.classList.contains("light-mode");

    btnTema.textContent =
      claro
        ? " ⏾"
        : "☀︎";

});

const dropdownHistorico =
  document.getElementById("dropdownHistorico");

txtBusca.addEventListener("focus", () => {

  renderizarHistoricoPesquisa();

  dropdownHistorico.classList.remove("hidden");

});

document.addEventListener("click", event => {

  const clicouNaBusca =
    event.target.closest(".search-history-wrapper");

  if (!clicouNaBusca) {

    dropdownHistorico.classList.add("hidden");

  }

});

document
  .getElementById("btnLimparHistorico")
  .addEventListener("click", event => {
    event.stopPropagation();

    localStorage.removeItem("historicoPesquisas");

    renderizarHistoricoPesquisa();

    dropdownHistorico.classList.add("hidden");
  });

btnSalvarLink.addEventListener("click", async () => {

  const titulo = txtLinkTitulo.value.trim();
  const url = txtLinkUrl.value.trim();
  const categoria = txtLinkCategoria.value.trim();
  const descricao = txtLinkDescricao.value.trim();

  if (!titulo || !url) {

    alert("Preencha titulo e URL.");
    return;

  }

  try {

    const resposta = await fetch(
      SUPABASE_LINKS_URL,
      {
        method: "POST",

        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },

        body: JSON.stringify({
          titulo,
          url,
          categoria,
          descricao,
          favorito: false
        })
      }
    );

    if (!resposta.ok) {

      throw new Error("Erro ao salvar link.");

    }

    txtLinkTitulo.value = "";
    txtLinkUrl.value = "";
    txtLinkCategoria.value = "";
    txtLinkDescricao.value = "";

    formNovoLink.classList.add("hidden");

    carregarLinks();

    alert("Link salvo com sucesso.");

  } catch (erro) {

    console.error(erro);

    alert("Nao foi possivel salvar o link.");

  }

});

});

txtBuscaLinks.addEventListener("input", () => {
  const termo = normalizar(txtBuscaLinks.value);

  const filtrados = (window.linksCarregados || []).filter(link => {
    const texto = normalizar(`
      ${link.titulo}
      ${link.url}
      ${link.categoria}
      ${link.descricao}
    `);

    return texto.includes(termo);
  });

  renderizarLinks(filtrados);
});


function renderizarLinks(links) {
  const listaLinks = document.getElementById("listaLinks");

  listaLinks.innerHTML = "";

  links.forEach(link => {
    const card = document.createElement("div");
    card.className = "link-card";

    card.innerHTML = `
      <div class="link-category">
        ${link.categoria || "Sem categoria"}
      </div>

      <h3>${link.titulo}</h3>

      <p>${link.descricao || ""}</p>

      <div class="link-actions">
        <a href="${link.url}" target="_blank">
          Abrir
        </a>

        <button class="btnCopiarLink">
          Copiar
        </button>
      </div>
    `;

    card
      .querySelector(".btnCopiarLink")
      .addEventListener("click", () => {
        navigator.clipboard.writeText(link.url);
      });

    listaLinks.appendChild(card);

  });


}

function mostrarCobertura(uf, cidadesTexto) {
  const painel = document.getElementById("painelCobertura");
  const titulo = document.getElementById("coverageUf");
  const lista = document.getElementById("coverageCidades");

  titulo.textContent = `Cobertura em ${uf}`;

  const cidades = String(cidadesTexto)
    .split(",")
    .map(c => c.trim())
    .filter(Boolean);

  lista.innerHTML = cidades
    .map(cidade => `<span>${cidade}</span>`)
    .join("");

  painel.classList.remove("hidden");
}

function salvarHistoricoPesquisa(termo) {
  if (!termo) return;

  let historico =
    JSON.parse(localStorage.getItem("historicoPesquisas")) || [];

  historico = historico.filter(item => item !== termo);

  historico.unshift(termo);

  historico = historico.slice(0, 8);

  localStorage.setItem(
    "historicoPesquisas",
    JSON.stringify(historico)
  );

  renderizarHistoricoPesquisa();
}

function renderizarHistoricoPesquisa() {
  const lista = document.getElementById("listaHistorico");

  if (!lista) return;

  const historico =
    JSON.parse(localStorage.getItem("historicoPesquisas")) || [];

  lista.innerHTML = "";

  historico.forEach(item => {
    const botao = document.createElement("button");

    botao.className = "history-item";
    botao.textContent = item;

    botao.addEventListener("click", () => {
      txtBusca.value = item;

      document
        .getElementById("dropdownHistorico")
        .classList.add("hidden");

      buscar();
    });

    lista.appendChild(botao);
  });
}

function adicionarMensagemIA(texto, tipo) {
  const mensagem = document.createElement("div");

  mensagem.className = `ia-message ${tipo}`;
  mensagem.textContent = texto;

  iaMensagens.appendChild(mensagem);

  iaMensagens.scrollTop = iaMensagens.scrollHeight;
}

function consultarProvedoresPorLocal(pergunta) {
  let local = pergunta
    .replace(/quais provedores atendem/gi, "")
    .replace(/provedores atendem/gi, "")
    .replace(/atendem em/gi, "")
    .replace(/\?/g, "")
    .trim();

  if (!local) {
    return "Me diga a cidade ou UF que você quer consultar. Exemplo: quais provedores atendem Londrina?";
  }

  const termo = normalizar(local);

  const encontrados = provedores.filter(provedor => {
    const texto = normalizar(`
      ${provedor.nome}
      ${provedor.ufs}
      ${provedor.cidade || ""}
    `);

    return texto.includes(termo);
  });

  if (encontrados.length === 0) {
    return `Não encontrei provedores cadastrados para "${local}".`;
  }

  const lista = encontrados
    .slice(0, 8)
    .map(provedor => {
      const vip = ehVip(provedor) ? " ⭐ VIP" : "";
      return `• ${provedor.nome}${vip}`;
    })
    .join("\n");

  return `Encontrei ${encontrados.length} provedor(es) para "${local}":\n\n${lista}`;
}

function responderAtlasAI(pergunta) {
  const texto = normalizar(pergunta);

  if (
    texto.includes("quantos provedores") ||
    texto.includes("total de provedores")
  ) {
    return `Atualmente existem ${provedores.length} provedores cadastrados no Painel Atlas.`;
  }

  if (
    texto.includes("quantos vip") ||
    texto.includes("provedores vip") ||
    texto.includes("total de vip")
  ) {
    const totalVip = provedores.filter(ehVip).length;

    return `Atualmente existem ${totalVip} provedores VIP cadastrados.`;
  }

  if (
    texto.includes("quais provedores atendem") ||
    texto.includes("provedores atendem") ||
    texto.includes("atendem em")
  ) {
    return consultarProvedoresPorLocal(pergunta);
  }

  if (
    texto.includes("cadastrar") ||
    texto.includes("cadastro") ||
    texto.includes("provedor")
  ) {
    return "Para cadastrar um provedor, acesse Cadastrar no menu lateral, preencha nome, WhatsApp, site e UFs atendidas. Depois clique em Salvar Provedor.";
  }

  if (texto.includes("cep") || texto.includes("endereco")) {
    return "Para consultar por CEP, digite o CEP no campo específico ao lado da busca e clique no botão CEP. O sistema busca a cidade automaticamente.";
  }

  if (
    texto.includes("central de links") ||
    texto.includes("links") ||
    texto.includes("recursos")
  ) {
    return "A Central de Links serve para salvar, consultar e copiar rapidamente links importantes, como planilhas, projetos e recursos operacionais.";
  }

  if (texto.includes("mapa") || texto.includes("cobertura")) {
    return "O mapa mostra a localização pesquisada e ajuda a visualizar a área de cobertura relacionada à busca.";
  }

  if (texto.includes("vip") || texto.includes("gerente")) {
    return "Um provedor VIP é identificado quando possui contato de gerente de contas cadastrado. Ele aparece com destaque nos resultados.";
  }

  if (texto.includes("ftth")) {
    return "FTTH significa Fiber To The Home. É uma conexão de fibra óptica que chega diretamente até o cliente final.";
  }

  if (texto.includes("link dedicado")) {
    return "Link dedicado é uma conexão exclusiva para o cliente, geralmente com maior estabilidade, SLA e garantia de banda.";
  }

  return "Ainda estou em desenvolvimento. Posso ajudar com dúvidas sobre cadastro, CEP, mapa, cobertura, Central de Links, VIP, FTTH, link dedicado e consultas de provedores por cidade.";
}

function enviarPerguntaIA() {
  const pergunta = txtPerguntaIA.value.trim();

  if (!pergunta) return;

  adicionarMensagemIA(pergunta, "user");

  txtPerguntaIA.value = "";

  const digitando = document.createElement("div");

  digitando.className = "ia-message bot";
  digitando.id = "atlasDigitando";

  digitando.innerHTML = `
  <span class="typing-dot"></span>
  <span class="typing-dot"></span>
  <span class="typing-dot"></span>
  `;

  iaMensagens.appendChild(digitando);

  iaMensagens.scrollTop =
    iaMensagens.scrollHeight;

  setTimeout(() => {

    document
      .getElementById("atlasDigitando")
      ?.remove();

    const resposta =
     responderAtlasAI(pergunta);

   adicionarMensagemIA(
      resposta,
      "bot"
    );

  }, 1200);

}

function atualizarRelogioSistema() {
  if (!dataHoraSistema) return;

  const agora = new Date();

  const data = agora.toLocaleDateString("pt-BR");
  const hora = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });

  dataHoraSistema.textContent = `${data} ${hora}`;
}

atualizarRelogioSistema();

setInterval(atualizarRelogioSistema, 1000);

iniciar();