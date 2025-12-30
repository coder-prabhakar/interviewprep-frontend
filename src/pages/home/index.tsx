import Header from "@/layouts/Header";
import Hero from "./Hero";
import Features from "./Features";

function Home() {
    return (
        <>
            <Header />
            <main className="main-content home">
                <Hero />
                <Features />
            </main>
        </>
    )
};

export default Home;