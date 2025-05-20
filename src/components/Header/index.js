import Cookies from 'js-cookie'

import {withRouter, Link} from 'react-router-dom'

import './index.css'

const Header = props => {
  const {history} = props
  const onClickedLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <nav className="header-container">
      <Link to="/">
        <img
          className="logo-image"
          src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1746530333/Group_8004_szous9.png"
          alt="website logo"
        />
      </Link>
      <button className="logout-btn" type="button" onClick={onClickedLogout}>
        Logout
      </button>
    </nav>
  )
}

export default withRouter(Header)
