import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Home from "./pages/home/Home";
import Chats from "./pages/chat/Chats";
import Chatroom from "./pages/chat/ChatRoom";
import Profile from "./pages/users/Profile";
import Support from "./pages/support/Support";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Redux
import { Provider } from "react-redux";
import Store from "./Store";

function App() {
	return (
		<Provider store={Store}>
			<Router>
				<NavBar />
				<Routes>
					<Route path="/register" element={<Register />} />
					<Route path="/login" element={<Login />} />
					<Route path="/" element={<Home />} />
					<Route path="/chats" element={<Chats />} />
					<Route path="/chatroom" element={<Chatroom />} />
					<Route path="/profile" element={<Profile />} />
					<Route path="/support" element={<Support />} />
					<Route path="/forgotpassword" element={<ForgotPassword />} />
				</Routes>
			</Router>
		</Provider>
	);
}

export default App;
