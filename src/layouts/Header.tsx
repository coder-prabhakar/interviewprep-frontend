import { MainButton } from "@/components/ui/custom-button";

function Header() {
    return (
        <header>
            <div className="container">
                <div className="web-logo">
                    <span className="gradient-text">Intern</span>prep.
                </div>

                <MainButton/>
            </div>
        </header>
    )
};

export default Header;