import { BiBookReader } from "react-icons/bi";
import { FaChalkboardUser } from "react-icons/fa6";
import { FaUsersRectangle } from "react-icons/fa6";
import { RiFileCopy2Line } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa6";

import { Link } from "react-router";

type PropsType = {
    "title": string,
    "description": string,
    "url": string,
};

const getIcon = (title: string) => {
    switch(title.toLowerCase()) {
        case "practice questions":
            return <BiBookReader />;
            break;
        case "interview with ai":
            return <FaChalkboardUser />;
            break;
        case "interview with expertise":
            return <FaUsersRectangle />;
            break;
        case "resume builder":
            return <RiFileCopy2Line />;
            break;
        default:
            return <FaUsersRectangle />;
    }
};

function FeatureCard({ data }: { data: PropsType }) {
    return (
        <div className='feature-card'>
            <div className="card-icon">
                { getIcon(data.title) }
            </div>

            <h2 className="card-title">
                {data.title}
            </h2>

            <p className="card-description description">
                {data.description}
            </p>

            <Link to={data.url} className="card-button">
                <span>Get Started Now</span>
                <span className="icon"><FaArrowRight /></span>
            </Link>
        </div>
    )
}

export default FeatureCard;