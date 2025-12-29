import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Pagination from "./Pagination";

function Bookmarks() {
    const [url, setUrl] = useState("");
    const [title, setTitle] = useState("");
    const [bookmarks, setBookmarks] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [editId, setEditId] = useState(null);

    const navigate = useNavigate();

    const MAX_BOOKMARKS = 5;
    const ITEMS_PER_PAGE = 2;

    // Logout
    function logout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    function addOrUpdateBookmark() {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        if (!url || !title) {
            setErrorMessage("URL and Title are required");
            return;
        }

        //  Edit 
        if (editId) {
            setBookmarks(
                bookmarks.map(b =>
                    b.id === editId
                        ? { ...b, url, title }
                        : b
                )
            );
            setEditId(null);
        } 
        //  Add 
        else {
            if (bookmarks.length >= MAX_BOOKMARKS) {
                setErrorMessage("You can add only 5 bookmarks");
                return;
            }

            setBookmarks([
                ...bookmarks,
                {
                    id: Date.now(),
                    url,
                    title,
                    addedTime: new Date().toLocaleString()
                }
            ]);
        }

        setUrl("");
        setTitle("");
        setErrorMessage("");
    }

    //Delete
    function deleteBookmark(id) {
        setBookmarks(bookmarks.filter(b => b.id !== id));
    }

    // Edit
    function editBookmark(bookmark) {
        setUrl(bookmark.url);
        setTitle(bookmark.title);
        setEditId(bookmark.id);
    }

    // Pagination 
    const totalPages = Math.ceil(bookmarks.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedBookmarks = bookmarks.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <div>
            <Navbar />
            <div className="container mt-4">

                <div className="d-flex justify-content-between">
                    <h2>Bookmarks</h2>
                    <button className="btn btn-danger" onClick={logout}>
                        Logout
                    </button>
                </div>

                {errorMessage && (
                    <div className="alert alert-danger mt-2">
                        {errorMessage}
                    </div>
                )}

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button
                    className="btn btn-primary"
                    onClick={addOrUpdateBookmark}
                >
                    {editId ? "Update Bookmark" : "Add Bookmark"}
                </button>

                <hr />

                <ul className="list-group">
                    {paginatedBookmarks.map((b) => (
                        <li key={b.id} className="list-group-item">
                            <strong>{b.title}</strong><br />
                            <a href={b.url} target="_blank" rel="noreferrer">
                                {b.url}
                            </a>
                            <br />
                            <small>Added on: {b.addedTime}</small>

                            <div className="mt-2">
                                <button
                                    className="btn btn-sm btn-warning me-2"
                                    onClick={() => editBookmark(b)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => deleteBookmark(b.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
}

export default Bookmarks;
