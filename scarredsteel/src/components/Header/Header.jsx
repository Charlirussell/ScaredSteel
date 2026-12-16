import newLogo from '../../assets/logos/new-logo.png';
import './Header.scss';

const Header = () => {
    return (
        <header>
            <div className='header-container'>
                <div className='home-logo'>
                    <img src={newLogo} alt="logo-1" />
                </div>
                <a href="tel:07781162102" className='phone-number'>07781 162102</a>
            </div>
        </header>
    );
};

export default Header;