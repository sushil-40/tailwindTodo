import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <>
      {/* wrapper */}
      <div className="min-h-screen bg-gray-200 dark:bg-gray-900 dark:text-gray-200 text-gray-900 p-6">
        {/* container */}
        <div className="max-w-4xl mx-auto">
          {/* header */}
          <h1 className="text-4xl font-bold text-center my-12">
            Not to do List
          </h1>

          {/* toggle button */}
          <div className="flex justify-end mb-2 items-center gap-2">
            <input
              type="checkbox"
              id="darkModeToggle"
              checked={isDarkMode}
              onChange={() => setIsDarkMode(!isDarkMode)}
              className="sr-only"
            />
            <label htmlFor="darkModeToggle" className="cursor-pointer relative">
              {/* track */}
              <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
              {/* knob */}
              <div
                className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-white transition-transform ${
                  isDarkMode ? "translate-x-6" : ""
                }`}
              ></div>
            </label>
            <span>{isDarkMode ? "Dark" : "Light"}</span>
          </div>

          {/* main card */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl mb-10">
            {/* task form */}
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="task"
                placeholder="Add a new task"
                className="flex-1 p-3 rounded bg-gray-100 border border-gray-600 dark:bg-gray-700"
              />
              <input
                type="number"
                name="hour"
                id="hour"
                placeholder="Hour"
                className="p-3 rounded bg-gray-100 border border-gray-600 dark:bg-gray-700"
              />
              <select
                name="type"
                className="p-3 rounded bg-gray-100 border border-gray-600 dark:bg-gray-700"
              >
                <option value="good">Good</option>
                <option value="bad">Bad</option>
              </select>
              <button className="bg-blue-500 text-white px-6 py-3 rounded-2xl hover:bg-blue-600">
                Add Task
              </button>
            </div>

            {/* task lists */}
            <div className="flex flex-col md:flex-row gap-6 mt-6">
              {/* Good task */}
              <div className="bg-white dark:bg-gray-700 rounded-xl p-5 shadow-md w-full">
                <h2 className="text-gray-700 dark:text-gray-200 text-xl font-semibold text-center mb-2 uppercase">
                  Productive List
                </h2>
                <hr className="mb-2" />
                <table className="w-full text-left">
                  <tbody>
                    <tr className="border-b border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 text-sm">
                      <td className="p-3">1</td>
                      <td className="p-3">Grocery</td>
                      <td className="p-3">10 Hr</td>
                      <td>
                        <button className="bg-red-400 hover:bg-red-600 px-4 py-2 rounded text-white text-md mx-2">
                          Delete
                        </button>
                        <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white text-md mx-2">
                          Swap
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="bg-green-900 border border-green-700 p-4 rounded text-green-200 mt-2">
                  Productive time: 10 Hr
                </div>
              </div>

              {/* Bad task */}
              <div className="bg-white dark:bg-gray-700 rounded-xl p-5 shadow-md w-full">
                <h2 className="text-gray-700 dark:text-gray-200 text-xl font-semibold text-center mb-2 uppercase">
                  Unproductive List
                </h2>
                <hr className="mb-2" />
                <table className="w-full text-left">
                  <tbody>
                    <tr className="border-b border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 text-sm">
                      <td className="p-3">1</td>
                      <td className="p-3">Scrolling</td>
                      <td className="p-3">5 Hr</td>
                      <td>
                        <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white text-md mx-2">
                          Swap
                        </button>
                        <button className="bg-red-400 hover:bg-red-600 px-4 py-2 rounded text-white text-md mx-2">
                          Delete
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="bg-red-900 border border-red-700 p-4 rounded text-red-200 mt-2">
                  Unproductive time: 5 Hr
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* footer */}
        <div className="bg-amber-500 border border-amber-700 rounded text-amber-900 text-center mt-10 shadow-md p-4">
          <div>Total Time: 15 hrs</div>
        </div>
      </div>
    </>
  );
}

export default App;
