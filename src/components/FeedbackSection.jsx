import { useState, useRef } from "react";
import Button from "./Button/Button";

function StateVsRef() {
  const input = useRef("");
  const [show, setShow] = useState(false);
  function showValue(event) {
    if (event.key === "Enter") {
      setShow(true);
      console.log(input.current.value);
      console.log(input.current);
      console.log(input);
    }
  }
  // debugger - ключевое слово для отладки
  return (
    <div>
      <h3>input value {show && input.current.value} </h3>
      <input
        ref={input}
        type="text"
        onKeyDown={showValue}
        className="control"
      />
    </div>
  );
}
export default function FeedbackSection() {
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [reason, setReason] = useState("help");
  function handleSetName(event) {
    setName(event.target.value);
    setError(event.target.value.trim().length === 0);
  }
  function handleToogleError() {
    setError(!error);
  }
  return (
    <section>
      <h3>~~~~~~~~~Обратная связь~~~~~~~~~</h3>
      <Button text="Toogle Error" onClick={handleToogleError} />
      <form style={{ marginBottom: "1rem" }}>
        <label htmlFor="name">Ваше имя:</label>
        <input
          id="name"
          type="text"
          className="control"
          value={name}
          style={{
            border: error ? "1px solid red" : null,
          }}
          onChange={handleSetName}
        />
        <label htmlFor="re">Причина обращения:</label>
        <select
          id="reason"
          className="control"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        >
          <option value="Error">Ошибка</option>
          <option value="Help">Нужан помошь</option>
          <option value="Suggest">Предложение</option>
        </select>
        <Button text="Отправить" disabled={error} />
        <pre>
          Name: {name}
          <br />
          Reason: {reason}
        </pre>
      </form>
      <hr />
      <StateVsRef />
    </section>
  );
}
