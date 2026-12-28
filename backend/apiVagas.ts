async function buscarVagas() {
  const response = await fetch('[https://api.github.com/repos/backend-br/vagas/issues?state=open&per_page=15](https://api.github.com/repos/backend-br/vagas/issues?state=open&per_page=15)', {
    headers: { 'Content-Type': 'application/json' }
  });

  if (!response.ok) {
    throw new Error(`Erro: ${response.status}`);
  }

  const data = await response.json();
  console.log(data);
}

buscarVagas();   