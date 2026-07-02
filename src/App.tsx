import { HashRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./AppContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import TopicPage from "./pages/TopicPage";
import ConceptPage from "./pages/ConceptPage";
import PracticePage from "./pages/PracticePage";
import TeacherPage from "./pages/TeacherPage";

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topic/:topicId" element={<TopicPage />} />
          <Route path="/concept/:conceptId" element={<ConceptPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/teacher" element={<TeacherPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
