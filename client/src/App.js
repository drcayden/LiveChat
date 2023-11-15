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
import PrivateRoute from "./components/PrivateRoute";

// Redux
import { Provider, useDispatch } from "react-redux";
import Store from "./Store";
import { Fragment } from "react";
import { getUserInfo } from "./actions/authActions";
import AppDownload from "./pages/app/AppDownload";
import PageNotFound from "./pages/error/PageNotFound";
import Alert from "./components/common/Alert";
import { SnackbarProvider } from "notistack";

function App() {
	return (
		<Provider store={Store}>
			<SnackbarProvider maxSnack={3}>
				<Router>
					<Alert/>
					<NavBar/>
					<Routes>
						<Route path="/register" element={<Register />} />
						<Route path="/login" element={<Login />} />
						<Route path="/" element={<Home />} />

						<Route exact path="/chats" element={<PrivateRoute />}>
							<Route path="/chats" element={<Chats />} />
						</Route>
						<Route exact path="/chatroom/:id" element={<PrivateRoute />}>
							<Route path="/chatroom/:id" element={<Chatroom />} />
						</Route>
						{/* <Route exact path="/profile" element={<PrivateRoute />}>
							<Route path="/profile" element={<Profile />} />
						</Route> */}
						{/* <Route exact path="/appdownload" element={<PrivateRoute />}>
							<Route path="/appdownload" element={<AppDownload />} />
						</Route> */}
						<Route path="/support" element={<Support />} />
						<Route path="/forgotpassword" element={<ForgotPassword />} />
						<Route path="*" element={<PageNotFound />} />
					</Routes>
				</Router>
			</SnackbarProvider>
		</Provider>
	);
}

export default App;
