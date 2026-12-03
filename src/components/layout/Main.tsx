import type { ReactNode } from "react";
import "./Main.css";

interface MainProp {
  children: ReactNode;
}

const Main = ({ children }: MainProp) => {
  return (
    <>
      <main id="main">{children}</main>
    </>
  );
};

export default Main;
