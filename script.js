// --- CONFIGURAÇÃO NUVEM SUPABASE ---
const SUPABASE_URL = "https://gznfarhlbshfsfxuvneh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_geLKrUCeTvv5zlvmKefVBw_NxEaYyQL";

function getSupabase() {
  if (window._supabaseClient) return window._supabaseClient;
  if (window.supabase && typeof window.supabase.createClient === "function") {
    window._supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return window._supabaseClient;
  }
  return null;
}

function obterNomeCliente(registro) {
  if (!registro) return "";
  return registro.nome || registro.nome_completo || "";
}

let clienteLogado = null;

document.addEventListener("DOMContentLoaded", () => {
  carregarBarbeirosIndex();
  const salvo = localStorage.getItem("cliente_barba_studio");
  if (salvo) {
    try {
      const dadosSalvos = JSON.parse(salvo);
      const nomeSalvo = obterNomeCliente(dadosSalvos);
      if (dadosSalvos && dadosSalvos.id && nomeSalvo) {
        clienteLogado = { id: dadosSalvos.id, nome: nomeSalvo };
        abrirAgendamentoCliente();
      } else {
        localStorage.removeItem("cliente_barba_studio");
      }
    } catch (e) {
      localStorage.removeItem("cliente_barba_studio");
    }
  }
});

function mostrarTela(idTela) {
  ["card-boas-vindas", "card-login", "card-cadastro", "card-esqueci", "card-agendamento"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });

  const tela = document.getElementById(idTela);
  if (tela) tela.classList.remove("hidden");
}

async function carregarBarbeirosIndex() {
  const selectBarbeiro = document.getElementById("barbeiro-select");
  if (!selectBarbeiro) return;

  const db = getSupabase();
  if (!db) {
    setTimeout(carregarBarbeirosIndex, 500);
    return;
  }

  try {
    const { data, error } = await db.from("profissionais").select("*").order("id", { ascending: true });
    if (error) {
      selectBarbeiro.innerHTML = '<option value="">Erro ao carregar barbeiros</option>';
      return;
    }

    if (!data || data.length === 0) {
      selectBarbeiro.innerHTML = '<option value="">Nenhum barbeiro cadastrado</option>';
      return;
    }

    selectBarbeiro.innerHTML = '<option value="">Selecione um barbeiro</option>';
    data.forEach((b) => {
      const option = document.createElement("option");
      option.value = b.id;
      option.textContent = b.nome;
      selectBarbeiro.appendChild(option);
    });
  } catch (e) {
    console.error(e);
    selectBarbeiro.innerHTML = '<option value="">Erro ao carregar barbeiros</option>';
  }
}

async function cadastrarCliente(event) {
  event.preventDefault();
  const db = getSupabase();
  if (!db) {
    alert("Erro de conexão com a base de dados.");
    return;
  }

  const nome = document.getElementById("cadastro-nome")?.value.trim() || "";
  const telefone = document.getElementById("cadastro-telefone")?.value.trim() || "";
  const email = document.getElementById("cadastro-email")?.value.trim() || "";
  const senha = document.getElementById("cadastro-senha")?.value.trim() || "";

  try {
    const { data, error } = await db
      .from("clientes")
      .insert([{ nome, telefone, email: email || null, senha, ativo: "sim" }])
      .select();

    if (error) throw error;
    if (!data || !data[0]) throw new Error("Resposta vazia ao criar conta.");

    const nomeCriado = obterNomeCliente(data[0]) || nome;
    alert("Conta criada com sucesso!");
    clienteLogado = { id: data[0].id, nome: nomeCriado };
    localStorage.setItem("cliente_barba_studio", JSON.stringify(clienteLogado));
    abrirAgendamentoCliente();
  } catch (err) {
    alert("Erro ao cadastrar: " + (err.message || "Telemóvel já registado ou falha na nuvem."));
  }
}

async function fazerLogin(event) {
  event.preventDefault();
  const db = getSupabase();
  if (!db) {
    alert("Erro de conexão com a base de dados.");
    return;
  }

  const telefone = document.getElementById("login-telefone")?.value.trim() || "";
  const senha = document.getElementById("login-senha")?.value.trim() || "";

  try {
    const { data, error } = await db
      .from("clientes")
      .select("*")
      .eq("telefone", telefone)
      .eq("senha", senha)
      .maybeSingle();

    if (error || !data) {
      alert("Telemóvel ou senha incorretos.");
      return;
    }

    const nomeCliente = obterNomeCliente(data);
    clienteLogado = { id: data.id, nome: nomeCliente };
    localStorage.setItem("cliente_barba_studio", JSON.stringify(clienteLogado));
    abrirAgendamentoCliente();
  } catch (e) {
    alert("Telemóvel ou senha incorretos.");
  }
}

async function recuperarSenhaSms(event) {
  event.preventDefault();
  const db = getSupabase();
  if (!db) {
    alert("Erro de conexão com a base de dados.");
    return;
  }

  const telefone = document.getElementById("esqueci-telefone")?.value.trim() || "";

  try {
    const { data, error } = await db
      .from("clientes")
      .select("*")
      .eq("telefone", telefone)
      .maybeSingle();

    if (error || !data) {
      alert("Telemóvel não encontrado na base de dados.");
      return;
    }

    alert(`[SMS ENVIADO]: A sua senha é: ${data.senha}`);
    mostrarTela("card-login");
  } catch (e) {
    alert("Telemóvel não encontrado.");
  }
}

function abrirAgendamentoCliente() {
  if (!clienteLogado) return;
  const inputNome = document.getElementById("cliente-nome-input");
  if (inputNome) inputNome.value = clienteLogado.nome;
  carregarBarbeirosIndex();
  mostrarTela("card-agendamento");
}

function sairCliente() {
  localStorage.removeItem("cliente_barba_studio");
  clienteLogado = null;
  const campoData = document.getElementById("data-agendamento");
  const campoHora = document.getElementById("hora-agendamento") || document.getElementById("horario");
  if (campoData) campoData.value = "";
  if (campoHora) campoHora.value = "";
  mostrarTela("card-boas-vindas");
}

async function realizarAgendamento(event) {
  event.preventDefault();
  const db = getSupabase();
  if (!clienteLogado || !db) {
    mostrarTela("card-login");
    return;
  }

  const barbeiroEl = document.getElementById("barbeiro-select");
  const dataEl = document.getElementById("data-agendamento");
  const horaEl = document.getElementById("hora-agendamento") || document.getElementById("horario");

  const profissionalId = barbeiroEl ? barbeiroEl.value : "";
  const dataAgendamento = dataEl ? dataEl.value : "";
  const horaAgendamento = horaEl ? horaEl.value : "";

  if (!profissionalId || !dataAgendamento || !horaAgendamento) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  const idNumerico = parseInt(profissionalId, 10);
  if (Number.isNaN(idNumerico)) {
    alert("Barbeiro inválido selecionado.");
    return;
  }

  try {
    const { error } = await db.from("agendamentos").insert([
      {
        cliente_nome: clienteLogado.nome,
        cliente_id: clienteLogado.id,
        profissional_id: idNumerico,
        data_agendamento: dataAgendamento,
        hora_agendamento: horaAgendamento,
        status: "ativo",
      },
    ]);

    if (error) throw error;

    alert("Agendamento efetuado com sucesso!");
    sairCliente();
  } catch (err) {
    alert("Erro ao agendar: " + (err.message || "Falha ao salvar agendamento."));
  }
}

// --- REDES SOCIAIS ATIVAS (FACEBOOK, INSTAGRAM, TIKTOK, TELEGRAM) ---
const REDES_SOCIAIS_ATIVAS = {
  facebook: "https://www.facebook.com/ImperioVariiedadessyl",
  instagram: "https://www.instagram.com/variedadesimperio48/",
  tiktok: "https://www.tiktok.com/upload",
  telegram: "https://t.me/share/url"
};

function isDispositivoMovel() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
}

function obterRedesSociais() {
  try {
    const salvo = JSON.parse(localStorage.getItem("barba_redes_sociais") || "{}");
    return { ...REDES_SOCIAIS_ATIVAS, ...salvo };
  } catch (e) {
    return { ...REDES_SOCIAIS_ATIVAS };
  }
}

function montarLegendaTrabalho(titulo, url, redes) {
  const r = redes || obterRedesSociais();
  return `${titulo || "Novo trabalho"} — Barba Studio\n${url || ""}\nInstagram: ${r.instagram}\nFacebook: ${r.facebook}`.trim();
}

function mostrarAvisoCompartilhamento(mensagem) {
  let toast = document.getElementById("toast-compartilhar-barba");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-compartilhar-barba";
    toast.style.cssText = [
      "position:fixed",
      "bottom:20px",
      "left:50%",
      "transform:translateX(-50%)",
      "background:#181818",
      "color:#f39c12",
      "border:1px solid #f39c12",
      "padding:10px 18px",
      "border-radius:8px",
      "z-index:9999",
      "font-size:0.9rem",
      "font-weight:bold",
      "box-shadow:0 6px 20px rgba(0,0,0,0.6)",
      "max-width:90vw",
      "text-align:center"
    ].join(";");
    document.body.appendChild(toast);
  }
  toast.textContent = mensagem;
  toast.style.display = "block";
  clearTimeout(window._toastBarbaTimer);
  window._toastBarbaTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 4000);
}

function abrirUrlRede(rede, item, redes, legenda) {
  if (rede === "facebook") {
    const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(item.imagem_url)}&quote=${encodeURIComponent(legenda)}`;
    window.open(fbShare, "_blank", "noopener,noreferrer");
    return;
  }
  if (rede === "telegram") {
    const tgShare = `https://t.me/share/url?url=${encodeURIComponent(item.imagem_url)}&text=${encodeURIComponent(item.titulo || "Barba Studio")}`;
    window.open(tgShare, "_blank", "noopener,noreferrer");
    return;
  }
  if (rede === "instagram") {
    window.open(redes.instagram || REDES_SOCIAIS_ATIVAS.instagram, "_blank", "noopener,noreferrer");
    return;
  }
  window.open(redes.tiktok || REDES_SOCIAIS_ATIVAS.tiktok, "_blank", "noopener,noreferrer");
}

async function compartilharTrabalhoNaRede(rede, item) {
  if (!exigirLoginParaRedes('compartilhar na rede')) return;
  if (!item || !item.imagem_url) return;
  const redes = obterRedesSociais();
  const legenda = montarLegendaTrabalho(item.titulo, item.imagem_url, redes);

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard.writeText(legenda).catch(() => {});
  }

  // No smartphone, tenta o compartilhamento nativo com arquivo quando suportado
  if (isDispositivoMovel() && navigator.share) {
    try {
      const resp = await fetch(item.imagem_url);
      const blob = await resp.blob();
      const isVideo = item.tipo === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(item.imagem_url);
      const ext = isVideo ? "mp4" : (blob.type.split("/")[1] || "jpg");
      const arquivo = new File([blob], `barba-studio.${ext}`, { type: blob.type || (isVideo ? "video/mp4" : "image/jpeg") });
      if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
        await navigator.share({
          title: item.titulo || "Barba Studio",
          text: legenda,
          files: [arquivo]
        });
        return;
      }
    } catch (e) {
      // Se o usuário cancelar ou não suportar, abre a rede diretamente
    }
  }

  // No computador (CPU) ou fallback: abre direto a rede escolhida sem abrir o menu do Windows
  mostrarAvisoCompartilhamento("Legenda copiada! Abrindo " + rede.toUpperCase() + "...");
  abrirUrlRede(rede, item, redes, legenda);
}

function atualizarLinksRedesDom() {
  const redes = obterRedesSociais();
  document.querySelectorAll('a[href*="facebook.com"]').forEach((a) => { a.href = redes.facebook; });
  document.querySelectorAll('a[href*="instagram.com"]').forEach((a) => { a.href = redes.instagram; });
  document.querySelectorAll('a[href*="tiktok.com"]').forEach((a) => { a.href = redes.tiktok; });
}


// --- CONTROLE DE ACESSO ÀS REDES SOCIAIS (SOMENTE LOGADO) ---
function usuarioEstaLogadoParaRedes() {
  const temCliente = Boolean(clienteLogado && clienteLogado.id);
  const temAdmin = sessionStorage.getItem("barba_admin_auth") === "1";
  const temBarbeiro = sessionStorage.getItem("barba_barbeiro_auth") === "1";
  return temCliente || temAdmin || temBarbeiro;
}

function exigirLoginParaRedes(acaoDescricao) {
  if (usuarioEstaLogadoParaRedes()) return true;
  const msg = "Entre na sua conta (cliente, barbeiro cadastrado ou Admin) para acessar ou compartilhar nas redes sociais.";
  if (typeof mostrarAvisoCompartilhamento === "function") {
    mostrarAvisoCompartilhamento(msg);
  } else {
    alert(msg);
  }
  const loginCard = document.getElementById("card-login");
  if (loginCard && typeof mostrarTela === "function") {
    mostrarTela("card-login");
  }
  return false;
}

function interceptarCliquesRedesSociais() {
  document.querySelectorAll('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="tiktok.com"], a[href*="t.me"]').forEach((a) => {
    if (a.dataset.authGuarded === "1") return;
    a.dataset.authGuarded = "1";
    a.addEventListener("click", (ev) => {
      if (!usuarioEstaLogadoParaRedes()) {
        ev.preventDefault();
        ev.stopPropagation();
        exigirLoginParaRedes("acessar as redes sociais");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => { atualizarLinksRedesDom(); interceptarCliquesRedesSociais(); });
