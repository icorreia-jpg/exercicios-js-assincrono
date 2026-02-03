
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

// 4. Teste com .then() e .catch()

processarUsuario('João Pedro')
  .then((mensagem) => {
    console.log('✅', mensagem);
  })
  .catch((erro) => {
    console.log('Usuário não encontrado', erro);
  });

// Usuário inválido
processarUsuario('')
  .then((mensagem) => {
    console.log('✅', mensagem);
  })
  .catch((erro) => {
    console.log('Usuário não encontrado', erro);
  });