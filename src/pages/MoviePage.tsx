import { useParams } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Main from "../components/layout/Main";
import ShowSingleMovie from "../components/ShowSingleMovie";

const MoviePage = () => {
  const { id } = useParams();
  return (
    <>
      <Header />
      <Main>
        <ShowSingleMovie />
      </Main>
      <Footer />
    </>
  );
};

export default MoviePage;
