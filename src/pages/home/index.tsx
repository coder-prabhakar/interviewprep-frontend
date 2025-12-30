import Header from "@/layouts/Header";
import Hero from "./Hero";

function Home() {
    return (
        <>
            <Header />
            <main className="main-content home">
                <Hero />
            </main>
        </>
    )
};

export default Home;