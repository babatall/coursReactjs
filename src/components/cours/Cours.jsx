import Items from "./Items";
import Style from './Cours.module.css';

export default function Cours () {
    return (
        <div className={Style.cours}>
            <h2>Mes Cours</h2>
         <div className={Style.coursContainer}>
            <Items name="React" prof="M. Dupont" duree="4 semaines"/>
           <Items name="laravel" prof="M. Martin" duree="3 semaines"/>
           <Items name="Python" prof="M. Bernard" duree="5 semaines"/>
        </div>
         
        </div>
    )
}