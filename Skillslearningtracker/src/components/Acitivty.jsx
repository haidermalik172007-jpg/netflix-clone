import React from "react";

const Heatmap = () => {
  const data = Array.from({ length: 84 }, () =>
    Math.floor(Math.random() * 4)
  );

  const getColor = (level) => {
    if (level === 0) return "bg-gray-200";
    if (level === 1) return "bg-green-200";
    if (level === 2) return "bg-green-400";
    return "bg-green-700";
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow">

      <h2 className="text-xl font-bold mb-4">
        Activity Heatmap
      </h2>

      <div className="grid grid-cols-12 gap-2">
        {data.map((level, i) => (
          <div
            key={i}
            className={`w-5 h-5 rounded ${getColor(level)}`}
          />
        ))}
      </div>

    </div>
  );
};

export default Heatmap;