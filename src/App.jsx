import { TooltipComponent } from "@syncfusion/ej2-react-popups";
import { FiSettings } from "react-icons/fi";
import { Route, Routes } from "react-router-dom";

// COMPONENTS
import { Navbar, Footer, Header, ThemeSetting } from "./components";

// PAGES
import {
  ECommerce,
  Stacked,
  Pyramid,
  Employees,
  Kanban,
  Orders,
  Calendar,
  Line,
  Pie,
  ColorMapping,
  ColorPicker,
  Bar,
  Area,
  Editor,
  Customers,
  Financial,
} from "./pages";

const App = () => {
  const activeMenu = false;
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
              className="text-2xl p-2 hover:drop-shadow-xl hover:bg-light-gray bg-blue-500 text-white rounded-full"
            >
              <FiSettings size={28} />
            </button>
          </TooltipComponent>
        </div>
        {activeMenu ? (
          <div className="w-72 fixed sidebar dark:bg-secondary-dark-bg bg-white">
            Side bar
          </div>
        ) : (
          <div>Sidebar w-0</div>
        )}
        <div
          className={`dark:bg-main-bg bg-main-bg min-h-screen  ${
            activeMenu ? "md:ml-72" : "flex-2"
          }`}
        >
          <div className="fixed md:static bg-main-bg dark:bg-main-dark-bg navbar w-full">
            Navbar
          </div>
        </div>
        <Routes>
          {/* Dashboard */}
          <Route path="/" element={<ECommerce />} />
          <Route path="/ecommerce" element={<ECommerce />} />

          {/* Pages */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/customers" element={<Customers />} />

          {/* Apps */}
          <Route path="/kanban" element={<Kanban />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/color-picker" element={<ColorPicker />} />

          {/* Charts */}
          <Route path="/line" element={<Line />} />
          <Route path="/bar" element={<Bar />} />
          <Route path="/area" element={<Area />} />
          <Route path="/pie" element={<Pie />} />
          <Route path="/financial" element={<Financial />} />
          <Route path="/color-map" element={<ColorMapping />} />
          <Route path="/pyramid" element={<Pyramid />} />
          <Route path="/stacked" element={<Stacked />} />
        </Routes>
      </div>{" "}
    </>
  );
};

export default App;
