import InvestmentCalculatorLogo from '../public/investment-calculator-logo.png';
import Header from './components/header/Header.jsx';
import UserInput from './components/user-input/UserInput.jsx';
import Result from './components/result/Result.jsx';

export default function App() {
    return (
        <>
            <Header />

            <UserInput />

            <Result />
        </>
    )
};