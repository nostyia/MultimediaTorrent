import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Main from "../components/layout/Main";
import NotFound from "../components/layout/NotFound";

const NotFoundPage = () => {
  return (
    <>
      <Header />
      <Main>
        <NotFound />
      </Main>
      <Footer />
    </>
  );
};

export default NotFoundPage;
