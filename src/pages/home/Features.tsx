import { PiDiamondsFourBold } from "react-icons/pi";
import FeatureCard from "./FeatureCard";
import cardsData from '../../data/features-cards-data.json';

function Features() {
    return (
        <section id="features" className="features-section">
            <div className="container">
                <div className="section-title-wrapper">
                    <span className="horizontal-line left"></span>
                    <span className="section-title">
                        <PiDiamondsFourBold />
                        Features
                    </span>
                    <span className="horizontal-line right"></span>
                </div>

                <div className="features-cards-wrapper">
                    {
                        cardsData.map((curData, index) => 
                        <FeatureCard key={index} data={curData} />)
                    }
                </div>
            </div>
        </section>
    )
};

export default Features;
