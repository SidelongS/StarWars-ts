import Navigation from "./Navigation.tsx";
import {SWContext} from "../utils/context.ts";
import {useContext} from "react";

const Header = () => {
    const {title} = useContext(SWContext);
    return (
        <header className="rounded-t-3xl bg-gray-700/60">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{title}</h1>
        </header>
    )
}

export default Header;