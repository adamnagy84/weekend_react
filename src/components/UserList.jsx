const UserList = (props) => {
  const users = props.users;
  return (
    <ul>
      {users.map((user, i) => (
        <li key={i}>{user.name.first + " " + user.name.last}</li>
      ))}
    </ul>
  );
};

export default UserList;
