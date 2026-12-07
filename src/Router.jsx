import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Table from "./Table";
import Head from "./Head";
import Add from "./Add";
import Subtract from "./Subtract";
import Multiply from "./Multiply";
import Divide from "./Divide";
import Percentage from "./Percentage";
import Landing from "./Landing";

function Nav() {
    return (
        <nav className="navbar">
            <Link to="/">🏠 Home</Link>
            <Link to="/crud">📋 CRUD</Link>
            <Link to="/counter">🔢 Counter</Link>
            <Link to="/add">➕ Add</Link>
            <Link to="/subtract">➖ Subtract</Link>
            <Link to="/multiply">✖️ Multiply</Link>
            <Link to="/divide">➗ Divide</Link>
            <Link to="/percentage">💯 Percentage</Link>
        </nav>
    );
}

function Router() {
    return (
        <BrowserRouter>
            <Nav />
            <div style={{ padding: "20px" }}>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/crud" element={<Table />} />
                    <Route path="/counter" element={<Head />} />
                    <Route path="/add" element={<Add />} />
                    <Route path="/subtract" element={<Subtract />} />
                    <Route path="/multiply" element={<Multiply />} />
                    <Route path="/divide" element={<Divide />} />
                    <Route path="/percentage" element={<Percentage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default Router;