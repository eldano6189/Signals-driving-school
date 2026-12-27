import { Routes, Route } from "react-router";
import { Layout } from "./layout/layout";
import { NoRoute } from "./screens/404/noRoute";
import { routesConfig } from "./data/routes.config";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout />}>
          {routesConfig.map(({ path, component: Screen }) => (
            <Route key={path} path={path} element={<Screen />} />
          ))}
          <Route path="*" element={<NoRoute />} />
        </Route>
      </Routes>
    </div>
  );
}
