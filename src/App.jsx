import { useState, useEffect } from "react";
import axios from "axios";
import Users from "./Users";
import Things from "./Things";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [things, setThings] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await axios.get("/api/users");
      setUsers(data);
    };
    fetchUsers();
  }, []);
  useEffect(() => {
    const fetchThings = async () => {
      const { data } = await axios.get("/api/things");
      setThings(data);
    };
    fetchThings();
  }, []);

  const addOwner = async (thing, user) => {
    const updatedThing = { ...thing, user_id: user.id };
    const { data } = await axios.put(`/api/things/${thing.id}`, updatedThing);
    setThings(
      things.map((mapThing) => {
        return mapThing.id === thing.id ? data : mapThing;
      })
    );
  };
  const removeOwner = async (thing) => {
    const updatedThing = { ...thing, user_id: null };
    const { data } = await axios.put(`/api/things/${thing.id}`, updatedThing);
    setThings(
      things.map((mapThing) => {
        return mapThing.id === thing.id ? data : mapThing;
      })
    );
  };

  return (
    <div>
      <h1>Things Tracker - {things.length}</h1>

      <hr />
      <Users users={users} things={things} />
      <hr />
      <Things
        things={things}
        users={users}
        addOwner={addOwner}
        removeOwner={removeOwner}
      />
    </div>
  );
}

export default App;
