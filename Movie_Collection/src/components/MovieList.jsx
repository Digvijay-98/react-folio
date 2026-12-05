
import React from "react";
import { Link } from "react-router-dom";

const MovieList = ({ movieList }) => {

  // Display 10-star rating
  const renderStars = (rating) => {
    const stars = [];

    for (let i = 1; i <= 10; i++) {
      stars.push(
        <span
          key={i}
          style={{
            color: i <= Math.round(rating / 1) ? "gold" : "white",
            fontSize: "22px"
          }}
        >
          ★
        </span>
      );
    }

    return stars;
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Movie List</h3>

      <div className="row">
        {movieList && movieList.length > 0 ? (
          movieList.map((movie) => (
            <div className="col-12 col-md-6 col-lg-4 mb-4" key={movie.id}>
              <div className="card shadow h-100 bg-dark text-white">

                <div className="card-body">

                  <h5 className="card-title">
                    <Link
                      to={`/movie/${movie.id}`}
                      className="text-decoration-none text-info"
                    >
                      {movie.title}
                    </Link>
                  </h5>

                  <p className="card-text">
                    {movie.description}
                  </p>

                  <div>
                    {renderStars(movie.rating)}
                    <span className="ms-2">
                      ({movie.rating}/10)
                    </span>
                  </div>

                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No movies available.</p>
        )}
      </div>
    </div>
  );
};

export default MovieList;
