// ==================== CONFIGURAÇÃO DO SISTEMA ====================
(function() {
  // Estado da aplicação
  let currentRole = "member";
  const SECRET_CODE = "1094556";
  const DEFAULT_USERNAME = "Visitante";
  
  // Configuração do EmailJS
  const EMAILJS_PUBLIC_KEY = "PtPwx3swWNpVytP_b";
  const EMAILJS_SERVICE_ID = "server_antutu1";
  const EMAILJS_TEMPLATE_ID = "template_xghwz2w";

  // Inicializar EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  // Elementos DOM
  const displayUsername = document.getElementById('displayUsername');
  const cargoDisplay = document.getElementById('cargoDisplay');
  const prefeitoIndicator = document.getElementById('prefeitoIndicator');
  const toggleSecretBtn = document.getElementById('toggleSecretBtn');
  const secretCodeBox = document.getElementById('secretCodeBox');
  const secretCodeInput = document.getElementById('secretCodeInput');
  const submitSecretBtn = document.getElementById('submitSecretBtn');
  const cancelSecretBtn = document.getElementById('cancelSecretBtn');
  const navTabs = document.getElementById('navTabs');
  const tabContent = document.getElementById('tabContent');

  // Inicialização
  displayUsername.textContent = DEFAULT_USERNAME;
  updateCargoUI();
  renderNavigationTabs();
  switchTab('inicio');

  function updateCargoUI() {
    if (currentRole === 'prefeito') {
      cargoDisplay.textContent = 'PREFEITO';
      cargoDisplay.classList.add('prefeito-tag');
      prefeitoIndicator.classList.remove('hidden');
    } else {
      cargoDisplay.textContent = 'MEMBRO';
      cargoDisplay.classList.remove('prefeito-tag');
      prefeitoIndicator.classList.add('hidden');
    }
  }

  // ==================== NAVEGAÇÃO ====================
  function renderNavigationTabs() {
    let baseTabs = `
      <button class="tab-btn active" data-tab="inicio"><i class="fas fa-home"></i> Início</button>
      <button class="tab-btn" data-tab="reclamacoes"><i class="fas fa-exclamation-triangle"></i> Reclamações</button>
      <button class="tab-btn" data-tab="sugestoes"><i class="fas fa-lightbulb"></i> Sugestões</button>
      <button class="tab-btn" data-tab="avaliacoes"><i class="fas fa-star"></i> Avaliações</button>
    `;
    
    if (currentRole === 'prefeito') {
      baseTabs += `
        <button class="tab-btn" data-tab="painelAdmin"><i class="fas fa-cogs"></i> Painel Admin</button>
        <button class="tab-btn" data-tab="gerenciarReclamacoes"><i class="fas fa-gavel"></i> Gerenciar Reclamações</button>
        <button class="tab-btn" data-tab="criarRegras"><i class="fas fa-scroll"></i> Criar Regras</button>
        <button class="tab-btn" data-tab="controleGeral"><i class="fas fa-chart-pie"></i> Controle Geral</button>
      `;
    }
    
    navTabs.innerHTML = baseTabs;
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        switchTab(this.dataset.tab);
      });
    });
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(b => b.dataset.tab === tabId);
    if (activeBtn) activeBtn.classList.add('active');
    renderTabContent(tabId);
  }

  // ==================== CONTEÚDO DAS ABAS ====================
  function renderTabContent(tab) {
    let html = '';
    
    switch (tab) {
      case 'inicio':
        html = `
          <h2><i class="fas fa-home"></i> Bem-vindo ao Servidor Antutu</h2>
          <p style="margin-top:1rem;">Servidor profissional, sem dados falsos.</p>
          <div style="margin-top:1.5rem; background:#1c2a1e; padding:1rem; border-radius:1.2rem;">
            <i class="fas fa-shield-alt"></i> <strong>Cargo atual:</strong> ${currentRole === 'prefeito' ? '👑 PREFEITO' : '👤 MEMBRO'}
          </div>
        `;
        break;
        
      case 'reclamacoes':
        html = `
          <h2><i class="fas fa-exclamation-triangle"></i> Enviar Reclamação</h2>
          <p style="margin-bottom:1rem; color:#7aa37a;">📧 Será enviado para: luizgustavosaes12@gmail.com.br</p>
          <div class="form-grid">
            <input type="text" id="reclNome" placeholder="Seu nome de jogador">
            <input type="text" id="reclMotivo" placeholder="Motivo da reclamação">
            <textarea id="reclDescricao" rows="4" placeholder="Descreva detalhadamente o ocorrido..."></textarea>
            <button class="btn-primary" id="sendReclamacaoBtn">
              <i class="fas fa-paper-plane"></i> Enviar Reclamação
            </button>
            <div id="reclFeedback" class="feedback-message"></div>
          </div>
        `;
        break;
        
      case 'sugestoes':
        html = `
          <h2><i class="fas fa-lightbulb"></i> Sugestões</h2>
          <p>Envie suas sugestões para melhorar o servidor.</p>
          <textarea style="width:100%; margin:1rem 0; background:#1b231f; border:1px solid #334436; border-radius:1rem; padding:1rem; color:#e3eae3;" rows="3" placeholder="Sua sugestão..."></textarea>
          <button class="btn-primary" onclick="alert('Sugestão registrada!')">
            <i class="fas fa-paper-plane"></i> Enviar Sugestão
          </button>
        `;
        break;
        
      case 'avaliacoes':
        html = `
          <h2><i class="fas fa-star"></i> Avaliações</h2>
          <p>Clique nas estrelas para avaliar:</p>
          <div id="starRating" style="font-size:2rem; color:#7aa37a; margin:1rem 0; cursor:pointer;">
            <i class="far fa-star" data-star="1"></i>
            <i class="far fa-star" data-star="2"></i>
            <i class="far fa-star" data-star="3"></i>
            <i class="far fa-star" data-star="4"></i>
            <i class="far fa-star" data-star="5"></i>
          </div>
          <p id="ratingText"></p>
        `;
        break;
        
      case 'painelAdmin':
        html = `<h2><i class="fas fa-crown"></i> Painel Administrativo</h2><p>Acesso total do prefeito.</p>`;
        break;
        
      case 'gerenciarReclamacoes':
        html = `<h2><i class="fas fa-gavel"></i> Gerenciar Reclamações</h2><p>Todas as reclamações são enviadas para seu email.</p>`;
        break;
        
      case 'criarRegras':
        html = `
          <h2><i class="fas fa-scroll"></i> Regras do Servidor</h2>
          <ul class="rules-list" id="rulesList"></ul>
          <div style="display:flex; gap:0.5rem; margin-top:1rem;">
            <input type="text" id="newRuleInput" placeholder="Nova regra" style="flex:1;">
            <button class="btn-primary" id="addRuleBtn"><i class="fas fa-plus"></i> Adicionar</button>
          </div>
        `;
        break;
        
      case 'controleGeral':
        html = `<h2><i class="fas fa-chart-pie"></i> Controle Geral</h2><p>Acesso total ao sistema.</p>`;
        break;
        
      default:
        html = `<p>Selecione uma aba.</p>`;
    }
    
    tabContent.innerHTML = html;
    attachTabEvents(tab);
  }

  function attachTabEvents(tab) {
    if (tab === 'reclamacoes') {
      document.getElementById('sendReclamacaoBtn')?.addEventListener('click', sendReclamacao);
    }
    
    if (tab === 'criarRegras') {
      loadRules();
      document.getElementById('addRuleBtn')?.addEventListener('click', addRule);
    }
    
    if (tab === 'avaliacoes') {
      document.querySelectorAll('#starRating i').forEach(star => {
        star.addEventListener('click', function() {
          const rating = this.dataset.star;
          document.querySelectorAll('#starRating i').forEach(s => {
            s.className = s.dataset.star <= rating ? 'fas fa-star' : 'far fa-star';
          });
          document.getElementById('ratingText').textContent = `Você avaliou com ${rating} estrela(s)!`;
        });
      });
    }
  }

  // ==================== ENVIAR RECLAMAÇÃO POR EMAIL ====================
  async function sendReclamacao() {
    const nome = document.getElementById('reclNome').value.trim();
    const motivo = document.getElementById('reclMotivo').value.trim();
    const descricao = document.getElementById('reclDescricao').value.trim();
    const feedback = document.getElementById('reclFeedback');
    
    if (!nome || !motivo || !descricao) {
      feedback.innerHTML = '❌ Preencha todos os campos.';
      feedback.style.color = '#e57878';
      return;
    }

    feedback.innerHTML = '⏳ Enviando...';
    feedback.style.color = '#b5d3b5';

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: nome,
        motivo: motivo,
        descricao: descricao,
        to_email: "luizgustavosaes12@gmail.com.br"
      });
      
      feedback.innerHTML = '✅ Reclamação enviada com sucesso!';
      feedback.style.color = '#9bcc9b';
      
      document.getElementById('reclNome').value = '';
      document.getElementById('reclMotivo').value = '';
      document.getElementById('reclDescricao').value = '';
      
    } catch (error) {
      feedback.innerHTML = '❌ Erro ao enviar. Tente novamente.';
      feedback.style.color = '#e57878';
      console.error(error);
    }
  }

  // ==================== REGRAS ====================
  function getRules() {
    return JSON.parse(localStorage.getItem('antutu_rules') || '[]');
  }

  function saveRules(rules) {
    localStorage.setItem('antutu_rules', JSON.stringify(rules));
  }

  function loadRules() {
    const list = document.getElementById('rulesList');
    if (!list) return;
    
    const rules = getRules();
    list.innerHTML = rules.map((rule, index) => `
      <li class="rule-item">
        <span>${rule}</span>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn-outline edit-rule" data-index="${index}" style="padding:0.2rem 0.6rem;">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-outline delete-rule" data-index="${index}" style="padding:0.2rem 0.6rem; color:#e57878;">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </li>
    `).join('');
    
    document.querySelectorAll('.delete-rule').forEach(btn => {
      btn.addEventListener('click', function() {
        const rules = getRules();
        rules.splice(this.dataset.index, 1);
        saveRules(rules);
        loadRules();
      });
    });
    
    document.querySelectorAll('.edit-rule').forEach(btn => {
      btn.addEventListener('click', function() {
        const rules = getRules();
        const newRule = prompt('Editar regra:', rules[this.dataset.index]);
        if (newRule?.trim()) {
          rules[this.dataset.index] = newRule.trim();
          saveRules(rules);
          loadRules();
        }
      });
    });
  }

  function addRule() {
    const input = document.getElementById('newRuleInput');
    if (!input.value.trim()) return;
    const rules = getRules();
    rules.push(input.value.trim());
    saveRules(rules);
    input.value = '';
    loadRules();
  }

  // ==================== VIRAR PREFEITO ====================
  toggleSecretBtn.addEventListener('click', () => {
    secretCodeBox.classList.toggle('hidden');
    secretCodeInput.value = '';
    if (!secretCodeBox.classList.contains('hidden')) secretCodeInput.focus();
  });

  cancelSecretBtn.addEventListener('click', () => {
    secretCodeBox.classList.add('hidden');
  });

  submitSecretBtn.addEventListener('click', () => {
    if (secretCodeInput.value.trim() === SECRET_CODE) {
      currentRole = 'prefeito';
      updateCargoUI();
      renderNavigationTabs();
      switchTab('inicio');
      secretCodeBox.classList.add('hidden');
    } else {
      alert('Código secreto incorreto.');
    }
  });

  secretCodeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitSecretBtn.click();
  });

  console.log('🚀 Servidor Antutu pronto!');
})();