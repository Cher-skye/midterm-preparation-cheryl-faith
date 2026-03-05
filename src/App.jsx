import "./App.css";
import Header from "./components/Header";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  return (
    <div style={{ width: "100%", minHeight: "100vh" }}>
      <Header />
      <DashboardPage />
    </div>
  );
}