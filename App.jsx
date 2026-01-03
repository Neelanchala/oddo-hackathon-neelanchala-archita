import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateTrip from "./pages/CreateTrip";
import BuildItinerary from "./pages/BuildItinerary";
import TripList from "./pages/TripList";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import ItineraryView from "./pages/ItineraryView";
import Community from "./pages/Community";
import CalendarView from "./pages/CalendarView";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/build-itinerary" element={<BuildItinerary />} />
        <Route path="/trips" element={<TripList />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/search" element={<Search />} />
        <Route path="/itinerary" element={<ItineraryView />} />
        <Route path="/community" element={<Community />} />
        <Route path="/calendar" element={<CalendarView />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
