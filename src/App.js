import { useState } from "react";
import "./App.css";
import { TextoEditavel } from "../src/components/EditorTexto/EditorTexto";
import { ImagemEditavel } from "../src/components/EditorImagens/ImagemEditavel";


function App() {
  const [estaEditando, setEstaEditando] = useState(false);
  const [imagemHero, setImagemHero] = useState("/images/hero.jpg");

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="bg-primary text-primary-foreground py-4 shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <TextoEditavel
            estaEditando={estaEditando}
            valorPadrao="Construindo a Dois"
            classe="text-2xl font-bold"
          />
          <nav className="flex gap-6 text-sm font-medium">
            {["Início", "Serviços", "Projetos", "Contato"].map((item) => (
              <TextoEditavel
                key={item}
                estaEditando={estaEditando}
                valorPadrao={item}
                classe="hover:text-accent transition-colors"
              />
            ))}
          </nav>
          <button
            onClick={() => setEstaEditando(!estaEditando)}
            className="bg-accent text-accent-foreground px-4 py-2 rounded-lg hover:bg-accent/90 transition"
          >
            {estaEditando ? "Salvar" : "Editar"}
          </button>
        </div>
      </header>

      <section className="relative h-[400px] flex items-center justify-center">
        <ImagemEditavel
          estaEditando={estaEditando}
          imagemPadrao={imagemHero}
          aoAlterar={setImagemHero}
          classe="absolute inset-0 object-cover w-full h-full rounded-none"
        />
        <div className="relative z-10 bg-black/50 text-white p-6 rounded-lg text-center">
          <TextoEditavel
            estaEditando={estaEditando}
            valorPadrao="Transformando espaços com propósito"
            classe="text-4xl font-bold"
          />
          <TextoEditavel
            estaEditando={estaEditando}
            valorPadrao="Projetos residenciais e comerciais feitos com alma e técnica."
            classe="block mt-3 text-lg text-gray-200"
            multiline
          />
        </div>
      </section>

      <main className="flex-1 container mx-auto px-4 py-12 text-center">
        <TextoEditavel
          estaEditando={estaEditando}
          valorPadrao="Bem-vindo à Construindo a Dois"
          classe="text-4xl font-bold text-primary"
        />
        <TextoEditavel
          estaEditando={estaEditando}
          valorPadrao="Transformamos ideias em ambientes funcionais, estéticos e cheios de personalidade."
          classe="block text-lg text-muted-foreground max-w-2xl mx-auto mt-4"
          multiline
        />
      </main>

      <footer className="bg-accent text-accent-foreground py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm">
          <TextoEditavel
            estaEditando={estaEditando}
            valorPadrao="© 2025 Construindo a Dois. Todos os direitos reservados."
            classe="opacity-80"
          />
        </div>
      </footer>
    </div>
  );
}

export default App;
