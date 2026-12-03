import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer, Flip } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Signup from "./components/Signup";
import NoteState from "./context/notes/NoteState";
import AuthState from "./context/auth/AuthState";

function App() {
  return (
    <>
      <AuthState>
        <NoteState>
          <Router>
            <Navbar />
            <main id="main-content" className="page-enter-active">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </main>
            <ToastContainer
              position="top-center"
              autoClose={2000}
              hideProgressBar={false}
              newestOnTop={true}
              closeOnClick={true}
              rtl={false}
              draggable={true}
              theme="dark"
              transition={Flip}
              toastClassName="rounded-xl shadow-2xl"
              bodyClassName="text-sm"
            />
          </Router>
        </NoteState>
      </AuthState>
    </>
  );
}

export default App;