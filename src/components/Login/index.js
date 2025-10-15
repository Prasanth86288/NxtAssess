import {Redirect} from 'react-router-dom'
import {Component} from 'react'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', isChecked: false, errorMsg: ''}

  onSuccessCall = data => {
    const {history} = this.props
    const jwtToken = data.jwt_token
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailureCall = data => {
    this.setState({errorMsg: data.error_msg})
  }

  onClickedLogin = async event => {
    const {username, password} = this.state
    event.preventDefault()
    const userDetails = {
      username,
      password,
    }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSuccessCall(data)
    } else {
      this.onFailureCall(data)
    }
  }

  onChangingUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangingPassword = event => {
    this.setState({password: event.target.value})
  }

  onClickedCheckbox = () => {
    this.setState(i => ({isChecked: !i.isChecked}))
  }

  render() {
    const {username, password, isChecked, errorMsg} = this.state
    const inpType = isChecked ? 'text' : 'password'
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="bg-container">
        <div className="container">
          <img
            src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1746509608/Group_8005_xkwz9p.png"
            className="logo-img"
            alt="login website logo"
          />
          <form onSubmit={this.onClickedLogin} className="form-container">
            <div className="username-inp-container">
              <label className="username-label" htmlFor="username-inp">
                USERNAME
              </label>
              <input
                type="text"
                id="username-inp"
                placeholder="ENTER USERNAME (rahul)"
                value={username}
                onChange={this.onChangingUsername}
              />
            </div>
            <div className="password-inp-container">
              <label className="password-label" htmlFor="password-inp">
                PASSWORD
              </label>
              <input
                type={inpType}
                id="password-inp"
                placeholder=" ENTER PASSWORD (rahul@2021)"
                value={password}
                onChange={this.onChangingPassword}
              />
            </div>
            <div className="checkbox-inp-container">
              <input
                type="checkbox"
                id="checkbox-inp"
                onClick={this.onClickedCheckbox}
              />
              <label htmlFor="checkbox-inp" className="checkbox-label">
                Show Password
              </label>
            </div>
            <button type="submit" className="login-btn">
              Login
            </button>
            <p className="error">{errorMsg}</p>
          </form>
        </div>
      </div>
    )
  }
}

export default Login
