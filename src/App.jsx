import Header from "./components/Header";
import Live from "./components/Live";
import Calendar from "./components/Calendar";
import Videos from "./components/Videos";
import News from "./components/News";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <Live />
      <Calendar />
      <Videos />
      <News />
      <Footer />
    </>
  );
}