"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-md">
        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          -
        </button>
        <input
          type="text"
          value={count}
          readOnly
          className="w-20 text-center border rounded-lg py-2 text-lg text-gray-500"
        />
        <button
          onClick={() => setCount(count + 1)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          +
        </button>
      </div>
    </main>
  );
}
