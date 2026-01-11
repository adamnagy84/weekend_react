const RenderCard = (props) => {
  const user = props.user;
  return (
    <>
      <div>
        <h1>
          {user?.name.title + " " + user?.name.first + " " + user?.name.last}
        </h1>
        <img src={user?.picture.thumbnail} />
        <h2>{user?.email}</h2>
        <p>{user?.location.country}</p>
        <p>{user?.location.city}</p>
      </div>
    </>
  );
};

export default RenderCard;
