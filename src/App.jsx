import imagemDev from "../src/assets/pessoa.png"
import iconeGithub from "../src/assets/github.png"
import iconeLinkedin from "../src/assets/linkdin.png"

function App() {
  

  return (
    <main>
      <section>
        <p>
          Olá! Seja bem-vindo(a) ao meu portfólio.
        </p>

        <p>
          Meu nome é <span>Fulano</span> e eu sou um desenvolvedor web
        </p>

        <div id="redes-sociais">
          <a href="#">
            <img src={iconeGithub} alt="" />
          </a>
          <a href="#">
            <img src={iconeLinkedin} alt="" />
          </a>
        </div>

        <a href="#sobreMim">
          <button>Conheça mais sobre mim</button>
        </a>
      </section>

      <section>
        <img id="imagemDev" src={imagemDev} />
      </section>
    </main>
  )
}

export default App
