const config = {

type: Phaser.AUTO,
width: 360,
height: 640,
parent: "juego",
backgroundColor: "#7c0044",
scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
},

scene: {

create: crear

}

};

const game = new Phaser.Game(config)

let boton;
let contador = 0;
let textoContador;
let textoEstado;

let colores = [
    0x9999ff, 
    0xff9999, 
    0x99ff99, 
    0xffff99, 
    0xff99ff, 


]

let indiceColor = 0;
let juegoTerminado = false;

function crear(){

boton = this.add.circle(150, 350, 100, colores[indiceColor]);

boton.setInteractive();

this.add.text(150, 140, "Haz clic", {
    fontSize: "20px",
    color: "#81f1b0"
}); 

textoContador = this.add.text(140, 50, "Clics: 0", {
    fontSize: "24px",
    color: "#60c5e4"
});

textoEstado = this.add.text(110, 90, "jugando...", {
    fontSize: "24px",
    color: "#955dfd"
})

boton.on("pointerdown", cambiarColor);

}



function cambiarColor(){

if(juegoTerminado === true) return;



contador ++;

textoContador.setText("Clics: " + contador);

indiceColor ++;

boton.fillColor >= colores[indiceColor]

if(indiceColor >= colores.length){

textoEstado.setText("¡Ganaste!");

boton.disableInteractive();

juegoTerminado = true;


return;

}

boton.fillColor = colores[indiceColor]; 
}

