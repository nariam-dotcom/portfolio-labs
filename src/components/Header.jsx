import SearchBar from "./SearchBar";

export default function Header({ searchTerm, onSearchChange }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="/" className="logo">My<span>Portfolio</span></a>
        <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
      </div>
    </header>
  );
}