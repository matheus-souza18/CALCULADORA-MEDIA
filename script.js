function calcularMedia() {
    const nome = document.getElementById('nome').value;
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);
    const nota3 = parseFloat(document.getElementById('nota3').value);
  
    if (!nome || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
      alert("Preencha tudo aí...");
      return;
    }
  
    const media = (nota1 + nota2 + nota3) / 3;
  
    document.getElementById('resultado').innerText =
      "Aluno: " + nome + " | Média: " + media.toFixed(1);
  }