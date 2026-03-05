const config = {
  type: Phaser.AUTO,
  width: 360,
  height: 640,
  parent: "juego",
  backgroundColor: "#a00000",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: {
    create: crear
  }
}

const game = new Phaser.Game(config)

let boton
let contador = 0
let textoContador
let textoEstado

let colores = [
  0x0000ff,
  0xff0000,
  0x00ff00,
  0xffff00,
  0xff00ff
]

let indiceColor = 0
let juegoTerminado = false

function crear() {
  boton = this.add.ellipse(180, 400, 200, 100, colores[indiceColor])

  boton.setInteractive()

  this.add.text(133, 390, "Haz clic", {
    fontSize: "20px",
    color: "#000000"
  })

  textoContador = this.add.text(125, 300, "Clics: 0", {
    fontSize: "24px",
    color: "#000000"
  })

  textoEstado = this.add.text(110, 90, "", {
    fontSize: "24px",
    color: "#000000"
  })

  boton.on("pointerdown", cambiarColor, this)

  const titulo = this.add.text(180, 40, 'TAP ZONE', {
    fontFamily: 'Bungee',
    fontSize: '64px',
    color: '#ffff00',
    stroke: '#000000',
    strokeThickness: 8
}).setOrigin(0.5);

this.tweens.add({
    targets: titulo,
    y: titulo.y + 10,
    duration: 1000,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
});

}

function cambiarColor() {
  if (juegoTerminado) return

  this.tweens.add({
    targets: boton,
    scaleX: 1.2,
    scaleY: 1.2,
    duration: 100,
    yoyo: true
  })

  contador = contador + 1
  textoContador.setText("Clics: " + contador)

  indiceColor = indiceColor + 1

  if (indiceColor >= colores.length) {
    textoEstado.setText("¡Ganaste!")
    boton.disableInteractive()
    juegoTerminado = true
  } else {
    boton.fillColor = colores[indiceColor]
  }
}



