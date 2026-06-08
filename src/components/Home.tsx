import Hero from "./Hero.tsx";
import DreamTeam from "./DreamTeam.tsx";
import OpeningCrawl from "./OpeningCrawl.tsx";
import {useParams} from "react-router";
import {characters, defaultHero} from "../utils/constants.ts";
import ErrorPage from "./ErrorPage.tsx";
import {useContext, useEffect} from "react";
import {SWContext} from "../utils/context.ts";

const Home = () => {
    const {heroId} = useParams();
    const {changeHero} = useContext(SWContext);

    useEffect(() => {
        if (heroId && heroId in characters) {
            changeHero(heroId);
        } else {
            changeHero(defaultHero);
        }
    }, [heroId]);

    if (heroId && !(heroId in characters)) return <ErrorPage/>;

    return (
        <main>
            <Hero/>
            <DreamTeam/>
            <OpeningCrawl/>
        </main>
    )
}

export default Home;