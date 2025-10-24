import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import WorkflowCanvas from "./components/blog-automation/WorkflowCanvas";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog-automation" element={<WorkflowCanvas />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;