const menuBtn = document.getElementById('menuBtn');
const menuOpcoes = document.getElementById('menuOpcoes');

menuBtn.addEventListener('click', () => {
  // Alterna entre mostrar e esconder o menu
  menuOpcoes.style.display = 
    menuOpcoes.style.display === 'block' ? 'none' : 'block';
});

// Fecha o menu se clicar fora dele
window.addEventListener('click', (event) => {
  if (!event.target.matches('#menuBtn')) {
    menuOpcoes.style.display = 'none';
  }
});
