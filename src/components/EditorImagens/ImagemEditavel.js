import React, { useState, useRef, useEffect } from "react";
import "../EditorImagens/ImagemEditavel.css";

export function ImagemEditavel({
  estaEditando,
  imagemPadrao,
  textoAlternativo,
  classe = "",
  aoAlterar,
}) {
  const [src, setSrc] = useState(imagemPadrao);
  const [estaComMouse, setEstaComMouse] = useState(false);
  const inputArquivoRef = useRef(null);

  useEffect(() => {
    setSrc(imagemPadrao);
  }, [imagemPadrao]);

  const aoMudarArquivo = (e) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;

    const leitor = new FileReader();
    leitor.onloadend = () => {
      const resultado = leitor.result;
      setSrc(resultado);
      if (aoAlterar) aoAlterar(resultado);
    };
    leitor.readAsDataURL(arquivo);
  };

  const aoClicar = () => {
    if (estaEditando && inputArquivoRef.current) {
      inputArquivoRef.current.click();
    }
  };

  return (
    <div
      className={`imagem-editavel ${estaEditando ? "editavel" : ""} ${classe}`}
      onMouseEnter={() => setEstaComMouse(true)}
      onMouseLeave={() => setEstaComMouse(false)}
      onClick={aoClicar}
    >
      <img
        src={src || "/placeholder.svg"}
        alt={textoAlternativo}
        className={`imagem ${estaEditando && estaComMouse ? "com-hover" : ""}`}
      />

      {estaEditando && estaComMouse && (
        <div className="sobreposicao">
          <div className="icone-upload">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L12 14M12 2L6 8M12 2L18 8M4 20H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      )}

      <input
        ref={inputArquivoRef}
        type="file"
        accept="image/*"
        onChange={aoMudarArquivo}
        className="input-arquivo"
      />
    </div>
  );
}
