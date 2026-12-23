* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background: linear-gradient(rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.84)), url('fundo.png') no-repeat center center fixed;
  background-size: cover;
  color: #e0e0e0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.topo-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
  gap: 16px;
}

.botoes-topo-esq {
  display: flex;
  gap: 10px;
  align-items: center;
  flex: 0 0 auto;
}

.cabecalho-logo {
  text-align: center;
  background: rgba(18, 18, 18, 0.88);
  border: 1px solid #2a2a2a;
  padding: 15px 30px;
  border-radius: 10px;
  width: 100%;
  max-width: 450px;
  backdrop-filter: blur(4px);
}

.espaco-topo-dir {
  width: 170px;
  flex: 0 0 auto;
}

/* Faixa central superior: Bem-vindo / Login / Agendamento */
.faixa-boas-vindas {
  width: 100%;
  max-width: 1300px;
  margin: 22px auto 10px auto;
  display: flex;
  justify-content: center;
}

.bloco-central {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-topo-centro {
  margin-top: 0 !important;
  max-width: 480px !important;
}

.acoes-boas-vindas {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* Grade inferior: 3 colunas alinhadas */
.grid-principal {
  display: grid;
  grid-template-columns: 310px minmax(360px, 1fr) 310px;
  gap: 28px;
  align-items: stretch;
  max-width: 1300px;
  width: 100%;
  margin: 18px auto 24px auto;
}

.bloco-lateral,
.bloco-servicos,
.bloco-horario {
  width: 100%;
}

.painel-escuro {
  background: rgba(18, 18, 18, 0.9);
  border: 1px solid #2a2a2a;
  border-radius: 10px;
  padding: 24px;
  backdrop-filter: blur(5px);
}

.painel-servicos {
  border-color: rgba(243, 156, 18, 0.45);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.titulo-painel {
  color: #f39c12;
  font-size: 1.08rem;
  margin-top: 0;
  margin-bottom: 16px;
  border-bottom: 1px solid #2a2a2a;
  padding-bottom: 8px;
  text-align: center;
}

.lista-servicos {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lista-servicos li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 6px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.12);
  font-size: 0.96rem;
}

.lista-servicos li:last-child {
  border-bottom: none;
}

.lista-servicos .preco {
  color: #f39c12;
  font-weight: bold;
  white-space: nowrap;
}

.btn-galeria {
  width: 100%;
  background: rgba(18, 18, 18, 0.92);
  border: 1px solid #f39c12;
  color: #f39c12;
  padding: 14px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: bold;
  transition: all 0.2s;
}

.btn-galeria:hover {
  background: #f39c12;
  color: #121212;
}

.card {
  background: rgba(22, 22, 22, 0.94);
  border: 1px solid rgba(243, 156, 18, 0.45);
  border-radius: 12px;
  width: 100%;
  max-width: 420px;
  padding: 28px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.8);
  margin-top: 20px;
  backdrop-filter: blur(5px);
}

.card h2 {
  color: #f39c12;
  text-align: center;
  margin-bottom: 8px;
  font-size: 1.5rem;
}

.card p {
  text-align: center;
  color: #b0b0b0;
  font-size: 0.88rem;
  margin-bottom: 20px;
  line-height: 1.45;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 0.8rem;
  color: #ccc;
  margin-bottom: 6px;
  font-weight: 500;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 12px;
  background: rgba(30, 30, 30, 0.9);
  border: 1px solid #444;
  color: #fff;
  border-radius: 6px;
  font-size: 0.95rem;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #f39c12;
  outline: none;
  background: #222;
}

#data-agendamento {
  color-scheme: dark;
}

#data-agendamento::-webkit-calendar-picker-indicator {
  cursor: pointer;
  filter: invert(72%) sepia(67%) saturate(1650%) hue-rotate(356deg) brightness(102%) contrast(98%);
}

.btn-primary {
  flex: 1;
  min-width: 120px;
  padding: 12px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #219653;
}

.btn-secondary {
  flex: 1;
  min-width: 120px;
  padding: 12px;
  background: #f39c12;
  color: #121212;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background: #e08e0b;
}

.link-voltar {
  display: block;
  width: 100%;
  background: transparent;
  border: none;
  text-align: center;
  margin-top: 15px;
  color: #aaa;
  text-decoration: none;
  font-size: 0.85rem;
  cursor: pointer;
}

.link-voltar:hover {
  color: #f39c12;
}

.hidden {
  display: none !important;
}

.btn-social {
  background: #1a1a1a;
  color: #fff;
  padding: 12px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 0.9rem;
  border: 1px solid #333;
  display: block;
  text-align: center;
  transition: all 0.2s;
}

.btn-social:hover {
  background: #f39c12 !important;
  color: #121212 !important;
  border-color: #f39c12 !important;
  transform: translateX(3px);
}

.btn-topo:hover {
  background: #f39c12 !important;
  color: #121212 !important;
}

/* Modais */
.modal-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
}

#modal-galeria {
  z-index: 999;
}

#modal-imagem-ampliada {
  z-index: 1001;
  flex-direction: column;
}

.caixa-galeria-rolagem {
  background: #181818;
  border: 1px solid #f39c12;
  padding: 24px;
  border-radius: 10px;
  max-width: 920px;
  width: 95%;
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  text-align: center;
  box-sizing: border-box;
}

.grade-galeria-infinita {
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  gap: 12px !important;
  width: 100% !important;
  overflow-y: auto !important;
  padding-right: 4px !important;
  margin-bottom: 20px !important;
  flex: 1 1 auto !important;
  min-height: 120px !important;
  scrollbar-width: thin;
  scrollbar-color: #f39c12 #121212;
}

.card-foto-galeria {
  background: #222 !important;
  width: 100% !important;
  height: 135px !important;
  border-radius: 6px !important;
  overflow: hidden !important;
  border: 1px solid #444 !important;
  position: relative !important;
  cursor: zoom-in !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  box-sizing: border-box !important;
  padding: 0 !important;
  margin: 0 !important;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.card-foto-galeria:hover {
  border-color: #f39c12 !important;
  transform: scale(1.02);
}

.card-foto-galeria img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}

.legenda-foto-galeria {
  position: absolute !important;
  bottom: 0 !important;
  left: 0 !important;
  right: 0 !important;
  background: rgba(0, 0, 0, 0.8) !important;
  color: #fff !important;
  font-size: 0.78rem !important;
  padding: 5px 6px !important;
  text-align: center !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}

.btn-fechar-modal {
  background: #c0392b;
  color: #fff;
  border: none;
  border-radius: 6px;
  min-width: 150px;
  padding: 10px 24px;
  cursor: pointer;
  font-weight: bold;
}

@media (max-width: 980px) {
  .grid-principal {
    grid-template-columns: 1fr !important;
    gap: 20px;
  }
  .topo-container {
    flex-direction: column;
    gap: 15px;
  }
  .espaco-topo-dir {
    display: none;
  }
  .bloco-servicos { order: 1; }
  .bloco-lateral { order: 2; }
  .bloco-horario { order: 3; }
}

@media (max-width: 720px) {
  .grade-galeria-infinita {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}
