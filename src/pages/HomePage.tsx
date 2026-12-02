import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Main from "../components/layout/Main";
import { MoviesData } from "../components/MoviesData";

const HomePage = () => (
  <>
    <Header />
    <Main>
      <MoviesData />
    </Main>
    <Footer />
  </>
);

export default HomePage;
