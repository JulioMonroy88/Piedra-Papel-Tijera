let puntajeJugador = 0;
let puntajePc = 0;

let rondas = 0;
let totalRondas = 0;

document.getElementById('btnComenzar').addEventListener('click', () => {
  totalRondas = parseInt(document.getElementById('rondas').value);
  rondas = 0;
  puntajeJugador = 0;
  puntajePc = 0;

  document.getElementById('nj1').innerText =
  document.getElementById('j1').value;

  document.getElementById('puntaje1').innerText = 0;
  document.getElementById('puntaje2').innerText = 0;

  document.getElementById('resultado').style.display = "none";

  // activar botones
  document.getElementById('btn1').disabled = false;
  document.getElementById('btn2').disabled = false;
  document.getElementById('btn3').disabled = false;

});

function elegir(jugador){

  const imgJugador = document.getElementById("img1");
  const imgPc = document.getElementById("img2");

  if(jugador == 1){
    imgJugador.src = "imagenes/1.jpeg";
  }

  if(jugador == 2){
    imgJugador.src = "imagenes/2.jpeg";
  }

  if(jugador == 3){
    imgJugador.src = "imagenes/3.jpeg";
  }

  // ELECCION PC
  let pc = Math.floor(Math.random() * 3) + 1;

  // IMAGEN PC
  if(pc == 1){
    imgPc.src = "imagenes/1.jpeg";
  }

  if(pc == 2){
    imgPc.src = "imagenes/2.jpeg";
  }

  if(pc == 3){
    imgPc.src = "imagenes/3.jpeg";
  }

  // CALCULAR RESULTADO
  let puntos = calcularPuntaje(jugador, pc);

  // SUMAR PUNTOS
  if(puntos == 10){
    puntajeJugador += 10;
  }

  else if(puntos == 0){
    puntajePc += 10;
  }

  else{
    puntajeJugador += 5;
    puntajePc += 5;
  }

  // ACTUALIZAR PUNTAJES
  document.getElementById('puntaje1').innerText =
  puntajeJugador;

  document.getElementById('puntaje2').innerText =
  puntajePc;

  // CONTAR RONDAS
  rondas++;

  // VERIFICAR SI TERMINO EL JUEGO
  if(rondas >= totalRondas){

    let ganadorFinal = "";

    if(puntajeJugador > puntajePc){
      ganadorFinal = document.getElementById('j1').value;
    }

    else if(puntajePc > puntajeJugador){
      ganadorFinal = "PC";
    }

    else{
      ganadorFinal = "Empate";
    }

    // MOSTRAR GANADOR FINAL
    document.getElementById('ganador').innerText =
    ganadorFinal;

    document.getElementById('resultado').style.display =
    "block";

    // DESACTIVAR BOTONES
    document.getElementById('btn1').disabled = true;
    document.getElementById('btn2').disabled = true;
    document.getElementById('btn3').disabled = true;

  }

}

// FUNCION PARA CALCULAR GANADOR
function calcularPuntaje(jugador, pc){

  // EMPATE
  if(jugador == pc){
    return 5;
  }

  // GANA JUGADOR
  else if(
    (jugador == 1 && pc == 3) ||
    (jugador == 2 && pc == 1) ||
    (jugador == 3 && pc == 2)
  ){
    return 10;
  }

  // GANA PC
  else{
    return 0;
  }

}

// BOTON SI
document.getElementById('btnSi').addEventListener('click', () => {

  // LIMPIAR FORMULARIO
  document.getElementById('j1').value = "";
  document.getElementById('rondas').value = "";

  // LIMPIAR NOMBRES
  document.getElementById('nj1').innerText = "";

  // LIMPIAR PUNTAJES
  puntajeJugador = 0;
  puntajePc = 0;

  document.getElementById('puntaje1').innerText = 0;
  document.getElementById('puntaje2').innerText = 0;

  // LIMPIAR IMAGENES
  document.getElementById('img1').src =
  "imagenes/juego.jpeg";

  document.getElementById('img2').src =
  "imagenes/juego.jpeg";

  // resultado oculto
  document.getElementById('resultado').style.display =
  "none";

  // btn desactivados
  document.getElementById('btn1').disabled = true;
  document.getElementById('btn2').disabled = true;
  document.getElementById('btn3').disabled = true;

});

// btn no
document.getElementById('btnNo').addEventListener('click', () => {

  alert("Juego terminado");

}); 