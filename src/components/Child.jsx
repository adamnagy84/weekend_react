const Child = (props) => {
  const handleClick = props.handleClick;
  return (
    <div className="w-100 h-100 bg-slate-700 flex items-center justify-center">
      <p>Child</p>
      <button onClick={handleClick}>Toggle Child</button>
    </div>
  );
};

export default Child;
