import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchLeagues } from "./redux/actions/leagueActions";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Logout from "./pages/auth/Logout";

import LeagueList from "./pages/leagues/LeagueList";
import LeagueDetail from "./pages/leagues/LeagueDetail";
import LeagueForm from "./pages/leagues/LeagueForm";
import ClubList from "./pages/clubs/ClubList";
import ClubDetail from "./pages/clubs/ClubDetail";
import ClubForm from "./pages/clubs/ClubForm";
import PlayerList from "./pages/players/PlayerList";
import PlayerDetail from "./pages/players/PlayerDetail";
import PlayerForm from "./pages/players/PlayerForm";
import MatchList from "./pages/matchs/MatchList";
import MatchDetail from "./pages/matchs/MatchDetail";
import MatchForm from "./pages/matchs/MatchForm";

export default function App() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  
  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  
  const hideNavbar = pathname === "/login" || pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <main className={hideNavbar ? "" : "container"}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />

          {}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            <Route path="/leagues" element={<LeagueList />} />
            <Route path="/leagues/:id" element={<LeagueDetail />} />
            <Route path="/addLeague" element={<LeagueForm />} />
            <Route path="/leagues/:id/edit" element={<LeagueForm />} />

            <Route path="/clubs" element={<ClubList />} />
            <Route path="/clubs/:id" element={<ClubDetail />} />
            <Route path="/addclub" element={<ClubForm />} />
            <Route path="/clubs/:id/edit" element={<ClubForm />} />

            <Route path="/players" element={<PlayerList />} />
            <Route path="/players/:id" element={<PlayerDetail />} />
            <Route path="/addplayer" element={<PlayerForm />} />
            <Route path="/players/:id/edit" element={<PlayerForm />} />

            <Route path="/matchs" element={<MatchList />} />
            <Route path="/matchs/:id" element={<MatchDetail />} />
            <Route path="/addMatch" element={<MatchForm />} />
            <Route path="/matchs/:id/edit" element={<MatchForm />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
