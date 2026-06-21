import { useState, useEffect } from "react";

export default function HouseRobberVisualizer() {
  const nums = [2, 7, 9, 3, 1];

  const [step, setStep] = useState(-1);
  const [dp, setDp] = useState([]);

  const startAnimation = () => {
    setStep(-1);
    setDp([]);

    let i = 0;

    const timer = setInterval(() => {
      if (i === 0) {
        setDp([nums[0]]);
      } else if (i === 1) {
        setDp([nums[0], Math.max(nums[0], nums[1])]);
      } else {
        setDp((prev) => {
          const newDp = [...prev];
          newDp[i] = Math.max(prev[i - 1], prev[i - 2] + nums[i]);
          return newDp;
        });
      }

      setStep(i);
      i++;

      if (i === nums.length) {
        clearInterval(timer);
      }
    }, 1200);

    return timer;
  };

  useEffect(() => {
    const timer = startAnimation();
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-10">

      <h1 className="text-5xl font-bold text-center mb-4">
        House Robber Visualizer
      </h1>

      <p className="text-center text-zinc-400 mb-10">
        Dynamic Programming Visualization
      </p>

      <div className="flex justify-center mb-10">
        <button
          onClick={startAnimation}
          className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl"
        >
          Replay Visualization
        </button>
      </div>

      {/* Houses */}
      <div className="flex justify-center gap-6 mb-12">

        {nums.map((num, index) => (
          <div
            key={index}
            className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center transition-all duration-500
            ${
              step === index
                ? "bg-violet-600 scale-110 shadow-xl shadow-violet-500"
                : "bg-zinc-800"
            }`}
          >
            <span className="text-sm text-zinc-300">
              House {index}
            </span>

            <span className="text-2xl font-bold">
              {num}
            </span>
          </div>
        ))}

      </div>

      {/* Formula */}
      <div className="max-w-3xl mx-auto bg-zinc-900 rounded-3xl p-6 border border-zinc-800 mb-10">

        <h2 className="text-xl font-semibold mb-4">
          DP Formula
        </h2>

        <p className="text-violet-400 text-lg">
          dp[i] = max(dp[i-1], dp[i-2] + nums[i])
        </p>

      </div>

      {/* DP Table */}
      <div className="max-w-4xl mx-auto bg-zinc-900 rounded-3xl p-8 border border-zinc-800">

        <h2 className="text-2xl font-semibold mb-6">
          DP Table Construction
        </h2>

        <div className="flex gap-4 justify-center">

          {nums.map((_, index) => (
            <div
              key={index}
              className={`w-20 h-20 rounded-xl flex items-center justify-center text-xl font-bold
              ${
                step === index
                  ? "bg-violet-600"
                  : "bg-zinc-800"
              }`}
            >
              {dp[index] ?? "-"}
            </div>
          ))}

        </div>

      </div>

      {/* Explanation */}
      <div className="max-w-4xl mx-auto mt-8 bg-zinc-900 rounded-3xl p-8 border border-zinc-800">

        <h2 className="text-2xl font-semibold mb-4">
          Current Decision
        </h2>

        <p className="text-violet-400 text-lg">
          {step <= 0
            ? "Initializing base case"
            : step === 1
            ? `max(${nums[0]}, ${nums[1]})`
            : `max(dp[${step - 1}], dp[${
                step - 2
              }] + ${nums[step]})`}
        </p>

      </div>

      {/* Result */}
      {dp.length === nums.length && (
        <div className="max-w-4xl mx-auto mt-8 text-center">

          <div className="bg-green-600 rounded-3xl p-8">

            <h2 className="text-3xl font-bold">
              Maximum Loot = {dp[nums.length - 1]}
            </h2>

          </div>

        </div>
      )}

    </div>
  );
}