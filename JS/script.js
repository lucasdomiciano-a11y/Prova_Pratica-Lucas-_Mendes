const form = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');
const lista = document.getElementById('lista');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const tamanho = document.getElementById('tamanho').value;

  mensagem.textContent = `Cadastro realizado com sucesso, ${nome}!`;

  const item = document.createElement('li');
  item.textContent = `${nome} (${email}) - Tam: ${tamanho}`;
  lista.appendChild(item);

  form.reset();
});