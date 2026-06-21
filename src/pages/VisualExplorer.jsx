import { useState, useEffect } from "react";

export default function VisualExplorer() {
  const [mode, setMode] = useState("DFS");
  const [current, setCurrent] = useState(null);
  const [visitedCount, setVisitedCount] = useState(0);

  const dfsOrder = [1, 2, 4, 5, 3, 6, 7];
  const bfsOrder = [1, 2, 3, 4, 5, 6, 7];

  const startTraversal = () => {
    const order = mode === "DFS" ? dfsOrder : bfsOrder;

    setCurrent(null);
    setVisitedCount(0);

    let i = 0;

    const timer = setInterval(() => {
      setCurrent(order[i]);
      setVisitedCount(i + 1);

      i++;

      if (i === order.length) {
        clearInterval(timer);
      }
    }, 800);

    return timer;
  };

  useEffect(() => {
    const timer = startTraversal();

    return () => clearInterval(timer);
  }, [mode]);

  const order = mode === "DFS" ? dfsOrder : bfsOrder;

  const Node = ({ value }) => (
    <div
      className={`w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-500
      ${
        current === value
          ? "bg-violet-600 scale-125 shadow-xl shadow-violet-500"
          : "bg-zinc-800 border border-zinc-700"
      }`}
    >
      {value}
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-10">

      <h1 className="text-5xl font-bold text-center mb-6">
        Traversal Visualizer
      </h1>

      <p className="text-center text-zinc-400 mb-10">
        Explore BFS and DFS traversal step-by-step
      </p>

      {/* Controls */}
      <div className="flex justify-center gap-4 mb-10">

        <button
          onClick={() => setMode("DFS")}
          className={`px-6 py-3 rounded-xl transition ${
            mode === "DFS"
              ? "bg-violet-600"
              : "bg-zinc-800"
          }`}
        >
          DFS
        </button>

        <button
          onClick={() => setMode("BFS")}
          className={`px-6 py-3 rounded-xl transition ${
            mode === "BFS"
              ? "bg-violet-600"
              : "bg-zinc-800"
          }`}
        >
          BFS
        </button>

        <button
          onClick={startTraversal}
          className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 transition"
        >
          Replay
        </button>

      </div>

      {/* Tree Card */}
      <div className="max-w-4xl mx-auto bg-zinc-900/80 border border-violet-500/20 rounded-3xl p-10 backdrop-blur-sm">

        <div className="flex flex-col items-center gap-10">

          <Node value={1} />

          <div className="flex gap-40">
            <Node value={2} />
            <Node value={3} />
          </div>

          <div className="flex gap-16">
            <Node value={4} />
            <Node value={5} />
            <Node value={6} />
            <Node value={7} />
          </div>

        </div>

        {/* Progress */}
        <div className="mt-10">

          <div className="flex justify-between mb-2 text-sm text-zinc-400">
            <span>Traversal Progress</span>
            <span>{visitedCount}/7</span>
          </div>

          <div className="w-full bg-zinc-800 h-3 rounded-full">
            <div
              className="bg-violet-500 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${(visitedCount / 7) * 100}%`,
              }}
            />
          </div>

        </div>

      </div>

      {/* Traversal Order */}
      <div className="max-w-4xl mx-auto mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

        <h2 className="text-2xl font-semibold mb-6 text-center">
          {mode} Traversal Order
        </h2>

        <div className="flex flex-wrap justify-center gap-3 text-2xl">

          {order.map((num) => (
            <span
              key={num}
              className={`transition-all duration-500 ${
                current === num
                  ? "text-violet-400 scale-125 font-bold"
                  : "text-zinc-500"
              }`}
            >
              {num}
            </span>
          ))}

        </div>

      </div>

    </div>
  );
}