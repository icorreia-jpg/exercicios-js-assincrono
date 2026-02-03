function processarUsuario(nome) {
  console.log('Buscando usuário...');
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (nome && nome.trim() !== '') {
        resolve(`Usuário encontrado: ${nome}`);
      } else {
        reject('Usuário não encontrado');
      }
    }, 2000);
  });
}


async function buscarUsuario(nome) {
  
  try {
    console.log('Iniciando busca...');
    
    const resultado = await processarUsuario(nome);
    
    console.log('✅', resultado);
    
  } catch (erro) {
    console.log('Usuário inválido', erro);
  }
}

console.log('Usuário válido');
buscarUsuario('Igor Correia');

setTimeout(() => {
  console.log('Usuário inválido');
  buscarUsuario('');
}, 3000);