import style from './Cours.module.css';
export default function Items ({name, prof, duree}) {
    return (
        < div className={style.coursItem}>
            <ul>
                <li>{name}</li>
                <li>{prof}</li>
                <li>{duree}</li>
            </ul>
        </div>
    )
}