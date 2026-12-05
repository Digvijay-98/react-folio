
// import React from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetails = ({ movieList }) => {

  const { id } = useParams();

  const movie = movieList.find(
    (movie) => movie.id.toString() === id
  );

  if (!movie) {
    return (
      <div className="container mt-5">
        <h3>Movie Not Found!</h3>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Movie List
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h2>{movie.title}</h2>

        <hr />

        <h5>Description</h5>
        <p>{movie.description}</p>

        <h5>Rating</h5>
        <h4 className="text-warning">
          {movie.rating} / 10
        </h4>

        <Link to="/" className="btn btn-primary mt-3">
          Back to Movie List
        </Link>

      </div>
    </div>
  );
};

export default MovieDetails;
