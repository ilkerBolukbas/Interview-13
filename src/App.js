import React, { useEffect, useState } from "react";

function App() {
  return <CustomProgram />;
}

const half = (number) => number / 2;
const double = (number) => number * 2;
const increment = (number) => number + 1;
const decrement = (number) => number - 1;

const CustomProgram = () => {
  // KODUNUZU BURAYA EKLEYİN
  const [program, setProgram] = useState([]); // işlem dizisi
  const [startValue, setStartValue] = useState(""); // başlangıç değeri
  const [result, setResult] = useState(null); // hesaplama sonucu

  // Buton tıklanınca program dizisine işlem ekle
  const addOperation = (operation) => {
    setProgram([...program, operation]);
  };

  // Form submit edildiğinde işlemleri sırayla uygula
  const handleSubmit = (e) => {
    e.preventDefault();
    if (startValue === "") return;

    let value = Number(startValue);
    program.forEach((op) => {
      if (op === "half") value = half(value);
      if (op === "double") value = double(value);
      if (op === "increment") value = increment(value);
      if (op === "decrement") value = decrement(value);
    });

    setResult(value);
    setStartValue(""); // başlangıç değerini temizle
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Hesaplama Programı</h2>

      {/* İşlem butonları */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => addOperation("half")}> Yarım</button><br/>
        <button onClick={() => addOperation("double")}>  İki Katı</button><br/>
        <button onClick={() => addOperation("increment")}> Arttır</button><br/>
        <button onClick={() => addOperation("decrement")}> Azalt</button><br/>
      </div>

      {/* Kullanıcının program dizisi */}
      <h3>Programınız:</h3>
      <ul>
        {program.map((op, index) => (
          <li key={index}>{op}</li>
        ))}
      </ul>

      {/* Başlangıç değeri formu */}
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={startValue}
          onChange={(e) => setStartValue(e.target.value)}
          placeholder="Başlangıç değeri"
        />
        <button type="submit">Çalıştır</button>
      </form>

      {/* Sonuç */}
      {result !== null && (
        <div style={{ marginTop: "20px" }}>
          <h3>Sonuç: {result}</h3>
        </div>
      )}
    </div>
  );
};


export default App;
