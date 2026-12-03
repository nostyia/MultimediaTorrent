import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import Main from "../components/layout/Main";
import MovieList from "../components/MovieList";

const HomePage = () => (
  <>
    <Header />
    <Hero />
    <Main>
      <MovieList />
    </Main>
    <Footer />
  </>
);

export default HomePage;
