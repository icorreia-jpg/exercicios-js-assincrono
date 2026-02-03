let contador = 0;

const intervalo = setInterval(() => {
  contador++;
  console.log(`Contagem: ${contador}`);
  
  if (contador === 5) {
    clearInterval(intervalo);
    console.log('Contagem finalizada');
  }
}, 1000);


setTimeout(() => {
  console.log('Tempo esgotado!');
}, 3000);

