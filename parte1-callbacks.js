function processarUsuario(nome, callback){
    console.log('Buscando Usuário');
}

setTimeout(() => {
    callback(nome)
}, 2000);

processarUsuario('Maria Reginalva', (nomeUsuario) =>{
  console.log(`Usuário encontrado: ${nomeUsuario}`);
});

console.log('Processamento iniciado...');