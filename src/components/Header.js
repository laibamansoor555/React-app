function Header({ setPage }) {
    return (
        <nav className="navbar">
            <h2 className="logo">
                <span className="react-icon">⚛️</span>
                React Assignment
            </h2>

            <div className="nav-links">
                <button onClick={() => setPage("greetings")}>Greeting</button>
                <button onClick={() => setPage("counter")}>Counter</button>
                <button onClick={() => setPage("toggle")}>Toggle Text</button>
                <button onClick={() => setPage("input")}>Live Input</button>
                <button onClick={() => setPage("list")}>Fruit List</button>
                <button onClick={() => setPage("login")}>Login Form </button>
                <button onClick={() => setPage("array")}>Array Item</button>
            </div>
        </nav>
    );
}
export default Header;