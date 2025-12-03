const Users = ({ users, things }) => {
  //console.log(things);
  return (
    <div>
      <h2>Users list - {users.length}</h2>
      <ul>
        {users.map((user) => {
          const usersThings = things.filter((thing) => {
            return thing.user_id === user.id;
          });
          return (
            <li key={user.id}>
              {user.name} ({usersThings.length})
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Users;
