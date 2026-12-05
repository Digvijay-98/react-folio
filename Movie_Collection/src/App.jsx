
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AddMovie from "./components/Movie.jsx";
import MovieList from "./components/MovieList.jsx";
import MovieDetails from "./components/MovieDetails.jsx";

const App = () => {

  const [movieList, setMovieList] = useState([]);

  return (
    <BrowserRouter>

      <div className="container-fluid bg-light min-vh-100 py-4">

        <h1 className="text-center text-primary mb-4">
          Movie App
        </h1>

        <Routes>

          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <AddMovie
                  movieList={movieList}
                  setMovieList={setMovieList}
                />

                <MovieList movieList={movieList} />
              </>
            }
          />

          {/* Movie Details Page */}
          <Route
            path="/movie/:id"
            element={
              <MovieDetails movieList={movieList} />
            }
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
};

export default App;
