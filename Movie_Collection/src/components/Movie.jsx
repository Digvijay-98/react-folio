import React, { useState } from "react";

const AddMovie = ({ movieList, setMovieList }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMovie = {
      id: Date.now(),
      title: title,
      description: description,
      rating: Number(rating),
    };

    setMovieList([...movieList, newMovie]);

    setTitle("");
    setDescription("");
    setRating("");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="mb-3">Add New Movie</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Movie Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter movie title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>``

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              placeholder="Enter movie description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Rating (1-10)</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter rating"
              min="1"
              max="10"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Movie
          </button>
          <button
            type="button"
            className="btn btn-danger ms-4"
            onClick={() => {
              setTitle("");
              setDescription("");
              setRating("");
            }}
          >
            Reset
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;