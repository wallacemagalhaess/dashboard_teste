// Toggle the visibility of a dropdown menu
const toggleDropdown = (dropdown, menu, isOpen) => {
  dropdown.classList.toggle("open", isOpen);
  menu.style.height = isOpen ? `${menu.scrollHeight}px` : 0;
};

// Close all open dropdowns
const closeAllDropdowns = () => {
  document.querySelectorAll(".dropdown-container.open").forEach((openDropdown) => {
    toggleDropdown(openDropdown, openDropdown.querySelector(".dropdown-menu"), false);
  });
};

// Attach click event to all dropdown toggles
document.querySelectorAll(".dropdown-toggle").forEach((dropdownToggle) => {
  dropdownToggle.addEventListener("click", (e) => {
    e.preventDefault();

    const dropdown = dropdownToggle.closest(".dropdown-container");
    const menu = dropdown.querySelector(".dropdown-menu");
    const isOpen = dropdown.classList.contains("open");

    closeAllDropdowns(); // Close all open dropdowns
    toggleDropdown(dropdown, menu, !isOpen); // Toggle current dropdown visibility
  });
});

// Attach click event to sidebar toggle buttons
document.querySelectorAll(".sidebar-toggler, .sidebar-menu-button").forEach((button) => {
  button.addEventListener("click", () => {
    closeAllDropdowns(); // Close all open dropdowns
    document.querySelector(".sidebar").classList.toggle("collapsed"); // Toggle collapsed class on sidebar

    // Fixar o menu e mudar a cor do button
    button.classList.toggle('active');
  });
});

// Load PBI (se você quiser manter)
function carregarRelatorio(url) {
  document.getElementById('relatorio').src = url;
}

// Função que carrega o iframe do dashboard no main-content
function loadDashboardIframe(params) {
  // closeAllDropdowns(); // Close all open dropdowns

  if (window.innerWidth <= 1024) document.querySelector(".sidebar").classList.toggle("collapsed");
  // document.querySelector(".sidebar").classList.toggle("collapsed");
  
  const mainContent = document.querySelector('.main-content');
  mainContent.innerHTML = `
    <iframe src="${links_desktop[params]}" width="100%" height="100%" frameborder="0" allowfullscreen="true"></iframe>
  `;
}

function startApp() {
  window.location.href = "/app.html";
  // window.location.href = 'app.html';
  // window.open('app.html', '_blank');
}

// Função para sair do sistema
function signOut(){
  // Fecha a aba atual (só vai funcionar se esta foi aberta por script)
  loadDashboardIframe("sair");
  // Esconder o rodapé
  document.querySelector('.footer-main').style.display = "none";
  // Ajusta a altura do iframe para 100svh
  document.querySelector('.main-content > iframe').style.minHeight = "100svh";
  // Limpando o cache
  localStorage.clear() // nome da chave onde os dados do Power BI estão armazenados no chrome.
  
  setTimeout(() => {
      window.close() 
      // window.open('index.html');

      // Se window.close() não funcionar, redireciona para uma página neutra
      setTimeout(() => {
        window.location.href = 'about:blank';
      }, 0)
    },2000
  ); 
}

// Função para enviar e-mail
function loadFormIframe(){
  // if (window.innerWidth <= 1024) document.querySelector(".sidebar").classList.toggle("collapsed");
  document.querySelector(".sidebar").classList.toggle("collapsed");
  
  const mainContent = document.querySelector('.main-content');
  mainContent.innerHTML = `
    <iframe src="form.html" width="100%" height="100%" frameborder="0" allowfullscreen="true"></iframe>
  `;
}

// Parte do código que exibe a mensagem de redirecionamento estilizada
const modal = document.getElementById('accessModal');
const modalButton = document.getElementById('modalButton');
const closeButton = document.querySelector('.close-button');
const countdownSpan = document.getElementById('countdown');

let countdown = 3; // Tempo de redirecionamento para acesso direto
let redirectTimeout; // Variável para armazenar o ID do setTimeout

// Função para iniciar o contador e redirecionar
function startCountdown() {
  countdownSpan.textContent = countdown;
  redirectTimeout = setTimeout(() => {
    if (countdown > 0) {
      countdown--;
      countdownSpan.textContent = countdown;
      startCountdown(); // Chama recursivamente para continuar o contador
    } else {
      window.location.href = "index.html";
    }
  }, 1000); // Atualiza a cada 1 segundo
}

// Função para mostrar o modal
function showModal() {
  modal.style.display = 'flex'; // Usamos flexbox para centralizar
  startCountdown(); // Inicia o contador quando o modal é mostrado
}

// Função para esconder o modal
function hideModal() {
  modal.style.display = 'none';
  clearTimeout(redirectTimeout); // Limpa o redirecionamento automático se o usuário clicar
}

// Lógica de verificação de acesso (a mesma que você já tinha)
// Isso deve ser a ÚLTIMA coisa a ser executada no script principal,
// depois que todas as funções e listeners foram definidos.
if (document.referrer === "") {
  showModal(); // Mostra o modal se o acesso for direto
}

// Função para corrigir o campo telefone no formulario de contato
document.addEventListener('DOMContentLoaded', function () {
  const telInput = document.getElementById('tel');

  telInput.addEventListener('beforeinput', function (e) {
      const input = telInput;
      const raw = input.value;
      const digits = raw.replace(/\D/g, '');

      const isInsert = e.inputType.startsWith('insert');
      const selectionLength = input.selectionEnd - input.selectionStart;

      // impedir que digitos sejam digitados além do limite
      if (isInsert && digits.length >= 11 && selectionLength === 0) {
      e.preventDefault();
      }
  });

  telInput.addEventListener('input', function (e) {
      const input = e.target;
      const rawValue = input.value;
      const start = input.selectionStart;

      // Remove não dígitos
      let digits = rawValue.replace(/\D/g, '');
      if (digits.length > 11) digits = digits.slice(0, 11);

      // Quantos dígitos antes do cursor atual
      const digitsBeforeCursor = rawValue.slice(0, start).replace(/\D/g, '').length;

      // máscara
      let formatted = '';
      if (digits.length <= 2) {
      formatted = `(${digits}`;
      } else if (digits.length <= 6) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else if (digits.length <= 10) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
      } else {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
      }

      // Atualiza o valor formatado
      input.value = formatted;

      // Reposiciona o cursor
      let newCursorPos = 0;
      let digitCount = 0;
      for (let i = 0; i < formatted.length; i++) {
      if (/\d/.test(formatted[i])) {
          digitCount++;
      }
      if (digitCount >= digitsBeforeCursor) {
          newCursorPos = i + 1;
          break;
      }
      }

      input.setSelectionRange(newCursorPos, newCursorPos);
  });
});

// Carregar dashboard Início automaticamente quando a página estiver pronta
window.addEventListener('DOMContentLoaded', () => {
  loadDashboardIframe("capa");
});