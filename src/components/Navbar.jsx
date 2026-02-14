const Navbar = () => {
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="navbar">
      <span>Secure Health Record</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;
