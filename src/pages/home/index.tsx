import Header from "@/layouts/Header";
import Hero from "./Hero";
import Features from "./Features";
import Footer from "@/layouts/Footer";

function Home() {
    return (
        <>
            <Header />
            <main className="main-content home">
                <Hero />
                <Features />
            </main>
            <Footer />
        </>
    )
};

export default Home;