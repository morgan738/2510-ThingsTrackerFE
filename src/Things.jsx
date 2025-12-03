const Things = ({ things, users, addOwner, removeOwner }) => {
  return (
    <div>
      <h2>Things list</h2>
      <ul>
        {things.map((thing) => {
          return (
            <li key={thing.id}>
              {thing.name}
              <ul>
                {users.map((user) => {
                  return (
                    <li className={thing.user_id === user.id ? "owner" : ""}>
                      {user.name}
                      {thing.user_id === user.id ? (
                        <button
                          onClick={() => {
                            removeOwner(thing);
                          }}
                        >
                          Remove owner
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            addOwner(thing, user);
                          }}
                        >
                          Add owner
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
              <hr />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Things;
