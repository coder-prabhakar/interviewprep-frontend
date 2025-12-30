import { Link } from "react-router"
import { ShimmerButton } from "./shimmer-button"

export const MainButton = () => {
    return (
        <Link to="/">
            <ShimmerButton 
                className={`main-button text-lg h-[56px] min-w-[248px] shadow-lg flex gap-[10px]`} 
                borderRadius="8px"
            >
                <span style={{ wordSpacing: '2px' }}>
                    ✨ Try Free AI Interview
                </span>
            </ShimmerButton>
        </Link>
    )
};