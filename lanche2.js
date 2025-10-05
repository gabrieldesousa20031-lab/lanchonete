// Menu mobile
document.querySelector('.mobile-menu').addEventListener('click', function() {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Filtro do cardápio
document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', function() {
    // Remove a classe active de todos os botões
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Adiciona a classe active ao botão clicado
    this.classList.add('active');
    
    const filter = this.getAttribute('data-filter');
    
    // Filtra os itens do cardápio
    document.querySelectorAll('.lanche').forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = 'block';
        // Animação de fade in
        item.style.opacity = '0';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transition = 'opacity 0.3s ease';
        }, 50);
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Formulário de contato CORRIGIDO
document.getElementById('contatoForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const form = this;
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;
  
  // Simula o envio do formulário
  button.innerHTML = '<div class="loading"></div> Enviando...';
  button.disabled = true;
  
  setTimeout(() => {
    // Remove mensagens anteriores - CORREÇÃO AQUI
    const existingMessage = form.parentNode.querySelector('.message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Cria mensagem de sucesso
    const successMessage = document.createElement('div');
    successMessage.className = 'message success';
    successMessage.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    
    // CORREÇÃO: Adiciona a mensagem antes do formulário, não dentro dele
    form.parentNode.insertBefore(successMessage, form);
    
    // Reseta o formulário
    form.reset();
    
    // Restaura o botão
    button.textContent = originalText;
    button.disabled = false;
    
    // Remove a mensagem após 5 segundos
    setTimeout(() => {
      successMessage.remove();
    }, 5000);
  }, 2000);
});

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Fecha o menu mobile se estiver aberto
      document.querySelector('.nav-links').classList.remove('active');
      
      // Scroll suave
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Animação de contador para as estatísticas
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

// Observador de interseção para animar estatísticas quando visíveis
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        if (!isNaN(target)) {
          animateCounter(stat, target);
        }
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// Observa a seção sobre
const sobreSection = document.getElementById('sobre');
if (sobreSection) {
  observer.observe(sobreSection);
}

// Efeito de parallax no header
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const header = document.querySelector('header');
  if (header) {
    header.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Adiciona classe active ao menu conforme scroll
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - 100)) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Previne que imagens sejam arrastadas
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });
});

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
  console.log('Lanchonete Delícia - Site carregado com sucesso!');
  
  // Adiciona classe loaded ao body para possíveis animações de entrada
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});