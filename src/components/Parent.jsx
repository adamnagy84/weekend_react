import { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [isLit, setIsLit] = useState(false);

  return (
    <div className="w-200 h-200 bg-amber-700 flex items-center justify-center">
      {isLit ? <h2>☀️</h2> : <h2>🌜</h2>}
      <button onClick={() => setIsLit(!isLit)}>Toggle</button>
      <Child handleClick={() => setIsLit(!isLit)} />
    </div>
  );
};

export default Parent;
