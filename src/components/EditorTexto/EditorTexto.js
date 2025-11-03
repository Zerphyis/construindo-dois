import React, { useState, useRef, useEffect } from "react";
import "../EditorTexto/EdiotrTexto.css";

export function TextoEditavel({
  estaEditando,
  valorPadrao,
  classe = "",
  multiline = false,
  aoAlterar,
}) {
  const [valor, setValor] = useState(valorPadrao);
  const inputRef = useRef(null);

  useEffect(() => {
    setValor(valorPadrao);
  }, [valorPadrao]);

  useEffect(() => {
    if (estaEditando) inputRef.current?.focus();
  }, [estaEditando]);

  const aoMudar = (e) => {
    setValor(e.target.value);
    if (aoAlterar) aoAlterar(e.target.value);
  };

  if (!estaEditando) return <span className={classe}>{valor}</span>;

  const classesBase = `texto-editavel ${classe}`;

  const propriedadesComuns = {
    ref: inputRef,
    value: valor,
    onChange: aoMudar,
    className: classesBase,
  };

  return multiline ? (
    <textarea
      {...propriedadesComuns}
      className={`${classesBase} multiline`}
      rows={3}
    />
  ) : (
    <input {...propriedadesComuns} type="text" />
  );
}
