import {useContext, useEffect} from "react";
import {SWContext} from "../utils/context.ts";
import {characters, defaultHero} from "../utils/constants.ts";
import {useParams} from "react-router";

export const useValidHero = () => {
    const {changeHero, changeTitle} = useContext(SWContext)
    const {heroId = defaultHero} = useParams();

    useEffect(() => {
        if (!(heroId in characters)) {
            changeTitle('Error');
            return;
        }
        changeHero(heroId);
        changeTitle(characters[heroId].name);
    }, [changeHero, heroId]);

    return {
        heroId,
        isHeroValid: heroId in characters,
    }
}