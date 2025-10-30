import logoImage from '../assets/quiz-logo.png';

export default function Header(){
    return <header>
        <img src={logoImage} alt="quiz-logo" />
        <h2>React Quiz</h2>
    </header>
}