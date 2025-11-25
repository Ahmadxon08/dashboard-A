// import { Routes } from "react-router-dom";
import { TooltipComponent } from "@syncfusion/ej2-react-popups";
import { FiSettings } from "react-icons/fi";

const App = () => {
  return (
    <>
      <div className="flex relative dark:bg-main-dark-bg">
        <div
          className="fixed right-4 bottom-4 "
          style={{
            zIndex: "10000",
          }}
        >
          <TooltipComponent content="Settings" position="Top">
            <button
              type="button"
              className="text-3xl p-3 hover:drop-shadow-xl hover:bg-light-gray rounded-full"
            >
              <FiSettings />
            </button>
          </TooltipComponent>
        </div>
      </div>{" "}
    </>
  );
};

export default App;
