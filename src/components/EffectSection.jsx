import useInput from "../hooks/useInput";
import Button from "./Button/Button";
import Modal from "./Modal/Modal";
import { useState, useEffect, useCallback } from "react";

export default function EffectSection() {
  const input = useInput();
  const [modal, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const result = await fetch("https://jsonplaceholder.typicode.com/users");

    const users = await result.json();
    setUsers(users);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <section>
      <h3>Эффекты</h3>

      <Button text="Открыть информацию" onClick={() => setOpen(true)} />
      <Modal open={modal}>
        <h3>Hello from Modal</h3>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam
          suscipit voluptates nam temporibus rerum similique minima expedita
          fugiat sequi, consectetur dolor, porro minus incidunt iure soluta illo
          beatae atque repudiandae.
        </p>
        <Button text="Закрыть" onClick={() => setOpen(false)} />
      </Modal>

      <p style={{ border: "2px solid green", borderRadius: "10px" }}>
        Данные с сервера
      </p>
      <div className="serv-resp">
        {loading && <p>Loading...</p>}
        {!loading && (
          <>
            <input
              style={{ marginTop: "1rem", width: "70%" }}
              type="text"
              className="control"
              placeholder="Введите данные для поиска"
              {...input} // value={input.value} onChange={input.onChange} или так
            />
            <ol className="list">
              {users
                .filter((user) =>
                  user.name.toLowerCase().includes(input.value.toLowerCase())
                )
                .map((item) => (
                  <li key={item.id}>{item.name}</li>
                ))}
            </ol>
          </>
        )}
      </div>
    </section>
  );
}
