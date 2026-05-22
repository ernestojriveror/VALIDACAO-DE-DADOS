let btnCadastrarAluno = document.getElementById("cadastrarAluno");
btnCadastrarAluno.addEventListener("click", () => {
  let codigo = document.getElementById("codigo").value;
  let nome = document.getElementById("nomeAluno").value;
  let aluno = new Aluno(codigo, nome);
  exibirDados(aluno);
});

function exibirDados(aluno) {
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `
    <h3>Aluno Cadastrado:</h3>
    <p>Codigo: ${aluno.codigo}</p>
    <p>Nome: ${aluno.nome}</p>
    <p>Resultado: ${aluno.cadastrar()}</p>`;
}
