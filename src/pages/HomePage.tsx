import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Main from "../components/layout/Main";
import MovieList from "../components/MovieList";

const HomePage = () => (
  <>
    <Header />
    <Main>
      <MovieList />
    </Main>
    <Footer />
  </>
);

export default HomePage;
