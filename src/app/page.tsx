import Header from "../components/header";
import Footer from "../components/footer";
import Landing from "./landing";

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Landing />
      <Footer />
    </div>
  );
}
